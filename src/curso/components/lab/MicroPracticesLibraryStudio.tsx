import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  X,
} from "lucide-react";
import type { PermaPillar, YouthMicroPractice } from "@/lib/knowledge";
import { PERMA_PILLAR_KEYS, PERMA_PILLAR_VISUALS } from "./permaPillarVisuals";

type DurationBucket = "all" | "short" | "medium" | "long";

interface MicroPracticesLibraryStudioProps {
  practices: readonly YouthMicroPractice[];
  donePractices: Record<string, boolean>;
  onTogglePractice: (id: string) => void;
  onAskAlegria: (prompt: string) => void;
}

const DURATION_OPTIONS: readonly { id: DurationBucket; label: string }[] = [
  { id: "all", label: "Qualquer tempo" },
  { id: "short", label: "1–2 min" },
  { id: "medium", label: "3–5 min" },
  { id: "long", label: "6–10 min" },
];

function matchesDurationBucket(minutes: number, bucket: DurationBucket): boolean {
  if (bucket === "all") return true;
  if (bucket === "short") return minutes <= 2;
  if (bucket === "medium") return minutes >= 3 && minutes <= 5;
  return minutes >= 6;
}

function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Interleaves practices round-robin across P, E, R, M, A, V so that the default
 * 6-card editorial view shows 1 balanced practice from every dimension.
 */
function interleaveByPillar(list: readonly YouthMicroPractice[]): YouthMicroPractice[] {
  const buckets = new Map<PermaPillar, YouthMicroPractice[]>();
  for (const pillar of PERMA_PILLAR_KEYS) {
    buckets.set(pillar, []);
  }
  for (const item of list) {
    buckets.get(item.pillar)?.push(item);
  }
  const result: YouthMicroPractice[] = [];
  let maxLen = 0;
  buckets.forEach((arr) => {
    if (arr.length > maxLen) maxLen = arr.length;
  });
  for (let i = 0; i < maxLen; i += 1) {
    for (const pillar of PERMA_PILLAR_KEYS) {
      const item = buckets.get(pillar)?.[i];
      if (item) result.push(item);
    }
  }
  return result;
}

