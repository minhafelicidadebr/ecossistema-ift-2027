import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Gauge,
  GitBranch,
  Lightbulb,
  LogOut,
  ShieldCheck,
  Sparkles,
  UserMinus,
  type LucideIcon,
} from "lucide-react";

interface CostCardItem {
  id: string;
  stat: string;
  unit: string;
  title: string;
  detail: string;
  source: string;
  badge?: string;
  linkedBenefitIds: string[];
  accentTone?: "red" | "amber";
}

interface BenefitCardItem {
  id: string;
  metric: string;
  label: string;
  sublabel: string;
  icon: LucideIcon;
  tone: "emerald" | "sky" | "rose" | "amber";
}

const COST_ITEMS: CostCardItem[] = [
  {
    id: "global-cost",
    stat: "US$ 5 tri",
    unit: "/ano",
    title: "Impacto econômico global das condições de saúde mental",
    detail:
      "Impacto agregado estimado em produtividade, absenteísmo e presenteísmo — não apenas gasto médico direto.",
    source: "OMS · Materiais Sodexo (2024)",
    linkedBenefitIds: ["produtividade", "lucratividade", "absenteismo"],
    accentTone: "red",
  },
  {
    id: "depression-anxiety",
    stat: "US$ 1 tri",
    unit: "/ano",
    title: "Perda de produtividade e afastamentos por depressão e ansiedade",
    detail:
      "76% dos trabalhadores relatam sintomas de desgaste emocional e apenas 23% se sentem engajados no trabalho.",
    source: "OMS / OIT (2022) · Gallup (2023) · Mind Share Partners",
    badge: "12 bi dias perdidos/ano",
    linkedBenefitIds: ["produtividade", "absenteismo", "rotatividade"],
    accentTone: "red",
  },
  {
    id: "projection-2030",
    stat: "US$ 16 tri",
    unit: "até 2030",
    title: "Projeção acumulada do custo de saúde mental na economia global",
    detail:
      "Sem prevenção estrutural no desenho do trabalho, o custo econômico cresce exponencialmente até o fim da década.",
    source: "Fórum Econômico Mundial · The Lancet Commission",
    linkedBenefitIds: ["bemestar", "lucratividade", "seguranca"],
    accentTone: "red",
  },
  {
    id: "nr1-exposure",
    stat: "NR-1 · GRO/PGR",
    unit: "vigente",
    title: "Obrigação legal de gerir riscos psicossociais no Brasil",
    detail:
      "Portaria MTE nº 1.419/2024 exige identificação, avaliação e controle documentado no PGR — sujeito a autuações NR-28.",
    source: "MTE · NR-1 Cap. 1.5 · NR-28 · ISO 45003",
    badge: "Exigência Legal",
    linkedBenefitIds: ["seguranca", "absenteismo", "rotatividade"],
    accentTone: "amber",
  },
];

const BENEFIT_ITEMS: BenefitCardItem[] = [
  {
    id: "produtividade",
    metric: "+18%",
    label: "Produtividade (vendas)",
    sublabel: "Equipes do quartil superior de engajamento",
    icon: Gauge,
    tone: "emerald",
  },
  {
    id: "lucratividade",
    metric: "+23%",
    label: "Lucratividade",
    sublabel: "Equipes do quartil superior de engajamento",
    icon: GitBranch,
    tone: "sky",
  },
  {
    id: "bemestar",
    metric: "+70%",
    label: "Colaboradores prosperando",
    sublabel: "Bem-estar em equipes muito engajadas",
    icon: Lightbulb,
    tone: "rose",
  },
  {
    id: "absenteismo",
    metric: "-78%",
    label: "Absenteísmo",
    sublabel: "Equipes do quartil superior de engajamento",
    icon: UserMinus,
    tone: "amber",
  },
  {
    id: "seguranca",
    metric: "-63%",
    label: "Incidentes de segurança",
    sublabel: "Equipes do quartil superior de engajamento",
    icon: ShieldCheck,
    tone: "emerald",
  },
  {
    id: "rotatividade",
    metric: "-51%",
    label: "Rotatividade",
    sublabel: "Organizações de baixa rotatividade (alta rotatividade: -21%)",
    icon: LogOut,
    tone: "sky",
  },
];

