import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Item } from "@shared/schema";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useGameState } from "@/hooks/use-game";
import { resolveNames } from "@/lib/utils";
import { PaginatedText } from "@/components/PaginatedText";
import { TaskImages } from "@/components/TaskImages";
import { ComplimentTimer } from "@/components/ComplimentTimer";
import { MetronomeWidget } from "@/components/MetronomeWidget";
import { useEffect, useState } from "react";

interface RuleDetailModalProps {
  rule: Item | null;
  isOpen: boolean;
  onClose: () => void;
}

export function RuleDetailModal({ rule, isOpen, onClose }: RuleDetailModalProps) {
  const { data: gameState } = useGameState();
  const [showMetronome, setShowMetronome] = useState(false);

  useEffect(() => {
    setShowMetronome(Boolean(rule?.metronome));
  }, [rule?.id]);

  if (!rule) return null;

  const rn = (text: string) =>
    resolveNames(text, gameState?.wifeName, gameState?.husbandName);
  const hasEmbeddedImages = /\{image_\d+\}/i.test(rule.description);
  const sideImages = rule.images?.length && !hasEmbeddedImages;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[640px] bg-background border-white/10 max-h-[90vh] flex flex-col">
        <DialogHeader className="shrink-0">
          <div className="flex items-center gap-2 mb-2">
            <Badge
              variant="outline"
              className={rule.type === 'rule' ? 'text-indigo-400 border-indigo-500/40 uppercase tracking-widest text-[10px] font-semibold' : 'text-primary border-primary/40 uppercase tracking-widest text-[10px] font-semibold'}
            >
              {rule.type === 'rule' ? 'Rule' : 'Task'}
            </Badge>
            <Badge variant="outline" className="capitalize text-[10px]">
              {rule.difficulty}
            </Badge>
            <Badge variant="secondary" className="text-[10px] uppercase tracking-widest bg-primary/10 text-primary border-none ml-auto">
              {rule.category}
            </Badge>
          </div>
          <DialogTitle className="text-2xl font-display text-white">
            {rn(rule.title)}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="mt-4 flex-1 overflow-hidden pr-4">
          <div
            className={
              sideImages
                ? "grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(12rem,18rem)]"
                : "space-y-4"
            }
          >
            {sideImages ? (
              <TaskImages
                images={rule.images}
                title={rn(rule.title)}
                className="order-first md:sticky md:top-0"
              />
            ) : null}
            <div className="min-w-0 space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Description
                </h4>
                <PaginatedText
                  text={rule.description}
                  className="text-lg text-white leading-relaxed"
                  wifeName={gameState?.wifeName}
                  husbandName={gameState?.husbandName}
                  images={rule.images}
                  imageTitle={rn(rule.title)}
                   onMetronomeOpen={() => setShowMetronome(true)}
                />
                {rule.timer && rule.timerType === "compliment" && (
                  <ComplimentTimer />
                )}
              </div>
              <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  {rule.type === 'rule' ? 'Failure Penalty' : 'Point Value'}
                </span>
                <span className={`text-lg font-display ${rule.type === 'rule' ? 'text-destructive' : 'text-primary'}`}>
                  {rule.type === 'rule' ? '-' : '+'}{rule.points[rule.category] ?? Object.values(rule.points)[0] ?? 0} points
                </span>
            </div>
            </div>
          </div>
        </ScrollArea>
         {showMetronome && rule.metronome && (
           <MetronomeWidget
             mode={rule.metronomeMode}
             defaultBpm={rule.metronomeBpm}
             defaultDurationSeconds={rule.metronomeDurationSeconds}
             onClose={() => setShowMetronome(false)}
           />
         )}
      </DialogContent>
    </Dialog>
  );
}
