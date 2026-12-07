import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CalendarCheck,
  Compass,
  FlaskConical,
  Heart,
  Network,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { TOOLS, CATEGORIES } from "@/curso/data/scientificTools";

const TOOL_ICON_MAP: Record<string, LucideIcon> = {
  breathing: Wind,
  lifewheel: Compass,
  gratitude: Heart,
  memory: Brain,
  mindmap: Network,
  emotion: Thermometer,
  challenge21: CalendarCheck,
  hypothesis: FlaskConical,
  missions: Sparkles,
};

/**
 * Homepage showcase — Laboratório de Aprendizagem Interativa
 * 9 ferramentas científicas com filtro segmentado acessível e identidade editorial unificada.
 */
const ScientificToolsShowcase = () => {
  const [filter, setFilter] = useState<string>("all");
  const tools = useMemo(
    () => (filter === "all" ? TOOLS : TOOLS.filter((t) => t.category === filter)),
    [filter],
  );

  return (
    <section
      id="laboratorio"
      aria-labelledby="lab-showcase-title"
      className="relative py-20 md:py-24 bg-[#FAF7F2] dark:bg-[#0F1420] border-y border-[#E4DDD0] dark:border-[#273043]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
              Laboratório de Aprendizagem Interativa · Neurociência Aplicada
            </p>
            <h2
              id="lab-showcase-title"
              className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.12] text-[#162033] dark:text-white [text-wrap:balance]"
            >
              9 Ferramentas Científicas para praticar todos os dias.
            </h2>
            <p className="font-ui text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Cada instrumento combina evidência revisada por pares, micro-hábitos de 2 a 5 minutos
              e retorno imediato para transformar teoria em bem-estar mensurável.
            </p>
          </div>

          <Link
            to="/ciencia-da-felicidade/lab"
            className="min-h-[48px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            Abrir Laboratório Completo
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Accessible Segmented Filter Control (scrollable on narrow mobile) */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 no-scrollbar"
          role="group"
          aria-label="Filtrar ferramentas por categoria científica"
        >
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347]">
            {CATEGORIES.map((c) => {
              const isActive = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilter(c.id)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#F4EFE6] dark:hover:bg-slate-800/70"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-Elevation Hairline Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {tools.map((tool, idx) => {
              const Icon = TOOL_ICON_MAP[tool.id] ?? BookOpen;
              return (
                <motion.article
                  key={tool.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, delay: idx * 0.03 }}
                  className="ift-prism-card group rounded-2xl bg-white dark:bg-[#161C29] flex flex-col"
                >
                  <Link
                    to={`/ciencia-da-felicidade/lab/${tool.slug}`}
                    className="flex-1 flex flex-col justify-between p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-2xl"
                  >
                    <div>
                      {/* Top row: Icon + Clean Unboxed Metadata */}
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="w-11 h-11 rounded-xl bg-[#0F766E]/10 dark:bg-[#2DD4BF]/12 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#B45309] dark:text-[#FDE047]">
                          {tool.xpLabel}
                        </span>
                      </div>

                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400 mb-1.5">
                        {tool.categoryLabel}
                      </p>
                      <h3 className="font-editorial text-xl font-semibold leading-snug text-[#162033] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                        {tool.name}
                      </h3>
                      <p className="font-ui text-sm text-[#4A5568] dark:text-slate-300 mt-2 leading-relaxed line-clamp-2">
                        {tool.tagline}
                      </p>
                    </div>

                    {/* Hairline-separated evidence & action footer (no nested boxes) */}
                    <div className="mt-5 pt-4 border-t border-[#ECE6DA] dark:border-[#252E42] space-y-3">
                      <div className="flex items-start gap-2 text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                        <ShieldCheck
                          className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="line-clamp-2">{tool.paper}</span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] font-mono text-[#64748B] dark:text-slate-400">
                          Prática interativa
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] group-hover:translate-x-0.5 transition-transform">
                          Experimentar <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ScientificToolsShowcase;
