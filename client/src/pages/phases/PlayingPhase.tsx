import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGameState,
  useDrawItem,
  useDrawAIItem,
  useDrawHostTakeoverItem,
  useUpdateState,
  useAllItems,
  useSaveGame,
  useQueenAgendaReroll,
} from "@/hooks/use-game";
import { api } from "@shared/routes";
import { Item, VICTORY_POINTS } from "@shared/schema";
import {
  getQueenAgendaProgress,
  QUEEN_AGENDA_OPTIONS,
} from "@shared/queen-agenda";
import { resolveNames } from "@/lib/utils";
import { DrawModal } from "@/components/DrawModal";
import { DebugTaskLauncher } from "@/components/DebugTaskLauncher";
import { HostChatDialog } from "@/components/HostChatDialog";
import { isHostChatUnlocked } from "@/lib/host-chat";
import { RuleDetailModal } from "@/components/RuleDetailModal";
import { VictoryPhase } from "./VictoryPhase";
import { FinalePhase } from "./FinalePhase";
import { BargainPhase } from "./BargainPhase";
import { BargainRewardPhase } from "./BargainRewardPhase";
import { HostTakeoverPhase } from "./HostTakeoverPhase";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Gavel,
  AlertCircle,
  ShieldAlert,
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Menu,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Scale,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
  Shuffle,
  History,
  ArrowDown,
  Eye,
  EyeOff,
  Lock,
  Save as SaveIcon,
} from "lucide-react";
import { useAudio } from "@/hooks/use-audio";
import { useToast } from "@/hooks/use-toast";
import { SaveGameModal } from "@/components/SaveGameModal";
import { BedtimeTimerWidget } from "@/components/BedtimeTimerWidget";

interface WeightLogEntry {
  category: string;
  before: number;
  after: number;
  time: Date;
}

