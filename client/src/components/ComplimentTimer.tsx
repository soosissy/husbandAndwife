import { useEffect, useState } from "react";
import { Clock3, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

const COMPLIMENT_INTERVAL_SECONDS = 2 * 60;

function formatCountdown(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function ComplimentTimer() {
  const [remainingSeconds, setRemainingSeconds] = useState(
    COMPLIMENT_INTERVAL_SECONDS,
  );
  const [expectedCompliments, setExpectedCompliments] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemainingSeconds((currentSeconds) => {
        if (currentSeconds <= 1) {
          setExpectedCompliments((currentCount) => currentCount + 1);
          return COMPLIMENT_INTERVAL_SECONDS;
        }

        return currentSeconds - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <Card
      className="border-primary/30 bg-primary/5 p-4"
      data-testid="compliment-timer"
    >
      <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-3">
        <Clock3 className="h-4 w-4 text-primary" />
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
          Adoration Stream
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="rounded-lg border border-white/10 bg-black/15 p-3">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Next compliment
          </p>
          <p
            className="font-mono text-3xl font-bold tabular-nums text-white"
            data-testid="compliment-timer-countdown"
          >
            {formatCountdown(remainingSeconds)}
          </p>
        </div>

        <div className="rounded-lg border border-white/10 bg-black/15 p-3">
          <p className="mb-1 flex items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <MessageCircle className="h-3 w-3" />
            Expected
          </p>
          <p
            className="font-mono text-3xl font-bold tabular-nums text-white"
            data-testid="compliment-counter"
          >
            {expectedCompliments}
          </p>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        One full praise sentence is expected every two minutes.
      </p>
    </Card>
  );
}