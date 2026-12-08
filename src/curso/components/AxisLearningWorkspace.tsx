import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  EyeOff,
  Film,
  FlaskConical,
  Layers,
  Lock,
  Maximize2,
  MessageSquare,
  Minimize2,
  Search,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { axes, levels, permaFramework } from "@/curso/data/courseData";
import type { ModuleContent } from "@/curso/data/axis1Content";
import {
  getAxisEditorialConfig,
  PEDAGOGICAL_CYCLES,
  PEDAGOGICAL_DYNAMICS,
} from "@/curso/data/axisEditorialConfig";
import { getModulePetal } from "@/curso/data/axisModulePetals";
import {
  CURSO_STORAGE_EVENT,
  getLatestPermaAssessment,
  loadCursoProgress,
} from "@/curso/lib/cursoStorage";
import { useAuth } from "@/curso/hooks/useAuth";
import type { AxisModuleChatMeta } from "@/curso/hooks/useAlegriaChat";
import { generateProgressPDF } from "@/curso/utils/pdfGenerator";
import GenericModuleContentCard from "@/curso/components/GenericModuleContentCard";
import ModuleScientificEcosystemCard from "@/curso/components/ModuleScientificEcosystemCard";
import WorldHappinessInteractiveLab from "@/curso/components/WorldHappinessInteractiveLab";
import AlegriaHeroPanel from "@/curso/components/AlegriaHeroPanel";
import AxisToolsLab from "@/curso/components/AxisToolsLab";
import { getModuleVisual } from "@/curso/data/axisModuleMedia";
import { getCourseModuleWelcomeReel } from "@/curso/data/moduleWelcomeReelsData";
import ModuleHeroWelcomeReel from "@/curso/components/ModuleHeroWelcomeReel";
import ModuleQuickCommandDeck from "@/curso/components/ModuleQuickCommandDeck";
import ModuleAprenderStudio from "@/curso/components/ModuleAprenderStudio";
import { EducatorStudioModuleBanner } from "@/components/estudio-educador/EducatorStudioModuleBanner";
import QuizActivity from "@/curso/components/activities/QuizActivity";
import FlashcardsActivity from "@/curso/components/activities/FlashcardsActivity";
import PermaAssessment from "@/curso/components/activities/PermaAssessment";
import EvidenceExplorer from "@/curso/components/activities/EvidenceExplorer";
import VideoLab from "@/curso/components/activities/VideoLab";
import PoesiaPedagogica from "@/curso/components/activities/PoesiaPedagogica";
import DecisionSimulator from "@/curso/components/activities/DecisionSimulator";
import ImplementationTrail from "@/curso/components/activities/ImplementationTrail";
import CodesignStudio from "@/curso/components/activities/CodesignStudio";
import DebateArena from "@/curso/components/activities/DebateArena";
import {
  A11Y_CHANGE_EVENT,
  loadA11yPreferences,
  persistA11yPreferences,
  type A11yPreferences,
} from "@/curso/lib/a11yPreferences";

interface AxisLearningWorkspaceProps {
  axisNumber: number;
  modules: ModuleContent[];
  totalIft: number;
  totalIftPerModule: number;
}

type FocusTab = "aprender" | "praticar" | "aprofundar";

const COMPLETED_DYNAMICS_STORAGE_KEY = "mf_axis_completed_dynamics_v1";

function loadCompletedDynamics(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(COMPLETED_DYNAMICS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string[]>) : {};
  } catch {
    return {};
  }
}

function saveCompletedDynamics(map: Record<string, string[]>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(COMPLETED_DYNAMICS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors cleanly
  }
}

const activityComponents: Record<string, React.FC<{ moduleId: string }>> = {
  adaptive_quiz: QuizActivity,
  flashcards: FlashcardsActivity,
  videolab: VideoLab,
  evidence_explorer: EvidenceExplorer,
  implementation_trail: ImplementationTrail,
  pedagogical_poetry: PoesiaPedagogica,
  decision_simulator: DecisionSimulator,
  codesign_studio: CodesignStudio,
  debate_arena: DebateArena,
};