export function PlayingPhase() {
  const [isWaitingForCommentary, setIsWaitingForCommentary] = useState(false);
  const { data: gameState } = useGameState({
    refetchInterval: isWaitingForCommentary ? 2000 : false,
  });
  const { mutate: drawItem, isPending: isDrawingNormal } = useDrawItem();
  const { mutate: drawAIItem, isPending: isDrawingAI } = useDrawAIItem();
  const { mutate: drawHostTakeoverItem, isPending: isDrawingHostTakeover } = useDrawHostTakeoverItem();
  const { mutate: rerollAgenda, isPending: isRerolling } = useQueenAgendaReroll();
  const isDrawing = isDrawingNormal || isDrawingAI || isDrawingHostTakeover;
  const { mutate: updateState } = useUpdateState();
  const queryClient = useQueryClient();
  const { playSfx, setTrack } = useAudio();
  const { toast } = useToast();

  const [modalItem, setModalItem] = useState<Item | null>(null);
  const [selectedRule, setSelectedRule] = useState<Item | null>(null);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<Item | null>(
    null,
  );
  const [showFirstRuleReminder, setShowFirstRuleReminder] = useState(false);
  const activeRulesRef = useRef<HTMLDivElement | null>(null);
  const pendingFirstRuleReminderRef = useRef(false);
  const hasEncounteredRuleRef = useRef(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isWeightsOpen, setIsWeightsOpen] = useState(false);
  const [weightLog, setWeightLog] = useState<WeightLogEntry[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [highlightedCategory, setHighlightedCategory] = useState<string | null>(
    null,
  );
  const [drawingCategory, setDrawingCategory] = useState<string | null>(null);
  const [drawingSelection, setDrawingSelection] = useState<
    "type" | "rule" | "task" | null
  >(null);
  const [rewardPhaseComplete, setRewardPhaseComplete] = useState(false);
  const [revealedHiddenRules, setRevealedHiddenRules] = useState<Set<string>>(
    new Set(),
  );
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isHostChatOpen, setIsHostChatOpen] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const { mutate: saveGame, isPending: isSaving, data: saveData } = useSaveGame();
  const prevCommentaryRef = useRef<string | undefined>(undefined);
  const previousAgendaCompletedGoalsRef = useRef<Set<string> | null>(null);
  const commentaryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const { data: allItems } = useAllItems();

  // Stop polling once commentary changes (background job finished)
  useEffect(() => {
    if (
      isWaitingForCommentary &&
      gameState?.aiCommentary &&
      gameState.aiCommentary !== prevCommentaryRef.current
    ) {
      setIsWaitingForCommentary(false);
      if (commentaryTimeoutRef.current)
        clearTimeout(commentaryTimeoutRef.current);
    }
  }, [gameState?.aiCommentary, isWaitingForCommentary]);

  useEffect(() => {
    if (!gameState) return;
    const completedGoals = new Set(gameState.queenAgendaCompletedGoals ?? []);
    const previousGoals = previousAgendaCompletedGoalsRef.current;
    if (previousGoals) {
      for (const goalId of Array.from(completedGoals)) {
        if (previousGoals.has(goalId)) continue;
        const goal = QUEEN_AGENDA_OPTIONS.find(
          (option) => option.id === goalId,
        );
        if (!goal) continue;
        toast({
          title: `${goal.title} complete`,
          description: `Reward unlocked: ${goal.reward}`,
        });
      }
    }
    previousAgendaCompletedGoalsRef.current = completedGoals;
  }, [gameState?.queenAgendaCompletedGoals, toast]);

  const startCommentaryPolling = () => {
    prevCommentaryRef.current = gameState?.aiCommentary;
    setIsWaitingForCommentary(true);
    // Safety: stop polling after 45 seconds — large models (e.g. Llama 3.3 70B) can take ~25s
    if (commentaryTimeoutRef.current)
      clearTimeout(commentaryTimeoutRef.current);
    commentaryTimeoutRef.current = setTimeout(
      () => setIsWaitingForCommentary(false),
      45000,
    );
  };

  useEffect(() => {
    if (modalItem) {
      setTrack(modalItem.category);
    } else {
      setTrack("playing");
    }
  }, [modalItem, setTrack]);

  useEffect(() => {
    if (!showFirstRuleReminder) return;

    const frame = window.requestAnimationFrame(() => {
      activeRulesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [showFirstRuleReminder]);

  useEffect(() => {
    if (gameState?.activeRules.length) {
      hasEncounteredRuleRef.current = true;
    }
  }, [gameState?.activeRules.length]);

  if (!gameState) return null;

  const rn = (text: string) =>
    resolveNames(text, gameState.wifeName, gameState.husbandName);
  // The proposal can be triggered before it is accepted. Only accepted Host
  // control should replace normal category draws.
  const hostTakeoverActive = gameState.hostControlMode;
  const queenAgendaProgress = getQueenAgendaProgress(gameState, allItems ?? []);

  const queueFirstRuleReminder = (item: Item) => {
    if (item.type !== "rule" || hasEncounteredRuleRef.current) return;

    hasEncounteredRuleRef.current = true;
    pendingFirstRuleReminderRef.current = gameState.activeRules.length === 0;
  };

  const handleDrawModalClose = () => {
    setModalItem(null);
    if (pendingFirstRuleReminderRef.current) {
      pendingFirstRuleReminderRef.current = false;
      setIsSidebarCollapsed(false);
      setShowFirstRuleReminder(true);
    }
  };

  const handleAgendaReroll = (itemId: string, category: string) => {
    rerollAgenda(
      { itemId, category },
      {
        onSuccess: ({ item }) => {
          queueFirstRuleReminder(item);
          setModalItem(item);
          if (item.type === "rule") {
            startCommentaryPolling();
            fetch("/api/commentary/rule", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ruleId: item.id, category: item.category }),
            }).catch((error) =>
              console.error("Failed to trigger rule commentary", error),
            );
          }
        },
        onError: (error) => {
          toast({
            title: "Could not reroll this task",
            description: error.message,
            variant: "destructive",
          });
        },
      },
    );
  };

  // Host takeover intercepts play — show full-screen HostTakeoverPhase
  if (gameState.hostTakeoverPending) {
    return <HostTakeoverPhase gameState={gameState} />;
  }

  // Bargain event intercepts play — show full-screen BargainPhase
  if (gameState.bargainPending) {
    return <BargainPhase gameState={gameState} />;
  }

  if (gameState.phase === "finale") {
    return <FinalePhase />;
  }

  if (gameState.phase === "victory") {
    if ((gameState.bargainChoice ?? 0) > 0 && !rewardPhaseComplete) {
      return (
        <BargainRewardPhase
          gameState={gameState}
          onComplete={() => setRewardPhaseComplete(true)}
        />
      );
    }
    const vp = gameState.victoryPoints ?? VICTORY_POINTS;
    const victoryCategory =
      gameState.victoryCategory ??
      gameState.selectedCategories.find(
        (cat) => (gameState.points[cat] || 0) >= vp,
      ) ??
      "";
    return <VictoryPhase category={victoryCategory} />;
  }

  const handleDraw = (category?: string) => {
    if (hostTakeoverActive) {
      drawHostTakeoverItem(undefined, {
        onSuccess: async (item) => {
          queueFirstRuleReminder(item);
          setDrawingCategory(item.category);
          setTimeout(() => {
            setDrawingSelection(item.type);
          }, 800);
          playSfx("transition");
          queryClient.invalidateQueries({ queryKey: [api.state.get.path] });

          if (item.type === "rule") {
            startCommentaryPolling();
            fetch("/api/commentary/rule", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ruleId: item.id, category: item.category }),
            }).catch((e) =>
              console.error("Failed to trigger rule commentary", e),
            );
          }

          setTimeout(() => {
            setDrawingCategory(null);
            setDrawingSelection(null);
            setModalItem(item);
          }, 2500);
        },
        onError: () => {
          setDrawingSelection(null);
          toast({
            title: "No Host Takeover tasks left",
            description: "All Host Takeover tasks have been completed.",
            variant: "destructive",
          });
        },
      });
      return;
    }

    setDrawingSelection("type");
    drawItem(category ?? "undefined", {
      onSuccess: async (item) => {
        queueFirstRuleReminder(item);
        setDrawingCategory(item.category);
        setTimeout(() => {
          setDrawingSelection(item.type);
        }, 800);
        playSfx("transition");

        // Immediately refresh game state so taskProbability updates in sidebar
        queryClient.invalidateQueries({ queryKey: [api.state.get.path] });

        // If it's a rule, trigger commentary and start polling
        if (item.type === "rule") {
          startCommentaryPolling();
          fetch("/api/commentary/rule", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ruleId: item.id, category: item.category }),
          }).catch((e) =>
            console.error("Failed to trigger rule commentary", e),
          );
        }

        setTimeout(() => {
          setDrawingCategory(null);
          setDrawingSelection(null);
          setModalItem(item);
        }, 2500);
      },
      onError: () => {
        setDrawingSelection(null);
        toast({
          title: category
            ? `No tasks left in "${category}"`
            : "No tasks available",
          description: category
            ? "All tasks in this category are done or prerequisites not yet met."
            : "All available tasks have been completed.",
          variant: "destructive",
        });
      },
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Chastity Slave":
        return "text-indigo-400";
      case "Fucktoy Sex Slave":
        return "text-rose-400";
      case "Sissy Slave":
        return "text-pink-400";
      case "Pet Slave":
        return "text-amber-400";
      case "Pain & Discipline Slave":
        return "text-red-500";
      case "Humiliation Slave":
        return "text-purple-400";
      case "Role Reversal":
        return "text-emerald-400";
      case "Body Worship Slave":
        return "text-blue-400";
      default:
        return "text-primary";
    }
  };

  const getHostImageUrl = () => {
    const totalPoints = Object.values(gameState.points).reduce(
      (sum, p) => sum + p,
      0,
    );
    if (totalPoints < 20) return `${import.meta.env.BASE_URL}images/host/generated_image_1.png`;
    if (totalPoints < 30) return `${import.meta.env.BASE_URL}images/host/generated_image_2.png`;
    if (totalPoints < 40) return `${import.meta.env.BASE_URL}images/host/generated_image_3.png`;
    if (totalPoints < 50) return `${import.meta.env.BASE_URL}images/host/generated_image_4.png`;
    if (totalPoints < 60) return `${import.meta.env.BASE_URL}images/host/generated_image_5.jpg`;
    if (totalPoints < 70) return `${import.meta.env.BASE_URL}images/host/generated_image_6.jpg`;
    if (totalPoints < 80) return `${import.meta.env.BASE_URL}images/host/generated_image_7.jpg`;
    return `${import.meta.env.BASE_URL}images/host/generated_image_8.jpg`;
  };

  const handleToggleCategory = (category: string) => {
    const disabled = gameState.disabledCategories || [];
    const newDisabled = disabled.includes(category)
      ? disabled.filter((c) => c !== category)
      : [...disabled, category];
    updateState({ disabledCategories: newDisabled });
  };

  const handleWeightChange = (category: string, type: "more" | "less") => {
    const currentWeight = gameState.categoryWeights[category] ?? 1;
    const raw = type === "more" ? currentWeight * 2 : currentWeight * 0.5;
    const newWeight = Math.max(0.25, Math.min(5, raw));

    if (newWeight === currentWeight) return;

    setWeightLog((prev) => [
      { category, before: currentWeight, after: newWeight, time: new Date() },
      ...prev.slice(0, 19),
    ]);
    setIsWeightsOpen(true);

    updateState({
      categoryWeights: {
        ...gameState.categoryWeights,
        [category]: newWeight,
      },
    });
  };

  const handleRandomSelect = async () => {
    if (isSpinning || isDrawing) return;

    const activeCategories = gameState.selectedCategories.filter(
      (cat) => !(gameState.disabledCategories || []).includes(cat),
    );
    if (activeCategories.length === 0) return;

    setIsSpinning(true);
    playSfx("click");
    const categories = activeCategories;
    const duration = 1500; // Shorter animation
    const interval = 75;
    const steps = duration / interval;

    let currentStep = 0;
    const timer = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * categories.length);
      setHighlightedCategory(categories[randomIndex]);
      currentStep++;

      if (currentStep >= steps) {
        clearInterval(timer);
        setHighlightedCategory(null);
        handleDraw();
        setIsSpinning(false);
      }
    }, interval);
  };

  const handleFailRule = (e: React.MouseEvent, rule: Item) => {
    e.stopPropagation();
    playSfx("boo");
    const currentPoints = gameState.points[rule.category] || 0;
    const rulePoints =
      rule.points[rule.category] ?? Object.values(rule.points)[0] ?? 0;

    updateState({
      points: {
        ...gameState.points,
        [rule.category]: Math.max(0, currentPoints - rulePoints),
      },
    });
  };

  const handleDeleteRule = (e: React.MouseEvent, ruleId: string) => {
    e.stopPropagation();
    updateState({
      activeRules: gameState.activeRules.filter((r) => r.id !== ruleId),
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {gameState.hostControlMode &&
        gameState.bedtimeTimer?.active &&
        gameState.bedtimeTimer && (
          <BedtimeTimerWidget timer={gameState.bedtimeTimer} />
        )}
      {/* Sidebar */}
      <motion.div
        animate={{ width: isSidebarCollapsed ? 80 : 320 }}
        className="border-r border-white/10 bg-black/40 backdrop-blur-md flex flex-col z-10 shadow-2xl relative"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent" />

        {/* Toggle Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="absolute -right-4 top-10 z-20 h-8 w-8 rounded-full border border-white/10 bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-primary shadow-xl"
        >
          {isSidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>

        {/* Header / Names */}
        <div
          className={`p-6 border-b border-white/10 overflow-hidden ${isSidebarCollapsed ? "items-center flex flex-col" : ""}`}
        >
          {isSidebarCollapsed ? (
            <Menu className="w-6 h-6 text-primary mb-2" />
          ) : (
            <>
              <h2 className="text-3xl font-display font-semibold gold-gradient-text mb-1 truncate">
                {gameState.wifeName}
              </h2>
              <p className="text-xs uppercase tracking-widest text-primary/70 font-semibold mb-6">
                Dominant
              </p>

              <h3 className="text-xl font-display text-muted-foreground truncate">
                {gameState.husbandName}
              </h3>
              <p className="text-xs uppercase tracking-widest text-muted-foreground/50">
                Submissive
              </p>

              <button
                onClick={() => { saveGame(undefined); setShowSaveModal(true); }}
                disabled={isSaving}
                className="mt-5 flex items-center gap-2 text-xs text-muted-foreground/50 hover:text-primary/80 transition-colors disabled:opacity-40"
                title="Save game"
              >
                <SaveIcon className="w-3.5 h-3.5" />
                {isSaving ? "Saving…" : gameState.saveCode ? `Saved · ${gameState.saveCode}` : "Save game"}
              </button>
            </>
          )}
        </div>

        {/* Progress Tracking */}
        <ScrollArea className="flex-1">
          <div className={`p-6 space-y-8 ${isSidebarCollapsed ? "px-4" : ""}`}>
            <div>
              <h4
                className={`text-sm font-semibold uppercase tracking-wider text-white mb-4 flex items-center ${isSidebarCollapsed ? "justify-center" : ""}`}
              >
                <Gavel
                  className={`w-4 h-4 text-primary ${isSidebarCollapsed ? "" : "mr-2"}`}
                />
                {!isSidebarCollapsed && "Category Progression"}
              </h4>
              <div className="space-y-5">
                {gameState.selectedCategories.map((cat) => {
                  const pts = gameState.points[cat] || 0;
                  const percent = Math.min(
                    100,
                    Math.max(
                      0,
                      (pts / (gameState.victoryPoints ?? VICTORY_POINTS)) * 100,
                    ),
                  );
                  const isDisabled = (
                    gameState.disabledCategories || []
                  ).includes(cat);
                  return (
                    <div
                      key={cat}
                      className={`space-y-2 transition-opacity ${isDisabled ? "opacity-40" : "opacity-100"}`}
                    >
                      {!isSidebarCollapsed && (
                        <div className="flex justify-between items-center text-sm">
                          <span
                            className="text-muted-foreground font-medium truncate mr-2 cursor-pointer hover:text-primary transition-colors"
                            onClick={() => handleToggleCategory(cat)}
                          >
                            {cat} {isDisabled && "(Disabled)"}
                          </span>
                          <span
                            className={`whitespace-nowrap ${pts >= 0 ? "text-primary" : "text-destructive font-bold"}`}
                          >
                            {pts} / {gameState.victoryPoints ?? VICTORY_POINTS}
                          </span>
                        </div>
                      )}
                      <div className="relative group">
                        <Progress
                          value={percent}
                          className="h-2 bg-white/5 cursor-pointer"
                          indicatorClassName={
                            pts >= 0
                              ? isDisabled
                                ? "bg-primary/50"
                                : "bg-primary"
                              : "bg-destructive"
                          }
                          onClick={() =>
                            isSidebarCollapsed && handleToggleCategory(cat)
                          }
                        />
                        {isSidebarCollapsed && (
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30">
                            {cat}
                            {isDisabled ? " (Disabled)" : ""}: {pts}/
                            {gameState.victoryPoints ?? VICTORY_POINTS}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {(gameState.queenAgendaGoals ?? []).length > 0 && (
              <div>
                <h4
                  className={`mb-4 flex items-center text-sm font-semibold uppercase tracking-wider text-white ${isSidebarCollapsed ? "justify-center" : ""}`}
                >
                  <Sparkles
                    className={`h-4 w-4 text-primary ${isSidebarCollapsed ? "" : "mr-2"}`}
                  />
                  {!isSidebarCollapsed && "Queen's Agenda"}
                </h4>
                {!isSidebarCollapsed && (
                  <>
                    <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-sm">
                      <span className="font-semibold text-primary">
                        {gameState.queenAgendaFavors ?? 0}
                      </span>{" "}
                      <span className="text-muted-foreground">
                        Favor{gameState.queenAgendaFavors === 1 ? "" : "s"} available
                      </span>
                    </div>
                    <div className="space-y-3">
                      {queenAgendaProgress.map((goal) => (
                        <div
                          key={goal.id}
                          className="rounded-lg border border-white/10 bg-black/20 px-3 py-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`text-sm font-medium ${goal.completed ? "text-primary" : "text-white"}`}
                            >
                              {goal.title}
                            </span>
                            <span className="shrink-0 text-xs text-muted-foreground">
                              {goal.completed ? "Complete" : `${goal.current}/${goal.target}`}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {goal.description}
                          </p>
                          {goal.completed && (
                            <p className="mt-2 border-t border-primary/20 pt-2 text-xs text-primary">
                              <span className="font-semibold">Reward unlocked:</span>{" "}
                              {goal.reward}
                            </p>
                          )}
                          {!goal.completed && (
                            <p className="mt-2 border-t border-white/10 pt-2 text-xs text-muted-foreground">
                              <span className="font-semibold">Surprise reward:</span>{" "}
                              {goal.rewardCategory}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Active Rules */}
            <div ref={activeRulesRef} className="scroll-mt-6">
              <h4
                className={`text-sm font-semibold uppercase tracking-wider text-white mb-4 flex items-center ${isSidebarCollapsed ? "justify-center" : ""}`}
              >
                <ShieldAlert
                  className={`w-4 h-4 text-primary ${isSidebarCollapsed ? "" : "mr-2"}`}
                />
                {!isSidebarCollapsed && "Active Rules"}
              </h4>
              {showFirstRuleReminder && !isSidebarCollapsed && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 rounded-lg border border-primary/60 bg-primary/10 p-3 shadow-[0_0_18px_rgba(245,158,11,0.16)]"
                  data-testid="rule-reminder"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-primary">
                        Rule reminder
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/90">
                        {gameState.activeRules[0] &&
                        (gameState.activeRules[0].husbandHidden ||
                          gameState.activeRules[0].wifeHidden) ? (
                          <>
                            If {gameState.husbandName} breaks this rule, tap the
                            hidden rule below to reveal it, then click{" "}
                            <span className="font-bold text-red-300">Fail</span>.
                          </>
                        ) : (
                          <>
                            If {gameState.husbandName} breaks this rule, click{" "}
                            <span className="font-bold text-red-300">Fail</span>{" "}
                            on its card below.
                          </>
                        )}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowFirstRuleReminder(false)}
                      className="h-6 shrink-0 px-2 text-[10px] text-primary hover:bg-primary/10 hover:text-primary"
                      aria-label="Dismiss rule reminder"
                    >
                      Got it
                    </Button>
                  </div>
                  <div className="mt-2 flex justify-center text-primary" aria-hidden="true">
                    <ArrowDown className="h-4 w-4 animate-bounce" />
                  </div>
                </motion.div>
              )}
              <div className="space-y-3">
                <AnimatePresence>
                  {!isSidebarCollapsed &&
                    gameState.activeRules.length === 0 && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-sm text-muted-foreground/50 italic"
                      >
                        No enduring rules currently active.
                      </motion.p>
                    )}
                  {gameState.activeRules.map((rule) => {
                    const isHiddenRule = rule.husbandHidden || rule.wifeHidden;
                    const isHidden =
                      isHiddenRule && !revealedHiddenRules.has(rule.id);
                    return (
                      <motion.div
                        key={rule.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                      >
                        {isSidebarCollapsed ? (
                          <div className="w-10 h-10 mx-auto rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary relative group cursor-help">
                            {isHiddenRule ? (
                              <Lock className="w-5 h-5 text-red-400" />
                            ) : (
                              <ShieldAlert className="w-5 h-5" />
                            )}
                            {!isHidden && (
                              <div className="absolute left-12 top-0 w-48 bg-popover p-3 rounded-lg border border-border shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30 text-xs">
                                <p className="font-bold text-white mb-1">
                                  {rn(rule.title)}
                                </p>
                                <p className="text-muted-foreground line-clamp-3">
                                  {rn(rule.description)}
                                </p>
                              </div>
                            )}
                          </div>
                        ) : isHidden ? (
                          <Card
                            className={`p-3 bg-red-950/20 border-red-500/20 border-l-2 border-l-red-500/40 relative cursor-pointer hover:bg-red-950/30 transition-colors ${showFirstRuleReminder && rule.id === gameState.activeRules[0]?.id ? "ring-2 ring-primary/80 shadow-[0_0_18px_rgba(245,158,11,0.22)]" : ""}`}
                            onClick={() =>
                              setRevealedHiddenRules(
                                (prev) => {
                                  const next = new Set(prev);
                                  next.add(rule.id);
                                  return next;
                                },
                              )
                            }
                            data-testid={`button-reveal-rule-${rule.id}`}
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <Lock className="w-3 h-3 text-red-400 shrink-0" />
                              <span className="font-medium text-sm text-red-300/70 line-clamp-1 blur-sm select-none">
                                {rn(rule.title)}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground/40 blur-sm select-none line-clamp-1 mb-2">
                              {rn(rule.description)}
                            </p>
                            <div className="flex items-center justify-center gap-2 text-xs text-red-400/70 mt-1">
                              <Eye className="w-3 h-3" />
                              <span className="uppercase tracking-wider font-semibold">
                                Tap to reveal (wife only)
                              </span>
                            </div>
                          </Card>
                        ) : (
                          <Card
                            className="p-3 bg-white/5 border-white/10 border-l-2 border-l-primary/50 relative group cursor-pointer hover:bg-white/10 transition-colors"
                            onClick={() => setSelectedRule(rule)}
                          >
                            <button
                              onClick={(e) => handleDeleteRule(e, rule.id)}
                              className="absolute top-2 right-2 p-1 rounded-full bg-black/40 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            <div className="flex justify-between items-start mb-2 pr-6">
                              <span className="font-medium text-sm text-white line-clamp-1">
                                {rn(rule.title)}
                              </span>
                              {isHiddenRule && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setRevealedHiddenRules((prev) => {
                                      const next = new Set(prev);
                                      next.delete(rule.id);
                                      return next;
                                    });
                                  }}
                                  className="ml-1 shrink-0 text-red-400/50 hover:text-red-400 transition-colors"
                                  title="Hide again"
                                >
                                  <EyeOff className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                              {rn(rule.description)}
                            </p>
                            <div className="flex gap-2 mt-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => handleFailRule(e, rule)}
                                className={`flex-1 h-7 text-xs text-destructive hover:text-destructive hover:bg-destructive/10 ${showFirstRuleReminder && rule.id === gameState.activeRules[0]?.id ? "animate-pulse ring-2 ring-destructive/70 shadow-[0_0_16px_rgba(239,68,68,0.35)]" : ""}`}
                              >
                                <AlertCircle className="w-3 h-3 mr-2" />
                                Fail
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleWeightChange(rule.category, "less");
                                }}
                                className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                                title="Less like this"
                              >
                                <ThumbsDown className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleWeightChange(rule.category, "more");
                                }}
                                className="h-7 w-7 p-0 text-muted-foreground hover:text-primary"
                                title="More like this"
                              >
                                <ThumbsUp className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 w-7 p-0 text-muted-foreground hover:text-white"
                              >
                                <Maximize2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </Card>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Category Weights */}
            {!isSidebarCollapsed &&
              (() => {
                const activeCats = gameState.selectedCategories.filter(
                  (c) => !(gameState.disabledCategories || []).includes(c),
                );
                const totalWeight = activeCats.reduce(
                  (sum, c) => sum + (gameState.categoryWeights[c] ?? 1),
                  0,
                );
                const formatWeight = (w: number) => {
                  if (w <= 0.25) return "¼×";
                  if (w <= 0.5) return "½×";
                  if (w >= 5) return "5×";
                  if (w >= 4) return "4×";
                  if (w >= 2) return "2×";
                  return "1×";
                };
                const formatTime = (d: Date) =>
                  d.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  });

                return (
                  <div>
                    <button
                      onClick={() => setIsWeightsOpen((v) => !v)}
                      className="w-full text-sm font-semibold uppercase tracking-wider text-white mb-2 flex items-center justify-between group"
                      data-testid="button-toggle-weights"
                    >
                      <span className="flex items-center">
                        <Scale className="w-4 h-4 text-primary mr-2" />
                        Category Weights
                      </span>
                      {isWeightsOpen ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      )}
                    </button>

                    <AnimatePresence>
                      {isWeightsOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2 mb-4">
                            {gameState.selectedCategories.map((cat) => {
                              const weight =
                                gameState.categoryWeights[cat] ?? 1;
                              const isDisabled = (
                                gameState.disabledCategories || []
                              ).includes(cat);
                              const chance =
                                isDisabled || totalWeight === 0
                                  ? 0
                                  : Math.round((weight / totalWeight) * 100);
                              const atMin = weight <= 0.25;
                              const atMax = weight >= 5;
                              return (
                                <div
                                  key={cat}
                                  className={`flex items-center gap-2 text-xs transition-opacity ${isDisabled ? "opacity-40" : ""}`}
                                >
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 shrink-0 text-muted-foreground hover:text-destructive disabled:opacity-30"
                                    disabled={atMin || isDisabled}
                                    onClick={() =>
                                      handleWeightChange(cat, "less")
                                    }
                                    data-testid={`button-weight-less-${cat}`}
                                  >
                                    <Minus className="w-3 h-3" />
                                  </Button>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1">
                                      <span className="text-muted-foreground truncate mr-1">
                                        {cat}
                                      </span>
                                      <span className="text-primary font-bold shrink-0">
                                        {isDisabled ? "off" : `${chance}%`}
                                      </span>
                                    </div>
                                    <div className="relative h-1 bg-white/5 rounded-full overflow-hidden">
                                      <motion.div
                                        className="absolute inset-y-0 left-0 bg-primary rounded-full"
                                        animate={{
                                          width: isDisabled
                                            ? "0%"
                                            : `${Math.min(chance, 100)}%`,
                                        }}
                                        transition={{
                                          type: "spring",
                                          stiffness: 200,
                                          damping: 20,
                                        }}
                                      />
                                    </div>
                                  </div>
                                  <span className="text-[10px] font-bold text-primary/60 w-6 text-center shrink-0">
                                    {formatWeight(weight)}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 shrink-0 text-muted-foreground hover:text-primary disabled:opacity-30"
                                    disabled={atMax || isDisabled}
                                    onClick={() =>
                                      handleWeightChange(cat, "more")
                                    }
                                    data-testid={`button-weight-more-${cat}`}
                                  >
                                    <Plus className="w-3 h-3" />
                                  </Button>
                                </div>
                              );
                            })}
                          </div>

                          {/* Weight change log */}
                          {weightLog.length > 0 && (
                            <div className="border-t border-white/10 pt-3">
                              <p className="text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-2 font-semibold">
                                Change Log
                              </p>
                              <div className="space-y-1 max-h-36 overflow-y-auto">
                                {weightLog.map((entry, i) => {
                                  const dir =
                                    entry.after > entry.before
                                      ? "text-primary"
                                      : "text-destructive";
                                  const arrow =
                                    entry.after > entry.before ? "▲" : "▼";
                                  return (
                                    <div
                                      key={i}
                                      className="flex items-center gap-2 text-[10px]"
                                    >
                                      <span className="text-muted-foreground/40 shrink-0 font-mono">
                                        {formatTime(entry.time)}
                                      </span>
                                      <span className="text-muted-foreground truncate flex-1">
                                        {entry.category}
                                      </span>
                                      <span
                                        className={`font-bold shrink-0 ${dir}`}
                                      >
                                        {arrow} {entry.before.toFixed(2)}× →{" "}
                                        {entry.after.toFixed(2)}×
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })()}

            {/* Draw Probability */}
            {!isSidebarCollapsed &&
              (() => {
                const taskPct = Math.round(gameState.taskProbability * 100);
                const rulePct = 100 - taskPct;
                return (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                      <Shuffle className="w-4 h-4 text-primary" />
                      Draw Probability
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground w-10 shrink-0">
                          Task
                        </span>
                        <div className="flex-1 relative h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-primary rounded-full"
                            animate={{ width: `${taskPct}%` }}
                            transition={{
                              type: "spring",
                              stiffness: 200,
                              damping: 20,
                            }}
                          />
                        </div>
                        <span className="text-primary font-bold w-8 text-right shrink-0">
                          {taskPct}%
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground w-10 shrink-0">
                          Rule
                        </span>
                        <div className="flex-1 relative h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-indigo-400 rounded-full"
                            animate={{ width: `${rulePct}%` }}
                            transition={{
                              type: "spring",
                              stiffness: 200,
                              damping: 20,
                            }}
                          />
                        </div>
                        <span className="text-indigo-400 font-bold w-8 text-right shrink-0">
                          {rulePct}%
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground/40 mt-2 leading-tight">
                      Adjusts automatically after each draw to favour variety.
                    </p>
                  </div>
                );
              })()}

            {/* History Button */}
            {!isSidebarCollapsed && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsHistoryOpen(true)}
                  className="w-full flex items-center gap-2 text-muted-foreground hover:text-white hover:bg-white/5 justify-start px-2 h-9"
                  data-testid="button-history"
                >
                  <History className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    Past Tasks & Rules
                  </span>
                  {gameState.completedItemIds.length > 0 && (
                    <span className="ml-auto text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold">
                      {gameState.completedItemIds.length}
                    </span>
                  )}
                </Button>
              </div>
            )}
            {isSidebarCollapsed && (
              <div className="mt-4 pt-4 border-t border-white/10 flex justify-center">
                <button
                  onClick={() => setIsHistoryOpen(true)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/10 transition-colors relative group"
                  data-testid="button-history-collapsed"
                >
                  <History className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </ScrollArea>
      </motion.div>

      {/* Main Play Area */}
      <div className="flex-1 relative p-12 overflow-y-auto flex items-center justify-center">
        <AnimatePresence>
          {drawingSelection && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{
                opacity: 1,
                scale: [1, 1.2, 1.1],
                rotate: 0,
                transition: { duration: 0.5, ease: "easeOut" },
              }}
              exit={{
                opacity: 0,
                scale: 1.5,
                filter: "blur(10px)",
                transition: { duration: 0.5 },
              }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl"
            >
              <div className="text-center space-y-8">
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    transition: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className={`text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter ${drawingCategory ? getCategoryColor(drawingCategory) : "text-primary"} drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]`}
                >
                  {drawingCategory ?? "The Host"}
                </motion.div>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "linear" }}
                  className="h-1 bg-primary/50 rounded-full shadow-[0_0_15px_rgba(var(--primary),0.5)]"
                />
                <p className="text-muted-foreground text-xl tracking-[0.5em] uppercase animate-pulse">
                  {drawingSelection === "type"
                    ? "Selecting if hubby should do a rule or a task..."
                    : `Selecting ${drawingSelection}...`}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="max-w-5xl w-full">
          {/* AI Host Commentary Section */}
          <AnimatePresence mode="wait">
            {gameState.aiCommentary && (
              <motion.div
                key={gameState.aiCommentary}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-12 flex flex-col md:flex-row gap-6 items-center md:items-start bg-black/40 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-2xl"
              >
                <motion.div
                  key={getHostImageUrl()}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-48 h-64 flex-shrink-0 rounded-xl overflow-hidden border border-primary/30 shadow-[0_0_20px_rgba(var(--primary),0.2)] bg-black/20"
                >
                  <img
                    src={getHostImageUrl()}
                    alt="The Host"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        `${import.meta.env.BASE_URL}images/host/generated_image_1.png`;
                    }}
                  />
                </motion.div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/80">
                      Transmission from The Host
                    </span>
                  </div>
                  <p className="text-xl font-display italic text-white leading-relaxed">
                    "
                    {gameState.aiCommentary ||
                      "The Host watches in silence, evaluating your every move."}
                    "
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col items-center justify-center text-center">
            {hostTakeoverActive ? (
              <Button
                onClick={() => {
                  setDrawingSelection("type");
                  drawHostTakeoverItem(undefined, {
                    onSuccess: async (item) => {
                      queueFirstRuleReminder(item);
                      setDrawingCategory(item.category);
                      setTimeout(() => {
                        setDrawingSelection(item.type);
                      }, 800);
                      playSfx("transition");
                      queryClient.invalidateQueries({ queryKey: [api.state.get.path] });
                      if (item.type === "rule") {
                        startCommentaryPolling();
                        fetch("/api/commentary/rule", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ ruleId: item.id, category: item.category }),
                        }).catch((e) => console.error("Failed to trigger rule commentary", e));
                      }
                      setTimeout(() => {
                        setDrawingCategory(null);
                        setDrawingSelection(null);
                        setModalItem(item);
                      }, 2500);
                    },
                    onError: () => {
                      setDrawingSelection(null);
                      toast({
                        title: "No host takeover tasks left",
                        description: "All Host Takeover tasks have been completed.",
                        variant: "destructive",
                      });
                    },
                  });
                }}
                disabled={isDrawing}
                size="lg"
                className="bg-primary/20 hover:bg-primary/30 border border-primary/50 text-primary hover-elevate group h-32 px-16 text-3xl font-bold shadow-2xl shadow-primary/20"
                data-testid="button-host-control-draw"
              >
                <Sparkles
                  className={`w-10 h-10 mr-4 ${isDrawing ? "animate-spin" : "group-hover:animate-pulse"}`}
                />
                Let the host choose what to do with you two next
              </Button>
            ) : (
              <>
                <Button
                  onClick={handleRandomSelect}
                  disabled={isSpinning || isDrawing}
                  size="lg"
                  className="bg-primary/20 hover:bg-primary/30 border border-primary/50 text-primary hover-elevate group h-32 px-16 text-3xl font-bold shadow-2xl shadow-primary/20"
                  data-testid="button-host-draw"
                >
                  <Sparkles
                    className={`w-10 h-10 mr-4 ${isSpinning ? "animate-spin" : "group-hover:animate-pulse"}`}
                  />
                  Let the host choose the next category for your subby hubby
                </Button>

                <p className="text-muted-foreground mt-4 mb-6 text-sm uppercase tracking-widest opacity-60">
                  — or wife chooses —
                </p>

                <div className="flex flex-wrap gap-3 justify-center">
                  {gameState.selectedCategories
                    .filter(
                      (cat) => !(gameState.disabledCategories || []).includes(cat),
                    )
                    .map((cat) => (
                      <motion.div
                        key={cat}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <Button
                          variant="outline"
                          onClick={() => handleDraw(cat)}
                          disabled={isDrawing || isSpinning}
                          className={`border-white/20 text-muted-foreground hover:border-primary/60 hover:text-primary hover:bg-primary/10 transition-all font-medium ${getCategoryColor(cat).replace("text-", "hover:text-")}`}
                          data-testid={`button-draw-category-${cat}`}
                        >
                          {cat}
                        </Button>
                      </motion.div>
                    ))}
                </div>
              </>
            )}

            {isHostChatUnlocked(gameState.completedItemIds) && (
              <Button
                variant="outline"
                onClick={() => setIsHostChatOpen(true)}
                className="mt-6 h-auto min-h-[4.5rem] w-full max-w-xl justify-start gap-3 rounded-xl border-primary/40 bg-black/20 px-3 py-3 text-left text-primary shadow-[0_0_24px_rgba(245,185,75,0.08)] hover:bg-primary/10"
                data-testid="button-open-host-chat"
                aria-label="Open a private message from the Host, beta feature"
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-primary/50 shadow-[0_0_16px_rgba(245,185,75,0.2)]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/host/generated_image_6.png`}
                    alt=""
                    className="h-full w-full object-cover object-[center_24%]"
                  />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-emerald-400" />
                </span>
                <span className="min-w-0 flex-1 whitespace-normal text-sm font-semibold leading-snug text-white">
                  A private message from the Host
                </span>
                <span className="hc-trigger-beta">BETA</span>
              </Button>
            )}

            <p className="text-muted-foreground mt-6 text-lg italic">
              Compliance is your only path to progression,{" "}
              {gameState.husbandName}.
            </p>
          </div>
        </div>
      </div>

      <DrawModal
        item={modalItem}
        gameState={gameState}
        isOpen={!!modalItem}
        onClose={handleDrawModalClose}
        onTaskComplete={startCommentaryPolling}
        onReroll={handleAgendaReroll}
        isRerolling={isRerolling}
      />

      <DebugTaskLauncher
        items={allItems ?? []}
        onOpenTask={(task) => setModalItem(task)}
      />

      <HostChatDialog
        open={isHostChatOpen}
        onOpenChange={setIsHostChatOpen}
        wifeName={gameState.wifeName}
      />

      <RuleDetailModal
        rule={selectedRule}
        isOpen={!!selectedRule}
        onClose={() => setSelectedRule(null)}
      />

      <RuleDetailModal
        rule={selectedHistoryItem}
        isOpen={!!selectedHistoryItem}
        onClose={() => setSelectedHistoryItem(null)}
      />

      {/* History Modal */}
      <Dialog open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
        <DialogContent className="sm:max-w-lg glass-panel border-white/10 max-h-[80vh] flex flex-col">
          <DialogHeader className="shrink-0">
            <DialogTitle className="flex items-center gap-2 text-white font-display">
              <History className="w-5 h-5 text-primary" />
              Past Tasks & Rules
              <span className="ml-auto text-xs font-normal text-muted-foreground">
                {gameState.completedItemIds.length} completed
              </span>
            </DialogTitle>
          </DialogHeader>
          <ScrollArea className="flex-1 overflow-hidden">
            <div className="space-y-3 pr-4">
              {gameState.completedItemIds.length === 0 ? (
                <p className="text-muted-foreground text-sm italic text-center py-8">
                  No tasks or rules completed yet.
                </p>
              ) : (
                gameState.completedItemIds.map((id) => {
                  const item = allItems?.find((i) => i.id === id);
                  if (!item) return null;
                  return (
                    <div
                      key={id}
                      className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1 cursor-pointer hover:bg-white/10 hover:border-white/20 transition-colors group"
                      onClick={() => {
                        setIsHistoryOpen(false);
                        setSelectedHistoryItem(item);
                      }}
                      data-testid={`history-item-${id}`}
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge
                          variant="outline"
                          className={`text-[10px] uppercase tracking-widest font-semibold shrink-0 ${item.type === "rule" ? "border-indigo-500/50 text-indigo-400" : "border-primary/50 text-primary"}`}
                        >
                          {item.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground/60 truncate flex-1">
                          {item.category}
                        </span>
                        <Badge
                          variant="outline"
                          className={`text-[10px] shrink-0 ${item.difficulty === "easy" ? "border-emerald-500/30 text-emerald-400" : item.difficulty === "medium" ? "border-amber-500/30 text-amber-400" : "border-rose-500/30 text-rose-400"}`}
                        >
                          {item.difficulty}
                        </Badge>
                        <Maximize2 className="w-3 h-3 text-muted-foreground/30 group-hover:text-muted-foreground/70 transition-colors shrink-0" />
                      </div>
                      <p className="text-sm font-medium text-white leading-snug">
                        {rn(item.title)}
                      </p>
                      <p className="text-xs text-muted-foreground/70 line-clamp-2 leading-relaxed">
                        {rn(item.description)}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      <SaveGameModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        existingCode={saveData?.saveCode ?? gameState.saveCode}
      />
    </div>
  );
}
