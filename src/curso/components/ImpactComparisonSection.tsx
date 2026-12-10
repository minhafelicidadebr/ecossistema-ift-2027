import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Flame,
  LogOut,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

type FocusMode = "all" | "cost" | "return";

interface CostMetric {
  id: string;
  prefix: string;
  end: number;
  suffix: string;
  title: string;
  detail?: string;
  source: string;
  barPct: number;
}

interface BenefitMetric {
  id: string;
  prefix: string;
  end: number;
  suffix: string;
  label: string;
  sublabel?: string;
  petal: "cyan" | "green" | "sun";
  icon: LucideIcon;
  featured?: boolean;
}

const COST_METRICS: readonly CostMetric[] = [
  {
    id: "global-impact",
    prefix: "US$ ",
    end: 5,
    suffix: " tri/ano",
    title: "Impacto econômico global das condições de saúde mental",
    detail: "Impacto agregado estimado (produtividade, absenteísmo e presenteísmo), não gasto direto.",
    source: "OMS · MATERIAIS SODEXO (2024)",
    barPct: 86,
  },
  {
    id: "productivity-loss",
    prefix: "US$ ",
    end: 1,
    suffix: " tri/ano",
    title: "Perda de produtividade por depressão e ansiedade",
    source: "OMS / OIT",
    barPct: 64,
  },
  {
    id: "lost-days",
    prefix: "",
    end: 12,
    suffix: " bi dias/ano",
    title: "Dias de trabalho perdidos por depressão e ansiedade",
    source: "OMS / OIT",
    barPct: 76,
  },
  {
    id: "projection-2030",
    prefix: "US$ ",
    end: 16,
    suffix: " tri",
    title: "Projeção de custo acumulado até 2030 sem intervenção",
    detail: "Projeção global acumulada de 2011 a 2030 conforme estimativas econômicas internacionais.",
    source: "FÓRUM ECONÔMICO MUNDIAL · LANCET COMMISSION",
    barPct: 96,
  },
];

const BENEFIT_METRICS: readonly BenefitMetric[] = [
  {
    id: "productivity",
    prefix: "+",
    end: 18,
    suffix: "%",
    label: "Produtividade (vendas)",
    petal: "cyan",
    icon: TrendingUp,
  },
  {
    id: "profitability",
    prefix: "+",
    end: 23,
    suffix: "%",
    label: "Lucratividade",
    petal: "green",
    icon: Zap,
  },
  {
    id: "quality",
    prefix: "-",
    end: 32,
    suffix: "%",
    label: "Defeitos de qualidade",
    petal: "sun",
    icon: Rocket,
  },
  {
    id: "absenteeism",
    prefix: "-",
    end: 78,
    suffix: "%",
    label: "Absenteísmo",
    petal: "cyan",
    icon: Users,
  },
  {
    id: "accidents",
    prefix: "-",
    end: 63,
    suffix: "%",
    label: "Incidentes de segurança",
    petal: "green",
    icon: ShieldCheck,
  },
  {
    id: "turnover",
    prefix: "-",
    end: 51,
    suffix: "%",
    label: "Rotatividade (organizações de baixa rotatividade; -21% nas de alta)",
    petal: "cyan",
    icon: LogOut,
  },
  {
    id: "wellbeing",
    prefix: "+",
    end: 70,
    suffix: "%",
    label: "Colaboradores prosperando (bem-estar)",
    sublabel:
      "Equipes no quartil superior de engajamento, comparadas às do quartil inferior. Associação observada, não garantia de resultado.",
    petal: "sun",
    icon: Flame,
    featured: true,
  },
];

const PETAL_BENEFIT_STYLES = {
  cyan: {
    cardClass: "ift-card-cyan",
    iconBg: "bg-[#00C2CB]/12 dark:bg-[#00C2CB]/18 text-[#007B82] dark:text-[#4AEBF2]",
    valueText: "text-[#007B82] dark:text-[#4AEBF2]",
  },
  green: {
    cardClass: "ift-card-green",
    iconBg: "bg-[#4EAD2B]/12 dark:bg-[#4EAD2B]/18 text-[#2F7A16] dark:text-[#7CE356]",
    valueText: "text-[#2F7A16] dark:text-[#7CE356]",
  },
  sun: {
    cardClass: "ift-card-sun",
    iconBg: "bg-[#FFBD0C]/16 dark:bg-[#FFBD0C]/18 text-[#9A6500] dark:text-[#FFD65C]",
    valueText: "text-[#B87400] dark:text-[#FFD65C]",
  },
} as const;

