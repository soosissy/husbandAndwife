import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useGameState, useCompleteFinale } from "@/hooks/use-game";
import { Button } from "@/components/ui/button";
import { Crown, ThumbsUp, ThumbsDown, Loader2, Flame } from "lucide-react";
import { useAudio } from "@/hooks/use-audio";

export function FinalePhase() {
  const { data: gameState } = useGameState({ refetchInterval: false });
  const { mutate: completeFinale, isPending } = useCompleteFinale();
  const { playSfx } = useAudio();
  const [chosen, setChosen] = useState<"pass" | "fail" | null>(null);

  // Host-mode AI task state
  const [aiTask, setAiTask] = useState<{ title: string; description: string; points: Record<string, number> } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(false);

  if (!gameState) return null;

  const { finaleTask, finaleCategory, wifeName, husbandName, hostControlMode } = gameState;
  const category = finaleCategory ?? gameState.victoryCategory ?? "";
  const hostImageUrl = "/images/host/generated_image_8.jpg";

  // Fetch AI task when in host control mode
  useEffect(() => {
    if (!hostControlMode) return;
    setAiLoading(true);
    setAiError(false);
    fetch("/api/finale/ai-task")
      .then((r) => r.json())
      .then((data) => {
        if (data.title && data.description) {
          setAiTask(data);
        } else {
          setAiError(true);
        }
      })
      .catch(() => setAiError(true))
      .finally(() => setAiLoading(false));
  }, [hostControlMode]);

  const activeTask = hostControlMode ? aiTask : finaleTask;
  const paragraphs = activeTask?.description.split("\n\n") ?? [];

  const handleChoice = (result: "pass" | "fail") => {
    setChosen(result);
    playSfx(result === "pass" ? "cheer" : "boo");
    if (result === "pass") {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: hostControlMode
          ? ["#dc2626", "#9333ea", "#e879f9", "#f43f5e"]
          : ["#f59e0b", "#fbbf24", "#fcd34d"],
      });
    }
  };

  const handleConfirm = () => {
    if (!chosen) return;
    completeFinale({ wifeInput: chosen });
  };

  // ── Host Control Mode — crimson/violet variant ──────────────────────────
  if (hostControlMode) {
    const taskPoints = aiTask
      ? Object.values(aiTask.points)[0] ?? 30
      : 30;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden">
        {/* Dark red/purple pulse */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/40 via-purple-950/20 to-background" />
        <motion.div
          className="absolute inset-0 bg-red-900/10"
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-4 py-8 flex flex-col items-center gap-8">

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center space-y-2"
          >
            <div className="flex items-center justify-center gap-3 mb-2">
              <Flame className="w-7 h-7 text-red-400" />
              <span className="text-red-400 uppercase tracking-[0.3em] text-sm font-bold">The Host's Final Command</span>
              <Flame className="w-7 h-7 text-red-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display text-white">
              The Host claims you both
            </h1>
            <h2 className="text-3xl md:text-4xl font-display bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              {category}
            </h2>
            <p className="text-muted-foreground text-sm uppercase tracking-widest">
              One final act of submission — designed personally by The Host
            </p>
          </motion.div>

          {/* Host image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-sm"
          >
            <div className="absolute inset-0 rounded-2xl bg-red-600/20 blur-2xl scale-110" />
            <img
              src={hostImageUrl}
              alt="The Host"
              className="relative w-full rounded-2xl border-2 border-red-500/50 shadow-[0_0_60px_rgba(220,38,38,0.35)] object-cover"
              style={{ maxHeight: "340px", objectPosition: "top" }}
              onError={(e) => { (e.target as HTMLImageElement).src = "/images/host/generated_image_1.png"; }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background to-transparent rounded-b-2xl" />
          </motion.div>

          {/* Task card / loading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full bg-black/60 border border-red-500/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(220,38,38,0.12)] space-y-4"
          >
            {aiLoading && (
              <div className="flex flex-col items-center gap-3 py-6 text-muted-foreground">
                <Loader2 className="w-8 h-8 animate-spin text-red-400" />
                <p className="text-sm uppercase tracking-widest">The Host is composing your final command…</p>
              </div>
            )}
            {aiError && (
              <p className="text-center text-sm text-red-400/80 py-4">
                The Host's signal was lost. Refresh to try again.
              </p>
            )}
            {!aiLoading && aiTask && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-display text-white leading-tight">{aiTask.title}</h3>
                  <span className="shrink-0 text-xs uppercase tracking-widest border border-red-500/40 text-red-400 rounded-full px-3 py-1">
                    Host Finale
                  </span>
                </div>
                <div className="space-y-3 leading-relaxed">
                  {paragraphs.map((para, i) => (
                    <p key={i} className={i === 0 ? "text-white/90 font-medium" : "text-muted-foreground"}>
                      {para}
                    </p>
                  ))}
                </div>
              </>
            )}
          </motion.div>

          {/* Action buttons — only show once task loaded */}
          {!aiLoading && (aiTask || aiError) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="w-full space-y-4"
            >
              <p className="text-center text-sm text-muted-foreground uppercase tracking-widest">
                {wifeName} — did {husbandName} honour The Host's command?
              </p>

              <AnimatePresence mode="wait">
                {!chosen ? (
                  <motion.div
                    key="choices"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-2 gap-4"
                  >
                    <Button
                      size="lg"
                      onClick={() => handleChoice("pass")}
                      className="h-16 text-lg bg-emerald-600 hover:bg-emerald-500 border-0 text-white font-semibold shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all"
                    >
                      <ThumbsUp className="w-5 h-5 mr-2" />
                      He obeyed
                    </Button>
                    <Button
                      size="lg"
                      onClick={() => handleChoice("fail")}
                      className="h-16 text-lg bg-rose-700 hover:bg-rose-600 border-0 text-white font-semibold shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_30px_rgba(225,29,72,0.5)] transition-all"
                    >
                      <ThumbsDown className="w-5 h-5 mr-2" />
                      He faltered
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="confirm"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <p className="text-lg text-white">
                      {chosen === "pass"
                        ? `The Host is satisfied. ${husbandName} submitted beautifully.`
                        : `Disappointing. ${husbandName} will carry that failure.`}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {chosen === "pass"
                        ? `+${taskPoints} bonus points awarded by The Host.`
                        : "No bonus points. The Host does not reward weakness."}
                    </p>
                    <Button
                      size="lg"
                      onClick={handleConfirm}
                      disabled={isPending}
                      className="h-14 px-10 text-lg bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white font-bold transition-all border-0"
                    >
                      {isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      ) : (
                        <Flame className="w-5 h-5 mr-2" />
                      )}
                      Surrender to The Host
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  // ── Standard (wife-in-control) finale ───────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-background to-background" />
      <motion.div
        className="absolute inset-0 bg-primary/5"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 py-8 flex flex-col items-center gap-8">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-2"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Crown className="w-7 h-7 text-primary" />
            <span className="text-primary uppercase tracking-[0.3em] text-sm font-bold">Final Challenge</span>
            <Crown className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display text-white">
            {husbandName} has reached
          </h1>
          <h2 className="text-3xl md:text-4xl gold-gradient-text font-display">
            {category}
          </h2>
          <p className="text-muted-foreground text-sm uppercase tracking-widest">
            One final task stands between him and victory
          </p>
        </motion.div>

        {/* Host image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full max-w-sm"
        >
          <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-2xl scale-110" />
          <img
            src={hostImageUrl}
            alt="Host"
            className="relative w-full rounded-2xl border-2 border-primary/40 shadow-[0_0_60px_rgba(245,158,11,0.25)] object-cover"
            style={{ maxHeight: "340px", objectPosition: "top" }}
            onError={(e) => { (e.target as HTMLImageElement).src = "/images/host/generated_image_1.png"; }}
          />
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background to-transparent rounded-b-2xl" />
        </motion.div>

        {/* Task card */}
        {finaleTask && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full bg-black/60 border border-primary/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(245,158,11,0.1)] space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-display text-white leading-tight">{finaleTask.title}</h3>
              <span className="shrink-0 text-xs uppercase tracking-widest border border-primary/40 text-primary rounded-full px-3 py-1">
                Finale
              </span>
            </div>
            <div className="space-y-3 text-muted-foreground leading-relaxed">
              {paragraphs.map((para, i) => (
                <p key={i} className={i === 0 ? "text-white/90 font-medium" : "text-muted-foreground"}>
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        )}

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="w-full space-y-4"
        >
          <p className="text-center text-sm text-muted-foreground uppercase tracking-widest">
            {wifeName} — did {husbandName} complete the final challenge?
          </p>

          <AnimatePresence mode="wait">
            {!chosen ? (
              <motion.div
                key="choices"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 gap-4"
              >
                <Button
                  data-testid="button-finale-pass"
                  size="lg"
                  onClick={() => handleChoice("pass")}
                  className="h-16 text-lg bg-emerald-600 hover:bg-emerald-500 border-0 text-white font-semibold shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all"
                >
                  <ThumbsUp className="w-5 h-5 mr-2" />
                  He passed
                </Button>
                <Button
                  data-testid="button-finale-fail"
                  size="lg"
                  onClick={() => handleChoice("fail")}
                  className="h-16 text-lg bg-rose-700 hover:bg-rose-600 border-0 text-white font-semibold shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_30px_rgba(225,29,72,0.5)] transition-all"
                >
                  <ThumbsDown className="w-5 h-5 mr-2" />
                  He failed
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4"
              >
                <p className="text-lg text-white">
                  {chosen === "pass"
                    ? `Magnificent. ${husbandName} has conquered the final challenge.`
                    : `A shame. ${husbandName} faltered at the last hurdle.`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {chosen === "pass"
                    ? `+${(finaleTask?.points as any)?.[category] ?? 30} bonus points awarded.`
                    : "No bonus points awarded. But victory is still his."}
                </p>
                <Button
                  data-testid="button-finale-confirm"
                  size="lg"
                  onClick={handleConfirm}
                  disabled={isPending}
                  className="h-14 px-10 text-lg bg-primary hover:bg-primary/90 text-black font-bold transition-all"
                >
                  {isPending ? (
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  ) : (
                    <Crown className="w-5 h-5 mr-2" />
                  )}
                  Claim Victory
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
