import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCompleteBargain } from "@/hooks/use-game";
import { GameState } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { PaginatedText } from "@/components/PaginatedText";
import { pickRandomChoices } from "@/lib/bargain";
import {
  Lock,
  Hand,
  Gem,
  ChevronRight,
  Eye,
  EyeOff,
  Check,
  GraduationCap,
  Crown,
} from "lucide-react";

type Stage = "corner_time" | "host_whisper" | "sealed";

const CHOICES = [
  {
    id: 1,
    label: "Long-Term Chastity Lock",
    color: "from-pink-600 to-pink-800",
    glow: "shadow-[0_0_40px_rgba(236,72,153,0.6)]",
    border: "border-pink-500/70",
    hoverGlow: "hover:shadow-[0_0_60px_rgba(236,72,153,0.9)]",
    previewBg: "bg-pink-950/60 border-pink-500/30",
    icon: <Lock className="w-6 h-6" />,
    hostVoice:
      `Choose this and I'll lock your husband into long-term chastity starting right now — but you need to promise me it doesn't end when the game does.\n\nIf you accept this task, his poor caged cock stays denied until either:` +
      `\n- he manages to cum while still locked` +
      `\n- until you've enjoyed twenty full orgasms on his face, whichever comes first. Every single day after tonight, you decide when — or if — he ever gets relief. Imagine waking up to his desperate leaking cage every morning, knowing you own his orgasms completely and forever.`,
    rewardTeaser: `Full massage and worship session: Right after the game, he kneels at your feet, and begins at your toes — kissing each one, the arch, the heel. He works his way up your legs, your thighs, your stomach, your ribs, your shoulders and arms and neck, worshipping every inch of you slowly and reverently for a full thirty minutes. You lie back like a queen. You don't lift a finger. He massages where you tell him. He lingers where you want him. He doesn't speak unless you ask him to. He doesn't stop until you say so. Pure, denied devotion — while you relax in exactly the luxury you deserve.`,
    reward: "30-minute whole-body worship session",
    modifierNote:
      "Every time he looks at your body with desire, you remind him of who owns his release. Any unauthorized touch or arousal = 5 extra minutes denied. He thanks you each time.",
  },
  {
    id: 2,
    label: "Ball Slap Penalty",
    color: "from-red-600 to-red-900",
    glow: "shadow-[0_0_40px_rgba(239,68,68,0.6)]",
    border: "border-red-500/70",
    hoverGlow: "hover:shadow-[0_0_60px_rgba(239,68,68,0.9)]",
    previewBg: "bg-red-950/60 border-red-500/30",
    icon: <Hand className="w-6 h-6" />,
    hostVoice: `Pick this and every time your husband dares to look at your tits or your ass without permission during the game — and we both know he will — you deliver three HARD ball slaps. No mercy. Not a gentle tap, beautiful — I mean you point between his legs, tell him to spread, and make him regret every single glance. If he ever asks why, you smile and say: "You know exactly why, darling." And then you give him two more for questioning you. I need you to promise me you'll be truly merciless about this. These slaps only have power if you deliver them with absolutely zero mercy every single time. His poor balls are going to learn some respect tonight.`,
    rewardTeaser: `For the next three full weeks, you don't lift a finger for your least favorite chore. Right now, tonight, you name the chore — laundry, dishes, vacuuming, getting the dry cleaning, whatever you want — and it becomes entirely his duty until 3 weeks have passed. He is never allowed to complain, and may only thank you for the privilege of serving you this way. Every single day, without complaint, without needing a reminder. If he forgets to thank you during a given day, add a week to his chore time. \n\nThis is how power continues long after the game ends — a small, daily act of submission that keeps him exactly where he belongs. 3 weeks is how long it takes to make a habit... will you help your hubby make a new, good habit ;)?`,
    reward: "3-week chore takeover of your choice",
    modifierNote:
      "Each time he glances at your tits or ass without explicit permission, deliver three HARD ball slaps immediately — zero mercy. No warning. Point, spread, slap. If he asks why, give two more and smile.",
  },
  {
    id: 3,
    label: "Panty Boy Mandate",
    color: "from-pink-600 to-purple-950",
    glow: "shadow-[0_0_40px_rgba(236,72,153,0.6)]",
    border: "border-pink-500/70",
    hoverGlow: "hover:shadow-[0_0_60px_rgba(236,72,153,0.9)]",
    previewBg: "bg-purple-950/60 border-pink-500/30",
    icon: <Gem className="w-6 h-6" />,
    hostVoice: `Mmm, listen up you delicious little power couple. I think sharing is the foundation of a good relationship, and I want your husband to be able to experience it. \n\n Accept this and your husband becomes your full-time panty slut for the next three weeks minimum. No boxers, no exceptions — only your used, dirty panties every single day. The pair you wore yesterday goes straight on him the next morning, still warm and marked with you. He'll learn to love the smell, the wetness, everything about them.. if he doesn't already. `,
    rewardTeaser: `Choose this and your hubby will reduce his laundry load for you by wearing only your used panties as underwear. It will also require him to handwash all of your delicates (don't worry, you will be allowed to send them back if he doesn't do a good job). It also grants you a new special power in your relationship. Whenever you snap your fingers 3 times — *snap snap snap* he has sixty seconds to rip everything off except those panties and drop at your feet. You get on-demand, perfectly obedient foot worship exactly how you like it: deep pressure on the arches, slow tongue work between the toes, whatever your mood demands. One lazy second too slow? You smile, extend the sentence to 3 weeks from that moment. Three weeks of constant ownership, instant foot service on demand, and a perfectly trained laundry boy who’s literally wrapped in your musk. This is the luxury of total control, baby.`,
    reward:
      "3-week minimum 'Wife's Dirty Panties Only' rule + On-Demand Foot Worship & Hand Laundry Service",
    modifierNote:
      "He may only wear your previously worn, unwashed panties (chosen by you daily). He must hand-wash and air-dry all panties. Adds triple finger-snap command; forces him to strip to just the panties and begin massaging your feet within 60 seconds or add 3 weeks to the total sentence (extendable indefinitely at your discretion).",
  },
  {
    id: 4,
    label: "Teach Him How to Fuck",
    color: "from-violet-600 to-purple-900",
    glow: "shadow-[0_0_40px_rgba(139,92,246,0.6)]",
    border: "border-violet-500/70",
    hoverGlow: "hover:shadow-[0_0_60px_rgba(139,92,246,0.9)]",
    previewBg: "bg-violet-950/60 border-violet-500/30",
    icon: <GraduationCap className="w-6 h-6" />,
    hostVoice: `Choose this and you become his official fuck instructor starting tonight. His real cock stays locked until *you* decide he has finally learned how to please a woman properly. Until graduation day, the only cock allowed near you is the strap-on of your choosing. He puts it on, you give the lesson, he follows every single instruction — rhythm, angle, depth, pace, dirty talk, when to grind, when to hold still. He is the student. You are the only one who grades him.\n\nMinimum of six formal lessons. Each one ends with you cumming at least once while he stays locked. Poor performance adds three extra days of chastity and an extra service task of your choice. During the game you can call a pop quiz at any moment: he has sixty seconds to demonstrate the last technique you taught. Fail and the lesson count drops by one.`,
    rewardTeaser: `After every successful lesson he owes you a full twenty-minute oral session or full-body massage — your choice — before he is allowed to clean the strap. You may also describe how a real, superior cock would do the same thing better; he has to agree out loud and thank you for the reminder. Graduation is not automatic. Even after six lessons you can keep him as permanent strap-only student for as long as it amuses you. The night you *might* unlock him, he still fucks you under continuous instruction and may not cum until you explicitly allow it.`,
    reward:
      "Ongoing strap-on lessons + guaranteed orgasm & 20-min service after every lesson + full control over when (or if) he ever graduates",
    modifierNote:
      "He remains in chastity until you formally declare graduation. All penetration is strap-on only under your live instruction. Minimum six lessons. Pop quizzes allowed at any time during the game. Failed quiz or poor lesson grade = +3 days chastity + extra service task. After each successful lesson he must deliver 20 minutes of oral or massage before cleaning the strap.",
  },
  {
    id: 5,
    label: "Face Throne Protocol",
    color: "from-rose-600 to-pink-900",
    glow: "shadow-[0_0_40px_rgba(244,63,94,0.6)]",
    border: "border-rose-500/70",
    hoverGlow: "hover:shadow-[0_0_60px_rgba(244,63,94,0.9)]",
    previewBg: "bg-rose-950/60 border-rose-500/30",
    icon: <Crown className="w-6 h-6" />,
    hostVoice: `Choose this and for the next three weeks your husband becomes your official face furniture. Whenever the urge hits — during the game, after, in the middle of the night — you simply point at the floor or the edge of the bed. He has thirty seconds to get under you, tongue out, hands behind his back, and stay there until you decide you’re finished. No time limit. No negotiation. He breathes when you allow it.\n\nDuring the game itself every time you catch him staring at your body without permission, or every time you simply feel like it, you may drop onto his face for a minimum of sixty seconds. He is not allowed to speak or move his hands. After you rise he must thank you for the privilege and ask if you need more.`,
    rewardTeaser: `Unlimited, on-demand face-sitting with zero effort beyond pointing. He does all the work while locked and denied. You get to use his mouth like a throne whenever the mood strikes, for as long as you want, and he is required to thank you afterward every single time. Three full weeks of lazy, absolute oral ownership — and you can extend it with a smile if he is even one second late getting under you.`,
    reward:
      "3-week unlimited on-demand face-sitting + mandatory thank-you after every session",
    modifierNote:
      "He has 30 seconds to get under you with tongue out and hands behind his back when pointed to the floor/bed. During the game, any unauthorized stare or simple whim allows a minimum 60-second face-sit. No speaking or hand use while you are seated. After every session he must thank you and ask if you require more. Late arrival = automatic extension of the 3-week term.",
  },
];

