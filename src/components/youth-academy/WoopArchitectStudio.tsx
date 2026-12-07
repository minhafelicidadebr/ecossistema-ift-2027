import { useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  MessageCircle,
  RotateCcw,
  Save,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  XCircle,
} from "lucide-react";
import cinemaDominoImg from "@/assets/images/cinema_woop_domino_1795879827302.jpg";
import cinemaFinishImg from "@/assets/images/cinema_woop_finish_1795879827576.jpg";
import {
  ENVIRONMENT_FRICTION_OPTIONS,
  WOOP_FLASHCARDS,
  WOOP_QUIZ_QUESTIONS,
  WOOP_TEEN_PRESETS,
  WOOP_VERIFIED_STUDIES,
  evaluateWoopCardStrength,
  evaluateWoopQuizArchetype,
  simulateWoopDominoTrajectory,
  type WoopArchitectureConfig,
} from "@/lib/youth-academy/woopStudioEngine";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";

type LabTab = "comparator" | "builder" | "flashcards" | "quiz";

const WOOP_STORAGE_KEY = "mf_lab08_woop_card_v1";

function buildCurvePath(values: number[]): string {
  const xStart = 40;
  const xStep = 86;
  const yBase = 178;
  const yScale = 1.5;
  return values
    .map((v, idx) => `${idx === 0 ? "M" : "L"} ${xStart + idx * xStep} ${(yBase - v * yScale).toFixed(1)}`)
    .join(" ");
}

/**
 * LAB 08 · Estúdio Arquiteto WOOP & Engenharia SE-ENTÃO (Pilar A).
 * Cinematographic 4-tab GameLab upgrading WoopArchitectureSimulation.
 */
