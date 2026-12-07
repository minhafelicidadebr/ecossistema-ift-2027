import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, TrendingUp, Sparkles, Trophy } from "lucide-react";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

/**
 * DailyMomentumBar
 * Neuro-UX: exibe progresso diário de IFT rumo a uma meta personalizada.
 * - Meta base: 40 IFT/dia (ajustável conforme média dos últimos 7 dias).
 * - Copy adaptativo por faixa: 0% → convite; 50% → reforço; 100% → celebração.
 * - Detecta meta batida via evento 'ift:award' e dispara pulso visual.
 * Aplica princípio do "goal gradient effect" — motivação cresce perto da meta.
 */

const BASE_GOAL = 40;

const pickGoal = (dailyXp: Record<string, number>) => {
  const vals = Object.values(dailyXp || {}).slice(-7);
  if (vals.length < 3) return BASE_GOAL;
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  // meta = média +15%, mínimo 30, máximo 120
  return Math.max(30, Math.min(120, Math.round(avg * 1.15 / 5) * 5));
};

const copyFor = (pct: number) => {
  if (pct >= 1) return { title: "Meta diária batida! 🎉", sub: "Continue para bônus de streak" };
  if (pct >= 0.75) return { title: "Quase lá — reta final", sub: "Faltam poucos passos" };
  if (pct >= 0.5) return { title: "Metade do caminho", sub: "Ritmo excelente" };
  if (pct >= 0.25) return { title: "Aquecendo o dia", sub: "Continue o momentum" };
  if (pct > 0) return { title: "Primeiro passo dado", sub: "O mais difícil já foi" };
  return { title: "Comece seu ritual de hoje", sub: "Toda ação conta" };
};

const DailyMomentumBar = () => {
  const { state } = useLabProgress();
  const today = new Date().toISOString().slice(0, 10);
  const todayXp = state.dailyXp?.[today] || 0;
  const goal = useMemo(() => pickGoal(state.dailyXp || {}), [state.dailyXp]);
  const pct = Math.min(1, todayXp / goal);
  const remaining = Math.max(0, goal - todayXp);
  const [pulse, setPulse] = useState(false);
  const [reachedToday, setReachedToday] = useState(pct >= 1);

  useEffect(() => {
    const on = () => {
      setPulse(true);
      window.setTimeout(() => setPulse(false), 800);
    };
    window.addEventListener("ift:award", on);
    return () => window.removeEventListener("ift:award", on);
  }, []);

  useEffect(() => {
    if (pct >= 1 && !reachedToday) setReachedToday(true);
  }, [pct, reachedToday]);

  const copy = copyFor(pct);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative p-4 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-secondary/5 border border-primary/20 shadow-card overflow-hidden"
    >
      {/* glow decor */}
      <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

      <div className="relative flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
            {pct >= 1 ? <Trophy className="h-4.5 w-4.5 text-white" /> : <Target className="h-4.5 w-4.5 text-white" />}
          </div>
          <div>
            <p className="text-[10px] uppercase font-heading font-bold tracking-wider text-primary">Momentum diário</p>
            <p className="text-sm font-display font-bold leading-tight">{copy.title}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-display font-black tabular-nums leading-none">
            {todayXp}<span className="text-xs text-muted-foreground font-bold">/{goal}</span>
          </p>
          <p className="text-[9px] uppercase font-heading tracking-wider text-muted-foreground mt-0.5">IFT hoje</p>
        </div>
      </div>

      <div className="relative h-3 rounded-full bg-muted overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
          initial={{ width: 0 }}
          animate={{ width: `${pct * 100}%` }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
        />
        <AnimatePresence>
          {pulse && (
            <motion.div
              key="pulse"
              initial={{ opacity: 0.7, scaleX: 1 }}
              animate={{ opacity: 0, scaleX: 1.05 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-y-0 left-0 rounded-full bg-white/40"
              style={{ width: `${pct * 100}%`, transformOrigin: "left" }}
            />
          )}
        </AnimatePresence>
      </div>

      <div className="relative flex items-center justify-between mt-2 text-[10px] font-heading text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          {pct >= 1 ? (
            <><Sparkles className="h-3 w-3 text-primary" /> {copy.sub}</>
          ) : (
            <><TrendingUp className="h-3 w-3" /> {copy.sub}</>
          )}
        </span>
        <span className="font-bold text-foreground/70 tabular-nums">
          {pct >= 1 ? `+${todayXp - goal} bônus` : `faltam ${remaining} IFT`}
        </span>
      </div>
    </motion.div>
  );
};

export default DailyMomentumBar;
