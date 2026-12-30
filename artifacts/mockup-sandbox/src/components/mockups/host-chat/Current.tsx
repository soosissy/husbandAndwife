import "./_group.css";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function Current() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090b17] p-4 text-white">
      <Dialog open>
        <DialogContent className="flex h-[min(80vh,42rem)] max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-xl flex-col gap-0 overflow-hidden border-primary/30 bg-background p-0">
          <DialogHeader className="shrink-0 border-b border-white/10 p-5 pr-12 text-left">
            <DialogTitle className="font-display text-2xl text-white">
              A private word with The Host
            </DialogTitle>
            <DialogDescription>
              For the wife&apos;s use. The Host sees your game, task catalogue,
              and recorded verdicts; anyone at this screen can read the chat.
            </DialogDescription>
          </DialogHeader>

          <div
            className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4"
            aria-label="Conversation with The Host"
          >
            <div className="mr-auto max-w-[88%] rounded-2xl border border-primary/20 bg-white/5 px-4 py-3 text-white">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-primary/80">
                The Host
              </p>
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                Come closer, wife. What did he do tonight that made you want to
                put him in his place?
              </p>
            </div>
            <div className="ml-auto max-w-[88%] rounded-2xl bg-primary/20 px-4 py-3 text-white">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-primary/80">
                Mara
              </p>
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                Give me a new playful challenge for him.
              </p>
            </div>
            <div className="mr-auto max-w-[88%] rounded-2xl border border-primary/20 bg-white/5 px-4 py-3 text-white">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-primary/80">
                The Host
              </p>
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                Oh, I have just the thing. Let&apos;s make him earn that grin.
              </p>
              <div className="mt-3 space-y-2 rounded-xl border border-primary/30 bg-primary/5 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                    AI-generated task
                  </p>
                  <span className="text-[10px] text-muted-foreground">
                    Chastity Slave · Easy
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">
                  The Host&apos;s Compliment
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Have him give his wife three sincere compliments before the
                  next draw.
                </p>
                <Button type="button" size="sm">
                  Add to normal task pool
                </Button>
              </div>
            </div>
          </div>

          <form className="flex shrink-0 items-end gap-2 border-t border-white/10 p-4">
            <textarea
              aria-label="Message The Host"
              placeholder="Tell The Host what's on your mind…"
              rows={2}
              className="min-h-12 max-h-32 flex-1 resize-y rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-sm text-white outline-none placeholder:text-muted-foreground"
            />
            <Button type="button" size="icon" aria-label="Send message" className="h-12 w-12 shrink-0">
              <span aria-hidden="true" className="text-xl leading-none">
                ↑
              </span>
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
