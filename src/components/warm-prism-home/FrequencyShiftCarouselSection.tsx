import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Pause,
  Play,
  RotateCw,
  Sparkles,
} from "lucide-react";
import fptBrushstrokeImg from "@/assets/images/fpt_brushstroke_prism_alpha.png";
import holoPrismFoilImg from "@/assets/images/holo_prism_foil_1796733223534.jpg";
import solarConfettiAuraImg from "@/assets/images/solar_confetti_aura_1796733223411.jpg";
import {
  FREQUENCY_CATEGORIES,
  FREQUENCY_SHIFT_CARDS,
  type FrequencyCategoryId,
} from "@/data/frequencyShiftEvidence";
import type { AudienceId } from "@/lib/warm-prism-home/knowledgeTreeEngine";

interface FrequencyShiftCarouselSectionProps {
  onSelectAudience?: (audienceId: AudienceId) => void;
}

const FPT_CONFETTI_COLORS = [
  "#D71765",
  "#FEA917",
  "#FFBD0C",
  "#4EAD2B",
  "#00C2CB",
  "#FFFDF9",
];

const AUTO_ADVANCE_MS = 10_000;
const HOVER_DWELL_REVEAL_MS = 1_100;
const DRAG_DISTANCE_THRESHOLD = 60;
const DRAG_VELOCITY_THRESHOLD = 300;

