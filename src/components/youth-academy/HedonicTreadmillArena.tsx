import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Flame,
  Gauge,
  Layers,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  TimerReset,
  Users,
  XCircle,
  Zap,
} from "lucide-react";
import {
  HEDONIC_BENCHMARK_STUDIES,
  HEDONIC_FLASHCARDS,
  HEDONIC_QUIZ_QUESTIONS,
  HEDONIC_YOUTH_DUELS,
  evaluateHedonicQuiz,
  simulateHedonicArena,
  type HedonicPowerUps,
  type HedonicYouthDuel,
} from "@/lib/youth-academy/hedonicArenaEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";

import duelPhoneTripImg from "@/assets/images/cinema_hedonic_phone_trip_1795877928808.jpg";
import duelHypeSquadImg from "@/assets/images/cinema_hedonic_hype_squad_1795877930422.jpg";
import duelLikesStageImg from "@/assets/images/cinema_hedonic_likes_stage_1795877931071.jpg";
import duelChocolateResetImg from "@/assets/images/hedonic_reset_chocolate_1795876585250.jpg";

type ArenaTab = "arena" | "flashcards" | "quiz" | "studies";

const DUEL_IMAGES: Record<HedonicYouthDuel["id"], { src: string; alt: string }> = {
  phone_vs_trip: {
    src: duelPhoneTripImg,
    alt: "Fotografia cinematográfica contrastando um smartphone silencioso em primeiro plano com três jovens rindo na costa ao entardecer",
  },
  hype_vs_squad: {
    src: duelHypeSquadImg,
    alt: "Fotografia cinematográfica de três jovens tocando violão e dividindo pizza na sala enquanto um par de tênis novos fica esquecido no canto",
  },
  likes_vs_stage: {
    src: duelLikesStageImg,
    alt: "Fotografia cinematográfica de um estudante com violão sob holofote no palco da escola recebendo aplausos reais da turma",
  },
  chocolate_reset: {
    src: duelChocolateResetImg,
    alt: "Fotografia de estúdio de chocolate amargo ao lado de uma ampulheta de latão ilustrando a pausa de contraste de 48h",
  },
};

function buildSvgPath(values: number[], xStart = 38, xStep = 54, yBase = 192, yScale = 1.62): string {
  return values
    .map((v, idx) => `${idx === 0 ? "M" : "L"} ${xStart + idx * xStep} ${(yBase - v * yScale).toFixed(1)}`)
    .join(" ");
}

