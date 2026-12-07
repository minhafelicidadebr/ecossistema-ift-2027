import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  Compass,
  Film,
  Heart,
  Layers,
  Lightbulb,
  MessageCircle,
  Pause,
  PenLine,
  Play,
  Plus,
  Radar as RadarIcon,
  RotateCcw,
  Shield,
  Sliders,
  Sparkles,
  Sun,
  Timer,
  Trophy,
  Users,
  Wind,
  XCircle,
  Zap,
} from "lucide-react";
import type { PermaDimension } from "@/lib/perma-assessment";
import {
  computePermaDelta,
  computePermaHubMastery,
  getPermaHubByPillar,
  PERMA_HUBS,
  type PermaMicroTool,
  type PermaSnapshot,
} from "@/lib/youth-academy/permaHubsData";
import {
  PERMA_GAME_BOSSES,
  getRecommendedPillarQuest,
} from "@/lib/youth-academy/permaGameBossesData";
import {
  computeBossRemainingHp,
  computePermaCascadeImpact,
  PILLAR_BRAND_VISUALS,
  PILLAR_NEURO_PACKS,
} from "@/lib/youth-academy/permaStudioV2Data";
import { TED_PERMA_CATALOG } from "@/data/tedPermaCatalog";
import { getTedTalksForPillar } from "@/lib/youth-academy/tedPermaEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import { PERMA_PILLAR_VISUALS } from "@/curso/components/lab/permaPillarVisuals";
import { PILLAR_PEDAGOGICAL_PROFILES } from "./permaPedagogicalProfiles";
import { PillarPedagogicalGlyph } from "./permaPedagogicalVisuals";
import TedPermaCinemaStudio from "./TedPermaCinemaStudio";
import TedCoverImage from "./TedCoverImage";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const PILLAR_ICONS: Record<PermaDimension, typeof Sun> = {
  P: Sun,
  E: Zap,
  R: Users,
  M: Compass,
  A: Trophy,
  V: Activity,
};

const QUICK_PULSE_PROMPTS: Record<PermaDimension, { label: string; question: string }> = {
  P: {
    label: "Emoções Positivas",
    question: "Com que frequência você tem sentido momentos genuínos de alegria, calma ou gratidão?",
  },
  E: {
    label: "Engajamento",
    question: "Quanto você consegue mergulhar em atividades interessantes sem se perder em distrações?",
  },
  R: {
    label: "Relacionamentos",
    question: "Quanto você sente que pode contar com amigos, colegas ou familiares quando precisa?",
  },
  M: {
    label: "Propósito",
    question: "Quanto você sente que suas escolhas e estudos têm sentido para quem você quer se tornar?",
  },
  A: {
    label: "Realizações",
    question: "Quanto você percebe progresso concreto nos pequenos objetivos que define para si?",
  },
  V: {
    label: "Vitalidade",
    question: "Como estão sua energia física, qualidade do sono e pausas durante a semana?",
  },
};

type StudioFocusTab = "practice" | "challenge" | "deepen";
type ClarityPanelTab = "radar" | "cascade";

interface Props {
  initialPillar?: PermaDimension;
  initialView?: "studio" | "ted";
  initialTalkId?: string | null;
  externalView?: "studio" | "ted";
  onViewChange?: (view: "studio" | "ted") => void;
  externalPulseSignal?: number;
  onActivePillarChange?: (pillar: PermaDimension) => void;
  completedToolIds: string[];
  completedTedTalkIds?: string[];
  snapshots: PermaSnapshot[];
  onCompleteTool: (toolId: string, moduleId: string, xp: number) => void;
  onCompleteTedTalk?: (talkId: string, moduleId: string, xp: number) => void;
  onSavePulse: (snapshot: PermaSnapshot) => void;
}

