import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence, motion } from "framer-motion";
import GameLayout from "@/pages/GameLayout";
import { LandingPage } from "@/pages/LandingPage";
import NotFound from "@/pages/not-found";

function Router() {
  const [started, setStarted] = useState(false);

  return (
    <>
      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div
            key="landing"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50"
          >
            <LandingPage onPlay={() => setStarted(true)} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Game is always mounted behind the landing so it loads instantly */}
      <Switch>
        <Route path="/">{() => <GameLayout onBack={() => setStarted(false)} />}</Route>
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
