import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Award,
  Bell,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Layers,
  MessageCircle,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from "lucide-react";
import cinemaTabsImg from "@/assets/images/cinema_attention_tabs_1795879824070.jpg";
import cinemaFlowImg from "@/assets/images/cinema_attention_flow_1795879824263.jpg";
import {
  ATTENTION_FLASHCARDS,
  ATTENTION_QUIZ_QUESTIONS,
  ATTENTION_VERIFIED_STUDIES,
  EXPERIENCE_SAMPLING_BEEPS,
  SCIENCE_2010_WANDERING_BASELINE,
  computeAttentionRadarTelemetry,
  evaluateAttentionQuizArchetype,
  evaluateFlowQuadrant,
  summarizeExperienceSampling,
  type BeepChoice,
} from "@/lib/youth-academy/attentionRadarEngine";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";

type LabTab = "radar" | "presence" | "flashcards" | "quiz";

const ANCHOR_SECONDS_TOTAL = 60;

/**
 * LAB 07 · Radar de Presença & Laboratório da Mente que Divaga (Pilar E).
 * Cinematographic 4-tab GameLab upgrading MindWanderingSimulation.
 */
export default function AttentionRadarLab() {
  const prefersReducedMotion = useReducedMotion();
  const { completeQuest } = useYouthAcademy();

  const [activeTab, setActiveTab] = useState<LabTab>("radar");

  // Tab 1: Live Attention Radar + 4-Beep Experience Sampling + DMN Drawer
  const [notificationsPerHour, setNotificationsPerHour] = useState(11);
  const [openTabs, setOpenTabs] = useState(6);
  const [anchorMin, setAnchorMin] = useState(4);
  const [beepAnswers, setBeepAnswers] = useState<Record<string, BeepChoice>>({});
  const [dmnDrawerOpen, setDmnDrawerOpen] = useState(false);
  const [tabsImgErr, setTabsImgErr] = useState(false);

  // Tab 2: Presence Academy (Timed 60s Sensory Anchor 3-2-1 + Flow Quadrant Map)
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(ANCHOR_SECONDS_TOTAL);
  const [anchorDone, setAnchorDone] = useState(false);
  const [challengeLvl, setChallengeLvl] = useState(7);
  const [skillLvl, setSkillLvl] = useState(7);
  const [flowImgErr, setFlowImgErr] = useState(false);

  // Tab 3: 6 Neuro-Flashcards (+25 XP)
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [flashcardsClaimed, setFlashcardsClaimed] = useState(false);

  // Tab 4: 5-Question Quiz (+30 XP)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizClaimed, setQuizClaimed] = useState(false);

  const telemetry = useMemo(
    () => computeAttentionRadarTelemetry(notificationsPerHour, openTabs, anchorMin),
    [notificationsPerHour, openTabs, anchorMin],
  );
  const beepSummary = useMemo(() => summarizeExperienceSampling(beepAnswers), [beepAnswers]);
  const flowEval = useMemo(
    () => evaluateFlowQuadrant(challengeLvl, skillLvl),
    [challengeLvl, skillLvl],
  );

  // Timed 60s Sensory Anchor 3-2-1 countdown
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setTimerRunning(false);
          setAnchorDone(true);
          completeQuest("lab07-sensory-anchor-60s", "attention-mindfulness", 20);
          triggerAcademyCelebration({
            variant: "alegria_cheer_card",
            milestone: "mission_complete",
            title: "Âncora 3-2-1 Concluída!",
            subtitle: "60 segundos de presença real completados — sua DMN desacelerou.",
            xpLabel: "+20 XP",
            contextLabel: "LAB 07 · Pilar E",
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, completeQuest]);

  const flippedCount = Object.values(flippedIds).filter(Boolean).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const quizCorrectCount = ATTENTION_QUIZ_QUESTIONS.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const quizFinished = quizAnsweredCount === ATTENTION_QUIZ_QUESTIONS.length;
  const archetype = useMemo(
    () => evaluateAttentionQuizArchetype(quizCorrectCount, ATTENTION_QUIZ_QUESTIONS.length),
    [quizCorrectCount],
  );

  const handleBeepSelect = (beepId: string, choice: BeepChoice) => {
    setBeepAnswers((prev) => {
      const next = { ...prev, [beepId]: choice };
      if (
        Object.keys(next).length === EXPERIENCE_SAMPLING_BEEPS.length &&
        Object.keys(prev).length < EXPERIENCE_SAMPLING_BEEPS.length
      ) {
        triggerAcademyCelebration({
          variant: "constellation_ripple",
          milestone: "neuro_insight",
          title: "Amostragem de Experiência Completa!",
          subtitle: "Você simulou o método Track Your Happiness da Science (2010).",
          contextLabel: "LAB 07 · Radar de Presença",
        });
      }
      return next;
    });
  };

  const handleCompleteAnchorNow = () => {
    setTimerRunning(false);
    setSecondsLeft(0);
    if (!anchorDone) {
      setAnchorDone(true);
      completeQuest("lab07-sensory-anchor-60s", "attention-mindfulness", 20);
      triggerAcademyCelebration({
        variant: "alegria_cheer_card",
        milestone: "mission_complete",
        title: "Âncora 3-2-1 Registrada!",
        subtitle: "Você praticou o retorno gentil ao agora com os sentidos.",
        xpLabel: "+20 XP",
        contextLabel: "LAB 07 · Pilar E",
      });
    }
  };

  const handleFlipCard = (cardId: string) => {
    setFlippedIds((prev) => {
      const next = { ...prev, [cardId]: !prev[cardId] };
      const count = Object.values(next).filter(Boolean).length;
      if (count === ATTENTION_FLASHCARDS.length && !flashcardsClaimed) {
        setFlashcardsClaimed(true);
        completeQuest("lab07-attention-flashcards", "attention-mindfulness", 25);
        triggerAcademyCelebration({
          variant: "constellation_ripple",
          milestone: "flashcards_mastery",
          title: "6/6 Flashcards de Atenção Dominados!",
          subtitle: "Você fixou Science 2010, custo de alternância (Mark 2008) e Flow.",
          xpLabel: "+25 XP",
          contextLabel: "LAB 07 · Pilar E",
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
    const nextCorrect = ATTENTION_QUIZ_QUESTIONS.reduce(
      (acc, q) => (next[q.id] === q.correctIndex ? acc + 1 : acc),
      0,
    );

    if (nextAnswered === ATTENTION_QUIZ_QUESTIONS.length && !quizClaimed) {
      setQuizClaimed(true);
      completeQuest("lab07-attention-quiz", "attention-mindfulness", 30);
      triggerAcademyCelebration({
        variant: nextCorrect >= 4 ? "spotlight_ovation" : "confetti_burst",
        milestone: "quiz_mastery",
        title:
          nextCorrect === ATTENTION_QUIZ_QUESTIONS.length
            ? "Gabaritou: Piloto da Própria Mente!"
            : `Quiz de Atenção Concluído (${nextCorrect}/5)!`,
        subtitle: "Atenção treinada e calibrada com evidências de neurociência.",
        xpLabel: "+30 XP",
        contextLabel: "LAB 07 · Pilar E",
      });
    } else if (isRight) {
      triggerAcademyCelebration({
        milestone: "correct_answer",
        title: "Presença cirúrgica!",
        subtitle: "Resposta certa sobre atenção, Flow e Rede de Modo Padrão.",
        contextLabel: "Piloto ou Passageiro?",
      });
    }
  };

  // Current 3-2-1 phase prompt during 60s Sensory Anchor
  const anchorPhase =
    secondsLeft > 40
      ? "Passo 3 (20s): Perceba 3 sons distintos ao seu redor agora, sem rotulá-los."
      : secondsLeft > 20
        ? "Passo 2 (20s): Sinta 2 pontos físicos de apoio (pés no chão, costas na cadeira)."
        : secondsLeft > 0
          ? "Passo 1 (20s): Faça 1 expiração longa e gentil (4s inspira → 6s solta)."
          : "Ciclo 3-2-1 completo! Note como o ritmo mental ficou mais nítido.";

  const orbitDuration = Math.max(2.6, 11 / telemetry.particleOrbitSpeed);
  const distractionParticles = [
    { id: "p1", label: "Notif.", radius: 52, angle: 18, color: "#D96B16" },
    { id: "p2", label: "Feed", radius: 72, angle: 112, color: "#F59E0B" },
    { id: "p3", label: "Prova", radius: 64, angle: 215, color: "#0EA5E9" },
    { id: "p4", label: "Abas", radius: 80, angle: 305, color: "#F43F5E" },
  ];

  const tabs: Array<{ id: LabTab; label: string; Icon: typeof Brain }> = [
    { id: "radar", label: "1. Radar & Bipes", Icon: Brain },
    { id: "presence", label: "2. Âncora & Flow", Icon: Compass },
    { id: "flashcards", label: `3. Flashcards (${flippedCount}/6)`, Icon: Layers },
    { id: "quiz", label: `4. Quiz (${quizAnsweredCount}/5)`, Icon: Trophy },
  ];

  return (
    <div className="space-y-6">
      {/* 4-Tab Bar */}
      <div
        role="tablist"
        aria-label="Etapas do Radar de Presença e Laboratório da Mente que Divaga"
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

      {/* ─── TAB 1: LIVE ATTENTION RADAR + 4-BEEP EXPERIENCE SAMPLING ─── */}
      {activeTab === "radar" && (
        <div className="space-y-6">
          {/* Cinematographic Header Card + Animated SVG Attentional Field */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl bg-muted/35 dark:bg-slate-900/70 border border-border p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-foreground inline-flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                  <span>Campo Atencional ao Vivo</span>
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  Referência Science (2010): {SCIENCE_2010_WANDERING_BASELINE}%
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                {/* Animated SVG Attentional Orbit Radar */}
                <div className="sm:col-span-6 flex items-center justify-center">
                  <svg
                    viewBox="0 0 210 210"
                    className="w-full max-w-[210px] h-auto"
                    role="img"
                    aria-label={`Radar de presença mental mostrando ${telemetry.presenceIndex}% de presença e partículas de distração em órbita`}
                  >
                    <circle cx="105" cy="105" r="88" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="4 4" />
                    <circle cx="105" cy="105" r="62" fill="none" stroke="currentColor" strokeOpacity="0.18" />
                    <circle
                      cx="105"
                      cy="105"
                      r={24 + (telemetry.presenceIndex / 100) * 18}
                      fill={telemetry.tone === "flow" ? "#0F766E" : telemetry.tone === "balanced" ? "#0284C7" : "#D96B16"}
                      fillOpacity="0.18"
                    />
                    <circle
                      cx="105"
                      cy="105"
                      r="20"
                      fill={telemetry.tone === "flow" ? "#0F766E" : telemetry.tone === "balanced" ? "#0284C7" : "#D96B16"}
                    />
                    <text x="105" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
                      {telemetry.presenceIndex}%
                    </text>

                    {/* Orbiting distraction particles speed up with wanderingPercent */}
                    <motion.g
                      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : { repeat: Infinity, duration: orbitDuration, ease: "linear" }
                      }
                      style={{ transformOrigin: "105px 105px" }}
                    >
                      {distractionParticles.map((pt, idx) => {
                        const visible = idx < Math.max(1, Math.ceil(openTabs / 3));
                        if (!visible) return null;
                        const rad = (pt.angle * Math.PI) / 180;
                        const cx = 105 + Math.cos(rad) * pt.radius;
                        const cy = 105 + Math.sin(rad) * pt.radius;
                        return (
                          <g key={pt.id}>
                            <circle cx={cx} cy={cy} r="6.5" fill={pt.color} />
                          </g>
                        );
                      })}
                    </motion.g>
                  </svg>
                </div>

                {/* Live Telemetry Readouts */}
                <div className="sm:col-span-6 space-y-2.5">
                  <div className="rounded-xl bg-card border border-border p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                      Divagação Estimada
                    </p>
                    <p className="font-mono text-2xl font-bold tabular-nums text-[#D96B16] dark:text-[#FBBF24]">
                      {telemetry.wanderingPercent}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-card border border-border p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                      Pedágio de Retomada (Mark, 2008)
                    </p>
                    <p className="font-mono text-2xl font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                      ~{telemetry.recoveryTaxMinutesPerHour} min/h
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-card border border-border p-4 space-y-1">
                <p className="text-xs sm:text-sm font-semibold text-foreground">{telemetry.stateTitle}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{telemetry.stateSummary}</p>
              </div>
            </div>

            {/* Sliders + Cinema Still A */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="relative h-44 rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-slate-800 via-sky-950 to-slate-900">
                {!tabsImgErr && (
                  <img
                    src={cinemaTabsImg}
                    alt="Estudante olhando pela janela em dia chuvoso enquanto o celular ilumina o caderno aberto"
                    referrerPolicy="no-referrer"
                    onError={() => setTabsImgErr(true)}
                    className="w-full h-full object-cover object-center"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white">
                  <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-amber-300 font-semibold">
                    Killingsworth &amp; Gilbert (2010 · Science)
                  </p>
                  <p className="font-editorial text-sm font-semibold">
                    46,9% do tempo estamos fora do momento presente
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-card border border-border p-4 space-y-3.5">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <label htmlFor="lab07-notif">Notificações / checagens por hora</label>
                    <span className="font-mono tabular-nums">{notificationsPerHour}x/h</span>
                  </div>
                  <input
                    id="lab07-notif"
                    type="range"
                    min={0}
                    max={24}
                    value={notificationsPerHour}
                    onChange={(e) => setNotificationsPerHour(Number(e.target.value))}
                    className="w-full accent-[#D96B16] h-2 rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <label htmlFor="lab07-tabs">Abas / tarefas abertas ao mesmo tempo</label>
                    <span className="font-mono tabular-nums">{openTabs} abas</span>
                  </div>
                  <input
                    id="lab07-tabs"
                    type="range"
                    min={1}
                    max={12}
                    value={openTabs}
                    onChange={(e) => setOpenTabs(Number(e.target.value))}
                    className="w-full accent-[#0284C7] h-2 rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <label htmlFor="lab07-anchor">Âncora consciente (respiração / foco)</label>
                    <span className="font-mono tabular-nums">{anchorMin} min/dia</span>
                  </div>
                  <input
                    id="lab07-anchor"
                    type="range"
                    min={0}
                    max={20}
                    value={anchorMin}
                    onChange={(e) => setAnchorMin(Number(e.target.value))}
                    className="w-full accent-[#0F766E] h-2 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4-Beep Experience Sampling Simulator */}
          <div className="rounded-2xl bg-card border border-border p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Simulador de 4 Bipes · Experience Sampling (Science 2010)</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Responda com sinceridade como funciona um dia típico seu para comparar com os 46,9% da pesquisa.
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums font-bold text-foreground">
                {beepSummary.completedCount}/4 bipes · Seu índice: {beepSummary.userWanderingPercent}%
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {EXPERIENCE_SAMPLING_BEEPS.map((beep) => {
                const selected = beepAnswers[beep.id];
                return (
                  <div
                    key={beep.id}
                    className="rounded-xl bg-muted/25 border border-border p-4 space-y-2.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                      {beep.timeLabel}
                    </p>
                    <p className="text-xs font-semibold text-foreground">{beep.situation}</p>
                    <p className="text-xs text-muted-foreground">{beep.question}</p>
                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      {(
                        [
                          { id: "PRESENT", label: "Presente" },
                          { id: "WANDERING_PLEASANT", label: "Viajando (bom)" },
                          { id: "WANDERING_WORRY", label: "Preocupado" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleBeepSelect(beep.id, opt.id)}
                          className={`min-h-[38px] px-2 rounded-lg border text-[11px] font-semibold transition-colors ${
                            selected === opt.id
                              ? opt.id === "PRESENT"
                                ? "bg-[#0F766E] border-[#0F766E] text-white"
                                : "bg-[#D96B16] border-[#D96B16] text-white"
                              : "bg-card border-border text-foreground hover:bg-muted"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-muted/40 dark:bg-slate-900/60 border border-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-foreground leading-relaxed">{beepSummary.verdict}</p>
              <button
                type="button"
                aria-expanded={dmnDrawerOpen}
                onClick={() => setDmnDrawerOpen((o) => !o)}
                className="min-h-[42px] px-3.5 rounded-xl bg-foreground text-background text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <span>Entenda a Rede de Modo Padrão (DMN)</span>
                {dmnDrawerOpen ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {dmnDrawerOpen && (
              <div className="rounded-xl bg-card border border-border p-4 space-y-2 text-xs text-muted-foreground leading-relaxed">
                <p className="font-semibold text-foreground">
                  O que a neurociência descobre sobre a DMN (Smallwood &amp; Schooler, 2015):
                </p>
                <p>
                  Quando você não está focado em uma ação externa, o cérebro aciona a{" "}
                  <strong className="text-foreground">Default Mode Network (DMN)</strong> — um simulador interno
                  de passado, futuro e julgamento social. Ela é incrível para criatividade intencional, mas quando
                  dispara sem controle vira ruminação e derruba seu bem-estar.
                </p>
                <p>
                  <strong className="text-foreground">A boa notícia:</strong> basta redirecionar os sentidos por
                  60 segundos (Âncora 3-2-1 na Aba 2) ou entrar em Flow para acalmar a DMN naturalmente.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── TAB 2: PRESENCE ACADEMY (60s ANCHOR 3-2-1 + FLOW QUADRANT MAP) ─── */}
      {activeTab === "presence" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Timed 60s Sensory Anchor 3-2-1 */}
            <div className="lg:col-span-6 rounded-2xl bg-card border border-border p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center gap-1.5">
                    <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Academia de Presença · Âncora 3-2-1 (+20 XP)</span>
                  </span>
                  <span className="font-mono text-lg font-bold tabular-nums text-foreground">
                    00:{String(secondsLeft).padStart(2, "0")}
                  </span>
                </div>
                <p className="font-editorial text-lg font-semibold text-foreground leading-snug">
                  Retorne do piloto automático em 60 segundos reais
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">{anchorPhase}</p>
              </div>

              <div className="h-2.5 rounded-full bg-muted overflow-hidden border border-border">
                <div
                  className="h-full bg-[#0F766E] transition-all duration-500"
                  style={{
                    width: `${((ANCHOR_SECONDS_TOTAL - secondsLeft) / ANCHOR_SECONDS_TOTAL) * 100}%`,
                  }}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(ANCHOR_SECONDS_TOTAL);
                    setTimerRunning((r) => !r);
                  }}
                  className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{timerRunning ? "Pausar cronômetro" : "Iniciar 60s guiados"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCompleteAnchorNow}
                  className="min-h-[44px] px-3.5 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground"
                >
                  {anchorDone ? "Prática Concluída ✓" : "Já fiz agora (+20 XP)"}
                </button>
              </div>
            </div>

            {/* Cinema Still B: Deep Flow State */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-border min-h-[240px] bg-gradient-to-br from-amber-900/50 via-slate-900 to-teal-950">
              {!flowImgErr && (
                <img
                  src={cinemaFlowImg}
                  alt="Estudante completamente absorvida desenhando ilustrações botânicas sob luz natural de estúdio"
                  referrerPolicy="no-referrer"
                  onError={() => setFlowImgErr(true)}
                  className="w-full h-full object-cover object-center"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent flex flex-col justify-end p-5 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-300 font-semibold">
                  Mihaly Csikszentmihalyi (1990) · Pilar E
                </p>
                <p className="font-editorial text-lg font-semibold leading-snug mt-0.5">
                  Flow: quando a atenção mergulha sem esforço e a DMN silencia
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Csikszentmihalyi Challenge × Skill Flow Quadrant Map */}
          <div className="rounded-2xl bg-card border border-border p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6">
              <svg
                viewBox="0 0 260 220"
                className="w-full max-w-[300px] mx-auto h-auto"
                role="img"
                aria-label={`Mapa de quadrantes do Flow: ${flowEval.label}`}
              >
                {/* Flow diagonal channel */}
                <polygon
                  points="36,184 196,24 236,24 236,64 76,184"
                  fill="#0F766E"
                  fillOpacity="0.16"
                />
                {/* Axes */}
                <line x1="36" y1="184" x2="238" y2="184" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
                <line x1="36" y1="184" x2="36" y2="20" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
                <text x="136" y="206" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.7">
                  HABILIDADE (1 → 10)
                </text>
                <text
                  x="14"
                  y="104"
                  textAnchor="middle"
                  fontSize="10"
                  fill="currentColor"
                  opacity="0.7"
                  transform="rotate(-90 14 104)"
                >
                  DESAFIO (1 → 10)
                </text>
                <text x="80" y="54" fontSize="10" fill="#D96B16" fontWeight="700">
                  ANSIEDADE
                </text>
                <text x="172" y="160" fontSize="10" fill="#0284C7" fontWeight="700">
                  TÉDIO
                </text>
                <text x="150" y="76" fontSize="10" fill="#0F766E" fontWeight="700">
                  CANAL DO FLOW
                </text>
                {/* Live point */}
                <circle
                  cx={36 + ((skillLvl - 1) / 9) * 194}
                  cy={184 - ((challengeLvl - 1) / 9) * 154}
                  r="8"
                  fill={flowEval.colorHex}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] font-bold" style={{ color: flowEval.colorHex }}>
                  {flowEval.label}
                </p>
                <h4 className="font-editorial text-lg font-semibold text-foreground">
                  {flowEval.headline}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{flowEval.guidance}</p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <label htmlFor="lab07-challenge">Nível de desafio da tarefa</label>
                    <span className="font-mono tabular-nums">{challengeLvl}/10</span>
                  </div>
                  <input
                    id="lab07-challenge"
                    type="range"
                    min={1}
                    max={10}
                    value={challengeLvl}
                    onChange={(e) => setChallengeLvl(Number(e.target.value))}
                    className="w-full accent-[#D96B16] h-2 rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <label htmlFor="lab07-skill">Sua habilidade atual na tarefa</label>
                    <span className="font-mono tabular-nums">{skillLvl}/10</span>
                  </div>
                  <input
                    id="lab07-skill"
                    type="range"
                    min={1}
                    max={10}
                    value={skillLvl}
                    onChange={(e) => setSkillLvl(Number(e.target.value))}
                    className="w-full accent-[#0F766E] h-2 rounded-lg cursor-pointer"
                  />
                </div>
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
                Revise Science (2010), Mark et al. (2008), DMN e Csikszentmihalyi (1990).
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums font-semibold text-foreground">
              Virados: {flippedCount}/{ATTENTION_FLASHCARDS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {ATTENTION_FLASHCARDS.map((card) => {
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
                      <p className="text-xs sm:text-sm text-foreground leading-relaxed">{card.back}</p>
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

      {/* ─── TAB 4: QUIZ RELÂMPAGO "PILOTO OU PASSAGEIRO?" (+30 XP) ─── */}
      {activeTab === "quiz" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                Quiz Relâmpago · Piloto ou Passageiro? (+30 XP)
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                5 cenários reais de foco, interrupções digitais, Flow e atenção plena.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums font-bold text-foreground">
              Acertos: {quizCorrectCount}/{ATTENTION_QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="space-y-4">
            {ATTENTION_QUIZ_QUESTIONS.map((q, qIdx) => {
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
                      prompt: `Completei o Radar de Presença (LAB 07) com ${quizCorrectCount}/5 no quiz (${archetype.title}). Me ajude a montar um bloco de estudo de 25 min sem interrupções usando a Âncora 3-2-1 e o Canal do Flow?`,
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

          {/* Verified Studies */}
          <div className="rounded-xl bg-muted/30 dark:bg-slate-900/50 border border-border p-4 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-foreground inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>Referências Científicas Verificadas do LAB 07</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {ATTENTION_VERIFIED_STUDIES.map((st) => (
                <div key={st.id} className="rounded-lg bg-card border border-border p-3 space-y-1">
                  <p className="font-semibold text-foreground">
                    {st.authors} ({st.year})
                  </p>
                  <p className="text-muted-foreground leading-snug">
                    {st.title} · {st.journal}
                  </p>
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