export default function MicroPracticesLibraryStudio({
  practices,
  donePractices,
  onTogglePractice,
  onAskAlegria,
}: MicroPracticesLibraryStudioProps) {
  const [pillarFilter, setPillarFilter] = useState<"ALL" | PermaPillar>("ALL");
  const [durationFilter, setDurationFilter] = useState<DurationBucket>("all");
  const [visibleLimit, setVisibleLimit] = useState<number>(6);
  const [expandedScience, setExpandedScience] = useState<Record<string, boolean>>({});
  const [spotlightId, setSpotlightId] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  // Single active built-in practice countdown timer
  const [timerState, setTimerState] = useState<{
    practiceId: string;
    totalSeconds: number;
    remainingSeconds: number;
    running: boolean;
  } | null>(null);

  useEffect(() => {
    if (!timerState?.running) return;
    const id = window.setInterval(() => {
      setTimerState((prev) => {
        if (!prev || !prev.running) return prev;
        if (prev.remainingSeconds <= 1) {
          return { ...prev, remainingSeconds: 0, running: false };
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerState?.running, timerState?.practiceId]);

  const startOrToggleTimer = (practice: YouthMicroPractice) => {
    const total = Math.max(60, Math.round(practice.durationMinutes * 60));
    setTimerState((prev) => {
      if (prev && prev.practiceId === practice.id) {
        if (prev.remainingSeconds === 0) {
          return { practiceId: practice.id, totalSeconds: total, remainingSeconds: total, running: true };
        }
        return { ...prev, running: !prev.running };
      }
      return {
        practiceId: practice.id,
        totalSeconds: total,
        remainingSeconds: total,
        running: true,
      };
    });
  };

  const resetTimer = (practice: YouthMicroPractice) => {
    const total = Math.max(60, Math.round(practice.durationMinutes * 60));
    setTimerState({
      practiceId: practice.id,
      totalSeconds: total,
      remainingSeconds: total,
      running: false,
    });
  };

  const totalDone = useMemo(
    () => practices.filter((p) => donePractices[p.id]).length,
    [practices, donePractices],
  );

  const pillarStats = useMemo(() => {
    const map = {} as Record<PermaPillar, { total: number; done: number }>;
    for (const pillar of PERMA_PILLAR_KEYS) {
      const items = practices.filter((p) => p.pillar === pillar);
      map[pillar] = {
        total: items.length,
        done: items.filter((p) => donePractices[p.id]).length,
      };
    }
    return map;
  }, [practices, donePractices]);

  const filteredPractices = useMemo(() => {
    const base = practices.filter((p) => {
      if (pillarFilter !== "ALL" && p.pillar !== pillarFilter) return false;
      if (!matchesDurationBucket(p.durationMinutes, durationFilter)) return false;
      return true;
    });
    return pillarFilter === "ALL" ? interleaveByPillar(base) : base;
  }, [practices, pillarFilter, durationFilter]);

  const effectiveLimit =
    pillarFilter === "ALL" && durationFilter === "all"
      ? visibleLimit
      : filteredPractices.length;

  const displayedPractices = useMemo(
    () => filteredPractices.slice(0, effectiveLimit),
    [filteredPractices, effectiveLimit],
  );

  const spotlightPractice = useMemo(
    () => (spotlightId ? practices.find((p) => p.id === spotlightId) ?? null : null),
    [spotlightId, practices],
  );

  const handleDrawPractice = () => {
    const pool = filteredPractices.length > 0 ? filteredPractices : practices;
    const undonePool = pool.filter((p) => !donePractices[p.id] && p.id !== spotlightId);
    const candidates =
      undonePool.length > 0
        ? undonePool
        : pool.filter((p) => p.id !== spotlightId);
    const finalPool = candidates.length > 0 ? candidates : pool;
    const chosen = finalPool[Math.floor(Math.random() * finalPool.length)];
    if (chosen) {
      setSpotlightId(chosen.id);
    }
  };

  const activeVisual = pillarFilter === "ALL" ? null : PERMA_PILLAR_VISUALS[pillarFilter];

  const renderPracticeCard = (practice: YouthMicroPractice, isSpotlight = false) => {
    const isDone = Boolean(donePractices[practice.id]);
    const visual = PERMA_PILLAR_VISUALS[practice.pillar];
    const isSciOpen = Boolean(expandedScience[practice.id]);
    const isTimerActive = timerState?.practiceId === practice.id;
    const isTimerRunning = Boolean(isTimerActive && timerState?.running);
    const isTimerFinished = Boolean(isTimerActive && timerState?.remainingSeconds === 0);
    const timerProgress =
      isTimerActive && timerState && timerState.totalSeconds > 0
        ? ((timerState.totalSeconds - timerState.remainingSeconds) / timerState.totalSeconds) * 100
        : 0;

    return (
      <article
        key={isSpotlight ? `spotlight-${practice.id}` : practice.id}
        className={`rounded-2xl border overflow-hidden transition-colors duration-150 flex flex-col justify-between ${
          isSpotlight
            ? `${visual.checkedBorderClass} bg-[#FAF7F2] dark:bg-[#1B2232]`
            : isDone
              ? `${visual.checkedBorderClass} ${visual.checkedSurfaceClass}`
              : "border-[#E6E0D3] dark:border-[#232B3E] bg-white dark:bg-[#161C29] hover:border-[#CBD5E1] dark:hover:border-slate-600"
        }`}
      >
        {/* Top Slim Progress Bar (Illuminates on Done or Live Timer) */}
        <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
          <div
            className={`h-full transition-all duration-300 ${
              isTimerActive || isDone ? visual.accentBarClass : "bg-transparent"
            }`}
            style={{
              width: isTimerActive ? `${Math.max(4, timerProgress)}%` : isDone ? "100%" : "0%",
            }}
          />
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            {/* Zero-Pill Clean Metadata Row */}
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={`font-semibold shrink-0 ${visual.accentTextClass}`}>
                  Pilar {practice.pillar}
                </span>
                <span aria-hidden="true" className="text-[#94A3B8]">
                  ·
                </span>
                <span className="text-[#64748B] dark:text-slate-400 truncate">
                  {practice.pillarMetaphor}
                </span>
              </div>

              <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-400 shrink-0">
                <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                {practice.durationLabel}
              </span>
            </div>

            <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
              {practice.title}
            </h3>

            <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
              {practice.instructionPtBr}
            </p>

            {/* Built-in Live Timer Strip (when active on this card) */}
            {isTimerActive && timerState && (
              <div className="pt-1">
                <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#0F1522] border border-[#E6E0D3] dark:border-[#252E42] px-3 py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                    <span className={`font-semibold ${visual.accentTextClass}`}>
                      {formatTimerSeconds(timerState.remainingSeconds)}
                    </span>
                    <span className="text-[#64748B] dark:text-slate-400 font-sans text-[11px]">
                      {isTimerFinished
                        ? "Prática concluída"
                        : isTimerRunning
                          ? "Em andamento"
                          : "Pausado"}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startOrToggleTimer(practice)}
                      aria-label={isTimerRunning ? "Pausar cronômetro" : "Retomar cronômetro"}
                      className="h-7 w-7 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-[#162033] dark:text-white inline-flex items-center justify-center cursor-pointer"
                    >
                      {isTimerRunning ? (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => resetTimer(practice)}
                      aria-label="Reiniciar cronômetro"
                      className="h-7 w-7 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white inline-flex items-center justify-center cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* On-Demand Scientific Evidence Disclosure */}
            <div className="pt-1">
              <button
                type="button"
                aria-expanded={isSciOpen}
                onClick={() =>
                  setExpandedScience((prev) => ({
                    ...prev,
                    [practice.id]: !prev[practice.id],
                  }))
                }
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-slate-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded"
              >
                <span>{isSciOpen ? "Ocultar base científica" : "Base científica"}</span>
                {isSciOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              {isSciOpen && (
                <div className="mt-2 space-y-1.5 text-[11px] leading-relaxed">
                  <p className="font-mono text-[#64748B] dark:text-slate-400">
                    Evidência: {practice.evidenceAnchor}
                  </p>
                  {practice.paaNote && (
                    <p className="text-[#9A5B00] dark:text-amber-300">
                      Cuidado científico: {practice.paaNote}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Clean Action Footer */}
          <div className="pt-3 border-t border-[#ECE6DA] dark:border-[#252E42] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onTogglePractice(practice.id)}
                aria-pressed={isDone}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                  isDone
                    ? visual.checkBgClass
                    : "border border-[#D8D1C2] dark:border-[#2C3750] text-[#162033] dark:text-white hover:bg-[#FAF7F2] dark:hover:bg-white/5"
                }`}
              >
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{isDone ? "Praticada" : "Marcar feita"}</span>
              </button>

              <button
                type="button"
                onClick={() => startOrToggleTimer(practice)}
                aria-label={`${isTimerRunning ? "Pausar" : "Iniciar"} cronômetro de ${practice.durationLabel} para ${practice.title}`}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                  isTimerRunning
                    ? "bg-[#08151E] dark:bg-white text-white dark:text-[#08151E]"
                    : "text-[#4A5568] dark:text-slate-300 hover:bg-[#FAF7F2] dark:hover:bg-white/5"
                }`}
              >
                {isTimerRunning ? (
                  <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{isTimerRunning ? "Pausar" : "Timer"}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onAskAlegria(
                  `AlegrIA, quero praticar "${practice.title}" (Pilar ${practice.pillar} · ${practice.durationLabel}). Me ajude a adaptar para minha rotina.`,
                )
              }
              className="min-h-[38px] px-2.5 rounded-lg text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#0F766E]/8 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>AlegrIA</span>
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      aria-labelledby="lab-micropractices-title"
      className="mt-14 pt-12 border-t border-[#E6E0D3] dark:border-[#232B3E] space-y-5"
    >
      {/* Dynamic Panoramic Editorial Hero Strip */}
      <div className="relative rounded-2xl overflow-hidden border border-[#E6E0D3] dark:border-[#232B3E] min-h-[172px] sm:min-h-[188px] bg-[#0B1520]">
        {/* Background: 6-Slice Harmonic Mosaic in "ALL" mode OR Single Pillar Photography */}
        <AnimatePresence mode="wait">
          {activeVisual ? (
            <motion.div
              key={activeVisual.pillar}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              {!imgErrors[activeVisual.pillar] && (
                <img
                  src={activeVisual.image}
                  alt={activeVisual.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, [activeVisual.pillar]: true }))
                  }
                  className={`w-full h-full object-cover ${activeVisual.objectPosition}`}
                />
              )}
            </motion.div>
          ) : (
            <motion.div
              key="mosaic-all"
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 grid grid-cols-3 sm:grid-cols-6"
              aria-hidden="true"
            >
              {PERMA_PILLAR_KEYS.map((pillar) => {
                const v = PERMA_PILLAR_VISUALS[pillar];
                return (
                  <div
                    key={pillar}
                    className={`relative h-full overflow-hidden bg-gradient-to-br ${v.fallbackGradient}`}
                  >
                    {!imgErrors[pillar] && (
                      <img
                        src={v.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [pillar]: true }))
                        }
                        className="w-full h-full object-cover opacity-85"
                      />
                    )}
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07111A]/94 via-[#07111A]/82 to-[#07111A]/62"
        />

        <div className="relative z-10 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#FDE047]">
              Jornada 40 Dias PERMA+V · Micro-Práticas Cotidianas
            </p>
            <h2
              id="lab-micropractices-title"
              className="font-editorial text-2xl sm:text-[28px] font-semibold text-white leading-tight [text-wrap:balance]"
            >
              Biblioteca de 36 micro-práticas (1 a 10 minutos)
            </h2>
            <p className="font-ui text-sm text-white/85 leading-relaxed max-w-xl">
              Ações rápidas adaptadas para jovens, estudantes, docentes, famílias e equipes —
              escolha pelo tempo disponível, pratique com o timer e aprofunde com a AlegrIA.
            </p>
          </div>

          {/* Right Compact Mastery Panel (6 Dimension Mini-Bars) */}
          <div className="rounded-xl bg-[#07111A]/65 backdrop-blur-md border border-white/15 px-4 py-3.5 min-w-[232px] space-y-2.5 shrink-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs font-medium text-white/85">Praticadas</span>
              <strong className="font-mono text-sm font-semibold text-[#2DD4BF] tabular-nums">
                {totalDone}/{practices.length}
              </strong>
            </div>

            <div className="grid grid-cols-6 gap-1.5">
              {PERMA_PILLAR_KEYS.map((pillar) => {
                const stat = pillarStats[pillar];
                const pct = stat.total > 0 ? Math.round((stat.done / stat.total) * 100) : 0;
                const v = PERMA_PILLAR_VISUALS[pillar];
                return (
                  <button
                    key={pillar}
                    type="button"
                    onClick={() =>
                      setPillarFilter((curr) => (curr === pillar ? "ALL" : pillar))
                    }
                    title={`${v.shortName}: ${stat.done}/${stat.total}`}
                    className="group text-left space-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
                  >
                    <div className="h-1.5 w-full rounded-full bg-white/18 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${v.accentBarClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono tabular-nums text-white/75 group-hover:text-white">
                      <span>{pillar}</span>
                      <span>{stat.done}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Smart Discovery Toolbar: Pillar Filter + Duration Filter + Random Draw */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        {/* Dimension Filter */}
        <div
          role="group"
          aria-label="Filtrar micro-práticas por dimensão PERMA+V"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#232B3E]"
        >
          {(["ALL", ...PERMA_PILLAR_KEYS] as const).map((p) => {
            const active = pillarFilter === p;
            const doneCount = p === "ALL" ? totalDone : pillarStats[p].done;
            return (
              <button
                key={p}
                type="button"
                aria-pressed={active}
                onClick={() => setPillarFilter(p)}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                  active
                    ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                    : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#FAF7F2] dark:hover:bg-white/5"
                }`}
              >
                <span>{p === "ALL" ? `Todas (${practices.length})` : `Pilar ${p}`}</span>
                {p !== "ALL" && doneCount > 0 && (
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active
                        ? "text-white/80 dark:text-[#08151E]/80"
                        : "text-[#0F766E] dark:text-[#2DD4BF]"
                    }`}
                  >
                    {doneCount}/{pillarStats[p].total}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Duration Filter + Draw Practice CTA */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Filtrar micro-práticas por tempo disponível"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#232B3E]"
          >
            {DURATION_OPTIONS.map((opt) => {
              const active = durationFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDurationFilter(opt.id)}
                  className={`min-h-[36px] px-2.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    active
                      ? "bg-[#FAF7F2] dark:bg-white/12 text-[#162033] dark:text-white font-semibold"
                      : "text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleDrawPractice}
            className="min-h-[40px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Shuffle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Sortear prática para agora</span>
          </button>
        </div>
      </div>

      {/* Spotlight Card when User Clicks "Sortear prática para agora" */}
      <AnimatePresence initial={false}>
        {spotlightPractice && (
          <motion.div
            key={spotlightPractice.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-[#4A5568] dark:text-slate-300">
              <span className="font-medium">Sugestão sorteada para praticar agora</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleDrawPractice}
                  className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Sortear outra
                </button>
                <button
                  type="button"
                  onClick={() => setSpotlightId(null)}
                  aria-label="Fechar sugestão sorteada"
                  className="text-[#64748B] hover:text-[#162033] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Fechar</span>
                </button>
              </div>
            </div>
            {renderPracticeCard(spotlightPractice, true)}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Practice Cards Grid (Compact 3x2 by Default in ALL Mode) */}
      {displayedPractices.length === 0 ? (
        <div className="rounded-2xl border border-[#E6E0D3] dark:border-[#232B3E] bg-white dark:bg-[#161C29] p-8 text-center space-y-3">
          <p className="text-sm font-medium text-[#162033] dark:text-white">
            Nenhuma micro-prática encontrada com essa combinação de filtros.
          </p>
          <button
            type="button"
            onClick={() => {
              setPillarFilter("ALL");
              setDurationFilter("all");
            }}
            className="min-h-[38px] px-4 rounded-xl border border-[#D8D1C2] dark:border-[#2C3750] text-xs font-semibold text-[#162033] dark:text-white hover:bg-[#FAF7F2] dark:hover:bg-white/5 cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedPractices.map((practice) => renderPracticeCard(practice))}
        </div>
      )}

      {/* Curated Pagination Controls (Prevents 36-Card Vertical Wall in ALL Mode) */}
      {pillarFilter === "ALL" && durationFilter === "all" && filteredPractices.length > 6 && (
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-mono tabular-nums text-[#64748B] dark:text-slate-400">
            Exibindo {displayedPractices.length} de {filteredPractices.length} micro-práticas
          </p>

          <div className="flex items-center gap-2">
            {displayedPractices.length < filteredPractices.length ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setVisibleLimit((prev) => Math.min(filteredPractices.length, prev + 6))
                  }
                  className="min-h-[40px] px-4 rounded-xl bg-white dark:bg-[#161C29] border border-[#D8D1C2] dark:border-[#2C3750] hover:bg-[#FAF7F2] dark:hover:bg-white/5 text-xs font-semibold text-[#162033] dark:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Mostrar +6 práticas
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleLimit(filteredPractices.length)}
                  className="min-h-[40px] px-4 rounded-xl text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#0F766E]/8 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Ver todas ({filteredPractices.length})
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleLimit(6)}
                className="min-h-[40px] px-4 rounded-xl bg-white dark:bg-[#161C29] border border-[#D8D1C2] dark:border-[#2C3750] hover:bg-[#FAF7F2] dark:hover:bg-white/5 text-xs font-semibold text-[#162033] dark:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Recolher para seleção inicial (6)
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
