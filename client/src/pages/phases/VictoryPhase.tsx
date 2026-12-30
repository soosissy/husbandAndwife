import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useGameState, useResetGame } from "@/hooks/use-game";
import { VICTORY_POINTS } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Crown, RotateCcw, Flame, Gift, ArrowRight } from "lucide-react";
import { useAudio } from "@/hooks/use-audio";

export function VictoryPhase({
  category,
  onRevealReward,
}: {
  category: string;
  onRevealReward?: () => void;
}) {
  const { data: gameState } = useGameState();
  const { mutate: resetGame, isPending } = useResetGame();
  const { playSfx, setTrack } = useAudio();

  const hostControlMode = gameState?.hostControlMode ?? false;

  useEffect(() => {
    setTrack('victory');
  }, [setTrack]);

  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const colors = hostControlMode
      ? ['#dc2626', '#9333ea', '#e879f9', '#f43f5e']
      : ['#f59e0b', '#d97706', '#fcd34d'];

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors });
    }, 250);

    return () => clearInterval(interval);
  }, [hostControlMode]);

  if (!gameState) return null;

  const { wifeName, husbandName, victoryPoints } = gameState;
  const activeRuleSummary = gameState.activeRules.length > 0
    ? gameState.activeRules.map((rule) => rule.title).join("; ")
    : "No persistent rules were active at the end of the session.";
  const postGameRules = [
    `Active rules: ${activeRuleSummary}`,
    "The wife remains the final judge of completed tasks and broken rules after the game.",
    gameState.finaleReward
      ? `Bargain reward: ${gameState.finaleReward}.`
      : "No additional bargain reward was selected.",
  ];

  // ── Host Control Mode victory ───────────────────────────────────────────
  if (hostControlMode) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/35 via-purple-950/20 to-background" />
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: [0.15, 0.4, 0.15] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(147,51,234,0.15), transparent 70%)" }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="z-10 text-center space-y-10 max-w-lg mx-auto"
        >
          {/* Host emblem */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="mx-auto w-28 h-28 rounded-full bg-gradient-to-br from-red-900/60 to-purple-900/60 flex items-center justify-center border-2 border-red-500/60 shadow-[0_0_60px_rgba(220,38,38,0.4)] mb-4"
          >
            <Flame className="w-14 h-14 text-red-400" />
          </motion.div>

          {/* Header */}
          <div className="space-y-3">
            <p className="text-red-400 uppercase tracking-[0.3em] text-sm font-bold">
              The Host Claims Victory
            </p>
            <h1 className="text-5xl md:text-6xl font-display text-white leading-tight">
              Both yours. Completely.
            </h1>
            <h2 className="text-3xl md:text-4xl font-display bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mt-2">
              Host Takeover complete
            </h2>
          </div>

          {/* Wife — elevated */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-pink-950/60 to-purple-950/60 border border-pink-500/30 rounded-2xl p-5 shadow-[0_0_30px_rgba(236,72,153,0.1)]"
          >
            <p className="text-xs uppercase tracking-widest text-pink-400/80 mb-2">Dominant</p>
            <p className="text-2xl font-display text-white">{wifeName}</p>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              She submitted on her own terms — a queen who chose to kneel, and was elevated further for it.
              The Host honours her above all.
            </p>
          </motion.div>

          {/* Husband — below */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-black/40 border border-red-500/20 rounded-2xl p-5"
          >
            <p className="text-xs uppercase tracking-widest text-red-400/60 mb-2">Submissive</p>
            <p className="text-2xl font-display text-white">{husbandName}</p>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              He completed the Host&apos;s Finale. The Host is… pleased. The
              normal category point target no longer applies to this endgame.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="w-full bg-black/40 border border-purple-500/20 rounded-2xl p-5 text-left"
          >
            <p className="text-xs uppercase tracking-widest text-purple-300/80 mb-3">
              Post-game rules
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {postGameRules.map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span className="text-purple-300">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Sign-off */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-muted-foreground/70 text-sm italic"
          >
            "You both belonged to me from the moment the takeover began.
            Tonight simply made it official."
            <br />
            <span className="text-red-400/80 not-italic font-semibold">— The Host</span>
          </motion.p>

          <div className="pt-4 space-y-4 w-full max-w-md mx-auto">
            {onRevealReward && (
              <Button
                onClick={onRevealReward}
                size="lg"
                className="w-full h-16 text-lg bg-gradient-to-r from-pink-600 via-primary to-amber-500 hover:from-pink-500 hover:via-primary hover:to-amber-400 text-white font-bold shadow-[0_0_35px_rgba(236,72,153,0.35)] border-0"
                data-testid="button-reveal-bargain-reward"
              >
                <Gift className="w-5 h-5 mr-3" />
                Reveal Her Private Reward
                <ArrowRight className="w-5 h-5 ml-3" />
              </Button>
            )}
            <Button
              onClick={() => resetGame()}
              disabled={isPending}
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg border-red-500/30 hover:border-red-400/60 hover:bg-red-950/30 text-white transition-all duration-300"
            >
              <RotateCcw className="w-5 h-5 mr-3" />
              Commence New Session
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Standard (wife-in-control) victory ──────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="z-10 text-center space-y-8"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="mx-auto w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/50 shadow-[0_0_50px_rgba(245,158,11,0.3)] mb-8"
        >
          <Crown className="w-12 h-12 text-primary" />
        </motion.div>

        <div className="space-y-4">
          <h2 className="text-2xl text-muted-foreground uppercase tracking-widest font-semibold">
            Congratulations
          </h2>
          <h1 className="text-6xl md:text-7xl font-display text-white">
            You're a great <br />
            <span className="gold-gradient-text block mt-4 text-7xl md:text-8xl">{category}</span>
          </h1>
        </div>

        <p className="text-xl text-muted-foreground/80 max-w-lg mx-auto">
          {husbandName} has reached {victoryPoints ?? VICTORY_POINTS} points under the strict guidance of {wifeName}. The session has concluded.
        </p>

          <div className="pt-12 space-y-4 w-full max-w-md mx-auto">
            {onRevealReward && (
              <Button
                onClick={onRevealReward}
                size="lg"
                className="w-full h-16 text-lg bg-gradient-to-r from-pink-600 via-primary to-amber-500 hover:from-pink-500 hover:via-primary hover:to-amber-400 text-white font-bold shadow-[0_0_35px_rgba(236,72,153,0.35)] border-0"
                data-testid="button-reveal-bargain-reward"
              >
                <Gift className="w-5 h-5 mr-3" />
                Reveal Her Private Reward
                <ArrowRight className="w-5 h-5 ml-3" />
              </Button>
            )}
          <Button
            onClick={() => resetGame()}
            disabled={isPending}
            size="lg"
            variant="outline"
            className="h-14 px-8 text-lg border-white/20 hover:border-primary/50 hover:bg-primary/10 text-white transition-all duration-300"
          >
            <RotateCcw className="w-5 h-5 mr-3" />
            Commence New Session
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