export default function FrequencyShiftCarouselSection({
  onSelectAudience,
}: FrequencyShiftCarouselSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const benefitCardRef = useRef<HTMLDivElement | null>(null);
  const holoCardRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLSpanElement | null>(null);

  const burstTimeoutRef = useRef<number | null>(null);
  const sweepEndTimeoutRef = useRef<number | null>(null);
  const dwellTimeoutRef = useRef<number | null>(null);
  const wasDraggingRef = useRef(false);
  const elapsedMsRef = useRef(0);

  // Opens on Empresas -> Sociedade per strategic conversion & knowledge-tree priority
  const [activeCategory, setActiveCategory] = useState<FrequencyCategoryId>("empresas");
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [turnedIds, setTurnedIds] = useState<Record<string, boolean>>({
    "emp-inss-gallup": true,
  });
  const [sweepKey, setSweepKey] = useState(1);
  const [isSweeping, setIsSweeping] = useState(false);

  // Smart auto-slider & reading-protection states
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => !shouldReduceMotion);
  const [isStageHovered, setIsStageHovered] = useState(false);
  const [isStageFocused, setIsStageFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(true);

  // Compositor-only drag motion values (60fps, zero React re-renders)
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-160, 0, 160], [-5, 0, 5]);

  const categoryCards = useMemo(
    () => FREQUENCY_SHIFT_CARDS.filter((card) => card.category === activeCategory),
    [activeCategory],
  );

  const activeCard = categoryCards[activeIndex] ?? categoryCards[0];
  const activeCategoryMeta =
    FREQUENCY_CATEGORIES.find((c) => c.id === activeCategory) ?? FREQUENCY_CATEGORIES[0];

  const isCurrentTurned = Boolean(turnedIds[activeCard.id]);
  const totalTurnedCount = Object.values(turnedIds).filter(Boolean).length;
  const isTimerPaused =
    !isAutoPlaying ||
    isStageHovered ||
    isStageFocused ||
    isDragging ||
    !isInView ||
    Boolean(shouldReduceMotion);

  // Sync reduced-motion preference safely
  useEffect(() => {
    if (shouldReduceMotion) {
      setIsAutoPlaying(false);
    }
  }, [shouldReduceMotion]);

  // Pause auto-slider whenever the section scrolls out of viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (burstTimeoutRef.current !== null) window.clearTimeout(burstTimeoutRef.current);
      if (sweepEndTimeoutRef.current !== null) window.clearTimeout(sweepEndTimeoutRef.current);
      if (dwellTimeoutRef.current !== null) window.clearTimeout(dwellTimeoutRef.current);
    };
  }, []);

  const launchPrismConfetti = useCallback(() => {
    if (shouldReduceMotion) return;
    const rect = benefitCardRef.current?.getBoundingClientRect();
    const originX = rect
      ? Math.min(0.88, Math.max(0.2, (rect.left + rect.width * 0.5) / window.innerWidth))
      : 0.7;
    const originY = rect
      ? Math.min(0.82, Math.max(0.18, (rect.top + rect.height * 0.36) / window.innerHeight))
      : 0.45;

    try {
      confetti({
        particleCount: 44,
        spread: 74,
        startVelocity: 32,
        ticks: 130,
        gravity: 0.9,
        scalar: 0.85,
        origin: { x: originX, y: originY },
        colors: FPT_CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 22,
          spread: 105,
          startVelocity: 22,
          ticks: 110,
          gravity: 0.85,
          scalar: 0.72,
          origin: { x: originX, y: Math.max(0.14, originY - 0.06) },
          colors: FPT_CONFETTI_COLORS,
          disableForReducedMotion: true,
        });
      }, 140);
    } catch {
      // Ignore canvas-confetti errors in non-DOM/test environments
    }
  }, [shouldReduceMotion]);

  const resetAutoProgress = useCallback(() => {
    elapsedMsRef.current = 0;
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = "scaleX(0)";
    }
  }, []);

  const triggerFrequencyTurn = useCallback(
    (cardId: string, withConfetti = true) => {
      setTurnedIds((prev) => ({ ...prev, [cardId]: true }));
      setSweepKey((k) => k + 1);
      setIsSweeping(true);
      resetAutoProgress();

      if (burstTimeoutRef.current !== null) {
        window.clearTimeout(burstTimeoutRef.current);
      }
      if (sweepEndTimeoutRef.current !== null) {
        window.clearTimeout(sweepEndTimeoutRef.current);
      }

      if (withConfetti) {
        burstTimeoutRef.current = window.setTimeout(() => {
          launchPrismConfetti();
        }, 200);
      }

      sweepEndTimeoutRef.current = window.setTimeout(() => {
        setIsSweeping(false);
      }, 940);
    },
    [launchPrismConfetti, resetAutoProgress],
  );

  const handleSelectCategory = useCallback(
    (catId: FrequencyCategoryId, withConfetti = true) => {
      setSlideDirection(1);
      setActiveCategory(catId);
      setActiveIndex(0);
      const firstInCategory = FREQUENCY_SHIFT_CARDS.find((c) => c.category === catId);
      if (firstInCategory) {
        triggerFrequencyTurn(firstInCategory.id, withConfetti);
      }
    },
    [triggerFrequencyTurn],
  );

  const handleStepCarousel = useCallback(
    (delta: -1 | 1, withConfetti = true, crossCategory = false) => {
      setSlideDirection(delta);
      const rawNext = activeIndex + delta;

      if (crossCategory && rawNext >= categoryCards.length) {
        const currentCatIdx = FREQUENCY_CATEGORIES.findIndex((c) => c.id === activeCategory);
        const nextCat =
          FREQUENCY_CATEGORIES[(currentCatIdx + 1) % FREQUENCY_CATEGORIES.length] ??
          FREQUENCY_CATEGORIES[0];
        handleSelectCategory(nextCat.id, withConfetti);
        return;
      }

      if (crossCategory && rawNext < 0) {
        const currentCatIdx = FREQUENCY_CATEGORIES.findIndex((c) => c.id === activeCategory);
        const prevCat =
          FREQUENCY_CATEGORIES[
            (currentCatIdx - 1 + FREQUENCY_CATEGORIES.length) % FREQUENCY_CATEGORIES.length
          ] ?? FREQUENCY_CATEGORIES[0];
        const prevCatCards = FREQUENCY_SHIFT_CARDS.filter((c) => c.category === prevCat.id);
        const lastIdx = Math.max(0, prevCatCards.length - 1);
        setActiveCategory(prevCat.id);
        setActiveIndex(lastIdx);
        const target = prevCatCards[lastIdx];
        if (target) triggerFrequencyTurn(target.id, withConfetti);
        return;
      }

      const nextIdx = (rawNext + categoryCards.length) % categoryCards.length;
      setActiveIndex(nextIdx);
      const nextCard = categoryCards[nextIdx];
      if (nextCard) {
        triggerFrequencyTurn(nextCard.id, withConfetti);
      }
    },
    [activeCategory, activeIndex, categoryCards, handleSelectCategory, triggerFrequencyTurn],
  );

  const handlePickIndex = useCallback(
    (idx: number) => {
      setSlideDirection(idx >= activeIndex ? 1 : -1);
      setActiveIndex(idx);
      const target = categoryCards[idx];
      if (target) {
        triggerFrequencyTurn(target.id, true);
      }
    },
    [activeIndex, categoryCards, triggerFrequencyTurn],
  );

  // Smooth compositor-only reading progress loop (pauses cleanly on hover, focus, drag, or manual pause)
  useEffect(() => {
    if (isTimerPaused) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(250, now - lastTs);
      lastTs = now;
      elapsedMsRef.current += dt;
      const ratio = Math.min(1, elapsedMsRef.current / AUTO_ADVANCE_MS);

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (elapsedMsRef.current >= AUTO_ADVANCE_MS) {
        elapsedMsRef.current = 0;
        handleStepCarousel(1, false, true);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isTimerPaused, activeCard.id, handleStepCarousel]);

  // Subtle GPU-composited 3D holographic tilt + foil light reflection driven by CSS vars
  const handleHoloPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || isDragging) return;
      const el = holoCardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 9;
      const ry = (px - 0.5) * 11;
      el.style.setProperty("--holo-rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--holo-ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--holo-mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--holo-my", `${(py * 100).toFixed(1)}%`);
    },
    [isDragging, shouldReduceMotion],
  );

  const handleHoloPointerEnter = useCallback(() => {
    if (dwellTimeoutRef.current !== null) {
      window.clearTimeout(dwellTimeoutRef.current);
    }
    if (!isCurrentTurned && !shouldReduceMotion) {
      dwellTimeoutRef.current = window.setTimeout(() => {
        triggerFrequencyTurn(activeCard.id, true);
      }, HOVER_DWELL_REVEAL_MS);
    }
  }, [activeCard.id, isCurrentTurned, shouldReduceMotion, triggerFrequencyTurn]);

  const handleHoloPointerLeave = useCallback(() => {
    if (dwellTimeoutRef.current !== null) {
      window.clearTimeout(dwellTimeoutRef.current);
      dwellTimeoutRef.current = null;
    }
    const el = holoCardRef.current;
    if (!el) return;
    el.style.setProperty("--holo-rx", "0deg");
    el.style.setProperty("--holo-ry", "0deg");
    el.style.setProperty("--holo-mx", "50%");
    el.style.setProperty("--holo-my", "35%");
  }, []);

  // Direct manipulation: click-and-drag / touch-swipe horizontally to change cards
  const handleCardDragStart = useCallback(() => {
    wasDraggingRef.current = true;
    setIsDragging(true);
    if (dwellTimeoutRef.current !== null) {
      window.clearTimeout(dwellTimeoutRef.current);
      dwellTimeoutRef.current = null;
    }
  }, []);

  const handleCardDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      setIsDragging(false);
      const swipedLeft =
        info.offset.x <= -DRAG_DISTANCE_THRESHOLD || info.velocity.x <= -DRAG_VELOCITY_THRESHOLD;
      const swipedRight =
        info.offset.x >= DRAG_DISTANCE_THRESHOLD || info.velocity.x >= DRAG_VELOCITY_THRESHOLD;

      if (swipedLeft) {
        handleStepCarousel(1, true, true);
      } else if (swipedRight) {
        handleStepCarousel(-1, true, true);
      }

      window.setTimeout(() => {
        wasDraggingRef.current = false;
      }, 120);
    },
    [handleStepCarousel],
  );

  const handleCardClick = useCallback(() => {
    if (wasDraggingRef.current) return;
    triggerFrequencyTurn(activeCard.id, true);
  }, [activeCard.id, triggerFrequencyTurn]);

  const prevCard = categoryCards[(activeIndex - 1 + categoryCards.length) % categoryCards.length];
  const nextCard = categoryCards[(activeIndex + 1) % categoryCards.length];

  const readingStatusText = !isAutoPlaying
    ? "Rotação pausada"
    : isStageHovered || isStageFocused || isDragging
      ? "Pausado para leitura"
      : "Avanço automático suave";

  return (
    <section
      ref={sectionRef}
      id="virada-da-frequencia"
      aria-labelledby="frequency-shift-heading"
      data-testid="frequency-shift-section"
      className="relative w-full overflow-hidden py-14 sm:py-20 bg-[#FFFDF9] dark:bg-[#121826] border-y border-[#EAE4D8] dark:border-[#242D3F]"
    >
      {/* Restrained 60-30-10 Ambient Prism Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75 dark:opacity-25"
        style={{
          background:
            "radial-gradient(ellipse 44% 55% at 14% 25%, rgba(254,169,23,0.07), transparent 68%), radial-gradient(ellipse 46% 58% at 86% 30%, rgba(0,194,203,0.08), transparent 68%), radial-gradient(ellipse 40% 45% at 52% 95%, rgba(215,23,101,0.06), transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-9">
        {/* EDITORIAL HEADER + KNOWLEDGE TREE SEGMENT CONTROLS */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs sm:text-sm font-medium text-[#4A5568] dark:text-slate-300">
              <span className="font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                Observatório Interativo de Evidências
              </span>
              <span aria-hidden="true"> · </span>
              <span>Ciência, Inovação e Tecnologia aplicadas à Saúde Mental</span>
            </p>

            <h2
              id="frequency-shift-heading"
              className="font-editorial text-[clamp(1.85rem,3.1vw,2.75rem)] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.1] [text-wrap:balance]"
            >
              Como podemos juntos enfrentar a crise de saúde mental com ciência, inovação e
              tecnologia?
            </h2>

            <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl">
              Contraste os dados reais da crise em empresas, sociedade, educação e neurociência com
              os resultados auditáveis da Ciência da Felicidade aplicada — e veja como transformar
              evidência científica em cuidado preventivo escalável.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 w-full lg:w-auto">
            {/* Quiet Unboxed Progress & Reading Status (Zero Pills) */}
            <p className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
              <span className="font-semibold text-[#162033] dark:text-white">
                {totalTurnedCount} de {FREQUENCY_SHIFT_CARDS.length}
              </span>{" "}
              evidências exploradas · {activeCategoryMeta.subtitle}
            </p>

            {/* Clean Single-Line Segmented Category Tabs (Scrollable on ultra-narrow viewports) */}
            <div className="w-full lg:w-auto overflow-x-auto pb-1 -mb-1">
              <div
                role="tablist"
                aria-label="Segmentos da Árvore do Conhecimento"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#192234] border border-[#E5DEC9] dark:border-[#283349]"
              >
                {FREQUENCY_CATEGORIES.map((cat) => {
                  const isActive = cat.id === activeCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      data-testid={`frequency-tab-${cat.id}`}
                      onClick={() => handleSelectCategory(cat.id, true)}
                      className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162033] dark:focus-visible:ring-white ${
                        isActive
                          ? "bg-white dark:bg-[#232F46] text-[#162033] dark:text-white shadow-sm"
                          : "text-[#526074] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                      }`}
                    >
                      {cat.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* CLEAR, SCANNABLE INTERACTION GUIDE (Unboxed Hairline Strip — Zero Clutter) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 border-y border-[#EAE4D8] dark:border-[#242D3F] text-xs text-[#526074] dark:text-slate-300">
          <p className="leading-relaxed">
            <strong className="font-semibold text-[#162033] dark:text-white">
              Como explorar:
            </strong>{" "}
            <span className="hidden sm:inline">
              arraste a carta holográfica para o lado ou use as setas para navegar · passe o mouse
              sobre o painel para pausar e ler com calma · clique na carta para disparar a pincelada
              e revelar o ganho científico.
            </span>
            <span className="sm:hidden">
              deslize a carta para o lado para trocar de dado · toque na carta para revelar o
              benefício científico.
            </span>
          </p>
          <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 whitespace-nowrap shrink-0">
            {readingStatusText}
          </span>
        </div>

        {/* MAIN 3-PART INTERACTIVE STAGE (Hover / Focus Anywhere Pauses Auto-Advance Calmly) */}
        <div
          onPointerEnter={() => setIsStageHovered(true)}
          onPointerLeave={() => setIsStageHovered(false)}
          onFocusCapture={() => setIsStageFocused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsStageFocused(false);
            }
          }}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-stretch"
        >
          {/* TRANSIENT SWEEPING 5-PETAL FPT BRUSHSTROKE (Left -> Right on transition, dissolves to 0 so text stays 100% legible) */}
          <AnimatePresence>
            {isSweeping && !shouldReduceMotion && (
              <motion.div
                key={`brush-sweep-${sweepKey}`}
                aria-hidden="true"
                initial={{
                  clipPath: "inset(0% 100% 0% 0%)",
                  opacity: 0.96,
                  x: -44,
                  scale: 0.92,
                }}
                animate={{
                  clipPath: "inset(0% 0% 0% 0%)",
                  opacity: [0.98, 1, 0],
                  x: [-44, 24, 52],
                  scale: [0.92, 1.06, 1.02],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.86, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none hidden lg:flex items-center justify-center absolute inset-y-0 left-[28%] right-[26%] z-40 overflow-visible"
              >
                <img
                  src={fptBrushstrokeImg}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[520px] h-auto object-contain drop-shadow-[0_14px_28px_rgba(215,23,101,0.28)]"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* LEFT COLUMN (5 COLS): DRAGGABLE 3D HOLOGRAPHIC CRISIS CAROUSEL */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-5 relative z-20">
            <div
              className="relative flex-1 min-h-[420px] sm:min-h-[470px] flex items-center justify-center"
              style={{ perspective: "1400px" }}
            >
              {/* Back-Left 3D Depth Ghost Card (Clickable to Previous) */}
              {prevCard && prevCard.id !== activeCard.id && (
                <button
                  type="button"
                  onClick={() => handleStepCarousel(-1, true)}
                  aria-label={`Ver carta anterior: ${prevCard.crisisStat}`}
                  className="hidden sm:flex absolute left-0 top-6 bottom-6 w-[84%] rounded-[24px] bg-[#1D273C]/85 dark:bg-[#192338]/90 border border-white/15 p-6 flex-col justify-between text-left transition-all duration-300 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                  style={{
                    transform: "translateX(-14px) translateZ(-110px) rotateY(14deg) scale(0.91)",
                    opacity: 0.55,
                  }}
                >
                  <span className="text-[11px] font-medium text-slate-300 truncate">
                    {prevCard.crisisTag}
                  </span>
                  <span className="font-editorial text-2xl font-semibold text-white/70 tabular-nums">
                    {prevCard.crisisStat}
                  </span>
                </button>
              )}

              {/* Back-Right 3D Depth Ghost Card (Clickable to Next) */}
              {nextCard && nextCard.id !== activeCard.id && (
                <button
                  type="button"
                  onClick={() => handleStepCarousel(1, true)}
                  aria-label={`Ver próxima carta: ${nextCard.crisisStat}`}
                  className="hidden sm:flex absolute right-0 top-6 bottom-6 w-[84%] rounded-[24px] bg-[#1D273C]/85 dark:bg-[#192338]/90 border border-white/15 p-6 flex-col justify-between text-right transition-all duration-300 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                  style={{
                    transform: "translateX(14px) translateZ(-110px) rotateY(-14deg) scale(0.91)",
                    opacity: 0.55,
                  }}
                >
                  <span className="text-[11px] font-medium text-slate-300 truncate">
                    {nextCard.crisisTag}
                  </span>
                  <span className="font-editorial text-2xl font-semibold text-white/70 tabular-nums">
                    {nextCard.crisisStat}
                  </span>
                </button>
              )}

              {/* ACTIVE FRONT DRAGGABLE 3D HOLOGRAPHIC CRISIS CARD */}
              <AnimatePresence mode="wait" custom={slideDirection}>
                <motion.div
                  key={activeCard.id}
                  custom={slideDirection}
                  drag={shouldReduceMotion ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragStart={handleCardDragStart}
                  onDragEnd={handleCardDragEnd}
                  style={{
                    x: dragX,
                    rotate: shouldReduceMotion ? 0 : dragRotate,
                  }}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: slideDirection * 32,
                          rotateY: slideDirection * 14,
                          scale: 0.95,
                        }
                  }
                  animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: slideDirection * -32,
                          rotateY: slideDirection * -14,
                          scale: 0.95,
                        }
                  }
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full h-full touch-pan-y"
                >
                  <div
                    ref={holoCardRef}
                    onPointerMove={handleHoloPointerMove}
                    onPointerEnter={handleHoloPointerEnter}
                    onPointerLeave={handleHoloPointerLeave}
                    onClick={handleCardClick}
                    role="button"
                    tabIndex={0}
                    aria-label={`Carta da crise: ${activeCard.crisisStat} ${activeCard.crisisHeadline}. Clique para virar ou use as setas esquerda e direita para navegar.`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        triggerFrequencyTurn(activeCard.id, true);
                      } else if (e.key === "ArrowRight") {
                        e.preventDefault();
                        handleStepCarousel(1, true, true);
                      } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        handleStepCarousel(-1, true, true);
                      }
                    }}
                    data-testid="holo-crisis-card"
                    className="group relative h-full min-h-[420px] sm:min-h-[470px] rounded-[24px] overflow-hidden cursor-grab active:cursor-grabbing select-none border border-white/25 shadow-[0_26px_60px_-24px_rgba(15,23,42,0.62)] transition-transform duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C] flex flex-col justify-between p-6 sm:p-7"
                    style={
                      {
                        "--holo-rx": "0deg",
                        "--holo-ry": "0deg",
                        "--holo-mx": "50%",
                        "--holo-my": "35%",
                        transform: "rotateX(var(--holo-rx)) rotateY(var(--holo-ry))",
                        backgroundColor: "#141C2E",
                      } as React.CSSProperties
                    }
                  >
                    {/* Bespoke Studio Holographic Prism Foil Layer */}
                    <img
                      src={holoPrismFoilImg}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-screen transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Dynamic Cursor-Reactive Iridescent Holographic Glare */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(circle 280px at var(--holo-mx) var(--holo-my), rgba(0,194,203,0.28) 0%, rgba(255,189,12,0.16) 34%, rgba(215,23,101,0.12) 60%, transparent 78%)",
                      }}
                    />

                    {/* Measured Contrast Scrim Guaranteeing AAA Legibility */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(16,24,42,0.74) 0%, rgba(16,24,42,0.54) 46%, rgba(12,18,32,0.90) 100%)",
                      }}
                    />

                    {/* Top Specular Prism Hairline */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                      style={{
                        background:
                          "linear-gradient(90deg, #D71765 0%, #FEA917 30%, #FFBD0C 55%, #4EAD2B 78%, #00C2CB 100%)",
                      }}
                    />

                    {/* Card Top Metadata (Quiet Unboxed Text — Zero Pills) */}
                    <div className="relative z-10 flex items-center justify-between gap-2 text-xs text-slate-200/90">
                      <span className="font-semibold tracking-wide truncate">
                        {activeCategoryMeta.label} · {activeCard.crisisTag}
                      </span>
                      <span className="font-mono tabular-nums text-white/80 shrink-0">
                        0{activeIndex + 1} / 0{categoryCards.length}
                      </span>
                    </div>

                    {/* Monumental Crisis Statistic */}
                    <div className="relative z-10 space-y-3.5 my-5">
                      <p className="text-[11px] font-semibold tracking-wide text-[#FDBA74]">
                        Cenário real da crise em saúde mental
                      </p>
                      <p
                        data-testid="holo-crisis-stat"
                        className="font-editorial text-[clamp(2.65rem,4.4vw,3.65rem)] font-semibold leading-[1.02] tracking-tight text-white tabular-nums"
                      >
                        {activeCard.crisisStat}
                      </p>
                      <h3 className="font-editorial text-lg sm:text-xl font-medium text-white/95 leading-snug [text-wrap:balance]">
                        {activeCard.crisisHeadline}
                      </h3>
                      <p className="text-sm text-slate-200/90 leading-relaxed">
                        {activeCard.crisisContext}
                      </p>
                    </div>

                    {/* Card Footer: Verified Source + Drag & Flip Affordance */}
                    <div className="relative z-10 space-y-3 pt-4 border-t border-white/15">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-300/90">
                        <span className="leading-snug truncate">
                          Fonte: {activeCard.crisisSource}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-300/80 whitespace-nowrap shrink-0">
                          <MoveHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Arraste</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-white group-hover:text-[#FFBD0C] transition-colors">
                          {isCurrentTurned ? (
                            <>
                              <Check className="w-4 h-4 text-[#00C2CB] shrink-0" aria-hidden="true" />
                              <span>Evidência revelada · Clique para celebrar</span>
                            </>
                          ) : (
                            <>
                              <RotateCw
                                className="w-4 h-4 text-[#FFBD0C] shrink-0"
                                aria-hidden="true"
                              />
                              <span>Clique para virar a frequência positiva</span>
                            </>
                          )}
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-[#FFBD0C] shrink-0 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile (<lg) Compact True-Alpha Brushstroke Bridge */}
            <div className="lg:hidden flex items-center justify-center py-0.5" aria-hidden="true">
              <motion.img
                key={`mobile-brush-${sweepKey}`}
                initial={shouldReduceMotion ? false : { opacity: 0.4, scale: 0.92 }}
                animate={{ opacity: 0.95, scale: 1 }}
                transition={{ duration: 0.45 }}
                src={fptBrushstrokeImg}
                alt=""
                referrerPolicy="no-referrer"
                className="w-40 h-auto object-contain drop-shadow-[0_6px_14px_rgba(215,23,101,0.18)]"
              />
            </div>

            {/* Clean Accessible 3D Carousel Controls + Live Auto-Slider Progress + Play/Pause */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStepCarousel(-1, true, true)}
                  aria-label="Carta anterior do carrossel"
                  data-testid="frequency-prev-btn"
                  className="min-w-[44px] min-h-[44px] rounded-xl border border-[#DFD8C8] dark:border-[#2B374F] bg-white dark:bg-[#192234] hover:bg-[#F5F1E8] dark:hover:bg-[#232F46] text-[#162033] dark:text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162033]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepCarousel(1, true, true)}
                  aria-label="Próxima carta do carrossel"
                  data-testid="frequency-next-btn"
                  className="min-w-[44px] min-h-[44px] rounded-xl border border-[#DFD8C8] dark:border-[#2B374F] bg-white dark:bg-[#192234] hover:bg-[#F5F1E8] dark:hover:bg-[#232F46] text-[#162033] dark:text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162033]"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  aria-label={isAutoPlaying ? "Pausar rotação automática" : "Retomar rotação automática"}
                  aria-pressed={!isAutoPlaying}
                  data-testid="frequency-autoplay-btn"
                  className="min-w-[44px] min-h-[44px] rounded-xl border border-[#DFD8C8] dark:border-[#2B374F] bg-white dark:bg-[#192234] hover:bg-[#F5F1E8] dark:hover:bg-[#232F46] text-[#162033] dark:text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162033]"
                >
                  {isAutoPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Hairline Progress Segments (Active segment animates smoothly via GPU scaleX) */}
              <div className="flex items-center gap-2 flex-1 min-w-[96px] max-w-[180px]">
                {categoryCards.map((c, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handlePickIndex(idx)}
                      aria-label={`Ir para carta ${idx + 1}: ${c.crisisStat}`}
                      className="flex-1 py-3 group focus-visible:outline-none"
                    >
                      <span className="relative block h-[3px] w-full rounded-full overflow-hidden bg-slate-400/30">
                        {active && (
                          <span
                            ref={progressFillRef}
                            className="block h-full w-full origin-left rounded-full"
                            style={{
                              backgroundColor: activeCategoryMeta.accentHex,
                              transform:
                                !isAutoPlaying || shouldReduceMotion
                                  ? "scaleX(1)"
                                  : `scaleX(${Math.max(0.06, Math.min(1, elapsedMsRef.current / AUTO_ADVANCE_MS)).toFixed(4)})`,
                            }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => triggerFrequencyTurn(activeCard.id, true)}
                data-testid="frequency-celebrate-btn"
                className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:bg-[#EFFCFC] dark:hover:bg-[#192935] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Virar carta</span>
              </button>
            </div>
          </div>

          {/* CENTER COLUMN (1 COL · DESKTOP ONLY): CLEAN UNOBSTRUCTED 5-PETAL BRUSHSTROKE BRIDGE */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center relative z-20 select-none">
            <button
              type="button"
              onClick={() => triggerFrequencyTurn(activeCard.id, true)}
              aria-label="Disparar pincelada e revelar benefícios científicos"
              className="group flex flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2CB] rounded-xl py-2"
            >
              <img
                src={fptBrushstrokeImg}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-[104px] max-w-none h-auto object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_8px_16px_rgba(215,23,101,0.22)]"
              />
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wide text-[#0B6E75] dark:text-[#2DD4BF] whitespace-nowrap">
                <span>Virar</span>
                <ArrowRight
                  className="w-3 h-3 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>

          {/* RIGHT COLUMN (6 COLS): EXPLOSION OF LIGHT, CONFETTI & APPLIED HAPPINESS SCIENCE CARD */}
          <div ref={benefitCardRef} className="lg:col-span-6 relative flex flex-col">
            {/* Radial Solar Light Burst Behind/Around the Revealed Card */}
            <motion.div
              key={`aura-${sweepKey}`}
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 0.35 } : { opacity: 0.9, scale: 0.88 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 0.35 }
                  : { opacity: [0.95, 0.72, 0.42], scale: [0.88, 1.04, 1] }
              }
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-[32px] overflow-hidden z-0"
            >
              <img
                src={solarConfettiAuraImg}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85 dark:opacity-25"
              />
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCard.id}-${sweepKey}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 18, rotateY: -8, scale: 0.96 }
                }
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -12, scale: 0.97 }}
                transition={{
                  duration: 0.42,
                  delay: shouldReduceMotion ? 0 : 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                data-testid="science-benefit-card"
                className="relative z-10 flex-1 rounded-[24px] overflow-hidden bg-white/94 dark:bg-[#171F30]/95 backdrop-blur-xl border border-[#E6DFD1] dark:border-[#2A364F] shadow-[0_26px_64px_-28px_rgba(22,32,51,0.20)] flex flex-col justify-between p-6 sm:p-8"
              >
                {/* Luminous 5-Petal Top Edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #D71765 0%, #FEA917 25%, #FFBD0C 50%, #4EAD2B 75%, #00C2CB 100%)",
                  }}
                />

                {/* Soft Interior Sunbeam Crown During Reveal */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl transition-opacity duration-700 ${
                    isSweeping ? "opacity-55" : "opacity-25"
                  }`}
                  style={{
                    background: `radial-gradient(circle, ${activeCard.accentHex}66 0%, rgba(255,189,12,0.32) 45%, transparent 72%)`,
                  }}
                />

                {/* Top Reveal Kicker + Standard Alignment (Zero Pills) */}
                <div className="relative z-10 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className="font-semibold tracking-wide"
                      style={{ color: activeCategoryMeta.inkHex }}
                    >
                      Quando aplicamos a Ciência da Felicidade
                    </span>
                    <span className="text-[#59677B] dark:text-slate-400 font-medium">
                      {activeCard.standardLabel}
                    </span>
                  </div>

                  {/* Monumental Benefit Hero Stat + Headline */}
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                      <p
                        data-testid="science-benefit-stat"
                        className="font-editorial text-[clamp(2.5rem,4.4vw,3.65rem)] font-semibold leading-none tracking-tight text-[#162033] dark:text-white tabular-nums"
                      >
                        {activeCard.benefitStat}
                      </p>
                      <span
                        className="text-sm sm:text-base font-semibold"
                        style={{ color: activeCategoryMeta.inkHex }}
                      >
                        {activeCard.benefitUnit}
                      </span>
                    </div>

                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug [text-wrap:balance]">
                      {activeCard.benefitHeadline}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#3E4B5E] dark:text-slate-300 leading-relaxed max-w-2xl">
                      {activeCard.benefitDescription}
                    </p>
                  </div>

                  {/* 3-Column Unboxed NPS, Positive Reaction & Impact Strip */}
                  <dl
                    aria-label="Indicadores de NPS, reação positiva e impacto científico"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 py-4 border-y border-[#EAE4D8] dark:border-[#263147]"
                  >
                    {activeCard.metrics.map((metric, idx) => {
                      const barColors = [
                        activeCategoryMeta.accentHex,
                        "#FFBD0C",
                        "#D71765",
                      ];
                      return (
                        <div key={metric.label} className="space-y-1">
                          <span
                            aria-hidden="true"
                            className="block h-[2px] w-6"
                            style={{ backgroundColor: barColors[idx % barColors.length] }}
                          />
                          <dt className="text-[11px] font-semibold tracking-wide text-[#59677B] dark:text-slate-400">
                            {metric.label}
                          </dt>
                          <dd className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white tabular-nums leading-tight">
                            {metric.value}
                          </dd>
                          <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-snug">
                            {metric.note}
                          </p>
                        </div>
                      );
                    })}
                  </dl>

                  {/* Knowledge Engineering Synthesis: Methodology + Science & Technology Mechanism */}
                  <div className="space-y-2 text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    <p>
                      <span className="font-semibold text-[#162033] dark:text-white">
                        Ciência + Tecnologia na prática:
                      </span>{" "}
                      {activeCard.mechanismNote}
                    </p>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                      Base metodológica: {activeCard.methodologyLabel}
                    </p>
                  </div>

                  {/* Editorial Scientific Quote & Attribution */}
                  <figure className="space-y-1.5 pt-2 border-t border-[#F1ECE1] dark:border-[#232D42]">
                    <blockquote className="font-editorial italic text-[15px] sm:text-base text-[#162033] dark:text-slate-100 leading-relaxed">
                      “{activeCard.scientificQuote}”
                    </blockquote>
                    <figcaption className="text-xs text-[#59677B] dark:text-slate-400">
                      — {activeCard.scientificSource}
                    </figcaption>
                  </figure>
                </div>

                {/* Single Focused Conversion CTA Wired to the Knowledge Tree Below */}
                <div className="relative z-10 pt-5 mt-5 border-t border-[#EAE4D8] dark:border-[#263147] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectAudience?.(activeCard.audienceId)}
                    data-testid="science-benefit-cta"
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-sm"
                  >
                    <span>{activeCard.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    Acesso 100% gratuito · Sem cadastro obrigatório
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
