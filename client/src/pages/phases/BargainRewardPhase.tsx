import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameState } from "@shared/schema";
import { Button } from "@/components/ui/button";

type Stage = "private_check" | "reward_screen";

const REWARD_CONTENT: Record<number, {
  title: string;
  subtitle: string;
  color: string;
  borderColor: string;
  glow: string;
  bgGlow: string;
  instructions: string[];
}> = {
  1: {
    title: "30-Minute Whole-Body Worship",
    subtitle: "Your earned reward — activate it right now",
    color: "text-pink-400",
    borderColor: "border-pink-500/40",
    glow: "shadow-[0_0_60px_rgba(236,72,153,0.25)]",
    bgGlow: "bg-[radial-gradient(ellipse_at_top,_rgba(236,72,153,0.12)_0%,_transparent_60%)]",
    instructions: [
      "Make him kneel at your feet. Look at him until he looks down first.",
      "Order him to begin at your toes. He kisses each one, the arch, the heel — slowly, with intention.",
      "Command him upward: calves, behind the knees, inner thighs. He worships every inch exactly as you direct.",
      "He works his way up your entire body — stomach, ribs, shoulders, arms, neck. Lingering wherever you tell him to.",
      "He massages where you point. He kisses where you command. He does not speak unless you ask him to.",
      "He does not stop. He does not hurry. He does not look up without permission.",
      "You have thirty full minutes of his complete, denied devotion. Lie back. Enjoy watching him serve you.",
    ],
  },
  2: {
    title: "3-Week Chore Takeover",
    subtitle: "Claim your reward — right now, out loud",
    color: "text-red-400",
    borderColor: "border-red-500/40",
    glow: "shadow-[0_0_60px_rgba(239,68,68,0.25)]",
    bgGlow: "bg-[radial-gradient(ellipse_at_top,_rgba(239,68,68,0.12)_0%,_transparent_60%)]",
    instructions: [
      "Right now, look him in the eyes and name your chore. Say it clearly.",
      "Make him repeat it back to you. Then make him tell you exactly when he'll do it every single day.",
      "Make him thank you for giving him the privilege of serving you this way.",
      "For the next three full weeks, that chore is his — without complaint, without being reminded.",
      "Every day he misses adds one more week to his sentence. You decide when the three weeks begin.",
      "This is how power continues long after the game ends. Small, daily acts of submission that keep him exactly where he belongs.",
    ],
  },
  3: {
    title: "Three Weeks of Panty-Slave Service",
    subtitle: "Your earned reward — claim your daily obedience",
    color: "text-purple-400",
    borderColor: "border-purple-500/40",
    glow: "shadow-[0_0_60px_rgba(147,51,234,0.25)]",
    bgGlow: "bg-[radial-gradient(ellipse_at_top,_rgba(147,51,234,0.12)_0%,_transparent_60%)]",
    instructions: [
      "For the next three weeks, he wears only your previously worn panties, chosen by you each day.",
      "He hand-washes the pair he wore and prepares it for the following day.",
      "A finger snap is enough to call him to your feet for on-demand foot worship.",
      "He has sixty seconds to strip down to the panties and begin serving you.",
      "A late response extends the sentence by three weeks. You decide when the reward begins.",
    ],
  },
  4: {
    title: "Ongoing Strap-On Lessons",
    subtitle: "Your earned reward — you are the only one who grades him",
    color: "text-violet-400",
    borderColor: "border-violet-500/40",
    glow: "shadow-[0_0_60px_rgba(139,92,246,0.25)]",
    bgGlow: "bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.12)_0%,_transparent_60%)]",
    instructions: [
      "His real cock remains locked while you teach him with the strap-on of your choosing.",
      "Give him at least six formal lessons covering rhythm, angle, depth, pace, and obedience.",
      "You grade every lesson. Poor performance adds three days of chastity and a service task.",
      "After every successful lesson, he owes you twenty minutes of oral service or a full-body massage.",
      "Graduation is entirely at your discretion. You may keep him as your permanent student.",
    ],
  },
  5: {
    title: "Face Throne Protocol",
    subtitle: "Your earned reward — absolute on-demand oral ownership",
    color: "text-rose-400",
    borderColor: "border-rose-500/40",
    glow: "shadow-[0_0_60px_rgba(244,63,94,0.25)]",
    bgGlow: "bg-[radial-gradient(ellipse_at_top,_rgba(244,63,94,0.12)_0%,_transparent_60%)]",
    instructions: [
      "For the next three weeks, a point toward the floor or bed calls him beneath you.",
      "He has thirty seconds to get into position with his tongue out and hands behind his back.",
      "You may use his mouth whenever the mood strikes, for as long as you choose.",
      "While you are seated, he may not speak or move his hands.",
      "When you rise, he thanks you for the privilege and asks whether you require more.",
    ],
  },
};

interface BargainRewardPhaseProps {
  gameState: GameState;
  onComplete: () => void;
  postVictory?: boolean;
}