interface BargainPhaseProps {
  gameState: GameState;
}

export function BargainPhase({ gameState }: BargainPhaseProps) {
  const [stage, setStage] = useState<Stage>("corner_time");
  const [selectedChoice, setSelectedChoice] = useState<
    (typeof CHOICES)[0] | null
  >(null);
  const [presentedChoices] = useState(() => pickRandomChoices(CHOICES, 3));
  const [previewOpen, setPreviewOpen] = useState<number | null>(null);
  const { mutate: completeBargain, isPending } = useCompleteBargain();

  const handleReveal = () => setStage("host_whisper");

  const handleChoiceSelect = (choice: (typeof CHOICES)[0]) => {
    setSelectedChoice(choice);
    setStage("sealed");
  };

  const handleResume = () => {
    if (!selectedChoice || isPending) return;
    completeBargain({ choice: selectedChoice.id });
  };

  const togglePreview = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setPreviewOpen((prev) => (prev === id ? null : id));
  };

  return (
    <AnimatePresence mode="wait">
      {/* ── STAGE 1: CORNER TIME ── */}
      {stage === "corner_time" && (
        <motion.div
          key="corner_time"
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
                  Game Paused — Private Transmission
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

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0 }}
              className="text-sm text-muted-foreground/50 uppercase tracking-widest mb-8"
            >
              This next part is just between the host and {gameState.wifeName}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5 }}
            >
              <Button
                onClick={handleReveal}
                size="lg"
                data-testid="button-bargain-reveal"
                className="h-16 px-10 text-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all"
              >
                {gameState.wifeName} — tap here when he's facing away
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* ── STAGE 2: HOST WHISPER (PRIVATE) ── */}
      {stage === "host_whisper" && (
        <motion.div
          key="host_whisper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-start bg-black overflow-y-auto"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.12)_0%,_transparent_60%)]" />

          <div className="relative z-10 w-full max-w-3xl mx-auto px-6 py-10">
            {/* Private badge */}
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
                style={{ maxHeight: "280px", objectPosition: "top" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/images/host/generated_image_1.png";
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black to-transparent rounded-b-2xl" />
            </motion.div>

            {/* Intro dialogue */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-6 bg-black/60 border border-amber-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-amber-400/80 font-bold">
                  The Host — Whispering
                </span>
              </div>
              <p className="text-white/90 text-lg leading-relaxed italic font-display">
                "Alright, {gameState.wifeName}… your boy's been such a good
                little performer, hasn't he? But we both know you can make him
                so much better."
              </p>
              <p className="text-muted-foreground text-base leading-relaxed italic mt-3">
                "You've earned a special little upgrade. Pick one of these three
                bonuses and I'll make sure it runs for the rest of the game…
                plus I'll throw in a private reward that's entirely yours after
                the finale. Something you're going to love. Tap 'Preview' on any
                option to see exactly what's waiting for you."
              </p>
              <p className="text-amber-300/80 text-base italic mt-3 font-semibold">
                "Here are your three tempting choices…"
              </p>
            </motion.div>

            {/* Choice cards */}
            <div className="space-y-4">
              {presentedChoices.map((choice, i) => (
                <motion.div
                  key={choice.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.15 }}
                  className={`rounded-2xl border-2 ${choice.border} bg-gradient-to-br ${choice.color} overflow-hidden transition-all duration-300 ${choice.glow}`}
                >
                  {/* Main card content */}
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
                        {choice.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-display font-bold text-white mb-3">
                          {choice.label}
                        </h3>
                        <div className="mb-4">
                          <PaginatedText
                            text={choice.hostVoice}
                            className="text-sm text-white/90 leading-relaxed"
                            wifeName={gameState.wifeName}
                            husbandName={gameState.husbandName}
                          />
                        </div>

                        <div className="flex flex-wrap gap-3 items-center">
                          {/* Preview reward button */}
                          <button
                            onClick={(e) => togglePreview(e, choice.id)}
                            className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 rounded-full px-4 py-2 text-xs font-bold text-white uppercase tracking-widest transition-all"
                            data-testid={`button-bargain-preview-${choice.id}`}
                          >
                            {previewOpen === choice.id ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                            {previewOpen === choice.id
                              ? "Hide Reward"
                              : "👁 Preview Your Reward"}
                          </button>

                          {/* Choose button */}
                          <button
                            onClick={() => handleChoiceSelect(choice)}
                            data-testid={`button-bargain-choice-${choice.id}`}
                            className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/35 border border-white/40 rounded-full px-5 py-2 text-sm font-bold text-white uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
                          >
                            <Check className="w-4 h-4" />
                            Choose This
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Preview teaser panel */}
                  <AnimatePresence>
                    {previewOpen === choice.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`overflow-hidden border-t border-white/20`}
                      >
                        <div
                          className={`p-5 ${choice.previewBg} border-t border-white/10`}
                        >
                          <p className="text-xs uppercase tracking-widest font-bold text-white/60 mb-3">
                            ✨ If you do this for me, I will ensure that you
                            get:
                          </p>
                          <PaginatedText
                            text={choice.rewardTeaser}
                            className="text-white/95 text-sm leading-relaxed italic"
                            wifeName={gameState.wifeName}
                            husbandName={gameState.husbandName}
                            nextLabel="Read more"
                          />
                          <p className="text-xs text-white/50 mt-3 font-bold uppercase tracking-widest">
                            Reward: {choice.reward}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── STAGE 3: PRIVATE SEALED CONFIRMATION ── */}
      {stage === "sealed" && selectedChoice && (
        <motion.div
          key="sealed"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,158,11,0.12)_0%,_transparent_70%)]" />

          <div className="relative z-10 w-full max-w-xl mx-auto px-6 text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="mb-8"
            >
              <div className="w-20 h-20 rounded-full bg-amber-500/20 border-2 border-amber-500/50 flex items-center justify-center mx-auto mb-4 shadow-[0_0_40px_rgba(245,158,11,0.4)]">
                <span className="text-3xl">🤝</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-amber-900/30 border border-amber-500/40 rounded-full px-5 py-2 mb-4">
                <span className="text-amber-400 text-xs uppercase tracking-[0.3em] font-bold">
                  🔒 Private — Bargain Sealed
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-black/70 border border-amber-500/20 rounded-2xl p-6 mb-8 text-left"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-amber-400/80 font-bold">
                  The Host — Whispering to {gameState.wifeName}
                </span>
              </div>
              <p className="text-white/90 text-lg italic font-display leading-relaxed mb-3">
                "Perfect choice, gorgeous. Our little secret stays between us —
                he won't hear a word of it."
              </p>
              <p className="text-muted-foreground text-base italic leading-relaxed">
                "Your modifier is active from this moment. +10 bonus points
                awarded. Now put that phone away and smile at him like nothing
                happened… and remember — I'll be checking in with you after the
                finale to collect on that reward."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                onClick={handleResume}
                disabled={isPending}
                size="lg"
                data-testid="button-bargain-resume"
                className="h-16 px-12 text-lg bg-amber-500 hover:bg-amber-400 text-black font-bold shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_50px_rgba(245,158,11,0.6)] transition-all"
              >
                Resume the Game →
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
