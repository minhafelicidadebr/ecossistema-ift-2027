import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Clock,
  Compass,
  HeartHandshake,
  Layers,
  MessageCircle,
  Play,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  XCircle,
} from "lucide-react";
import {
  HARVARD_FLASHCARDS,
  HARVARD_LIFE_STAGES,
  HARVARD_QUIZ_QUESTIONS,
  SIXTY_SEC_SCRIPTS,
  SOLITUDE_STATES,
  THREE_AM_ROLES,
  WISER_STEPS,
  computeHarvardJourney,
  computeSafetyNetScore,
  evaluateHarvardQuiz,
  type HarvardStageId,
} from "@/lib/youth-academy/harvardLifeEngine";
import { simulateHarvardTrajectory } from "@/lib/youth-academy/articleLearningEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";

import stageYouth18Img from "@/assets/images/cinema_harvard_youth_18_1795877934760.jpg";
import stageAdult35Img from "@/assets/images/cinema_harvard_adult_35_1795877936512.jpg";
import stageFifty50Img from "@/assets/images/cinema_harvard_fifty_50_1795877937107.jpg";
import stageLegacy85Img from "@/assets/images/harvard_stage_legacy_85_1795876590539.jpg";

type HarvardTab = "journey" | "fitness" | "flashcards" | "quiz";

const STAGE_VISUALS: Record<HarvardStageId | "legacy", { src: string; alt: string }> = {
  age18: {
    src: stageYouth18Img,
    alt: "Fotografia cinematográfica de dois amigos universitários brasileiros conversando nos degraus de pedra de um pátio",
  },
  age30: {
    src: stageAdult35Img,
    alt: "Fotografia cinematográfica de quatro amigos na casa dos 35 anos rindo ao redor de uma mesa de madeira durante o jantar",
  },
  age50: {
    src: stageFifty50Img,
    alt: "Fotografia cinematográfica de dois amigos de longa data aos 50 anos caminhando com café por uma trilha arborizada após a chuva",
  },
  age70: {
    src: stageLegacy85Img,
    alt: "Fotografia cinematográfica de avós lúcidos e sorridentes mostrando um álbum de fotos antigo aos netos em uma varanda arborizada",
  },
  legacy: {
    src: stageLegacy85Img,
    alt: "Cena cinematográfica do Legado aos 85 anos celebrando vínculos intergeracionais do Estudo de Harvard",
  },
};

function buildTrajectoryPath(values: number[], xStart = 40, xStep = 94, yBase = 188, yScale = 1.55): string {
  return values
    .map((v, idx) => `${idx === 0 ? "M" : "L"} ${xStart + idx * xStep} ${(yBase - v * yScale).toFixed(1)}`)
    .join(" ");
}