export function BargainRewardPhase({
  gameState,
  onComplete,
  postVictory = false,
}: BargainRewardPhaseProps) {
  const [stage, setStage] = useState<Stage>("private_check");
  const choiceId = gameState.bargainChoice ?? 0;
  const rewardContent = REWARD_CONTENT[choiceId];

  if (!rewardContent) {
    onComplete();
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      {/* ── STAGE 1: PRIVATE CHECK-IN ── */}
      {stage === "private_check" && (
        <motion.div
          key="private_check"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-y-auto"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.10)_0%,_transparent_60%)]" />

          <div className="relative z-10 w-full max-w-2xl mx-auto px-6 py-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center mb-8"
            >
              <div className="inline-flex items-center gap-2 bg-amber-900/30 border border-amber-500/40 rounded-full px-5 py-2">
                <span className="text-amber-400 text-xs uppercase tracking-[0.3em] font-bold">
                  🔒 Private — For {gameState.wifeName} Only
                </span>
              </div>
            </motion.div>

            {/* Host image */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative w-full max-w-xs mx-auto mb-8"
            >
              <div className="absolute inset-0 rounded-2xl bg-amber-500/20 blur-2xl scale-110" />
              <img
                src="/images/host/generated_image_6.jpg"
                alt="The Host"
                className="relative w-full rounded-2xl border-2 border-amber-500/40 shadow-[0_0_60px_rgba(245,158,11,0.3)] object-cover"
                style={{ maxHeight: "260px", objectPosition: "top" }}
                onError={(e) => { (e.target as HTMLImageElement).src = "/images/host/generated_image_1.png"; }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black to-transparent rounded-b-2xl" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-black/70 border border-amber-500/20 rounded-2xl p-6 mb-8 text-left"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-amber-400/80 font-bold">The Host — One Last Word</span>
              </div>
              <p className="text-white/90 text-xl italic font-display leading-relaxed mb-4">
                 {postVictory
                   ? "The game is over. Now the private part belongs entirely to you."
                   : "The game is over. But our little deal… that's still very much alive."}
              </p>
              <p className="text-muted-foreground text-base italic leading-relaxed">
                 {postVictory
                   ? `You made a bargain with me at sixty points, gorgeous. You kept your end — now collect what ${gameState.wifeName} won.`
                   : "You made a bargain with me at sixty points, gorgeous. I kept my end — your modifier ran the whole game. Now I need to know… did you keep yours?"}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-3"
            >
              <p className="text-sm text-muted-foreground uppercase tracking-widest mb-4">
                 {postVictory
                   ? `${gameState.wifeName} — reveal your private reward`
                   : `${gameState.wifeName} — did you stay true to the bargain?`}
              </p>
              <Button
                onClick={() => setStage("reward_screen")}
                size="lg"
                data-testid="button-reward-confirm"
                className="w-full h-14 text-base bg-amber-500 hover:bg-amber-400 text-black font-bold shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_50px_rgba(245,158,11,0.6)] transition-all"
              >
                 {postVictory ? "Reveal my reward" : "Yes — I honored every word of it"}
              </Button>
              <Button
                onClick={onComplete}
                variant="ghost"
                size="lg"
                data-testid="button-reward-skip"
                className="w-full h-12 text-sm text-muted-foreground hover:text-white/60"
              >
                 {postVictory ? "Return to final results" : "Skip — show the final results"}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* ── STAGE 2: REWARD SCREEN ── */}
      {stage === "reward_screen" && (
        <motion.div
          key="reward_screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-start bg-black overflow-y-auto"
        >
          <div className={`absolute inset-0 ${rewardContent.bgGlow}`} />

          <div className="relative z-10 w-full max-w-2xl mx-auto px-6 py-10">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center mb-6"
            >
              <div className={`inline-flex items-center gap-2 bg-black/50 ${rewardContent.borderColor} border rounded-full px-5 py-2`}>
                <span className={`${rewardContent.color} text-xs uppercase tracking-[0.3em] font-bold`}>
                  🎁 {gameState.wifeName}'s Private Reward — Activated
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`text-4xl md:text-5xl font-display font-bold text-center mb-2 ${rewardContent.color}`}
            >
              {rewardContent.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center text-muted-foreground text-sm uppercase tracking-widest mb-8"
            >
              {rewardContent.subtitle}
            </motion.p>

            {/* Host voice */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className={`bg-black/60 border ${rewardContent.borderColor} rounded-2xl p-6 mb-6 ${rewardContent.glow}`}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-2 h-2 rounded-full ${rewardContent.color.replace("text-", "bg-")} animate-pulse`} />
                <span className={`text-xs uppercase tracking-widest ${rewardContent.color} font-bold`}>The Host</span>
              </div>
              <p className={`text-xl italic font-display leading-relaxed ${rewardContent.color}`}>
                "You kept your end of the bargain beautifully, {gameState.wifeName}. Now it's time to collect every last drop of it."
              </p>
            </motion.div>

            {/* Step-by-step instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-3 mb-10"
            >
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-4">
                Your instructions — right now:
              </h3>
              {rewardContent.instructions.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.08 }}
                  className={`flex items-start gap-3 bg-black/40 border ${rewardContent.borderColor} rounded-xl px-4 py-3`}
                >
                  <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${rewardContent.color} bg-white/10 mt-0.5`}>
                    {i + 1}
                  </span>
                  <p className="text-white/90 text-sm leading-relaxed">{step}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <Button
                onClick={onComplete}
                size="lg"
                data-testid="button-reward-done"
                className={`w-full h-14 text-base font-bold transition-all ${rewardContent.color.includes("pink") ? "bg-pink-600 hover:bg-pink-500" : rewardContent.color.includes("red") ? "bg-red-600 hover:bg-red-500" : "bg-purple-600 hover:bg-purple-500"} text-white shadow-lg`}
              >
                 Return to Final Results →
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
