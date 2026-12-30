import { useEffect, useMemo, useRef, useState } from "react";
import { Dices, RotateCw, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface DiceResult {
  values: number[];
  total: number;
}

interface DiceRollerProps {
  diceType: string;
}

type RollStage = "location" | "mark";

function parseDiceType(diceType: string) {
  const match = diceType.match(/^(\d+)d(\d+)$/i);
  if (!match) return { count: 1, sides: 6 };

  return {
    count: Math.min(Number(match[1]), 8),
    sides: Math.min(Number(match[2]), 100),
  };
}

function rollDice(count: number, sides: number): DiceResult {
  const values = Array.from({ length: count }, () =>
    Math.floor(Math.random() * sides) + 1,
  );

  return {
    values,
    total: values.reduce((sum, value) => sum + value, 0),
  };
}

function DieFace({
  value,
  sides,
  isRolling,
}: {
  value?: number;
  sides: number;
  isRolling: boolean;
}) {
  const canShowPips = sides === 6 && value !== undefined;
  const pipCount = canShowPips ? value : undefined;

  return (
    <motion.div
      animate={
        isRolling
          ? { rotate: [0, 12, -16, 12, 0], y: [0, -8, 0, -5, 0] }
          : { rotate: 0, y: 0 }
      }
      transition={
        isRolling
          ? { duration: 0.7, repeat: Infinity, ease: "easeInOut" }
          : { type: "spring", stiffness: 280, damping: 16 }
      }
      className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-primary/50 bg-gradient-to-br from-primary/30 via-amber-400/15 to-black/40 shadow-[0_0_24px_hsl(var(--primary)/0.18)]"
      aria-label={
        value === undefined
          ? "Die not rolled"
          : `${sides}-sided die showing ${value}`
      }
    >
      {pipCount ? (
        <div className="grid grid-cols-3 gap-1.5 p-2">
          {Array.from({ length: 9 }, (_, index) => {
            const pipPositions: Record<number, number[]> = {
              1: [4],
              2: [0, 8],
              3: [0, 4, 8],
              4: [0, 2, 6, 8],
              5: [0, 2, 4, 6, 8],
              6: [0, 2, 3, 5, 6, 8],
            };

            return (
              <span
                key={index}
                className={`h-2 w-2 rounded-full ${
                  pipPositions[pipCount]?.includes(index)
                    ? "bg-primary shadow-[0_0_8px_hsl(var(--primary))]"
                    : "bg-transparent"
                }`}
              />
            );
          })}
        </div>
      ) : (
        <span className="font-display text-2xl text-white">
          {value ?? "?"}
        </span>
      )}
    </motion.div>
  );
}

export function DiceRoller({ diceType }: DiceRollerProps) {
  const { count, sides } = useMemo(() => parseDiceType(diceType), [diceType]);
  const [results, setResults] = useState<Partial<Record<RollStage, DiceResult>>>(
    {},
  );
  const [rollingStage, setRollingStage] = useState<RollStage | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setResults({});
    setRollingStage(null);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [diceType]);

  const startRoll = (stage: RollStage) => {
    if (rollingStage) return;

    setRollingStage(stage);
    timerRef.current = setTimeout(() => {
      setResults((current) => ({
        ...current,
        [stage]: rollDice(count, sides),
      }));
      setRollingStage(null);
      timerRef.current = null;
    }, 900);
  };

  const renderRoll = (stage: RollStage, label: string, helper: string) => {
    const result = results[stage];
    const isRolling = rollingStage === stage;
    const canRoll = stage === "location" || Boolean(results.location);

    return (
      <div
        className={`rounded-xl border p-4 transition-colors ${
          result
            ? "border-primary/40 bg-primary/10"
            : "border-white/10 bg-white/[0.03]"
        }`}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white">
              {label}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{helper}</p>
          </div>
          {result && (
            <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-1 text-xs font-bold tabular-nums text-primary">
              Total {result.total}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex min-h-16 flex-wrap gap-2">
            {Array.from({ length: count }, (_, index) => (
              <DieFace
                key={index}
                value={result?.values[index]}
                sides={sides}
                isRolling={isRolling}
              />
            ))}
          </div>
          <Button
            type="button"
            size="sm"
            variant={result ? "outline" : "default"}
            disabled={!canRoll || Boolean(rollingStage)}
            onClick={() => startRoll(stage)}
            data-testid={`button-roll-${stage}`}
            className="ml-auto min-w-28"
          >
            {isRolling ? (
              <>
                <RotateCw className="h-4 w-4 animate-spin" />
                Rolling…
              </>
            ) : (
              <>
                <Dices className="h-4 w-4" />
                {result ? "Roll again" : "Roll dice"}
              </>
            )}
          </Button>
        </div>

        {result && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 text-xs text-primary/80"
          >
            Individual dice: {result.values.join(" + ")} = {result.total}
          </motion.p>
        )}
      </div>
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-5 rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 p-4"
      aria-label={`Dice roller using ${diceType}`}
      data-testid="dice-roller"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
          <Dices className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Host dice roll
            </h3>
            <Sparkles className="h-3.5 w-3.5 text-primary/70" />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Using {diceType.toUpperCase()} — add the dice for the numbered result.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {renderRoll(
          "location",
          "1. Where to mark",
          "Roll first, then match the total to the location list.",
        )}
        {renderRoll(
          "mark",
          "2. What to mark",
          "Roll again to choose the message or drawing.",
        )}
      </div>
    </motion.section>
  );
}