export default function Harvard85LifeJourneyLab() {
  const prefersReduced = useReducedMotion();
  const { completeQuest } = useYouthAcademy();

  const [activeTab, setActiveTab] = useState<HarvardTab>("journey");

  // Dynamic 1, 2 & 9: 4-Stage Life Decision Journey + Optional Classic Sandbox
  const [stageIndex, setStageIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Partial<Record<HarvardStageId, string>>>({});
  const [showSandbox, setShowSandbox] = useState(false);
  const [sandboxRel, setSandboxRel] = useState(60);
  const [sandboxStatus, setSandboxStatus] = useState(18);
  const [sandboxHealth, setSandboxHealth] = useState(22);
  const [journeyAwarded, setJourneyAwarded] = useState(false);

  // Dynamic 3: 3 AM Safety Net Matrix (LGPD-safe anonymous roles)
  const [selectedRoles, setSelectedRoles] = useState<string[]>(["friend", "family"]);

  // Dynamic 4: Solitude vs. Loneliness Thermometer
  const [selectedSolitudeId, setSelectedSolitudeId] =
    useState<(typeof SOLITUDE_STATES)[number]["id"]>("solitude");

  // Dynamic 5: WISER Protocol 5 steps
  const [activeWiserIdx, setActiveWiserIdx] = useState(0);

  // Dynamic 8: 60-Second Social Fitness Micro-Mission
  const [selectedScriptId, setSelectedScriptId] =
    useState<(typeof SIXTY_SEC_SCRIPTS)[number]["id"]>("script_memory");
  const [missionSeconds, setMissionSeconds] = useState(60);
  const [missionRunning, setMissionRunning] = useState(false);
  const [missionDone, setMissionDone] = useState(false);

  // Dynamic 6: 6 Neuro-Flashcards
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});
  const [flashcardsAwarded, setFlashcardsAwarded] = useState(false);

  // Dynamic 7: 5-Question Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizAwarded, setQuizAwarded] = useState(false);

  const journey = useMemo(() => computeHarvardJourney(selectedChoices), [selectedChoices]);
  const sandboxSim = useMemo(
    () =>
      simulateHarvardTrajectory({
        relationshipsFocus: sandboxRel,
        statusFocus: sandboxStatus,
        healthFocus: sandboxHealth,
      }),
    [sandboxRel, sandboxStatus, sandboxHealth],
  );

  const safetyNet = useMemo(() => computeSafetyNetScore(selectedRoles), [selectedRoles]);
  const activeSolitude =
    SOLITUDE_STATES.find((s) => s.id === selectedSolitudeId) ?? SOLITUDE_STATES[0];
  const activeWiser = WISER_STEPS[activeWiserIdx] ?? WISER_STEPS[0];
  const activeScript =
    SIXTY_SEC_SCRIPTS.find((s) => s.id === selectedScriptId) ?? SIXTY_SEC_SCRIPTS[0];

  const isLegacyView = stageIndex >= HARVARD_LIFE_STAGES.length;
  const currentStage = HARVARD_LIFE_STAGES[Math.min(stageIndex, HARVARD_LIFE_STAGES.length - 1)];
  const currentChoiceId = selectedChoices[currentStage.id];
  const currentChoice = currentStage.choices.find((c) => c.id === currentChoiceId);
  const stageVisual = STAGE_VISUALS[isLegacyView ? "legacy" : currentStage.id];

  // Mission 60s countdown
  useEffect(() => {
    if (!missionRunning) return;
    if (prefersReduced) {
      setMissionSeconds(0);
      setMissionRunning(false);
      setMissionDone(true);
      completeQuest("harvard-60s-social-mission", "rewirements", 20);
      return;
    }
    const timer = window.setInterval(() => {
      setMissionSeconds((prev) => {
        if (prev <= 1) {
          setMissionRunning(false);
          setMissionDone(true);
          completeQuest("harvard-60s-social-mission", "rewirements", 20);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [missionRunning, prefersReduced, completeQuest]);

  // Journey completion XP
  useEffect(() => {
    if (journey.completedCount === HARVARD_LIFE_STAGES.length && !journeyAwarded) {
      setJourneyAwarded(true);
      completeQuest("harvard-85-life-journey", "rewirements", 30);
      triggerAcademyCelebration({
        variant: "alegria_cheer_card",
        milestone: "mission_complete",
        title: "Cartão de Legado aos 85 Desbloqueado!",
        subtitle: "Você concluiu as 4 encruzilhadas longitudinais do Estudo de Harvard.",
        xpLabel: "+30 XP",
        contextLabel: "LAB 04 · Pilar R",
      });
    }
  }, [journey.completedCount, journeyAwarded, completeQuest]);

  // Flashcards completion XP
  const masteredCount = Object.values(masteredIds).filter(Boolean).length;
  useEffect(() => {
    if (masteredCount === HARVARD_FLASHCARDS.length && !flashcardsAwarded) {
      setFlashcardsAwarded(true);
      completeQuest("harvard-85-flashcards-6", "rewirements", 25);
      triggerAcademyCelebration({
        variant: "constellation_ripple",
        milestone: "flashcards_mastery",
        title: "6/6 Flashcards de Harvard Dominados!",
        subtitle: "Aptidão Social, Protocolo WISER e Holt-Lunstad consolidados.",
        xpLabel: "+25 XP",
        contextLabel: "LAB 04 · Pilar R",
      });
    }
  }, [masteredCount, flashcardsAwarded, completeQuest]);

  // Quiz completion XP
  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const quizComplete = quizAnsweredCount === HARVARD_QUIZ_QUESTIONS.length;
  const quizResult = useMemo(() => evaluateHarvardQuiz(quizAnswers), [quizAnswers]);

  useEffect(() => {
    if (quizComplete && !quizAwarded) {
      setQuizAwarded(true);
      completeQuest("harvard-85-quiz-5", "rewirements", 30);
      triggerAcademyCelebration({
        variant: "spotlight_ovation",
        milestone: "quiz_mastery",
        title: "Quiz da Boa Vida Concluído!",
        subtitle: "85 anos de ciência longitudinal aplicados com maestria.",
        xpLabel: "+30 XP",
        contextLabel: "LAB 04 · Pilar R",
      });
    }
  }, [quizComplete, quizAwarded, completeQuest]);

  const handleSelectStageChoice = (stageId: HarvardStageId, choiceId: string) => {
    setSelectedChoices((prev) => ({ ...prev, [stageId]: choiceId }));
  };

  const toggleRole = (roleId: string) => {
    setSelectedRoles((prev) =>
      prev.includes(roleId) ? prev.filter((id) => id !== roleId) : [...prev, roleId],
    );
  };

  const tabs: Array<{ id: HarvardTab; label: string; meta: string }> = [
    {
      id: "journey",
      label: "Encruzilhadas",
      meta: `${journey.completedCount}/4 Fases`,
    },
    { id: "fitness", label: "Aptidão Social", meta: "4 Dinâmicas" },
    { id: "flashcards", label: "Neuro-Flashcards", meta: `${masteredCount}/6` },
    { id: "quiz", label: "Quiz da Boa Vida", meta: `${quizAnsweredCount}/5` },
  ];

  const pathWellbeing = useMemo(
    () => buildTrajectoryPath(journey.points.map((p) => p.wellbeing)),
    [journey.points],
  );
  const pathCognitive = useMemo(
    () => buildTrajectoryPath(journey.points.map((p) => p.cognitiveHealth)),
    [journey.points],
  );
  const pathLoneliness = useMemo(
    () => buildTrajectoryPath(journey.points.map((p) => p.lonelinessRisk)),
    [journey.points],
  );

  return (
    <div className="space-y-6">
      {/* 4 Clean Segmented Tabs */}
      <div
        role="tablist"
        aria-label="Módulos do Laboratório Estudo de Harvard 85 Anos"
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

      {/* ─── TAB 1: ENCRUZILHADAS DA VIDA (18→85 ANOS) + LEGADO + SANDBOX ─── */}
      {activeTab === "journey" && (
        <div className="space-y-6">
          {/* Decade Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {HARVARD_LIFE_STAGES.map((stage, idx) => {
              const answered = Boolean(selectedChoices[stage.id]);
              const active = !isLegacyView && stageIndex === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setStageIndex(idx)}
                  className={`min-h-[48px] px-3 py-2 rounded-xl border text-left transition-colors flex items-center justify-between gap-1.5 ${
                    active
                      ? "bg-[#0F766E] text-white border-[#0F766E]"
                      : answered
                        ? "bg-[#0F766E]/10 border-[#0F766E]/60 text-foreground"
                        : "bg-card border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-80">
                      Fase 0{idx + 1}
                    </p>
                    <p className="text-xs font-semibold tabular-nums">{stage.ageLabel}</p>
                  </div>
                  {answered && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${active ? "text-white" : "text-[#0F766E] dark:text-[#5EEAD4]"}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setStageIndex(HARVARD_LIFE_STAGES.length)}
              className={`col-span-2 sm:col-span-1 min-h-[48px] px-3 py-2 rounded-xl border text-left transition-colors flex items-center justify-between gap-1.5 ${
                isLegacyView
                  ? "bg-[#D96B16] text-white border-[#D96B16]"
                  : "bg-card border-border text-foreground hover:bg-muted/60"
              }`}
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-80">
                  Desfecho
                </p>
                <p className="text-xs font-semibold">Legado 85a</p>
              </div>
              <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Main 2-Column Interactive Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: 3D Cinema Stage + Decision Cards OR Legacy Card */}
            <div className="lg:col-span-7 space-y-5">
              {/* 16:9 Hollywood Cinema Life-Stage Visual */}
              <div className="relative rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-slate-900 via-slate-950 to-teal-950 aspect-[16/9]">
                <img
                  src={stageVisual.src}
                  alt={stageVisual.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FBBF24] font-semibold">
                    {isLegacyView
                      ? "Cartão de Legado · Aos 85 Anos"
                      : `${currentStage.ageLabel} · ${currentStage.eraTitle}`}
                  </p>
                  <h3 className="font-editorial text-lg sm:text-xl font-semibold leading-snug">
                    {isLegacyView ? journey.legacyTitle : currentStage.opportunityTitle}
                  </h3>
                </div>
              </div>

              {!isLegacyView ? (
                <div className="rounded-2xl bg-card border border-border p-5 space-y-4">
                  <p className="text-sm text-foreground leading-relaxed">
                    {currentStage.dilemmaPrompt}
                  </p>

                  <div className="space-y-2.5">
                    {currentStage.choices.map((choice) => {
                      const picked = currentChoiceId === choice.id;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => handleSelectStageChoice(currentStage.id, choice.id)}
                          className={`w-full min-h-[54px] p-3.5 rounded-xl border text-left transition-colors flex flex-col gap-1 ${
                            picked
                              ? choice.style === "status"
                                ? "bg-rose-500/10 border-rose-600 text-foreground"
                                : "bg-[#0F766E]/10 border-[#0F766E] text-foreground"
                              : "bg-muted/25 border-border hover:bg-muted/60 text-foreground"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-muted-foreground">
                              {choice.shortTag}
                            </span>
                            {picked && (
                              <span className="font-mono text-[10px] font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                                ESCOLHIDO
                              </span>
                            )}
                          </div>
                          <span className="text-xs sm:text-sm font-medium leading-snug">
                            {choice.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Immediate Harvard Verdict + Humor + Next Decade CTA */}
                  {currentChoice && (
                    <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 border border-border p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="uppercase tracking-[0.12em] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                          Veredito dos 85 Anos de Harvard
                        </span>
                        <span className="text-muted-foreground">{currentChoice.scienceRef}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                        {currentChoice.harvardVerdictPt}
                      </p>
                      <p className="text-xs text-[#D96B16] dark:text-[#FBBF24] font-medium">
                        {currentChoice.humorNotePt}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
                          <span>
                            Bem-estar:{" "}
                            <strong
                              className={
                                currentChoice.deltaWellbeing >= 0
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400"
                              }
                            >
                              {currentChoice.deltaWellbeing >= 0 ? "+" : ""}
                              {currentChoice.deltaWellbeing}
                            </strong>
                          </span>
                          <span>
                            Memória:{" "}
                            <strong
                              className={
                                currentChoice.deltaCognitive >= 0
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400"
                              }
                            >
                              {currentChoice.deltaCognitive >= 0 ? "+" : ""}
                              {currentChoice.deltaCognitive}
                            </strong>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setStageIndex((prev) => prev + 1)}
                          className="min-h-[40px] px-4 rounded-xl bg-foreground text-background text-xs font-semibold transition-opacity hover:opacity-90"
                        >
                          {stageIndex < HARVARD_LIFE_STAGES.length - 1
                            ? "Avançar para próxima década →"
                            : "Revelar Legado aos 85 Anos →"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Dynamic 9: Editorial Legacy Card at Age 85 */
                <div className="rounded-2xl bg-card border border-[#0F766E] p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                      Cartão de Legado · Projeção aos 85 Anos
                    </span>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {journey.completedCount}/4 encruzilhadas jogadas
                    </span>
                  </div>

                  <p className="text-sm text-foreground leading-relaxed">{journey.legacySummary}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Colesterol vs. Vínculos (50 → 80 anos):</strong>{" "}
                    {journey.cholesterolComparisonPt}
                  </p>

                  <div className="grid grid-cols-3 gap-3 pt-1">
                    <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 p-3 text-center">
                      <p className="font-mono text-[10px] uppercase text-muted-foreground">Bem-Estar 85a</p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                        {journey.finalWellbeing}
                      </p>
                    </div>
                    <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 p-3 text-center">
                      <p className="font-mono text-[10px] uppercase text-muted-foreground">Lucidez / Memória</p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-[#D96B16] dark:text-[#FBBF24]">
                        {journey.finalCognitive}
                      </p>
                    </div>
                    <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 p-3 text-center">
                      <p className="font-mono text-[10px] uppercase text-muted-foreground">Risco Solidão</p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-foreground">
                        {journey.finalLonelinessRisk}%
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        openGlobalAlegriaChat({
                          prompt: `Cheguei aos 85 anos no Simulador do Estudo de Harvard como "${journey.legacyTitle}" (Bem-estar ${journey.finalWellbeing}, Memória ${journey.finalCognitive}, Risco de Solidão ${journey.finalLonelinessRisk}%). Como posso praticar Aptidão Social hoje mesmo na minha fase atual?`,
                        })
                      }
                      className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Debriefing do meu Legado com a AlegrIA</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedChoices({});
                        setStageIndex(0);
                      }}
                      className="min-h-[44px] px-4 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Testar outra vida</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Live Longitudinal SVG Curve + Cholesterol Insight + Classic 3-Slider Toggle */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-muted/40 dark:bg-slate-900/70 border border-border p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.13em] font-semibold text-foreground">
                    Curva Longitudinal (18 → 85 anos)
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                    Aos 85a: {journey.finalWellbeing} pts
                  </span>
                </div>

                <svg
                  viewBox="0 0 450 212"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Trajetória longitudinal de bem-estar, saúde cognitiva e risco de solidão dos 18 aos 85 anos"
                >
                  {[25, 50, 75, 100].map((v) => (
                    <g key={v}>
                      <line
                        x1="34"
                        y1={188 - v * 1.55}
                        x2="426"
                        y2={188 - v * 1.55}
                        stroke="currentColor"
                        strokeOpacity="0.1"
                      />
                      <text x="6" y={192 - v * 1.55} fontSize="10" fill="currentColor" opacity="0.55">
                        {v}
                      </text>
                    </g>
                  ))}

                  {/* Age 50 turning point highlight */}
                  <line
                    x1={40 + 2 * 94}
                    y1="20"
                    x2={40 + 2 * 94}
                    y2="190"
                    stroke="#D96B16"
                    strokeOpacity="0.35"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={40 + 2 * 94}
                    y="15"
                    textAnchor="middle"
                    fontSize="9"
                    fill="#D96B16"
                    fontWeight="600"
                  >
                    MARCO 50 ANOS
                  </text>

                  <path d={pathWellbeing} fill="none" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
                  <path
                    d={pathCognitive}
                    fill="none"
                    stroke="#D96B16"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />
                  <path
                    d={pathLoneliness}
                    fill="none"
                    stroke="#BE123C"
                    strokeWidth="2"
                    strokeOpacity="0.7"
                    strokeLinecap="round"
                  />

                  {journey.points.map((pt, idx) => {
                    const x = 40 + idx * 94;
                    return (
                      <g key={pt.age}>
                        <circle cx={x} cy={188 - pt.wellbeing * 1.55} r="4.5" fill="#0F766E" />
                        <text x={x} y="206" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.7">
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="flex flex-wrap gap-3 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-1 bg-[#0F766E] rounded inline-block" /> Bem-Estar
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#D96B16] inline-block" /> Saúde Cognitiva
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#BE123C] inline-block" /> Risco Solidão
                  </span>
                </div>
              </div>

              {/* Dynamic 2: Cholesterol vs. Relationships Highlight */}
              <div className="rounded-2xl bg-card border border-border p-4 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                  Achado de Ouro · 50 → 80 Anos
                </p>
                <p className="text-xs text-foreground leading-relaxed">
                  {journey.cholesterolComparisonPt}
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  Waldinger &amp; Schulz (2023) · Holt-Lunstad et al. (2010: +50% sobrevida; 2015: 3,4M pessoas)
                </p>
              </div>

              {/* Optional Toggle for Classic 3-Slider Sandbox */}
              <div className="rounded-2xl bg-card border border-border p-4 space-y-3">
                <button
                  type="button"
                  onClick={() => setShowSandbox((s) => !s)}
                  aria-expanded={showSandbox}
                  className="w-full min-h-[40px] flex items-center justify-between text-xs font-semibold text-foreground"
                >
                  <span className="inline-flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                    <span>Modo Livre · Calibrar 3 Variáveis (Sandbox)</span>
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {showSandbox ? "Ocultar" : "Abrir"}
                  </span>
                </button>

                {showSandbox && (
                  <div className="pt-2 border-t border-border/70 space-y-3">
                    {[
                      { label: "Vínculos & Amizades Reais", value: sandboxRel, set: setSandboxRel, accent: "accent-[#0F766E]" },
                      { label: "Busca por Status Isolado", value: sandboxStatus, set: setSandboxStatus, accent: "accent-[#BE123C]" },
                      { label: "Cuidado com Corpo & Sono", value: sandboxHealth, set: setSandboxHealth, accent: "accent-[#D96B16]" },
                    ].map((ctrl) => (
                      <div key={ctrl.label}>
                        <div className="flex justify-between text-xs font-medium mb-1">
                          <span>{ctrl.label}</span>
                          <span className="font-mono tabular-nums text-muted-foreground">{ctrl.value} pts</span>
                        </div>
                        <input
                          type="range"
                          min={5}
                          max={90}
                          value={ctrl.value}
                          onChange={(e) => ctrl.set(Number(e.target.value))}
                          className={`w-full h-2 rounded-lg cursor-pointer ${ctrl.accent}`}
                        />
                      </div>
                    ))}
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">{sandboxSim.summaryTitle}:</strong>{" "}
                      {sandboxSim.summaryText}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 2: ACADEMIA DE APTIDÃO SOCIAL (DINÂMICAS 3, 4, 5 & 8) ─── */}
      {activeTab === "fitness" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Dynamic 3: LGPD-Safe 3 AM Safety Net Matrix */}
          <section className="rounded-2xl bg-card border border-border p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                  Dinâmica 03 · Mapeamento Anônimo (LGPD Art. 14)
                </p>
                <h3 className="font-editorial text-lg font-semibold text-foreground">
                  Matriz &ldquo;Quem Atende às 3h da Manhã?&rdquo;
                </h3>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4] shrink-0">
                {safetyNet.count}/{THREE_AM_ROLES.length}
              </span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Marque os papéis com os quais você sente que pode contar hoje (sem digitar nomes reais).
            </p>

            <div className="space-y-2">
              {THREE_AM_ROLES.map((role) => {
                const active = selectedRoles.includes(role.id);
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => toggleRole(role.id)}
                    aria-pressed={active}
                    className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-start justify-between gap-3 transition-colors ${
                      active
                        ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground"
                        : "bg-muted/25 border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold text-foreground">{role.label}</p>
                      <p className="text-[11px] text-muted-foreground">{role.description}</p>
                    </div>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        active ? "text-[#0F766E] dark:text-[#5EEAD4]" : "opacity-25"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 p-3.5 space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-foreground inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                  <span>{safetyNet.statusLabel}</span>
                </span>
                <span className="font-mono tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                  {safetyNet.percent}%
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{safetyNet.guidancePt}</p>
            </div>
          </section>

          {/* Dynamic 4: Solitude vs. Loneliness Thermometer */}
          <section className="rounded-2xl bg-card border border-border p-5 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                Dinâmica 04 · Nuance Emocional
              </p>
              <h3 className="font-editorial text-lg font-semibold text-foreground">
                Termômetro: Solidão vs. Solitude Saudável
              </h3>
              <p className="text-xs text-muted-foreground">
                Estar sozinho nem sempre é solidão — e estar rodeado de gente não garante conexão. Compare os 3 estados:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {SOLITUDE_STATES.map((st) => {
                const selected = st.id === selectedSolitudeId;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedSolitudeId(st.id)}
                    className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                      selected
                        ? "bg-foreground text-background border-foreground"
                        : "bg-muted/25 border-border text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-semibold">{st.title}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-80 shrink-0">
                      {st.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 border border-border p-4 space-y-2">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="font-semibold text-foreground">{activeSolitude.title}</span>
                <span className="text-[#D96B16] dark:text-[#FBBF24]">{activeSolitude.riskLabel}</span>
              </div>
              <p className="text-xs text-foreground/90 leading-relaxed">{activeSolitude.summary}</p>
              <p className="text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/70">
                <strong className="text-foreground">Evidência:</strong> {activeSolitude.scienceFact}
              </p>
            </div>
          </section>

          {/* Dynamic 5: WISER Protocol 5-Step Conflict Simulator */}
          <section className="rounded-2xl bg-card border border-border p-5 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                Dinâmica 05 · Reparo de Conflitos (Harvard)
              </p>
              <h3 className="font-editorial text-lg font-semibold text-foreground">
                Protocolo WISER em 5 Passos
              </h3>
              <p className="text-xs text-muted-foreground">
                Relações fortes também têm atrito. Clique em cada letra para simular uma resposta madura:
              </p>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {WISER_STEPS.map((step, idx) => {
                const active = idx === activeWiserIdx;
                return (
                  <button
                    key={step.letter}
                    type="button"
                    onClick={() => setActiveWiserIdx(idx)}
                    aria-label={`Passo ${step.letter}: ${step.portuguese}`}
                    className={`min-h-[52px] rounded-xl border font-mono text-base font-bold transition-colors flex flex-col items-center justify-center ${
                      active
                        ? "bg-[#0F766E] text-white border-[#0F766E]"
                        : "bg-muted/30 text-foreground border-border hover:bg-muted"
                    }`}
                  >
                    <span>{step.letter}</span>
                    <span className="text-[9px] font-normal uppercase opacity-80">{step.english}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 border border-border p-4 space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-editorial text-base font-semibold text-foreground">
                  {activeWiser.letter} — {activeWiser.portuguese} ({activeWiser.english})
                </p>
                <Compass className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
              </div>
              <p className="text-xs text-foreground/90 leading-relaxed">{activeWiser.actionPrompt}</p>
              <p className="text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/70">
                <strong className="text-foreground">Exemplo real:</strong> {activeWiser.teenExample}
              </p>
            </div>
          </section>

          {/* Dynamic 8: 60-Second Social Fitness Micro-Mission */}
          <section className="rounded-2xl bg-card border border-border p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                  Dinâmica 08 · Ação Real (+20 XP)
                </p>
                <h3 className="font-editorial text-lg font-semibold text-foreground">
                  Micro-Missão: Mensagem de 60 Segundos
                </h3>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums text-foreground inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#D96B16] dark:text-[#FBBF24]" aria-hidden="true" />
                {missionSeconds}s
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {SIXTY_SEC_SCRIPTS.map((sc) => {
                const selected = sc.id === selectedScriptId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setSelectedScriptId(sc.id);
                      setMissionRunning(false);
                      setMissionSeconds(60);
                    }}
                    className={`min-h-[42px] px-2.5 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                      selected
                        ? "bg-[#D96B16] text-white border-[#D96B16]"
                        : "bg-muted/30 text-foreground border-border hover:bg-muted"
                    }`}
                  >
                    {sc.title}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 border border-border p-4 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Roteiro Zero-Cringe (adapte com seu jeito)
              </p>
              <p className="font-editorial text-sm font-semibold text-foreground leading-relaxed">
                &ldquo;{activeScript.template}&rdquo;
              </p>
              <p className="text-[11px] text-muted-foreground">{activeScript.whyItWorks}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (missionSeconds === 0) setMissionSeconds(60);
                  setMissionRunning((r) => !r);
                }}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {missionRunning
                    ? "Pausar cronômetro"
                    : missionDone
                      ? "Repetir missão de 60s"
                      : "Iniciar desafio de 60s agora"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMissionRunning(false);
                  setMissionDone(true);
                  setMissionSeconds(0);
                  completeQuest("harvard-60s-social-mission", "rewirements", 20);
                }}
                className="min-h-[44px] px-3.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                <span>{missionDone ? "Enviada ✓" : "Já enviei!"}</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ─── TAB 3: NEURO-FLASHCARDS 3D (DINÂMICA 6) ─── */}
      {activeTab === "flashcards" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4">
            <div className="space-y-0.5">
              <p className="font-editorial text-lg font-semibold text-foreground">
                Neuro-Flashcards · Mitos vs. 85 Anos de Dados
              </p>
              <p className="text-xs text-muted-foreground">
                Teste sua intuição antes de virar cada cartão. Domine os 6 cartões para ganhar +25 XP.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                {masteredCount} / {HARVARD_FLASHCARDS.length} dominados
              </span>
              <div className="w-24 h-2 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-[#0F766E] transition-all"
                  style={{ width: `${(masteredCount / HARVARD_FLASHCARDS.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {HARVARD_FLASHCARDS.map((card, index) => {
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
                          {card.frontMyth}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Qual é o veredito dos dados longitudinais de Harvard?
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-xs sm:text-sm text-foreground leading-relaxed">{card.backData}</p>
                        <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 p-3 space-y-1">
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                            Treino de Aptidão Social
                          </p>
                          <p className="text-xs text-foreground/90 leading-relaxed">{card.socialFitnessTip}</p>
                        </div>
                        <p className="font-mono text-[10px] text-muted-foreground">{card.studyRef}</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-border/70 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFlippedIds((prev) => ({ ...prev, [card.id]: !isFlipped }))}
                      className="flex-1 min-h-[40px] px-3 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5"
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isFlipped ? "Ver Pergunta" : "Virar Cartão"}</span>
                    </button>

                    {isFlipped && (
                      <>
                        <button
                          type="button"
                          onClick={() => setMasteredIds((prev) => ({ ...prev, [card.id]: true }))}
                          className="min-h-[40px] px-3 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold"
                          aria-label={`Marcar cartão Harvard ${index + 1} como dominado`}
                        >
                          Dominei ✓
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMasteredIds((prev) => ({ ...prev, [card.id]: false }));
                            setFlippedIds((prev) => ({ ...prev, [card.id]: false }));
                          }}
                          className="min-h-[40px] px-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground text-xs font-semibold"
                          aria-label={`Revisar cartão Harvard ${index + 1}`}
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

      {/* ─── TAB 4: QUIZ RELÂMPAGO "CIENTISTA DA BOA VIDA" (DINÂMICA 7) ─── */}
      {activeTab === "quiz" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4">
            <div className="space-y-0.5">
              <p className="font-editorial text-lg font-semibold text-foreground">
                Quiz Relâmpago · Cientista da Boa Vida
              </p>
              <p className="text-xs text-muted-foreground">
                5 questões sobre Harvard (1938–2025), Holt-Lunstad e método WISER (+30 XP).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="min-h-[40px] px-3.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Recomeçar</span>
            </button>
          </div>

          <div className="space-y-4">
            {HARVARD_QUIZ_QUESTIONS.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              return (
                <div key={q.id} className="rounded-2xl bg-card border border-border p-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    <span>Questão 0{qIdx + 1} de {HARVARD_QUIZ_QUESTIONS.length}</span>
                    <span>{q.studyRef}</span>
                  </div>
                  <p className="font-editorial text-base font-semibold text-foreground leading-snug">
                    {q.question}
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
                          disabled={answered}
                          onClick={() => {
                            if (answered) return;
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            if (optIdx === q.correctIndex) {
                              triggerAcademyCelebration({
                                milestone: "correct_answer",
                                title: "Vínculo & Ciência na Mosca!",
                                subtitle: "Você acertou a evidência longitudinal de Harvard.",
                                contextLabel: "Quiz da Boa Vida",
                              });
                            }
                          }}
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
                      <strong className="text-foreground">Base longitudinal:</strong> {q.explanation}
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
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Resultado · {quizResult.correctCount}/{quizResult.total} ({quizResult.percent}%)
                  </span>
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
                    prompt: `Fiz o Quiz do Estudo de Harvard (${quizResult.correctCount}/${quizResult.total} — ${quizResult.archetypeTitle}). Me ajude a montar um plano semanal simples de Aptidão Social para adolescente.`,
                  })
                }
                className="min-h-[46px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Debriefing com a AlegrIA</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
