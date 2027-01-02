import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCategories, useUpdateState, useGameState } from "@/hooks/use-game";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipPortal,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Info, RefreshCcw, Lock, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAudio } from "@/hooks/use-audio";
import { QUEEN_AGENDA_OPTIONS } from "@shared/queen-agenda";
import type { QueenAgendaGoal } from "@shared/schema";

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "Chastity Slave":
    "The Host turns chastity into a private game of teasing, patient service, and almost-rewards. Any device, key agreement, and playtime stay comfortable, negotiated, and easy to end.",
  "Fucktoy Sex Slave":
    "The Host turns eager service into the main event. Each round explores a new way he can be useful, building from teasing preparation toward a more demanding performance.",
  "Man-Doll Slave":
    "Under the Host's spotlight, he becomes her living doll: dressed, posed, and sent through increasingly intimate demonstrations of obedience. Can this perfect little display stay composed as the rounds heat up?",
  "Pet Slave":
    "The Host calls her devoted pet to the floor for playful obedience, eager service, and affectionate rewards. Each round deepens their owner-and-pet dynamic and tests how quickly he responds.",
  "Pain & Discipline Slave":
    "The Host tests his composure with controlled discipline and sensation. The rounds build in intensity while the couple stays within their agreed limits, turning every reaction into part of the show.",
  "Humiliation Slave":
    "The Host puts the spotlight on blushes, silly reveals, and private performance. Costume, voice, and service challenges build playful embarrassment without carrying rules beyond the scene.",
  "Roleplay Slave":
    "Choose a premise and step into character. The Host introduces the scene, then guided dialogue and follow-up draws let each short story develop before the couple chooses its ending.",
  "She Wears the Pants":
    "The Host hands her the household authority. Uniforms, small service tasks, and flirtatious challenges keep the power shift focused on her decisions, with no real chores or duties beyond the game.",
  "Body Worship Slave":
    "The Host puts her at the center of the show. Permission-led worship moves through sensory attention, specific praise, teasing, and service while she chooses the pace and what feels welcome.",
};

function CategoryDescription({ category }: { category: string }) {
  return (
    <>
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
        {category}
      </p>
      <p>{CATEGORY_DESCRIPTIONS[category]}</p>
    </>
  );
}

