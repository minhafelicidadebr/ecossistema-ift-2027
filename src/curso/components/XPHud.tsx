import { motion, AnimatePresence } from "framer-motion";
import { Flame, Star, Sparkles, ChevronUp, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect } from "react";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { isMuted, setMuted } from "@/curso/lib/feedbackFx";

/**
 * Floating gamification HUD — sticky bottom-left widget showing XP, level, streak.
 * Mount once per page. Reads from localStorage via useLabProgress.
 */
const XPHud = () => {
  const { state, tier } = useLabProgress();
  const [open, setOpen] = useState(true);
  const [muted, setMutedState] = useState(false);
  useEffect(() => { setMutedState(isMuted()); }, []);
  const toggleMute = () => { const v = !muted; setMuted(v); setMutedState(v); };

  const pct = Math.min(100, Math.max(0, tier.progress * 100));
  const toNext = tier.next ? tier.next - state.xp : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, type: "spring", damping: 18 }}
      className="fixed bottom-4 left-4 z-40 select-none"
    >
      <AnimatePresence mode="wait">
        {open ? (
          <motion.div
            key="open"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-64 rounded-2xl border border-border bg-card/95 backdrop-blur-md shadow-elevated overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
            <div className="relative p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{tier.emoji}</span>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">Nível</p>
                    <p className="font-display font-bold text-sm leading-tight">{tier.label}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  <button onClick={toggleMute} className="p-1 rounded-md hover:bg-muted transition-colors" aria-label={muted ? "Ativar sons" : "Silenciar sons"} title={muted ? "Ativar sons" : "Silenciar sons"}>
                    {muted ? <VolumeX className="h-3.5 w-3.5 text-muted-foreground" /> : <Volume2 className="h-3.5 w-3.5 text-primary" />}
                  </button>
                  <button onClick={() => setOpen(false)} className="p-1 rounded-md hover:bg-muted transition-colors" aria-label="Minimizar">
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                </div>
              </div>

              <div className="mb-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-heading font-bold text-muted-foreground">
                    {state.xp} IFT {tier.next && `· faltam ${toNext}`}
                  </span>
                  <span className="text-[10px] font-mono font-bold" style={{ color: "hsl(var(--primary))" }}>{Math.round(pct)}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ type: "spring", damping: 20 }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-muted/50">
                  <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                  <div>
                    <p className="text-[9px] uppercase font-heading font-bold text-muted-foreground leading-none">XP</p>
                    <p className="text-xs font-bold leading-tight">{state.xp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-muted/50">
                  <Flame className={`h-3.5 w-3.5 ${state.streak > 0 ? "text-orange-500 fill-orange-500" : "text-muted-foreground"}`} />
                  <div>
                    <p className="text-[9px] uppercase font-heading font-bold text-muted-foreground leading-none">Streak</p>
                    <p className="text-xs font-bold leading-tight">{state.streak}d</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="closed"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-card/95 backdrop-blur-md border border-border shadow-elevated hover:scale-105 transition-transform"
            aria-label="Abrir HUD de gamificação"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-heading font-bold">{state.xp} IFT</span>
            {state.streak > 0 && (
              <span className="flex items-center gap-0.5 text-xs font-bold text-orange-500">
                <Flame className="h-3 w-3 fill-orange-500" />
                {state.streak}
              </span>
            )}
            <ChevronUp className="h-3 w-3 text-muted-foreground" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default XPHud;
