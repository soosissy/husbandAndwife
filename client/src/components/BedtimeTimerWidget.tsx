import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Clock3, Grip, Minus, TimerReset } from "lucide-react";
import { BedtimeTimer } from "@shared/schema";
import { useBedtimeBreak, useBedtimeInfraction } from "@/hooks/use-game";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const MINUTES_PER_DAY = 24 * 60;
const INFRACTION_MINUTES = 15;

function formatCountdown(milliseconds: number) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
}

function formatBedtime(minutes: number) {
  const date = new Date();
  date.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function getNextBedtime(now: number, bedtimeMinutes: number) {
  const target = new Date(now);
  target.setHours(Math.floor(bedtimeMinutes / 60), bedtimeMinutes % 60, 0, 0);
  if (target.getTime() <= now) target.setDate(target.getDate() + 1);
  return target;
}

function isBedtimeActive(now: number, bedtimeMinutes: number) {
  const bedtimeToday = new Date(now);
  bedtimeToday.setHours(
    Math.floor(bedtimeMinutes / 60),
    bedtimeMinutes % 60,
    0,
    0,
  );
  return now >= bedtimeToday.getTime();
}

export function BedtimeTimerWidget({ timer }: { timer: BedtimeTimer }) {
  const [now, setNow] = useState(() => Date.now());
  const [position, setPosition] = useState({ x: 16, y: 88 });
  const [dragging, setDragging] = useState<{
    offsetX: number;
    offsetY: number;
  } | null>(null);
  const { mutate: recordInfraction, isPending: isRecordingInfraction } =
    useBedtimeInfraction();
  const { mutate: recordBreak, isPending: isRecordingBreak } =
    useBedtimeBreak();

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    setPosition({
      x: Math.max(12, window.innerWidth - 332),
      y: 88,
    });
  }, []);

  useEffect(() => {
    if (!dragging) return;

    const handlePointerMove = (event: PointerEvent) => {
      setPosition({
        x: Math.max(8, Math.min(window.innerWidth - 308, event.clientX - dragging.offsetX)),
        y: Math.max(8, Math.min(window.innerHeight - 260, event.clientY - dragging.offsetY)),
      });
    };
    const stopDragging = () => setDragging(null);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopDragging);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopDragging);
    };
  }, [dragging]);

  const nextBedtime = useMemo(
    () => getNextBedtime(now, timer.bedtimeMinutes),
    [now, timer.bedtimeMinutes],
  );
  const millisecondsUntilBedtime = nextBedtime.getTime() - now;
  const millisecondsRemaining = new Date(timer.expiresAt).getTime() - now;
  const isExpired = millisecondsRemaining <= 0;
  const bedtimeActive = isBedtimeActive(now, timer.bedtimeMinutes);
  const isBusy = isRecordingInfraction || isRecordingBreak;
  const nightsRemaining = Math.max(
    0,
    Math.ceil(millisecondsRemaining / (24 * 60 * 60 * 1000)),
  );

  const handleDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    setDragging({
      offsetX: event.clientX - position.x,
      offsetY: event.clientY - position.y,
    });
  };

  return (
    <Card
      className="fixed z-40 w-[300px] border-red-500/40 bg-black/85 p-4 text-white shadow-2xl backdrop-blur-md"
      style={{ left: position.x, top: position.y }}
      data-testid="bedtime-timer-widget"
    >
      <div
        className="mb-3 flex cursor-move items-center justify-between border-b border-white/10 pb-3"
        onPointerDown={handleDragStart}
        title="Drag timer"
      >
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-red-400" />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-red-300">
            Bedtime Control
          </span>
        </div>
        <Grip className="h-4 w-4 text-white/40" />
      </div>

      {isExpired ? (
        <p className="text-sm text-white/70">This bedtime rule has expired.</p>
      ) : (
        <>
          <div className="mb-3 text-center">
            <p className="text-[10px] uppercase tracking-widest text-white/50">
              New bedtime
            </p>
            <p className="text-3xl font-mono font-bold text-red-300">
              {formatBedtime(timer.bedtimeMinutes)}
            </p>
            <p className="mt-1 text-xs text-white/60">
              {bedtimeActive
                ? "Bedtime is active"
                : `Starts in ${formatCountdown(millisecondsUntilBedtime)}`}
            </p>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-2 text-center text-[10px] uppercase tracking-wider text-white/50">
            <div className="rounded border border-white/10 bg-white/5 p-2">
              <span className="block text-lg font-bold text-white">
                {nightsRemaining}
              </span>
              nights left
            </div>
            <div className="rounded border border-white/10 bg-white/5 p-2">
              <span className="block text-lg font-bold text-white">
                {timer.bedtimeMinutes}m
              </span>
              from midnight
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-pink-500/40 bg-pink-950/30 text-pink-200 hover:bg-pink-900/50"
              disabled={isBusy}
              onClick={() => recordInfraction("boob")}
              data-testid="button-bedtime-boob-perv"
            >
              <Minus className="mr-1 h-3 w-3" />
              Boob perv
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-amber-500/40 bg-amber-950/30 text-amber-200 hover:bg-amber-900/50"
              disabled={isBusy}
              onClick={() => recordInfraction("ass")}
              data-testid="button-bedtime-ass-perv"
            >
              <Minus className="mr-1 h-3 w-3" />
              Ass perv
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="mt-2 w-full text-xs text-red-300 hover:bg-red-950/50 hover:text-red-200"
            disabled={isBusy}
            onClick={() => recordBreak()}
            data-testid="button-bedtime-broken"
          >
            <AlertTriangle className="mr-2 h-3 w-3" />
            Bedtime broken · add 7 days
          </Button>
        </>
      )}

      {timer.spankingDue && (
        <div className="mt-3 flex items-center gap-2 rounded border border-red-500/30 bg-red-950/40 px-2 py-2 text-[10px] font-bold uppercase tracking-wider text-red-300">
          <TimerReset className="h-3 w-3 shrink-0" />
          Full spanking due
        </div>
      )}
    </Card>
  );
}