const AxisLearningWorkspace = ({
  axisNumber,
  modules,
  totalIft,
  totalIftPerModule,
}: AxisLearningWorkspaceProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramMod = parseInt(searchParams.get("modulo") || "0", 10);
  const safeInitialMod = Number.isNaN(paramMod)
    ? 0
    : Math.max(0, Math.min(modules.length - 1, paramMod));
  const paramAct = searchParams.get("atividade") || "";

  const [selectedModule, setSelectedModule] = useState(safeInitialMod);
  const [selectedActivity, setSelectedActivity] = useState(
    paramAct && activityComponents[paramAct] ? paramAct : "flashcards",
  );
  const [requestedTedId, setRequestedTedId] = useState<string | null>(
    searchParams.get("ted") || null,
  );
  const [focusTab, setFocusTab] = useState<FocusTab>(
    paramAct === "perma"
      ? "aprofundar"
      : paramAct && activityComponents[paramAct]
        ? "praticar"
        : "aprender",
  );
  const [showPerma, setShowPerma] = useState(paramAct === "perma");
  const [alegriaOpen, setAlegriaOpen] = useState(false);
  const [alegriaExpanded, setAlegriaExpanded] = useState(false);
  const [focusReading, setFocusReading] = useState<boolean>(
    () => loadA11yPreferences().focusReading,
  );
  const [completedByModule, setCompletedByModule] = useState<Record<string, string[]>>(
    loadCompletedDynamics,
  );

  const { user, profile } = useAuth();
  const isAuthenticated = Boolean(user || profile);
  const config = getAxisEditorialConfig(axisNumber);
  const axisMeta = axes[axisNumber - 1] || axes[0];
  const activeUserId = user?.id || "guest";
  const [guestProgress, setGuestProgress] = useState(() => loadCursoProgress("guest"));

  const userPoints = user ? profile?.total_points || 0 : guestProgress.totalPoints;
  const currentLevel =
    levels.find((l) => userPoints >= l.min && userPoints <= l.max) || levels[0];
  const currentModule = modules[selectedModule] || modules[0];
  const currentModuleId = currentModule?.id || `m${axisNumber}-1`;
  const currentPetal = getModulePetal(selectedModule);
  const currentModuleVisual = getModuleVisual(axisNumber, selectedModule);
  const currentWelcomeReel = useMemo(
    () =>
      getCourseModuleWelcomeReel(currentModuleId, {
        title: currentModule?.title,
        subtitle: currentModule?.subtitle,
        scientist: currentModule?.scientist,
      }),
    [currentModuleId, currentModule?.title, currentModule?.subtitle, currentModule?.scientist],
  );
  const isCurrentModuleLocked = selectedModule > 0 && !isAuthenticated;

  const ActiveComponent = activityComponents[selectedActivity] || FlashcardsActivity;
  const activeDynamicMeta =
    PEDAGOGICAL_DYNAMICS.find((d) => d.id === selectedActivity) ||
    PEDAGOGICAL_DYNAMICS[1];
  const activeDynamicCycle =
    PEDAGOGICAL_CYCLES.find((c) => c.id === activeDynamicMeta.cycle) ||
    PEDAGOGICAL_CYCLES[0];

  const currentModuleMeta: AxisModuleChatMeta = useMemo(
    () => ({
      id: currentModuleId,
      title: currentModule?.title || `Pilar 0${axisNumber}`,
      subtitle: currentModule?.subtitle,
      scientist: currentModule?.scientist,
      keyInsight: currentModule?.keyInsight,
      reference: currentModule?.reference,
    }),
    [axisNumber, currentModule, currentModuleId],
  );

  // Sync focusReading state from AccessibilityMenuButton
  useEffect(() => {
    const onA11yChange = (e: Event) => {
      const detail = (e as CustomEvent<A11yPreferences>).detail;
      if (detail) setFocusReading(detail.focusReading);
    };
    window.addEventListener(A11Y_CHANGE_EVENT, onA11yChange);
    return () => window.removeEventListener(A11Y_CHANGE_EVENT, onA11yChange);
  }, []);

  // Sync URL query params
  useEffect(() => {
    const nextMod = parseInt(searchParams.get("modulo") || "0", 10);
    if (!Number.isNaN(nextMod) && nextMod >= 0 && nextMod < modules.length) {
      setSelectedModule(nextMod);
    }
    const nextAct = searchParams.get("atividade");
    const nextTed = searchParams.get("ted");
    if (nextTed) {
      setRequestedTedId(nextTed);
    }
    if (nextAct === "perma") {
      setShowPerma(true);
      setFocusTab("aprofundar");
    } else if (nextAct && activityComponents[nextAct]) {
      setSelectedActivity(nextAct);
      setFocusTab("praticar");
    } else if (nextAct === "chatbot_ia") {
      setFocusTab("aprender");
    }
  }, [searchParams, modules.length]);

  const markDynamicVisited = useCallback((modId: string, dynId: string) => {
    setCompletedByModule((prev) => {
      const existing = prev[modId] || [];
      if (existing.includes(dynId)) return prev;
      const updated = { ...prev, [modId]: [...existing, dynId] };
      saveCompletedDynamics(updated);
      return updated;
    });
  }, []);

  useEffect(() => {
    if (isCurrentModuleLocked) return;
    if (focusTab === "aprender") {
      markDynamicVisited(currentModuleId, "chatbot_ia");
    } else if (focusTab === "praticar" && selectedActivity) {
      markDynamicVisited(currentModuleId, selectedActivity);
    }
  }, [focusTab, selectedActivity, currentModuleId, isCurrentModuleLocked, markDynamicVisited]);

  const moduleCompletedDynamics = completedByModule[currentModuleId] || [];
  const axisTotalDone = modules.reduce(
    (sum, mod) => sum + (completedByModule[mod.id]?.length || 0),
    0,
  );
  const axisProgressPct = Math.min(
    100,
    Math.round((axisTotalDone / (modules.length * PEDAGOGICAL_DYNAMICS.length)) * 100),
  );

  const [permaScores, setPermaScores] = useState<
    { dimension: string; name: string; score: number }[] | null
  >(null);

  const fetchPermaScores = useCallback(async () => {
    const data = getLatestPermaAssessment(activeUserId);
    if (!user) {
      setGuestProgress(loadCursoProgress("guest"));
    }
    if (data) {
      setPermaScores(
        permaFramework.map((d) => ({
          dimension: d.letter,
          name: d.pt,
          score:
            (data[`${d.letter.toLowerCase()}_score` as keyof typeof data] as number) || 0,
        })),
      );
    } else {
      setPermaScores(null);
    }
  }, [activeUserId, user]);

  useEffect(() => {
    void fetchPermaScores();
    const onStorageUpdate = () => {
      void fetchPermaScores();
    };
    window.addEventListener(CURSO_STORAGE_EVENT, onStorageUpdate);
    return () => window.removeEventListener(CURSO_STORAGE_EVENT, onStorageUpdate);
  }, [fetchPermaScores]);

  const scrollToLearningStage = useCallback(() => {
    if (typeof window === "undefined") return;
    window.setTimeout(() => {
      const el = document.getElementById("course-learning-stage");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  }, []);

  const handleSelectModule = useCallback(
    (idx: number) => {
      const bounded = Math.max(0, Math.min(modules.length - 1, idx));
      setSelectedModule(bounded);
      // Regra pedagógica: ao trocar de módulo, começar sempre em 01 · Aprender
      setFocusTab("aprender");
      const next = new URLSearchParams(searchParams);
      next.set("modulo", String(bounded));
      next.delete("atividade");
      setSearchParams(next, { replace: true });
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [modules.length, searchParams, setSearchParams],
  );

  const handleOpenAlegriaDrawer = useCallback(
    (options?: { prompt?: string; openFacilitator?: boolean }) => {
      setAlegriaOpen(true);
      window.setTimeout(() => {
        if (options?.openFacilitator) {
          window.dispatchEvent(
            new CustomEvent("alegria:ask-context", { detail: { openFacilitator: true } }),
          );
        } else if (options?.prompt) {
          window.dispatchEvent(
            new CustomEvent("alegria:ask-context", { detail: { prompt: options.prompt } }),
          );
        } else {
          window.dispatchEvent(new CustomEvent("alegria:focus-input"));
        }
      }, 140);
    },
    [],
  );

  const handleOpenAprender = useCallback(() => {
    setFocusTab("aprender");
    const next = new URLSearchParams(searchParams);
    next.set("modulo", String(selectedModule));
    next.delete("atividade");
    setSearchParams(next, { replace: true });
    scrollToLearningStage();
  }, [scrollToLearningStage, searchParams, selectedModule, setSearchParams]);

  const handleSelectActivity = useCallback(
    (actId: string) => {
      if (actId === "chatbot_ia") {
        handleOpenAlegriaDrawer();
        return;
      }
      setSelectedActivity(actId);
      setFocusTab("praticar");
      const next = new URLSearchParams(searchParams);
      next.set("modulo", String(selectedModule));
      next.set("atividade", actId);
      if (actId !== "videolab") {
        next.delete("ted");
        setRequestedTedId(null);
      }
      setSearchParams(next, { replace: true });
      scrollToLearningStage();
    },
    [handleOpenAlegriaDrawer, scrollToLearningStage, searchParams, selectedModule, setSearchParams],
  );

  const handleOpenTedTalk = useCallback(
    (tedId: string) => {
      setRequestedTedId(tedId);
      setSelectedActivity("videolab");
      setFocusTab("praticar");
      const next = new URLSearchParams(searchParams);
      next.set("modulo", String(selectedModule));
      next.set("atividade", "videolab");
      next.set("ted", tedId);
      setSearchParams(next, { replace: true });
      scrollToLearningStage();
    },
    [scrollToLearningStage, searchParams, selectedModule, setSearchParams],
  );

  const handleToggleFocusReading = useCallback(() => {
    setFocusReading((prev) => {
      const nextVal = !prev;
      const current = loadA11yPreferences();
      persistA11yPreferences({ ...current, focusReading: nextVal });
      return nextVal;
    });
  }, []);

  const handleExitFocusReading = () => {
    setFocusReading(false);
    const current = loadA11yPreferences();
    persistA11yPreferences({ ...current, focusReading: false });
  };

  const handleTriggerQuickSearch = () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
  };

  // Escape closes AlegrIA drawer
  useEffect(() => {
    if (!alegriaOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setAlegriaOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [alegriaOpen]);

  const practiceDynamics = useMemo(
    () => PEDAGOGICAL_DYNAMICS.filter((d) => d.id !== "chatbot_ia"),
    [],
  );

  const nextSuggestedDynamic = useMemo(() => {
    const idx = practiceDynamics.findIndex((d) => d.id === selectedActivity);
    if (idx === -1 || idx >= practiceDynamics.length - 1) return null;
    return practiceDynamics[idx + 1];
  }, [practiceDynamics, selectedActivity]);

  const handleDownloadPDF = () => {
    generateProgressPDF({
      userName: profile?.full_name || user?.email || "Estudante",
      points: userPoints,
      level: currentLevel,
      moduleProgress: modules.map((m, i) => ({
        name: m.title,
        completed: (completedByModule[m.id]?.length || 0) >= 3 || i < 1,
        pointsEarned: Math.min(
          totalIftPerModule,
          Math.max(0, userPoints - i * totalIftPerModule),
        ),
        totalPoints: totalIftPerModule,
      })),
      permaScores:
        permaScores ||
        permaFramework.map((d) => ({ dimension: d.letter, name: d.pt, score: 0 })),
    });
  };

  const unlockRedirectUrl = `/auth?redirect=${encodeURIComponent(
    `/ciencia-da-felicidade/eixo-${axisNumber}/aprender?modulo=${selectedModule}&atividade=${selectedActivity}`,
  )}`;

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-slate-100 font-ui pb-16 overflow-x-clip">
      {/* ─── Clean Single-Row Study Workspace Sub-Header ─── */}
      <header className="sticky top-[56px] z-30 border-b border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5]/95 dark:bg-[#0F1420]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-13 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={`/ciencia-da-felicidade/eixo-${axisNumber}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Ementa</span>
            </Link>
            <span className="h-4 w-px bg-[#D9D0C1] dark:bg-slate-700 shrink-0" aria-hidden="true" />
            <h1 className="font-editorial font-semibold text-sm sm:text-base truncate text-[#162033] dark:text-white">
              Formação 0{axisNumber} · {axisMeta.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {focusReading && (
              <button
                type="button"
                onClick={handleExitFocusReading}
                className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-lg border border-[#0F766E]/40 bg-[#0F766E]/10 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap"
              >
                <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Sair do Foco</span>
              </button>
            )}

            {/* Quiet Unboxed Progress Telemetry (replaces floating bottom-left dock) */}
            <div className="hidden md:flex items-center gap-2.5 text-xs font-mono tabular-nums text-[#64748B] dark:text-slate-400 pr-1">
              <span>
                <strong className="text-[#162033] dark:text-white">
                  {moduleCompletedDynamics.length}/10
                </strong>{" "}
                dinâmicas
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="text-[#162033] dark:text-white">
                  {userPoints.toLocaleString("pt-BR")}
                </strong>{" "}
                FTs
              </span>
            </div>

            <button
              type="button"
              onClick={handleTriggerQuickSearch}
              aria-label="Buscar no curso (Ctrl+K)"
              title="Buscar no curso (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-lg border border-[#E6DFD0] dark:border-[#2A3347] bg-[#FFFDF9] dark:bg-[#151C2A] hover:bg-[#F3EFE6] dark:hover:bg-slate-800 text-xs font-medium text-[#4A5568] dark:text-slate-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-[10px]">Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPDF}
              aria-label="Baixar dossiê de progresso em PDF"
              title="Exportar dossiê em PDF"
              className="inline-flex items-center justify-center min-h-[34px] min-w-[34px] px-2.5 rounded-lg border border-[#E6DFD0] dark:border-[#2A3347] bg-[#FFFDF9] dark:bg-[#151C2A] hover:bg-[#F3EFE6] dark:hover:bg-slate-800 text-xs font-semibold text-[#162033] dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden xl:inline ml-1.5">PDF</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenAlegriaDrawer()}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg bg-[#162033] hover:bg-[#23324D] dark:bg-[#2DD4BF] dark:hover:bg-[#14B8A6] text-white dark:text-[#08151E] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Mentora AlegrIA</span>
            </button>
          </div>
        </div>

        {/* Hairline Petal Progress Bar */}
        <div className="h-[2px] w-full bg-[#ECE6DA] dark:bg-[#1F2737]">
          <div
            className="h-full transition-all duration-500"
            style={{ width: `${Math.max(axisProgressPct, 4)}%`, backgroundColor: currentPetal.hex }}
          />
        </div>
      </header>

      {/* ─── SECTION 1: CRISP WHITE EDITORIAL HERO WITH SUBTLE INSTITUTE GRID & BRUSHSTROKE WHISPER ─── */}
      <section
        aria-label={`Boas-vindas ao Módulo ${currentPetal.label}: ${currentModule.title}`}
        data-testid="module-welcome-hero-card"
        className="relative overflow-hidden border-b border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#0F1420]"
      >
        {/* Ultra-Subtle Architectural Grid Tinted in Institute Brand Palette (Zero Photographic Clutter) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.55] dark:opacity-[0.28]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,194,203,0.085) 1px, transparent 1px), linear-gradient(to bottom, rgba(254,169,23,0.085) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 88% 82% at 50% 45%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 88% 82% at 50% 45%, #000 35%, transparent 100%)",
          }}
        />

        {/* Delicate Animated 5-Petal Brushstroke Whisper Behind Content */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          initial={{ pathLength: 0.92, opacity: 0.14 }}
          animate={{ opacity: [0.11, 0.19, 0.11], x: [0, 14, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-[108%] -left-[4%] h-[280px] sm:h-[320px]"
        >
          <defs>
            <linearGradient id={`hero-brush-${axisNumber}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00C2CB" stopOpacity="0" />
              <stop offset="18%" stopColor="#00C2CB" stopOpacity="0.85" />
              <stop offset="40%" stopColor="#4EAD2B" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#FFBD0C" stopOpacity="0.9" />
              <stop offset="78%" stopColor="#FEA917" stopOpacity="0.85" />
              <stop offset="92%" stopColor="#D71765" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#D71765" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-20,210 C220,110 470,265 760,155 C1015,58 1225,215 1460,115"
            fill="none"
            stroke={`url(#hero-brush-${axisNumber})`}
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M-20,242 C240,150 495,295 795,186 C1045,94 1245,235 1460,148"
            fill="none"
            stroke={`url(#hero-brush-${axisNumber})`}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.65"
          />
        </motion.svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-11 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
            {/* Left 5 Cols — Joyful Solar Identity + Pedagogical Summary + 1 Primary CTA */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px]">
                <span
                  className="font-bold uppercase tracking-[0.14em]"
                  style={{ color: currentPetal.hex === "#FFBD0C" ? "#9A5B00" : currentPetal.hex }}
                >
                  Formação 0{axisNumber} · Módulo {currentPetal.label} de 0{modules.length}
                </span>
                <span className="text-[#94A3B8]" aria-hidden="true">·</span>
                <span className="text-[#4A5568] dark:text-slate-300 font-semibold">
                  {currentModule.scientist}
                </span>
              </div>

              <h2 className="font-editorial text-2xl sm:text-3xl md:text-[2.15rem] font-bold text-[#162033] dark:text-white leading-[1.12] tracking-tight [text-wrap:balance]">
                {currentModule.title}
              </h2>

              <p className="text-sm sm:text-base text-[#334155] dark:text-slate-200 leading-relaxed font-medium">
                {currentWelcomeReel.hookLine}
              </p>

              {/* Warm Luminous Pedagogical Insight Card */}
              <div className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-white/85 dark:bg-[#151D2D]/85 backdrop-blur-md p-4 space-y-1.5 shadow-xs">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Síntese-âncora deste módulo
                </p>
                <p className="text-xs sm:text-[13px] text-[#334155] dark:text-slate-200 leading-relaxed">
                  {currentModule.keyInsight}
                </p>
              </div>

              {/* Clean Tabular Telemetry (Zero static pills) */}
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-xs tabular-nums text-[#4A5568] dark:text-slate-300">
                <span>10 dinâmicas ativas</span>
                <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                <span>+{totalIftPerModule} FTs</span>
                <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                <span>Boas-vindas {currentWelcomeReel.durationLabel}</span>
              </div>

              {/* Single Primary CTA */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleOpenAprender}
                  data-testid="hero-start-aprender-cta"
                  className="min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-bold inline-flex items-center gap-2 shadow-md transition-transform hover:scale-[1.01] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Começar em 01 · Aprender</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right 7 Cols — Humanized-Voice Explanatory Video-Slider */}
            <div className="lg:col-span-7 min-w-0">
              <ModuleHeroWelcomeReel
                reel={currentWelcomeReel}
                heroImageUrl={currentModuleVisual.src}
                heroAlt={currentModuleVisual.alt}
                heroObjectPosition={currentModuleVisual.objectPosition}
                onStartLearning={handleOpenAprender}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: ELEVATED 4-STATION COMMAND DECK ─── */}
      <ModuleQuickCommandDeck
        moduleLabel={currentPetal.label}
        moduleTitle={currentModule.title}
        activeTab={focusTab}
        activeActivity={selectedActivity}
        completedDynamics={moduleCompletedDynamics}
        petalHex={currentPetal.hex}
        onOpenAprender={handleOpenAprender}
        onOpenActivity={handleSelectActivity}
        onOpenAlegria={() => handleOpenAlegriaDrawer()}
      />

      <div id="course-learning-stage" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 scroll-mt-24">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* ─── Modern Institutional Left Sidebar (Clean Hairlines, Unified 1.75px Strokes) ─── */}
          {!focusReading && (
            <aside className="order-2 lg:order-1 w-full lg:w-[272px] shrink-0 lg:sticky lg:top-[120px] space-y-4">
              {/* 1. 5 Petal-Coded Modules Navigator */}
              <div className="rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
                    Módulos · Formação 0{axisNumber}
                  </span>
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    {axisProgressPct}%
                  </span>
                </div>

                <div className="space-y-1" role="tablist" aria-label="Módulos do pilar">
                  {modules.map((mod, idx) => {
                    const petal = getModulePetal(idx);
                    const isSelected = selectedModule === idx;
                    const isLocked = idx > 0 && !isAuthenticated;
                    const modCount = completedByModule[mod.id]?.length || 0;
                    const shortTitle = mod.title.split(":")[0].split("—")[0].trim();

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectModule(idx)}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer border ${
                          isSelected
                            ? `${petal.softBgClass} ${petal.borderClass} text-[#162033] dark:text-white font-semibold`
                            : "border-transparent text-[#4A5568] dark:text-slate-300 hover:bg-[#FAF9F5] dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <span
                          className="h-7 w-7 rounded-lg font-mono text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: isSelected ? petal.hex : undefined,
                            color: isSelected ? petal.buttonTextHex : undefined,
                          }}
                        >
                          {isSelected ? (
                            petal.label
                          ) : (
                            <span
                              className={`h-7 w-7 rounded-lg border border-[#E6DFD0] dark:border-[#2A3347] bg-[#FAF9F5] dark:bg-[#0F1420] flex items-center justify-center ${petal.inkClass}`}
                            >
                              {petal.label}
                            </span>
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs leading-snug truncate">{shortTitle}</p>
                          <div className="mt-1 flex items-center gap-2">
                            <div className="flex-1 h-1 rounded-full bg-[#ECE6DA] dark:bg-[#252E42] overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${Math.round((modCount / 10) * 100)}%`,
                                  backgroundColor: petal.hex,
                                }}
                              />
                            </div>
                            <span className="font-mono text-[10px] tabular-nums text-[#64748B] dark:text-slate-400 shrink-0">
                              {modCount}/10
                            </span>
                          </div>
                        </div>

                        {isLocked && (
                          <Lock
                            className="h-3.5 w-3.5 text-[#94A3B8] shrink-0"
                            strokeWidth={1.75}
                            aria-label="Requer conta gratuita"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. 10 Active Learning Dynamics (4 Cognitive Cycles) */}
              <div className="rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] p-3.5 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
                    10 Dinâmicas · Módulo {currentPetal.label}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-[#64748B] dark:text-slate-400">
                    {moduleCompletedDynamics.length}/10
                  </span>
                </div>

                <nav aria-label="10 dinâmicas pedagógicas em 4 ciclos" className="space-y-3">
                  {PEDAGOGICAL_CYCLES.map((cycle) => {
                    const cycleItems = PEDAGOGICAL_DYNAMICS.filter(
                      (d) => d.cycle === cycle.id,
                    );
                    return (
                      <div key={cycle.id} className="space-y-1">
                        <p className="px-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                          {cycle.index} · {cycle.title}
                        </p>

                        <div className="space-y-0.5">
                          {cycleItems.map((dyn) => {
                            const DynIcon = dyn.icon;
                            const isActive =
                              (dyn.id === "chatbot_ia" && alegriaOpen) ||
                              (dyn.id === selectedActivity && focusTab === "praticar");
                            const isVisited = moduleCompletedDynamics.includes(dyn.id);

                            return (
                              <button
                                key={dyn.id}
                                type="button"
                                onClick={() => handleSelectActivity(dyn.id)}
                                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-xl text-left transition-colors text-xs cursor-pointer ${
                                  isActive
                                    ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E] font-semibold"
                                    : "text-[#334155] dark:text-slate-300 hover:bg-[#FAF9F5] dark:hover:bg-slate-800/60 font-medium"
                                }`}
                              >
                                <span
                                  className={`h-6 w-6 rounded-lg flex items-center justify-center shrink-0 ${
                                    isActive
                                      ? "bg-white/15 dark:bg-slate-950/15"
                                      : "bg-[#FAF9F5] dark:bg-[#0F1420] border border-[#ECE6DA] dark:border-[#242D3F] text-[#4A5568] dark:text-slate-400"
                                  }`}
                                  aria-hidden="true"
                                >
                                  <DynIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
                                </span>
                                <span className="flex-1 truncate">{dyn.name}</span>
                                <span className="inline-flex items-center gap-1 shrink-0">
                                  {isVisited && !isActive && (
                                    <CheckCircle2
                                      className="h-3.5 w-3.5 text-[#4EAD2B]"
                                      strokeWidth={2}
                                      aria-label="Explorada"
                                    />
                                  )}
                                  <span
                                    className={`font-mono text-[10px] tabular-nums ${
                                      isActive ? "opacity-85" : "text-[#64748B] dark:text-slate-400"
                                    }`}
                                  >
                                    +{dyn.points}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </nav>
              </div>

              {/* Contextual Educator Studio CTA — always bound to the active module */}
              <EducatorStudioModuleBanner
                variant="compact"
                moduleKey={`felicidade:${currentModuleId}`}
                moduleLabel={`Formação 0${axisNumber} · Módulo ${currentPetal.label}`}
                moduleTitle={currentModule?.title || `Módulo ${currentPetal.label}`}
                programLabel={`Formação 0${axisNumber} · Ciência da Felicidade`}
              />
            </aside>
          )}

          {/* ─── Focused Main Learning Stage (1 Task at a Time) ─── */}
          <main
            className={`order-1 lg:order-2 w-full flex-1 min-w-0 space-y-5 ${
              focusReading ? "max-w-4xl mx-auto" : ""
            }`}
          >

            {/* Graceful Soft Auth Lock for Modules 02–05 when Guest */}
            {isCurrentModuleLocked ? (
              <section
                data-testid="module-soft-lock-card"
                className="rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] p-8 sm:p-10 text-center space-y-5"
              >
                <div
                  className="mx-auto h-14 w-14 rounded-2xl flex items-center justify-center"
                  style={{
                    backgroundColor: currentPetal.hex,
                    color: currentPetal.buttonTextHex,
                  }}
                >
                  <Lock className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <div className="max-w-lg mx-auto space-y-2">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                    Módulo {currentPetal.label} · Acesso Gratuito com Conta
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white leading-tight [text-wrap:balance]">
                    Crie sua conta gratuita para desbloquear os Módulos 02 a 05
                  </h3>
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    Ao criar sua conta em segundos, você salva seus pontos <strong>FTs</strong>,
                    seu diagnóstico PERMA+V e libera imediatamente todas as 50 dinâmicas do Pilar
                    0{axisNumber}.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <Link
                    to={unlockRedirectUrl}
                    className="min-h-[46px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Sparkles className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Criar conta gratuita agora</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleSelectModule(0)}
                    className="min-h-[46px] px-5 rounded-xl border border-[#D9D0C1] dark:border-slate-700 bg-white dark:bg-[#1B2233] hover:bg-[#F3EFE6] dark:hover:bg-slate-800 text-sm font-semibold text-[#162033] dark:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Voltar ao Módulo 01 gratuito
                  </button>
                </div>
              </section>
            ) : (
              <>
                {/* Clean 3-Tab Cognitive Focus Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] p-1.5">
                  <div className="flex flex-wrap items-center gap-1" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={focusTab === "aprender"}
                      onClick={() => setFocusTab("aprender")}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        focusTab === "aprender"
                          ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E]"
                          : "text-[#4A5568] dark:text-slate-300 hover:bg-[#FAF9F5] dark:hover:bg-slate-800"
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>1. Aprender</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={focusTab === "praticar"}
                      onClick={() => setFocusTab("praticar")}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        focusTab === "praticar"
                          ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E]"
                          : "text-[#4A5568] dark:text-slate-300 hover:bg-[#FAF9F5] dark:hover:bg-slate-800"
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>2. Praticar</span>
                      <span className="font-mono text-[10px] opacity-80">
                        · {activeDynamicMeta.name}
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={focusTab === "aprofundar"}
                      onClick={() => setFocusTab("aprofundar")}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        focusTab === "aprofundar"
                          ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E]"
                          : "text-[#4A5568] dark:text-slate-300 hover:bg-[#FAF9F5] dark:hover:bg-slate-800"
                      }`}
                    >
                      <Compass className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>3. Aprofundar &amp; PERMA+V</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPerma(true)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#0F766E]/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Target className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Autoavaliação PERMA+V</span>
                  </button>
                </div>

                {/* Focused Stage Content */}
                <AnimatePresence mode="wait">
                  {focusTab === "aprender" && (
                    <motion.div
                      key={`aprender-${currentModuleId}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-6"
                    >
                      {/* 9 Inovações de Design Instrucional Gráfico + Carrossel 3D Interativo */}
                      <ModuleAprenderStudio
                        mod={currentModule}
                        accentColor={currentPetal.hex}
                        focusReading={focusReading}
                        onToggleFocusReading={handleToggleFocusReading}
                        onStartNextDynamic={handleSelectActivity}
                        onOpenTedTalk={handleOpenTedTalk}
                        onAskAlegria={(prompt) => handleOpenAlegriaDrawer({ prompt })}
                      />

                      {/* Leitura Completa de Referência e Navegação entre Módulos */}
                      <GenericModuleContentCard
                        modules={modules}
                        selectedModule={selectedModule}
                        accentColor={currentPetal.hex}
                        axisNumber={axisNumber}
                        onSelectModule={handleSelectModule}
                        onStartNextDynamic={handleSelectActivity}
                        onAskAlegria={(prompt) => handleOpenAlegriaDrawer({ prompt })}
                        onOpenFacilitator={() =>
                          handleOpenAlegriaDrawer({ openFacilitator: true })
                        }
                      />
                    </motion.div>
                  )}

                  {focusTab === "praticar" && (
                    <motion.div
                      key={`praticar-${selectedActivity}-${currentModuleId}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      {/* Clean Dynamic Orientation Ribbon */}
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] px-4 py-3">
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                            Ciclo {activeDynamicCycle.index} · {activeDynamicCycle.title} · Módulo{" "}
                            {currentPetal.label}
                          </p>
                          <p className="text-sm font-semibold text-[#162033] dark:text-white mt-0.5">
                            {activeDynamicMeta.name} — {activeDynamicMeta.description}
                          </p>
                        </div>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#4A5568] dark:text-slate-300 shrink-0">
                          +{activeDynamicMeta.points} FTs · {activeDynamicMeta.duration}
                        </span>
                      </div>

                      {selectedActivity === "videolab" ? (
                        <VideoLab
                          moduleId={currentModuleId}
                          initialTedId={requestedTedId}
                        />
                      ) : (
                        <ActiveComponent moduleId={currentModuleId} />
                      )}

                      {/* Guided Next-Step Navigation Footer */}
                      <div className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#151C2A] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setFocusTab("aprender")}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl border border-[#E6DFD0] dark:border-[#2A3347] bg-[#FAF9F5] dark:bg-[#0F1420] hover:bg-[#F2EDE3] dark:hover:bg-slate-800 text-xs font-semibold text-[#162033] dark:text-white transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                          <span>Voltar à Aula</span>
                        </button>

                        {nextSuggestedDynamic ? (
                          <button
                            type="button"
                            onClick={() => handleSelectActivity(nextSuggestedDynamic.id)}
                            className="inline-flex items-center gap-2 min-h-[38px] px-4 rounded-xl text-xs font-semibold transition-opacity hover:opacity-95 cursor-pointer"
                            style={{
                              backgroundColor: currentPetal.hex,
                              color: currentPetal.buttonTextHex,
                            }}
                          >
                            <span>
                              Próxima dinâmica: {nextSuggestedDynamic.name} (+
                              {nextSuggestedDynamic.points} FTs)
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>
                        ) : selectedModule < modules.length - 1 ? (
                          <button
                            type="button"
                            onClick={() => {
                              handleSelectModule(selectedModule + 1);
                              setFocusTab("aprender");
                            }}
                            className="inline-flex items-center gap-2 min-h-[38px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <span>Avançar para o Módulo 0{selectedModule + 2}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>
                        ) : null}
                      </div>
                    </motion.div>
                  )}

                  {focusTab === "aprofundar" && (
                    <motion.div
                      key={`aprofundar-${currentModuleId}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-6"
                    >
                      <ModuleScientificEcosystemCard
                        moduleId={currentModuleId}
                        moduleTitle={currentModule.title}
                        axisNumber={axisNumber}
                        accentColor={config.accentHex}
                        onAskAlegria={(prompt) => handleOpenAlegriaDrawer({ prompt })}
                      />
                      <AxisToolsLab axisId={String(axisNumber)} axisAccent={config.accentHex} />
                      {axisNumber === 7 && <WorldHappinessInteractiveLab compact />}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Immersive Extensions Strip: Direct Launch to Interactive Articles & 45 TEDs Studio with 1-Click Return */}
                <section
                  aria-label="Experiências imersivas complementares do módulo"
                  data-testid="module-immersive-extensions"
                  className="pt-2 grid sm:grid-cols-2 gap-4"
                >
                  <Link
                    to={`/ciencia-da-felicidade/artigos?eixo=${axisNumber}&from=${encodeURIComponent(
                      `/ciencia-da-felicidade/eixo-${axisNumber}/aprender?modulo=${selectedModule}`,
                    )}`}
                    className="group relative rounded-2xl overflow-hidden bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] hover:border-[#00C2CB]/70 p-5 flex items-start gap-4 transition-all hover:-translate-y-0.5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#00C2CB] via-[#4EAD2B] to-transparent"
                    />
                    <span
                      className="h-11 w-11 rounded-xl bg-[#00C2CB]/12 text-[#00767D] dark:text-[#5CE8F0] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <FlaskConical className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00767D] dark:text-[#5CE8F0]">
                        Simulações Científicas · +30 FTs
                      </p>
                      <h3 className="font-editorial text-base font-semibold text-[#162033] dark:text-white leading-snug group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                        Experimentar Artigos Interativos
                      </h3>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        Manipule o Atlas Somático, Harvard 85 Anos e o Museu de Ilusões — com
                        botão de retorno direto para este módulo.
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-[#94A3B8] group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleSelectActivity("videolab")}
                    className="group relative text-left rounded-2xl overflow-hidden bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] hover:border-[#FEA917]/75 p-5 flex items-start gap-4 transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#FEA917] via-[#D71765] to-transparent"
                    />
                    <span
                      className="h-11 w-11 rounded-xl bg-[#FEA917]/15 text-[#9A5B00] dark:text-[#FFD075] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Film className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9A5B00] dark:text-[#FFD075]">
                        4 Passos na Página · Diploma PDF · +40 FTs
                      </p>
                      <h3 className="font-editorial text-base font-semibold text-[#162033] dark:text-white leading-snug group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                        Assistir TEDs &amp; Conquistar Diploma aqui
                      </h3>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        Abra o VideoLab Curado sem sair da página: assista ao TED legendado, faça 3 cartões, vença 3 perguntas e emita seu Diploma em PDF.
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-[#94A3B8] group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </section>
              </>
            )}
          </main>
        </div>
      </div>

      {/* ─── Contextual Slide-Over Drawer for Sra. AlegrIA (Opened from Header CTA, Zero Floating Overlap) ─── */}
      <AnimatePresence>
        {alegriaOpen && (
          <>
            <motion.div
              key="alegria-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setAlegriaOpen(false)}
              className="fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              key="alegria-drawer-panel"
              id={`axis-alegria-drawer-${axisNumber}`}
              role="dialog"
              aria-modal="true"
              aria-label={`Mentoria Sra. AlegrIA — Pilar 0${axisNumber}`}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 36 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className={`fixed inset-y-0 right-0 z-[70] w-full flex flex-col bg-[#FAF9F5] dark:bg-[#0F1420] border-l border-[#E6DFD0] dark:border-[#273043] shadow-[0_24px_80px_rgba(8,21,30,0.45)] transition-[max-width] duration-200 ${
                alegriaExpanded
                  ? "sm:max-w-[min(960px,calc(100vw-24px))]"
                  : "sm:max-w-[min(740px,calc(100vw-24px))]"
              }`}
            >
              <div className="px-4 py-3 border-b border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#151C2A] flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                    Pilar 0{axisNumber} · Módulo {currentPetal.label} de 0{modules.length}
                  </p>
                  <p className="text-sm font-semibold text-[#162033] dark:text-white truncate">
                    {currentModule.title}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setAlegriaExpanded((v) => !v)}
                    className="hidden sm:inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-xl border border-[#E6DFD0] dark:border-[#2A3347] bg-[#FAF9F5] dark:bg-[#0F1420] hover:bg-[#F2EDE3] text-xs font-semibold text-[#4A5568] dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    {alegriaExpanded ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        Reduzir
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        Ampliar
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    data-testid="axis-alegria-close-btn"
                    onClick={() => setAlegriaOpen(false)}
                    aria-label="Fechar janela da Sra. AlegrIA"
                    className="min-h-[34px] px-3 rounded-xl bg-[#162033] hover:bg-rose-600 text-white dark:bg-white dark:text-[#111827] dark:hover:bg-rose-500 dark:hover:text-white inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Fechar</span>
                  </button>
                </div>
              </div>

              <div className="flex-1 min-h-0 p-3 flex flex-col">
                <AlegriaHeroPanel
                  onPermaComplete={fetchPermaScores}
                  axisId={String(axisNumber)}
                  moduleId={currentModuleId}
                  moduleMeta={currentModuleMeta}
                  accentColor={config.accentHex}
                  fullHeight
                />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* PERMA+V Assessment Modal */}
      <AnimatePresence>
        {showPerma && (
          <motion.div
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPerma(false)}
          >
            <motion.div
              className="w-full max-w-3xl rounded-2xl bg-card border border-border shadow-xl overflow-hidden"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <PermaAssessment
                moduleId={currentModuleId}
                onClose={() => {
                  setShowPerma(false);
                  void fetchPermaScores();
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AxisLearningWorkspace;
