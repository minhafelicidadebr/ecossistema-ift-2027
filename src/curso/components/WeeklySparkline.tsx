import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

const DAY_LABELS = ["D", "S", "T", "Q", "Q", "S", "S"];

const WeeklySparkline = () => {
  const { state } = useLabProgress();

  const days: { date: string; xp: number; label: string; isToday: boolean }[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    days.push({
      date: iso,
      xp: (state.dailyXp || {})[iso] || 0,
      label: DAY_LABELS[d.getDay()],
      isToday: i === 0,
    });
  }
  const max = Math.max(1, ...days.map((d) => d.xp));
  const total = days.reduce((s, d) => s + d.xp, 0);
  const active = days.filter((d) => d.xp > 0).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated p-4"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-primary/10 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-primary flex items-center justify-center shadow-md">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">
                Últimos 7 dias
              </p>
              <p className="font-display font-bold text-sm leading-tight">Ritmo Semanal</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-display font-bold leading-none">{total}</p>
            <p className="text-[9px] font-heading font-bold text-muted-foreground uppercase">IFT</p>
          </div>
        </div>

        <div className="flex items-end justify-between gap-1 h-16 mb-2">
          {days.map((d, i) => {
            const h = d.xp > 0 ? Math.max(8, (d.xp / max) * 100) : 6;
            return (
              <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
                <div className="flex-1 w-full flex items-end">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.05, type: "spring", damping: 15 }}
                    className={`w-full rounded-t-md ${
                      d.xp === 0
                        ? "bg-muted"
                        : d.isToday
                          ? "bg-gradient-to-t from-primary to-accent shadow-md"
                          : "bg-gradient-to-t from-emerald-500 to-emerald-400"
                    }`}
                    title={`${d.date}: ${d.xp} IFT`}
                  />
                </div>
                <span
                  className={`text-[9px] font-heading font-bold ${
                    d.isToday ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {d.label}
                </span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
          <span>
            <span className="font-bold text-foreground">{active}</span>/7 dias ativos
          </span>
          <span>Média: <span className="font-bold text-foreground">{Math.round(total / 7)}</span> IFT/dia</span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeeklySparkline;
