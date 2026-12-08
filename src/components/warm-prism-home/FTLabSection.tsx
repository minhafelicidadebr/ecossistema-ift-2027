import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  FlaskConical,
  Gamepad2,
  Sparkles,
} from "lucide-react";
import FTLabBrandMark from "./FTLabBrandMark";
import FTLabDossierModal from "./FTLabDossierModal";
import FtProtocolModal from "./FtProtocolModal";
import {
  FTLAB_PROOF_STATS,
  FTLAB_STATIONS,
  type FTLabStationId,
} from "@/lib/warm-prism-home/ftLabData";

function renderStationBadgeIcon(id: FTLabStationId) {
  switch (id) {
    case "artigos-vivos":
      return <FlaskConical className="w-4 h-4" aria-hidden="true" />;
    case "gamificacao-etica":
      return <Gamepad2 className="w-4 h-4" aria-hidden="true" />;
    case "ciencia-interativa":
      return <Sparkles className="w-4 h-4" aria-hidden="true" />;
  }
}

export default function FTLabSection() {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [activeId, setActiveId] = useState<FTLabStationId>("artigos-vivos");
  const [dossierOpen, setDossierOpen] = useState(false);
  const [ftProtocolOpen, setFtProtocolOpen] = useState(false);

  const activeStation =
    FTLAB_STATIONS.find((s) => s.id === activeId) ?? FTLAB_STATIONS[0];

  // Subtle cursor-reactive daylight hologram prism tilt (disabled on reduced motion)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 22 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleStageMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const openStationDossier = (stationId: FTLabStationId) => {
    setActiveId(stationId);
    setDossierOpen(true);
  };

  return (
    <section
      id="ftlab"
      aria-labelledby="ftlab-section-heading"
      data-testid="ftlab-section"
      className="relative py-16 sm:py-24 bg-[#FFFDF9] dark:bg-[#121826] border-y border-[#EAE4D8] dark:border-[#242D3F] overflow-hidden"
    >
      {/* Clean Daylight Optical Lab Grid + Soft 5-Petal Ambient Light */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0B6E75 1px, transparent 1px), linear-gradient(to bottom, #0B6E75 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full blur-3xl opacity-35 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(0,194,203,0.22) 0%, rgba(255,189,12,0.16) 48%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Top Architectural Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7 space-y-4">
            <FTLabBrandMark size="lg" showSubtitle />

            <h2
              id="ftlab-section-heading"
              className="font-editorial text-[clamp(2rem,3.6vw,3.05rem)] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.09] [text-wrap:balance]"
            >
              Onde a ciência ganha movimento, ludicidade e{" "}
              <span className="text-[#0B6E75] dark:text-[#2DD4BF]">
                impacto real no cotidiano.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl">
              Nosso laboratório permanente de inovação social transforma artigos
              científicos, TED Talks e protocolos éticos de gamificação em
              experiências interativas gratuitas para aprender e viver melhor.
            </p>
          </div>

          {/* Compact 4-Metric Optical Proof Strip (Zero Pill Clutter) */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-x-6 gap-y-4 border-t lg:border-t-0 lg:border-l border-[#E6DFD0] dark:border-[#263147] pt-5 lg:pt-0 lg:pl-7">
            {FTLAB_PROOF_STATS.map((stat) => (
              <div key={stat.label} className="space-y-0.5">
                <p className="font-editorial text-2xl sm:text-[26px] font-semibold tabular-nums text-[#162033] dark:text-white leading-none">
                  {stat.value}
                </p>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Interactive Stage: 3 Station Selectors (Left) + Daylight Holographic Prism Projection (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 5 Columns: 3 Tactile Innovation Station Selectors */}
          <div
            className="lg:col-span-5 flex flex-col justify-between gap-3.5"
            role="tablist"
            aria-label="Frentes de Inovação do FTLab"
          >
            {FTLAB_STATIONS.map((station) => {
              const isSelected = station.id === activeStation.id;
              return (
                <div
                  key={station.id}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isSelected}
                  data-testid={`ftlab-station-card-${station.id}`}
                  onClick={() => setActiveId(station.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveId(station.id);
                    }
                  }}
                  className={`group relative rounded-[20px] p-5 border transition-all duration-200 cursor-pointer flex-1 flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] ${
                    isSelected
                      ? "bg-white dark:bg-[#182133] shadow-[0_20px_44px_-24px_rgba(22,32,51,0.24)]"
                      : "bg-[#FAF9F5]/80 dark:bg-[#151C2B] border-[#EAE4D8] dark:border-[#242F44] hover:bg-white dark:hover:bg-[#192234] hover:border-[#D3CBB8]"
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: station.petal.hex,
                          boxShadow: `0 20px 44px -26px ${station.petal.glowRgba}`,
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                        style={{
                          backgroundColor: isSelected
                            ? station.petal.hex
                            : `${station.petal.hex}18`,
                          color: isSelected ? "#FFFFFF" : station.petal.inkHex,
                        }}
                      >
                        {renderStationBadgeIcon(station.id)}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-semibold tabular-nums text-[#64748B] dark:text-slate-400">
                          Estação {station.index}
                        </p>
                        <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-tight truncate">
                          {station.shortTabLabel}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`h-1.5 rounded-full transition-all duration-200 shrink-0 ${
                        isSelected ? "w-8" : "w-3 opacity-50 group-hover:w-5"
                      }`}
                      style={{ backgroundColor: station.petal.hex }}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {station.stageSummary}
                  </p>

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 truncate">
                      {station.hologramTelemetry[0]?.value}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openStationDossier(station.id);
                      }}
                      data-testid={`ftlab-open-dossier-${station.id}`}
                      className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:bg-[#0B6E75]/10 dark:hover:bg-[#2DD4BF]/10 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explorar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 7 Columns: Daylight Holographic Prism Stage */}
          <div
            ref={stageRef}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="lg:col-span-7 relative flex"
            style={{ perspective: "1100px" }}
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
              className="relative w-full min-h-[430px] sm:min-h-[480px] rounded-[26px] p-[1.5px] shadow-[0_28px_70px_-28px_rgba(16,24,40,0.34)] flex"
              aria-live="polite"
            >
              {/* Prismatic Refracted Outer Hairline Rim */}
              <div
                className="pointer-events-none absolute inset-0 rounded-[26px] opacity-85"
                style={{
                  background: `linear-gradient(135deg, ${activeStation.petal.hex} 0%, #FFBD0C 38%, #00C2CB 74%, ${activeStation.secondaryHex} 100%)`,
                }}
                aria-hidden="true"
              />

              {/* Inner Holographic Glass Chamber */}
              <div className="relative z-10 w-full rounded-[24.5px] overflow-hidden bg-[#121B2E] flex flex-col justify-between">
                {/* Dynamic Correlated Visual Backdrop with Optical Depth */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStation.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.04 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.98 }
                    }
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeStation.heroImage}
                      alt={activeStation.heroImageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    {/* Luminous Balanced Contrast Scrim */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(14,22,38,0.28) 0%, rgba(14,22,38,0.22) 36%, rgba(14,22,38,0.86) 100%)",
                      }}
                      aria-hidden="true"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Holographic Concentric Optical Rings + Light Scan Sweep */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 600 420"
                    className="absolute -top-10 -right-12 w-[340px] h-[340px] opacity-40"
                    fill="none"
                  >
                    <circle
                      cx="300"
                      cy="210"
                      r="142"
                      stroke={activeStation.petal.hex}
                      strokeWidth="1"
                      strokeDasharray="4 6"
                    />
                    <circle
                      cx="300"
                      cy="210"
                      r="96"
                      stroke="#FFBD0C"
                      strokeWidth="1"
                      strokeOpacity="0.7"
                    />
                    <circle
                      cx="300"
                      cy="210"
                      r="52"
                      stroke="#00C2CB"
                      strokeWidth="1.2"
                      strokeDasharray="2 4"
                    />
                  </svg>

                  {!shouldReduceMotion && (
                    <motion.div
                      animate={{ x: ["-40%", "150%"] }}
                      transition={{
                        duration: 7.5,
                        repeat: Infinity,
                        repeatDelay: 2.5,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-y-0 w-1/3 -skew-x-12"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.14), rgba(0,194,203,0.16), transparent)",
                      }}
                    />
                  )}
                </div>

                {/* Top Hologram Optical Bar + Floating Detail Prism Inset */}
                <div className="relative z-10 p-5 sm:p-6 flex items-start justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#0F172A]/68 backdrop-blur-md border border-white/15 text-white">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: activeStation.petal.hex }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] font-semibold tracking-wide">
                      FTLab · Estação {activeStation.index}/03
                    </span>
                  </div>

                  {/* Secondary Correlated Floating Visual Prism */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`inset-${activeStation.id}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -8, scale: 0.94 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 6, scale: 0.94 }
                      }
                      transition={{ duration: 0.3 }}
                      className="hidden sm:block w-36 rounded-2xl p-1.5 bg-white/18 backdrop-blur-md border border-white/30 shadow-lg"
                    >
                      <img
                        src={activeStation.secondaryImage}
                        alt={activeStation.secondaryImageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-20 rounded-xl object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Luminous Glass Presentation Deck + Focal 5-Star CTA */}
                <div className="relative z-10 p-5 sm:p-6">
                  <div className="rounded-2xl p-5 sm:p-6 bg-[#0F172A]/74 backdrop-blur-xl border border-white/18 text-white space-y-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`copy-${activeStation.id}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-2"
                      >
                        <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#FFBD0C]">
                          {activeStation.kicker}
                        </p>
                        <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-snug [text-wrap:balance]">
                          {activeStation.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed">
                          {activeStation.stageSummary}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="pt-2 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] sm:text-xs text-slate-200">
                        {activeStation.hologramTelemetry.map((item) => (
                          <span key={item.label} className="inline-flex items-center gap-1.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: activeStation.petal.hex }}
                              aria-hidden="true"
                            />
                            <strong className="text-white font-semibold">
                              {item.value}
                            </strong>
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => openStationDossier(activeStation.id)}
                        data-testid="ftlab-primary-cta"
                        className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#162033] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all shadow-[0_12px_30px_-10px_rgba(255,189,12,0.65)] hover:shadow-[0_14px_34px_-8px_rgba(255,189,12,0.8)] whitespace-nowrap shrink-0"
                      >
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                        <span>{activeStation.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 5-Star Interactive Dossier Modal (Opens with Brand Light-Confetti Burst) */}
      <FTLabDossierModal
        isOpen={dossierOpen}
        initialStationId={activeId}
        onClose={() => setDossierOpen(false)}
        onOpenFullFtProtocol={() => setFtProtocolOpen(true)}
      />

      {/* Full Protocolo FTs Governance Modal (Directly Accessible from Station 02) */}
      <FtProtocolModal
        isOpen={ftProtocolOpen}
        initialTab="visao"
        onClose={() => setFtProtocolOpen(false)}
      />
    </section>
  );
}