function AnimatedNumber({
  end,
  prefix = "",
  suffix = "",
  duration = 1400,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setValue(end);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for executive precision
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, end, duration, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function ImpactComparisonSection() {
  const [focusMode, setFocusMode] = useState<FocusMode>("all");

  const costDimmed = focusMode === "return";
  const returnDimmed = focusMode === "cost";

  return (
    <section
      id="impacto-mensuravel"
      aria-labelledby="impact-comparison-heading"
      className="relative py-20 md:py-28 bg-[#FAF7F2] dark:bg-[#0F1420] border-b border-[#E4DDD0] dark:border-[#273043] overflow-hidden"
    >
      {/* Subtle Ambient Petal Aura — 85-10-5 discipline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-[0.07] dark:opacity-[0.09]"
        style={{ background: "radial-gradient(circle, #D71765, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-[0.08] dark:opacity-[0.1]"
        style={{
          background:
            "radial-gradient(circle, #00C2CB 0%, rgba(78,173,43,0.45) 45%, transparent 72%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10 md:mb-14">
          <p className="inline-flex items-center justify-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A6500] dark:text-[#FFD65C]">
            <span
              className="w-2 h-2 rounded-full shrink-0 bg-gradient-to-r from-[#D71765] via-[#FFBD0C] to-[#00C2CB]"
              aria-hidden="true"
            />
            <span>Por que isso importa · Evidências Econômicas</span>
          </p>

          <h2
            id="impact-comparison-heading"
            className="font-editorial text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight leading-[1.08] text-[#162033] dark:text-white [text-wrap:balance]"
          >
            De um{" "}
            <span className="text-[#D71765] dark:text-[#FF5C9D]">custo silencioso</span> a um{" "}
            <span className="bg-gradient-to-r from-[#FEA917] via-[#E59800] to-[#FFBD0C] dark:from-[#FFE115] dark:via-[#FFBD0C] dark:to-[#FEA917] bg-clip-text text-transparent">
              retorno mensurável
            </span>
          </h2>

          <p className="font-ui text-base sm:text-lg text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            O adoecimento mental tem um custo econômico gigante — mas florescer gera retorno
            comprovado. A Ciência da Felicidade transforma uma realidade na outra, com base em
            evidências.
          </p>

          {/* Interactive Focus Switcher (single-row on both mobile & desktop) */}
          <div className="pt-2 flex justify-center">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/90 dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347]"
              role="group"
              aria-label="Alternar foco da comparação de impacto"
            >
              {(
                [
                  { id: "all", label: "Comparar Lado a Lado", shortLabel: "Lado a Lado" },
                  { id: "cost", label: "Foco: Custo Silencioso", shortLabel: "Custos" },
                  { id: "return", label: "Foco: Retorno Mensurável", shortLabel: "Retorno" },
                ] as const
              ).map((tab) => {
                const active = focusMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFocusMode(tab.id)}
                    className={`min-h-[38px] px-3 sm:px-3.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-[#08151E] dark:bg-white text-white dark:text-[#08151E] shadow-sm"
                        : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                    }`}
                  >
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bifurcated Comparison Grid with Luminous "TRANSFORMAR" Spine */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1.08fr)] gap-8 lg:gap-4 items-stretch">
          {/* LEFT COLUMN: O CUSTO DE NÃO CUIDAR (Magenta Petal #D71765) */}
          <div
            className={`flex flex-col gap-4 transition-opacity duration-300 ${
              costDimmed ? "opacity-45" : "opacity-100"
            }`}
          >
            <div className="space-y-1 pb-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#D71765] shadow-[0_0_10px_rgba(215,23,101,0.5)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#B81256] dark:text-[#FF7EB3]">
                  O custo de não cuidar
                </h3>
              </div>
              <p className="font-ui text-xs text-[#64748B] dark:text-slate-400">
                Estimativas globais de impacto econômico e produtivo da saúde mental sem prevenção.
              </p>
            </div>

            <div className="space-y-3.5 flex-1 flex flex-col justify-between">
              {COST_METRICS.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.42 }}
                  className="ift-card-magenta rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#161C29] flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-editorial text-3xl sm:text-[2.15rem] font-bold tracking-tight text-[#D71765] dark:text-[#FF5C9D] leading-none">
                        <AnimatedNumber
                          end={item.end}
                          prefix={item.prefix}
                          suffix={item.suffix}
                          duration={1350 + idx * 140}
                        />
                      </p>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B81256]/75 dark:text-[#FF7EB3]/75 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <h4 className="font-ui text-sm sm:text-[15px] font-semibold text-[#162033] dark:text-white mt-2.5 leading-snug">
                      {item.title}
                    </h4>

                    {item.detail && (
                      <p className="font-ui text-xs text-[#556174] dark:text-slate-400 mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    )}
                  </div>

                  {/* Proportional Magnitude Hairline + Verified Source */}
                  <div className="space-y-2 pt-2">
                    <div
                      className="h-1 w-full rounded-full bg-[#D71765]/10 dark:bg-[#D71765]/15 overflow-hidden"
                      aria-hidden="true"
                    >
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 + idx * 0.08, duration: 0.85, ease: "easeOut" }}
                        style={{ width: `${item.barPct}%`, transformOrigin: "left" }}
                        className="h-full rounded-full bg-gradient-to-r from-[#D71765] to-[#FF6FA8]"
                      />
                    </div>
                    <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#64748B] dark:text-slate-400">
                      {item.source}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* CENTER AXIS: LUMINOUS "TRANSFORMAR" CONNECTOR */}
          <div
            className="flex lg:flex-col items-center justify-center gap-3 py-1 lg:py-8"
            aria-hidden="true"
          >
            <div className="h-px flex-1 lg:h-full lg:w-px bg-gradient-to-r lg:bg-gradient-to-b from-[#D71765]/40 via-[#FFBD0C]/75 to-[#00C2CB]/50" />
            <div className="flex lg:flex-col items-center gap-2.5 shrink-0">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#B87400] dark:text-[#FFD65C] lg:[writing-mode:vertical-rl] lg:rotate-180">
                Transformar
              </span>
              <span className="w-10 h-10 rounded-full bg-white dark:bg-[#161C29] border border-[#FFBD0C]/65 shadow-[0_0_24px_rgba(255,189,12,0.32)] flex items-center justify-center text-[#B87400] dark:text-[#FFD65C]">
                <ArrowRight className="w-4 h-4 hidden lg:block" />
                <ArrowDown className="w-4 h-4 lg:hidden" />
              </span>
            </div>
            <div className="h-px flex-1 lg:h-full lg:w-px bg-gradient-to-r lg:bg-gradient-to-b from-[#FFBD0C]/60 via-[#4EAD2B]/65 to-[#00C2CB]/45" />
          </div>

          {/* RIGHT COLUMN: BENEFÍCIOS ORGANIZACIONAIS E ECONÔMICOS (Cyan, Green, Sun Petals) */}
          <div
            className={`flex flex-col gap-4 transition-opacity duration-300 ${
              returnDimmed ? "opacity-45" : "opacity-100"
            }`}
          >
            <div className="space-y-1 pb-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#4EAD2B] shadow-[0_0_10px_rgba(78,173,43,0.45)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2F7A16] dark:text-[#7CE356]">
                  Benefícios organizacionais e econômicos de promover a Felicidade para Todos
                </h3>
              </div>
              <p className="font-ui text-xs text-[#64748B] dark:text-slate-400">
                Equipes no quartil superior de engajamento vs. quartil inferior — Gallup, meta-análise
                Q12 (11ª ed., 2024). São associações, não efeito garantido de um programa.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              {BENEFIT_METRICS.map((item, idx) => {
                const style = PETAL_BENEFIT_STYLES[item.petal];
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.06, duration: 0.4 }}
                    className={`${style.cardClass} rounded-2xl p-5 bg-white dark:bg-[#161C29] flex flex-col justify-between gap-3 ${
                      item.featured ? "sm:col-span-2 sm:flex-row sm:items-center sm:gap-6" : ""
                    }`}
                  >
                    <div className={item.featured ? "flex items-center gap-4 shrink-0" : "space-y-3"}>
                      <span
                        className={`w-10 h-10 rounded-xl ${style.iconBg} inline-flex items-center justify-center shrink-0`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>

                      <div>
                        <p
                          className={`font-editorial text-3xl sm:text-[2.25rem] font-bold tracking-tight leading-none ${style.valueText}`}
                        >
                          <AnimatedNumber
                            end={item.end}
                            prefix={item.prefix}
                            suffix={item.suffix}
                            duration={1300 + idx * 120}
                          />
                        </p>
                        <h4 className="font-ui text-sm font-semibold text-[#162033] dark:text-white mt-2 leading-snug">
                          {item.label}
                        </h4>
                      </div>
                    </div>

                    {item.sublabel && (
                      <p className="font-ui text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed sm:border-l sm:border-[#E4DDD0] sm:dark:border-[#2A3347] sm:pl-5">
                        {item.sublabel}
                      </p>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Academic Attribution Bar */}
        <div className="mt-10 pt-5 border-t border-[#E4DDD0] dark:border-[#273043] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-[#64748B] dark:text-slate-400">
          <span>
            Fontes verificadas: OMS / OIT · Gallup World Poll · Shawn Achor (Harvard) · Martin
            Seligman (UPenn) · Bellet, De Neve & Ward (2024)
          </span>
          <span className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
            ROI Saúde Mental OMS: 4:1
          </span>
        </div>
      </div>
    </section>
  );
}
