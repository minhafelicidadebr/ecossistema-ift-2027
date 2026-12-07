import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, FlaskConical, ShieldCheck, Sparkles } from "lucide-react";
import { TOOLS, CATEGORIES, TIERS } from "@/curso/data/scientificTools";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

interface AxisToolsLabProps {
  axisId: string;
  axisAccent?: string;
}

/**
 * Compact in-axis "Laboratório de Aprendizagem Interativa" — 9 ferramentas científicas
 * Reutiliza as rotas /lab/:slug existentes para evitar duplicação de tooling.
 */
const AxisToolsLab = ({ axisId, axisAccent = "hsl(18 95% 52%)" }: AxisToolsLabProps) => {
  const [filter, setFilter] = useState<string>("all");
  const { state, tier } = useLabProgress();

  const tools = useMemo(
    () => (filter === "all" ? TOOLS : TOOLS.filter(t => t.category === filter)),
    [filter]
  );

  return (
    <section
      aria-labelledby={`axis-${axisId}-lab-title`}
      className="relative rounded-3xl border border-border bg-card/70 backdrop-blur p-5 md:p-7 mb-6 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70 pointer-events-none"
        style={{
          background: `radial-gradient(40% 50% at 0% 0%, ${axisAccent}1a, transparent 70%), radial-gradient(40% 50% at 100% 100%, hsl(48 100% 50% / 0.08), transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[10px] font-heading font-bold uppercase tracking-widest bg-primary/10 text-primary mb-2">
            <FlaskConical className="w-3 h-3" /> Laboratório de Aprendizagem Interativa
          </span>
          <h3 id={`axis-${axisId}-lab-title`} className="font-display text-2xl md:text-3xl font-bold leading-tight">
            9 Ferramentas <span className="text-gradient-main">Científicas</span>
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-xl">
            Cada ferramenta foi desenhada com neurociência aplicada para transformar
            conhecimento em prática real.
          </p>
        </div>

        {/* Tier mini-tracker */}
        <div className="flex items-center gap-2">
          {TIERS.map(t => {
            const reached = state.xp >= t.min;
            return (
              <div key={t.id} className="text-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    reached ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                  title={`${t.label} · ${t.min} IFT`}
                >
                  {reached ? "✓" : t.min}
                </div>
                <span className={`text-[9px] font-heading font-bold uppercase tracking-wider mt-1 block ${reached ? "text-foreground" : "text-muted-foreground"}`}>
                  {t.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {CATEGORIES.map(c => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-heading font-bold uppercase tracking-wider transition-all border ${
              filter === c.id
                ? "bg-foreground text-background border-foreground"
                : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-foreground/40"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <AnimatePresence mode="popLayout">
          {tools.map((tool, i) => {
            const earned = state.byTool[tool.id]?.xp ?? 0;
            return (
              <motion.div
                key={tool.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ y: -3 }}
                className="group relative rounded-2xl border border-border bg-card overflow-hidden"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `radial-gradient(60% 60% at 50% 0%, ${tool.accent}22, transparent 70%)` }}
                />
                <Link to={`/ciencia-da-felicidade/lab/${tool.slug}`} className="relative block p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: `${tool.accent}1a` }}
                    >
                      {tool.emoji}
                    </div>
                    <span
                      className="text-[9px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{ background: `${tool.accent}1a`, color: tool.accent }}
                    >
                      {tool.xpLabel}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold leading-tight">{tool.name}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2 leading-snug">
                    {tool.tagline}
                  </p>

                  <div className="mt-3 rounded-lg border border-border bg-muted/40 px-2.5 py-1.5">
                    <div className="text-[9px] flex items-center gap-1 font-heading font-bold uppercase tracking-wider" style={{ color: tool.accent }}>
                      <ShieldCheck className="w-2.5 h-2.5" /> Evidência
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug line-clamp-1">📎 {tool.paper}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-heading font-semibold text-muted-foreground">
                      {earned > 0 ? `🏆 ${earned} IFT` : "Iniciar prática"}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-xs font-heading font-bold opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                      style={{ color: tool.accent }}
                    >
                      Experimentar <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* CTA */}
      <div className="mt-5 flex justify-center">
        <Link
          to="/ciencia-da-felicidade/lab"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-white shadow-card hover:shadow-elevated transition-all"
          style={{ background: `linear-gradient(90deg, ${axisAccent}, hsl(48 100% 50%))` }}
        >
          <Sparkles className="w-3.5 h-3.5" /> Acessar Todas as Ferramentas <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};

export default AxisToolsLab;
