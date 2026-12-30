import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Download, Copy, Check, AlertCircle, Loader2, BookOpen } from "lucide-react";
import { useSaveGame, useLoadGame } from "@/hooks/use-game";
import { useToast } from "@/hooks/use-toast";

// ── Save Modal ─────────────────────────────────────────────────────────────

interface SaveGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingCode?: string;
}

export function SaveGameModal({ isOpen, onClose, existingCode }: SaveGameModalProps) {
  const { mutate: saveGame, isPending, data } = useSaveGame();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const saveCode = data?.saveCode ?? existingCode;

  const handleSave = () => {
    saveGame(undefined, {
      onError: () => {
        toast({ title: "Save failed", description: "Could not save the game. Please try again.", variant: "destructive" });
      },
    });
  };

  const handleCopy = () => {
    if (!saveCode) return;
    navigator.clipboard.writeText(saveCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-sm glass-panel border-primary/20">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <Save className="w-5 h-5 text-primary" />
            Save Game
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 pt-2">
          {!saveCode ? (
            <>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Save your current progress. You'll get a <span className="text-white font-semibold">save code</span> — write it down somewhere safe to resume later on any device.
              </p>
              <Button
                onClick={handleSave}
                disabled={isPending}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-black font-bold"
              >
                {isPending ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving…</>
                ) : (
                  <><Save className="w-4 h-4 mr-2" /> Save Now</>
                )}
              </Button>
            </>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <p className="text-sm text-muted-foreground">
                  Your game has been saved. Write down this code:
                </p>

                <div className="bg-black/60 border border-primary/40 rounded-xl p-5 text-center shadow-[0_0_30px_rgba(245,158,11,0.1)]">
                  <p className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-2">Save Code</p>
                  <p className="text-4xl font-mono font-bold text-white tracking-[0.2em] gold-gradient-text">
                    {saveCode}
                  </p>
                </div>

                <Button
                  variant="outline"
                  onClick={handleCopy}
                  className="w-full border-white/20 hover:border-primary/50 hover:bg-primary/10"
                >
                  {copied ? (
                    <><Check className="w-4 h-4 mr-2 text-emerald-400" /> Copied!</>
                  ) : (
                    <><Copy className="w-4 h-4 mr-2" /> Copy Code</>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground/60">
                  Enter this code on the start screen to resume your session.
                  Saving again will update the same slot.
                </p>

                <Button onClick={onClose} className="w-full bg-primary hover:bg-primary/90 text-black font-semibold">
                  Done
                </Button>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Load Modal ─────────────────────────────────────────────────────────────

interface LoadGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoaded: () => void;
}

export function LoadGameModal({ isOpen, onClose, onLoaded }: LoadGameModalProps) {
  const [code, setCode] = useState("");
  const { mutate: loadGame, isPending, error } = useLoadGame();
  const { toast } = useToast();

  const handleLoad = () => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) return;
    loadGame(trimmed, {
      onSuccess: () => {
        toast({ title: "Game restored!", description: "Your session has been resumed." });
        onLoaded();
        onClose();
      },
      onError: () => {
        toast({ title: "Code not found", description: "Double-check the code and try again.", variant: "destructive" });
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { if (!o) { setCode(""); onClose(); } }}>
      <DialogContent className="sm:max-w-sm glass-panel border-white/10">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <BookOpen className="w-5 h-5 text-primary" />
            Resume Game
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 pt-2">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Enter your save code to pick up exactly where you left off.
          </p>

          <Input
            placeholder="e.g. A3X7K2"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && handleLoad()}
            className="bg-black/40 border-white/10 focus-visible:ring-primary/50 h-12 text-center text-xl font-mono tracking-widest uppercase"
            maxLength={8}
            autoFocus
          />

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-destructive flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              Save code not found. Check and try again.
            </motion.p>
          )}

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => { setCode(""); onClose(); }}
              className="flex-1 border-white/20"
            >
              Cancel
            </Button>
            <Button
              onClick={handleLoad}
              disabled={isPending || code.trim().length < 4}
              className="flex-1 bg-primary hover:bg-primary/90 text-black font-bold"
            >
              {isPending ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Loading…</>
              ) : (
                <><Download className="w-4 h-4 mr-2" /> Resume</>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
