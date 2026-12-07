import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Dna,
  ExternalLink,
  Home,
  Layers,
  MessageCircle,
  Sliders,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  ENVIRONMENT_DESIGN_LEVERS,
  FORMULA_REAL_CASES,
  FORMULA_SLICE_DOSSIERS,
  HAPPINESS_ERAS,
  INTENTIONAL_VECTORS,
  ROUTINE_BUILD_PRESETS,
  TEMPERAMENT_FIT_PROFILES,
  computeHologramMetrics,
  type FormulaSliceId,
  type HappinessEraId,
  type IntentionalVectorId,
  type TemperamentStyleId,
} from "@/lib/youth-academy/happinessHologramEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

import geneticaVisualImg from "@/assets/images/formula_genetica_setrange_1796441432339.jpg";
import circunstanciasVisualImg from "@/assets/images/formula_circunstancias_dignidade_1796441433585.jpg";
import acoesVisualImg from "@/assets/images/formula_acoes_intencionais_1796441434952.jpg";

const SLICE_VISUALS: Record<
  FormulaSliceId,
  { src: string; alt: string; objectPosition: string; fallbackGradient: string }
> = {
  genetics: {
    src: geneticaVisualImg,
    alt: "Escultura de dupla hélice em vidro e latão ao lado de um diapasão sob luz natural dourada, representando faixa genética de ajuste",
    objectPosition: "object-[50%_42%]",
    fallbackGradient: "from-[#9A5B00] via-[#D97706] to-[#162033]",
  },
  circumstances: {
    src: circunstanciasVisualImg,
    alt: "Varanda brasileira ensolarada com madeira, plantas verdes e mesa acolhedora simbolizando segurança, dignidade e circunstâncias estruturais",
    objectPosition: "object-[50%_40%]",
    fallbackGradient: "from-[#881337] via-[#D71765] to-[#162033]",
  },
  intentional: {
    src: acoesVisualImg,
    alt: "Amigos brasileiros sorrindo ao ar livre sob luz dourada com violão e caderno de anotações, simbolizando ações intencionais variadas",
    objectPosition: "object-[50%_26%]",
    fallbackGradient: "from-[#0F766E] via-[#00A3AD] to-[#162033]",
  },
};

const SLICE_ICONS: Record<FormulaSliceId, typeof Dna> = {
  genetics: Dna,
  intentional: Sparkles,
  circumstances: Home,
};

// Polar helpers for both the 50/40/10 Donut Infographic and the 6-Vector Radar
const DONUT_CENTER = 160;
const DONUT_RADIUS = 104;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;

const RADAR_CENTER = 165;
const RADAR_MAX_R = 106;

function polarToCartesian(
  cx: number,
  cy: number,
  angleDeg: number,
  radius: number,
): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + Math.cos(rad) * radius,
    y: cy + Math.sin(rad) * radius,
  };
}

