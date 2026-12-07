import { useMemo } from "react";
import { motion } from "framer-motion";
import { Brain, Sparkles, TrendingUp, RefreshCw } from "lucide-react";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

interface Props {
  permaScores: { letter: string; value: number; color: string }[];
}

const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (iso: string) => {
  if (!iso) return Infinity;
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
};

const AdaptiveInsightsCard = ({ permaScores }: Props) => {
  const { state } = useLabProgress();

  const insights = useMemo(() => {
    // 1. SRS due (tools not touched in 2+ days that had prior runs)
    const dueTools = Object.entries(state.byTool)
      .filter(([, t]) => t.runs >= 1 && daysAgo(t.lastAt) >= 2)
      .sort((a, b) => daysAgo(b[1].lastAt) - daysAgo(a[1].lastAt))
      .slice(0, 3);

    // 2. Adaptive difficulty (avg daily xp last 7 days)
    const dailyValues = Object.entries(state.dailyXp || {})
      .sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .slice(0, 7)
      .map(([, v]) => v);
    const avg = dailyValues.length
      ? Math.round(dailyValues.reduce((a, b) => a + b, 0) / dailyValues.length)
      : 0;

    // 3. Weakest PERMA+V letter
    const weakest = [...permaScores].sort((a, b) => a.value - b.value)[0];

    // 4. Consistency signal
    const streakSignal =
      state.streak >= 7 ? "elite" : state.streak >= 3 ? "sólida" : "em construção";

    // Adaptive tip
    let tip = "Explore uma atividade nova para diversificar suas conexões.";
    if (avg >= 80) tip = "Excelente ritmo — experimente atividades de maior desafio.";
    else if (avg >= 30) tip = "Consistência boa — mantenha 1–2 atividades por dia.";
    else if (avg > 0) tip = "Comece leve: 5 minutos hoje reativam a curva de aprendizagem.";

    return { dueTools, avg, weakest, streakSignal, tip };
  }, [state, permaScores]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated p-5"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-primary/10 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-primary flex items-center justify-center shadow-md">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">
              IA Adaptativa
            </p>
            <h3 className="font-display font-bold text-base leading-tight mt-0.5">
              Insights personalizados
            </h3>
          </div>
        </div>

        {/* SRS block */}
        <div className="mb-3 p-3 rounded-xl bg-muted/40 border border-border/50">
          <div className="flex items-center gap-2 mb-1.5">
            <RefreshCw className="h-3.5 w-3.5 text-violet-500" />
            <span className="text-[11px] font-heading font-bold uppercase tracking-wide text-muted-foreground">
              Revisão espaçada
            </span>
          </div>
          {insights.dueTools.length ? (
            <>
              <p className="text-xs font-heading">
                <span className="font-bold">{insights.dueTools.length}</span>{" "}
                {insights.dueTools.length === 1 ? "conceito pronto" : "conceitos prontos"} para
                revisar
              </p>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {insights.dueTools.map(([tool, t]) => (
                  <span
                    key={tool}
                    className="text-[10px] px-1.5 py-0.5 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-300 font-heading font-bold"
                  >
                    {tool.replace(/_/g, " ")} · {daysAgo(t.lastAt)}d
                  </span>
                ))}
              </div>
            </>
          ) : (
            <p className="text-xs text-muted-foreground">
              Tudo em dia. Volte amanhã para novas revisões.
            </p>
          )}
        </div>

        {/* Adaptive tip */}
        <div className="mb-3 p-3 rounded-xl bg-muted/40 border border-border/50">
          <div className="flex items-center gap-2 mb-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
            <span className="text-[11px] font-heading font-bold uppercase tracking-wide text-muted-foreground">
              Dificuldade adaptativa
            </span>
          </div>
          <p className="text-xs font-heading leading-snug">{insights.tip}</p>
          <p className="text-[10px] text-muted-foreground mt-1">
            Média: <b>{insights.avg} IFT/dia</b> · streak {insights.streakSignal}
          </p>
        </div>

        {/* Weakest PERMA+V focus */}
        {insights.weakest && (
          <div className="p-3 rounded-xl bg-muted/40 border border-border/50">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-[11px] font-heading font-bold uppercase tracking-wide text-muted-foreground">
                Foco sugerido
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shadow-sm"
                style={{ background: insights.weakest.color, color: "#fff" }}
              >
                {insights.weakest.letter}
              </div>
              <p className="text-xs font-heading leading-snug">
                Dimensão <b>{insights.weakest.letter}</b> está em{" "}
                <b>{insights.weakest.value}</b> — prioridade para próximos ciclos.
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AdaptiveInsightsCard;
