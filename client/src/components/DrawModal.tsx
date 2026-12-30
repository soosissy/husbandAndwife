import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Item, GameState } from "@shared/schema";
import { useUpdateState, useCompleteTask } from "@/hooks/use-game";
import { resolveNames } from "@/lib/utils";
import { PaginatedText } from "@/components/PaginatedText";
import { DiceRoller } from "@/components/DiceRoller";
import { TaskImages } from "@/components/TaskImages";
import { ComplimentTimer } from "@/components/ComplimentTimer";
import { TaskCountdownTimer } from "@/components/TaskCountdownTimer";
import { MetronomeWidget } from "@/components/MetronomeWidget";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import {
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Coins,
  Sparkles,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  ChevronRight,
  Plus,
  Minus,
  Shuffle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, type PointerEvent } from "react";
import confetti from "canvas-confetti";
import { useAudio } from "@/hooks/use-audio";

function PrivateModifierNote({ gameState }: { gameState: GameState }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="mt-4">
      <button
        onClick={() => setRevealed((r) => !r)}
        className="w-full flex items-center justify-between gap-2 rounded-lg border border-amber-500/30 bg-amber-950/20 px-4 py-2.5 text-left transition-all hover:bg-amber-950/35"
        data-testid="button-private-modifier-reveal"
      >
        <div className="flex items-center gap-2">
          <span className="text-amber-400 text-sm">🔒</span>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {gameState.wifeName ? `${gameState.wifeName}: ` : ""}Private Note —
            Tap to {revealed ? "Hide" : "Read"} (only when hubby is looking
            away)
          </span>
        </div>
        <span className="text-amber-400/60 text-xs">
          {revealed ? "▲" : "▼"}
        </span>
      </button>
      {revealed && (
        <div className="mt-2 space-y-2">
          {gameState.ballSlapPenaltyActive && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/30 px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-widest text-red-400 mb-1">
                👊 Ball Slap Penalty (Secret)
              </p>
              <p className="text-sm text-red-300/80">
                If he glances at your tits or ass without permission during this
                task — deliver three HARD ball slaps with zero mercy. No
                warning. Point, tell him to spread, and slap. If he asks why,
                give him two more and smile.
              </p>
            </div>
          )}
          {gameState.deepAnalTrainingActive && (
            <div className="rounded-lg border border-purple-500/40 bg-purple-950/30 px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-1">
                🔮 Anal Training (Secret)
              </p>
              <p className="text-sm text-purple-300/80">
                Before this task: extra stretching until his hole is ready for
                your fist, then insert the largest plug. He thanks you before
                beginning.
              </p>
            </div>
          )}
          {gameState.longTermChastityActive && (
            <div className="rounded-lg border border-pink-500/40 bg-pink-950/30 px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-1">
                🔒 Chastity Lock (Secret)
              </p>
              <p className="text-sm text-pink-300/80">
                His denial does not end when the game does. His cage stays
                locked until you decide otherwise. You own his release long
                after tonight.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface DrawModalProps {
  item: Item | null;
  gameState: GameState;
  isOpen: boolean;
  onClose: () => void;
  onTaskComplete?: () => void;
  onReroll?: (itemId: string, category: string) => void;
  isRerolling?: boolean;
}

export function DrawModal({
  item,
  gameState,
  isOpen,
  onClose,
  onTaskComplete,
  onReroll,
  isRerolling = false,
}: DrawModalProps) {
  const { mutate: updateState } = useUpdateState();
  const { mutate: completeTask, isPending } = useCompleteTask();
  const queryClient = useQueryClient();
  const { playSfx } = useAudio();
  const rn = (text: string) =>
    resolveNames(text, gameState.wifeName, gameState.husbandName);
  const isHostTakeoverItem = item?.category === "Host Takeover";
  const [animation, setAnimation] = useState<"success" | "failure" | null>(
    null,
  );
  const [tipMode, setTipMode] = useState(false);
  const [tipAmount, setTipAmount] = useState(0);
  const [husbandConfirmed, setHusbandConfirmed] = useState(false);
  const [wifeConfirmed, setWifeConfirmed] = useState(false);
  const [husbandReadHidden, setHusbandReadHidden] = useState(false);
  const [isTaskDescriptionComplete, setIsTaskDescriptionComplete] =
    useState(false);
  const [showMetronome, setShowMetronome] = useState(false);
  const tipHoldTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tipHoldIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );
  const tipHoldActiveRef = useRef(false);
  const tipPointerActiveRef = useRef(false);

  useEffect(() => {
    if (item) {
      setHusbandConfirmed(!item.husbandHidden);
      setWifeConfirmed(!item.wifeHidden);
      setHusbandReadHidden(!(item.wifeHidden && item.husbandDescription));
      setIsTaskDescriptionComplete(false);
      setShowMetronome(Boolean(item.metronome));
      setTipMode(false);
      setTipAmount(0);
    }
  }, [item?.id]);

  const stopTipHold = () => {
    if (tipHoldTimeoutRef.current) {
      clearTimeout(tipHoldTimeoutRef.current);
      tipHoldTimeoutRef.current = null;
    }
    if (tipHoldIntervalRef.current) {
      clearInterval(tipHoldIntervalRef.current);
      tipHoldIntervalRef.current = null;
    }
  };

  useEffect(() => stopTipHold, []);

  if (!item) return null;

  if (isOpen && item.wifeHidden && !wifeConfirmed) {
    return (
      <AnimatePresence>
        <motion.div
          key="wife-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            className="absolute inset-0 bg-pink-950/20"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 text-center px-8 max-w-2xl">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-3 bg-pink-900/40 border border-pink-500/50 rounded-full px-6 py-3">
                <motion.div
                  className="w-3 h-3 rounded-full bg-pink-500"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
                <span className="text-pink-400 uppercase tracking-[0.3em] text-sm font-bold">
                  Husband's Eyes Only
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight"
            >
              WIFE
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="h-1 bg-pink-500 rounded-full mb-6 mx-auto w-48"
            />

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="text-3xl md:text-4xl font-display text-pink-400 mb-4 uppercase tracking-widest"
            >
              Look Away
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="text-xl text-muted-foreground mb-4"
            >
              Turn your head and close your eyes. This task is for him alone —
              let him squirm without your gaze.
            </motion.p>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.05, 1], opacity: 1 }}
              transition={{
                delay: 1.6,
                duration: 0.5,
                scale: { repeat: Infinity, duration: 2 },
              }}
              className="mt-6 mb-12 inline-block border-2 border-pink-500/60 rounded-2xl px-8 py-4 bg-pink-950/30"
            >
              <span className="text-2xl font-bold text-pink-400 uppercase tracking-[0.4em]">
                ⚠ NO PEEKING ⚠
              </span>
            </motion.div>

            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0 }}
            >
              <Button
                onClick={() => setWifeConfirmed(true)}
                size="lg"
                data-testid="button-wife-hidden-confirm"
                className="h-16 px-10 text-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all"
              >
                {gameState.husbandName} — tap here once{" "}
                {gameState.wifeName || "she"} is looking away to read your task
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  if (
    isOpen &&
    item.wifeHidden &&
    item.husbandDescription &&
    !husbandReadHidden
  ) {
    return (
      <AnimatePresence>
        <motion.div
          key="husband-read-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-y-auto"
        >
          <motion.div
            className="absolute inset-0 bg-pink-950/20"
            animate={{ opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 text-center px-8 py-12 max-w-2xl w-full">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-3 bg-pink-900/40 border border-pink-500/50 rounded-full px-6 py-3">
                <span className="text-pink-400 uppercase tracking-[0.3em] text-sm font-bold">
                  For {gameState.husbandName || "Husband"}'s Eyes Only
                </span>
              </div>
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-3xl md:text-4xl font-display font-bold text-white mb-2 leading-tight"
            >
              {rn(item.title)}
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="h-0.5 bg-pink-500/60 rounded-full mb-6 mx-auto w-32"
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="rounded-2xl border border-pink-500/30 bg-pink-950/20 px-6 py-6 text-left mb-8"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-3">
                Your Secret Instructions
              </p>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed whitespace-pre-line">
                {item.husbandDescription}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="text-sm text-muted-foreground mb-6"
            >
              Read it carefully. When you're ready, hand the device back to{" "}
              {gameState.wifeName || "her"} so she can judge your performance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex justify-center"
            >
              <Button
                onClick={() => setHusbandReadHidden(true)}
                size="lg"
                data-testid="button-husband-read-hidden-next"
                className="h-14 px-10 text-lg bg-pink-600 hover:bg-pink-500 text-white transition-all"
              >
                Next
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  if (isOpen && item.husbandHidden && !husbandConfirmed) {
    return (
      <AnimatePresence>
        <motion.div
          key="husband-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            className="absolute inset-0 bg-red-950/20"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 text-center px-8 max-w-2xl">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-3 bg-red-900/40 border border-red-500/50 rounded-full px-6 py-3">
                <motion.div
                  className="w-3 h-3 rounded-full bg-red-500"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
                <span className="text-red-400 uppercase tracking-[0.3em] text-sm font-bold">
                  Private — Eyes Only
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight"
            >
              HUSBAND
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="h-1 bg-red-500 rounded-full mb-6 mx-auto w-48"
            />

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="text-3xl md:text-4xl font-display text-red-400 mb-4 uppercase tracking-widest"
            >
              Face The Wall
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="text-xl text-muted-foreground mb-4"
            >
              Hands behind your back. Stay there like the obedient show-pet you
              are.
            </motion.p>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.05, 1], opacity: 1 }}
              transition={{
                delay: 1.6,
                duration: 0.5,
                scale: { repeat: Infinity, duration: 2 },
              }}
              className="mt-6 mb-12 inline-block border-2 border-red-500/60 rounded-2xl px-8 py-4 bg-red-950/30"
            >
              <span className="text-2xl font-bold text-red-400 uppercase tracking-[0.4em]">
                ⚠ DO NOT PEEK ⚠
              </span>
            </motion.div>

            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0 }}
            >
              <Button
                onClick={() => setHusbandConfirmed(true)}
                size="lg"
                data-testid="button-husband-hidden-confirm"
                className="h-16 px-10 text-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all"
              >
                {gameState.wifeName} — tap here when he's facing away, he is not
                permitted to read this task
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  const itemPoints =
    item.points[item.category] ?? Object.values(item.points)[0] ?? 0;
  const hostTaskPointsIgnored = isHostTakeoverItem;
  const isCurrentUnratedTask =
    item.type === "task" &&
    gameState.completedItemIds.at(-1) === item.id &&
    !(gameState.itemRatings ?? []).some((rating) => rating.itemId === item.id);

  const handleWeightChange = (type: "more" | "less") => {
    const currentWeight = gameState.categoryWeights[item.category] ?? 1;
    // 2× and 0.5× are true multiplicative inverses: more then less returns to original weight.
    // Floor 0.25 → ~5% min draw chance (significantly reduced, not eliminated).
    // Cap 5 → ~55% max draw chance (dominant, but not certain).
    const newWeight = type === "more" ? currentWeight * 2 : currentWeight * 0.5;

    updateState({
      categoryWeights: {
        ...gameState.categoryWeights,
        [item.category]: Math.max(0.25, Math.min(5, newWeight)),
      },
    });
  };

  const handleAction = (type: "succeed" | "fail" | "add_rule") => {
    if (type === "add_rule") {
      playSfx("cheer");
      // Rule was already added to activeRules and completedItemIds by drawItem() on the server.
      // Invalidate the cache to fetch the latest state, then close the modal.
      queryClient.invalidateQueries({ queryKey: [api.state.get.path] });
      onClose();
      return;
    }

    if (type === "succeed") {
      playSfx("cheer");
      setAnimation("success");
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#f59e0b", "#fbbf24", "#fcd34d"],
      });
    } else {
      playSfx("boo");
      setAnimation("failure");
    }

    // Delay the actual update slightly to show animation
    // if (type === 'succeed' || type === 'fail') {
    //   return; // Wait for user to click "Continue"
    // }

    // Removed the return above so it handles the state update immediately or we rely on handleContinue
  };

  const handleGoToTip = () => setTipMode(true);

  const adjustTip = (amount: number) => {
    setTipAmount((current) => current + amount);
  };

  const startTipHold =
    (amount: number) => (event: PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      stopTipHold();
      tipHoldActiveRef.current = false;
      tipPointerActiveRef.current = true;
      adjustTip(amount);
      tipHoldTimeoutRef.current = setTimeout(() => {
        tipHoldActiveRef.current = true;
        adjustTip(amount);
        tipHoldIntervalRef.current = setInterval(() => {
          adjustTip(amount);
        }, 60);
      }, 1000);
    };

  const handleTipClick = (amount: number) => {
    // Pointer presses adjust immediately. Ignore the synthetic click that
    // browsers dispatch on release so a normal click remains exactly +1/-1.
    if (tipPointerActiveRef.current) {
      tipPointerActiveRef.current = false;
      tipHoldActiveRef.current = false;
      return;
    }
    adjustTip(amount);
  };

  const cancelTipHold = () => {
    stopTipHold();
    tipPointerActiveRef.current = false;
    tipHoldActiveRef.current = false;
  };

  const handleContinue = () => {
    const wifeInput = animation === "success" ? "pass" : "fail";
    onTaskComplete?.();
    completeTask(
      {
        taskId: item.id,
        wifeInput,
        category: item.category,
        tip: hostTaskPointsIgnored ? 0 : tipAmount,
      },
      {
        onSuccess: () => {
          setAnimation(null);
          setTipMode(false);
          setTipAmount(0);
          onClose();
        },
      },
    );
  };

  const getCategoryStyle = (category: string) => {
    switch (category) {
      case "Chastity Slave":
        return "border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.2)] bg-indigo-950/20";
      case "Fucktoy Sex Slave":
        return "border-rose-500/50 shadow-[0_0_20px_rgba(244,63,94,0.2)] bg-rose-950/20";
      case "Sissy Slave":
        return "border-pink-500/50 shadow-[0_0_20px_rgba(236,72,153,0.2)] bg-pink-950/20";
      case "Pet Slave":
        return "border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.2)] bg-amber-950/20";
      case "Pain & Discipline Slave":
        return "border-red-600/50 shadow-[0_0_20px_rgba(220,38,38,0.2)] bg-red-950/20";
      case "Humiliation Slave":
        return "border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.2)] bg-purple-950/20";
      case "Role Reversal":
        return "border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.2)] bg-emerald-950/20";
      case "Body Worship Slave":
        return "border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.2)] bg-blue-950/20";
      default:
        return "border-primary/20 bg-black/40";
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "easy":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "medium":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "hard":
        return "bg-rose-500/20 text-rose-400 border-rose-500/30";
      default:
        return "";
    }
  };

  return (
    <Dialog open={isOpen}>
      <DialogContent
        showCloseButton={false}
        onInteractOutside={(event) => event.preventDefault()}
        onEscapeKeyDown={(event) => event.preventDefault()}
        className={`sm:max-w-xl w-[calc(100vw-2rem)] glass-panel overflow-hidden transition-all duration-700 h-[min(90vh,48rem)] max-h-[calc(100dvh-2rem)] !flex flex-col ${getCategoryStyle(item.category)}`}
      >
        <AnimatePresence mode="wait">
          {tipMode ? (
            <motion.div
              key="tip-step"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="py-10 flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
                  {gameState.wifeName
                    ? `${gameState.wifeName}'s Verdict`
                    : "Wife's Verdict"}
                </p>
                <h2 className="text-2xl font-display font-bold text-white">
                  Adjust the award
                </h2>
                <p className="text-sm text-muted-foreground max-w-xs">
                  {hostTaskPointsIgnored
                    ? "The Host sequence advances only when the task is judged."
                    : animation === "success"
                      ? "Did he earn the full points — or more, or less?"
                      : "Should the penalty be softened or sharpened?"}
                </p>
              </div>
              <div className="flex flex-col items-center gap-1 text-sm text-muted-foreground">
                <span>
                  {hostTaskPointsIgnored ? (
                    <span className="text-primary font-bold">
                      Host sequence objective
                    </span>
                  ) : (
                    <>
                      Base:{" "}
                      <span
                        className={
                          animation === "success"
                            ? "text-primary font-bold"
                            : "text-destructive font-bold"
                        }
                      >
                        {animation === "success" ? "+" : "-"}
                        {itemPoints} pts
                      </span>
                    </>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-5">
                <button
                  onClick={() => handleTipClick(-1)}
                  onPointerDown={startTipHold(-1)}
                  onPointerUp={stopTipHold}
                  onPointerCancel={cancelTipHold}
                  onPointerLeave={cancelTipHold}
                  data-testid="button-tip-decrease"
                  aria-label="Decrease performance points"
                  className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-all active:scale-95"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <div className="w-20 text-center">
                  <span
                    className={`text-4xl font-display font-bold tabular-nums ${tipAmount > 0 ? "text-primary" : tipAmount < 0 ? "text-destructive" : "text-white/40"}`}
                  >
                    {tipAmount > 0 ? "+" : ""}
                    {tipAmount}
                  </span>
                </div>
                <button
                  onClick={() => handleTipClick(1)}
                  onPointerDown={startTipHold(1)}
                  onPointerUp={stopTipHold}
                  onPointerCancel={cancelTipHold}
                  onPointerLeave={cancelTipHold}
                  data-testid="button-tip-increase"
                  aria-label="Increase performance points"
                  className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-all active:scale-95"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="text-sm text-muted-foreground">
                {hostTaskPointsIgnored ? (
                  <span className="text-white font-bold">
                    No points — sequence progress only
                  </span>
                ) : (
                  <>
                    Net:{" "}
                    <span className="text-white font-bold">
                      {animation === "success" ? "+" : "-"}
                      {Math.max(
                        0,
                        itemPoints +
                          (animation === "success" ? tipAmount : -tipAmount),
                      )}{" "}
                      pts
                    </span>
                  </>
                )}
              </div>
              {!hostTaskPointsIgnored && (
                <p className="text-[11px] text-muted-foreground/70">
                  Click for ±1 · hold 1 second to adjust quickly
                </p>
              )}
              <div className="flex gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setTipMode(false);
                    setTipAmount(0);
                  }}
                  className="text-muted-foreground hover:text-white"
                >
                  ← Back
                </Button>
                <Button
                  onClick={handleContinue}
                  disabled={isPending}
                  className={
                    animation === "success"
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 min-w-[140px]"
                      : "min-w-[140px]"
                  }
                  variant={animation === "failure" ? "destructive" : "default"}
                  data-testid="button-tip-confirm"
                >
                  {isPending ? "Saving…" : "Confirm"}
                </Button>
              </div>
            </motion.div>
          ) : animation === "success" ? (
            <motion.div
              key="success-anim"
              initial={{ scale: 0.5, opacity: 0, rotate: 10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 1.5, opacity: 0, filter: "blur(20px)" }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-6"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    "0 0 20px rgba(var(--primary), 0.3)",
                    "0 0 50px rgba(var(--primary), 0.6)",
                    "0 0 20px rgba(var(--primary), 0.3)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/50"
              >
                <Sparkles className="w-12 h-12 text-primary" />
              </motion.div>
              <div className="space-y-2">
                <h2 className="text-4xl font-display font-bold gold-gradient-text tracking-tight">
                  Success!
                </h2>
                <p className="text-muted-foreground text-lg">
                  {hostTaskPointsIgnored
                    ? item.id === "ht-t10"
                      ? "Host's Finale completed. Victory unlocked."
                      : "Host sequence advanced."
                    : `Compliance rewarded. +${itemPoints} Points.`}
                </p>
              </div>
              <Button
                onClick={hostTaskPointsIgnored ? handleContinue : handleGoToTip}
                className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[140px]"
              >
                {hostTaskPointsIgnored ? "Continue →" : "Rate Performance →"}
              </Button>
            </motion.div>
          ) : animation === "failure" ? (
            <motion.div
              key="failure-anim"
              initial={{ x: -50, opacity: 0, skewX: 10 }}
              animate={{
                x: [0, -10, 10, -10, 10, 0],
                opacity: 1,
                skewX: 0,
              }}
              exit={{ scale: 0.5, opacity: 0, rotate: -10 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-6"
            >
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="w-24 h-24 rounded-full bg-destructive/20 flex items-center justify-center border-2 border-destructive/50 shadow-[0_0_40px_rgba(239,68,68,0.4)]"
              >
                <AlertTriangle className="w-12 h-12 text-destructive" />
              </motion.div>
              <div className="space-y-2">
                <h2 className="text-4xl font-display font-bold text-destructive tracking-tight">
                  Failure
                </h2>
                <p className="text-muted-foreground text-lg">
                  {hostTaskPointsIgnored
                    ? "The Host sequence does not advance on failure."
                    : `Disobedience noted. -${itemPoints} Points.`}
                </p>
              </div>
              <Button
                onClick={hostTaskPointsIgnored ? handleContinue : handleGoToTip}
                variant="destructive"
                className="min-w-[140px]"
              >
                {hostTaskPointsIgnored ? "Continue →" : "Rate Performance →"}
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -30, filter: "blur(5px)" }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="flex flex-col min-h-0 flex-1"
            >
              <DialogHeader className="space-y-4 shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <Badge
                      variant="outline"
                      className="border-primary/50 text-primary uppercase tracking-widest text-[10px] font-semibold"
                    >
                      {item.type === "rule" ? "Rule" : "Task"}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="uppercase tracking-widest text-[10px] font-bold bg-primary/20 text-primary border-none"
                    >
                      {item.category}
                    </Badge>
                  </div>
                  <Badge
                    variant="outline"
                    className={getDifficultyColor(item.difficulty)}
                  >
                    {item.difficulty}
                  </Badge>
                </div>
                <DialogTitle className="text-3xl font-display font-medium leading-tight text-white">
                  {rn(item.title)}
                </DialogTitle>
              </DialogHeader>

              <div className="flex-1 overflow-y-auto min-h-0 my-4 pr-1">
                <div
                  className={
                    item.images?.length &&
                    !/\{image_\d+\}/i.test(item.description)
                      ? "grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(12rem,18rem)]"
                      : "space-y-4"
                  }
                >
                  {item.images?.length &&
                  !/\{image_\d+\}/i.test(item.description) ? (
                    <TaskImages
                      images={item.images}
                      title={rn(item.title)}
                      className="order-first md:sticky md:top-0"
                    />
                  ) : null}

                  <div className="min-w-0 space-y-4">
                    <PaginatedText
                      text={item.description}
                      className="text-lg md:text-xl text-muted-foreground leading-relaxed"
                      wifeName={gameState.wifeName}
                      husbandName={gameState.husbandName}
                      images={item.images}
                      imageTitle={rn(item.title)}
                      onCompleteChange={setIsTaskDescriptionComplete}
                      onMetronomeOpen={() => setShowMetronome(true)}
                    />

                    {item.timer && item.timerType === "compliment" && (
                      <ComplimentTimer />
                    )}

                    {item.timer &&
                      item.timerType === "countdown" &&
                      item.timerDurationSeconds && (
                        <TaskCountdownTimer
                          durationSeconds={item.timerDurationSeconds}
                        />
                      )}

                    {item.diceroll && item.dicetype && (
                      <DiceRoller diceType={item.dicetype} />
                    )}

                    {/* Active modifier instructions — private, wife-only tap-to-reveal */}
                    {(gameState.ballSlapPenaltyActive ||
                      gameState.deepAnalTrainingActive ||
                      gameState.longTermChastityActive) &&
                      item.type === "task" && (
                        <PrivateModifierNote gameState={gameState} />
                      )}
                  </div>
                </div>
              </div>

              <div className="py-4 border-t border-white/10 flex items-center justify-between text-sm shrink-0">
                <div className="flex items-center gap-3 text-primary/80 font-medium">
                  <Coins className="w-5 h-5" />
                  {hostTaskPointsIgnored
                    ? "Host sequence objective — no points"
                    : `Value: ${itemPoints} Points`}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleWeightChange("less")}
                    className="h-8 px-2 text-muted-foreground hover:text-destructive"
                    title="Less like this"
                  >
                    <ThumbsDown className="w-4 h-4 mr-1" />
                    <span className="text-[10px] uppercase font-bold">
                      Less
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleWeightChange("more")}
                    className="h-8 px-2 text-muted-foreground hover:text-primary"
                    title="More like this"
                  >
                    <ThumbsUp className="w-4 h-4 mr-1" />
                    <span className="text-[10px] uppercase font-bold">
                      More
                    </span>
                  </Button>
                </div>
              </div>

              {isCurrentUnratedTask &&
                (gameState.queenAgendaFavors ?? 0) > 0 &&
                onReroll &&
                !animation && (
                  <div className="shrink-0 pb-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onReroll(item.id, item.category)}
                      disabled={isRerolling || isPending}
                      className="w-full border-primary/40 text-primary hover:bg-primary/10"
                      data-testid="button-spend-agenda-favor"
                    >
                      <Shuffle className="w-4 h-4 mr-2" />
                      {isRerolling
                        ? "Drawing an alternate…"
                        : "Spend 1 Favor to reroll this task"}
                    </Button>
                    <p className="mt-1 text-center text-[11px] text-muted-foreground/70">
                      This card will be discarded without a verdict.
                    </p>
                  </div>
                )}

              <DialogFooter className="flex-col sm:flex-row gap-3 sm:gap-2 shrink-0">
                {item.type === "task" ? (
                  <>
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto border-destructive/50 text-destructive hover:bg-destructive/10"
                      onClick={() => handleAction("fail")}
                      disabled={
                        isPending || !!animation || !isTaskDescriptionComplete
                      }
                      title={
                        isTaskDescriptionComplete
                          ? undefined
                          : "Read the full task before completing it"
                      }
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      {hostTaskPointsIgnored
                        ? "Failed"
                        : `Failed (-${itemPoints})`}
                    </Button>
                    <Button
                      className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => handleAction("succeed")}
                      disabled={
                        isPending || !!animation || !isTaskDescriptionComplete
                      }
                      title={
                        isTaskDescriptionComplete
                          ? undefined
                          : "Read the full task before completing it"
                      }
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      {hostTaskPointsIgnored
                        ? "Succeeded"
                        : `Succeeded (+${itemPoints})`}
                    </Button>
                  </>
                ) : (
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => handleAction("add_rule")}
                    disabled={
                      isPending || !!animation || !isTaskDescriptionComplete
                    }
                    title={
                      isTaskDescriptionComplete
                        ? undefined
                        : "Read the full rule before acknowledging it"
                    }
                  >
                    <ShieldAlert className="w-4 h-4 mr-2" />
                    Acknowledge & Enact Rule
                  </Button>
                )}
              </DialogFooter>
            </motion.div>
          )}
        </AnimatePresence>
        {showMetronome && item.metronome && (
          <MetronomeWidget
            mode={item.metronomeMode}
            defaultBpm={item.metronomeBpm}
            defaultDurationSeconds={item.metronomeDurationSeconds}
            onClose={() => setShowMetronome(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
