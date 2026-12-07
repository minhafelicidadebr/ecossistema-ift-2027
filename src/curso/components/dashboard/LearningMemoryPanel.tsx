import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Sparkles, Target, ChevronRight, Lock, CheckCircle2, Flame } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { TOOLS as scientificTools } from "@/curso/data/scientificTools";

/**
 * LearningMemoryPanel
 * Mapeia, em uma visão única, todas as ferramentas de aprendizagem do app:
 *  - 9 ferramentas do Laboratório (useLabProgress)
 *  - Suite Avançada (Feynman / SRS / Metacognitivo) por eixo (localStorage scan)
 *  - AxisToolsLab por eixo (heurística de uso)
 * Aplica gamificação por nudge: destaca ferramentas NÃO concluídas
 * para estimular completude — princípio Zeigarnik (tarefas abertas).
 */

type ToolStatus = "done" | "started" | "todo";

interface UnifiedTool {
  id: string;
  name: string;
  icon: string;
  category: string;
  status: ToolStatus;
  href?: string;
  reward: string;
}

const AXES = [1, 2, 3, 4, 5, 6, 7];

function scanAdvancedSuite(): { feynman: number; srs: number; metacog: number; details: Record<number, ToolStatus> } {
  if (typeof window === "undefined") return { feynman: 0, srs: 0, metacog: 0, details: {} };
  let feynman = 0, srs = 0, metacog = 0;
  const details: Record<number, ToolStatus> = {};
  for (const axis of AXES) {
    const prefix = `eixo${axis}`;
    let used = false;
    // SRS keys: srs-eixo{n}-* and metacog-eixo{n}-*
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || "";
      if (k.includes(`srs-${prefix}`)) { srs++; used = true; }
      if (k.includes(`metacog-${prefix}`)) { metacog++; used = true; }
      if (k.includes(`feynman-${prefix}`)) { feynman++; used = true; }
    }
    details[axis] = used ? "started" : "todo";
  }
  return { feynman, srs, metacog, details };
}

const StatusBadge = ({ s }: { s: ToolStatus }) => {
  if (s === "done") return <span className="text-[10px] font-bold text-green-600 inline-flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Concluída</span>;
  if (s === "started") return <span className="text-[10px] font-bold text-amber-600 inline-flex items-center gap-1"><Flame className="h-3 w-3" /> Em curso</span>;
  return <span className="text-[10px] font-bold text-muted-foreground inline-flex items-center gap-1"><Lock className="h-3 w-3" /> A iniciar</span>;
};

const LearningMemoryPanel = () => {
  const { state, tier } = useLabProgress();
  const [advanced, setAdvanced] = useState(() => scanAdvancedSuite());

  useEffect(() => {
    const i = setInterval(() => setAdvanced(scanAdvancedSuite()), 5000);
    return () => clearInterval(i);
  }, []);

  const labTools: UnifiedTool[] = useMemo(
    () => scientificTools.map(t => {
      const used = state.byTool[t.id]?.runs ?? 0;
      const status: ToolStatus = used >= 3 ? "done" : used >= 1 ? "started" : "todo";
      return {
        id: t.id,
        name: t.name,
        icon: t.emoji,
        category: t.category,
        status,
        href: `/ciencia-da-felicidade/lab/${t.slug}`,
        reward: t.xpLabel,
      };
    }),
    [state]
  );

  const advancedTools: UnifiedTool[] = useMemo(
    () => [
      { id: "feynman", name: "Modo Feynman (Ensine para Aprender)", icon: "🧠", category: "ativo", status: advanced.feynman >= 3 ? "done" : advanced.feynman > 0 ? "started" : "todo", reward: "Recall ativo" },
      { id: "srs", name: "Curva do Esquecimento (SRS)", icon: "🃏", category: "memoria", status: advanced.srs >= 5 ? "done" : advanced.srs > 0 ? "started" : "todo", reward: "Retenção +50%" },
      { id: "metacog", name: "Diário Metacognitivo", icon: "📓", category: "reflexao", status: advanced.metacog >= 3 ? "done" : advanced.metacog > 0 ? "started" : "todo", reward: "Autorregulação" },
    ],
    [advanced]
  );

  const all = [...labTools, ...advancedTools];
  const done = all.filter(t => t.status === "done").length;
  const started = all.filter(t => t.status === "started").length;
  const totalPct = Math.round((done / all.length) * 100);
  const nextNudge = all.find(t => t.status === "todo") || all.find(t => t.status === "started");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-2xl bg-card shadow-card border border-border"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-bold text-sm flex items-center gap-2">
          <Brain className="h-4 w-4 text-primary" /> Memória de Aprendizagem
        </h3>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary uppercase tracking-wider">
          {tier.label}
        </span>
      </div>

      {/* Resumo gamificado */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="text-center p-2 rounded-xl bg-green-500/10">
          <p className="text-lg font-display font-bold text-green-600">{done}</p>
          <p className="text-[9px] uppercase font-heading tracking-wider text-muted-foreground">Concluídas</p>
        </div>
        <div className="text-center p-2 rounded-xl bg-amber-500/10">
          <p className="text-lg font-display font-bold text-amber-600">{started}</p>
          <p className="text-[9px] uppercase font-heading tracking-wider text-muted-foreground">Em curso</p>
        </div>
        <div className="text-center p-2 rounded-xl bg-muted">
          <p className="text-lg font-display font-bold">{all.length - done - started}</p>
          <p className="text-[9px] uppercase font-heading tracking-wider text-muted-foreground">A iniciar</p>
        </div>
      </div>

      {/* Barra geral */}
      <div className="mb-4">
        <div className="flex justify-between text-[10px] font-mono mb-1">
          <span className="text-muted-foreground">Maestria global</span>
          <span className="font-bold">{totalPct}%</span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${totalPct}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>

      {/* Nudge — Zeigarnik effect */}
      {nextNudge && (
        <motion.div
          className="p-3 rounded-xl bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent border border-primary/20 mb-4"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-start gap-2">
            <Sparkles className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase font-heading font-bold tracking-wider text-primary mb-0.5">
                Próximo passo recomendado
              </p>
              <p className="text-xs font-bold leading-snug">{nextNudge.icon} {nextNudge.name}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{nextNudge.reward}</p>
              {nextNudge.href && (
                <Link to={nextNudge.href}>
                  <Button size="sm" className="h-7 mt-2 rounded-full text-[10px] gap-1">
                    Iniciar agora <ChevronRight className="h-3 w-3" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Lista compacta */}
      <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
        {all.map(t => (
          <div
            key={t.id}
            className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
              t.status === "done" ? "bg-green-500/5" : t.status === "started" ? "bg-amber-500/5" : "hover:bg-muted/50"
            }`}
          >
            <span className="text-base flex-shrink-0">{t.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-heading font-semibold truncate">{t.name}</p>
              <StatusBadge s={t.status} />
            </div>
            {t.href && (
              <Link to={t.href} className="flex-shrink-0">
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-[10px] text-muted-foreground">
        <span className="inline-flex items-center gap-1"><Target className="h-3 w-3" /> XP total: <strong className="text-primary">{state.xp}</strong></span>
        <span>{tier.next ? `→ ${tier.next - state.xp} XP p/ próximo nível` : "Nível máximo"}</span>
      </div>
    </motion.div>
  );
};

export default LearningMemoryPanel;
