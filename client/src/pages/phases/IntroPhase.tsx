import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Crown,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUpdateState } from "@/hooks/use-game";
import { useAudio } from "@/hooks/use-audio";
import { GameState } from "@shared/schema";

interface IntroPhaseProps {
  gameState: GameState;
}

const materials = [
  {
    title: "Chastity & control",
    items: ["Chastity cage and key", "Collar or leash"],
  },
  {
    title: "Toys & lubrication",
    items: [
      "Strap-on dildo and harness",
      "Dildo(s), plugs, and vibrator",
      "Compatible lubricant and condoms",
    ],
  },
  {
    title: "Restraint & sensory play",
    items: [
      "Rope, cuffs, or handcuffs",
      "Blindfold and gag",
      "Paddle, whip, and clamps",
    ],
  },
  {
    title: "Task-specific supplies",
    items: [
      "Permanent marker",
      "Metronome or metronome app",
      "Towel and rubber gloves",
      "Costumes, uniform, heels, or boots",
    ],
  },
];

export function IntroPhase({ gameState }: IntroPhaseProps) {
  const { mutate: updateState, isPending } = useUpdateState();
  const { playSfx } = useAudio();

  const beginCategorySelection = () => {
    playSfx("click");
    updateState({ phase: "category_selection" });
  };

  return (
    <div className="min-h-screen px-4 py-8 md:px-8 md:py-12 relative overflow-y-auto">
      <div className="absolute top-[-15%] left-[-10%] w-[45%] h-[45%] bg-primary/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[45%] h-[45%] bg-purple-500/10 rounded-full blur-[130px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-6xl mx-auto space-y-8"
      >
        <div className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 rounded-full overflow-hidden border-2 border-primary/40 shadow-xl shadow-primary/20">
            <img src="/host.png" alt="The Host" className="w-full h-full object-cover" />
          </div>
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-bold">
            Before the first draw
          </p>
          <h1 className="text-4xl md:text-6xl font-display text-white">
            Welcome, {gameState.wifeName}
          </h1>
          <p className="max-w-3xl mx-auto text-muted-foreground text-lg leading-relaxed">
            {gameState.husbandName} will be the player. You are the judge and the
            only person who chooses the categories. Read this briefing before
            locking in the session.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          <Card className="glass-panel border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-white">
                <Wrench className="w-6 h-6 text-primary" />
                Materials checklist
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                The available task library may call for these items. You will not
                need every item in every session; check each drawn task first and
                skip anything you have not agreed to.
              </p>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {materials.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-white/10 bg-black/20 p-4"
                >
                  <h2 className="text-sm font-bold uppercase tracking-widest text-primary/90 mb-3">
                    {group.title}
                  </h2>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-primary/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="glass-panel border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-white">
                <BookOpen className="w-6 h-6 text-primary" />
                How to play
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                <>
                  <strong className="text-white">Wife chooses.</strong> On the
                  next screen, {gameState.wifeName} selects four categories.
                  Refresh them until the mix is right, then lock them in.
                  {gameState.husbandName} does not choose categories.
                </>,
                <>
                  <strong className="text-white">Draw the next card.</strong>{" "}
                  {gameState.wifeName} either chooses a category or lets the Host
                  choose. The husband never chooses the category.
                </>,
                <>
                  <strong className="text-white">Rate every task.</strong> After
                  a task, you will be asked whether {gameState.husbandName}
                  succeeded or failed, and you can adjust the award before
                  confirming. A failed task still counts as completed for
                  prerequisite purposes.
                </>,
                <>
                  <strong className="text-white">Enforce the rules.</strong>{" "}
                  Active rules stay in the side menu. If a rule is broken, open
                  that rule and click <em>Fail</em>; the relevant category loses
                  the rule&apos;s points.
                </>,
              ].map((instruction, index) => (
                <div key={index} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {instruction}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="glass-panel border-primary/20">
          <CardContent className="grid gap-6 md:grid-cols-[auto_1fr] items-start p-6 md:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Crown className="w-7 h-7" />
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-2xl font-display text-white">
                How to win
                <ShieldCheck className="w-5 h-5 text-primary" />
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                In the normal game, {gameState.husbandName} wins by reaching{" "}
                <span className="font-bold text-primary">
                  {gameState.victoryPoints} points
                </span>{" "}
                in any one selected category. He is then successfully placed as
                that type of slave. If the Host Takeover event begins, normal
                category points stop counting; the only Host win condition is
                completing the prerequisite-gated <em>Host&apos;s Finale</em>{" "}
                card.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center pb-4">
          <Button
            size="lg"
            onClick={beginCategorySelection}
            disabled={isPending}
            className="h-14 px-10 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isPending ? "Preparing the session…" : "Choose categories"}
            <ArrowRight className="w-5 h-5 ml-3" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}