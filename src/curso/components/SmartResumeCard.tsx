import { motion } from "framer-motion";
import { Play, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { Button } from "@/components/ui/button";

interface Props {
  permaScores: { letter: string; value: number; color: string }[];
}

// Weakest PERMA letter → axis suggestion mirror of AlegriaPermaHighlight mapping
const PERMA_TO_AXIS: Record<string, { id: number; label: string; slug: string }> = {
  P: { id: 3, label: "Emoções Positivas", slug: "eixo-3" },
  E: { id: 4, label: "Engajamento", slug: "eixo-4" },
  R: { id: 5, label: "Relacionamentos", slug: "eixo-5" },
  M: { id: 6, label: "Propósito", slug: "eixo-6" },
  A: { id: 2, label: "Realização", slug: "eixo-2" },
  V: { id: 7, label: "Vitalidade", slug: "eixo-7" },
};

const timeAgo = (iso: string) => {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "agora";
  if (m < 60) return `há ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `há ${h}h`;
  const d = Math.floor(h / 24);
  return `há ${d}d`;
};

const SmartResumeCard = ({ permaScores }: Props) => {
  const { state } = useLabProgress();

  // Most recent tool from byTool
  const entries = Object.entries(state.byTool || {}).sort(
    (a, b) => new Date(b[1].lastAt).getTime() - new Date(a[1].lastAt).getTime()
  );
  const last = entries[0];

  // Adaptive next axis = weakest PERMA
  const weakest = [...permaScores].sort((a, b) => a.value - b.value)[0];
  const suggestion = weakest ? PERMA_TO_AXIS[weakest.letter] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated p-4"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md">
            <Play className="h-4 w-4 text-white fill-white" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">
              Continuar
            </p>
            <p className="font-display font-bold text-sm leading-tight">Retomar sua jornada</p>
          </div>
        </div>

        {last ? (
          <div className="mb-3 p-2.5 rounded-xl bg-muted/40 border border-border">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground mb-1">
              <Clock className="h-3 w-3" />
              <span>{timeAgo(last[1].lastAt)}</span>
              <span className="ml-auto font-mono font-bold text-primary">+{last[1].xp} IFT</span>
            </div>
            <p className="text-xs font-heading font-semibold truncate">
              Última atividade: <span className="text-primary">{last[0].replace(/[-_]/g, " ")}</span>
            </p>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground mb-3 italic">
            Você ainda não iniciou uma atividade. Vamos começar?
          </p>
        )}

        {suggestion && weakest && (
          <div className="p-2.5 rounded-xl border border-primary/30 bg-primary/5 mb-3">
            <p className="text-[10px] font-heading font-bold text-muted-foreground uppercase tracking-wider mb-0.5">
              Recomendação adaptativa
            </p>
            <p className="text-xs font-heading">
              Trabalhar{" "}
              <span className="font-bold" style={{ color: weakest.color }}>
                {weakest.letter} · {suggestion.label}
              </span>{" "}
              (menor pontuação: {weakest.value}%)
            </p>
          </div>
        )}

        <Link to={suggestion ? `/ciencia-da-felicidade/${suggestion.slug}/aprender` : "/ciencia-da-felicidade/curso"}>
          <Button
            size="sm"
            className="w-full rounded-full gap-1.5 font-heading gradient-warm text-white shadow-md hover:scale-[1.02] transition-transform"
          >
            <Play className="h-3.5 w-3.5 fill-white" />
            {last ? "Continuar" : "Iniciar"} agora
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default SmartResumeCard;
