import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  PERMA_SEVEN_DAY_PROTOCOLS,
  type CuratedTedTalk,
  type PermaPillar,
} from "@/lib/knowledge";
import { PERMA_PILLAR_KEYS, PERMA_PILLAR_VISUALS } from "./permaPillarVisuals";

interface SevenDayProtocolStudioProps {
  selectedPillar: PermaPillar;
  onSelectPillar: (pillar: PermaPillar) => void;
  sevenDayChecks: Record<string, boolean>;
  onToggleDay: (pillar: PermaPillar, day: number) => void;
  matchedTed?: CuratedTedTalk;
  onAskAlegria: (prompt: string) => void;
}

const RING_RADIUS = 24;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function SevenDayProtocolStudio({
  selectedPillar,
  onSelectPillar,
  sevenDayChecks,
  onToggleDay,
  matchedTed,
  onAskAlegria,
}: SevenDayProtocolStudioProps) {
  const [scienceExpanded, setScienceExpanded] = useState(false);
  const [expandedDays, setExpandedDays] = useState<Record<string, boolean>>({});
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const activeProtocol = PERMA_SEVEN_DAY_PROTOCOLS[selectedPillar];
  const visual = PERMA_PILLAR_VISUALS[selectedPillar];

  const completedCount = activeProtocol.days.filter(
    (step) => sevenDayChecks[`${selectedPillar}-${step.day}`],
  ).length;
  const progressRatio = completedCount / activeProtocol.days.length;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progressRatio);

  const firstSixDays = activeProtocol.days.slice(0, 6);
  const finalDay = activeProtocol.days[6];
  const isFinalDayChecked = Boolean(finalDay && sevenDayChecks[`${selectedPillar}-${finalDay.day}`]);

  const toggleDayDetails = (pillar: PermaPillar, day: number) => {
    const key = `${pillar}-${day}`;
    setExpandedDays((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      aria-labelledby="lab-7day-protocol-title"
      className="mt-14 pt-12 border-t border-[#E6E0D3] dark:border-[#232B3E] space-y-5"
    >
      {/* Clean Editorial Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E] dark:text-[#2DD4BF]">
            Prescritor Comportamental PERMA+V · Ciclo Guiado de 7 Dias
          </p>
          <h2
            id="lab-7day-protocol-title"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white leading-tight [text-wrap:balance]"
          >
            Protocolos de Ativação de 7 Dias por dimensão
          </h2>
          <p className="font-ui text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
            Escolha a dimensão prioritária do seu diagnóstico e acompanhe uma trilha enxuta de
            micro-ações diárias com rigor científico verificado.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#4A5568] dark:text-slate-300 shrink-0">
          <span>Ciclo ativo ({selectedPillar})</span>
          <span aria-hidden="true">·</span>
          <strong className={visual.accentTextClass}>{completedCount}/7 dias concluídos</strong>
        </div>
      </div>

      {/* 6-Pillar Segmented Switcher with Live Per-Pillar Micro-Progress */}
      <div
        role="group"
        aria-label="Selecionar dimensão do protocolo de 7 dias"
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#232B3E]"
      >
        {PERMA_PILLAR_KEYS.map((pillar) => {
          const proto = PERMA_SEVEN_DAY_PROTOCOLS[pillar];
          const isSelected = selectedPillar === pillar;
          const pillarDone = proto.days.filter((d) => sevenDayChecks[`${pillar}-${d.day}`]).length;
          return (
            <button
              key={pillar}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                onSelectPillar(pillar);
                setScienceExpanded(false);
              }}
              className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] ${
                isSelected
                  ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                  : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#FAF7F2] dark:hover:bg-white/5"
              }`}
            >
              <span>
                {pillar} · {proto.pillarNamePtBr}
              </span>
              {pillarDone > 0 && (
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected
                      ? "text-white/80 dark:text-[#08151E]/80"
                      : "text-[#0F766E] dark:text-[#2DD4BF]"
                  }`}
                >
                  {pillarDone}/7
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Architectural Protocol Surface */}
      <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#232B3E]">
        {/* Compact Hyper-Realistic Panoramic Hero Band */}
        <div
          className={`relative min-h-[208px] sm:min-h-[224px] overflow-hidden bg-gradient-to-br ${visual.fallbackGradient}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPillar}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              {!imgErrors[selectedPillar] && (
                <img
                  src={visual.image}
                  alt={visual.alt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, [selectedPillar]: true }))
                  }
                  className={`w-full h-full object-cover ${visual.objectPosition}`}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Calibrated Directional Scrim for WCAG AA+ Readability on Left, Light Reveal on Right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#07111A]/94 via-[#07111A]/78 to-[#07111A]/32"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07111A]/75 via-transparent to-[#07111A]/20"
          />

          <div className="relative z-10 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Hero Title, Subtitle & On-Demand Scientific Sources */}
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/75 tracking-wide">
                <span>Dimensão {selectedPillar}</span>
                <span aria-hidden="true">·</span>
                <span>{visual.shortName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">7 dias práticos</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-[28px] font-semibold text-white leading-tight [text-wrap:balance]">
                {activeProtocol.protocolTitlePtBr}
              </h3>

              <p className="font-ui text-sm text-white/88 leading-relaxed max-w-xl">
                {activeProtocol.subtitlePtBr}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  aria-expanded={scienceExpanded}
                  onClick={() => setScienceExpanded((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white underline decoration-white/35 underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {scienceExpanded ? "Ocultar base científica" : "Ver base científica e objetivo"}
                  {scienceExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Right Progress Ring + 7-Day Hairline Rail + Recommended TED */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3.5 rounded-xl bg-[#07111A]/60 backdrop-blur-md border border-white/15 px-4 py-3">
                <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                  <svg
                    viewBox="0 0 56 56"
                    className="w-14 h-14 -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="28"
                      cy="28"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="4"
                    />
                    <circle
                      cx="28"
                      cy="28"
                      r={RING_RADIUS}
                      fill="none"
                      stroke={visual.ringHex}
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-[stroke-dashoffset] duration-300 ease-out"
                    />
                  </svg>
                  <span className="absolute font-mono text-xs font-semibold text-white tabular-nums">
                    {completedCount}/7
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-white">Progresso da semana</p>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {activeProtocol.days.map((step) => {
                      const done = Boolean(sevenDayChecks[`${selectedPillar}-${step.day}`]);
                      return (
                        <span
                          key={step.day}
                          className={`h-1.5 w-4 rounded-full transition-colors duration-200 ${
                            done ? visual.accentBarClass : "bg-white/25"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-white/70 font-mono tabular-nums">
                    {completedCount === 7
                      ? "Ciclo completo"
                      : `${7 - completedCount} ${7 - completedCount === 1 ? "dia restante" : "dias restantes"}`}
                  </p>
                </div>
              </div>

              {matchedTed && (
                <a
                  href={matchedTed.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-4 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 text-xs font-semibold text-white inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>TED · {matchedTed.speaker}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-white/85 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Expandable Scientific Foundation Strip (Zero Hero Clutter by Default) */}
          <AnimatePresence initial={false}>
            {scienceExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 overflow-hidden border-t border-white/12 bg-[#07111A]/85 backdrop-blur-md"
              >
                <div className="px-6 sm:px-7 py-4 grid md:grid-cols-2 gap-4 text-xs leading-relaxed text-white/85">
                  <div>
                    <p className="font-semibold text-white mb-1">Evidências que sustentam este protocolo</p>
                    <p>{activeProtocol.scientificFoundationPtBr}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Alvo comportamental da semana</p>
                    <p>{activeProtocol.targetBehaviorPtBr}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Body: 6 Balanced Architectural Cards (3x2) + Panoramic Day 07 Consolidation */}
        <div className="p-5 sm:p-7 space-y-4">
          {/* Compact Inline Science Reference Preview when collapsed */}
          {!scienceExpanded && (
            <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
              {activeProtocol.scientificFoundationPtBr}
            </p>
          )}

          {/* Days 01 to 06: Balanced 3x2 Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {firstSixDays.map((step) => {
              const dayKey = `${selectedPillar}-${step.day}`;
              const isChecked = Boolean(sevenDayChecks[dayKey]);
              const isDetailsOpen = Boolean(expandedDays[dayKey]);

              return (
                <article
                  key={step.day}
                  className={`relative rounded-xl border overflow-hidden transition-colors duration-150 flex flex-col justify-between ${
                    isChecked
                      ? `${visual.checkedBorderClass} ${visual.checkedSurfaceClass}`
                      : "border-[#E6E0D3] dark:border-[#252E42] bg-[#FCFBF8] dark:bg-[#1B2232]/70 hover:border-[#CBD5E1] dark:hover:border-slate-600"
                  }`}
                >
                  {/* Subtle Top Completion Line */}
                  <div
                    aria-hidden="true"
                    className={`h-[2px] w-full transition-colors duration-200 ${
                      isChecked ? visual.accentBarClass : "bg-transparent"
                    }`}
                  />

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                          <span className={`font-semibold ${visual.accentTextClass}`}>
                            Dia 0{step.day}
                          </span>
                          <span aria-hidden="true" className="text-[#94A3B8]">
                            ·
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">
                            {step.durationLabel}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleDay(selectedPillar, step.day)}
                          aria-pressed={isChecked}
                          aria-label={`Marcar Dia 0${step.day} (${step.title}) como ${isChecked ? "não concluído" : "concluído"}`}
                          className={`min-h-[34px] min-w-[34px] px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] ${
                            isChecked
                              ? visual.checkBgClass
                              : "border border-[#D8D1C2] dark:border-slate-600 text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-white dark:hover:bg-white/5"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{isChecked ? "Feito" : "Concluir"}</span>
                        </button>
                      </div>

                      <h4 className="font-editorial text-[17px] font-semibold text-[#162033] dark:text-white leading-snug">
                        {step.title}
                      </h4>

                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {step.microActionPtBr}
                      </p>
                    </div>

                    {/* Progressive Disclosure: Reflection Cue + Evidence Anchor */}
                    <div className="pt-2.5 border-t border-[#ECE6DA] dark:border-[#252E42]/90">
                      <button
                        type="button"
                        aria-expanded={isDetailsOpen}
                        onClick={() => toggleDayDetails(selectedPillar, step.day)}
                        className="w-full flex items-center justify-between gap-2 text-[11px] font-medium text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-slate-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded"
                      >
                        <span className="truncate text-left">
                          {isDetailsOpen ? "Ocultar reflexão e fonte" : "Reflexão guiada e fonte"}
                        </span>
                        {isDetailsOpen ? (
                          <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                      </button>

                      {isDetailsOpen && (
                        <div className="mt-2.5 space-y-2 text-[11px] leading-relaxed">
                          <p className="text-[#162033] dark:text-slate-200 italic">
                            “{step.reflectionCuePtBr}”
                          </p>
                          <p className="font-mono text-[#64748B] dark:text-slate-400">
                            Fonte: {step.evidenceAnchor}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Day 07: Full-Width Panoramic Weekly Consolidation Card (Eliminates Orphan Card) */}
          {finalDay && (
            <article
              className={`rounded-xl border overflow-hidden transition-colors duration-150 ${
                isFinalDayChecked
                  ? `${visual.checkedBorderClass} ${visual.checkedSurfaceClass}`
                  : "border-[#E6E0D3] dark:border-[#252E42] bg-[#FAF7F2] dark:bg-[#1B2232]"
              }`}
            >
              <div
                aria-hidden="true"
                className={`h-[2px] w-full transition-colors duration-200 ${
                  isFinalDayChecked ? visual.accentBarClass : "bg-transparent"
                }`}
              />
              <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums">
                    <span className={`font-semibold ${visual.accentTextClass}`}>
                      Dia 07 · Consolidação da Semana
                    </span>
                    <span aria-hidden="true" className="text-[#94A3B8]">
                      ·
                    </span>
                    <span className="text-[#64748B] dark:text-slate-400">
                      {finalDay.durationLabel}
                    </span>
                  </div>

                  <h4 className="font-editorial text-lg sm:text-xl font-semibold text-[#162033] dark:text-white leading-snug">
                    {finalDay.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {finalDay.microActionPtBr}
                  </p>

                  <p className="text-xs text-[#162033] dark:text-slate-200 italic pt-1">
                    Reflexão de fechamento: “{finalDay.reflectionCuePtBr}”
                  </p>
                  <p className="text-[11px] font-mono text-[#64748B] dark:text-slate-400">
                    Fonte: {finalDay.evidenceAnchor}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleDay(selectedPillar, finalDay.day)}
                    aria-pressed={isFinalDayChecked}
                    className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] ${
                      isFinalDayChecked
                        ? visual.checkBgClass
                        : "bg-[#08151E] dark:bg-white text-white dark:text-[#08151E] hover:opacity-90"
                    }`}
                  >
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{isFinalDayChecked ? "Dia 07 concluído" : "Concluir Dia 07"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onAskAlegria(
                        `AlegrIA, estou no ${activeProtocol.protocolTitlePtBr} e concluí ${completedCount} de 7 dias. Me ajude a revisar minha semana e escolher meu próximo passo prático.`,
                      )
                    }
                    className="min-h-[42px] px-4 rounded-xl border border-[#D8D1C2] dark:border-[#2C3750] hover:bg-white dark:hover:bg-white/5 text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
                    <span>Revisar semana com AlegrIA</span>
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Serene Scientific Guardrail Note */}
          <div className="pt-3 border-t border-[#ECE6DA] dark:border-[#252E42] flex items-start gap-2.5 text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
            <ShieldCheck
              className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{activeProtocol.paaGuardrailNotePtBr}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
