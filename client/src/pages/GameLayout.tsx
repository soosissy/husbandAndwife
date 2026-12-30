import { useGameState, useUpdateState } from "@/hooks/use-game";
import { SetupPhase } from "./phases/SetupPhase";
import { IntroPhase } from "./phases/IntroPhase";
import { CategorySelectionPhase } from "./phases/CategorySelectionPhase";
import { PlayingPhase } from "./phases/PlayingPhase";
import { FinalePhase } from "./phases/FinalePhase";
import { VictoryPhase } from "./phases/VictoryPhase";
import { BargainRewardPhase } from "./phases/BargainRewardPhase";
import { Loader2, Volume2, VolumeX, FlaskConical, Plus } from "lucide-react";
import { useAudio } from "@/hooks/use-audio";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";

interface GameLayoutProps {
  onBack?: () => void;
}

export default function GameLayout({ onBack }: GameLayoutProps) {
  const { data: gameState, isLoading, error } = useGameState();
  const { setTrack, isPlaying, toggleMusic } = useAudio();
  const { mutate: updateState } = useUpdateState();
  const [pointInputs, setPointInputs] = useState<Record<string, string>>({});
  const [showBargainReward, setShowBargainReward] = useState(false);

  useEffect(() => {
    if (gameState?.phase !== "victory") {
      setShowBargainReward(false);
    }
  }, [gameState?.phase]);

  const handleAddPoints = (category: string) => {
    const val = parseInt(pointInputs[category] ?? "", 10);
    if (!gameState || isNaN(val) || val === 0) return;
    updateState({
      points: {
        ...gameState.points,
        [category]: (gameState.points[category] ?? 0) + val,
      },
    });
    setPointInputs((prev) => ({ ...prev, [category]: "" }));
  };

  useEffect(() => {
    if (gameState?.phase) {
      const phaseToTrack: Record<string, string> = {
        setup: "setup",
        intro: "setup",
        category_selection: "setup",
        playing: "playing",
        finale: "victory",
        victory: "victory",
      };
      setTrack(phaseToTrack[gameState.phase] ?? "setup");
    }
  }, [gameState?.phase, setTrack]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !gameState) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-white space-y-4">
        <div className="text-destructive font-display text-2xl">Failed to load game state</div>
        <p className="text-muted-foreground text-sm">Please ensure the backend is running.</p>
      </div>
    );
  }

  return (
    <div className={cn(
      "min-h-screen transition-all duration-1000 ease-in-out relative overflow-hidden",
      `phase-${gameState.phase}`
    )}>
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-[hsl(var(--phase-color))] opacity-5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-[hsl(var(--phase-color))] opacity-5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Top-right Controls */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        {/* Testing Options */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-background/20 backdrop-blur-sm border-white/10 hover:bg-background/40"
              data-testid="button-testing-options"
            >
              <FlaskConical className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-72 bg-background/90 backdrop-blur-xl border-white/10 text-white p-4"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-primary/80 mb-3">
              Testing — Add Points
            </p>
            {(gameState?.selectedCategories ?? []).length === 0 ? (
              <p className="text-xs text-muted-foreground italic">No categories selected yet.</p>
            ) : (
              <div className="space-y-2">
                {(gameState?.selectedCategories ?? []).map((cat) => (
                  <div key={cat} className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground flex-1 truncate" title={cat}>
                      {cat}
                    </span>
                    <Input
                      type="number"
                      placeholder="pts"
                      value={pointInputs[cat] ?? ""}
                      onChange={(e) =>
                        setPointInputs((prev) => ({ ...prev, [cat]: e.target.value }))
                      }
                      onKeyDown={(e) => e.key === "Enter" && handleAddPoints(cat)}
                      className="w-16 h-7 text-xs bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      data-testid={`input-points-${cat}`}
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 shrink-0 text-primary hover:bg-primary/20"
                      onClick={() => handleAddPoints(cat)}
                      data-testid={`button-add-points-${cat}`}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </PopoverContent>
        </Popover>

        {/* Audio Control */}
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-background/20 backdrop-blur-sm border-white/10 hover:bg-background/40"
          onClick={toggleMusic}
          data-testid="button-toggle-audio"
        >
          {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </Button>
      </div>

      <main className="relative z-10">
        {(() => {
          switch (gameState.phase) {
            case "setup":
              return <SetupPhase onBack={onBack} />;
            case "intro":
              return <IntroPhase gameState={gameState} />;
            case "category_selection":
              return <CategorySelectionPhase />;
            case "playing":
              return <PlayingPhase />;
            case "finale":
              return <FinalePhase />;
            case "victory":
              if (showBargainReward && (gameState.bargainChoice ?? 0) > 0) {
                return (
                  <BargainRewardPhase
                    gameState={gameState}
                    postVictory
                    onComplete={() => setShowBargainReward(false)}
                  />
                );
              }
              return (
                <VictoryPhase
                  category={gameState.victoryCategory ?? ""}
                  onRevealReward={
                    (gameState.bargainChoice ?? 0) > 0
                      ? () => setShowBargainReward(true)
                      : undefined
                  }
                />
              );
            default:
              return <div className="text-white">Unknown phase</div>;
          }
        })()}
      </main>
    </div>
  );
}
