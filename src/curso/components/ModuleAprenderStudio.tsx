import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Film,
  FlaskConical,
  GraduationCap,
  Heart,
  HelpCircle,
  Lightbulb,
  MessageSquare,
  NotebookPen,
  Pause,
  Play,
  Quote,
  RotateCcw,
  RotateCw,
  Sparkles,
  Timer,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { ModuleContent } from "@/curso/data/axis1Content";
import { CONCEPT_CAROUSEL_MEDIA } from "@/curso/data/axisModuleMedia";
import {
  getModuleLearningBlueprint,
  type ConceptCardAction,
  type LearningDepthLens,
  type LifeContextLens,
} from "@/curso/data/moduleLearningBlueprintsData";
import {
  speakLivelyPtBr,
  stopLivelyPtBrSpeech,
} from "@/lib/audio/ptBrVoiceEngine";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";

interface ModuleAprenderStudioProps {
  mod: ModuleContent;
  accentColor: string;
  focusReading?: boolean;
  onToggleFocusReading?: () => void;
  onStartNextDynamic?: (dynamicId: string) => void;
  onOpenTedTalk?: (tedId: string) => void;
  onAskAlegria?: (prompt: string) => void;
}

interface PersistedAprenderState {
  clarityScore: number | null;
  experimentNote: string;
  experimentDone: boolean;
  insightNote: string;
  quickCheckPassed: boolean;
}

const DEFAULT_PERSISTED: PersistedAprenderState = {
  clarityScore: null,
  experimentNote: "",
  experimentDone: false,
  insightNote: "",
  quickCheckPassed: false,
};

function storageKey(moduleId: string) {
  return `mf_aprender_studio_v1_${moduleId}`;
}

