import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Layers,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import cinemaPodiumImg from "@/assets/images/cinema_illusions_podium_1795879820995.jpg";
import cinemaFeedImg from "@/assets/images/cinema_illusions_feed_1795879822124.jpg";
import { evaluateIllusionCalibration } from "@/lib/youth-academy/articleLearningEngine";
import {
  FEED_CURATION_SCENARIOS,
  ILLUSION_FLASHCARDS,
  ILLUSION_QUIZ_QUESTIONS,
  ILLUSION_VERIFIED_STUDIES,
  THREE_ENVIRONMENTAL_LOCKS,
  evaluateFeedComparison,
  evaluateIllusionQuizArchetype,
  simulateOlympicCounterfactual,
  type OlympicMedalChoice,
} from "@/lib/youth-academy/illusionMindLabEngine";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";

type LabTab = "gallery" | "feed" | "flashcards" | "quiz";

/**
 * LAB 01 · Museu de Ilusões & Calibrador de Realidade (Pilar M).
 * Cinematographic 4-tab GameLab upgrading CognitiveIllusionsSimulation.
 */
export default function IllusionsMindLab() {
  const prefersReducedMotion = useReducedMotion();
  const { completeQuest } = useYouthAcademy();

  const [activeTab, setActiveTab] = useState<LabTab>("gallery");

  // Tab 1: Optical illusions + Olympic Bronze vs. Silver Counterfactual Simulator
  const [opticalMode, setOpticalMode] = useState<"EBBINGHAUS" | "MULLER_LYER">("EBBINGHAUS");
  const [sliderVal, setSliderVal] = useState(84);
  const [revealed, setRevealed] = useState(false);
  const [selectedMedal, setSelectedMedal] = useState<OlympicMedalChoice>("SILVER");
  const [reframingActive, setReframingActive] = useState(false);
  const [podiumImgErr, setPodiumImgErr] = useState(false);

  // Tab 2: Feed & G.I. Joe Fallacy Simulator + Expandable 3-Locks CTA
  const [feedScenarioId, setFeedScenarioId] = useState<string>(FEED_CURATION_SCENARIOS[0].id);
  const [activeLocks, setActiveLocks] = useState<Record<string, boolean>>({});
  const [locksDrawerOpen, setLocksDrawerOpen] = useState(false);
  const [feedImgErr, setFeedImgErr] = useState(false);

  // Tab 3: 6 Neuro-Flashcards (+25 XP)
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [flashcardsClaimed, setFlashcardsClaimed] = useState(false);

  // Tab 4: 5-Question Bias Detector Quiz (+30 XP)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizClaimed, setQuizClaimed] = useState(false);

  const calibration = useMemo(() => evaluateIllusionCalibration(sliderVal, 100), [sliderVal]);
  const olympicSim = useMemo(
    () => simulateOlympicCounterfactual(selectedMedal, reframingActive),
    [selectedMedal, reframingActive],
  );
  const activeLocksCount = Object.values(activeLocks).filter(Boolean).length;
  const feedEval = useMemo(
    () => evaluateFeedComparison(feedScenarioId, activeLocksCount),
    [feedScenarioId, activeLocksCount],
  );

  const flippedCount = Object.values(flippedIds).filter(Boolean).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const quizCorrectCount = ILLUSION_QUIZ_QUESTIONS.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const quizFinished = quizAnsweredCount === ILLUSION_QUIZ_QUESTIONS.length;
  const archetype = useMemo(
    () => evaluateIllusionQuizArchetype(quizCorrectCount, ILLUSION_QUIZ_QUESTIONS.length),
    [quizCorrectCount],
  );

  const rightRadius = Math.round((sliderVal / 100) * 24);

  const handleToggleReveal = () => {
    const next = !revealed;
    setRevealed(next);
    if (next && calibration.errorPercent <= 4) {
      triggerAcademyCelebration({
        milestone: "neuro_insight",
        title: "Olho Clínico Calibrado!",
        subtitle: "Você venceu a distorção visual com precisão abaixo de 4%!",
        contextLabel: "LAB 01 · Calibrador Óptico",
      });
    }
  };

  const handleToggleLock = (lockId: string) => {
    setActiveLocks((prev) => {
      const next = { ...prev, [lockId]: !prev[lockId] };
      const count = Object.values(next).filter(Boolean).length;
      if (count === 3 && !prev[lockId]) {
        triggerAcademyCelebration({
          variant: "constellation_ripple",
          milestone: "mission_complete",
          title: "3 Travas Ambientais Ativadas!",
          subtitle: "Você derrotou a Falácia G.I. Joe redesenhando seu ambiente de estímulos.",
          contextLabel: "Pilar M · Anti-Ilusão",
        });
      }
      return next;
    });
  };

  const handleFlipCard = (cardId: string) => {
    setFlippedIds((prev) => {
      const next = { ...prev, [cardId]: !prev[cardId] };
      const totalFlipped = Object.values(next).filter(Boolean).length;
      if (totalFlipped === ILLUSION_FLASHCARDS.length && !flashcardsClaimed) {
        setFlashcardsClaimed(true);
        completeQuest("lab01-illusions-flashcards", "miswanting-illusions", 25);
        triggerAcademyCelebration({
          variant: "constellation_ripple",
          milestone: "flashcards_mastery",
          title: "6/6 Flashcards de Ilusões Dominados!",
          subtitle: "Recuperação ativa completa sobre miswanting, pódio olímpico e G.I. Joe.",
          xpLabel: "+25 XP",
          contextLabel: "LAB 01 · Pilar M",
        });
      }
      return next;
    });
  };

  const handleSelectQuizOption = (questionId: string, optionIdx: number, correctIndex: number) => {
    if (quizAnswers[questionId] !== undefined) return;
    const next = { ...quizAnswers, [questionId]: optionIdx };
    setQuizAnswers(next);

    const isRight = optionIdx === correctIndex;
    const nextAnswered = Object.keys(next).length;
    const nextCorrect = ILLUSION_QUIZ_QUESTIONS.reduce(
      (acc, q) => (next[q.id] === q.correctIndex ? acc + 1 : acc),
      0,
    );

    if (nextAnswered === ILLUSION_QUIZ_QUESTIONS.length && !quizClaimed) {
      setQuizClaimed(true);
      completeQuest("lab01-illusions-quiz", "miswanting-illusions", 30);
      triggerAcademyCelebration({
        variant: nextCorrect >= 4 ? "spotlight_ovation" : "alegria_cheer_card",
        milestone: "quiz_mastery",
        title:
          nextCorrect === ILLUSION_QUIZ_QUESTIONS.length
            ? "Gabaritou o Detector de Vieses!"
            : `Detector de Vieses Concluído (${nextCorrect}/5)!`,
        subtitle: "Você treinou seu olhar científico para desarmar ilusões mentais na vida real.",
        xpLabel: "+30 XP",
        contextLabel: "LAB 01 · Pilar M",
      });
    } else if (isRight) {
      triggerAcademyCelebration({
        milestone: "correct_answer",
        title: "Acertou em cheio!",
        subtitle: "Viés cognitivo flagrado com rigor científico.",
        contextLabel: "Detector de Vieses",
      });
    }
  };

  const tabs: Array<{ id: LabTab; label: string; Icon: typeof Eye }> = [
    { id: "gallery", label: "1. Ilusões & Pódio", Icon: Eye },
    { id: "feed", label: "2. Feed & Travas", Icon: Sliders },
    { id: "flashcards", label: `3. Flashcards (${flippedCount}/6)`, Icon: Layers },
    { id: "quiz", label: `4. Quiz (${quizAnsweredCount}/5)`, Icon: Trophy },
  ];

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Etapas do Museu de Ilusões e Calibrador de Realidade"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2"
      >
        {tabs.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              className={`min-h-[46px] px-2.5 sm:px-3.5 py-2 rounded-xl border text-[11px] sm:text-xs font-semibold leading-tight transition-colors flex items-center justify-center gap-1.5 ${
                active
                  ? "bg-foreground text-background border-foreground"
                  : "bg-card border-border text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span className="leading-tight text-center">{label}</span>
            </button>
          );
        })}
      </div>

      {/* ─── TAB 1: OPTICAL ILLUSIONS + OLYMPIC BRONZE VS SILVER SIMULATOR ─── */}
      {activeTab === "gallery" && (
        <div className="space-y-6">
          {/* Optical Illusion Interactive Calibration Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 rounded-2xl bg-muted/35 dark:bg-slate-900/70 border border-border p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-card border border-border">
                  <button
                    type="button"
                    onClick={() => {
                      setOpticalMode("EBBINGHAUS");
                      setSliderVal(84);
                      setRevealed(false);
                    }}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors ${
                      opticalMode === "EBBINGHAUS"
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Ilusão de Ebbinghaus
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpticalMode("MULLER_LYER");
                      setSliderVal(114);
                      setRevealed(false);
                    }}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors ${
                      opticalMode === "MULLER_LYER"
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Ilusão de Müller-Lyer
                  </button>
                </div>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  Alvo real: 100% · Atual: <strong className="text-foreground">{sliderVal}%</strong>
                </span>
              </div>

              {opticalMode === "EBBINGHAUS" ? (
                <svg
                  viewBox="0 0 460 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Ilusão óptica de Ebbinghaus com guias de calibração a laser"
                >
                  {!revealed &&
                    [0, 60, 120, 180, 240, 300].map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      return (
                        <circle
                          key={`l-${deg}`}
                          cx={115 + Math.cos(rad) * 66}
                          cy={110 + Math.sin(rad) * 66}
                          r="28"
                          fill="#64748B"
                          fillOpacity="0.34"
                        />
                      );
                    })}
                  <circle cx="115" cy="110" r="24" fill="#D96B16" />

                  {!revealed &&
                    [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      return (
                        <circle
                          key={`r-${deg}`}
                          cx={340 + Math.cos(rad) * 44}
                          cy={110 + Math.sin(rad) * 44}
                          r="9"
                          fill="#64748B"
                          fillOpacity="0.44"
                        />
                      );
                    })}
                  <circle cx="340" cy="110" r={rightRadius} fill="#0F766E" />

                  {revealed && (
                    <g>
                      <line
                        x1="90"
                        y1="86"
                        x2="375"
                        y2="86"
                        stroke="#D96B16"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                      <line
                        x1="90"
                        y1="134"
                        x2="375"
                        y2="134"
                        stroke="#D96B16"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                      <text x="228" y="76" textAnchor="middle" fontSize="10" fill="#D96B16" fontWeight="700">
                        GUIA LASER REAL (48 px)
                      </text>
                    </g>
                  )}
                </svg>
              ) : (
                <svg
                  viewBox="0 0 460 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Ilusão óptica de Müller-Lyer com guias verticais de calibração"
                >
                  <line x1="130" y1="75" x2="330" y2="75" stroke="#D96B16" strokeWidth="4.5" strokeLinecap="round" />
                  {!revealed && (
                    <g stroke="#64748B" strokeWidth="3" strokeLinecap="round">
                      <line x1="130" y1="75" x2="108" y2="55" />
                      <line x1="130" y1="75" x2="108" y2="95" />
                      <line x1="330" y1="75" x2="352" y2="55" />
                      <line x1="330" y1="75" x2="352" y2="95" />
                    </g>
                  )}
                  {(() => {
                    const half = Math.round((sliderVal / 100) * 100);
                    const x1 = 230 - half;
                    const x2 = 230 + half;
                    return (
                      <>
                        <line x1={x1} y1="150" x2={x2} y2="150" stroke="#0F766E" strokeWidth="4.5" strokeLinecap="round" />
                        {!revealed && (
                          <g stroke="#64748B" strokeWidth="3" strokeLinecap="round">
                            <line x1={x1} y1="150" x2={x1 + 22} y2="130" />
                            <line x1={x1} y1="150" x2={x1 + 22} y2="170" />
                            <line x1={x2} y1="150" x2={x2 - 22} y2="130" />
                            <line x1={x2} y1="150" x2={x2 - 22} y2="170" />
                          </g>
                        )}
                      </>
                    );
                  })()}
                  {revealed && (
                    <g>
                      <line x1="130" y1="50" x2="130" y2="180" stroke="#D96B16" strokeWidth="1.5" strokeDasharray="5 4" />
                      <line x1="330" y1="50" x2="330" y2="180" stroke="#D96B16" strokeWidth="1.5" strokeDasharray="5 4" />
                      <text x="230" y="38" textAnchor="middle" fontSize="10" fill="#D96B16" fontWeight="700">
                        MESMO COMPRIMENTO REAL (200 px)
                      </text>
                    </g>
                  )}
                </svg>
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div>
                <label
                  htmlFor="lab01-illusion-slider"
                  className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground mb-2"
                >
                  <span>Calibre a figura verde</span>
                  <span className="text-foreground font-bold tabular-nums">{sliderVal}%</span>
                </label>
                <input
                  id="lab01-illusion-slider"
                  type="range"
                  min={70}
                  max={130}
                  value={sliderVal}
                  onChange={(e) => {
                    setSliderVal(Number(e.target.value));
                    setRevealed(false);
                  }}
                  className="w-full accent-[#0F766E] h-2 rounded-lg cursor-pointer"
                />
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {opticalMode === "EBBINGHAUS"
                    ? "Deixe o círculo verde igual ao laranja sem tirar os distratores — depois revele a linha laser!"
                    : "Iguale o comprimento da linha verde à laranja — depois remova as setas para ver o desvio."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleToggleReveal}
                  className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>{revealed ? "Voltar distratores" : "Acionar laser e revelar"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSliderVal(100);
                    setRevealed(true);
                  }}
                  className="min-h-[44px] px-3.5 rounded-xl border border-border bg-card text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  Igualar (100%)
                </button>
              </div>

              {revealed && (
                <div className="rounded-xl bg-card border border-border p-4 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                      Desvio Perceptivo
                    </span>
                    <span className="font-bold tabular-nums text-foreground">
                      {calibration.errorPercent}%
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{calibration.insight}</p>
                </div>
              )}
            </div>
          </div>

          {/* Cinematographic Scene A: Olympic Bronze vs. Silver Counterfactual Simulator */}
          <div className="rounded-2xl bg-card border border-border overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[230px] bg-gradient-to-br from-slate-800 via-amber-900/50 to-teal-900">
              {!podiumImgErr && (
                <img
                  src={cinemaPodiumImg}
                  alt="Estudantes medalhistas de bronze sorrindo com alegria genuína enquanto medalhista de prata reflete ao fundo"
                  referrerPolicy="no-referrer"
                  onError={() => setPodiumImgErr(true)}
                  className="w-full h-full object-cover object-center"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent flex flex-col justify-end p-5 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-300 font-semibold">
                  Cena Científica · Medvec, Madey &amp; Gilovich (1995)
                </p>
                <p className="font-editorial text-lg font-semibold leading-snug mt-0.5">
                  O Paradoxo do Pódio Olímpico: Prata vs. Bronze
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                  Simulador de Pensamento Contrafactual
                </span>
                <span className="font-mono text-xs tabular-nums font-bold text-foreground">
                  Bem-estar no Pódio: {olympicSim.emotionalIndex}/100
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "GOLD", label: "1º · Ouro" },
                    { id: "SILVER", label: "2º · Prata" },
                    { id: "BRONZE", label: "3º · Bronze" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMedal(m.id)}
                    className={`min-h-[44px] px-3 rounded-xl border text-xs font-semibold transition-colors ${
                      selectedMedal === m.id
                        ? "bg-[#D96B16] border-[#D96B16] text-white"
                        : "bg-muted/35 border-border text-foreground hover:bg-muted"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {/* Animated Emotional Thermometer Bar */}
              <div className="space-y-1.5">
                <div className="h-3 rounded-full bg-muted overflow-hidden border border-border">
                  <motion.div
                    initial={false}
                    animate={{ width: `${olympicSim.emotionalIndex}%` }}
                    transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      olympicSim.emotionalIndex >= 80
                        ? "bg-[#0F766E]"
                        : "bg-[#D96B16]"
                    }`}
                  />
                </div>
                <p className="text-xs font-semibold text-foreground">{olympicSim.headline}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong>Lente mental:</strong> {olympicSim.counterfactualFrame}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-border/70">
                <button
                  type="button"
                  aria-pressed={reframingActive}
                  onClick={() => {
                    const next = !reframingActive;
                    setReframingActive(next);
                    if (next && selectedMedal === "SILVER") {
                      triggerAcademyCelebration({
                        variant: "alegria_cheer_card",
                        milestone: "neuro_insight",
                        title: "Ponto de Referência Recalibrado!",
                        subtitle: "Você transformou o 'quase ouro' em orgulho genuíno (+27 pts).",
                        contextLabel: "Medvec et al., 1995",
                      });
                    }
                  }}
                  className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
                    reframingActive
                      ? "bg-[#0F766E] border-[#0F766E] text-white"
                      : "bg-card border-border text-foreground hover:bg-muted"
                  }`}
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {reframingActive
                      ? "Recalibração Ativa (+Perspectiva)"
                      : "Ativar Recalibração de Ponto de Referência"}
                  </span>
                </button>
                <span className="text-[11px] text-muted-foreground max-w-xs">
                  {olympicSim.teenParallel}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 2: FEED COMPARISON & G.I. JOE FALLACY + EXPANDABLE 3-LOCKS CTA ─── */}
      {activeTab === "feed" && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-card border border-border overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[240px] bg-gradient-to-br from-slate-900 via-sky-950 to-amber-900/50">
              {!feedImgErr && (
                <img
                  src={cinemaFeedImg}
                  alt="Jovem no quarto olhando a luz azul do celular enquanto a luz natural quente da vizinhança entra pela janela"
                  referrerPolicy="no-referrer"
                  onError={() => setFeedImgErr(true)}
                  className="w-full h-full object-cover object-center"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent flex flex-col justify-end p-5 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-300 font-semibold">
                  Santos &amp; Gendler (2014) · Vogel et al. (2014)
                </p>
                <p className="font-editorial text-lg font-semibold leading-snug mt-0.5">
                  Por que saber que o feed tem filtro não basta (Falácia G.I. Joe)
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                  Simulador de Ponto de Referência Digital
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  Vida real: <strong className="text-foreground">{feedEval.scenario.actualLifeScore}/100</strong> · Percepção:{" "}
                  <strong className="text-[#0F766E] dark:text-[#5EEAD4]">
                    {feedEval.calibratedPerceivedScore}/100
                  </strong>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {FEED_CURATION_SCENARIOS.map((sc) => {
                  const selected = sc.id === feedScenarioId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setFeedScenarioId(sc.id)}
                      className={`min-h-[52px] p-3 rounded-xl border text-left text-xs font-semibold leading-snug transition-colors ${
                        selected
                          ? "bg-[#0F766E] border-[#0F766E] text-white"
                          : "bg-muted/30 border-border text-foreground hover:bg-muted"
                      }`}
                    >
                      {sc.label}
                    </button>
                  );
                })}
              </div>

              {/* Dual-Bar Reality vs Perceived Score */}
              <div className="rounded-xl bg-muted/35 dark:bg-slate-900/65 border border-border p-4 space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-xs tabular-nums">
                    <span className="text-muted-foreground">Sua vida real (constante)</span>
                    <span className="font-bold text-foreground">{feedEval.scenario.actualLifeScore}/100</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full bg-slate-500 dark:bg-slate-400"
                      style={{ width: `${feedEval.scenario.actualLifeScore}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-xs tabular-nums">
                    <span className="text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                      Como seu cérebro sente sua vida após o feed ({activeLocksCount}/3 travas)
                    </span>
                    <span className="font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                      {feedEval.calibratedPerceivedScore}/100
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: `${feedEval.calibratedPerceivedScore}%` }}
                      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.4 }}
                      className={`h-full ${
                        feedEval.calibratedPerceivedScore >= 72 ? "bg-[#0F766E]" : "bg-[#D96B16]"
                      }`}
                    />
                  </div>
                </div>

                <p className="text-xs text-foreground leading-relaxed">{feedEval.scenario.diagnosis}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{feedEval.gijoeWarning}</p>
              </div>

              {/* Expandable Instructional CTA Drawer */}
              <div className="space-y-3">
                <button
                  type="button"
                  aria-expanded={locksDrawerOpen}
                  onClick={() => setLocksDrawerOpen((o) => !o)}
                  className="w-full min-h-[46px] px-4 rounded-xl bg-foreground text-background text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition-opacity hover:opacity-90"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Abrir Protocolo de 3 Travas Ambientais (Anti-G.I. Joe)</span>
                  </span>
                  {locksDrawerOpen ? (
                    <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </button>

                {locksDrawerOpen && (
                  <div className="grid grid-cols-1 gap-2.5 pt-1">
                    {THREE_ENVIRONMENTAL_LOCKS.map((lock) => {
                      const active = !!activeLocks[lock.id];
                      return (
                        <button
                          key={lock.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleToggleLock(lock.id)}
                          className={`w-full p-4 rounded-xl border text-left transition-colors flex items-start justify-between gap-3 ${
                            active
                              ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground"
                              : "bg-muted/25 border-border text-foreground hover:bg-muted/50"
                          }`}
                        >
                          <div className="space-y-1">
                            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-bold">
                              {lock.step} · {active ? "Ativada (+9 pts calibração)" : "Toque para ativar"}
                            </p>
                            <p className="text-sm font-semibold text-foreground">{lock.title}</p>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              <strong>Ação real:</strong> {lock.action}
                            </p>
                            <p className="text-[11px] text-muted-foreground/90 leading-relaxed">
                              {lock.whyKnowingIsNotEnough}
                            </p>
                          </div>
                          <CheckCircle2
                            className={`w-5 h-5 shrink-0 mt-0.5 ${
                              active ? "text-[#0F766E] dark:text-[#5EEAD4]" : "opacity-25"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 3: 6 NEURO-FLASHCARDS (+25 XP) ─── */}
      {activeTab === "flashcards" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                Recuperação Ativa · 6 Neuro-Flashcards (+25 XP ao virar todos)
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Tente formular a resposta mentalmente antes de tocar no card para virar.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums font-semibold text-foreground">
              Virados: {flippedCount}/{ILLUSION_FLASHCARDS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {ILLUSION_FLASHCARDS.map((card) => {
              const isFlipped = !!flippedIds[card.id];
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleFlipCard(card.id)}
                  aria-pressed={isFlipped}
                  className={`min-h-[180px] p-5 rounded-2xl border text-left transition-colors flex flex-col justify-between gap-3 ${
                    isFlipped
                      ? "bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border-[#0F766E]"
                      : "bg-card border-border hover:border-foreground/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                    <span className="text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                      {card.category}
                    </span>
                    <span className="text-muted-foreground">
                      {isFlipped ? "Resposta ✓" : "Toque para virar"}
                    </span>
                  </div>
                  {!isFlipped ? (
                    <p className="font-editorial text-base font-semibold text-foreground leading-snug">
                      {card.front}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                        {card.back}
                      </p>
                      <p className="font-mono text-[10px] text-[#0F766E] dark:text-[#5EEAD4]">
                        Fonte: {card.scienceRef}
                      </p>
                    </div>
                  )}
                  <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>{isFlipped ? "Ver pergunta" : "Revelar explicação científica"}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── TAB 4: QUIZ RELÂMPAGO "DETECTOR DE VIESES" (+30 XP) + DOIs ─── */}
      {activeTab === "quiz" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                Quiz Relâmpago · Detector de Vieses (+30 XP)
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                5 dilemas do dia a dia baseados em Medvec (1995), Wilson &amp; Gilbert (2005) e Santos &amp; Gendler (2014).
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums font-bold text-foreground">
              Acertos: {quizCorrectCount}/{ILLUSION_QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="space-y-4">
            {ILLUSION_QUIZ_QUESTIONS.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-card border border-border p-4 sm:p-5 space-y-3"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    Dilema 0{qIdx + 1} · {q.studyRef}
                  </p>
                  <p className="font-editorial text-sm sm:text-base font-semibold text-foreground leading-snug">
                    {q.scenario}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = answered && optIdx === q.correctIndex;
                      const isWrong = answered && chosen === optIdx && optIdx !== q.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectQuizOption(q.id, optIdx, q.correctIndex)}
                          className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm leading-snug transition-colors flex items-start gap-2.5 ${
                            isCorrect
                              ? "bg-emerald-500/12 border-emerald-600 text-foreground font-medium"
                              : isWrong
                                ? "bg-rose-500/12 border-rose-600 text-foreground"
                                : "bg-muted/25 border-border hover:border-foreground/40 text-foreground"
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          ) : isWrong ? (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          ) : (
                            <span className="font-mono text-xs text-muted-foreground mt-0.5">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                          )}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                      <strong className="text-foreground">Por que funciona assim:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {quizFinished && (
            <div className="rounded-2xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-bold inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {archetype.badge} · {quizCorrectCount}/5 acertos · +30 XP
                  </span>
                </p>
                <h4 className="font-editorial text-lg font-semibold text-foreground">
                  {archetype.title}
                </h4>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {archetype.summary}
                </p>
                <p className="text-xs text-muted-foreground">{archetype.nextStep}</p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="min-h-[44px] px-3.5 rounded-xl border border-border bg-card text-xs font-semibold text-foreground hover:bg-muted"
                >
                  Refazer Quiz
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openGlobalAlegriaChat({
                      prompt: `Completei o Quiz Detector de Vieses do Museu de Ilusões com ${quizCorrectCount}/5 acertos (${archetype.title}). Como posso blindar meu ponto de referência contra comparações nas redes sociais nesta semana?`,
                    })
                  }
                  className="min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Debriefing com a AlegrIA</span>
                </button>
              </div>
            </div>
          )}

          {/* Verified Scientific References */}
          <div className="rounded-xl bg-muted/30 dark:bg-slate-900/50 border border-border p-4 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-foreground inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>Referências Científicas Verificadas do LAB 01</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {ILLUSION_VERIFIED_STUDIES.map((st) => (
                <div key={st.id} className="rounded-lg bg-card border border-border p-3 space-y-1">
                  <p className="font-semibold text-foreground">
                    {st.authors} ({st.year})
                  </p>
                  <p className="text-muted-foreground leading-snug">{st.title} · {st.journal}</p>
                  {st.doi && (
                    <p className="font-mono text-[10px] text-[#0F766E] dark:text-[#5EEAD4]">
                      DOI: {st.doi}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
