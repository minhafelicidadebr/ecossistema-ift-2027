import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Hand, RotateCw, Sparkles } from "lucide-react";
import type { IntersectionFlipCard } from "@/lib/wellbeing-science/crisisAndPurposeData";

interface HappinessFlipCardProps {
  card: IntersectionFlipCard;
  isFlipped: boolean;
  showAutoPeekHint: boolean;
  onToggle: () => void;
}

const PRISM_SPARK_VECTORS = [
  { angle: -65, dist: 54, color: "#FFBD0C", size: 6 },
  { angle: -25, dist: 64, color: "#00C2CB", size: 5 },
  { angle: 18, dist: 58, color: "#D71765", size: 6 },
  { angle: 145, dist: 52, color: "#4EAD2B", size: 5 },
  { angle: 195, dist: 60, color: "#FEA917", size: 6 },
  { angle: -115, dist: 50, color: "#00C2CB", size: 5 },
] as const;

export default function HappinessFlipCard({
  card,
  isFlipped,
  showAutoPeekHint,
  onToggle,
}: HappinessFlipCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={
        !isFlipped && showAutoPeekHint && !shouldReduceMotion
          ? {
              rotateY: [0, -14, 4, 0],
              y: [0, -4, 0, 0],
            }
          : { rotateY: 0, y: 0 }
      }
      transition={{
        duration: 1.35,
        delay: 0.45,
        ease: "easeInOut",
      }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      {/* Outer Chromatic Prism Border Wrapper (activates radiant FPT colors when flipped) */}
      <div
        className={`relative h-full rounded-[22px] p-[2px] transition-all duration-500 ${
          isFlipped
            ? "shadow-[0_18px_40px_-14px_rgba(11,110,117,0.22),0_10px_24px_-10px_rgba(255,189,12,0.28)]"
            : "shadow-xs hover:shadow-md"
        }`}
        style={{
          background: isFlipped
            ? "linear-gradient(135deg, #00C2CB 0%, #FFBD0C 32%, #FEA917 55%, #D71765 78%, #4EAD2B 100%)"
            : undefined,
        }}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={isFlipped}
          aria-label={
            isFlipped
              ? `${card.positiveMetric} ${card.positiveMetricLabel}. Clique para voltar ao dado inicial.`
              : `Você sabia: ${card.challengeMetric} ${card.challengeHeadline}. Clique para virar a carta e ver a resposta científica.`
          }
          className={`group relative w-full h-full min-h-[312px] text-left rounded-[20px] p-5 flex flex-col justify-between overflow-hidden transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] ${
            isFlipped
              ? "bg-gradient-to-br from-white via-[#FFFDF7] to-[#EFFCFC] dark:from-[#1A2438] dark:via-[#172235] dark:to-[#132930] text-[#162033] dark:text-white"
              : "bg-[#FAF9F5] dark:bg-[#111726] text-[#162033] dark:text-white border border-[#E4DDD0] dark:border-[#273043] hover:border-[#0B6E75]"
          }`}
        >
          {/* Subtle Radiant Positive-Frequency Light Rays + Prism Sparkles on Flip */}
          <AnimatePresence>
            {isFlipped && !shouldReduceMotion && (
              <motion.div
                key={`burst-${card.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.35] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 overflow-hidden"
                aria-hidden="true"
              >
                {/* Soft radial golden-prism sunrise halo behind the positive metric */}
                <motion.div
                  initial={{ scale: 0.45, opacity: 0.85 }}
                  animate={{ scale: 1.35, opacity: 0.22 }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                  className="absolute -top-10 -left-10 w-56 h-56 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,189,12,0.42) 0%, rgba(0,194,203,0.18) 45%, transparent 72%)",
                  }}
                />

                {/* Delicate sweeping light sheen across the card */}
                <motion.div
                  initial={{ x: "-120%", opacity: 0.7 }}
                  animate={{ x: "180%", opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />

                {/* 6 delicate FPT prism spark dots radiating subtly from metric zone */}
                {PRISM_SPARK_VECTORS.map((spark, index) => {
                  const rad = (spark.angle * Math.PI) / 180;
                  const tx = Math.cos(rad) * spark.dist;
                  const ty = Math.sin(rad) * spark.dist;
                  return (
                    <motion.span
                      key={index}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 0.95 }}
                      animate={{ x: tx, y: ty, scale: [0, 1.15, 0], opacity: [0.95, 0.85, 0] }}
                      transition={{ duration: 0.75, delay: index * 0.03, ease: "easeOut" }}
                      className="absolute top-14 left-16 rounded-full"
                      style={{
                        width: spark.size,
                        height: spark.size,
                        backgroundColor: spark.color,
                        boxShadow: `0 0 10px ${spark.color}`,
                      }}
                    />
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            {!isFlipped ? (
              /* ================= FRONT FACE: CHALLENGE + CLEAR CLICK-TO-FLIP CUE ================= */
              <motion.div
                key="front"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotateY: -22 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotateY: 22 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="relative z-10 flex flex-col justify-between h-full gap-4"
              >
                <div>
                  {/* Top Row: Kicker + Unmistakable Flip Corner Cue */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B6475] dark:text-slate-400">
                      Você sabia?
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-[#192338] border border-[#E4DDD0] dark:border-[#2C364D] text-[10px] font-bold text-[#0B6E75] dark:text-[#2DD4BF] shadow-2xs"
                      aria-hidden="true"
                    >
                      <RotateCw className="w-3 h-3 group-hover:rotate-180 transition-transform duration-500" />
                      <span>Virar</span>
                    </span>
                  </div>

                  <p
                    className="font-display font-bold text-4xl tabular-nums mt-3 leading-none"
                    style={{ color: card.accentHex }}
                  >
                    {card.challengeMetric}
                  </p>
                  <p className="font-display font-bold text-sm text-[#162033] dark:text-white mt-2.5 leading-snug">
                    {card.challengeHeadline}
                  </p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-2 leading-relaxed">
                    {card.challengeDetail}
                  </p>
                </div>

                {/* Bottom Action Area: Source + Tactile Inviting Click Bar */}
                <div className="space-y-2.5 pt-2">
                  <p className="text-[10px] font-medium text-[#6B7280] dark:text-slate-400">
                    Fonte: {card.challengeSource}
                  </p>

                  <div
                    className={`w-full px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                      showAutoPeekHint
                        ? "bg-[#162033] text-white border-[#162033] shadow-sm dark:bg-[#FFBD0C] dark:text-[#162033]"
                        : "bg-white dark:bg-[#171F30] text-[#162033] dark:text-white border-[#DFD7C8] dark:border-[#2B3750] group-hover:bg-[#162033] group-hover:text-white group-hover:border-[#162033] dark:group-hover:bg-[#FFBD0C] dark:group-hover:text-[#162033]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                      <Hand
                        className={`w-3.5 h-3.5 shrink-0 ${
                          showAutoPeekHint ? "text-[#FFBD0C] dark:text-[#162033]" : "text-[#0B6E75] group-hover:text-[#FFBD0C]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>Clique para virar a carta</span>
                    </span>
                    <RotateCw
                      className="w-3.5 h-3.5 shrink-0 group-hover:rotate-180 transition-transform duration-500"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              /* ================= BACK FACE: RADIANT HAPPINESS INSTRUCTIONAL GRAPHIC ================= */
              <motion.div
                key="back"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotateY: 22 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotateY: -22 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="relative z-10 flex flex-col justify-between h-full gap-3.5"
              >
                <div>
                  {/* Top Frequency Header with Mini Rising Chromatic Equalizer */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#0B6E75] dark:text-[#2DD4BF]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                      <span>Frequência Positiva</span>
                    </span>

                    {/* Mini rising 5-petal Institute frequency bars */}
                    <span className="inline-flex items-end gap-0.5 h-3.5" aria-hidden="true">
                      <span className="w-1 h-1.5 rounded-full bg-[#00C2CB]" />
                      <span className="w-1 h-2 rounded-full bg-[#4EAD2B]" />
                      <span className="w-1 h-2.5 rounded-full bg-[#FFBD0C]" />
                      <span className="w-1 h-3 rounded-full bg-[#FEA917]" />
                      <span className="w-1 h-3.5 rounded-full bg-[#D71765]" />
                    </span>
                  </div>

                  {/* BIG BOLD POSITIVE METRIC — Instructional Hero Callout */}
                  <div className="rounded-2xl bg-white/90 dark:bg-[#111827]/80 border border-[#ECE4D4] dark:border-white/10 px-3.5 py-3 mb-3 shadow-2xs">
                    <p
                      className="font-display font-extrabold text-[2.15rem] sm:text-[2.35rem] leading-none tabular-nums tracking-tight"
                      style={{ color: card.accentHex }}
                    >
                      {card.positiveMetric}
                    </p>
                    <p className="text-xs font-bold text-[#162033] dark:text-white mt-1.5 leading-snug">
                      {card.positiveMetricLabel}
                    </p>
                    <p className="text-[10px] font-medium text-[#5B6475] dark:text-slate-400 mt-0.5">
                      {card.positiveSource}
                    </p>
                  </div>

                  <p className="font-display font-bold text-sm text-[#162033] dark:text-white leading-snug">
                    {card.scienceHeadline}
                  </p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1 leading-relaxed">
                    {card.scienceTurn}
                  </p>
                </div>

                {/* Bottom Instructional Action + Collective Cue */}
                <div className="pt-2.5 border-t border-[#EAE2D3] dark:border-white/10 space-y-2">
                  <div
                    className="rounded-xl px-3 py-2 text-[11px] font-bold leading-snug"
                    style={{
                      backgroundColor: `${card.accentHex}14`,
                      color: card.accentHex,
                    }}
                  >
                    Na prática: {card.ecosystemAction}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[#162033] dark:text-[#FFBD0C]">
                      {card.collectiveCue}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#5B6475] dark:text-slate-400 font-medium shrink-0">
                      <RotateCw className="w-3 h-3" aria-hidden="true" />
                      <span>Voltar</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
}