export function CategorySelectionPhase() {
  const { data: categories, isLoading, isError, refetch } = useCategories();
  const { data: gameState } = useGameState();
  const { mutate: updateState, isPending } = useUpdateState();
  const [slots, setSlots] = useState<string[]>([]);
  const [agendaGoals, setAgendaGoals] = useState<QueenAgendaGoal[]>([]);
  const { playSfx } = useAudio();

  // Initialize random 4 slots when categories load
  useEffect(() => {
    if (categories && slots.length === 0 && categories.length >= 4) {
      const shuffled = Array.from(new Set(categories));
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      setSlots(shuffled.slice(0, 4));
    }
  }, [categories, slots.length]);

  const handleRefresh = (index: number) => {
    if (!categories) return;
    
    playSfx('transition');
    // Find categories not currently in slots
    const available = categories.filter(c => !slots.includes(c));
    if (available.length === 0) return; // No more unique categories

    const newCategory = available[Math.floor(Math.random() * available.length)];
    const newSlots = [...slots];
    newSlots[index] = newCategory;
    setSlots(newSlots);
  };

  const handleLockIn = () => {
    if (slots.length !== 4) return;
    
    playSfx('cheer');
    playSfx('click');
    // Initialize points to 0 for selected categories
    const initialPoints: Record<string, number> = {};
    slots.forEach(cat => initialPoints[cat] = 0);

    updateState({
      phase: "playing",
      selectedCategories: slots,
      points: initialPoints,
      activeRules: [],
      queenAgendaGoals: agendaGoals,
      queenAgendaCompletedGoals: [],
      queenAgendaFavors: 0,
    });
  };

  const toggleAgendaGoal = (goal: QueenAgendaGoal) => {
    setAgendaGoals((selected) => {
      if (selected.includes(goal)) {
        return selected.filter((id) => id !== goal);
      }
      if (selected.length >= 2) return selected;
      return [...selected, goal];
    });
  };

  if (isError || (!isLoading && (!categories || new Set(categories).size < 4))) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
        <p role="alert">Unable to load four distinct categories.</p>
        <Button onClick={() => void refetch()}>Retry</Button>
      </div>
    );
  }

  if (isLoading || slots.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="w-full max-w-4xl space-y-6">
          <Skeleton className="h-12 w-64 mx-auto bg-white/5" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => <Skeleton key={i} className="h-40 bg-white/5" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-12 flex flex-col items-center relative overflow-x-hidden">
      {/* Background Host Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/host.png" 
          alt="The Host" 
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4 mb-16 mt-8 z-10"
      >
        <div className="mx-auto w-24 h-24 rounded-full overflow-hidden border-2 border-primary/30 shadow-xl shadow-primary/20 mb-4">
          <img 
            src="/host.png" 
            alt="The Host" 
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-5xl font-display font-medium text-white">
          <span className="gold-gradient-text">{gameState?.wifeName}'s</span> Selection
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Wife chooses the four arenas of challenge. Refresh categories until
          you find the perfect blend, then lock them in. The husband does not
          choose categories.
        </p>
      </motion.div>

      <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <AnimatePresence mode="popLayout">
          {slots.map((cat, idx) => (
            <motion.div
              key={`${idx}-${cat}`}
              initial={{ opacity: 0, scale: 0.8, rotateX: -10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <Card className="glass-panel h-48 border-white/5 hover:border-primary/30 transition-colors flex flex-col justify-between p-6 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex-1 flex items-center justify-center text-center">
                  <div className="flex flex-col items-center">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span
                          role="heading"
                          aria-level={3}
                          tabIndex={0}
                          className="block rounded-md px-2 py-1 font-display text-2xl font-medium leading-tight text-white transition-colors group-hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                          {cat}
                        </span>
                      </TooltipTrigger>
                      <TooltipPortal>
                        <TooltipContent
                          side="top"
                          align="center"
                          sideOffset={10}
                          className="w-72 max-w-[calc(100vw-2rem)] border-primary/40 bg-background/95 p-4 text-left text-sm leading-relaxed shadow-[0_0_24px_rgba(192,132,252,0.25)]"
                        >
                          <CategoryDescription category={cat} />
                        </TooltipContent>
                      </TooltipPortal>
                    </Tooltip>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          aria-label={`Show details for ${cat}`}
                          className="mt-2 inline-flex items-center gap-1 rounded-sm text-[10px] uppercase tracking-[0.18em] text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <Info className="h-3 w-3" aria-hidden="true" />
                          Preview
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        side="top"
                        align="center"
                        className="w-72 max-w-[calc(100vw-2rem)] border-primary/40 bg-background/95 text-left text-sm leading-relaxed shadow-[0_0_24px_rgba(192,132,252,0.25)]"
                      >
                        <CategoryDescription category={cat} />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleRefresh(idx)}
                  className="w-full text-muted-foreground hover:text-white hover:bg-white/10 group/btn"
                >
                  <RefreshCcw className="w-4 h-4 mr-2 group-hover/btn:rotate-180 transition-transform duration-500" />
                  Refresh
                </Button>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <section className="z-10 w-full max-w-5xl mb-10">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-2xl font-display text-white">The Queen&apos;s Agenda</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Choose up to two goals. Each earns one Favor; its reward stays secret until earned.
            </p>
          </div>
          <span className="text-xs uppercase tracking-widest text-primary/80">
            {agendaGoals.length} / 2 selected
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {QUEEN_AGENDA_OPTIONS.map((goal) => {
            const selected = agendaGoals.includes(goal.id);
            const selectionFull = agendaGoals.length >= 2 && !selected;
            return (
              <button
                key={goal.id}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleAgendaGoal(goal.id)}
                disabled={selectionFull}
                className={`rounded-xl border p-4 text-left transition-all ${
                  selected
                    ? "border-primary/70 bg-primary/10 shadow-[0_0_22px_rgba(245,158,11,0.12)]"
                    : "border-white/10 bg-black/25 hover:border-primary/40"
                } ${selectionFull ? "opacity-45 cursor-not-allowed" : ""}`}
                data-testid={`button-agenda-goal-${goal.id}`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-white">{goal.title}</span>
                  {selected && <Sparkles className="w-4 h-4 text-primary shrink-0" />}
                </span>
                <span className="mt-2 block text-sm text-muted-foreground">
                  {goal.description}
                </span>
                <span className="mt-3 block border-t border-white/10 pt-2 text-xs text-primary/90">
                  <span className="font-semibold">Surprise reward:</span>{" "}
                  {goal.rewardCategory}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted-foreground/70">
          Spend a Favor during a task draw to replace it with another eligible card from the same category. Only the reward category is shown until the goal is complete.
        </p>
      </section>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="z-10"
      >
        <Button 
          size="lg" 
          onClick={handleLockIn}
          disabled={isPending}
          className="h-14 px-12 text-lg bg-primary text-primary-foreground hover:bg-primary/90 hover-elevate shadow-xl shadow-primary/20 font-semibold tracking-wide relative z-20"
        >
          <Lock className="w-5 h-5 mr-3" />
          {isPending ? "Locking In..." : "Lock In Categories"}
          <Sparkles className="w-5 h-5 ml-3 opacity-50" />
        </Button>
      </motion.div>
    </div>
  );
}
