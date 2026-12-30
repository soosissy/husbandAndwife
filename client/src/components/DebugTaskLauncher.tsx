import { useState, type FormEvent } from "react";
import { Item } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DebugTaskLauncherProps {
  items: Item[];
  onOpenTask: (task: Item) => void;
}

export function DebugTaskLauncher({
  items,
  onOpenTask,
}: DebugTaskLauncherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [taskId, setTaskId] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedId = taskId.trim();
    const task = items.find(
      (item) => item.id === normalizedId && item.type === "task",
    );

    if (!task) {
      setError(
        normalizedId
          ? `No task found with ID “${normalizedId}”.`
          : "Enter a task ID.",
      );
      return;
    }

    setError("");
    setIsOpen(false);
    onOpenTask(task);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) setError("");
  };

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-3 right-3 z-40 h-6 gap-1 px-2 text-[9px] lowercase tracking-wide text-muted-foreground/35 opacity-40 transition-opacity hover:bg-white/5 hover:text-muted-foreground hover:opacity-100"
        aria-label="Open a task by ID for debugging"
        title="Open task by ID"
        data-testid="button-debug-task"
      >
        <span
          className="h-1 w-1 rounded-full bg-current"
          aria-hidden="true"
        />
        debug
      </Button>

      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-sm border-white/10 bg-background">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Open task by ID</DialogTitle>
              <DialogDescription>
                Opening it does not change progress. Its normal completion
                buttons will update the game as usual.
              </DialogDescription>
            </DialogHeader>
            <label className="mt-5 block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Task ID
              </span>
              <input
                autoFocus
                value={taskId}
                onChange={(event) => {
                  setTaskId(event.target.value);
                  setError("");
                }}
                placeholder="e.g. ht-t06"
                className="w-full rounded-md border border-white/15 bg-black/20 px-3 py-2 text-sm text-white outline-none focus:border-primary"
                aria-label="Task ID"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "debug-task-error" : undefined}
                data-testid="input-debug-task-id"
              />
            </label>
            {error && (
              <p
                id="debug-task-error"
                className="mt-2 text-sm text-destructive"
                role="alert"
              >
                {error}
              </p>
            )}
            <DialogFooter className="mt-5">
              <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" data-testid="button-debug-open-task">
                Open task
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