export default function WoopArchitectStudio() {
  const { completeQuest } = useYouthAcademy();

  const [activeTab, setActiveTab] = useState<LabTab>("comparator");

  // Tab 1: 21-Day 3-Curve Comparator + 5-Piece Domino Cascade + Expandable CTA
  const [cfg, setCfg] = useState<WoopArchitectureConfig>({
    clearWish: true,
    visualizedOutcome: true,
    namedObstacle: true,
    ifThenPlan: false,
    environmentNudge: false,
  });
  const [fantasyDrawerOpen, setFantasyDrawerOpen] = useState(false);
  const [dominoImgErr, setDominoImgErr] = useState(false);

  // Tab 2: 4-Step WOOP Card Wizard + Friction Designer (localStorage persisted)
  const [wish, setWish] = useState(WOOP_TEEN_PRESETS[0].wish);
  const [outcome, setOutcome] = useState(WOOP_TEEN_PRESETS[0].outcome);
  const [obstacle, setObstacle] = useState(WOOP_TEEN_PRESETS[0].obstacle);
  const [ifCue, setIfCue] = useState(WOOP_TEEN_PRESETS[0].ifCue);
  const [thenAction, setThenAction] = useState(WOOP_TEEN_PRESETS[0].thenAction);
  const [selectedFrictions, setSelectedFrictions] = useState<string[]>([
    ENVIRONMENT_FRICTION_OPTIONS[0].id,
  ]);
  const [cardSaved, setCardSaved] = useState(false);
  const [finishImgErr, setFinishImgErr] = useState(false);

  // Tab 3: 6 Neuro-Flashcards (+25 XP)
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [flashcardsClaimed, setFlashcardsClaimed] = useState(false);

  // Tab 4: 5-Question Quiz (+30 XP)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizClaimed, setQuizClaimed] = useState(false);

  // Hydrate saved WOOP card from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WOOP_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        wish?: string;
        outcome?: string;
        obstacle?: string;
        ifCue?: string;
        thenAction?: string;
        selectedFrictions?: string[];
      };
      if (parsed.wish) setWish(parsed.wish);
      if (parsed.outcome) setOutcome(parsed.outcome);
      if (parsed.obstacle) setObstacle(parsed.obstacle);
      if (parsed.ifCue) setIfCue(parsed.ifCue);
      if (parsed.thenAction) setThenAction(parsed.thenAction);
      if (Array.isArray(parsed.selectedFrictions)) setSelectedFrictions(parsed.selectedFrictions);
      setCardSaved(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  const dominoSim = useMemo(() => simulateWoopDominoTrajectory(cfg), [cfg]);
  const cardEval = useMemo(
    () => evaluateWoopCardStrength(wish, outcome, obstacle, ifCue, thenAction, selectedFrictions),
    [wish, outcome, obstacle, ifCue, thenAction, selectedFrictions],
  );

  const fantasyPath = useMemo(
    () => buildCurvePath(dominoSim.trajectory.map((p) => p.pureFantasy)),
    [dominoSim.trajectory],
  );
  const willpowerPath = useMemo(
    () => buildCurvePath(dominoSim.trajectory.map((p) => p.willpowerOnly)),
    [dominoSim.trajectory],
  );
  const woopPath = useMemo(
    () => buildCurvePath(dominoSim.trajectory.map((p) => p.userWoopArchitecture)),
    [dominoSim.trajectory],
  );

  const flippedCount = Object.values(flippedIds).filter(Boolean).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const quizCorrectCount = WOOP_QUIZ_QUESTIONS.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const quizFinished = quizAnsweredCount === WOOP_QUIZ_QUESTIONS.length;
  const archetype = useMemo(
    () => evaluateWoopQuizArchetype(quizCorrectCount, WOOP_QUIZ_QUESTIONS.length),
    [quizCorrectCount],
  );

  const handleToggleDomino = (key: keyof WoopArchitectureConfig) => {
    setCfg((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      const allFive = Object.values(next).every(Boolean);
      if (allFive && !Object.values(prev).every(Boolean)) {
        triggerAcademyCelebration({
          variant: "confetti_burst",
          milestone: "neuro_insight",
          title: "5/5 Dominós WOOP Alinhados!",
          subtitle: "Sua arquitetura saltou para 90% de constância estimada — muito acima da fantasia pura.",
          contextLabel: "LAB 08 · Pilar A",
        });
      }
      return next;
    });
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = WOOP_TEEN_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setWish(preset.wish);
    setOutcome(preset.outcome);
    setObstacle(preset.obstacle);
    setIfCue(preset.ifCue);
    setThenAction(preset.thenAction);
    setCardSaved(false);
  };

  const handleSaveWoopCard = () => {
    if (!cardEval.isComplete) return;
    try {
      window.localStorage.setItem(
        WOOP_STORAGE_KEY,
        JSON.stringify({ wish, outcome, obstacle, ifCue, thenAction, selectedFrictions }),
      );
    } catch {
      // ignore quota error
    }
    setCardSaved(true);
    completeQuest("lab08-woop-mission-card", "woop-habits", 25);
    triggerAcademyCelebration({
      variant: "alegria_cheer_card",
      milestone: "mission_complete",
      title: "Cartão WOOP Salvo com Sucesso!",
      subtitle: "Seu gatilho SE-ENTÃO está pronto para rodar no piloto automático esta semana.",
      xpLabel: "+25 XP",
      contextLabel: "LAB 08 · Arquiteto WOOP",
    });
  };

  const handleFlipCard = (cardId: string) => {
    setFlippedIds((prev) => {
      const next = { ...prev, [cardId]: !prev[cardId] };
      const count = Object.values(next).filter(Boolean).length;
      if (count === WOOP_FLASHCARDS.length && !flashcardsClaimed) {
        setFlashcardsClaimed(true);
        completeQuest("lab08-woop-flashcards", "woop-habits", 25);
        triggerAcademyCelebration({
          variant: "constellation_ripple",
          milestone: "flashcards_mastery",
          title: "6/6 Flashcards WOOP Dominados!",
          subtitle: "Oettingen (2014), Gollwitzer (d=0,65), Wood & Neal (2007) e Lally (66 dias) na ponta da língua!",
          xpLabel: "+25 XP",
          contextLabel: "LAB 08 · Pilar A",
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
    const nextCorrect = WOOP_QUIZ_QUESTIONS.reduce(
      (acc, q) => (next[q.id] === q.correctIndex ? acc + 1 : acc),
      0,
    );

    if (nextAnswered === WOOP_QUIZ_QUESTIONS.length && !quizClaimed) {
      setQuizClaimed(true);
      completeQuest("lab08-woop-quiz", "woop-habits", 30);
      triggerAcademyCelebration({
        variant: nextCorrect >= 4 ? "spotlight_ovation" : "confetti_burst",
        milestone: "quiz_mastery",
        title:
          nextCorrect === WOOP_QUIZ_QUESTIONS.length
            ? "Gabaritou: Arquiteto(a) de Constância!"
            : `Quiz WOOP Concluído (${nextCorrect}/5)!`,
        subtitle: "Você domina Contraste Mental, SE-ENTÃO e Engenharia de Ambiente.",
        xpLabel: "+30 XP",
        contextLabel: "LAB 08 · Pilar A",
      });
    } else if (isRight) {
      triggerAcademyCelebration({
        milestone: "correct_answer",
        title: "Jogada de mestre!",
        subtitle: "Engenharia comportamental aplicada com precisão científica.",
        contextLabel: "Arquiteto de Constância",
      });
    }
  };

  const dominoItems: Array<{
    key: keyof WoopArchitectureConfig;
    letter: string;
    label: string;
    boost: string;
  }> = [
    { key: "clearWish", letter: "W", label: "Wish · Desejo específico e desafiador", boost: "+10%" },
    { key: "visualizedOutcome", letter: "O", label: "Outcome · Melhor resultado sentido", boost: "+8%" },
    { key: "namedObstacle", letter: "O", label: "Obstacle · Obstáculo interno real nomeado", boost: "+18%" },
    { key: "ifThenPlan", letter: "P", label: "Plan · Plano automático SE-ENTÃO (d=0,65)", boost: "+24%" },
    { key: "environmentNudge", letter: "+", label: "Ambiente · Fricção reduzida na mesa", boost: "+14%" },
  ];

  const tabs: Array<{ id: LabTab; label: string; Icon: typeof Target }> = [
    { id: "comparator", label: "1. Fantasia × WOOP", Icon: TrendingUp },
    { id: "builder", label: "2. Cartão WOOP", Icon: Target },
    { id: "flashcards", label: `3. Flashcards (${flippedCount}/6)`, Icon: Layers },
    { id: "quiz", label: `4. Quiz (${quizAnsweredCount}/5)`, Icon: Trophy },
  ];

  return (
    <div className="space-y-6">
      {/* 4-Tab Bar */}
      <div
        role="tablist"
        aria-label="Etapas do Estúdio Arquiteto WOOP e Engenharia SE-ENTÃO"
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

      {/* ─── TAB 1: 21-DAY 3-CURVE COMPARATOR + 5-PIECE DOMINO CASCADE ─── */}
      {activeTab === "comparator" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* SVG 21-Day Comparative Curve */}
            <div className="lg:col-span-7 rounded-2xl bg-muted/35 dark:bg-slate-900/70 border border-border p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-foreground">
                  Curva de Constância em 21 Dias (vs. Fantasia Pura)
                </span>
                <span className="font-mono text-xl font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                  {dominoSim.day21Probability}%{" "}
                  <span className="text-xs text-[#D96B16] dark:text-[#FBBF24]">
                    ({dominoSim.gainOverFantasy >= 0 ? "+" : ""}
                    {dominoSim.gainOverFantasy} pts)
                  </span>
                </span>
              </div>

              <svg
                viewBox="0 0 420 202"
                className="w-full h-auto"
                role="img"
                aria-label={`Curva comparando Fantasia Pura (${dominoSim.fantasyDay21}%) com sua arquitetura WOOP (${dominoSim.day21Probability}%) ao longo de 21 dias`}
              >
                {[25, 50, 75, 100].map((v) => (
                  <g key={v}>
                    <line
                      x1="34"
                      y1={178 - v * 1.5}
                      x2="400"
                      y2={178 - v * 1.5}
                      stroke="currentColor"
                      strokeOpacity="0.1"
                    />
                    <text x="4" y={182 - v * 1.5} fontSize="10" fill="currentColor" opacity="0.55">
                      {v}%
                    </text>
                  </g>
                ))}

                {/* Pure Fantasy baseline (Ghost Trail) */}
                <path
                  d={fantasyPath}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
                {/* Willpower only baseline */}
                <path
                  d={willpowerPath}
                  fill="none"
                  stroke="#D96B16"
                  strokeOpacity="0.55"
                  strokeWidth="2.5"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                />
                {/* User active WOOP architecture curve */}
                <path
                  d={woopPath}
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {dominoSim.trajectory.map((pt, idx) => {
                  const x = 40 + idx * 86;
                  return (
                    <g key={pt.label}>
                      <circle cx={x} cy={178 - pt.userWoopArchitecture * 1.5} r="5" fill="#0F766E" />
                      <text x={x} y="196" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.72">
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-slate-400 inline-block" /> Fantasia pura ({dominoSim.fantasyDay21}%)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#D96B16] inline-block" /> Só força de vontade (34%)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1 bg-[#0F766E] rounded inline-block" /> Sua arquitetura ({dominoSim.day21Probability}%)
                </span>
              </div>

              <div className="rounded-xl bg-card border border-border p-4 space-y-1.5">
                <p className="font-editorial text-base font-semibold text-foreground">
                  {dominoSim.stageTitle}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {dominoSim.scientificDiagnosis}
                </p>
              </div>

              {/* Expandable Scientific CTA */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  aria-expanded={fantasyDrawerOpen}
                  onClick={() => setFantasyDrawerOpen((o) => !o)}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-foreground text-background text-xs font-semibold flex items-center justify-between gap-2"
                >
                  <span>Por que só pensar positivo trava a ação? (Oettingen &amp; Mayer, 2002)</span>
                  {fantasyDrawerOpen ? (
                    <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {fantasyDrawerOpen && (
                  <div className="rounded-xl bg-card border border-border p-4 text-xs text-muted-foreground leading-relaxed space-y-2">
                    <p>
                      A pesquisadora <strong className="text-foreground">Gabriele Oettingen</strong> mediu a
                      pressão arterial sistólica (marcador fisiológico de energia mobilizada) enquanto estudantes
                      fantasiavam positivamente sobre suas metas: a pressão{" "}
                      <strong className="text-foreground">caiu</strong>. O cérebro relaxa como se já tivesse
                      celebrado a vitória!
                    </p>
                    <p>
                      Quando você contrasta o melhor resultado (<strong className="text-foreground">Outcome</strong>)
                      com o obstáculo interno real (<strong className="text-foreground">Obstacle</strong>) e acopla
                      um gatilho <strong className="text-foreground">SE-ENTÃO</strong>, o cérebro entra em modo de
                      execução concreta.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Cinema Still A + Interactive 5-Piece Domino Cascade */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative h-44 rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-amber-900/50 via-slate-900 to-teal-950">
                {!dominoImgErr && (
                  <img
                    src={cinemaDominoImg}
                    alt="Jovem colocando o smartphone em uma estante alta longe da mesa de estudos iluminada com caderno aberto e água"
                    referrerPolicy="no-referrer"
                    onError={() => setDominoImgErr(true)}
                    className="w-full h-full object-cover object-center"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white">
                  <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-amber-300 font-semibold">
                    Wood &amp; Neal (2007) · Design de Fricção
                  </p>
                  <p className="font-editorial text-sm font-semibold">
                    Celular na estante + caderno aberto vencem a força de vontade
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-muted-foreground">
                  Cascata de 5 Dominós ({dominoSim.activePiecesCount}/5 ativos)
                </p>
                {dominoItems.map((item) => {
                  const active = cfg[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleToggleDomino(item.key)}
                      className={`w-full min-h-[46px] px-3.5 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                        active
                          ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground"
                          : "bg-card border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-md font-mono text-[11px] font-bold flex items-center justify-center shrink-0 ${
                            active ? "bg-[#0F766E] text-white" : "bg-muted text-foreground"
                          }`}
                        >
                          {item.letter}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-[10px] text-[#D96B16] dark:text-[#FBBF24]">
                          {item.boost}
                        </span>
                        <CheckCircle2
                          className={`w-4 h-4 ${
                            active ? "text-[#0F766E] dark:text-[#5EEAD4]" : "opacity-25"
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 2: 4-STEP WOOP WIZARD + FRICTION DESIGNER + SAVED MISSION CARD ─── */}
      {activeTab === "builder" && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-card border border-border overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[240px] bg-gradient-to-br from-teal-950 via-slate-900 to-amber-900/50">
              {!finishImgErr && (
                <img
                  src={cinemaFinishImg}
                  alt="Dois estudantes sorrindo com orgulho genuíno sobre um projeto escolar concluído em biblioteca iluminada"
                  referrerPolicy="no-referrer"
                  onError={() => setFinishImgErr(true)}
                  className="w-full h-full object-cover object-center"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent flex flex-col justify-end p-5 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-300 font-semibold">
                  Pilar A · Realização &amp; Constância Real
                </p>
                <p className="font-editorial text-lg font-semibold leading-snug mt-0.5">
                  Construa seu Cartão WOOP real para os próximos 7 dias
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                  Presets Rápidos da Vida Estudantil
                </span>
                <span className="font-mono text-xs tabular-nums font-bold text-foreground">
                  Força do Cartão: {cardEval.score}/100
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {WOOP_TEEN_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset.id)}
                    className="min-h-[38px] px-3 rounded-xl border border-border bg-muted/35 hover:bg-muted text-xs font-semibold text-foreground transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="font-mono uppercase tracking-[0.1em] text-muted-foreground font-semibold">
                    W · Wish (Seu desejo real)
                  </span>
                  <input
                    type="text"
                    value={wish}
                    onChange={(e) => {
                      setWish(e.target.value);
                      setCardSaved(false);
                    }}
                    className="w-full min-h-[42px] rounded-xl border border-border bg-background px-3 text-xs sm:text-sm text-foreground"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="font-mono uppercase tracking-[0.1em] text-muted-foreground font-semibold">
                    O · Outcome (Melhor resultado sentido)
                  </span>
                  <input
                    type="text"
                    value={outcome}
                    onChange={(e) => {
                      setOutcome(e.target.value);
                      setCardSaved(false);
                    }}
                    className="w-full min-h-[42px] rounded-xl border border-border bg-background px-3 text-xs sm:text-sm text-foreground"
                  />
                </label>

                <label className="space-y-1 text-xs sm:col-span-2">
                  <span className="font-mono uppercase tracking-[0.1em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                    O · Obstacle (Seu obstáculo INTERNO principal)
                  </span>
                  <input
                    type="text"
                    value={obstacle}
                    onChange={(e) => {
                      setObstacle(e.target.value);
                      setCardSaved(false);
                    }}
                    className="w-full min-h-[42px] rounded-xl border border-border bg-background px-3 text-xs sm:text-sm text-foreground"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="font-mono uppercase tracking-[0.1em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                    P · SE acontecer...
                  </span>
                  <input
                    type="text"
                    value={ifCue}
                    onChange={(e) => {
                      setIfCue(e.target.value);
                      setCardSaved(false);
                    }}
                    className="w-full min-h-[42px] rounded-xl border border-border bg-background px-3 text-xs sm:text-sm text-foreground"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="font-mono uppercase tracking-[0.1em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                    P · ENTÃO eu vou...
                  </span>
                  <input
                    type="text"
                    value={thenAction}
                    onChange={(e) => {
                      setThenAction(e.target.value);
                      setCardSaved(false);
                    }}
                    className="w-full min-h-[42px] rounded-xl border border-border bg-background px-3 text-xs sm:text-sm text-foreground"
                  />
                </label>
              </div>

              {/* Environment Friction Designer */}
              <div className="space-y-2 pt-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                  Designer de Fricção Ambiental (Wood &amp; Neal, 2007)
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {ENVIRONMENT_FRICTION_OPTIONS.map((opt) => {
                    const checked = selectedFrictions.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => {
                          setSelectedFrictions((prev) =>
                            prev.includes(opt.id)
                              ? prev.filter((id) => id !== opt.id)
                              : [...prev, opt.id],
                          );
                          setCardSaved(false);
                        }}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-left text-xs flex items-center justify-between gap-2 transition-colors ${
                          checked
                            ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground font-medium"
                            : "bg-muted/25 border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <span>{opt.label}</span>
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            checked ? "text-[#0F766E] dark:text-[#5EEAD4]" : "opacity-25"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Generated Live Mission Card + Save CTA */}
              <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4 space-y-3">
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-bold inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Seu Gatilho Automático SE-ENTÃO</span>
                  </p>
                  <p className="font-editorial text-sm sm:text-base font-semibold text-foreground leading-snug">
                    &ldquo;{cardEval.formattedIfThen}&rdquo;
                  </p>
                  <p className="text-xs text-muted-foreground">{cardEval.verdict}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!cardEval.isComplete}
                    onClick={handleSaveWoopCard}
                    className="min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <Save className="w-4 h-4" aria-hidden="true" />
                    <span>{cardSaved ? "Cartão WOOP Salvo (+25 XP ✓)" : "Salvar Cartão WOOP (+25 XP)"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openGlobalAlegriaChat({
                        prompt: `Montei meu Cartão WOOP no LAB 08! Desejo: "${wish}". Obstáculo: "${obstacle}". Plano: "${cardEval.formattedIfThen}". Pode avaliar se está específico e me dar 1 dica extra de design de ambiente?`,
                      })
                    }
                    className="min-h-[44px] px-3.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                    <span>Revisar com a AlegrIA</span>
                  </button>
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
                Consolide Oettingen (2014), Gollwitzer &amp; Sheeran (2006), Wood &amp; Neal (2007) e Lally et al. (2010).
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums font-semibold text-foreground">
              Virados: {flippedCount}/{WOOP_FLASHCARDS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {WOOP_FLASHCARDS.map((card) => {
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

      {/* ─── TAB 4: QUIZ RELÂMPAGO "ARQUITETO DE CONSTÂNCIA" (+30 XP) ─── */}
      {activeTab === "quiz" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                Quiz Relâmpago · Arquiteto de Constância (+30 XP)
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                5 desafios práticos de WOOP, planos SE-ENTÃO, design de ambiente e regra dos 66 dias.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums font-bold text-foreground">
              Acertos: {quizCorrectCount}/{WOOP_QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="space-y-4">
            {WOOP_QUIZ_QUESTIONS.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-card border border-border p-4 sm:p-5 space-y-3"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    Desafio 0{qIdx + 1} · {q.studyRef}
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
                      prompt: `Finalizei o Estúdio Arquiteto WOOP (LAB 08) com ${quizCorrectCount}/5 no quiz (${archetype.title}). Como posso proteger minha constância mesmo nos dias em que eu estiver cansado(a)?`,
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
              <span>Referências Científicas Verificadas do LAB 08</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {WOOP_VERIFIED_STUDIES.map((st) => (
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
