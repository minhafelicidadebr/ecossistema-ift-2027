import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, CheckCircle2, Sparkles, Star, X } from "lucide-react";
import alegriaStudioAvatar from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";
import {
  generateConfettiPieces,
  generateConstellationSparks,
  getCelebrationVariantMeta,
  subscribeAcademyCelebrations,
  type CelebrationEventPayload,
} from "@/lib/youth-academy/celebrationEngine";

/**
 * Global non-blocking Motivational Celebration Overlay for Academia da Felicidade.
 *
 * Mounted once inside App.tsx right next to <UnifiedAlegriaDock />.
 * Renders 4 distinct creative visual recognition effects:
 *   1. confetti_burst       — Cascading geometric confetti ribbons + acclaim card
 *   2. spotlight_ovation    — Studio spotlight sweep + animated SVG mastery seal
 *   3. constellation_ripple — Expanding concentric PERMA+V light rings & star sparks
 *   4. alegria_cheer_card   — Animated studio portrait card with AlegrIA cheering
 */
export default function AcademyCelebrationOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState<CelebrationEventPayload | null>(null);
  const [avatarError, setAvatarError] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeAcademyCelebrations((event) => {
      setActive(event);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setActive((curr) => (curr?.id === event.id ? null : curr));
      }, event.durationMs);
    });

    return () => {
      unsubscribe();
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const seed = useMemo(() => (active ? active.createdAt % 97 : 7), [active]);
  const confettiPieces = useMemo(() => generateConfettiPieces(30, seed), [seed]);
  const constellationSparks = useMemo(() => generateConstellationSparks(12, seed), [seed]);

  const handleDismiss = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setActive(null);
  };

  return (
    <div
      className="fixed inset-0 z-[95] pointer-events-none flex flex-col items-center justify-start pt-[112px] sm:pt-[78px] px-4 overflow-hidden"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={active.id}
            data-testid="academy-celebration-overlay"
            data-variant={active.variant}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.94 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md flex flex-col items-center"
          >
            {/* ─── EFFECT 1: CONFETTI BURST (full viewport cascade behind banner) ─── */}
            {active.variant === "confetti_burst" && !prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="fixed inset-0 pointer-events-none overflow-hidden"
              >
                {confettiPieces.map((piece) => (
                  <motion.span
                    key={piece.id}
                    initial={{
                      opacity: 0,
                      y: -24,
                      x: 0,
                      rotate: piece.rotationDeg,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      y: [0, 320, 620],
                      x: [0, piece.driftX, piece.driftX * 1.35],
                      rotate: piece.rotationDeg + 340,
                      scale: [0.85, 1, 0.9],
                    }}
                    transition={{
                      duration: piece.durationMs / 1000,
                      delay: piece.delayMs / 1000,
                      ease: [0.2, 0.75, 0.35, 1],
                    }}
                    style={{
                      position: "absolute",
                      top: "0%",
                      left: `${piece.leftPercent}%`,
                      width: piece.shape === "rect" ? `${piece.sizePx + 4}px` : `${piece.sizePx}px`,
                      height: `${piece.sizePx}px`,
                      backgroundColor: piece.color,
                      borderRadius:
                        piece.shape === "circle"
                          ? "9999px"
                          : piece.shape === "diamond"
                            ? "2px"
                            : "3px",
                    }}
                  />
                ))}
              </div>
            )}

            {/* ─── EFFECT 2: SPOTLIGHT OVATION (studio light cone sweep) ─── */}
            {active.variant === "spotlight_ovation" && !prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: [0, 0.55, 0.25], scale: [0.85, 1.08, 1] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                className="pointer-events-none absolute -top-10 w-[340px] h-[220px] rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(245,158,11,0.42) 0%, rgba(15,118,110,0.22) 55%, rgba(15,118,110,0) 80%)",
                }}
              />
            )}

            {/* ─── EFFECT 3: CONSTELLATION RIPPLE (expanding PERMA+V light rings & sparks) ─── */}
            {active.variant === "constellation_ripple" && !prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                {[0, 1, 2].map((ring) => (
                  <motion.div
                    key={ring}
                    initial={{ opacity: 0.65, scale: 0.45 }}
                    animate={{ opacity: 0, scale: 2.35 + ring * 0.45 }}
                    transition={{
                      duration: 1.25,
                      delay: ring * 0.16,
                      ease: "easeOut",
                    }}
                    className="absolute -inset-12 rounded-full border-2 border-[#0F766E]/60 dark:border-[#5EEAD4]/60"
                  />
                ))}
                {constellationSparks.map((spark) => {
                  const rad = (spark.angleDeg * Math.PI) / 180;
                  const tx = Math.cos(rad) * spark.distancePx;
                  const ty = Math.sin(rad) * spark.distancePx;
                  return (
                    <motion.span
                      key={spark.id}
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                      animate={{
                        opacity: [0, 1, 0],
                        x: tx,
                        y: ty,
                        scale: [0.4, 1.2, 0.2],
                      }}
                      transition={{
                        duration: 0.95,
                        delay: spark.delayMs / 1000,
                        ease: "easeOut",
                      }}
                      style={{
                        position: "absolute",
                        width: `${spark.sizePx}px`,
                        height: `${spark.sizePx}px`,
                        borderRadius: "9999px",
                        backgroundColor: spark.color,
                      }}
                    />
                  );
                })}
              </div>
            )}

            {/* ─── MAIN FLOATING ACCLAIM CARD (interactive dismiss only) ─── */}
            <div
              role="status"
              className="pointer-events-auto relative w-full rounded-2xl bg-card/95 dark:bg-slate-900/95 backdrop-blur-md border border-border shadow-xl px-4 py-3.5 sm:px-5 sm:py-4 overflow-hidden"
            >
              {/* Subtle top accent bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D96B16] via-[#F59E0B] to-[#0F766E]"
              />

              <div className="flex items-center gap-3.5">
                {/* Variant-specific visual centerpiece */}
                {active.variant === "alegria_cheer_card" ? (
                  <div className="relative shrink-0">
                    {!prefersReducedMotion && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ scale: 0.85, opacity: 0.6 }}
                        animate={{ scale: [0.95, 1.12, 1], opacity: [0.55, 0.9, 0.55] }}
                        transition={{ duration: 1.4, ease: "easeInOut" }}
                        className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-[#D96B16]/40 via-[#F59E0B]/35 to-[#0F766E]/40 blur-md"
                      />
                    )}
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#D96B16] bg-gradient-to-br from-[#D96B16] to-[#0F766E] flex items-center justify-center">
                      {!avatarError ? (
                        <img
                          src={alegriaStudioAvatar}
                          alt="AlegrIA comemorando sua conquista"
                          referrerPolicy="no-referrer"
                          onError={() => setAvatarError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <Sparkles className="w-6 h-6 text-white" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                ) : active.variant === "spotlight_ovation" ? (
                  <motion.div
                    initial={prefersReducedMotion ? undefined : { rotate: -14, scale: 0.7 }}
                    animate={prefersReducedMotion ? undefined : { rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D96B16] text-white flex items-center justify-center shrink-0 p-2.5 shadow-sm"
                  >
                    <Award className="w-7 h-7" aria-hidden="true" />
                  </motion.div>
                ) : active.variant === "constellation_ripple" ? (
                  <motion.div
                    initial={prefersReducedMotion ? undefined : { scale: 0.65 }}
                    animate={prefersReducedMotion ? undefined : { scale: [0.7, 1.08, 1] }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#10B981] text-white flex items-center justify-center shrink-0 p-2.5 shadow-sm"
                  >
                    <Star className="w-7 h-7" aria-hidden="true" />
                  </motion.div>
                ) : (
                  <motion.div
                    initial={prefersReducedMotion ? undefined : { scale: 0.7, rotate: -10 }}
                    animate={prefersReducedMotion ? undefined : { scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 17 }}
                    className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#0F766E] via-[#D96B16] to-[#F59E0B] text-white flex items-center justify-center shrink-0 p-2.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </motion.div>
                )}

                {/* Copy & XP */}
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-bold">
                    <span>{getCelebrationVariantMeta(active.variant).badgeText}</span>
                    {active.contextLabel && (
                      <>
                        <span aria-hidden="true" className="text-muted-foreground">·</span>
                        <span className="text-muted-foreground truncate">{active.contextLabel}</span>
                      </>
                    )}
                    {active.xpLabel && (
                      <>
                        <span aria-hidden="true" className="text-muted-foreground">·</span>
                        <span className="text-[#D96B16] dark:text-[#FBBF24] tabular-nums">
                          {active.xpLabel}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="font-editorial text-base sm:text-lg font-semibold text-foreground leading-tight">
                    {active.title}
                  </p>
                  <p className="text-xs text-muted-foreground leading-snug">
                    {active.subtitle}
                  </p>
                </div>

                {/* Dismiss Button */}
                <button
                  type="button"
                  onClick={handleDismiss}
                  aria-label="Fechar reconhecimento visual"
                  className="min-w-[36px] min-h-[36px] rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted flex items-center justify-center transition-colors shrink-0 self-start"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
