import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useUpdateState } from "@/hooks/use-game";
import { Crown, Target, ArrowLeft, BookOpen } from "lucide-react";
import { useAudio } from "@/hooks/use-audio";
import { LoadGameModal } from "@/components/SaveGameModal";

interface SetupPhaseProps {
  onBack?: () => void;
}

export function SetupPhase({ onBack }: SetupPhaseProps) {
  const [wifeName, setWifeName] = useState("");
  const [husbandName, setHusbandName] = useState("");
  const [victoryPoints, setVictoryPoints] = useState(120);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const { mutate: updateState, isPending } = useUpdateState();
  const { playSfx, setTrack } = useAudio();

  useEffect(() => {
    setTrack('setup');
  }, [setTrack]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wifeName.trim() || !husbandName.trim()) return;
    
    playSfx('click');
    playSfx('cheer');
    updateState({
      wifeName,
      husbandName,
      victoryPoints: Math.max(20, Math.min(500, victoryPoints)),
        phase: "intro"
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {onBack && (
        <button
          onClick={onBack}
          data-testid="button-back-to-landing"
          className="absolute top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-white transition-colors text-sm font-medium z-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      )}
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        <Card className="glass-panel border-primary/20 p-2">
          <CardHeader className="text-center space-y-4 pb-8">
            <div className="relative mx-auto">
              <div className="mx-auto w-24 h-24 rounded-full overflow-hidden border-2 border-primary/30 shadow-xl shadow-primary/20">
                <img 
                  src="/host.png" 
                  alt="The Host" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center border-2 border-background shadow-lg">
                <Crown className="w-4 h-4 text-primary-foreground" />
              </div>
            </div>
            <CardTitle className="text-4xl font-display gold-gradient-text pb-1">
              Commence Play
            </CardTitle>
            <CardDescription className="text-base">
              Establish the participants for this session.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="wifeName" className="text-primary/90 font-medium uppercase tracking-widest text-xs">
                  Dominant (Wife)
                </Label>
                <Input
                  id="wifeName"
                  placeholder="Enter her name..."
                  value={wifeName}
                  onChange={(e) => setWifeName(e.target.value)}
                  className="bg-black/40 border-white/10 focus-visible:ring-primary/50 h-12 text-lg px-4"
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="husbandName" className="text-muted-foreground font-medium uppercase tracking-widest text-xs">
                  Submissive (Husband)
                </Label>
                <Input
                  id="husbandName"
                  placeholder="Enter his name..."
                  value={husbandName}
                  onChange={(e) => setHusbandName(e.target.value)}
                  className="bg-black/40 border-white/10 focus-visible:ring-primary/50 h-12 text-lg px-4"
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="victoryPoints" className="text-muted-foreground/70 font-medium uppercase tracking-widest text-xs flex items-center gap-2">
                  <Target className="w-3 h-3" />
                  Points to win (default: 120)
                </Label>
                <Input
                  id="victoryPoints"
                  type="number"
                  min={20}
                  max={500}
                  step={10}
                  value={victoryPoints}
                  onChange={(e) => setVictoryPoints(Number(e.target.value))}
                  data-testid="input-victory-points"
                  className="bg-black/40 border-white/10 focus-visible:ring-primary/50 h-12 text-lg px-4"
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full text-lg h-14 mt-4 bg-primary hover:bg-primary/90 text-primary-foreground hover-elevate font-semibold"
                disabled={isPending || !wifeName.trim() || !husbandName.trim()}
              >
                {isPending ? "Initializing..." : "Enter Chamber"}
              </Button>

              <div className="relative flex items-center gap-3 pt-2">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-xs text-muted-foreground/50 uppercase tracking-widest">or</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <Button
                type="button"
                variant="ghost"
                className="w-full text-muted-foreground hover:text-white hover:bg-white/5 border border-white/10 h-11"
                onClick={() => setShowLoadModal(true)}
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Resume a saved game
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      <LoadGameModal
        isOpen={showLoadModal}
        onClose={() => setShowLoadModal(false)}
        onLoaded={() => {}}
      />
    </div>
  );
}