const BENEFIT_TONE_STYLES: Record<
  BenefitCardItem["tone"],
  {
    card: string;
    cardActive: string;
    topBar: string;
    iconWrap: string;
    metric: string;
  }
> = {
  emerald: {
    card: "bg-white border-slate-200/90 hover:border-emerald-400/90 dark:bg-[#111C2D] dark:border-white/10 dark:hover:border-emerald-400/55",
    cardActive:
      "bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/20 dark:bg-emerald-950/45 dark:border-emerald-400",
    topBar: "bg-emerald-600 dark:bg-emerald-400",
    iconWrap:
      "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30",
    metric: "text-emerald-700 dark:text-emerald-300",
  },
  sky: {
    card: "bg-white border-slate-200/90 hover:border-sky-400/90 dark:bg-[#111C2D] dark:border-white/10 dark:hover:border-sky-400/55",
    cardActive:
      "bg-sky-50/70 border-sky-500 ring-2 ring-sky-500/20 dark:bg-sky-950/45 dark:border-sky-400",
    topBar: "bg-sky-600 dark:bg-sky-400",
    iconWrap:
      "bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30",
    metric: "text-sky-700 dark:text-sky-300",
  },
  rose: {
    card: "bg-white border-slate-200/90 hover:border-rose-400/90 dark:bg-[#111C2D] dark:border-white/10 dark:hover:border-rose-400/55",
    cardActive:
      "bg-rose-50/70 border-rose-500 ring-2 ring-rose-500/20 dark:bg-rose-950/45 dark:border-rose-400",
    topBar: "bg-rose-600 dark:bg-rose-400",
    iconWrap:
      "bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30",
    metric: "text-rose-700 dark:text-rose-300",
  },
  amber: {
    card: "bg-white border-slate-200/90 hover:border-amber-400/90 dark:bg-[#111C2D] dark:border-white/10 dark:hover:border-amber-400/55",
    cardActive:
      "bg-amber-50/75 border-amber-500 ring-2 ring-amber-500/20 dark:bg-amber-950/45 dark:border-amber-400",
    topBar: "bg-amber-500 dark:bg-amber-400",
    iconWrap:
      "bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30",
    metric: "text-amber-700 dark:text-amber-300",
  },
};

