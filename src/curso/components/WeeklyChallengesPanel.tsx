import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWeeklyChallenges } from "@/curso/hooks/useWeeklyChallenges";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { fxMilestone } from "@/curso/lib/feedbackFx";

const formatWeek = (iso: string) => {
  try {
    const d = new Date(iso);
    const end = new Date(d);
    end.setDate(end.getDate() + 6);
    const fmt = (x: Date) => x.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
    return `${fmt(d)} – ${fmt(end)}`;
  } catch { return iso; }
};

const WeeklyChallengesPanel = () => {
  const { challenges, weekStart, setProgress, claim } = useWeeklyChallenges();
  const { state, award } = useLabProgress();

  // Sync streak-based challenge from live streak value
  useEffect(() => {
    setProgress("streak5", state.streak);
  }, [state.streak, setProgress]);

  const handleClaim = (id: string) => {
    const xp = claim(id);
    if (xp > 0) {
      award(`weekly_${id}`, xp, { reason: "Desafio semanal concluído", silent: false });
      fxMilestone();
    }
  };

  const totalDone = challenges.filter((c) => c.claimed).length;
  const allDone = totalDone === challenges.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated p-5"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-primary/10 pointer-events-none" />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-primary flex items-center justify-center shadow-md">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">
                Semana · {formatWeek(weekStart)}
              </p>
              <h3 className="font-display font-bold text-base leading-tight mt-0.5">Desafios Semanais</h3>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-heading font-bold px-2 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400">
            <Sparkles className="h-3 w-3" /> {totalDone}/{challenges.length}
          </span>
        </div>

        <div className="space-y-2.5">
          <AnimatePresence>
            {challenges.map((c, i) => {
              const pct = Math.round((c.progress / c.goal) * 100);
              return (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`p-3 rounded-xl border transition-all ${
                    c.claimed
                      ? "bg-emerald-500/5 border-emerald-500/20"
                      : c.done
                      ? "bg-fuchsia-500/5 border-fuchsia-500/40 shadow-sm"
                      : "bg-muted/30 border-border"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl leading-none flex-shrink-0">{c.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-heading font-bold truncate">{c.label}</p>
                        <span className="text-[10px] font-mono font-bold text-muted-foreground flex-shrink-0">
                          {c.progress}/{c.goal}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-tight mb-1.5">{c.description}</p>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${
                            c.claimed ? "bg-emerald-500" : c.done ? "bg-gradient-to-r from-fuchsia-500 to-primary" : "bg-primary/60"
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ type: "spring", stiffness: 120, damping: 20 }}
                        />
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      {c.claimed ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-heading font-bold text-emerald-600 dark:text-emerald-400">
                          ✓ +{c.xp}
                        </span>
                      ) : c.done ? (
                        <Button size="sm" className="h-7 px-2.5 text-[11px] gap-1" onClick={() => handleClaim(c.id)}>
                          <Gift className="h-3 w-3" /> +{c.xp}
                        </Button>
                      ) : (
                        <span className="text-[10px] font-mono text-muted-foreground">+{c.xp}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {allDone && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[11px] font-heading font-bold text-center text-fuchsia-600 dark:text-fuchsia-400 mt-3"
          >
            🏆 Semana lendária concluída — descanse e volte na segunda!
          </motion.p>
        )}
      </div>
    </motion.div>
  );
};

export default WeeklyChallengesPanel;
