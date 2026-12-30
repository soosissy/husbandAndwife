import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { CheckCircle2, Clock3, Play, RotateCcw, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface TaskCountdownTimerProps {
  durationSeconds: number;
}

const MIN_DURATION_SECONDS = 1;
const MAX_DURATION_SECONDS = 3600;

function formatCountdown(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function TaskCountdownTimer({
  durationSeconds,
}: TaskCountdownTimerProps) {
  const initialDurationSeconds = Math.min(
    MAX_DURATION_SECONDS,
    Math.max(MIN_DURATION_SECONDS, Math.round(durationSeconds)),
  );
  const [configuredDurationSeconds, setConfiguredDurationSeconds] = useState(
    initialDurationSeconds,
  );
  const [durationInput, setDurationInput] = useState(
    String(initialDurationSeconds),
  );
  const [remainingSeconds, setRemainingSeconds] = useState(
    initialDurationSeconds,
  );
  const [isRunning, setIsRunning] = useState(false);
  const deadlineRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) return;

    const updateRemaining = () => {
      const deadline = deadlineRef.current;
      if (deadline === null) return;

      const nextRemaining = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000),
      );
      setRemainingSeconds(nextRemaining);

      if (nextRemaining === 0) {
        deadlineRef.current = null;
        setIsRunning(false);
      }
    };

    updateRemaining();
    const interval = window.setInterval(updateRemaining, 100);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const handleDurationChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextInput = event.target.value;
    setDurationInput(nextInput);

    const nextDuration = Number(nextInput);
    if (
      Number.isInteger(nextDuration) &&
      nextDuration >= MIN_DURATION_SECONDS &&
      nextDuration <= MAX_DURATION_SECONDS
    ) {
      setConfiguredDurationSeconds(nextDuration);
      setRemainingSeconds(nextDuration);
      if (isRunning) {
        deadlineRef.current = Date.now() + nextDuration * 1000;
      }
    }
  };

  const handleDurationBlur = () => {
    setDurationInput(String(configuredDurationSeconds));
  };

  const handleStart = () => {
    const secondsToRun =
      remainingSeconds > 0 ? remainingSeconds : configuredDurationSeconds;
    deadlineRef.current = Date.now() + secondsToRun * 1000;
    setRemainingSeconds(secondsToRun);
    setIsRunning(true);
  };

  const handleStop = () => {
    const deadline = deadlineRef.current;
    if (deadline !== null) {
      setRemainingSeconds(
        Math.max(0, Math.ceil((deadline - Date.now()) / 1000)),
      );
    }
    deadlineRef.current = null;
    setIsRunning(false);
  };

  const handleReset = () => {
    deadlineRef.current = null;
    setRemainingSeconds(configuredDurationSeconds);
    setIsRunning(false);
  };

  const isComplete = remainingSeconds === 0 && !isRunning;

  return (
    <Card
      className="border-primary/30 bg-primary/5 p-4"
      data-testid="task-countdown-timer"
    >
      <div className="mb-3 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-primary" />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Task timer
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          {isRunning ? "Running" : isComplete ? "Complete" : "Ready"}
        </span>
      </div>

      <div className="mb-4">
        <label
          className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground"
          htmlFor="task-countdown-duration"
        >
          Duration seconds
        </label>
        <input
          id="task-countdown-duration"
          type="number"
          min={MIN_DURATION_SECONDS}
          max={MAX_DURATION_SECONDS}
          step={1}
          value={durationInput}
          onChange={handleDurationChange}
          onBlur={handleDurationBlur}
          className="mt-1.5 w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-center font-mono text-lg text-white outline-none focus:border-primary"
          aria-label="Task timer duration in seconds"
          data-testid="task-countdown-duration"
        />
        <p className="mt-1 text-center text-[11px] text-muted-foreground">
          {isRunning
            ? "Changing this value restarts the countdown at the new duration."
            : "Set any duration from 1 to 3600 seconds."}
        </p>
      </div>

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          {isComplete ? (
            <CheckCircle2 className="h-5 w-5 text-primary" />
          ) : (
            <Clock3 className="h-5 w-5 text-muted-foreground" />
          )}
          <span
            className="font-mono text-3xl font-bold tabular-nums text-white"
            data-testid="task-countdown-remaining"
          >
            {formatCountdown(remainingSeconds)}
          </span>
        </div>

        <div className="flex w-full gap-2 sm:w-auto">
          <Button
            type="button"
            className="flex-1 sm:flex-none"
            variant={isRunning ? "outline" : "default"}
            onClick={isRunning ? handleStop : handleStart}
            data-testid="button-task-countdown-toggle"
          >
            {isRunning ? (
              <>
                <Square className="h-4 w-4" />
                Stop
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Start
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleReset}
            aria-label="Reset task timer"
            data-testid="button-task-countdown-reset"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Press Start when you are ready. This timer does not decide whether the
        task is completed, wife does. Reset returns to your chosen duration.
      </p>
    </Card>
  );
}