export default function SilentCostToFlourishingMatrix() {
  const [hoveredCostId, setHoveredCostId] = useState<string | null>(null);
  const [hoveredBenefitId, setHoveredBenefitId] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<"cost" | "benefit">("cost");

  const activeCost = COST_ITEMS.find((c) => c.id === hoveredCostId) ?? null;

  const isBenefitHighlighted = (benefitId: string) => {
    if (hoveredBenefitId) return hoveredBenefitId === benefitId;
    if (activeCost) return activeCost.linkedBenefitIds.includes(benefitId);
    return false;
  };

  const isCostHighlighted = (cost: CostCardItem) => {
    if (hoveredCostId) return hoveredCostId === cost.id;
    if (hoveredBenefitId) return cost.linkedBenefitIds.includes(hoveredBenefitId);
    return false;
  };

  const hasAnyHover = Boolean(hoveredCostId || hoveredBenefitId);

  return (
    <div className="space-y-8 sm:space-y-10" data-testid="silent-cost-flourishing-matrix">
      {/* Header Central Editorial — High-Contrast in both Sol & Lua */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
          <span>01. O Cenário Global &amp; O Retorno do Cuidado</span>
        </p>

        <h2
          id="crisis-title"
          className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-surface-deep-fg text-balance"
        >
          Do custo silencioso ao{" "}
          <span className="text-amber-600 dark:text-amber-400">florescimento</span>{" "}
          <span className="text-emerald-700 dark:text-emerald-400">organizacional.</span>
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-surface-deep-muted leading-relaxed max-w-2xl mx-auto">
          Quando o sofrimento não é medido, vira perda bilionária e passivo legal na{" "}
          <strong className="font-semibold text-surface-deep-fg">NR-1</strong>. A{" "}
          <strong className="font-semibold text-surface-deep-fg">
            Ciência do Bem-Estar no Trabalho
          </strong>{" "}
          transforma exposição psicossocial em saúde, retenção e desempenho coletivo — com base em
          evidências.
        </p>
      </motion.div>

      {/* Mobile & Tablet Switcher — Ergonomic >= 44px touch targets */}
      <div className="flex lg:hidden justify-center">
        <div
          className="inline-grid grid-cols-2 w-full max-w-md rounded-2xl border border-border bg-white p-1.5 shadow-sm dark:border-white/12 dark:bg-[#111C2D]"
          role="tablist"
          aria-label="Alternar entre custos do descuido e benefícios do bem-estar"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === "cost"}
            onClick={() => setMobileTab("cost")}
            className={`min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
              mobileTab === "cost"
                ? "bg-red-600 text-white shadow-sm dark:bg-red-500"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>O custo de não cuidar</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === "benefit"}
            onClick={() => setMobileTab("benefit")}
            className={`min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
              mobileTab === "benefit"
                ? "bg-emerald-700 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Benefícios do bem-estar</span>
          </button>
        </div>
      </div>

      {/* Asymmetric Split-Screen Matrix: Cost (Left) ⇄ Transformation Bridge ⇄ Flourishing (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.12fr] gap-6 lg:gap-7 items-stretch">
        {/* COLUNA ESQUERDA: O CUSTO DE NÃO CUIDAR */}
        <div
          className={`space-y-4 ${mobileTab === "cost" ? "block" : "hidden"} lg:block`}
          aria-label="O custo de não cuidar e exposição regulatória"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-red-700 dark:text-red-400">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>O custo de não cuidar &amp; exposição regulatória</span>
            </div>
            <span className="hidden lg:inline text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Passe o cursor para cruzar
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed -mt-1.5">
            Perdas globais de produtividade, desgaste emocional e a obrigatoriedade do GRO/PGR no
            Brasil.
          </p>

          <div className="space-y-3.5">
            {COST_ITEMS.map((item, i) => {
              const highlighted = isCostHighlighted(item);
              const dimmed = hasAnyHover && !highlighted;
              const isAmber = item.accentTone === "amber";

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.05, duration: 0.45 }}
                  onMouseEnter={() => setHoveredCostId(item.id)}
                  onMouseLeave={() => setHoveredCostId(null)}
                  onFocus={() => setHoveredCostId(item.id)}
                  onBlur={() => setHoveredCostId(null)}
                  tabIndex={0}
                  className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 cursor-default outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-[0_1px_3px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_28px_-14px_rgba(15,23,42,0.16)] ${
                    isAmber
                      ? "bg-white border-amber-300/85 hover:border-amber-500 dark:bg-[#111C2D] dark:border-amber-500/35 dark:hover:border-amber-400/70"
                      : "bg-white border-slate-200/90 hover:border-red-400 dark:bg-[#111C2D] dark:border-white/10 dark:hover:border-red-400/60"
                  } ${
                    highlighted
                      ? isAmber
                        ? "ring-2 ring-amber-500/35 -translate-y-0.5"
                        : "ring-2 ring-red-500/30 -translate-y-0.5"
                      : ""
                  } ${dimmed ? "opacity-55" : "opacity-100"}`}
                >
                  {/* Crisp top hairline accent */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-[3px] ${
                      isAmber
                        ? "bg-amber-500 dark:bg-amber-400"
                        : "bg-red-600/85 dark:bg-red-500/85"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight tabular-nums leading-none ${
                          isAmber
                            ? "text-amber-700 dark:text-amber-300"
                            : "text-red-700 dark:text-red-400"
                        }`}
                      >
                        {item.stat}
                      </span>
                      <span
                        className={`text-xs font-mono font-semibold ${
                          isAmber
                            ? "text-amber-700/85 dark:text-amber-300/85"
                            : "text-red-700/85 dark:text-red-400/85"
                        }`}
                      >
                        {item.unit}
                      </span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                          isAmber
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                            : "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-2.5 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {item.detail}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-3 pt-2.5 border-t border-slate-100 dark:border-white/10">
                    {item.source}
                  </p>
                </motion.article>
              );
            })}
          </div>

          <div className="lg:hidden pt-1">
            <button
              type="button"
              onClick={() => setMobileTab("benefit")}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-600 text-white px-4 py-2.5 text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <span>Ver o lado positivo: benefícios do bem-estar</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* PONTE DE TRANSFORMAÇÃO CENTRAL (Desktop) */}
        <div
          className="hidden lg:flex flex-col items-center justify-center px-1 select-none"
          aria-hidden="true"
        >
          <div className="w-px flex-1 bg-gradient-to-b from-transparent via-slate-300 dark:via-white/20 to-amber-500/60" />
          <div className="my-4 flex flex-col items-center gap-2">
            <div
              className={`h-11 w-11 rounded-full border flex items-center justify-center transition-all duration-300 shadow-sm ${
                hasAnyHover
                  ? "border-emerald-500 bg-emerald-600 text-white scale-110"
                  : "border-amber-400/70 bg-white text-amber-700 dark:border-amber-400/40 dark:bg-[#111C2D] dark:text-amber-300"
              }`}
            >
              <ArrowRight className="h-4 w-4" />
            </div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-300 [writing-mode:vertical-rl]">
              Transformar
            </span>
          </div>
          <div className="w-px flex-1 bg-gradient-to-b from-emerald-500/60 via-slate-300 dark:via-white/20 to-transparent" />
        </div>

        {/* COLUNA DIREITA: BENEFÍCIOS ORGANIZACIONAIS & ECONÔMICOS */}
        <div
          className={`space-y-4 ${mobileTab === "benefit" ? "block" : "hidden"} lg:block`}
          aria-label="Benefícios organizacionais e econômicos de promover o bem-estar"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Benefícios organizacionais e econômicos de promover o bem-estar</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed -mt-1.5">
            Comparação entre equipes do quartil superior e do inferior de engajamento na meta-análise
            Q12 da Gallup (11ª edição, 2024). São associações observadas, não efeito garantido de um
            programa nem garantia de retorno.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {BENEFIT_ITEMS.map((item, i) => {
              const Icon = item.icon;
              const tone = BENEFIT_TONE_STYLES[item.tone];
              const highlighted = isBenefitHighlighted(item.id);
              const dimmed = hasAnyHover && !highlighted;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.045, duration: 0.45 }}
                  onMouseEnter={() => setHoveredBenefitId(item.id)}
                  onMouseLeave={() => setHoveredBenefitId(null)}
                  onFocus={() => setHoveredBenefitId(item.id)}
                  onBlur={() => setHoveredBenefitId(null)}
                  tabIndex={0}
                  className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 cursor-default outline-none focus-visible:ring-2 focus-visible:ring-primary flex flex-col justify-between min-h-[154px] shadow-[0_1px_3px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_28px_-14px_rgba(15,23,42,0.16)] ${
                    highlighted ? `${tone.cardActive} -translate-y-0.5` : tone.card
                  } ${dimmed ? "opacity-55" : "opacity-100"}`}
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-[3px] ${tone.topBar}`}
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`h-9 w-9 rounded-xl border flex items-center justify-center shrink-0 ${tone.iconWrap}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    {highlighted && (
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                        Conectado
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <p
                      className={`font-display text-3xl sm:text-[2rem] font-extrabold tracking-tight tabular-nums leading-none ${tone.metric}`}
                    >
                      {item.metric}
                    </p>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-2 leading-snug">
                      {item.label}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {item.sublabel}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-1 leading-relaxed">
            Fonte: Gallup, The Relationship Between Engagement at Work and Organizational Outcomes
            (Q12 Meta-Analysis, 11ª ed., 2024). Resultados variam conforme contexto, liderança e
            maturidade do PGR.
          </p>
        </div>
      </div>
    </div>
  );
}