export default function HedonicTreadmillArena() {
  const prefersReduced = useReducedMotion();
  const { completeQuest } = useYouthAcademy();

  const [activeTab, setActiveTab] = useState<ArenaTab>("arena");
  const [duelId, setDuelId] = useState<HedonicYouthDuel["id"]>("phone_vs_trip");
  const [powerUps, setPowerUps] = useState<HedonicPowerUps>({
    anticipation: true,
    savoringLevel: 75,
    sharedSocial: true,
    contrastReset48h: true,
  });

  // Ghost Trail remembers the previous experiential curve whenever power-ups change
  const [ghostCurve, setGhostCurve] = useState<number[] | null>(null);
  const prevExpRef = useRef<number[] | null>(null);

  const [activeStep, setActiveStep] = useState(7);
  const [playing, setPlaying] = useState(false);

  // Flashcards state
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});
  const [flashcardsAwarded, setFlashcardsAwarded] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizAwarded, setQuizAwarded] = useState(false);

  const arena = useMemo(() => simulateHedonicArena(duelId, powerUps), [duelId, powerUps]);

  const updatePowerUps = (updater: (prev: HedonicPowerUps) => HedonicPowerUps) => {
    setGhostCurve(arena.points.map((p) => p.experiential));
    setPowerUps(updater);
  };

  useEffect(() => {
    prevExpRef.current = arena.points.map((p) => p.experiential);
  }, [arena.points]);

  useEffect(() => {
    if (!playing) return;
    if (prefersReduced) {
      setActiveStep(arena.points.length - 1);
      setPlaying(false);
      return;
    }
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= arena.points.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [playing, prefersReduced, arena.points.length]);

  const currentPoint = arena.points[activeStep] ?? arena.points[arena.points.length - 1];
  const duelVisual = DUEL_IMAGES[duelId];

  const materialPath = useMemo(
    () => buildSvgPath(arena.points.slice(0, activeStep + 1).map((p) => p.material)),
    [arena.points, activeStep],
  );
  const expPath = useMemo(
    () => buildSvgPath(arena.points.slice(0, activeStep + 1).map((p) => p.experiential)),
    [arena.points, activeStep],
  );
  const ghostPath = useMemo(
    () => (ghostCurve ? buildSvgPath(ghostCurve) : null),
    [ghostCurve],
  );

  // Mastery counts
  const masteredCount = Object.values(masteredIds).filter(Boolean).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const quizComplete = quizAnsweredCount === HEDONIC_QUIZ_QUESTIONS.length;
  const quizResult = useMemo(() => evaluateHedonicQuiz(quizAnswers), [quizAnswers]);

  useEffect(() => {
    if (masteredCount === HEDONIC_FLASHCARDS.length && !flashcardsAwarded) {
      setFlashcardsAwarded(true);
      completeQuest("hedonic-arena-flashcards-6", "expectativas", 25);
      triggerAcademyCelebration({
        variant: "constellation_ripple",
        milestone: "flashcards_mastery",
        title: "6/6 Flashcards Hedônicos Dominados!",
        subtitle: "Você venceu a Esteira Hedônica com Savoring e Reset de 48h.",
        xpLabel: "+25 XP",
        contextLabel: "Arena Hedônica · Pilar P",
      });
    }
  }, [masteredCount, flashcardsAwarded, completeQuest]);

  useEffect(() => {
    if (quizComplete && !quizAwarded) {
      setQuizAwarded(true);
      completeQuest("hedonic-arena-quiz-5", "expectativas", 30);
      triggerAcademyCelebration({
        variant: "spotlight_ovation",
        milestone: "quiz_mastery",
        title: "Quiz da Arena Hedônica Concluído!",
        subtitle: "Você aplicou os 6 estudos científicos com precisão.",
        xpLabel: "+30 XP",
        contextLabel: "Arena Hedônica · Pilar P",
      });
    }
  }, [quizComplete, quizAwarded, completeQuest]);

  const handleToggleMastery = (id: string, mastered: boolean) => {
    setMasteredIds((prev) => ({ ...prev, [id]: mastered }));
    if (!mastered) {
      setFlippedIds((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleAnswerQuiz = (qId: string, optIdx: number) => {
    if (quizAnswers[qId] !== undefined) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    const question = HEDONIC_QUIZ_QUESTIONS.find((q) => q.id === qId);
    if (question && optIdx === question.correctIndex) {
      triggerAcademyCelebration({
        milestone: "correct_answer",
        title: "Acertou na mosca!",
        subtitle: "Savoring e experiências vencem a Esteira Hedônica.",
        contextLabel: "Quiz Relâmpago · Pilar P",
      });
    }
  };

  const resetQuiz = () => {
    setQuizAnswers({});
  };

  const tabs: Array<{ id: ArenaTab; label: string; meta: string }> = [
    { id: "arena", label: "Arena Temporal", meta: "4 Duelos" },
    { id: "flashcards", label: "Neuro-Flashcards", meta: `${masteredCount}/6` },
    { id: "quiz", label: "Quiz Relâmpago", meta: `${quizAnsweredCount}/5` },
    { id: "studies", label: "Estudos & DOIs", meta: "6 Artigos" },
  ];

  return (
    <div className="space-y-6">
      {/* Top Mode Switcher (4 clean accessible tabs, mobile-first horizontal scroll if tight) */}
      <div
        role="tablist"
        aria-label="Modos do Simulador Hedônico"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-muted/50 dark:bg-slate-900/70 border border-border"
      >
        {tabs.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[46px] px-3 py-2 rounded-xl text-left transition-colors flex items-center justify-between gap-2 ${
                selected
                  ? "bg-card text-foreground border border-border shadow-sm"
                  : "text-muted-foreground hover:text-foreground border border-transparent"
              }`}
            >
              <span className="text-xs sm:text-sm font-semibold truncate">{tab.label}</span>
              <span
                className={`font-mono text-[11px] tabular-nums shrink-0 ${
                  selected ? "text-[#0F766E] dark:text-[#5EEAD4] font-semibold" : "text-muted-foreground"
                }`}
              >
                {tab.meta}
              </span>
            </button>
          );
        })}
      </div>

      {/* ─── TAB 1: ARENA TEMPORAL ─── */}
      {activeTab === "arena" && (
        <div className="space-y-6">
          {/* Step 1: 4 Real Youth Duels */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">
                1. Escolha um Duelo da Vida Real (Ter vs. Viver)
              </p>
              <span className="font-mono text-[11px] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                {arena.duel.categoryTag}
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {HEDONIC_YOUTH_DUELS.map((d) => {
                const isSelected = d.id === duelId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setDuelId(d.id);
                      setGhostCurve(null);
                    }}
                    className={`min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                      isSelected
                        ? "bg-[#0F766E] text-white border-[#0F766E]"
                        : "bg-card text-foreground border-border hover:bg-muted/60"
                    }`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-80">
                      {d.categoryTag.split("·")[0].trim()}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold leading-snug mt-0.5">
                      {d.shortLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Cinematographic 3D Stage + Live Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Hollywood 3D Diorama + Holographic Curve */}
            <div className="lg:col-span-7 space-y-5">
              {/* 16:9 Hollywood Cinema Hero Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-slate-900 via-slate-950 to-teal-950 aspect-[16/9]">
                <img
                  src={duelVisual.src}
                  alt={duelVisual.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FBBF24] font-semibold">
                      {arena.duel.materialTitle} vs. {arena.duel.experientialTitle}
                    </span>
                    <span className="font-mono text-[11px] text-white/85 tabular-nums">
                      Marco atual: {currentPoint.label}
                    </span>
                  </div>
                  <p className="font-editorial text-base sm:text-lg font-semibold leading-snug">
                    {arena.duel.humorTagline}
                  </p>
                </div>
              </div>

              {/* Holographic Curve with Ghost Trail & Timeline Scrubber */}
              <div className="rounded-2xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.13em] font-semibold text-foreground">
                    Curva Temporal · T-2 sem (Espera) → Sem 16
                  </span>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
                    <span className="text-muted-foreground">
                      Ter: <strong className="text-foreground">{currentPoint.material}</strong>
                    </span>
                    <span className="text-[#0F766E] dark:text-[#5EEAD4]">
                      Viver: <strong>{currentPoint.experiential}</strong>
                    </span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 460 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Curva comparativa entre compra material e experiência com Savoring da antecipação até a semana 16"
                >
                  {/* Reference horizontal lines */}
                  {[40, 60, 80, 100].map((v) => (
                    <g key={v}>
                      <line
                        x1="32"
                        y1={192 - v * 1.62}
                        x2="432"
                        y2={192 - v * 1.62}
                        stroke="currentColor"
                        strokeOpacity="0.1"
                      />
                      <text x="6" y={196 - v * 1.62} fontSize="10" fill="currentColor" opacity="0.55">
                        {v}
                      </text>
                    </g>
                  ))}

                  {/* Vertical phase divider at Day 1 (index 2) */}
                  <line
                    x1={38 + 2 * 54}
                    y1="24"
                    x2={38 + 2 * 54}
                    y2="194"
                    stroke="#D96B16"
                    strokeOpacity="0.35"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={38 + 2 * 54}
                    y="18"
                    textAnchor="middle"
                    fontSize="9"
                    fill="#D96B16"
                    fontWeight="600"
                  >
                    DIA 1 (PICO)
                  </text>

                  {/* Week 8 contrast reset marker */}
                  {powerUps.contrastReset48h && (
                    <>
                      <line
                        x1={38 + 5 * 54}
                        y1="24"
                        x2={38 + 5 * 54}
                        y2="194"
                        stroke="#0F766E"
                        strokeOpacity="0.35"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={38 + 5 * 54}
                        y="18"
                        textAnchor="middle"
                        fontSize="9"
                        fill="#0F766E"
                        fontWeight="600"
                      >
                        RESET 48h
                      </text>
                    </>
                  )}

                  {/* Ghost Trail of previous Experiential curve */}
                  {ghostPath && (
                    <path
                      d={ghostPath}
                      fill="none"
                      stroke="#5EEAD4"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* Material Curve */}
                  <path
                    d={materialPath}
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />

                  {/* Experiential + Power-Ups Curve */}
                  <path
                    d={expPath}
                    fill="none"
                    stroke="#0F766E"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Points & X-axis labels */}
                  {arena.points.map((pt, idx) => {
                    const x = 38 + idx * 54;
                    const isCurrent = idx === activeStep;
                    const visible = idx <= activeStep;
                    return (
                      <g key={pt.label}>
                        {visible && (
                          <>
                            <circle
                              cx={x}
                              cy={192 - pt.material * 1.62}
                              r={isCurrent ? 4.5 : 3}
                              fill="#94A3B8"
                            />
                            <circle
                              cx={x}
                              cy={192 - pt.experiential * 1.62}
                              r={isCurrent ? 6 : 3.5}
                              fill={isCurrent ? "#D96B16" : "#0F766E"}
                            />
                          </>
                        )}
                        <text
                          x={x}
                          y="212"
                          textAnchor="middle"
                          fontSize="10"
                          fill="currentColor"
                          opacity={isCurrent ? 1 : 0.65}
                          fontWeight={isCurrent ? "700" : "400"}
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Legend */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-slate-400 inline-block" /> Ter (Material)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-1 bg-[#0F766E] inline-block rounded" /> Viver + Power-Ups
                    </span>
                    {ghostPath && (
                      <span className="inline-flex items-center gap-1.5 text-[#0F766E] dark:text-[#5EEAD4]">
                        <span className="w-3 h-0.5 border-t border-dashed border-[#5EEAD4] inline-block" /> Trilha Anterior
                      </span>
                    )}
                  </div>
                </div>

                {/* Play/Pause + Scrubber Slider */}
                <div className="pt-3 border-t border-border/70 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeStep >= arena.points.length - 1) setActiveStep(0);
                      setPlaying((p) => !p);
                    }}
                    className="min-h-[44px] px-4 rounded-xl bg-foreground text-background text-xs font-semibold inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{playing ? "Pausar Linha do Tempo" : "Simular T-2s → Sem 16"}</span>
                  </button>

                  <div className="flex-1 flex items-center gap-3">
                    <label htmlFor="hedonic-timeline-scrubber" className="sr-only">
                      Selecionar semana da linha do tempo hedônica
                    </label>
                    <input
                      id="hedonic-timeline-scrubber"
                      type="range"
                      min={0}
                      max={arena.points.length - 1}
                      value={activeStep}
                      onChange={(e) => {
                        setPlaying(false);
                        setActiveStep(Number(e.target.value));
                      }}
                      className="w-full accent-[#D96B16] h-2 rounded-lg cursor-pointer"
                    />
                    <span className="font-mono text-xs font-bold tabular-nums text-foreground w-14 text-right shrink-0">
                      {currentPoint.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Moment X-Ray Card */}
              <div className="rounded-2xl bg-card border border-border p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                    Raio-X do Momento · {currentPoint.label}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    Diferença agora: {currentPoint.experiential - currentPoint.material >= 0 ? "+" : ""}
                    {currentPoint.experiential - currentPoint.material} pts
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div className="rounded-xl bg-muted/40 dark:bg-slate-900/60 p-3.5 space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                      Lado Material · {arena.duel.materialTitle}
                    </p>
                    <p className="text-foreground/90">{currentPoint.materialBeat}</p>
                  </div>
                  <div className="rounded-xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 p-3.5 space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                      Lado Experiencial · {arena.duel.experientialTitle}
                    </p>
                    <p className="text-foreground/95">{currentPoint.experientialBeat}</p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                  <strong className="text-foreground">Neurociência da fase:</strong> {currentPoint.neuroExplanation}
                </p>
              </div>
            </div>

            {/* Right Column: Telemetry HUD + 4 Scientific Power-Ups */}
            <div className="lg:col-span-5 space-y-4">
              {/* Telemetry Row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4 space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    <Gauge className="w-3.5 h-3.5 text-[#D96B16] dark:text-[#FBBF24]" aria-hidden="true" />
                    <span>Esteira</span>
                  </div>
                  <p className="font-mono text-2xl font-bold tabular-nums text-foreground">
                    {arena.treadmillSpeedKmh} <span className="text-xs font-normal text-muted-foreground">km/h</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {arena.treadmillSpeedKmh <= 10
                      ? "Freio anti-esteira ativo!"
                      : arena.treadmillSpeedKmh <= 18
                        ? "Ritmo moderado"
                        : "Adaptação acelerada"}
                  </p>
                </div>

                <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4 space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    <Shield className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                    <span>Escudo Savoring</span>
                  </div>
                  <p className="font-mono text-2xl font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                    {arena.savoringShieldScore}
                    <span className="text-xs font-normal text-muted-foreground">/100</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground tabular-nums">
                    Sem 16: +{arena.week16Advantage} pts vs. Ter
                  </p>
                </div>
              </div>

              {/* 4 Scientific Power-Ups */}
              <div className="rounded-2xl bg-card border border-border p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground font-semibold inline-flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#D96B16] dark:text-[#FBBF24]" aria-hidden="true" />
                    <span>2. Ative seus 4 Power-Ups Científicos</span>
                  </p>
                </div>

                {/* Power-Up 1: Savoring 3x Slider */}
                <div className="space-y-2 pb-2 border-b border-border/70">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <label htmlFor="hedonic-savoring-slider" className="text-foreground">
                      Câmera Mental · Savoring 3×
                    </label>
                    <span className="font-mono tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                      {powerUps.savoringLevel}%
                    </span>
                  </div>
                  <input
                    id="hedonic-savoring-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={powerUps.savoringLevel}
                    onChange={(e) =>
                      updatePowerUps((prev) => ({ ...prev, savoringLevel: Number(e.target.value) }))
                    }
                    className="w-full accent-[#0F766E] h-2 rounded-lg cursor-pointer"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    Bryant &amp; Veroff (2007): absorver sons, cores e memórias reduz a queda emocional.
                  </p>
                </div>

                {/* Power-Up 2: Anticipation */}
                <button
                  type="button"
                  onClick={() =>
                    updatePowerUps((prev) => ({ ...prev, anticipation: !prev.anticipation }))
                  }
                  className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                    powerUps.anticipation
                      ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground"
                      : "bg-muted/30 border-border text-muted-foreground"
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-foreground inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#D96B16] dark:text-[#FBBF24]" aria-hidden="true" />
                      <span>Antecipação Consciente (T-2s)</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Kumar et al. (2014): curtir a espera (+{arena.anticipationDelta} pts antes do Dia 1)
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase font-bold shrink-0">
                    {powerUps.anticipation ? "ON" : "OFF"}
                  </span>
                </button>

                {/* Power-Up 3: Shared Social */}
                <button
                  type="button"
                  onClick={() =>
                    updatePowerUps((prev) => ({ ...prev, sharedSocial: !prev.sharedSocial }))
                  }
                  className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                    powerUps.sharedSocial
                      ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground"
                      : "bg-muted/30 border-border text-muted-foreground"
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-foreground inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                      <span>Experiência Compartilhada</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Van Boven &amp; Gilovich (2003): histórias em grupo blindam contra comparação
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase font-bold shrink-0">
                    {powerUps.sharedSocial ? "ON" : "OFF"}
                  </span>
                </button>

                {/* Power-Up 4: Contrast Reset 48h */}
                <button
                  type="button"
                  onClick={() =>
                    updatePowerUps((prev) => ({ ...prev, contrastReset48h: !prev.contrastReset48h }))
                  }
                  className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                    powerUps.contrastReset48h
                      ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground"
                      : "bg-muted/30 border-border text-muted-foreground"
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-foreground inline-flex items-center gap-1.5">
                      <TimerReset className="w-3.5 h-3.5 text-[#D96B16] dark:text-[#FBBF24]" aria-hidden="true" />
                      <span>Reset de Contraste 48h (Sem 8)</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Quoidbach &amp; Dunn (2013): pausar 48h reacende o prazer do retorno
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase font-bold shrink-0">
                    {powerUps.contrastReset48h ? "ON" : "OFF"}
                  </span>
                </button>
              </div>

              {/* AlegrIA Contextual Debrief CTA */}
              <button
                type="button"
                onClick={() =>
                  openGlobalAlegriaChat({
                    prompt: `Testei o duelo "${arena.duel.shortLabel}" na Arena Hedônica (Escudo Savoring ${arena.savoringShieldScore}/100, vantagem Sem 16: +${arena.week16Advantage} pts). Como aplicar o Reset de Contraste de 48h e Savoring na minha rotina esta semana?`,
                  })
                }
                className="w-full min-h-[46px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Fazer Debriefing deste Duelo com a AlegrIA</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 2: NEURO-FLASHCARDS 3D (6 CARDS) ─── */}
      {activeTab === "flashcards" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4">
            <div className="space-y-0.5">
              <p className="font-editorial text-lg font-semibold text-foreground">
                Neuro-Flashcards Anti-Esteira (Recuperação Ativa)
              </p>
              <p className="text-xs text-muted-foreground">
                Toque no cartão para revelar a ciência e um micro-hack de 30 segundos. Domine os 6 para ganhar +25 XP.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                {masteredCount} / {HEDONIC_FLASHCARDS.length} dominados
              </span>
              <div className="w-24 h-2 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-[#0F766E] transition-all"
                  style={{ width: `${(masteredCount / HEDONIC_FLASHCARDS.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {HEDONIC_FLASHCARDS.map((card, index) => {
              const isFlipped = Boolean(flippedIds[card.id]);
              const isMastered = Boolean(masteredIds[card.id]);

              return (
                <div
                  key={card.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                    isMastered
                      ? "bg-[#0F766E]/8 dark:bg-[#0F766E]/15 border-[#0F766E]"
                      : "bg-card border-border"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.13em]">
                      <span className="text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                        0{index + 1} · {card.tag}
                      </span>
                      {isMastered && (
                        <span className="text-[#0F766E] dark:text-[#5EEAD4] font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> Dominado
                        </span>
                      )}
                    </div>

                    {!isFlipped ? (
                      <div className="space-y-3">
                        <h3 className="font-editorial text-base font-semibold text-foreground leading-snug">
                          {card.frontMythOrQuestion}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Pense na sua resposta antes de virar o cartão (efeito de recuperação ativa).
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                          {card.backScienceAnswer}
                        </p>
                        <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 p-3 space-y-1">
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                            Micro-Hack de 30s
                          </p>
                          <p className="text-xs text-foreground/90 leading-relaxed">{card.microHack30s}</p>
                        </div>
                        <p className="font-mono text-[10px] text-muted-foreground">{card.studyRef}</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-border/70 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFlippedIds((prev) => ({ ...prev, [card.id]: !isFlipped }))}
                      className="flex-1 min-h-[40px] px-3 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isFlipped ? "Ver Pergunta" : "Virar Cartão"}</span>
                    </button>

                    {isFlipped && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleToggleMastery(card.id, true)}
                          className="min-h-[40px] px-3 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold transition-colors"
                          aria-label={`Marcar cartão ${index + 1} como dominado`}
                        >
                          Dominei ✓
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleMastery(card.id, false)}
                          className="min-h-[40px] px-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground text-xs font-semibold transition-colors"
                          aria-label={`Revisar cartão ${index + 1}`}
                        >
                          ↻
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── TAB 3: QUIZ RELÂMPAGO ("SOBREVIVA À ESTEIRA!") ─── */}
      {activeTab === "quiz" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4">
            <div className="space-y-0.5">
              <p className="font-editorial text-lg font-semibold text-foreground">
                Quiz Relâmpago · Sobreviva à Esteira Hedônica!
              </p>
              <p className="text-xs text-muted-foreground">
                5 dilemas reais da vida jovem. Responda todos para desbloquear seu arquétipo científico (+30 XP).
              </p>
            </div>
            <button
              type="button"
              onClick={resetQuiz}
              className="min-h-[40px] px-3.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Recomeçar</span>
            </button>
          </div>

          <div className="space-y-4">
            {HEDONIC_QUIZ_QUESTIONS.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              return (
                <div key={q.id} className="rounded-2xl bg-card border border-border p-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    <span>Cenário 0{qIdx + 1} de {HEDONIC_QUIZ_QUESTIONS.length}</span>
                    <span>{q.studyRef}</span>
                  </div>
                  <p className="font-editorial text-base font-semibold text-foreground leading-snug">
                    {q.scenario}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = chosen === optIdx;
                      const isCorrect = answered && optIdx === q.correctIndex;
                      const isWrong = isChosen && optIdx !== q.correctIndex;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleAnswerQuiz(q.id, optIdx)}
                          disabled={answered}
                          className={`min-h-[46px] p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-start justify-between gap-3 transition-colors ${
                            isCorrect
                              ? "bg-emerald-500/12 border-emerald-600 text-foreground"
                              : isWrong
                                ? "bg-rose-500/12 border-rose-600 text-foreground"
                                : answered
                                  ? "bg-muted/30 border-border text-muted-foreground opacity-70"
                                  : "bg-card border-border hover:bg-muted/50 text-foreground"
                          }`}
                        >
                          <span>{opt}</span>
                          {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                          {isWrong && <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                      <strong className="text-foreground">Explicação científica:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {quizComplete && (
            <div className="rounded-2xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-bold">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Arquétipo Desbloqueado · {quizResult.correctCount}/{quizResult.total} ({quizResult.percent}%)</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-foreground">
                  {quizResult.archetypeTitle}
                </h3>
                <p className="text-sm text-foreground/90 max-w-2xl leading-relaxed">
                  {quizResult.archetypeSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openGlobalAlegriaChat({
                    prompt: `Concluí o Quiz da Esteira Hedônica com ${quizResult.correctCount}/${quizResult.total} (${quizResult.archetypeTitle}). Qual micro-desafio de Savoring você me recomenda para os próximos 3 dias?`,
                  })
                }
                className="min-h-[46px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Debriefing com a AlegrIA</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ─── TAB 4: BENCHMARK CIENTÍFICO (6 ESTUDOS VERIFICADOS) ─── */}
      {activeTab === "studies" && (
        <div className="space-y-4">
          <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <p className="font-editorial text-lg font-semibold text-foreground">
                Benchmark Científico · 6 Estudos Revisados por Pares
              </p>
              <p className="text-xs text-muted-foreground">
                Toda mecânica desta arena (Antecipação, Savoring 3×, Modelo HAP e Reset de 48h) nasce diretamente destes artigos.
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold inline-flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" aria-hidden="true" /> Rigor PAA v2.0
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HEDONIC_BENCHMARK_STUDIES.map((study) => (
              <div
                key={study.id}
                className="rounded-2xl bg-card border border-border p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                    <span className="font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                      {study.authors} ({study.year})
                    </span>
                    <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial text-base font-semibold text-foreground leading-snug">
                    {study.title}
                  </h3>
                  <p className="font-mono text-[11px] text-muted-foreground">{study.journal}</p>
                  <p className="text-xs text-foreground/90 leading-relaxed">{study.coreFindingPt}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Na vida jovem:</strong> {study.youthParallelPt}
                  </p>
                </div>

                <a
                  href={study.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3.5 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="truncate font-mono">
                    {study.doi ? `DOI: ${study.doi}` : "Consultar referência acadêmica"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
