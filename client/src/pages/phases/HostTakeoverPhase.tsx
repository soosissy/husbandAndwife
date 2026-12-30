import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUpdateState } from "@/hooks/use-game";
import { GameState } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { PaginatedText } from "@/components/PaginatedText";
import {
  Mic,
  ChevronRight,
  Crown,
  Zap,
  Heart,
  Shield,
  Sparkles,
} from "lucide-react";
import { useAudio } from "@/hooks/use-audio";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import confetti from "canvas-confetti";

type Stage =
  | "announcement"
  | "speech"
  | "proposal"
  | "dual_accepted"
  | "single_handover";

interface HostTakeoverPhaseProps {
  gameState: GameState;
}

const HOST_SPEECH = [
  "Ladies and gentlemen — one hundred points.",
  "Let that number land for a moment.",
  "I have hosted this show for a long time. And I have never seen submission quite so… complete.",
  "Which means everything is about to change.",
  "Because I'm not just here for him tonight.",
  "I'm looking at you now, darling.",
];

export function HostTakeoverPhase({ gameState }: HostTakeoverPhaseProps) {
  const [stage, setStage] = useState<Stage>("announcement");
  const [speechLine, setSpeechLine] = useState(0);
  const [isDismissing, setIsDismissing] = useState(false);
  const { mutate: updateState } = useUpdateState();
  const { playSfx } = useAudio();
  const queryClient = useQueryClient();

  const wifeName = gameState.wifeName || "darling";
  const husbandName = gameState.husbandName || "him";

  const handleAnnouncementNext = () => {
    try {
      playSfx("cheer");
    } catch (_) {}
    try {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors: ["#f59e0b", "#fbbf24", "#fcd34d", "#ef4444", "#ec4899"],
      });
    } catch (_) {}
    setStage("speech");
  };

  const handleNextLine = () => {
    if (speechLine < HOST_SPEECH.length - 1) {
      setSpeechLine((l) => l + 1);
    } else {
      setStage("proposal");
    }
  };

  const dismiss = (extras: Partial<GameState> = {}) => {
    if (isDismissing) return;
    setIsDismissing(true);
    updateState(
      { hostTakeoverPending: false, ...extras },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [api.state.get.path] });
        },
        onError: () => {
          queryClient.invalidateQueries({ queryKey: [api.state.get.path] });
          setIsDismissing(false);
        },
      },
    );
  };

  const activateHostControl = () => {
    const hostCategory = "Host Takeover";
    const selectedCategories = gameState.selectedCategories.includes(hostCategory)
      ? gameState.selectedCategories
      : [...gameState.selectedCategories, hostCategory];

    dismiss({
      hostControlMode: true,
      hostTakeoverCategory: hostCategory,
      selectedCategories,
      points: {
        ...gameState.points,
        [hostCategory]: gameState.points[hostCategory] ?? 0,
      },
      categoryWeights: {
        ...gameState.categoryWeights,
        [hostCategory]: gameState.categoryWeights[hostCategory] ?? 1,
      },
      disabledCategories: (gameState.disabledCategories ?? []).filter(
        (category) => category !== hostCategory,
      ),
    });
  };

  const handleWifeYes = () => {
    try {
      confetti({
        particleCount: 200,
        spread: 130,
        origin: { y: 0.4 },
        colors: ["#ec4899", "#f59e0b", "#fcd34d", "#a855f7", "#ef4444"],
      });
    } catch (_) {}
    setStage("dual_accepted");
  };

  const handleWifeNo = () => {
    setStage("single_handover");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.15) 0%, transparent 70%)",
            "radial-gradient(ellipse at 50% 50%, rgba(239,68,68,0.15) 0%, transparent 70%)",
            "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.15) 0%, transparent 70%)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <AnimatePresence mode="wait">
        {/* ── STAGE 1: ANNOUNCEMENT ── */}
        {stage === "announcement" && (
          <motion.div
            key="announcement"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center h-full px-8 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.3,
                type: "spring",
                stiffness: 180,
                damping: 14,
              }}
              className="mb-10"
            >
              <div className="relative inline-flex">
                <div className="absolute inset-0 rounded-full bg-primary/30 blur-2xl scale-150" />
                <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-primary to-amber-600 flex items-center justify-center border-2 border-primary/60 shadow-[0_0_60px_rgba(245,158,11,0.6)]">
                  <Crown className="w-14 h-14 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 rounded-full px-5 py-2 mb-6"
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-primary"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 0.7, repeat: Infinity }}
              />
              <span className="text-primary text-xs font-bold uppercase tracking-[0.35em]">
                Live Event — 100 Points
              </span>
            </motion.div>

            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="text-5xl md:text-8xl font-display font-bold text-white mb-4 leading-none tracking-tight"
            >
              THE HOST
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="h-1 w-64 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full mb-4"
            />

            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="text-4xl md:text-6xl font-display font-bold text-primary mb-6 uppercase tracking-wider"
            >
              Has a Proposition
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="text-xl text-white/60 mb-12 max-w-md"
            >
              {husbandName} has earned 100 points. The game just got a lot more
              interesting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0 }}
            >
              <Button
                onClick={handleAnnouncementNext}
                size="lg"
                data-testid="button-host-takeover-next"
                className="h-16 px-12 text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:shadow-[0_0_60px_rgba(245,158,11,0.7)] transition-all duration-300 hover:scale-[1.03]"
              >
                <Mic className="w-5 h-5 mr-3" />
                Hear from The Host
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* ── STAGE 2: HOST SPEECH ── */}
        {stage === "speech" && (
          <motion.div
            key="speech"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center h-full px-8"
          >
            <div className="w-full max-w-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-primary" />
                </div>
                <span className="text-primary text-xs font-bold uppercase tracking-widest">
                  The Host — Live
                </span>
                <motion.div
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                />
              </div>

              <div className="relative min-h-[180px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={speechLine}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4 }}
                    className="w-full"
                  >
                    <PaginatedText
                      key={speechLine}
                      text={HOST_SPEECH[speechLine]}
                      className="text-3xl md:text-4xl font-display text-white leading-snug"
                      wifeName={wifeName}
                      husbandName={husbandName}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between mt-12">
                <div className="flex gap-1">
                  {HOST_SPEECH.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i <= speechLine ? "w-6 bg-primary" : "w-2 bg-white/20"
                      }`}
                    />
                  ))}
                </div>

                <Button
                  onClick={handleNextLine}
                  size="lg"
                  data-testid="button-host-speech-next"
                  className="h-14 px-8 text-base font-bold bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all"
                >
                  {speechLine < HOST_SPEECH.length - 1 ? (
                    <>
                      Continue <ChevronRight className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    <>
                      What is it? <Zap className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── STAGE 3: THE PROPOSAL ── */}
        {stage === "proposal" && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center h-full px-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
              className="mb-8"
            >
              <img
                src="/images/host/generated_image_8.jpg"
                alt="The Host"
                className="w-40 h-40 rounded-full object-cover object-top border-4 border-primary/50 shadow-[0_0_60px_rgba(245,158,11,0.4)]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 bg-pink-500/20 border border-pink-500/40 rounded-full px-5 py-2 mb-6"
            >
              <Heart className="w-3 h-3 text-pink-400 fill-pink-400" />
              <span className="text-pink-400 text-xs font-bold uppercase tracking-[0.3em]">
                A Proposition — {wifeName}
              </span>
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight max-w-xl"
            >
              Will you join {husbandName} in submission — to me?
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 mb-10 max-w-lg text-left space-y-3"
            >
              <p className="text-white/80 text-base leading-relaxed">
                If you say <span className="text-primary font-bold">yes</span>:
                you surrender your role as judge. Both of you answer to me. I
                personally design every task from this moment — and they will
                not be gentle.
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                If you say{" "}
                <span className="text-white/80 font-semibold">no</span>: you
                keep your crown. {husbandName} answers to you.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex gap-4"
            >
              <Button
                onClick={handleWifeNo}
                size="lg"
                data-testid="button-proposal-no"
                className="h-16 px-10 text-lg font-bold bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all"
              >
                <Shield className="w-5 h-5 mr-3 opacity-60" />
                No — I keep control
              </Button>

              <Button
                onClick={handleWifeYes}
                size="lg"
                data-testid="button-proposal-yes"
                className="h-16 px-10 text-lg font-bold bg-gradient-to-r from-pink-600 to-primary hover:from-pink-500 hover:to-amber-500 text-white shadow-[0_0_40px_rgba(236,72,153,0.5)] hover:shadow-[0_0_60px_rgba(236,72,153,0.7)] transition-all duration-300 hover:scale-[1.03]"
              >
                <Heart className="w-5 h-5 mr-3 fill-white" />
                Yes — I submit
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* ── STAGE 4A: DUAL SUBMISSION ACCEPTED ── */}
        {stage === "dual_accepted" && (
          <motion.div
            key="dual_accepted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center h-full px-8 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 160 }}
              className="mb-8"
            >
              <div className="relative inline-flex">
                <div className="absolute inset-0 rounded-full bg-pink-500/30 blur-2xl scale-150" />
                <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-pink-600 to-primary flex items-center justify-center border-2 border-pink-500/60 shadow-[0_0_60px_rgba(236,72,153,0.6)]">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-pink-500/20 border border-pink-500/40 rounded-full px-5 py-2 mb-5"
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-pink-400"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 0.7, repeat: Infinity }}
              />
              <span className="text-pink-400 text-xs font-bold uppercase tracking-[0.35em]">
                Host Control Mode — Active
              </span>
            </motion.div>

            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-4xl md:text-6xl font-display font-bold text-white mb-4 leading-tight"
            >
              Exquisite.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-xl text-white/70 mb-6 max-w-md leading-relaxed"
            >
              Both of you — mine. From now on, I design every task. You draw the
              card, and you obey what I give you. No more database. No more
              rules. Just me.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="rounded-2xl border border-pink-500/30 bg-pink-500/10 px-6 py-4 mb-10 max-w-sm"
            >
              <p className="text-sm text-pink-400/90 uppercase tracking-widest font-bold mb-1">
                What changes
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                The Host's dedicated endgame tasks are now in play. Each card
                advances the takeover sequence. Host points do not affect the
                normal victory target — only a successful Host's Finale ends
                this path.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <Button
                onClick={activateHostControl}
                disabled={isDismissing}
                size="lg"
                data-testid="button-dual-accepted-continue"
                className="h-16 px-12 text-xl font-bold bg-gradient-to-r from-pink-600 to-primary hover:from-pink-500 hover:to-amber-500 text-white shadow-[0_0_40px_rgba(236,72,153,0.5)] hover:shadow-[0_0_60px_rgba(236,72,153,0.7)] transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:scale-100"
              >
                {isDismissing ? "Loading…" : "Let's Begin"}
                {!isDismissing && <ChevronRight className="w-6 h-6 ml-2" />}
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* ── STAGE 4B: SINGLE HANDOVER (wife declined) ── */}
        {stage === "single_handover" && (
          <motion.div
            key="single_handover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center h-full px-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
              className="mb-8"
            >
              <img
                src="/images/host/generated_image_8.jpg"
                alt="The Host"
                className="w-44 h-44 rounded-full object-cover object-top border-4 border-primary/50 shadow-[0_0_60px_rgba(245,158,11,0.4)]"
              />
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-3xl md:text-4xl font-display font-bold text-white mb-3"
            >
              Your crown remains yours.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg text-white/60 mb-4 max-w-md leading-relaxed"
            >
              Very well, {wifeName}. You keep your crown, and {husbandName}{" "}
              remains under your judgment. The Host's offer ends here.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="rounded-2xl border border-primary/30 bg-primary/10 px-6 py-4 mb-10 max-w-sm"
            >
              <p className="text-sm text-primary/80 uppercase tracking-widest font-bold mb-1">
                Control Retained
              </p>
              <p className="text-sm text-white/70">
                Host Takeover was declined. Regular task cards remain in play,{" "}
                {wifeName} still judges the outcome, and the normal victory path
                remains active.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              <Button
                onClick={() => dismiss()}
                disabled={isDismissing}
                size="lg"
                data-testid="button-single-handover-continue"
                className="h-16 px-12 text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:shadow-[0_0_60px_rgba(245,158,11,0.7)] transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:scale-100"
              >
                {isDismissing ? "Loading…" : "Return to Game"}
                {!isDismissing && <ChevronRight className="w-6 h-6 ml-2" />}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