export default function HappinessHologramObservatory() {
  const prefersReduced = useReducedMotion();
  const location = useLocation();
  const isCursoContext = location.pathname.startsWith("/ciencia-da-felicidade");

  // 1. Infographic & Era state
  const [eraId, setEraId] = useState<HappinessEraId>("era_2005");
  const [selectedSliceId, setSelectedSliceId] = useState<FormulaSliceId>("genetics");
  const [hoveredSliceId, setHoveredSliceId] = useState<FormulaSliceId | null>(null);

  // 2. Practice Lab tab (synced with clicked slice)
  const [practiceTab, setPracticeTab] = useState<FormulaSliceId>("genetics");
  const [setRangeCareLevel, setSetRangeCareLevel] = useState<number>(72);
  const [temperamentId, setTemperamentId] = useState<TemperamentStyleId>("relacional");
  const [selectedEnvIds, setSelectedEnvIds] = useState<string[]>(["env_sleep", "env_light"]);

  // 3. 6-Vector HAP Calibrator state
  const [activeBuildId, setActiveBuildId] = useState<string>("florescimento_pro");
  const [selectedVectorId, setSelectedVectorId] = useState<IntentionalVectorId>("connections");
  const [scores, setScores] = useState<Record<IntentionalVectorId, number>>(() => ({
    ...ROUTINE_BUILD_PRESETS[2].scores,
  }));

  // 4. Real Cases Challenge state
  const [caseAnswers, setCaseAnswers] = useState<Record<string, string>>({});

  const metrics = useMemo(() => computeHologramMetrics(eraId, scores), [eraId, scores]);

  const activeSliceMetric = useMemo(
    () =>
      metrics.eraSlices.find((s) => s.id === selectedSliceId) ?? metrics.eraSlices[0],
    [metrics.eraSlices, selectedSliceId],
  );
  const activeDossier = FORMULA_SLICE_DOSSIERS[selectedSliceId];
  const activeVisual = SLICE_VISUALS[selectedSliceId];

  const selectedVector = useMemo(
    () => INTENTIONAL_VECTORS.find((v) => v.id === selectedVectorId) ?? INTENTIONAL_VECTORS[0],
    [selectedVectorId],
  );

  const activeTemperament = useMemo(
    () =>
      TEMPERAMENT_FIT_PROFILES.find((t) => t.id === temperamentId) ??
      TEMPERAMENT_FIT_PROFILES[0],
    [temperamentId],
  );

  // Donut segments math (cumulative percentages -> dashoffset + midpoint label coordinates)
  const donutSegments = useMemo(() => {
    let cumulativePct = 0;
    return metrics.eraSlices.map((slice) => {
      const startPct = cumulativePct;
      cumulativePct += slice.pct;
      const midPct = startPct + slice.pct / 2;
      const midAngle = midPct * 3.6;
      const labelPos = polarToCartesian(DONUT_CENTER, DONUT_CENTER, midAngle, DONUT_RADIUS);
      const dashLen = (slice.pct / 100) * DONUT_CIRCUMFERENCE;
      const gap = 4.5;
      return {
        ...slice,
        startPct,
        dashArray: `${Math.max(0, dashLen - gap)} ${DONUT_CIRCUMFERENCE}`,
        dashOffset: -((startPct / 100) * DONUT_CIRCUMFERENCE),
        labelPos,
      };
    });
  }, [metrics.eraSlices]);

  const polygonPoints = useMemo(() => {
    return INTENTIONAL_VECTORS.map((vec, idx) => {
      const angle = idx * 60;
      const r = ((scores[vec.id] ?? 50) / 100) * RADAR_MAX_R;
      const pt = polarToCartesian(RADAR_CENTER, RADAR_CENTER, angle, r);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(" ");
  }, [scores]);

  // Set Range math (biological floor = 32, biological ceiling = 84)
  const setRangeFloor = 32;
  const setRangeCeiling = 84;
  const currentSetRangePosition = Math.round(
    setRangeFloor + ((setRangeCeiling - setRangeFloor) * setRangeCareLevel) / 100,
  );
  const setRangeZoneLabel =
    setRangeCareLevel < 35
      ? "Próximo ao piso da faixa (estresse e privação de descanso)"
      : setRangeCareLevel < 70
        ? "Zona intermediária (equilíbrio parcial)"
        : "Próximo ao teto da sua faixa genética (florecimento ativo)";

  const solvedCasesCount = useMemo(
    () =>
      FORMULA_REAL_CASES.filter((c) => caseAnswers[c.id] === c.correctOptionId).length,
    [caseAnswers],
  );

  const handleSelectSlice = (id: FormulaSliceId) => {
    setSelectedSliceId(id);
  };

  const handleJumpToPractice = (sliceId: FormulaSliceId) => {
    setPracticeTab(sliceId);
    const el = document.getElementById("laboratorio-3-forcas");
    el?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
  };

  const toggleEnvLever = (id: string) => {
    setSelectedEnvIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const applyPreset = (presetId: string) => {
    const preset = ROUTINE_BUILD_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActiveBuildId(preset.id);
    setScores({ ...preset.scores });
  };

  const handleSliderChange = (id: IntentionalVectorId, val: number) => {
    setActiveBuildId("custom");
    setSelectedVectorId(id);
    setScores((prev) => ({ ...prev, [id]: val }));
  };

  const handleAnswerCase = (caseId: string, optionId: string, sliceToHighlight: FormulaSliceId) => {
    setCaseAnswers((prev) => ({ ...prev, [caseId]: optionId }));
    setSelectedSliceId(sliceToHighlight);
  };

  const practiceHref = isCursoContext
    ? selectedVector.cursoPracticeRoute
    : selectedVector.practiceRoute;

  const selectedEnvNames = ENVIRONMENT_DESIGN_LEVERS.filter((e) =>
    selectedEnvIds.includes(e.id),
  ).map((e) => e.title.split("(")[0].trim());

  return (
    <div className="space-y-8 font-ui text-[#162033] dark:text-slate-100">
      {/* ═══════════════════════════════════════════════════════════════════════
       * CAMADA 1 · INFOGRÁFICO INTERATIVO 50 / 40 / 10 + EVOLUÇÃO DAS 3 ERAS
       * ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Infográfico interativo da fórmula 50 40 10"
        data-testid="formula-50-40-10-infographic"
        className="rounded-2xl bg-[#FFFDF9] dark:bg-[#141A26] border border-[#E6DFD0] dark:border-[#273043] overflow-hidden shadow-[0_18px_42px_-28px_rgba(22,32,51,0.18)]"
      >
        {/* Top Luminous FPT Hairline */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #D97706 0%, #0F766E 52%, #D71765 100%)",
          }}
        />

        {/* Era Timeline Header */}
        <div className="p-5 sm:p-6 border-b border-[#ECE6DA] dark:border-[#242E42] space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                01. Infográfico Vivo · Clique em cada fatia para revelar o case científico
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug [text-wrap:balance]">
                De 2005 a 2021+: como a ciência entende o peso de cada força na felicidade
              </h3>
            </div>

            <a
              href={metrics.era.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Fonte {metrics.era.yearLabel} · DOI</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* 3 Scientific Eras Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Selecionar era científica do modelo 50-40-10"
            className="grid grid-cols-1 md:grid-cols-3 gap-2.5"
          >
            {HAPPINESS_ERAS.map((era) => {
              const isSelected = era.id === eraId;
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`formula-era-tab-${era.id}`}
                  onClick={() => setEraId(era.id)}
                  className={`rounded-xl px-4 py-3 text-left border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] border-[#162033] dark:border-[#2DD4BF] shadow-xs"
                      : "bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-slate-200 border-[#E6DFD0] dark:border-[#273043] hover:border-[#162033]/35 dark:hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span
                      className={`font-bold ${
                        isSelected
                          ? "text-[#FFBD0C] dark:text-[#08151E]"
                          : "text-[#0F766E] dark:text-[#2DD4BF]"
                      }`}
                    >
                      Era {era.yearLabel}
                    </span>
                    <span
                      className={`truncate text-[10px] ${
                        isSelected
                          ? "text-white/80 dark:text-[#08151E]/80"
                          : "text-[#64748B] dark:text-slate-400"
                      }`}
                    >
                      {era.authors.split("(")[0].trim()}
                    </span>
                  </div>
                  <p className="text-xs font-semibold mt-1 leading-snug">{era.shortTitle}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Zone Sandbox Split: Interactive Donut (5 cols) + Clickable Case Dossier (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch divide-y lg:divide-y-0 lg:divide-x divide-[#ECE6DA] dark:divide-[#242E42]">
          {/* LEFT: Interactive Sculptural 50/40/10 Donut Chart */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5 bg-[#FAF8F2]/70 dark:bg-[#101623]">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#162033] dark:text-white">
                {metrics.era.headlinePt}
              </p>
              <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                {metrics.era.explanationPt}
              </p>
            </div>

            {/* Interactive SVG Donut Infographic */}
            <div className="relative flex flex-col items-center justify-center py-1">
              <svg
                viewBox="0 0 320 320"
                className="w-full max-w-[292px] h-auto select-none overflow-visible"
                role="img"
                aria-label={`Gráfico interativo ${metrics.era.yearLabel}: ${metrics.eraSlices
                  .map((s) => `${s.shortLabel} ${s.pct}%`)
                  .join(", ")}`}
              >
                {/* Soft Background Track Ring */}
                <circle
                  cx={DONUT_CENTER}
                  cy={DONUT_CENTER}
                  r={DONUT_RADIUS}
                  fill="none"
                  className="stroke-[#EAE3D5] dark:stroke-[#232C3F]"
                  strokeWidth="30"
                />

                {/* Interactive Clickable Slices */}
                {donutSegments.map((seg) => {
                  const isActive = seg.id === selectedSliceId;
                  const isHovered = seg.id === hoveredSliceId;
                  return (
                    <g
                      key={seg.id}
                      role="button"
                      tabIndex={0}
                      data-testid={`donut-slice-${seg.id}`}
                      aria-label={`Explorar ${seg.shortLabel}: ${seg.pct}%`}
                      aria-pressed={isActive}
                      onClick={() => handleSelectSlice(seg.id)}
                      onMouseEnter={() => setHoveredSliceId(seg.id)}
                      onMouseLeave={() => setHoveredSliceId(null)}
                      onFocus={() => setHoveredSliceId(seg.id)}
                      onBlur={() => setHoveredSliceId(null)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelectSlice(seg.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle
                        cx={DONUT_CENTER}
                        cy={DONUT_CENTER}
                        r={DONUT_RADIUS}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={isActive ? 40 : isHovered ? 36 : 30}
                        strokeDasharray={seg.dashArray}
                        strokeDashoffset={seg.dashOffset}
                        strokeLinecap="butt"
                        transform={`rotate(-90 ${DONUT_CENTER} ${DONUT_CENTER})`}
                        opacity={isActive || isHovered ? 1 : 0.78}
                        style={{
                          transition: prefersReduced
                            ? "none"
                            : "stroke-dasharray 500ms cubic-bezier(0.16, 1, 0.3, 1), stroke-dashoffset 500ms cubic-bezier(0.16, 1, 0.3, 1), stroke-width 200ms ease, opacity 200ms ease",
                        }}
                      />
                    </g>
                  );
                })}

                {/* Crisp Percentage Labels on Each Arc Midpoint */}
                {donutSegments.map((seg) => {
                  const isActive = seg.id === selectedSliceId;
                  return (
                    <text
                      key={`pct-${seg.id}`}
                      x={seg.labelPos.x}
                      y={seg.labelPos.y + 4}
                      textAnchor="middle"
                      fontSize={isActive ? "13" : "11.5"}
                      fontWeight="700"
                      fill="#FFFFFF"
                      className="pointer-events-none font-mono tabular-nums"
                    >
                      {seg.pct}%
                    </text>
                  );
                })}

                {/* Center Focal Readout */}
                <circle
                  cx={DONUT_CENTER}
                  cy={DONUT_CENTER}
                  r="66"
                  className="fill-[#FFFDF9] dark:fill-[#141A26] stroke-[#E6DFD0] dark:stroke-[#273043]"
                  strokeWidth="1.5"
                />
                <text
                  x={DONUT_CENTER}
                  y={DONUT_CENTER - 10}
                  textAnchor="middle"
                  fontSize="32"
                  fontWeight="700"
                  fill={activeSliceMetric.color}
                  className="font-mono tabular-nums"
                >
                  {activeSliceMetric.pct}%
                </text>
                <text
                  x={DONUT_CENTER}
                  y={DONUT_CENTER + 12}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  className="fill-[#162033] dark:fill-white"
                >
                  {FORMULA_SLICE_DOSSIERS[selectedSliceId].shortLabel}
                </text>
                <text
                  x={DONUT_CENTER}
                  y={DONUT_CENTER + 28}
                  textAnchor="middle"
                  fontSize="9.5"
                  className="fill-[#64748B] dark:fill-slate-400 font-mono"
                >
                  Era {metrics.era.yearLabel}
                </text>
              </svg>

              <p className="text-[11px] font-mono text-[#64748B] dark:text-slate-400 text-center mt-1">
                Clique em uma fatia do anel ou selecione abaixo
              </p>
            </div>

            {/* 3 Clean Interactive Slice Selector Cards (Touch-Friendly ≥44px) */}
            <div className="space-y-2" role="group" aria-label="Selecionar fatia da fórmula">
              {metrics.eraSlices.map((slice) => {
                const SliceIcon = SLICE_ICONS[slice.id];
                const isSelected = slice.id === selectedSliceId;
                return (
                  <button
                    key={slice.id}
                    type="button"
                    aria-pressed={isSelected}
                    data-testid={`slice-selector-${slice.id}`}
                    onClick={() => handleSelectSlice(slice.id)}
                    className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-white dark:bg-[#192234] border-[#162033]/35 dark:border-white/30 shadow-xs"
                        : "bg-[#FFFDF9]/80 dark:bg-[#141A26]/70 border-[#E6DFD0] dark:border-[#252E42] hover:bg-white dark:hover:bg-[#182032]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white"
                        style={{ backgroundColor: slice.color }}
                        aria-hidden="true"
                      >
                        <SliceIcon className="w-4 h-4" strokeWidth={1.85} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#162033] dark:text-white truncate">
                          {slice.label}
                        </p>
                        <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                          {slice.detail}
                        </p>
                      </div>
                    </div>
                    <span
                      className="font-mono text-sm font-bold tabular-nums shrink-0"
                      style={{ color: slice.color }}
                    >
                      {slice.pct}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Living Scientific Dossier + Bespoke Nano Banana Case Visual */}
          <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedSliceId}-${eraId}`}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-5 flex-1"
              >
                {/* Bespoke Nano Banana Editorial Case Image */}
                <div
                  className={`relative rounded-2xl overflow-hidden aspect-[16/9] bg-gradient-to-br ${activeVisual.fallbackGradient} border border-[#E6DFD0] dark:border-[#273043]`}
                >
                  <img
                    src={activeVisual.src}
                    alt={activeVisual.alt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${activeVisual.objectPosition}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#08151E]/90 via-[#08151E]/28 to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-end justify-between gap-2 text-white">
                    <div className="space-y-0.5 min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFBD0C]">
                        {activeDossier.caseStudyBadge} · {activeSliceMetric.pct}% na Era{" "}
                        {metrics.era.yearLabel}
                      </p>
                      <h4 className="font-editorial text-lg sm:text-xl font-semibold leading-snug text-white">
                        {activeDossier.caseStudyTitle}
                      </h4>
                    </div>
                  </div>
                </div>

                {/* Era-specific contextual explanation */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${activeDossier.inkClass}`}>
                      {activeDossier.title}
                    </span>
                    <a
                      href={activeDossier.caseStudyDoiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Ver estudo original</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-sm text-[#334155] dark:text-slate-200 leading-relaxed">
                    {activeDossier.caseStudySummaryPt}
                  </p>
                  <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                    {activeDossier.caseStudyCitation}
                  </p>
                </div>

                {/* Clean Myth vs. Scientific Reality Comparison (Hairline Divided, Zero Nested Box Clutter) */}
                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#ECE6DA] dark:border-[#242E42]">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B91C1C] dark:text-rose-400">
                      Mito comum
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed italic">
                      {activeDossier.mythPt}
                    </p>
                  </div>

                  <div className="space-y-1.5 sm:pl-4 sm:border-l sm:border-[#ECE6DA] dark:sm:border-[#242E42]">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF]">
                      O que a ciência realmente mostra
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#162033] dark:text-slate-100 leading-relaxed font-medium">
                      {activeDossier.scienceRealityPt}
                    </p>
                  </div>
                </div>

                {/* Era Note + Golden Synthesis */}
                <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#252E42] p-4 space-y-2">
                  <p className="text-xs text-[#162033] dark:text-white leading-relaxed">
                    <strong className="font-semibold">Síntese para levar com você:</strong>{" "}
                    {activeDossier.caseStudyTakeawayPt}
                  </p>
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">
                    <strong className="font-mono uppercase text-[10px]">
                      Na Era {metrics.era.yearLabel}:
                    </strong>{" "}
                    {activeDossier.eraNotes[eraId]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Anchor Action into Section 2 (Practice Lab) */}
            <div className="pt-4 border-t border-[#ECE6DA] dark:border-[#242E42] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#64748B] dark:text-slate-400">
                Quer entender como agir sobre{" "}
                <strong className="text-[#162033] dark:text-white">
                  {activeDossier.shortLabel}
                </strong>{" "}
                na prática?
              </span>
              <button
                type="button"
                onClick={() => handleJumpToPractice(selectedSliceId)}
                className="min-h-[42px] px-4 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#2DD4BF] dark:hover:bg-[#14B8A6] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Como ampliar e praticar {activeDossier.shortLabel}</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
       * CAMADA 2 · COMO ACONTECE & COMO AMPLIAR CADA UMA DAS 3 FORÇAS NA PRÁTICA
       * ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="laboratorio-3-forcas"
        aria-label="Como ampliar e praticar genética, circunstâncias e ações intencionais"
        className="scroll-mt-32 rounded-2xl bg-[#FFFDF9] dark:bg-[#141A26] border border-[#E6DFD0] dark:border-[#273043] p-5 sm:p-7 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
              02. Laboratório das 3 Alavancas · Da Teoria à Prática Real
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
              Como cada força acontece — e como ampliar seu bem-estar em cada uma delas
            </h3>
          </div>

          {/* 3-Force Clean Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Escolher força para praticar"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FAF9F5] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#273043] shrink-0"
          >
            {(
              [
                { id: "genetics", label: "1. Genética (Set Range)", icon: Dna },
                { id: "circumstances", label: "2. Circunstâncias", icon: Home },
                { id: "intentional", label: "3. Ações Intencionais", icon: Sliders },
              ] as const
            ).map((tab) => {
              const TabIcon = tab.icon;
              const isSelected = practiceTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`practice-tab-${tab.id}`}
                  onClick={() => {
                    setPracticeTab(tab.id);
                    setSelectedSliceId(tab.id);
                  }}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── ABA 1: GENÉTICA · COMO ACONTECE + SIMULADOR SET RANGE + ENCAIXE DE TEMPERAMENTO ─── */}
        {practiceTab === "genetics" && (
          <div className="space-y-6">
            {/* Interactive Set-Range Visualizer (Makes "how genetics happens" unmistakably visual) */}
            <div className="rounded-2xl bg-[#FAF8F2] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#252E42] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A5B00] dark:text-[#FFBD0C]">
                    Simulador da Faixa Genética (Set Range)
                  </p>
                  <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white mt-0.5">
                    Genética não é um ponto congelado — é uma faixa elástica onde você se move
                  </h4>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF] shrink-0">
                  Posição atual: {currentSetRangePosition}/100
                </span>
              </div>

              {/* Visual Range Track */}
              <div className="space-y-2.5 pt-2">
                <div className="relative h-10 rounded-xl bg-[#EAE3D5] dark:bg-[#1B2335] overflow-hidden">
                  {/* Genetic Set Range Highlighted Band (32% to 84%) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 rounded-lg"
                    style={{
                      left: `${setRangeFloor}%`,
                      width: `${setRangeCeiling - setRangeFloor}%`,
                      background:
                        "linear-gradient(90deg, rgba(217,119,6,0.28) 0%, rgba(15,118,110,0.38) 100%)",
                    }}
                  />
                  {/* Floor & Ceiling Markers */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 w-[2px] bg-[#D97706]"
                    style={{ left: `${setRangeFloor}%` }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 w-[2px] bg-[#0F766E]"
                    style={{ left: `${setRangeCeiling}%` }}
                  />
                  {/* Live User Marker */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-7 px-2.5 rounded-lg bg-[#162033] dark:bg-[#FFBD0C] text-white dark:text-[#111827] font-mono text-xs font-bold tabular-nums flex items-center justify-center shadow-md transition-all duration-200"
                    style={{ left: `${currentSetRangePosition}%` }}
                  >
                    {currentSetRangePosition}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B] dark:text-slate-400">
                  <span>0</span>
                  <span className="text-[#9A5B00] dark:text-[#FFBD0C] font-semibold">
                    Piso biológico ({setRangeFloor})
                  </span>
                  <span className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                    Teto da sua faixa ({setRangeCeiling})
                  </span>
                  <span>100</span>
                </div>
              </div>

              {/* Interactive Control Slider */}
              <div className="pt-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="set-range-care-slider"
                    className="font-semibold text-[#162033] dark:text-white"
                  >
                    Ajuste o nível de cuidado diário (sono, vínculos seguros e práticas):
                  </label>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    {setRangeCareLevel}% · {setRangeZoneLabel}
                  </span>
                </div>
                <input
                  id="set-range-care-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={setRangeCareLevel}
                  onChange={(e) => setSetRangeCareLevel(Number(e.target.value))}
                  className="w-full accent-[#0F766E] h-2 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* 3 Mechanisms of How Genetics Happens */}
            <div className="grid md:grid-cols-3 gap-4">
              {FORMULA_SLICE_DOSSIERS.genetics.howItHappensSteps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#182032] p-4 space-y-2"
                >
                  <p className="font-mono text-xs font-bold text-[#9A5B00] dark:text-[#FFBD0C]">
                    Etapa {st.step}
                  </p>
                  <h4 className="font-editorial text-base font-semibold text-[#162033] dark:text-white leading-snug">
                    {st.title}
                  </h4>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Person-Activity Fit Mini-Diagnostic */}
            <div className="pt-5 border-t border-[#ECE6DA] dark:border-[#242E42] space-y-4">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Prática · Encaixe Pessoa-Atividade (Trabalhe a favor do seu temperamento)
                </p>
                <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white">
                  Como você recarrega melhor a sua energia depois de um dia intenso?
                </h4>
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                {TEMPERAMENT_FIT_PROFILES.map((prof) => {
                  const active = prof.id === temperamentId;
                  return (
                    <button
                      key={prof.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTemperamentId(prof.id)}
                      className={`rounded-xl p-4 text-left border transition-all cursor-pointer space-y-1.5 ${
                        active
                          ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] border-[#162033] dark:border-[#2DD4BF]"
                          : "bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-slate-200 border-[#E6DFD0] dark:border-[#273043] hover:border-[#162033]/35"
                      }`}
                    >
                      <p className="text-xs font-bold">{prof.label}</p>
                      <p
                        className={`text-xs leading-relaxed ${
                          active
                            ? "text-white/85 dark:text-[#08151E]/85"
                            : "text-[#4A5568] dark:text-slate-400"
                        }`}
                      >
                        {prof.signalQuestion}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#FAF8F2] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#252E42] p-5 grid lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-5 space-y-1.5">
                  <p className="text-xs font-bold text-[#9A5B00] dark:text-[#FFBD0C]">
                    {activeTemperament.label}
                  </p>
                  <p className="text-sm font-semibold text-[#162033] dark:text-white">
                    {activeTemperament.tagline}
                  </p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {activeTemperament.biologyNote}
                  </p>
                </div>
                <div className="lg:col-span-7 space-y-2">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                    3 práticas com alto encaixe para o seu perfil
                  </p>
                  <ul className="space-y-2">
                    {activeTemperament.bestPractices.map((bp) => (
                      <li
                        key={bp}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#162033] dark:text-slate-200"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── ABA 2: CIRCUNSTÂNCIAS · EFEITO RÁPIDO VS. ESTRUTURAL + DESIGN DE AMBIENTE ─── */}
        {practiceTab === "circumstances" && (
          <div className="space-y-6">
            {/* Contrast: Fleeting vs Structural Circumstances */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] p-5 space-y-2.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B01252] dark:text-[#F9A8D4]">
                  Circunstâncias de Brilho Rápido (Adaptação em semanas)
                </p>
                <p className="text-sm font-semibold text-[#162033] dark:text-white">
                  Objetos novos, status visual e ganhos isolados de consumo
                </p>
                <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  O cérebro recalibra o ponto de referência rapidamente. Por isso, na comparação entre
                  pessoas que já têm o básico atendido, essas mudanças explicam uma fatia bem menor do
                  bem-estar duradouro.
                </p>
              </div>

              <div className="rounded-xl border border-[#0F766E]/35 dark:border-[#2DD4BF]/35 bg-[#0F766E]/6 dark:bg-[#2DD4BF]/10 p-5 space-y-2.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Circunstâncias Estruturais (Fundação que sustenta tudo)
                </p>
                <p className="text-sm font-semibold text-[#162033] dark:text-white">
                  Sono, segurança física e psicológica, saúde, natureza e convivência respeitosa
                </p>
                <p className="text-xs text-[#334155] dark:text-slate-200 leading-relaxed">
                  Quando faltam, drenam energia todos os dias e pesam muito mais que 10% (Brown &amp;
                  Rohrer, 2020; PNAS 2023). Redesenhar seu ambiente cotidiano protege sua mente no
                  piloto automático.
                </p>
              </div>
            </div>

            {/* Interactive Environment Design Checklist */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white">
                    Arquitetura de Ambiente: escolha suas alavancas desta semana
                  </h4>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    Marque os ajustes ambientais que você quer ativar para facilitar bons hábitos sem
                    depender só de força de vontade.
                  </p>
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                  {selectedEnvIds.length}/{ENVIRONMENT_DESIGN_LEVERS.length} alavancas ativas
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {ENVIRONMENT_DESIGN_LEVERS.map((lever) => {
                  const isChecked = selectedEnvIds.includes(lever.id);
                  return (
                    <button
                      key={lever.id}
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => toggleEnvLever(lever.id)}
                      className={`text-left rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                        isChecked
                          ? "bg-white dark:bg-[#192234] border-[#0F766E] dark:border-[#2DD4BF] shadow-xs"
                          : "bg-[#FAF9F5] dark:bg-[#0F1420] border-[#E6DFD0] dark:border-[#273043] hover:border-[#0F766E]/50"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                            {lever.category}
                          </span>
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                              isChecked
                                ? "bg-[#0F766E] dark:bg-[#2DD4BF] border-transparent text-white dark:text-[#08151E]"
                                : "border-[#CBD5E1] dark:border-slate-600"
                            }`}
                            aria-hidden="true"
                          >
                            {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#162033] dark:text-white leading-snug">
                          {lever.title}
                        </p>
                        <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          {lever.actionStep}
                        </p>
                      </div>
                      <p className="text-[11px] font-mono text-[#64748B] dark:text-slate-400 pt-2 border-t border-[#ECE6DA] dark:border-[#242E42]">
                        {lever.evidenceAnchor}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ─── ABA 3: AÇÕES INTENCIONAIS · CALIBRADOR HAP DOS 6 VETORES (WARM PRISM) ─── */}
        {practiceTab === "intentional" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 6 cols: Clean Warm Prism Polar Radar + Presets */}
            <div className="lg:col-span-6 rounded-2xl bg-[#FAF8F2] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#252E42] p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF]">
                    Calibrador HAP · Os 6 Vetores Intencionais
                  </p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-0.5">
                    Equilíbrio e variedade sustentam os ganhos sem cair na adaptação hedônica.
                  </p>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <span className="block text-[10px] uppercase text-[#64748B] dark:text-slate-400">
                    Sustentabilidade HAP
                  </span>
                  <span className="text-lg font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                    {metrics.hapSustainabilityScore}/100
                  </span>
                </div>
              </div>

              {/* Clean Adaptive Polar Radar SVG */}
              <div className="flex justify-center">
                <svg
                  viewBox="0 0 330 330"
                  className="w-full max-w-[300px] h-auto select-none"
                  role="img"
                  aria-label="Radar interativo dos 6 vetores de ações intencionais"
                >
                  {[0.25, 0.5, 0.75, 1].map((ratio) => (
                    <circle
                      key={ratio}
                      cx={RADAR_CENTER}
                      cy={RADAR_CENTER}
                      r={RADAR_MAX_R * ratio}
                      fill="none"
                      className="stroke-[#DCD3C2] dark:stroke-[#273248]"
                      strokeDasharray={ratio === 0.5 ? "3 4" : undefined}
                    />
                  ))}

                  {INTENTIONAL_VECTORS.map((vec, idx) => {
                    const angle = idx * 60;
                    const outer = polarToCartesian(RADAR_CENTER, RADAR_CENTER, angle, RADAR_MAX_R);
                    const labelPt = polarToCartesian(
                      RADAR_CENTER,
                      RADAR_CENTER,
                      angle,
                      RADAR_MAX_R + 22,
                    );
                    const isSelected = vec.id === selectedVector.id;
                    return (
                      <g key={`axis-${vec.id}`}>
                        <line
                          x1={RADAR_CENTER}
                          y1={RADAR_CENTER}
                          x2={outer.x}
                          y2={outer.y}
                          stroke={isSelected ? "#0F766E" : undefined}
                          className={isSelected ? "" : "stroke-[#DCD3C2] dark:stroke-[#2A354D]"}
                          strokeWidth={isSelected ? 1.8 : 1}
                        />
                        <text
                          x={labelPt.x}
                          y={labelPt.y + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight={isSelected ? "700" : "600"}
                          onClick={() => setSelectedVectorId(vec.id)}
                          className={`cursor-pointer ${
                            isSelected
                              ? "fill-[#0F766E] dark:fill-[#2DD4BF]"
                              : "fill-[#4A5568] dark:fill-slate-300"
                          }`}
                        >
                          {vec.shortAxisLabel}
                        </text>
                      </g>
                    );
                  })}

                  <polygon
                    points={polygonPoints}
                    fill="rgba(15,118,110,0.22)"
                    stroke="#0F766E"
                    strokeWidth="2.4"
                  />

                  {INTENTIONAL_VECTORS.map((vec, idx) => {
                    const angle = idx * 60;
                    const val = scores[vec.id] ?? 50;
                    const pt = polarToCartesian(
                      RADAR_CENTER,
                      RADAR_CENTER,
                      angle,
                      (val / 100) * RADAR_MAX_R,
                    );
                    const isSelected = vec.id === selectedVector.id;
                    return (
                      <g
                        key={`node-${vec.id}`}
                        role="button"
                        tabIndex={0}
                        aria-label={`${vec.label}: ${val}%`}
                        onClick={() => setSelectedVectorId(vec.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedVectorId(vec.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 10 : 6.5}
                          fill={vec.accentHex}
                          fillOpacity={isSelected ? 0.28 : 0.18}
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 5.5 : 4.2}
                          fill={vec.accentHex}
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* 3 Realistic Routine Presets */}
              <div className="space-y-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                  Compare 3 cenários de rotina
                </p>
                <div className="grid gap-1.5">
                  {ROUTINE_BUILD_PRESETS.map((preset) => {
                    const active = activeBuildId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset.id)}
                        className={`rounded-xl px-3.5 py-2.5 text-left border transition-colors cursor-pointer ${
                          active
                            ? "bg-white dark:bg-[#192234] border-[#162033] dark:border-[#2DD4BF] text-[#162033] dark:text-white"
                            : "bg-[#FFFDF9] dark:bg-[#141A26] border-[#E6DFD0] dark:border-[#252E42] text-[#4A5568] dark:text-slate-300 hover:bg-white dark:hover:bg-[#182032]"
                        }`}
                      >
                        <p className="text-xs font-semibold leading-tight">{preset.name}</p>
                        <p className="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">
                          {preset.tagline}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 6 cols: 6 Labeled Sliders + Scientific Vector Inspector */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#182032] border border-[#E6DFD0] dark:border-[#273043] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                    Calibre os 6 vetores da sua semana
                  </p>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    Variedade: {metrics.varietyBalanceIndex}%
                  </span>
                </div>

                <div className="space-y-2.5">
                  {INTENTIONAL_VECTORS.map((vec) => (
                    <div key={`ctrl-${vec.id}`}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <button
                          type="button"
                          onClick={() => setSelectedVectorId(vec.id)}
                          className={`font-semibold text-left hover:underline cursor-pointer ${
                            selectedVector.id === vec.id
                              ? "text-[#0F766E] dark:text-[#2DD4BF]"
                              : "text-[#162033] dark:text-white"
                          }`}
                        >
                          {vec.label}
                        </button>
                        <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-400">
                          {scores[vec.id]}%
                        </span>
                      </div>
                      <input
                        type="range"
                        aria-label={`${vec.label} (${scores[vec.id]}%)`}
                        min={10}
                        max={100}
                        value={scores[vec.id]}
                        onChange={(e) => handleSliderChange(vec.id, Number(e.target.value))}
                        className="w-full accent-[#0F766E] h-1.5 rounded-lg cursor-pointer"
                      />
                    </div>
                  ))}
                </div>

                {metrics.hedonicAlert && (
                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-800 p-3 flex items-start gap-2.5">
                    <AlertTriangle
                      className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
                      {metrics.hedonicAlert}
                    </p>
                  </div>
                )}
              </div>

              {/* Selected Vector Inspector */}
              <div className="rounded-2xl bg-[#FAF8F2] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#252E42] p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A5B00] dark:text-[#FFBD0C]">
                    Vetor em foco · {selectedVector.shortAxisLabel}
                  </p>
                  <a
                    href={selectedVector.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1"
                  >
                    <span>DOI</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <p className="text-xs sm:text-[13px] text-[#162033] dark:text-slate-200 leading-relaxed">
                  {selectedVector.scienceSummaryPt}
                </p>
                <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                  {selectedVector.citation}
                </p>
                <div className="pt-1 flex flex-wrap gap-2">
                  <Link
                    to={practiceHref}
                    className="flex-1 min-h-[40px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>{selectedVector.practiceCtaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
       * CAMADA 3 · DESAFIO INTERATIVO: QUAL FATIA EXPLICA ESTE CASE REAL?
       * ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Desafio prático: qual fatia explica cada caso real"
        className="rounded-2xl bg-[#FFFDF9] dark:bg-[#141A26] border border-[#E6DFD0] dark:border-[#273043] p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
              03. Teste sua Intuição · 3 Cases da Vida Real
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
              Qual fatia da fórmula 50-40-10 explica melhor cada história?
            </h3>
          </div>
          <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
            {solvedCasesCount}/{FORMULA_REAL_CASES.length} cases resolvidos
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {FORMULA_REAL_CASES.map((item) => {
            const picked = caseAnswers[item.id];
            const isAnswered = Boolean(picked);
            const isCorrect = picked === item.correctOptionId;

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] font-bold text-[#9A5B00] dark:text-[#FFBD0C]">
                    {item.scenarioTitle}
                  </p>
                  <p className="text-xs text-[#334155] dark:text-slate-300 leading-relaxed">
                    {item.scenarioStory}
                  </p>
                  <p className="text-xs font-semibold text-[#162033] dark:text-white pt-1">
                    {item.question}
                  </p>

                  <div className="space-y-2 pt-1">
                    {item.options.map((opt) => {
                      const optPicked = picked === opt.id;
                      const optIsRight = opt.id === item.correctOptionId;

                      let btnStyle =
                        "bg-white dark:bg-[#161D2C] border-[#E2D9C8] dark:border-[#2A3347] text-[#162033] dark:text-slate-200 hover:border-[#0F766E]";
                      if (isAnswered) {
                        if (optIsRight) {
                          btnStyle =
                            "bg-emerald-500/12 border-emerald-600/60 text-emerald-950 dark:text-emerald-200 font-semibold";
                        } else if (optPicked) {
                          btnStyle =
                            "bg-rose-500/10 border-rose-500/50 text-rose-900 dark:text-rose-200";
                        } else {
                          btnStyle =
                            "bg-white/60 dark:bg-[#161D2C]/50 border-[#E6DFD0] dark:border-[#242D3F] text-[#64748B] opacity-75";
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleAnswerCase(item.id, opt.id, item.targetSlice)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs leading-snug transition-colors cursor-pointer flex items-start gap-2 ${btnStyle}`}
                        >
                          <span className="font-mono text-[10px] font-bold uppercase shrink-0 mt-0.5">
                            {opt.id})
                          </span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isAnswered && (
                  <div className="pt-3 border-t border-[#E6DFD0] dark:border-[#242E42] space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-emerald-800 dark:text-emerald-300">
                            Leitura científica precisa
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle
                            className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-rose-800 dark:text-rose-300">
                            Veja a explicação científica
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-xs text-[#334155] dark:text-slate-300 leading-relaxed">
                      {item.explanationPt}
                    </p>
                    <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                      {item.nuanceAnchor}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
       * CAMADA 4 · SEU MAPA 50-40-10 APLICADO HOJE + MENTORIA SRA. ALEGRIA
       * ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Resumo personalizado do seu mapa 50-40-10"
        className="rounded-2xl bg-[#0F172A] dark:bg-[#141A26] text-white border border-slate-800 dark:border-[#2A3347] p-6 sm:p-7 space-y-5 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{
            background:
              "linear-gradient(90deg, #FEA917 0%, #00C2CB 35%, #D71765 70%, #4EAD2B 100%)",
          }}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFBD0C] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>04. Seu Mapa 50-40-10 Aplicado Hoje</span>
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white leading-snug">
              Três alavancas integradas trabalhando a seu favor nesta semana
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              openGlobalAlegriaChat({
                prompt: `Acabei de montar meu Mapa 50-40-10 na Era ${metrics.era.yearLabel}: meu perfil de temperamento é "${activeTemperament.label}" (faixa genética calibrada em ${currentSetRangePosition}/100), escolhi ${selectedEnvIds.length} ajustes de ambiente (${selectedEnvNames.join(", ") || "nenhum marcado ainda"}) e meu Score HAP intencional está em ${metrics.hapSustainabilityScore}/100 (vetor mais forte: ${metrics.strongestVector.label}; ponto de atenção: ${metrics.weakestVector.label}). Monte um plano simples de 3 passos para minha semana.`,
              })
            }
            className="min-h-[46px] px-5 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#111827] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Aprofundar meu mapa com a Sra. AlegrIA</span>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4 pt-1">
          <div className="rounded-xl bg-white/6 border border-white/12 p-4 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#FFBD0C]">
              Genética · Set Range ({currentSetRangePosition}/100)
            </p>
            <p className="text-sm font-semibold text-white">{activeTemperament.label}</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {activeTemperament.bestPractices[0]}
            </p>
          </div>

          <div className="rounded-xl bg-white/6 border border-white/12 p-4 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F9A8D4]">
              Circunstâncias · {selectedEnvIds.length}/4 ajustes
            </p>
            <p className="text-sm font-semibold text-white">Design de Ambiente Ativo</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {selectedEnvNames.length > 0
                ? selectedEnvNames.slice(0, 2).join(" · ")
                : "Ative ao menos 1 ajuste na aba Circunstâncias acima."}
            </p>
          </div>

          <div className="rounded-xl bg-white/6 border border-white/12 p-4 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5EEAD4]">
              Ações Intencionais · HAP {metrics.hapSustainabilityScore}/100
            </p>
            <p className="text-sm font-semibold text-white flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#5EEAD4]" aria-hidden="true" />
              <span>Variedade: {metrics.varietyBalanceIndex}%</span>
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Forte em {metrics.strongestVector.shortAxisLabel} · Próximo passo:{" "}
              {metrics.weakestVector.shortAxisLabel}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