/* Built-in 4-6 Biological Brake Breathing Pacer with Smooth Breathing Ring */
function Breath46Pacer() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<"INSPIRE" | "EXPIRE">("INSPIRE");
  const [sec, setSec] = useState(4);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSec((prev) => {
        if (prev > 1) return prev - 1;
        if (phase === "INSPIRE") {
          setPhase("EXPIRE");
          return 6;
        }
        setPhase("INSPIRE");
        setCycles((c) => c + 1);
        return 4;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, phase]);

  return (
    <div className="rounded-xl bg-[#ECFDF5]/80 dark:bg-[#059669]/[0.10] border border-[#059669]/30 dark:border-[#34D399]/30 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-full border-2 border-[#059669]/35 dark:border-[#34D399]/40 transition-transform duration-1000 ease-in-out ${
              running && phase === "INSPIRE" ? "scale-110 bg-[#059669]/15" : "scale-90 bg-transparent"
            }`}
          />
          <div
            className={`relative w-11 h-11 rounded-full flex items-center justify-center font-mono text-sm font-bold tabular-nums transition-all duration-700 ${
              running && phase === "INSPIRE"
                ? "bg-[#047857] dark:bg-[#34D399] text-white dark:text-[#052016]"
                : "bg-white dark:bg-[#111622] text-[#162033] dark:text-white border border-[#059669]/40"
            }`}
          >
            {sec}s
          </div>
        </div>
        <div>
          <p className="text-xs text-[#047857] dark:text-[#34D399] font-semibold">
            {running
              ? phase === "INSPIRE"
                ? "Inspire pelo nariz lentamente (4s)"
                : "Expire devagar pela boca (6s)"
              : "Ritmo Guiado 4-6 · Freio Vagal"}
          </p>
          <p className="text-xs text-[#4A5568] dark:text-slate-300 tabular-nums mt-0.5">
            Ciclos concluídos:{" "}
            <strong className="text-[#162033] dark:text-white">{cycles}/6</strong>
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          if (!running) {
            setPhase("INSPIRE");
            setSec(4);
          }
          setRunning((r) => !r);
        }}
        className="min-h-[40px] px-4 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#34D399] dark:text-[#052016] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        <span>{running ? "Pausar ritmo" : "Iniciar 4-6"}</span>
      </button>
    </div>
  );
}

/* Active-Recall Learning Deck per PERMA+V Dimension (Quiz + Flashcards) */
function PillarNeuroDeck({ pillar }: { pillar: PermaDimension }) {
  const pack = PILLAR_NEURO_PACKS[pillar];
  const visual = PERMA_PILLAR_VISUALS[pillar];
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<"quiz" | "cards">("quiz");
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setQIdx(0);
    setSelectedOpt(null);
    setCardIdx(0);
    setFlipped(false);
  }, [pillar]);

  const currentQ = pack.quiz[qIdx];
  const currentCard = pack.flashcards[cardIdx];
  const revealed = selectedOpt !== null;

  const handleAnswer = (optIdx: number) => {
    if (revealed) return;
    setSelectedOpt(optIdx);
    if (optIdx === currentQ.correctIndex) {
      triggerAcademyCelebration({
        variant: "constellation_ripple",
        milestone: "correct_answer",
        title: `Dimensão ${pillar} consolidada!`,
        subtitle: "Você aplicou o mecanismo científico no cenário cotidiano.",
        xpLabel: "+10 XP",
        contextLabel: `Fixação Ativa · Dimensão ${pillar}`,
      });
    }
  };

  return (
    <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#1B2232]/75 border border-[#E6E0D3] dark:border-[#252E42] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className={`text-xs font-semibold ${visual.accentTextClass}`}>
            Fixação Ativa · Dimensão {pillar}
          </p>
          <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white">
            Quiz Situacional e Flashcards
          </h3>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white dark:bg-[#111622] border border-[#E6E0D3] dark:border-[#252E42]">
          <button
            type="button"
            onClick={() => setMode("quiz")}
            className={`min-h-[32px] px-3 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === "quiz"
                ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                : "text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            Quiz
          </button>
          <button
            type="button"
            onClick={() => setMode("cards")}
            className={`min-h-[32px] px-3 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === "cards"
                ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                : "text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            Flashcards
          </button>
        </div>
      </div>

      {mode === "quiz" ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
            <span>
              Cenário {qIdx + 1} de {pack.quiz.length}
            </span>
            <Brain className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-[#162033] dark:text-white leading-snug">
            {currentQ.question}
          </p>
          <div className="space-y-2">
            {currentQ.options.map((opt, idx) => {
              const isCorrect = revealed && idx === currentQ.correctIndex;
              const isWrong = revealed && idx === selectedOpt && idx !== currentQ.correctIndex;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  onClick={() => handleAnswer(idx)}
                  className={`w-full text-left text-xs sm:text-sm p-3 rounded-xl border transition-colors min-h-[42px] cursor-pointer disabled:cursor-default ${
                    isCorrect
                      ? "bg-emerald-500/12 border-emerald-600/60 text-[#162033] dark:text-white font-medium"
                      : isWrong
                        ? "bg-rose-500/12 border-rose-600/60 text-[#162033] dark:text-white"
                        : "bg-white dark:bg-[#161C29] border-[#E6E0D3] dark:border-[#252E42] hover:border-[#0F766E]/60 text-[#162033] dark:text-slate-100"
                  }`}
                >
                  <span className="inline-flex items-start gap-2">
                    {isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    {isWrong && (
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <span>{opt}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {revealed && (
            <div className="space-y-2.5 pt-1">
              <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed p-3.5 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
                {currentQ.explanation}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQIdx((i) => (i + 1) % pack.quiz.length);
                  setSelectedOpt(null);
                }}
                className="min-h-[40px] px-4 rounded-xl bg-[#162033] dark:bg-white text-white dark:text-[#162033] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Próximo cenário da dimensão {pillar}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
            <span>
              Cartão {cardIdx + 1} de {pack.flashcards.length}
            </span>
            <span>{currentCard.studyRef}</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[144px] p-5 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] bg-white dark:bg-[#161C29] hover:border-[#0F766E]/50 flex flex-col items-center justify-center text-center relative cursor-pointer transition-colors"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={flipped ? `b-${currentCard.id}` : `f-${currentCard.id}`}
                initial={reducedMotion ? { opacity: 0 } : { rotateY: 85, opacity: 0 }}
                animate={reducedMotion ? { opacity: 1 } : { rotateY: 0, opacity: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { rotateY: -85, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`text-sm leading-relaxed ${
                  flipped
                    ? "text-[#4A5568] dark:text-slate-200"
                    : "font-semibold text-[#162033] dark:text-white"
                }`}
              >
                {flipped ? currentCard.back : currentCard.front}
              </motion.span>
            </AnimatePresence>
            <span className="absolute bottom-2.5 right-3.5 font-mono text-[10px] text-[#64748B] dark:text-slate-400">
              {flipped ? "Toque para ver a pergunta" : "Toque para revelar"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              setCardIdx((i) => (i + 1) % pack.flashcards.length);
            }}
            className="min-h-[38px] px-4 rounded-xl border border-[#D8D1C2] dark:border-[#2C3750] bg-white dark:bg-[#161C29] hover:bg-[#FAF7F2] dark:hover:bg-white/5 text-[#162033] dark:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Próximo flashcard
          </button>
        </div>
      )}
    </div>
  );
}

/* Interactive Cross-Pillar Cascade Simulator (Warm Prism Clarity Panel View) */
function PermaCascadeMiniSim({
  activePillar,
  baseScores,
}: {
  activePillar: PermaDimension;
  baseScores: Record<PermaDimension, number>;
}) {
  const [boost, setBoost] = useState(1.5);
  const visual = PILLAR_BRAND_VISUALS[activePillar];
  const sim = useMemo(
    () => computePermaCascadeImpact(baseScores, activePillar, boost),
    [baseScores, activePillar, boost],
  );
  const dims: PermaDimension[] = ["P", "E", "R", "M", "A", "V"];

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs font-medium text-[#4A5568] dark:text-slate-300">
          Se você elevar{" "}
          <strong className="text-[#162033] dark:text-white">
            {PERMA_PILLAR_VISUALS[activePillar].shortName}
          </strong>
        </p>
        <span className="font-mono text-xs font-semibold tabular-nums text-[#047857] dark:text-[#34D399] whitespace-nowrap">
          +{sim.overallGain.toFixed(1)} geral
        </span>
      </div>

      <label className="block space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#64748B] dark:text-slate-400">Investimento semanal</span>
          <span className="font-mono font-semibold tabular-nums text-[#162033] dark:text-white">
            +{boost.toFixed(1)} pts
          </span>
        </div>
        <input
          type="range"
          min={0.5}
          max={3}
          step={0.5}
          value={boost}
          onChange={(e) => setBoost(Number(e.target.value))}
          className="w-full accent-[#0F766E] h-2 rounded-lg cursor-pointer"
        />
      </label>

      <div className="grid grid-cols-6 gap-1.5 pt-1">
        {dims.map((d) => {
          const isPrimary = d === activePillar;
          const pct = Math.round((sim.projected[d] / 10) * 100);
          return (
            <div key={d} className="flex flex-col items-center gap-1">
              <div className="w-full h-16 rounded-lg bg-[#FAF7F2] dark:bg-[#111622] border border-[#ECE6DA] dark:border-[#252E42] flex items-end p-1 overflow-hidden">
                <div
                  className="w-full rounded-sm transition-all duration-300"
                  style={{
                    height: `${Math.max(12, pct)}%`,
                    backgroundColor: isPrimary ? visual.accentHex : "#0F766E",
                    opacity: isPrimary ? 1 : 0.72,
                  }}
                />
              </div>
              <span className="font-mono text-[11px] font-bold text-[#162033] dark:text-white">
                {d}
              </span>
              <span className="font-mono text-[10px] tabular-nums text-[#047857] dark:text-[#34D399]">
                +{sim.deltas[d].toFixed(1)}
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
        Segundo Butler & Kern (2016), fortalecer{" "}
        <strong className="text-[#162033] dark:text-white">
          {PERMA_PILLAR_VISUALS[activePillar].shortName}
        </strong>{" "}
        impulsiona mais fortemente{" "}
        <strong className="text-[#162033] dark:text-white">
          {PERMA_PILLAR_VISUALS[sim.strongestRipplePillar].shortName}
        </strong>{" "}
        (índice projetado:{" "}
        <strong className="font-mono tabular-nums text-[#162033] dark:text-white">
          {sim.projectedOverall}/10
        </strong>
        ).
      </p>
    </div>
  );
}

export default function PermaInteractiveStudio({
  initialPillar = "P",
  initialView = "studio",
  initialTalkId = null,
  externalView,
  onViewChange,
  externalPulseSignal = 0,
  onActivePillarChange,
  completedToolIds,
  completedTedTalkIds = [],
  snapshots,
  onCompleteTool,
  onCompleteTedTalk,
  onSavePulse,
}: Props) {
  const reducedMotion = useReducedMotion();
  const learningStudioRef = useRef<HTMLDivElement | null>(null);
  const writingInputRef = useRef<HTMLTextAreaElement | null>(null);

  const [internalView, setInternalView] = useState<"studio" | "ted">(initialView);
  const arenaView = externalView ?? internalView;
  const setArenaView = (next: "studio" | "ted") => {
    setInternalView(next);
    onViewChange?.(next);
  };

  const [activePillar, setActivePillar] = useState<PermaDimension>(initialPillar);
  const [studioTab, setStudioTab] = useState<StudioFocusTab>("practice");
  const [clarityTab, setClarityTab] = useState<ClarityPanelTab>("radar");
  const [selectedTedTalkId, setSelectedTedTalkId] = useState<string | null>(initialTalkId);
  const [activeToolId, setActiveToolId] = useState<string>(
    () => getPermaHubByPillar(initialPillar).tools[0].id,
  );
  const [entryPrimary, setEntryPrimary] = useState("");
  const [entrySecondary, setEntrySecondary] = useState("");
  const [showScienceDetails, setShowScienceDetails] = useState(false);
  const [bannerImgErrors, setBannerImgErrors] = useState<Record<string, boolean>>({});
  const [justSwitchedPillar, setJustSwitchedPillar] = useState(false);
  const [justFilledExample, setJustFilledExample] = useState(false);

  // On-demand Longitudinal Radar & 60s Pulse Dialog
  const [radarDialogOpen, setRadarDialogOpen] = useState(false);
  const [radarDialogMode, setRadarDialogMode] = useState<"radar" | "pulse">("radar");

  const [questRunning, setQuestRunning] = useState(false);
  const [questSecondsLeft, setQuestSecondsLeft] = useState(
    () => PERMA_GAME_BOSSES[initialPillar].durationSeconds,
  );
  const [checkedBossSteps, setCheckedBossSteps] = useState<number[]>([]);
  const [defeatedBossPillars, setDefeatedBossPillars] = useState<PermaDimension[]>([]);
  const [pulseDraft, setPulseDraft] = useState<Record<PermaDimension, number>>({
    P: 7,
    E: 6,
    R: 7,
    M: 6,
    A: 6,
    V: 6,
  });

  useEffect(() => {
    setActivePillar(initialPillar);
    setActiveToolId(getPermaHubByPillar(initialPillar).tools[0].id);
    setQuestRunning(false);
    setCheckedBossSteps([]);
    setQuestSecondsLeft(PERMA_GAME_BOSSES[initialPillar].durationSeconds);
  }, [initialPillar]);

  useEffect(() => {
    setInternalView(initialView);
  }, [initialView]);

  useEffect(() => {
    if (initialTalkId) {
      setSelectedTedTalkId(initialTalkId);
      setInternalView("ted");
      onViewChange?.("ted");
    }
  }, [initialTalkId, onViewChange]);

  useEffect(() => {
    if (externalPulseSignal > 0) {
      setRadarDialogMode("pulse");
      setRadarDialogOpen(true);
    }
  }, [externalPulseSignal]);

  useEffect(() => {
    if (!justSwitchedPillar) return;
    const t = window.setTimeout(() => setJustSwitchedPillar(false), 1800);
    return () => window.clearTimeout(t);
  }, [justSwitchedPillar]);

  useEffect(() => {
    if (!justFilledExample) return;
    const t = window.setTimeout(() => setJustFilledExample(false), 1400);
    return () => window.clearTimeout(t);
  }, [justFilledExample]);

  const hub = useMemo(() => getPermaHubByPillar(activePillar), [activePillar]);
  const activeBoss = PERMA_GAME_BOSSES[activePillar];
  const activeVisual = PILLAR_BRAND_VISUALS[activePillar];
  const editorialVisual = PERMA_PILLAR_VISUALS[activePillar];
  const pedagogical = PILLAR_PEDAGOGICAL_PROFILES[activePillar];
  const activeTool: PermaMicroTool = useMemo(
    () => hub.tools.find((t) => t.id === activeToolId) ?? hub.tools[0],
    [hub, activeToolId],
  );
  const mastery = useMemo(
    () => computePermaHubMastery(completedToolIds),
    [completedToolIds],
  );
  const recommendedTeds = useMemo(
    () => getTedTalksForPillar(TED_PERMA_CATALOG, activePillar, 3),
    [activePillar],
  );

  useEffect(() => {
    if (!questRunning) return;
    const id = window.setInterval(() => {
      setQuestSecondsLeft((prev) => {
        if (prev <= 1) {
          setQuestRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [questRunning]);

  const baseline = snapshots.length > 0 ? snapshots[0] : null;
  const latest = snapshots.length > 0 ? snapshots[snapshots.length - 1] : null;
  const delta = useMemo(() => computePermaDelta(baseline, latest), [baseline, latest]);
  const currentScores = latest ? latest.scores : pulseDraft;
  const currentOverall = useMemo(() => {
    if (latest) return latest.overall;
    const vals = Object.values(pulseDraft);
    return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
  }, [latest, pulseDraft]);

  const rechargeRec = useMemo(
    () => getRecommendedPillarQuest(currentScores),
    [currentScores],
  );

  const radarData = useMemo(() => {
    const dims: PermaDimension[] = ["P", "E", "R", "M", "A", "V"];
    return dims.map((d) => ({
      pillar: d,
      label: QUICK_PULSE_PROMPTS[d].label,
      atual: latest ? latest.scores[d] : pulseDraft[d],
      inicial: baseline ? baseline.scores[d] : 0,
    }));
  }, [baseline, latest, pulseDraft]);

  const isBossDefeated = defeatedBossPillars.includes(activePillar);
  const bossHp = useMemo(
    () =>
      computeBossRemainingHp(
        activeBoss.durationSeconds,
        questSecondsLeft,
        checkedBossSteps.length,
        activeBoss.quickQuestSteps.length,
        isBossDefeated,
      ),
    [
      activeBoss.durationSeconds,
      activeBoss.quickQuestSteps.length,
      checkedBossSteps.length,
      isBossDefeated,
      questSecondsLeft,
    ],
  );

  const handleSelectPillar = (pillar: PermaDimension, shouldEnsureVisible = false) => {
    setActivePillar(pillar);
    onActivePillarChange?.(pillar);
    setActiveToolId(getPermaHubByPillar(pillar).tools[0].id);
    setEntryPrimary("");
    setEntrySecondary("");
    setShowScienceDetails(false);
    setQuestRunning(false);
    setCheckedBossSteps([]);
    setQuestSecondsLeft(PERMA_GAME_BOSSES[pillar].durationSeconds);
    setJustSwitchedPillar(true);

    if (shouldEnsureVisible) {
      window.requestAnimationFrame(() => {
        const el = learningStudioRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // On laptops (e.g. 1366x768), if the learning studio sits below 52% of the viewport,
        // bring it smoothly into view so the user immediately sees the updated learning content.
        if (rect.top > window.innerHeight * 0.52 || rect.top < 72) {
          el.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
          });
        }
      });
    }
  };

  const handleToggleBossStep = (stepIndex: number) => {
    setCheckedBossSteps((prev) =>
      prev.includes(stepIndex) ? prev.filter((i) => i !== stepIndex) : [...prev, stepIndex],
    );
  };

  const handleClaimBossQuest = () => {
    const questId = `boss_quest_${activePillar.toLowerCase()}`;
    onCompleteTool(questId, hub.linkedModules[0] ?? "rewirements", activeBoss.xpBonus);
    setDefeatedBossPillars((prev) =>
      prev.includes(activePillar) ? prev : [...prev, activePillar],
    );
    setQuestRunning(false);
    setQuestSecondsLeft(activeBoss.durationSeconds);
    triggerAcademyCelebration({
      variant: "spotlight_ovation",
      milestone: "perma_practice",
      title: `Desafio de ${editorialVisual.shortName} superado!`,
      subtitle: "Você transformou a armadilha cotidiana em ação consciente.",
      xpLabel: `+${activeBoss.xpBonus} XP`,
      contextLabel: `Estúdio PERMA+V · Dimensão ${activePillar}`,
    });
  };

  const handleCompleteCurrentTool = () => {
    if (!entryPrimary.trim()) return;
    onCompleteTool(activeTool.id, hub.linkedModules[0] ?? "rewirements", activeTool.xpReward);
    setEntryPrimary("");
    setEntrySecondary("");
    triggerAcademyCelebration({
      milestone: "perma_practice",
      title: "Prática PERMA+V registrada!",
      subtitle: "Pequenas ações intencionais constroem florescimento real.",
      xpLabel: `+${activeTool.xpReward} XP`,
      contextLabel: `Dimensão ${activePillar}`,
    });
  };

  const handleFillExample = (chip: string) => {
    setEntryPrimary(chip);
    setJustFilledExample(true);
    window.requestAnimationFrame(() => {
      writingInputRef.current?.focus();
    });
  };

  const handleSavePulse = () => {
    const vals = Object.values(pulseDraft);
    const overall = Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
    onSavePulse({
      timestamp: new Date().toISOString().split("T")[0],
      scores: { ...pulseDraft },
      overall,
    });
    setRadarDialogMode("radar");
    triggerAcademyCelebration({
      variant: "constellation_ripple",
      milestone: "perma_practice",
      title: "Radar PERMA+V atualizado!",
      subtitle: `Seu pulso atual (${overall}/10) foi salvo no seu histórico longitudinal.`,
      xpLabel: "+35 XP",
      contextLabel: "Check-in PERMA+V",
    });
  };

  const handleOpenTedTalkFromPillar = (talkId: string) => {
    setSelectedTedTalkId(talkId);
    setArenaView("ted");
  };

  const handleCompleteTedTalkFallback = (talkId: string, moduleId: string, xp: number) => {
    if (onCompleteTedTalk) {
      onCompleteTedTalk(talkId, moduleId, xp);
    } else {
      onCompleteTool(`ted_${talkId}`, moduleId, xp);
    }
  };

  const primaryCharCount = entryPrimary.trim().length;
  const writingReadinessPct = Math.min(100, Math.round((primaryCharCount / 28) * 100));

  return (
    <div className="space-y-5">
      {/* ─── TOP MODE BAR: SINGLE CLEAN SWITCHER + QUICK PULSE ACTIONS ─── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Modos do Estúdio PERMA+V"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#242D3F] self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={arenaView === "studio"}
            onClick={() => setArenaView("studio")}
            className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              arenaView === "studio"
                ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Estúdio das 6 Dimensões</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={arenaView === "ted"}
            onClick={() => setArenaView("ted")}
            className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              arenaView === "ted"
                ? "bg-[#D96B16] text-white"
                : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            <Film className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              Cinema TED ({completedTedTalkIds.length}/{TED_PERMA_CATALOG.length})
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setRadarDialogMode("radar");
              setRadarDialogOpen(true);
            }}
            className="min-h-[40px] px-3.5 rounded-xl border border-[#D8D1C2] dark:border-[#2C3750] bg-white dark:bg-[#161C29] hover:bg-[#FAF7F2] dark:hover:bg-white/5 text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RadarIcon className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span className="tabular-nums">Radar Longitudinal ({currentOverall.toFixed(1)}/10)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRadarDialogMode("pulse");
              setRadarDialogOpen(true);
            }}
            className="min-h-[40px] px-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{latest ? "Atualizar Pulso 60s" : "Fazer Pulso (+35 XP)"}</span>
          </button>
        </div>
      </div>

      {/* ─── VIEW SWITCH: STUDIO 6 DIMENSIONS vs CINEMA TED PERMA+V ─── */}
      {arenaView === "ted" ? (
        <TedPermaCinemaStudio
          initialPillarFilter="ALL"
          initialTalkId={selectedTedTalkId}
          completedTalkIds={completedTedTalkIds}
          onCompleteTalk={handleCompleteTedTalkFallback}
        />
      ) : (
        <div className="space-y-4">
          {/* ─── UNIFIED 6-DIMENSION SELECTOR WITH EXPLICIT VISUAL LINK TO STUDIO BELOW ─── */}
          <section aria-label="Selecionar dimensão PERMA+V" className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <p className="text-[#4A5568] dark:text-slate-300">
                Clique em qualquer dimensão para abrir sua{" "}
                <strong className="text-[#162033] dark:text-white">
                  trilha interativa de aprendizagem logo abaixo
                </strong>
              </p>
              <button
                type="button"
                onClick={() =>
                  learningStudioRef.current?.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start",
                  })
                }
                className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:underline ${editorialVisual.accentTextClass}`}
              >
                <span>
                  Aberto agora: {hub.letter} · {editorialVisual.shortName}
                </span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Dimensões do método PERMA+V"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
            >
              {PERMA_HUBS.map((item) => {
                const Icon = PILLAR_ICONS[item.pillar];
                const vis = PERMA_PILLAR_VISUALS[item.pillar];
                const ped = PILLAR_PEDAGOGICAL_PROFILES[item.pillar];
                const isSelected = item.pillar === activePillar;
                const isSuggested = item.pillar === rechargeRec.recommendedPillar;
                const val = currentScores[item.pillar] ?? 6;
                const diff = delta ? delta[item.pillar] : null;
                const m = mastery[item.pillar];

                return (
                  <button
                    key={item.pillar}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectPillar(item.pillar, true)}
                    className={`group relative rounded-2xl border overflow-hidden text-left transition-all duration-150 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      isSelected
                        ? `${vis.checkedBorderClass} ring-2 ${ped.activeTabRingClass} bg-white dark:bg-[#1B2335] shadow-sm`
                        : "border-[#E6E0D3] dark:border-[#242D3F] bg-white/85 dark:bg-[#161C29] hover:border-[#94A3B8] dark:hover:border-slate-500 hover:-translate-y-0.5"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-[3px] w-full transition-colors ${
                        isSelected ? vis.accentBarClass : "bg-transparent group-hover:bg-[#DFD8C8]"
                      }`}
                    />

                    <div className="p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-white shrink-0"
                            style={{ backgroundColor: item.accentHex }}
                          >
                            {item.letter}
                          </span>
                          <span className="font-mono text-sm font-semibold tabular-nums text-[#162033] dark:text-white">
                            {val.toFixed(1)}
                          </span>
                        </div>

                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isSelected
                              ? vis.accentTextClass
                              : "text-[#94A3B8] dark:text-slate-500 group-hover:text-[#4A5568]"
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-[#162033] dark:text-white leading-tight truncate">
                          {vis.shortName}
                        </p>

                        <div className="h-1.5 rounded-full bg-[#EFEAE0] dark:bg-[#252E42] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${vis.accentBarClass}`}
                            style={{ width: `${Math.max(10, m.percent)}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between gap-1 text-[10px] font-mono tabular-nums text-[#64748B] dark:text-slate-400">
                          <span>
                            {m.completed}/{m.total} práticas
                          </span>
                          {isSelected ? (
                            <span className={`font-sans font-semibold inline-flex items-center gap-0.5 ${vis.accentTextClass}`}>
                              <span>Aberto</span>
                              <ChevronDown className="w-3 h-3" aria-hidden="true" />
                            </span>
                          ) : diff !== null && snapshots.length > 1 ? (
                            <span
                              className={
                                diff >= 0
                                  ? "text-[#047857] dark:text-[#34D399]"
                                  : "text-[#B45309] dark:text-[#FBBF24]"
                              }
                            >
                              {diff >= 0 ? `+${diff}` : diff}
                            </span>
                          ) : isSuggested ? (
                            <span className="font-sans text-[#B45309] dark:text-[#FBBF24] font-semibold">
                              Foco hoje
                            </span>
                          ) : (
                            <span className="font-sans opacity-0 group-hover:opacity-100 transition-opacity text-[#4A5568] dark:text-slate-300">
                              Abrir →
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ─── BALANCED 8+4 FOCUSED STUDIO WORKSPACE (ZERO BLIND FOLD ON LAPTOPS) ─── */}
          <div
            ref={learningStudioRef}
            className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* LEFT 8 COLS: INTEGRATED DIMENSION HEADER + PEDAGOGICAL MECHANISM + 3-MODE STUDIO */}
            <div
              className={`lg:col-span-8 rounded-2xl bg-white dark:bg-[#161C29] border overflow-hidden transition-shadow duration-300 ${
                justSwitchedPillar
                  ? `${editorialVisual.checkedBorderClass} ring-2 ${pedagogical.activeTabRingClass}`
                  : "border-[#E6E0D3] dark:border-[#242D3F]"
              }`}
            >
              {/* Compact Integrated Photographic Cap (~120px) — Keeps Learning Studio Above the Fold */}
              <div
                className={`relative min-h-[118px] sm:min-h-[132px] overflow-hidden bg-gradient-to-br ${editorialVisual.fallbackGradient}`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    {!bannerImgErrors[activePillar] && (
                      <img
                        src={editorialVisual.image}
                        alt={editorialVisual.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBannerImgErrors((prev) => ({ ...prev, [activePillar]: true }))
                        }
                        className={`w-full h-full object-cover ${editorialVisual.objectPosition}`}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#09141F]/94 via-[#09141F]/80 to-[#09141F]/38"
                />

                <div className="relative z-10 px-5 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-xl">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-white/80">
                      <span
                        className="inline-flex items-center justify-center w-5 h-5 rounded-md font-mono text-[11px] font-bold text-white"
                        style={{ backgroundColor: hub.accentHex }}
                      >
                        {hub.letter}
                      </span>
                      <span className="font-semibold text-white">{editorialVisual.shortName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-[#5EEAD4]">
                        {mastery[hub.pillar].percent}% praticado
                      </span>
                      {justSwitchedPillar && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#FDE047] font-semibold">
                            Trilha carregada
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="font-editorial text-lg sm:text-xl font-semibold text-white leading-snug [text-wrap:balance]">
                      {hub.subtitle}
                    </h2>
                    <p className="text-xs text-white/80 leading-relaxed line-clamp-2">
                      {pedagogical.learningPromise}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#09141F]/65 backdrop-blur-md border border-white/15 px-3.5 py-2.5 text-left sm:text-right shrink-0 sm:max-w-[215px]">
                    <p className="text-[11px] font-semibold text-[#FDE047] leading-snug">
                      {activeVisual.statHighlight}
                    </p>
                    <p className="text-[10px] text-white/75 mt-0.5">{activeVisual.statSource}</p>
                  </div>
                </div>
              </div>

              {/* 3-Mode Learning Navigation Bar (Self-Explanatory Interactive Tabs) */}
              <div className="px-5 sm:px-6 py-3.5 border-b border-[#ECE6DA] dark:border-[#242D3F] bg-[#FAF9F5]/80 dark:bg-[#131926]">
                <div
                  role="tablist"
                  aria-label="Dinâmicas de aprendizagem da dimensão ativa"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                >
                  {[
                    {
                      id: "practice" as const,
                      step: "01",
                      title: `Prática Guiada (${hub.tools.length})`,
                      desc: "Entenda, inspire-se e registre",
                      icon: PenLine,
                    },
                    {
                      id: "challenge" as const,
                      step: "02",
                      title: isBossDefeated ? "Desafio Superado" : "Desafio do Dia",
                      desc: `Armadilha prática · ${questSecondsLeft}s`,
                      icon: Shield,
                    },
                    {
                      id: "deepen" as const,
                      step: "03",
                      title: "Quiz & Palestras TED",
                      desc: `Fixação + ${recommendedTeds.length} vídeos PT-BR`,
                      icon: Brain,
                    },
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const active = studioTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStudioTab(tab.id)}
                        className={`rounded-xl px-3.5 py-2.5 text-left border transition-all duration-150 cursor-pointer flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                          active
                            ? `${editorialVisual.checkedBorderClass} bg-white dark:bg-[#1B2335] shadow-xs`
                            : "border-transparent hover:border-[#E6E0D3] dark:hover:border-[#252E42] hover:bg-white/60 dark:hover:bg-white/5"
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? pedagogical.stepNumberClass
                              : "bg-[#EFEAE0] dark:bg-[#232C40] text-[#4A5568] dark:text-slate-300"
                          }`}
                        >
                          <TabIcon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-[#162033] dark:text-white truncate">
                            {tab.title}
                          </span>
                          <span className="block text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                            {tab.desc}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Content Swap on Dimension or Mode Change */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activePillar}-${studioTab}`}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* TAB 1: GUIDED MICRO-PRACTICES WITH 3-STEP PEDAGOGICAL VISUAL SCAFFOLDING */}
                  {studioTab === "practice" && (
                    <div className="p-5 sm:p-6 space-y-5">
                      {/* Visual Neuro-Mechanism Flow (3 Steps — Specific to Active Pillar) */}
                      <div
                        className={`rounded-xl border p-4 ${pedagogical.softPanelClass} ${pedagogical.softBorderClass}`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-white/90 dark:bg-[#111622] border border-[#E6E0D3]/80 dark:border-[#252E42] flex items-center justify-center shrink-0">
                            <PillarPedagogicalGlyph pillar={activePillar} className="w-7 h-7" />
                          </div>
                          <div>
                            <p className={`text-xs font-semibold ${editorialVisual.accentTextClass}`}>
                              {pedagogical.brainCueTitle}
                            </p>
                            <p className="text-xs text-[#4A5568] dark:text-slate-300">
                              Ciclo pedagógico em 3 etapas desta dimensão
                            </p>
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-2.5">
                          {pedagogical.mechanismSteps.map((step, idx) => (
                            <div
                              key={step.phase}
                              className="rounded-lg bg-white/85 dark:bg-[#111622]/75 border border-[#E6E0D3]/80 dark:border-[#252E42] p-3 space-y-1 relative"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`font-mono text-[10px] font-semibold ${editorialVisual.accentTextClass}`}
                                >
                                  {step.phase}
                                </span>
                                {idx < 2 && (
                                  <ArrowRight
                                    className="hidden sm:block w-3 h-3 text-[#94A3B8]"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                              <p className="text-xs font-semibold text-[#162033] dark:text-white leading-snug">
                                {step.label}
                              </p>
                              <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">
                                {step.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tactile Numbered Micro-Tool Cards (01 / 02 / 03) */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#162033] dark:text-white">
                            Escolha 1 das {hub.tools.length} práticas de {editorialVisual.shortName}
                          </span>
                          <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-400">
                            {activeTool.durationLabel} · +{activeTool.xpReward} XP
                          </span>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-2.5">
                          {hub.tools.map((tool, index) => {
                            const selected = tool.id === activeTool.id;
                            const done = completedToolIds.includes(tool.id);
                            return (
                              <button
                                key={tool.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => {
                                  setActiveToolId(tool.id);
                                  setEntryPrimary("");
                                  setEntrySecondary("");
                                }}
                                className={`rounded-xl p-3 text-left border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                                  selected
                                    ? `${editorialVisual.checkedBorderClass} ${editorialVisual.checkedSurfaceClass}`
                                    : "bg-[#FAF9F5] dark:bg-[#1B2232]/70 border-[#E6E0D3] dark:border-[#252E42] hover:border-[#94A3B8] dark:hover:border-slate-500"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`font-mono text-[11px] font-bold tabular-nums ${
                                      selected
                                        ? editorialVisual.accentTextClass
                                        : "text-[#64748B] dark:text-slate-400"
                                    }`}
                                  >
                                    Prática 0{index + 1}
                                  </span>
                                  {done ? (
                                    <CheckCircle2
                                      className="w-4 h-4 text-[#047857] dark:text-[#34D399] shrink-0"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <span className="font-mono text-[10px] tabular-nums text-[#64748B] dark:text-slate-400">
                                      {tool.durationLabel}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs font-semibold text-[#162033] dark:text-white leading-snug">
                                  {tool.title}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* STEP 1 · WHY IT WORKS (DISTINCT MECHANISM CARD) */}
                      <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#1B2232]/75 border border-[#E6E0D3] dark:border-[#252E42] p-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#162033] dark:text-white">
                          <span
                            className={`w-5 h-5 rounded-md font-mono text-[11px] inline-flex items-center justify-center shrink-0 ${pedagogical.stepNumberClass}`}
                          >
                            1
                          </span>
                          <span>O que você vai treinar agora</span>
                          <span aria-hidden="true" className="text-[#94A3B8]">
                            ·
                          </span>
                          <span className={`font-medium ${editorialVisual.accentTextClass}`}>
                            {activeTool.title}
                          </span>
                        </div>
                        <p className="text-sm text-[#162033] dark:text-slate-100 leading-relaxed">
                          {activeTool.summary}
                        </p>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                          {activeTool.scienceCue}
                        </p>
                      </div>

                      {activeTool.id === "breath_4_6" && <Breath46Pacer />}

                      {/* STEP 2 · INSPIRATION SEEDS (CLICKABLE ACTION CARDS) */}
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#162033] dark:text-white">
                          <span
                            className={`w-5 h-5 rounded-md font-mono text-[11px] inline-flex items-center justify-center shrink-0 ${pedagogical.stepNumberClass}`}
                          >
                            2
                          </span>
                          <Lightbulb className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                          <span>Sementes de inspiração (clique para preencher seu registro)</span>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-2">
                          {activeTool.quickChips.map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => handleFillExample(chip)}
                              className="group rounded-xl p-3 bg-[#FAF9F5] dark:bg-[#1B2232]/70 hover:bg-[#EFEAE0] dark:hover:bg-[#1B2232] border border-[#E6E0D3] dark:border-[#252E42] hover:border-[#0F766E]/50 text-left transition-colors flex flex-col justify-between gap-2 cursor-pointer"
                            >
                              <span className="text-xs text-[#162033] dark:text-slate-200 leading-snug">
                                “{chip}”
                              </span>
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                                <Plus className="w-3 h-3" aria-hidden="true" />
                                <span>Usar como base</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* STEP 3 · GUIDED WRITING STATION WITH LIVE COMPLETION METER */}
                      <div
                        className={`rounded-xl border p-4 sm:p-5 space-y-4 transition-colors duration-200 ${
                          justFilledExample
                            ? `${editorialVisual.checkedBorderClass} ${editorialVisual.checkedSurfaceClass}`
                            : "bg-white dark:bg-[#111622]/70 border-[#DFD8C8] dark:border-[#252E42]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#162033] dark:text-white">
                            <span
                              className={`w-5 h-5 rounded-md font-mono text-[11px] inline-flex items-center justify-center shrink-0 ${pedagogical.stepNumberClass}`}
                            >
                              3
                            </span>
                            <span>Seu registro consciente</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 rounded-full bg-[#EFEAE0] dark:bg-[#252E42] overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${editorialVisual.accentBarClass}`}
                                style={{ width: `${writingReadinessPct}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
                              {primaryCharCount > 0
                                ? "Pronto para salvar"
                                : "Escreva ou use um exemplo"}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3.5">
                          <label className="block space-y-1.5">
                            <span className="text-xs font-semibold text-[#162033] dark:text-white flex items-center gap-2">
                              <span className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                                Etapa A ·
                              </span>
                              <span>{activeTool.promptLabel}</span>
                            </span>
                            <textarea
                              ref={writingInputRef}
                              rows={3}
                              value={entryPrimary}
                              onChange={(e) => setEntryPrimary(e.target.value)}
                              placeholder={activeTool.placeholder}
                              className="w-full rounded-xl bg-[#FAF9F5] dark:bg-[#161C29] border border-[#DFD8C8] dark:border-[#2C3750] px-3.5 py-2.5 text-sm text-[#162033] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/45"
                            />
                          </label>

                          {activeTool.secondaryPromptLabel && (
                            <label className="block space-y-1.5">
                              <span className="text-xs font-semibold text-[#162033] dark:text-white flex items-center gap-2">
                                <span className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                                  Etapa B ·
                                </span>
                                <span>{activeTool.secondaryPromptLabel}</span>
                              </span>
                              <input
                                type="text"
                                value={entrySecondary}
                                onChange={(e) => setEntrySecondary(e.target.value)}
                                placeholder={activeTool.secondaryPlaceholder}
                                className="w-full min-h-[42px] rounded-xl bg-[#FAF9F5] dark:bg-[#161C29] border border-[#DFD8C8] dark:border-[#2C3750] px-3.5 py-2 text-sm text-[#162033] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/45"
                              />
                            </label>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <button
                            type="button"
                            disabled={!entryPrimary.trim()}
                            onClick={handleCompleteCurrentTool}
                            className="min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] disabled:opacity-45 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Sparkles className="w-4 h-4" aria-hidden="true" />
                            <span>Registrar prática (+{activeTool.xpReward} XP)</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowScienceDetails((v) => !v)}
                            className="text-xs font-medium text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {showScienceDetails ? "Ocultar referência" : "Ver referência científica"}
                            </span>
                          </button>
                        </div>

                        {showScienceDetails && (
                          <div className="pt-3 border-t border-[#ECE6DA] dark:border-[#252E42] text-xs text-[#64748B] dark:text-slate-400 space-y-1.5 leading-relaxed">
                            <p>
                              <strong className="text-[#162033] dark:text-white">Referência:</strong>{" "}
                              {hub.citation}
                            </p>
                            <p>{hub.nuancePaa}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: DAILY REAL-WORLD CHALLENGE (WARM PRISM DAYLIGHT CARD) */}
                  {studioTab === "challenge" && (
                    <div className="p-5 sm:p-6 space-y-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-1.5 max-w-xl">
                          <p className={`text-xs font-semibold ${editorialVisual.accentTextClass}`}>
                            Desafio Cotidiano · {editorialVisual.shortName}
                          </p>
                          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
                            {activeBoss.bossName}
                          </h3>
                          <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                            {activeBoss.bossDesc}
                          </p>
                        </div>

                        <div className="font-mono text-sm font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF] bg-[#FAF7F2] dark:bg-[#1B2232] border border-[#E6E0D3] dark:border-[#252E42] rounded-xl px-3.5 py-2 inline-flex items-center gap-1.5 shrink-0">
                          <Timer className="w-4 h-4" aria-hidden="true" />
                          <span>{questSecondsLeft}s</span>
                        </div>
                      </div>

                      {/* Smooth Challenge Neutralization Bar */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#4A5568] dark:text-slate-300">
                            {bossHp === 0
                              ? "Armadilha mental superada na prática"
                              : "Resistência restante do hábito automático"}
                          </span>
                          <span
                            className={`font-mono font-semibold tabular-nums ${
                              bossHp === 0
                                ? "text-[#047857] dark:text-[#34D399]"
                                : "text-[#B45309] dark:text-[#FBBF24]"
                            }`}
                          >
                            {bossHp}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[#EFEAE0] dark:bg-[#252E42] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${bossHp}%`,
                              background:
                                bossHp > 45
                                  ? "linear-gradient(90deg, #D96B16, #F59E0B)"
                                  : "linear-gradient(90deg, #0F766E, #10B981)",
                            }}
                          />
                        </div>
                      </div>

                      {/* Interactive 3-Step Checklist */}
                      <div className="space-y-2.5">
                        <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                          {activeBoss.quickQuestTitle} — marque cada passo concluído:
                        </p>
                        <div className="space-y-2">
                          {activeBoss.quickQuestSteps.map((step, i) => {
                            const checked = checkedBossSteps.includes(i);
                            return (
                              <button
                                key={step}
                                type="button"
                                onClick={() => handleToggleBossStep(i)}
                                aria-pressed={checked}
                                className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm leading-snug flex items-start gap-2.5 transition-colors cursor-pointer ${
                                  checked
                                    ? "bg-emerald-500/10 border-emerald-600/50 text-[#162033] dark:text-white font-medium"
                                    : "bg-[#FAF7F2] dark:bg-[#1B2232]/70 border-[#E6E0D3] dark:border-[#252E42] hover:border-[#0F766E]/50 text-[#162033] dark:text-slate-200"
                                }`}
                              >
                                <CheckCircle2
                                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                                    checked
                                      ? "text-[#047857] dark:text-[#34D399]"
                                      : "text-[#94A3B8] dark:text-slate-500"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{step}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#1B2232]/60 border border-[#ECE6DA] dark:border-[#252E42]">
                        <strong className="text-[#162033] dark:text-white">
                          Mecanismo científico:
                        </strong>{" "}
                        {activeBoss.scienceCounter}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (questSecondsLeft === 0) setQuestSecondsLeft(activeBoss.durationSeconds);
                            setQuestRunning((r) => !r);
                          }}
                          className="min-h-[42px] px-4 rounded-xl border border-[#D8D1C2] dark:border-[#2C3750] bg-white dark:bg-[#1B2232] hover:bg-[#FAF7F2] dark:hover:bg-white/5 text-[#162033] dark:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {questRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          <span>{questRunning ? "Pausar cronômetro" : "Iniciar cronômetro"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleClaimBossQuest}
                          className="min-h-[42px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Shield className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {isBossDefeated
                              ? `Desafio superado (+${activeBoss.xpBonus} XP)`
                              : `Concluir desafio (+${activeBoss.xpBonus} XP)`}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: ACTIVE RECALL (QUIZ & FLASHCARDS) + CURATED TED TALKS */}
                  {studioTab === "deepen" && (
                    <div className="p-5 sm:p-6 space-y-6">
                      <PillarNeuroDeck pillar={activePillar} />

                      <div className="space-y-3.5 pt-2 border-t border-[#ECE6DA] dark:border-[#252E42]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                              Cinema TED · Dimensão {activePillar}
                            </p>
                            <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white">
                              Palestras recomendadas em PT-BR
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => setArenaView("ted")}
                            className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                          >
                            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Ver todas as {TED_PERMA_CATALOG.length} palestras</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-3">
                          {recommendedTeds.map((talk) => {
                            const done = completedTedTalkIds.includes(talk.id);
                            return (
                              <button
                                key={talk.id}
                                type="button"
                                onClick={() => handleOpenTedTalkFromPillar(talk.id)}
                                aria-label={`Assistir ${talk.code}: ${talk.titlePt} por ${talk.speaker}`}
                                className="p-3 rounded-xl bg-[#FAF7F2] dark:bg-[#1B2232]/75 hover:bg-[#EFEAE0] dark:hover:bg-[#1B2232] border border-[#E6E0D3] dark:border-[#252E42] text-left transition-colors group flex flex-col gap-2.5 cursor-pointer"
                              >
                                <TedCoverImage
                                  talk={talk}
                                  accentHex={activeVisual.accentHex}
                                  isCompleted={done}
                                  size="compact"
                                />
                                <div className="min-w-0 space-y-1">
                                  <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400 tabular-nums truncate">
                                    {talk.speaker} · {talk.year}
                                  </p>
                                  <p className="text-xs font-semibold text-[#162033] dark:text-white leading-snug line-clamp-2 group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                                    {talk.titlePt}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT 4 COLS: ENXUTO CLARITY PANEL (RADAR / CASCADE + ALEGRIA) */}
            <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-20">
              <section
                aria-label="Painel de clareza PERMA+V"
                className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#242D3F] p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    role="tablist"
                    aria-label="Visualização do painel de clareza"
                    className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F2] dark:bg-[#111622] border border-[#E6E0D3] dark:border-[#252E42]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={clarityTab === "radar"}
                      onClick={() => setClarityTab("radar")}
                      className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        clarityTab === "radar"
                          ? "bg-white dark:bg-[#1B2335] text-[#162033] dark:text-white shadow-xs"
                          : "text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                      }`}
                    >
                      Meu Radar
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={clarityTab === "cascade"}
                      onClick={() => setClarityTab("cascade")}
                      className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1 ${
                        clarityTab === "cascade"
                          ? "bg-white dark:bg-[#1B2335] text-[#162033] dark:text-white shadow-xs"
                          : "text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                      }`}
                    >
                      <Sliders className="w-3 h-3" aria-hidden="true" />
                      <span>Efeito Cascata</span>
                    </button>
                  </div>

                  <span className="font-mono text-xs font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    {currentOverall.toFixed(1)}/10
                  </span>
                </div>

                {clarityTab === "radar" ? (
                  <div className="space-y-3.5">
                    <div className="h-52 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarData}>
                          <PolarGrid stroke="currentColor" strokeOpacity={0.16} />
                          <PolarAngleAxis
                            dataKey="pillar"
                            tick={{ fill: "currentColor", fontSize: 12, fontWeight: 700 }}
                          />
                          <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
                          {baseline && snapshots.length > 1 && (
                            <Radar
                              name="Inicial"
                              dataKey="inicial"
                              stroke="#94A3B8"
                              strokeWidth={1.75}
                              fill="#94A3B8"
                              fillOpacity={0.14}
                              isAnimationActive={false}
                            />
                          )}
                          <Radar
                            name="Atual"
                            dataKey="atual"
                            stroke="#0F766E"
                            strokeWidth={2.25}
                            fill="#0F766E"
                            fillOpacity={0.26}
                            dot={{ r: 3.5, fill: "#D96B16", stroke: "#ffffff", strokeWidth: 1.5 }}
                            isAnimationActive={false}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="pt-3 border-t border-[#ECE6DA] dark:border-[#252E42] space-y-2.5">
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        <strong className="text-[#162033] dark:text-white">
                          Prioridade atual: {PERMA_PILLAR_VISUALS[rechargeRec.recommendedPillar].shortName} ({rechargeRec.recommendedPillar})
                        </strong>{" "}
                        — {rechargeRec.reasonPt}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setRadarDialogMode("pulse");
                          setRadarDialogOpen(true);
                        }}
                        className="w-full min-h-[40px] px-4 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Wind className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{latest ? "Registrar novo pulso (60s)" : "Criar meu ponto de partida"}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <PermaCascadeMiniSim activePillar={activePillar} baseScores={currentScores} />
                )}
              </section>

              {/* Calm Contextual Sra. AlegrIA Card */}
              <section
                aria-label="Apoio contextual da mentora Sra. AlegrIA"
                className="rounded-2xl bg-[#FAF7F2] dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#242D3F] p-5 space-y-3"
              >
                <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  Mentoria Personalizada · Sra. AlegrIA
                </p>
                <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Quer adaptar a prática <strong className="text-[#162033] dark:text-white">“{activeTool.title}”</strong> para sua rotina real ou tirar dúvidas sobre {editorialVisual.shortName}?
                </p>
                <button
                  type="button"
                  onClick={() => openGlobalAlegriaChat({ prompt: hub.alegriaPrompt })}
                  className="w-full min-h-[40px] px-4 rounded-xl border border-[#D8D1C2] dark:border-[#2C3750] bg-white dark:bg-[#1B2232] hover:bg-[#EFEAE0] dark:hover:bg-white/5 text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Conversar sobre {editorialVisual.shortName}</span>
                </button>
              </section>
            </aside>
          </div>
        </div>
      )}

      {/* ─── ON-DEMAND LONGITUDINAL RADAR & 60s PULSE CHECK-IN MODAL ─── */}
      <Dialog open={radarDialogOpen} onOpenChange={setRadarDialogOpen}>
        <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl">
          <DialogHeader>
            <p className="font-mono text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
              Radar Longitudinal PERMA+V
            </p>
            <DialogTitle className="font-editorial text-2xl">
              {radarDialogMode === "radar"
                ? `Índice Geral de Florescimento: ${currentOverall.toFixed(1)}/10`
                : "Pulso Rápido PERMA+V (60 segundos)"}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              {radarDialogMode === "radar"
                ? "Compare seu ponto de partida com seu equilíbrio atual nas seis dimensões."
                : "Avalie de 1 a 10 como cada dimensão esteve na sua semana e salve no histórico local (LGPD Art. 14)."}
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted border border-border">
            <button
              type="button"
              onClick={() => setRadarDialogMode("radar")}
              className={`flex-1 min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                radarDialogMode === "radar"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Ver Radar Comparativo
            </button>
            <button
              type="button"
              onClick={() => setRadarDialogMode("pulse")}
              className={`flex-1 min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                radarDialogMode === "pulse"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Registrar Novo Pulso (+35 XP)
            </button>
          </div>

          {radarDialogMode === "radar" ? (
            <div className="space-y-4">
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="74%" data={radarData}>
                    <PolarGrid stroke="currentColor" strokeOpacity={0.18} />
                    <PolarAngleAxis
                      dataKey="pillar"
                      tick={{ fill: "currentColor", fontSize: 12, fontWeight: 700 }}
                    />
                    <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
                    {baseline && snapshots.length > 1 && (
                      <Radar
                        name="Inicial (T0)"
                        dataKey="inicial"
                        stroke="#94A3B8"
                        strokeWidth={2}
                        fill="#94A3B8"
                        fillOpacity={0.18}
                        isAnimationActive={false}
                      />
                    )}
                    <Radar
                      name="Atual"
                      dataKey="atual"
                      stroke="#0F766E"
                      strokeWidth={2.5}
                      fill="#0F766E"
                      fillOpacity={0.32}
                      dot={{ r: 4, fill: "#D96B16", stroke: "#ffffff", strokeWidth: 1.5 }}
                      isAnimationActive={false}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="rounded-xl bg-muted/50 border border-border p-4 space-y-2.5">
                <p className="font-mono text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  Estratégia Sugerida · {PERMA_PILLAR_VISUALS[rechargeRec.recommendedPillar].shortName} ({rechargeRec.recommendedPillar})
                </p>
                <p className="text-xs text-foreground/90 leading-relaxed">{rechargeRec.reasonPt}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectPillar(rechargeRec.recommendedPillar, true);
                      setArenaView("studio");
                      setRadarDialogOpen(false);
                    }}
                    className="min-h-[38px] px-3.5 rounded-lg bg-foreground text-background text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Praticar dimensão {rechargeRec.recommendedPillar}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRadarDialogOpen(false);
                      openGlobalAlegriaChat({
                        prompt: `No meu Radar PERMA+V, a dimensão prioritária é ${PERMA_PILLAR_VISUALS[rechargeRec.recommendedPillar].shortName} (${rechargeRec.recommendedPillar}). Me dê uma prática rápida de 60 segundos para hoje.`,
                      });
                    }}
                    className="min-h-[38px] px-3.5 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>Pedir dica à AlegrIA</span>
                  </button>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                {snapshots.length === 0
                  ? "Registre seu primeiro pulso para criar seu ponto de partida e acompanhar sua evolução ao longo das semanas."
                  : `${snapshots.length} registro(s) salvo(s) localmente com privacidade (LGPD Art. 14).`}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {(["P", "E", "R", "M", "A", "V"] as PermaDimension[]).map((d) => (
                <div key={d} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-foreground">
                      {d} · {QUICK_PULSE_PROMPTS[d].label}
                    </span>
                    <span className="font-mono tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                      {pulseDraft[d]}/10
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    {QUICK_PULSE_PROMPTS[d].question}
                  </p>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={pulseDraft[d]}
                    onChange={(e) =>
                      setPulseDraft((prev) => ({ ...prev, [d]: Number(e.target.value) }))
                    }
                    className="w-full accent-[#0F766E] h-2 rounded-lg cursor-pointer"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={handleSavePulse}
                className="w-full min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Wind className="w-4 h-4" aria-hidden="true" />
                <span>Salvar Pulso PERMA+V (+35 XP)</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