function loadAprenderState(moduleId: string): PersistedAprenderState {
  if (typeof window === "undefined") return DEFAULT_PERSISTED;
  try {
    const raw = window.localStorage.getItem(storageKey(moduleId));
    if (!raw) return DEFAULT_PERSISTED;
    return { ...DEFAULT_PERSISTED, ...(JSON.parse(raw) as Partial<PersistedAprenderState>) };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

function saveAprenderState(moduleId: string, state: PersistedAprenderState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(moduleId), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export default function ModuleAprenderStudio({
  mod,
  accentColor,
  focusReading = false,
  onToggleFocusReading,
  onStartNextDynamic,
  onOpenTedTalk,
  onAskAlegria,
}: ModuleAprenderStudioProps) {
  const shouldReduceMotion = useReducedMotion();
  const blueprint = useMemo(
    () =>
      getModuleLearningBlueprint(mod.id, {
        title: mod.title,
        subtitle: mod.subtitle,
        keyInsight: mod.keyInsight,
        scientist: mod.scientist,
        reference: mod.reference,
      }),
    [mod.id, mod.keyInsight, mod.reference, mod.scientist, mod.subtitle, mod.title],
  );

  // Innovation 1: Selected diagram node
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    blueprint.diagramNodes[0]?.id ?? "",
  );
  // Innovation 2: Adaptive reading depth + 3D Concept Carousel index
  const [depthLens, setDepthLens] = useState<LearningDepthLens>("essencial");
  const [carouselIdx, setCarouselIdx] = useState<number>(0);
  const [carouselDir, setCarouselDir] = useState<1 | -1>(1);
  // Innovation 3: Myth vs Science flip state
  const [flippedMyths, setFlippedMyths] = useState<Record<string, boolean>>({});
  // Innovation 4: Selected glossary term
  const [activeTerm, setActiveTerm] = useState<string | null>(
    blueprint.glossary[0]?.term ?? null,
  );
  // Innovation 5: Life context lens
  const [lifeContext, setLifeContext] = useState<LifeContextLens>("pessoal");
  // Innovation 6: 90s micro-experiment timer
  const [timerSec, setTimerSec] = useState<number>(blueprint.microExperiment.durationSec);
  const [timerRunning, setTimerRunning] = useState(false);
  // Innovation 7: Quick check answer
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  // Innovation 8: Copy quote feedback
  const [copiedQuote, setCopiedQuote] = useState(false);
  // Innovation 9: Audio narrator state
  const [isNarrating, setIsNarrating] = useState(false);

  // Persisted notes & scores
  const [savedState, setSavedState] = useState<PersistedAprenderState>(() =>
    loadAprenderState(mod.id),
  );
  const timerIntervalRef = useRef<number | null>(null);
  const diagramSectionRef = useRef<HTMLElement | null>(null);

  // Reset cleanly on module switch
  useEffect(() => {
    stopLivelyPtBrSpeech();
    setIsNarrating(false);
    setSelectedNodeId(blueprint.diagramNodes[0]?.id ?? "");
    setDepthLens("essencial");
    setCarouselIdx(0);
    setCarouselDir(1);
    setFlippedMyths({});
    setActiveTerm(blueprint.glossary[0]?.term ?? null);
    setLifeContext("pessoal");
    setTimerRunning(false);
    setTimerSec(blueprint.microExperiment.durationSec);
    setPickedOption(null);
    setSavedState(loadAprenderState(mod.id));
  }, [mod.id, blueprint]);

  // Countdown effect for Innovation 6
  useEffect(() => {
    if (!timerRunning) {
      if (timerIntervalRef.current !== null) {
        window.clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
      return;
    }

    timerIntervalRef.current = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setSavedState((curr) => {
            const next = { ...curr, experimentDone: true };
            saveAprenderState(mod.id, next);
            return next;
          });
          triggerAcademyCelebration({
            milestone: "mission_complete",
            title: "Micro-experimento concluído!",
            subtitle: "Você transformou teoria em experiência vivida em 90 segundos.",
            contextLabel: mod.id.toUpperCase(),
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerIntervalRef.current !== null) {
        window.clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [timerRunning, mod.id]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => stopLivelyPtBrSpeech();
  }, []);

  const persistUpdate = (patch: Partial<PersistedAprenderState>) => {
    setSavedState((prev) => {
      const next = { ...prev, ...patch };
      saveAprenderState(mod.id, next);
      return next;
    });
  };

  const activeNode =
    blueprint.diagramNodes.find((n) => n.id === selectedNodeId) ??
    blueprint.diagramNodes[0];

  const activeDepth = blueprint.depthLenses[depthLens];
  const activeContextData = blueprint.lifeContexts[lifeContext];
  const activeGlossaryItem =
    blueprint.glossary.find((g) => g.term === activeTerm) ?? blueprint.glossary[0];

  const conceptCards = blueprint.conceptCarousel;
  const totalConceptCards = conceptCards.length;
  const safeCarouselIdx = ((carouselIdx % totalConceptCards) + totalConceptCards) % totalConceptCards;
  const activeConceptCard = conceptCards[safeCarouselIdx];
  const prevConceptCard =
    conceptCards[(safeCarouselIdx - 1 + totalConceptCards) % totalConceptCards];
  const nextConceptCard = conceptCards[(safeCarouselIdx + 1) % totalConceptCards];

  const stepConceptCarousel = (delta: 1 | -1) => {
    setCarouselDir(delta);
    setCarouselIdx((curr) => (curr + delta + totalConceptCards) % totalConceptCards);
  };

  const selectConceptCard = (idx: number) => {
    if (idx === safeCarouselIdx) return;
    setCarouselDir(idx > safeCarouselIdx ? 1 : -1);
    setCarouselIdx(idx);
  };

  const handleConceptDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x <= -42 || info.velocity.x <= -320) {
      stepConceptCarousel(1);
    } else if (info.offset.x >= 42 || info.velocity.x >= 320) {
      stepConceptCarousel(-1);
    }
  };

  const handleConceptCta = (action: ConceptCardAction) => {
    if (action.type === "ted") {
      if (onOpenTedTalk) {
        onOpenTedTalk(action.tedId);
      } else if (onStartNextDynamic) {
        onStartNextDynamic("videolab");
      }
      return;
    }
    if (action.type === "dynamic") {
      onStartNextDynamic?.(action.dynamicId);
      return;
    }
    if (action.type === "diagram_node") {
      setSelectedNodeId(action.nodeId);
      diagramSectionRef.current?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "center",
      });
      return;
    }
    if (action.type === "alegria") {
      onAskAlegria?.(action.prompt);
    }
  };

  const handleToggleNarration = () => {
    if (isNarrating) {
      stopLivelyPtBrSpeech();
      setIsNarrating(false);
      return;
    }
    setIsNarrating(true);
    const spokenText = `${mod.title}. ${activeDepth.summary} ${conceptCards
      .map((c) => `${c.title}: ${c.lensCopy[depthLens]}`)
      .join(". ")}. Insight central: ${mod.keyInsight}`;
    speakLivelyPtBr(spokenText, {
      rate: 1.03,
      onEnd: () => setIsNarrating(false),
    });
  };

  const handlePickQuickCheck = (idx: number) => {
    setPickedOption(idx);
    if (idx === blueprint.quickCheck.correctIndex) {
      persistUpdate({ quickCheckPassed: true });
      triggerAcademyCelebration({
        milestone: "correct_answer",
        title: "Conceito dominado!",
        subtitle: "Excelente compreensão na checagem rápida do módulo.",
        contextLabel: mod.id.toUpperCase(),
      });
    }
  };

  const handleCopyQuoteAndInsight = async () => {
    const lines = [
      `“${blueprint.anchorQuote.quote}” — ${blueprint.anchorQuote.author} (${blueprint.anchorQuote.work})`,
      savedState.insightNote.trim()
        ? `\nMeu insight (${mod.title}): ${savedState.insightNote.trim()}`
        : "",
    ]
      .filter(Boolean)
      .join("");
    try {
      await navigator.clipboard.writeText(lines);
      setCopiedQuote(true);
      setTimeout(() => setCopiedQuote(false), 2200);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  const timerMinutes = String(Math.floor(timerSec / 60)).padStart(2, "0");
  const timerSeconds = String(timerSec % 60).padStart(2, "0");

  return (
    <div className="space-y-6" data-testid="module-aprender-studio">
      {/* ─── TOP CONTROL BAR: Innovation 2 (Depth Lenses) + Innovation 9 (Audio & Focus Mode) ─── */}
      <div className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3.5 border-b border-[#ECE6DA] dark:border-[#242D3F]">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#2DD4BF]">
              01 · Aprender · Design Instrucional Interativo
            </p>
            <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#162033] dark:text-white">
              Escolha a profundidade da sua leitura agora
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Innovation 9: Audio Narrator */}
            <button
              type="button"
              onClick={handleToggleNarration}
              className={`min-h-[38px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isNarrating
                  ? "border-[#0F766E] bg-[#0F766E] text-white"
                  : "border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1B2435] text-[#162033] dark:text-slate-100 hover:border-[#0F766E]/50"
              }`}
            >
              {isNarrating ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Parar leitura</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Ouvir resumo</span>
                </>
              )}
            </button>

            {/* Innovation 9: Focus Reading Mode */}
            {onToggleFocusReading && (
              <button
                type="button"
                onClick={onToggleFocusReading}
                className={`min-h-[38px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  focusReading
                    ? "border-[#0F766E] bg-[#0F766E]/12 text-[#0F766E] dark:text-[#2DD4BF]"
                    : "border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1B2435] text-[#162033] dark:text-slate-100 hover:border-[#0F766E]/50"
                }`}
              >
                {focusReading ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sair do Foco</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                    <span>Leitura Focada</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Innovation 2: 3-Level Depth Switcher */}
        <div
          role="tablist"
          aria-label="Nível de profundidade da leitura"
          className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#242D3F]"
        >
          {(
            [
              { id: "essencial", label: "Essencial", sub: "2 min", icon: Sparkles },
              { id: "completo", label: "Completo", sub: "5 min", icon: BookOpen },
              { id: "cientista", label: "Cientista", sub: "Rigor", icon: FlaskConical },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = depthLens === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDepthLens(tab.id)}
                className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? "bg-white dark:bg-[#1A2438] text-[#162033] dark:text-white shadow-xs"
                    : "text-[#4A5568] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                <span>{tab.label}</span>
                <span className="font-mono text-[10px] opacity-70">· {tab.sub}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={`${mod.id}-${depthLens}-summary`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="text-sm sm:text-[15px] text-[#162033] dark:text-slate-100 leading-relaxed font-medium max-w-[70ch]"
          >
            {activeDepth.summary}
          </motion.p>
        </AnimatePresence>

        {/* ─── INTERACTIVE 3D PERSPECTIVE CONCEPT CAROUSEL (3 Core Pillars with Correlated Images & Live CTAs) ─── */}
        <div
          data-testid="module-concept-3d-carousel"
          className="pt-2 space-y-4"
        >
          {/* Numbered Pillar Quick-Jump Tabs + Prev/Next Arrows */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div
              role="tablist"
              aria-label="Três conceitos centrais do módulo"
              className="flex flex-wrap items-center gap-1.5"
            >
              {conceptCards.map((card, idx) => {
                const isSelected = idx === safeCarouselIdx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectConceptCard(idx)}
                    className={`min-h-[36px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-[#162033] dark:bg-white text-white dark:text-[#0F1420] border-[#162033] dark:border-white shadow-xs"
                        : "bg-[#FAF9F5] dark:bg-[#0F1420] text-[#4A5568] dark:text-slate-300 border-[#E6DFD0] dark:border-[#273043] hover:border-[#0F766E]/55"
                    }`}
                  >
                    <span
                      className="font-mono text-[10px] font-bold tabular-nums"
                      style={{
                        color: isSelected
                          ? card.petalHex === "#FFBD0C"
                            ? "#FFBD0C"
                            : card.petalHex
                          : "#64748B",
                      }}
                    >
                      {card.indexLabel}.
                    </span>
                    <span>{card.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => stepConceptCarousel(-1)}
                aria-label="Conceito anterior no carrossel 3D"
                className="h-9 w-9 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#1B2435] hover:border-[#0F766E] text-[#162033] dark:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepConceptCarousel(1)}
                aria-label="Próximo conceito no carrossel 3D"
                className="h-9 w-9 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#1B2435] hover:border-[#0F766E] text-[#162033] dark:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 3D Perspective Stage */}
          <div
            className="relative flex items-center justify-center py-2 sm:py-3"
            style={{ perspective: "1400px" }}
          >
            {/* Left 3D Angled Neighbor Card (Clickable to Rotate Left) */}
            {prevConceptCard && prevConceptCard.id !== activeConceptCard.id && (
              <button
                type="button"
                onClick={() => stepConceptCarousel(-1)}
                aria-label={`Ir para conceito anterior: ${prevConceptCard.title}`}
                className="hidden md:flex absolute left-0 top-5 bottom-5 w-[34%] rounded-2xl overflow-hidden border border-[#E6DFD0] dark:border-[#2A3347] bg-[#162033] text-left flex-col justify-end p-4 transition-all duration-300 hover:opacity-85 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                style={{
                  transform: "translateX(-6px) translateZ(-95px) rotateY(16deg) scale(0.89)",
                  opacity: 0.62,
                }}
              >
                <img
                  src={CONCEPT_CAROUSEL_MEDIA[prevConceptCard.imageKey].src}
                  alt={CONCEPT_CAROUSEL_MEDIA[prevConceptCard.imageKey].alt}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${CONCEPT_CAROUSEL_MEDIA[prevConceptCard.imageKey].objectPosition}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/45 to-[#0F172A]/25"
                />
                <div className="relative z-10 space-y-0.5">
                  <span className="font-mono text-[10px] font-bold text-white/80">
                    {prevConceptCard.indexLabel} · Anterior
                  </span>
                  <p className="font-editorial text-sm font-semibold text-white leading-snug line-clamp-2">
                    {prevConceptCard.title}
                  </p>
                </div>
              </button>
            )}

            {/* Right 3D Angled Neighbor Card (Clickable to Rotate Right) */}
            {nextConceptCard && nextConceptCard.id !== activeConceptCard.id && (
              <button
                type="button"
                onClick={() => stepConceptCarousel(1)}
                aria-label={`Ir para próximo conceito: ${nextConceptCard.title}`}
                className="hidden md:flex absolute right-0 top-5 bottom-5 w-[34%] rounded-2xl overflow-hidden border border-[#E6DFD0] dark:border-[#2A3347] bg-[#162033] text-right flex-col justify-end p-4 transition-all duration-300 hover:opacity-85 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                style={{
                  transform: "translateX(6px) translateZ(-95px) rotateY(-16deg) scale(0.89)",
                  opacity: 0.62,
                }}
              >
                <img
                  src={CONCEPT_CAROUSEL_MEDIA[nextConceptCard.imageKey].src}
                  alt={CONCEPT_CAROUSEL_MEDIA[nextConceptCard.imageKey].alt}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${CONCEPT_CAROUSEL_MEDIA[nextConceptCard.imageKey].objectPosition}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/45 to-[#0F172A]/25"
                />
                <div className="relative z-10 space-y-0.5">
                  <span className="font-mono text-[10px] font-bold text-white/80">
                    Próximo · {nextConceptCard.indexLabel}
                  </span>
                  <p className="font-editorial text-sm font-semibold text-white leading-snug line-clamp-2">
                    {nextConceptCard.title}
                  </p>
                </div>
              </button>
            )}

            {/* Active Center 3D Card (Draggable / Swipeable) */}
            <AnimatePresence mode="wait" custom={carouselDir}>
              <motion.article
                key={`${activeConceptCard.id}-${depthLens}`}
                custom={carouselDir}
                drag={shouldReduceMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleConceptDragEnd}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: carouselDir * 34,
                        rotateY: carouselDir * 12,
                        scale: 0.95,
                      }
                }
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: carouselDir * -34,
                        rotateY: carouselDir * -12,
                        scale: 0.95,
                      }
                }
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full md:w-[78%] rounded-2xl border bg-white dark:bg-[#172033] overflow-hidden shadow-[0_22px_50px_-24px_rgba(22,32,51,0.34)] touch-pan-y cursor-grab active:cursor-grabbing"
                style={{ borderColor: `${activeConceptCard.petalHex}66` }}
              >
                {/* Petal Top Luminous Accent Bar */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full"
                  style={{
                    background: `linear-gradient(90deg, ${activeConceptCard.petalHex} 0%, #00C2CB 55%, #FFBD0C 100%)`,
                  }}
                />

                <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                  {/* Correlated Editorial Visual */}
                  <div className="relative sm:col-span-5 min-h-[190px] sm:min-h-[256px] bg-[#162033] overflow-hidden">
                    <img
                      src={CONCEPT_CAROUSEL_MEDIA[activeConceptCard.imageKey].src}
                      alt={CONCEPT_CAROUSEL_MEDIA[activeConceptCard.imageKey].alt}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${CONCEPT_CAROUSEL_MEDIA[activeConceptCard.imageKey].objectPosition}`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/15 to-transparent"
                    />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                      <span
                        className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md shadow-xs"
                        style={{
                          backgroundColor: activeConceptCard.petalHex,
                          color:
                            activeConceptCard.petalHex === "#FFBD0C" ||
                            activeConceptCard.petalHex === "#FEA917"
                              ? "#162033"
                              : "#FFFFFF",
                        }}
                      >
                        Pilar {activeConceptCard.indexLabel} de 0{totalConceptCards}
                      </span>
                      <span className="font-mono text-[10px] text-white/85">
                        Arraste ou clique
                      </span>
                    </div>
                  </div>

                  {/* Narrative Content + Actionable In-Page CTA */}
                  <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p
                        className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                        style={{
                          color:
                            activeConceptCard.petalHex === "#FFBD0C"
                              ? "#9A5B00"
                              : activeConceptCard.petalHex,
                        }}
                      >
                        {activeConceptCard.kicker}
                      </p>
                      <h4 className="font-editorial text-lg sm:text-xl font-bold text-[#162033] dark:text-white leading-snug">
                        {activeConceptCard.title}
                      </h4>
                      <p className="text-xs sm:text-[13.5px] text-[#334155] dark:text-slate-200 leading-relaxed">
                        {activeConceptCard.lensCopy[depthLens]}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#ECE6DA] dark:border-[#242D3F] flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleConceptCta(activeConceptCard.cta)}
                        data-testid={`concept-carousel-cta-${activeConceptCard.id}`}
                        className="min-h-[40px] px-4 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 transition-transform hover:scale-[1.01] cursor-pointer whitespace-nowrap shadow-xs"
                        style={{
                          backgroundColor:
                            activeConceptCard.cta.type === "ted" ? "#0F766E" : "#162033",
                        }}
                      >
                        {activeConceptCard.cta.type === "ted" ? (
                          <Film className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{activeConceptCard.cta.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>

                      {activeConceptCard.cta.type === "ted" && (
                        <span className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                          Abre aqui com Diploma PDF
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ─── INNOVATION 1: INTERACTIVE VISUAL CONCEPT DIAGRAM ─── */}
      <section
        ref={diagramSectionRef}
        aria-label={blueprint.diagramHeading}
        className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] p-5 sm:p-6 space-y-5 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 25%, #FFBD0C 50%, #FEA917 75%, #D71765 100%)",
          }}
        />

        <div className="space-y-1">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#2DD4BF]">
            Inovação Visual · Mapa Interativo do Conceito
          </p>
          <h4 className="font-editorial text-lg sm:text-xl font-semibold text-[#162033] dark:text-white [text-wrap:balance]">
            {blueprint.diagramHeading}
          </h4>
          <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300">
            {blueprint.diagramSubheading}
          </p>
        </div>

        {/* Interactive Node Selector Grid (Adapts gracefully for 3, 4, 5 or 6 nodes) */}
        <div
          className={`grid gap-2.5 ${
            blueprint.diagramNodes.length === 6
              ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
              : blueprint.diagramNodes.length === 5
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                : blueprint.diagramNodes.length === 4
                  ? "grid-cols-2 lg:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-3"
          }`}
        >
          {blueprint.diagramNodes.map((node) => {
            const isSelected = activeNode?.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                className={`text-left rounded-xl border p-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                  isSelected
                    ? "bg-white dark:bg-[#1B263B] shadow-md -translate-y-0.5"
                    : "border-[#E6DFD0] dark:border-[#242D3F] bg-[#FAF9F5] dark:bg-[#0F1420] hover:bg-white dark:hover:bg-[#182133]"
                }`}
                style={{
                  borderColor: isSelected ? node.colorHex : undefined,
                }}
              >
                <span
                  className="inline-flex items-center justify-center rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold text-white mb-2"
                  style={{ backgroundColor: node.colorHex }}
                >
                  {node.badge}
                </span>
                <p className="font-editorial text-xs sm:text-sm font-bold text-[#162033] dark:text-white leading-snug">
                  {node.title}
                </p>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5 leading-snug line-clamp-2">
                  {node.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Diagram Node Detail Panel */}
        {activeNode && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="rounded-xl border bg-[#FAF9F5] dark:bg-[#0F1420] p-4 sm:p-5 grid md:grid-cols-12 gap-4 items-start"
              style={{ borderColor: `${activeNode.colorHex}55` }}
            >
              <div className="md:col-span-7 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: activeNode.colorHex }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    {activeNode.badge} · {activeNode.subtitle}
                  </span>
                </div>
                <h5 className="font-editorial text-base sm:text-lg font-bold text-[#162033] dark:text-white">
                  {activeNode.title}
                </h5>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                  {activeNode.explanation}
                </p>
              </div>

              <div className="md:col-span-5 rounded-xl bg-white dark:bg-[#161F30] border border-[#E6DFD0] dark:border-[#242D3F] p-3.5 space-y-1.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] flex items-center gap-1.5">
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  Como viver isso hoje
                </p>
                <p className="text-xs text-[#162033] dark:text-slate-200 leading-relaxed">
                  {activeNode.practicalExample}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* ─── INNOVATION 3: MYTH VS. SCIENCE FLIP CARDS WITH BRAND BRUSHSTROKE ─── */}
      <section aria-label="Cartões Mito versus Ciência" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#D71765]">
              Desconstrução Cognitiva · Toque para Virar
            </p>
            <h4 className="font-editorial text-base sm:text-lg font-semibold text-[#162033] dark:text-white">
              Mito Comum vs. O que a Ciência Comprova
            </h4>
          </div>
          <span className="text-xs text-[#64748B] dark:text-slate-400">
            Clique em cada cartão para revelar a evidência
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {blueprint.mythCards.map((card) => {
            const isFlipped = Boolean(flippedMyths[card.id]);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  setFlippedMyths((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                }
                className="group relative text-left rounded-2xl border overflow-hidden p-5 min-h-[178px] flex flex-col justify-between transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                style={{
                  borderColor: isFlipped ? card.petalHex : "#E6DFD0",
                  background: isFlipped
                    ? `linear-gradient(135deg, ${card.petalHex}16 0%, #FFFDF9 55%, #FAF9F5 100%)`
                    : undefined,
                }}
              >
                {/* Animated brand brushstroke sweep upon reveal */}
                {isFlipped && (
                  <motion.div
                    aria-hidden="true"
                    initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      transformOrigin: "left center",
                      background:
                        "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 56%, #FEA917 80%, #D71765 100%)",
                    }}
                    className="absolute top-0 inset-x-0 h-[4px]"
                  />
                )}

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{ color: isFlipped ? "#0F766E" : "#9A5B00" }}
                    >
                      {isFlipped ? "✓ Evidência Científica" : "Mito Frequente"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] group-hover:text-[#162033] dark:group-hover:text-white">
                      <RotateCw className="h-3 w-3" aria-hidden="true" />
                      {isFlipped ? "Ver mito" : "Virar carta"}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#162033] dark:text-slate-100 font-medium">
                    {isFlipped ? card.science : card.myth}
                  </p>
                </div>

                <p className="mt-4 pt-2.5 border-t border-[#ECE6DA] dark:border-[#242D3F] font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                  {isFlipped
                    ? `Fonte: ${card.citation}`
                    : "Toque para testar se esta afirmação resiste aos dados científicos"}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── INNOVATIONS 4 & 5: LIVE GLOSSARY + "NA MINHA VIDA HOJE" CONTEXT BRIDGE ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Innovation 4: Live Interactive Glossary */}
        <section
          aria-label="Glossário vivo do módulo"
          className="lg:col-span-6 rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] p-5 space-y-3.5"
        >
          <div className="space-y-0.5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#2DD4BF]">
              Glossário Vivo · 1 Toque
            </p>
            <h4 className="font-editorial text-base font-semibold text-[#162033] dark:text-white">
              Termos-chave descomplicados
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {blueprint.glossary.map((item) => {
              const selected = activeGlossaryItem?.term === item.term;
              return (
                <button
                  key={item.term}
                  type="button"
                  onClick={() => setActiveTerm(item.term)}
                  className={`min-h-[34px] px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-slate-200 hover:border-[#0F766E]/50"
                  }`}
                >
                  {item.term}
                </button>
              );
            })}
          </div>

          {activeGlossaryItem && (
            <div className="rounded-xl border border-[#ECE6DA] dark:border-[#242D3F] bg-[#FAF9F5] dark:bg-[#0F1420] p-3.5 space-y-1.5">
              <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                {activeGlossaryItem.etymology}
              </p>
              <p className="text-xs sm:text-[13px] text-[#162033] dark:text-slate-100 leading-relaxed">
                {activeGlossaryItem.definition}
              </p>
              <p className="text-xs text-[#0F766E] dark:text-[#2DD4BF] leading-relaxed pt-1">
                <strong>Exemplo:</strong> {activeGlossaryItem.example}
              </p>
            </div>
          )}
        </section>

        {/* Innovation 5: Ponte "Na Minha Vida Hoje" */}
        <section
          aria-label="Aplicação na sua vida hoje"
          className="lg:col-span-6 rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] p-5 space-y-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#9A5B00] dark:text-[#FFBD0C]">
                Ponte de Transferência
              </p>
              <h4 className="font-editorial text-base font-semibold text-[#162033] dark:text-white">
                Na minha vida hoje
              </h4>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#0F1420]">
              {(
                [
                  { id: "pessoal", label: "Pessoal", icon: Heart },
                  { id: "trabalho", label: "Trabalho", icon: Briefcase },
                  { id: "educacao", label: "Escola", icon: GraduationCap },
                ] as const
              ).map((ctx) => {
                const CIcon = ctx.icon;
                const active = lifeContext === ctx.id;
                return (
                  <button
                    key={ctx.id}
                    type="button"
                    onClick={() => setLifeContext(ctx.id)}
                    className={`min-h-[32px] px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-white dark:bg-[#1B2435] text-[#162033] dark:text-white shadow-xs"
                        : "text-[#64748B] hover:text-[#162033] dark:hover:text-white"
                    }`}
                  >
                    <CIcon className="h-3 w-3" aria-hidden="true" />
                    <span>{ctx.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#ECE6DA] dark:border-[#242D3F] bg-[#FAF9F5] dark:bg-[#0F1420] p-3.5 space-y-2">
            <p className="text-xs sm:text-sm font-bold text-[#162033] dark:text-white">
              {activeContextData.headline}
            </p>
            <p className="text-xs text-[#334155] dark:text-slate-300 leading-relaxed">
              <strong className="text-[#0F766E] dark:text-[#2DD4BF]">Ação imediata:</strong>{" "}
              {activeContextData.actionNow}
            </p>
            <p className="text-[11px] text-[#64748B] dark:text-slate-400">
              <strong>Sinal de efeito:</strong> {activeContextData.indicator}
            </p>
          </div>
        </section>
      </div>

      {/* ─── INNOVATION 6: 90-SECOND GUIDED MICRO-EXPERIMENT ─── */}
      <section
        aria-label={blueprint.microExperiment.title}
        className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-gradient-to-br from-[#FFFDF7] via-[#FAF9F5] to-[#F4FAF8] dark:from-[#151D2C] dark:via-[#141B29] dark:to-[#112124] p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#2DD4BF] flex items-center gap-1.5">
              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
              Aprendizagem Experiencial · 90 Segundos
            </p>
            <h4 className="font-editorial text-base sm:text-lg font-semibold text-[#162033] dark:text-white">
              {blueprint.microExperiment.title}
            </h4>
            <p className="text-xs text-[#4A5568] dark:text-slate-300 max-w-2xl">
              {blueprint.microExperiment.whyItWorks}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-lg font-bold tabular-nums text-[#162033] dark:text-white px-3 py-1.5 rounded-xl bg-white dark:bg-[#1B2435] border border-[#E6DFD0] dark:border-[#273043]">
              {timerMinutes}:{timerSeconds}
            </span>
            <button
              type="button"
              onClick={() => {
                if (timerSec === 0) setTimerSec(blueprint.microExperiment.durationSec);
                setTimerRunning((r) => !r);
              }}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              {timerRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{timerSec === 0 ? "Refazer" : "Iniciar 90s"}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setTimerSec(blueprint.microExperiment.durationSec);
              }}
              aria-label="Reiniciar cronômetro"
              className="h-10 w-10 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#1B2435] flex items-center justify-center text-[#64748B] hover:text-[#162033] dark:hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {blueprint.microExperiment.steps.map((step, idx) => (
            <li
              key={step}
              className="rounded-xl border border-[#E6DFD0] dark:border-[#242D3F] bg-white/85 dark:bg-[#151E2E] p-3.5 space-y-1"
            >
              <span
                className="font-mono text-[11px] font-bold"
                style={{ color: accentColor }}
              >
                Passo 0{idx + 1}
              </span>
              <p className="text-xs text-[#334155] dark:text-slate-200 leading-relaxed">
                {step}
              </p>
            </li>
          ))}
        </ol>

        <div className="space-y-1.5">
          <label
            htmlFor={`exp-note-${mod.id}`}
            className="text-xs font-semibold text-[#162033] dark:text-white flex items-center justify-between gap-2"
          >
            <span>{blueprint.microExperiment.promptLabel}</span>
            {savedState.experimentDone && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2E7D18] dark:text-[#4EAD2B]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Concluído
              </span>
            )}
          </label>
          <textarea
            id={`exp-note-${mod.id}`}
            rows={2}
            value={savedState.experimentNote}
            onChange={(e) => persistUpdate({ experimentNote: e.target.value })}
            placeholder={blueprint.microExperiment.promptPlaceholder}
            className="w-full rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#0F1420] px-3.5 py-2.5 text-xs text-[#162033] dark:text-slate-100 placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/35"
          />
        </div>
      </section>

      {/* ─── INNOVATIONS 7 & 8: QUICK RECALL + CLARITY THERMOMETER + INSIGHT NOTEBOOK & QUOTE ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Innovation 7: Inline Active Recall + Metacognitive Clarity Thermometer */}
        <section
          aria-label="Checagem rápida e termômetro de clareza"
          className="lg:col-span-7 rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] p-5 space-y-4"
        >
          <div className="space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#2DD4BF] flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Checagem Relâmpago · Recuperação Ativa
            </p>
            <h4 className="font-editorial text-sm sm:text-base font-semibold text-[#162033] dark:text-white leading-snug">
              {blueprint.quickCheck.question}
            </h4>
          </div>

          <div className="space-y-2">
            {blueprint.quickCheck.options.map((opt, idx) => {
              const answered = pickedOption !== null;
              const isRight = idx === blueprint.quickCheck.correctIndex;
              const isPicked = pickedOption === idx;
              let cls =
                "border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] hover:border-[#0F766E]/50 text-[#162033] dark:text-slate-100";
              if (answered) {
                if (isRight) {
                  cls =
                    "border-[#4EAD2B] bg-[#4EAD2B]/12 text-[#1E4D0E] dark:text-[#A3E68A] font-semibold";
                } else if (isPicked) {
                  cls =
                    "border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-200";
                } else {
                  cls = "border-[#ECE6DA] dark:border-[#242D3F] opacity-65 text-[#64748B]";
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePickQuickCheck(idx)}
                  className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed flex items-start gap-2.5 transition-colors cursor-pointer ${cls}`}
                >
                  <span className="font-mono text-[11px] font-bold shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {pickedOption !== null && (
            <p className="text-xs rounded-xl border border-[#0F766E]/25 bg-[#0F766E]/8 p-3 text-[#162033] dark:text-slate-100 leading-relaxed">
              {blueprint.quickCheck.feedback}
            </p>
          )}

          {/* Mini Clarity Thermometer 1–5 */}
          <div className="pt-3 border-t border-[#ECE6DA] dark:border-[#242D3F] flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
              Termômetro de clareza neste módulo (1 a 5):
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => persistUpdate({ clarityScore: n })}
                  className={`h-8 w-8 rounded-lg font-mono text-xs font-bold tabular-nums border transition-colors cursor-pointer ${
                    savedState.clarityScore === n
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-slate-200 hover:border-[#0F766E]/50"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Innovation 8: Caderno de Insights & Citação-Âncora Compartilhável */}
        <section
          aria-label="Caderno de insights e citação-âncora"
          className="lg:col-span-5 rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] p-5 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="rounded-xl border border-[#E6DFD0] dark:border-[#242D3F] bg-[#FAF9F5] dark:bg-[#0F1420] p-3.5 space-y-1.5">
              <Quote className="h-4 w-4 text-[#FEA917]" aria-hidden="true" />
              <p className="font-editorial text-sm italic text-[#162033] dark:text-slate-100 leading-relaxed">
                “{blueprint.anchorQuote.quote}”
              </p>
              <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                — {blueprint.anchorQuote.author} · {blueprint.anchorQuote.work}
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={`insight-${mod.id}`}
                className="text-xs font-bold text-[#162033] dark:text-white flex items-center gap-1.5"
              >
                <NotebookPen className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                Meu insight para levar deste módulo:
              </label>
              <textarea
                id={`insight-${mod.id}`}
                rows={3}
                value={savedState.insightNote}
                onChange={(e) => persistUpdate({ insightNote: e.target.value })}
                placeholder="Anote uma ideia que chamou sua atenção — salvo automaticamente neste navegador..."
                className="w-full rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] px-3 py-2 text-xs text-[#162033] dark:text-slate-100 placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/35"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyQuoteAndInsight}
              className="flex-1 min-h-[38px] px-3 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1B2435] hover:bg-[#F2EDE3] dark:hover:bg-slate-800 text-xs font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              {copiedQuote ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4EAD2B]" aria-hidden="true" />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar insight</span>
                </>
              )}
            </button>

            {onAskAlegria && (
              <button
                type="button"
                onClick={() =>
                  onAskAlegria(
                    savedState.insightNote.trim()
                      ? `Estou estudando "${mod.title}" e anotei este insight: "${savedState.insightNote.trim()}". Como posso aprofundar e aplicar isso na minha rotina?`
                      : `Quero aprofundar o módulo "${mod.title}" e aplicar esse conceito na minha rotina. Por onde começo?`,
                  )
                }
                className="flex-1 min-h-[38px] px-3 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Debater c/ AlegrIA</span>
              </button>
            )}
          </div>
        </section>
      </div>

      {/* Natural Progression Bar into Flashcards 3D & VideoLab TED */}
      {onStartNextDynamic && (
        <div className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
              Próximo passo sugerido sem sair da página
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#162033] dark:text-white">
              Consolide o que acabou de aprender com Flashcards 3D ou assista a uma palestra TED com diploma.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onStartNextDynamic("flashcards")}
              className="min-h-[40px] px-4 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: "#D71765" }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abrir Flashcards 3D</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onStartNextDynamic("videolab")}
              className="min-h-[40px] px-4 rounded-xl border border-[#0F766E]/35 bg-[#0F766E]/10 hover:bg-[#0F766E]/18 text-[#0F766E] dark:text-[#2DD4BF] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>VideoLab TED + Diploma</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
