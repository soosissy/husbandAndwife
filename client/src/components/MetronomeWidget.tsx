import { useCallback, useEffect, useRef, useState } from "react";
import { Clock3, GripVertical, Music2, Play, Square, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type MetronomeMode = "bpm" | "time" | "both";

interface MetronomeWidgetProps {
  mode?: MetronomeMode;
  defaultBpm?: number;
  defaultDurationSeconds?: number;
  onClose: () => void;
}

interface WindowWithAudioContext extends Window {
  webkitAudioContext?: typeof AudioContext;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function MetronomeWidget({
  mode = "both",
  defaultBpm = 60,
  defaultDurationSeconds = 60,
  onClose,
}: MetronomeWidgetProps) {
  const hasBpm = mode === "bpm" || mode === "both";
  const hasDuration = mode === "time" || mode === "both";
  const initialBpm = clamp(Math.round(defaultBpm), 1, 300);
  const initialDuration = clamp(
    Math.round(defaultDurationSeconds),
    1,
    3600,
  );
  const [bpmInput, setBpmInput] = useState(String(initialBpm));
  const [durationInput, setDurationInput] = useState(String(initialDuration));
  const [remainingSeconds, setRemainingSeconds] = useState(initialDuration);
  const [isRunning, setIsRunning] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const startedAtRef = useRef<number | null>(null);
  const dragRef = useRef({
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const bpm = clamp(Number(bpmInput) || initialBpm, 1, 300);
  const durationSeconds = clamp(
    Number(durationInput) || initialDuration,
    1,
    3600,
  );

  const getAudioContext = useCallback(() => {
    const audioWindow = window as WindowWithAudioContext;
    const AudioContextConstructor =
      window.AudioContext ?? audioWindow.webkitAudioContext;
    if (!AudioContextConstructor) return null;

    return (
      audioContextRef.current ??
      (audioContextRef.current = new AudioContextConstructor())
    );
  }, []);

  const playClick = useCallback(() => {
    const context = getAudioContext();
    if (!context) return;

    if (context.state === "suspended") {
      void context.resume();
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(1500, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.65, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.13);
    navigator.vibrate?.(12);
  }, [getAudioContext]);

  useEffect(() => {
    if (!isRunning) return;

    const startedAt = startedAtRef.current ?? Date.now();
    startedAtRef.current = startedAt;
    const beatInterval = window.setInterval(
      playClick,
      Math.round(60000 / bpm),
    );
    const progressInterval = hasDuration
      ? window.setInterval(() => {
          const elapsedSeconds = (Date.now() - startedAt) / 1000;
          const remaining = Math.max(
            0,
            Math.ceil(durationSeconds - elapsedSeconds),
          );
          setRemainingSeconds(remaining);
        }, 100)
      : null;
    const stopTimeout = hasDuration
      ? window.setTimeout(() => {
          startedAtRef.current = null;
          setRemainingSeconds(0);
          setIsRunning(false);
        }, durationSeconds * 1000)
      : null;

    return () => {
      window.clearInterval(beatInterval);
      if (progressInterval) window.clearInterval(progressInterval);
      if (stopTimeout) window.clearTimeout(stopTimeout);
    };
  }, [bpm, durationSeconds, hasDuration, isRunning, playClick]);

  useEffect(
    () => () => {
      if (audioContextRef.current) {
        void audioContextRef.current.close();
        audioContextRef.current = null;
      }
    },
    [],
  );

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      setPosition({
        x:
          dragRef.current.originX +
          event.clientX -
          dragRef.current.startX,
        y:
          dragRef.current.originY +
          event.clientY -
          dragRef.current.startY,
      });
    };
    const handlePointerUp = () => setIsDragging(false);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging]);

  const handleDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("button, input")) return;
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
    };
    setIsDragging(true);
  };

  const handleStart = () => {
    if (hasDuration) setRemainingSeconds(durationSeconds);
    startedAtRef.current = Date.now();
    playClick();
    setIsRunning(true);
  };

  const handleStop = () => {
    startedAtRef.current = null;
    setIsRunning(false);
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-[80] w-[min(22rem,calc(100vw-2rem))]"
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      data-testid="metronome-widget"
    >
      <Card className="overflow-hidden border-primary/40 bg-background/95 shadow-2xl shadow-black/40 backdrop-blur">
        <div
          className={`flex cursor-grab items-center justify-between gap-3 border-b border-white/10 px-4 py-3 ${
            isDragging ? "cursor-grabbing" : ""
          }`}
          onPointerDown={handleDragStart}
        >
          <div className="flex items-center gap-2">
            <GripVertical className="h-4 w-4 text-muted-foreground" />
            <Music2 className="h-4 w-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Metronome
            </span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-white"
            onClick={onClose}
            aria-label="Close metronome"
            data-testid="button-close-metronome"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-4 p-4">
          <div className="grid grid-cols-2 gap-3">
            {hasBpm && (
              <label className={hasDuration ? "" : "col-span-2"}>
                <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Beats per minute
                </span>
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={bpmInput}
                  onChange={(event) => setBpmInput(event.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-center font-mono text-lg text-white outline-none focus:border-primary"
                  aria-label="Beats per minute"
                  data-testid="metronome-bpm"
                />
              </label>
            )}

            {hasDuration && (
              <label className={hasBpm ? "" : "col-span-2"}>
                <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Duration seconds
                </span>
                <input
                  type="number"
                  min={1}
                  max={3600}
                  value={durationInput}
                  onChange={(event) => setDurationInput(event.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-center font-mono text-lg text-white outline-none focus:border-primary"
                  aria-label="Duration in seconds"
                  data-testid="metronome-duration"
                />
              </label>
            )}
          </div>

          {hasDuration && (
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
              <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <Clock3 className="h-3.5 w-3.5" />
                Remaining
              </span>
              <span
                className="font-mono text-xl font-bold tabular-nums text-white"
                data-testid="metronome-remaining"
              >
                {formatDuration(remainingSeconds)}
              </span>
            </div>
          )}

          <Button
            type="button"
            className="w-full"
            variant={isRunning ? "outline" : "default"}
            onClick={isRunning ? handleStop : handleStart}
            data-testid="button-metronome-toggle"
          >
            {isRunning ? (
              <>
                <Square className="h-4 w-4" />
                Stop
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Go
              </>
            )}
          </Button>
          <p className="text-center text-[11px] text-muted-foreground">
            {isRunning
              ? `Playing at ${bpm} BPM`
              : "Drag this panel anywhere on the screen."}
          </p>
        </div>
      </Card>
    </div>
  );
}