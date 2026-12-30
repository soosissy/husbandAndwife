import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, FlaskConical, RefreshCw, Loader2, ChevronDown } from "lucide-react";
import { useAudio } from "@/hooks/use-audio";

const TEST_CATEGORIES = [
  "Chastity Slave",
  "Fucktoy Sex Slave",
  "Sissy Slave",
  "Pet Slave",
  "Pain & Discipline Slave",
  "Humiliation Slave",
  "Role Reversal",
  "Body Worship Slave",
];

type GeneratedTask = {
  id: string;
  type: "task" | "rule";
  title: string;
  description: string;
  category: string;
  difficulty: string;
  points: Record<string, number>;
};

function TestPanel({ onClose }: { onClose: () => void }) {
  const [category, setCategory] = useState(TEST_CATEGORIES[0]);
  const [results, setResults] = useState<GeneratedTask[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runTest = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/draw/ai/${encodeURIComponent(category)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: GeneratedTask = await res.json();
      setResults((prev) => [data, ...prev]);
    } catch (e: any) {
      setError(e.message ?? "Unknown error");
    } finally {
      setIsLoading(false);
    }
  };

  const typeColor = (type: string) =>
    type === "rule"
      ? "bg-purple-500/20 text-purple-300 border-purple-500/40"
      : "bg-primary/20 text-primary border-primary/40";

  const diffColor = (d: string) =>
    d === "hard"
      ? "text-red-400"
      : d === "medium"
        ? "text-amber-400"
        : "text-emerald-400";

  return (
    <motion.div
      key="test-panel"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.93, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-xl bg-zinc-950 border border-white/10 rounded-3xl shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <FlaskConical className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="text-white font-bold text-base leading-none">Tests</h2>
              <p className="text-white/40 text-xs mt-0.5">Developer tools</p>
            </div>
          </div>
          <button
            onClick={onClose}
            data-testid="button-tests-close"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Test: Host AI Prompt */}
        <div className="px-6 py-5 border-b border-white/10 shrink-0">
          <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-4">
            Host Takeover — AI Task Generation
          </p>

          {/* Category selector */}
          <div className="relative mb-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              data-testid="select-test-category"
              className="w-full appearance-none bg-white/5 border border-white/15 text-white text-sm rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all cursor-pointer"
            >
              {TEST_CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-zinc-900 text-white">
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
          </div>

          <Button
            onClick={runTest}
            disabled={isLoading}
            data-testid="button-test-generate"
            className="w-full h-11 font-bold bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-60 transition-all"
          >
            {isLoading ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating…</>
            ) : (
              <><RefreshCw className="w-4 h-4 mr-2" /> Generate AI Task</>
            )}
          </Button>

          {error && (
            <p className="mt-3 text-red-400 text-sm text-center">{error}</p>
          )}
        </div>

        {/* Results */}
        <div className="overflow-y-auto flex-1 px-6 py-4 space-y-4">
          {results.length === 0 && !isLoading && (
            <p className="text-white/30 text-sm text-center py-6">
              No results yet — pick a category and generate.
            </p>
          )}

          {results.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2"
            >
              {/* Badges row */}
              <div className="flex items-center gap-2 flex-wrap">
                {i === 0 && (
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full px-2.5 py-0.5">
                    Latest
                  </span>
                )}
                <span className={`text-[10px] font-bold uppercase tracking-widest border rounded-full px-2.5 py-0.5 ${typeColor(item.type)}`}>
                  {item.type}
                </span>
                <span className={`text-[10px] font-semibold uppercase tracking-widest ${diffColor(item.difficulty)}`}>
                  {item.difficulty}
                </span>
                <span className="ml-auto text-xs text-white/40 font-mono">
                  {Object.values(item.points)[0] ?? 0} pts
                </span>
              </div>

              <p className="text-white font-semibold text-sm leading-snug">{item.title}</p>
              <p className="text-white/60 text-xs leading-relaxed">{item.description}</p>

              <p className="text-white/25 text-[10px] font-mono truncate">id: {item.id}</p>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        {results.length > 0 && (
          <div className="px-6 py-3 border-t border-white/10 shrink-0">
            <button
              onClick={() => setResults([])}
              className="text-white/30 hover:text-white/60 text-xs transition-colors"
            >
              Clear results ({results.length})
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
import a1 from "@assets/A1_1776798881404.jpg";
import b1 from "@assets/B1_1776798881404.jpg";
import b2 from "@assets/B2_1776798881404.jpg";
import c1 from "@assets/C1_1776798881403.jpg";
import c2 from "@assets/C2_1776798881403.jpg";
import c3 from "@assets/C3_1776798881403.jpg";
import c4 from "@assets/C4_1776798881402.jpg";
import c5 from "@assets/C5_1776798881402.jpg";
import d1 from "@assets/D1_1776798881402.jpg";
import d2 from "@assets/D2_1776798881402.jpg";
import d3 from "@assets/D3_1776798881402.jpg";
import e1 from "@assets/E1_1776798881401.jpg";
import e2 from "@assets/E2_1776798881401.jpg";
import e3 from "@assets/E3_1776798881401.jpg";
import f1 from "@assets/F1_1776798881400.jpg";
import f2 from "@assets/F2_1776798881400.jpg";
import g1 from "@assets/G1_1776798881399.jpg";
import g2 from "@assets/G2_1776798881399.jpg";
import g3 from "@assets/G3_1776798881398.jpg";
import h1 from "@assets/H1_1776798881398.jpg";
import h2 from "@assets/H2_1776799232272.jpg";
import h4 from "@assets/H4_1776799232272.jpg";
import h6 from "@assets/H6_1776799232272.jpg";
import h7 from "@assets/H7_1776799232272.jpg";
import h8 from "@assets/H8_1776799232271.jpg";
import i1 from "@assets/I1_1776799232271.jpg";
import i2 from "@assets/I2_1776799232270.jpg";
import j1 from "@assets/J1_1776799232270.jpg";
import j2 from "@assets/J2_1776799232270.jpg";
import j3 from "@assets/J3_1776799232269.jpg";
import k1 from "@assets/K1_1776799232268.jpg";
import k2 from "@assets/K2_1776799232275.jpg";
import k3 from "@assets/K3_1776799232274.jpg";
import k4 from "@assets/K4_1776799232274.jpg";
import l1 from "@assets/L1_1776799232274.jpg";
import l2 from "@assets/L2_1776799232274.jpg";
import l3 from "@assets/L3_1776799232273.jpg";
import l4 from "@assets/L4_1776799232273.jpg";
import m1 from "@assets/M1_1776799232273.jpg";
import m2 from "@assets/M2_1776799232273.jpg";
import m3 from "@assets/M3_1776799340651.jpg";
import n1 from "@assets/N1_1776799340651.jpg";
import n2 from "@assets/N2_1776799340655.jpg";
import n3 from "@assets/N3_1776799340654.jpg";
import o1 from "@assets/O1_1776799340654.jpg";
import o2 from "@assets/O2_1776799340654.jpg";
import p1 from "@assets/P1_1776799340654.jpg";
import p2 from "@assets/P2_1776799340653.jpg";
import q1 from "@assets/Q1_1776799340653.jpg";
import r1 from "@assets/R1_1776799340652.jpg";
import r2 from "@assets/R2_1776799340652.jpg";
const SLIDES = [
  a1,
  b1, b2,
  c1, c2, c3, c4, c5,
  d1, d2, d3,
  e1, e2, e3,
  f1, f2,
  g1, g2, g3,
  h1, h2, h4, h6, h7, h8,
  i1, i2,
  j1, j2, j3,
  k1, k2, k3, k4,
  l1, l2, l3, l4,
  m1, m2, m3,
  n1, n2, n3,
  o1, o2,
  p1, p2,
  q1,
  r1, r2,
];

interface LandingPageProps {
  onPlay: () => void;
}

export function LandingPage({ onPlay }: LandingPageProps) {
  const [showAbout, setShowAbout] = useState(false);
  const [showTests, setShowTests] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [firstSlideReady, setFirstSlideReady] = useState(false);
  const loadedSlidesRef = useRef<Set<number>>(new Set());
  const { playSfx } = useAudio();

  useEffect(() => {
    let disposed = false;

    SLIDES.forEach((src, index) => {
      const image = new Image();
      image.onload = () => {
        if (disposed) return;
        loadedSlidesRef.current.add(index);
        if (index === 0) setFirstSlideReady(true);
      };
      image.src = src;
    });

    return () => {
      disposed = true;
    };
  }, []);

  useEffect(() => {
    if (!firstSlideReady) return;

    const timer = setInterval(() => {
      setSlideIndex((currentIndex) => {
        const nextIndex = (currentIndex + 1) % SLIDES.length;
        return loadedSlidesRef.current.has(nextIndex) ? nextIndex : currentIndex;
      });
    }, 2500);

    return () => clearInterval(timer);
  }, [firstSlideReady]);

  return (
    <>
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-end overflow-hidden bg-black">
      {/* Background slideshow */}
      {firstSlideReady && (
        <div className="absolute inset-0 bg-black">
          {SLIDES.map((src, index) => {
            const isActive = index === slideIndex;

            return (
              <img
                key={src}
                src={src}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center"
                style={{
                  opacity: isActive ? 1 : 0,
                  zIndex: isActive ? 1 : 0,
                  transition: "opacity 0.6s ease-in-out",
                }}
              />
            );
          })}
        </div>
      )}

      {/* Dark overlay — denser at the bottom so buttons stay readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

      {/* Bottom content */}
      <div className="relative z-10 w-full max-w-md mx-auto px-8 pb-16 flex flex-col items-center gap-4">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center mb-4"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white drop-shadow-lg leading-tight">
            Husband Slave Placement
          </h1>
          <p className="text-primary/80 text-sm uppercase tracking-[0.3em] mt-2 font-semibold">
            The Couples' Roleplay Game
          </p>
        </motion.div>

        {/* Play button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="w-full"
        >
          <Button
            onClick={() => { playSfx('cheer'); onPlay(); }}
            size="lg"
            data-testid="button-play"
            className="w-full h-16 text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_40px_rgba(var(--primary),0.5)] hover:shadow-[0_0_60px_rgba(var(--primary),0.7)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            Play
          </Button>
        </motion.div>

        {/* About button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="w-full"
        >
          <Button
            onClick={() => setShowAbout(true)}
            variant="outline"
            size="lg"
            data-testid="button-about"
            className="w-full h-14 text-base font-semibold border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50 transition-all duration-300"
          >
            About This Game
          </Button>
        </motion.div>
      </div>
    </div>

    {/* Tests button — bottom-left corner, subtle */}
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
      onClick={() => setShowTests(true)}
      data-testid="button-open-tests"
      className="fixed bottom-4 left-4 z-[60] flex items-center gap-2 px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-white/30 hover:text-white/70 hover:bg-black/70 hover:border-white/20 transition-all text-xs font-mono backdrop-blur-sm"
    >
      <FlaskConical className="w-3.5 h-3.5" />
      tests
    </motion.button>

    {/* Modals */}
    <AnimatePresence>
      {showTests && <TestPanel onClose={() => setShowTests(false)} />}
    </AnimatePresence>

    {/* About modal — rendered outside the z-50 container so it sits above everything */}
    <AnimatePresence>
      {showAbout && (
          <motion.div
            key="about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-lg bg-black/90 border border-white/15 rounded-3xl p-8 shadow-2xl"
            >
              {/* Close */}
              <button
                onClick={() => setShowAbout(false)}
                data-testid="button-about-close"
                className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="text-2xl font-display font-bold text-white mb-6">
                About This Game
              </h2>

              {/* ── EDIT ABOUT CONTENT HERE ── */}
              <div className="text-muted-foreground text-sm leading-relaxed space-y-4 max-h-[55vh] overflow-y-auto pr-2">
                <p>
                  Turn your living room into the hottest gameshow on earth. You're the confident wife. He's your eager husband. And tonight, the two of you step onto the brightly lit stage of <span className="text-white font-semibold">Husband Slave Placement</span> — the ultimate couples game where you take total control and he learns exactly where he belongs.
                </p>
                <p>
                  Every round, the glamorous gameshow host appears on screen with a cheeky grin and announces a random Slave Placement Category. You draw the card, read the task out loud, and watch your husband squirm as he tries to complete it perfectly while you enforce every delicious rule.
                </p>
                <p>
                  From sweet obedience and teasing chastity, to playful humiliation and deeper submission — each task is short, crystal-clear, and designed so you know exactly how to dominate him in seconds. Failures come with fun, immediate consequences that keep the power firmly in your hands.
                </p>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-white/70 font-semibold uppercase tracking-wider text-xs mb-2">Expected Playtime</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li><span className="text-white/80">One quick round:</span> 10–20 minutes (perfect for a spontaneous evening)</li>
                    <li><span className="text-white/80">A full "episode" (3–5 categories):</span> 45–75 minutes</li>
                    <li><span className="text-white/80">A whole season (multiple nights):</span> as long and intense as you both crave</li>
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-white/70 font-semibold uppercase tracking-wider text-xs mb-2">Core Themes</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Wife-led power exchange in a loving marriage</li>
                    <li>Playful public-style humiliation on a gameshow stage</li>
                    <li>Teasing chastity, denial, and total keyholder control</li>
                    <li>Light-to-medium bondage, posture training, and speech rules</li>
                    <li>Creative, repeatable tasks that build real fetish paths</li>
                    <li>Lots of laughter, blushing, and that delicious "everyone's watching" thrill</li>
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-white/70 font-semibold uppercase tracking-wider text-xs mb-2">Perfect For Couples Who…</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Already enjoy gentle femdom or want to explore it safely at home</li>
                    <li>Love gameshow-style structure and random draws</li>
                    <li>Want short, easy-to-enforce tasks that feel natural and exciting</li>
                    <li>Crave progression systems where his placement gets more intense the further you go</li>
                  </ul>
                </div>

                <p className="text-white/60 italic">
                  No complicated rules. No long setups. Just you, your husband, the host on screen, and a whole lot of "Make him…" instructions that leave you feeling powerful, aroused, and completely in charge.
                </p>
              </div>
              {/* ── END ABOUT CONTENT ── */}

              <div className="mt-8">
                <Button
                  onClick={() => setShowAbout(false)}
                  className="w-full"
                  data-testid="button-about-dismiss"
                >
                  Got it
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
