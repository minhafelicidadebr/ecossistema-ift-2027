import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FlaskConical,
  Gamepad2,
  Globe,
  Heart,
  HeartHandshake,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import FTLabBrandMark from "./FTLabBrandMark";
import {
  FTLAB_STATIONS,
  type FTLabStationId,
} from "@/lib/warm-prism-home/ftLabData";
import { FT_METHOD_STAGES } from "@/lib/warm-prism-home/ftProtocolData";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

interface FTLabDossierModalProps {
  isOpen: boolean;
  initialStationId: FTLabStationId;
  onClose: () => void;
  onOpenFullFtProtocol: () => void;
}

const CONFETTI_PALETTE = [
  "#D71765",
  "#FEA917",
  "#FFBD0C",
  "#4EAD2B",
  "#00C2CB",
] as const;

interface SparkParticle {
  id: number;
  startX: number;
  endX: number;
  endY: number;
  size: number;
  rotate: number;
  delay: number;
  color: string;
  shape: "circle" | "diamond" | "ribbon";
}

function buildDeterministicSparks(seed: number): SparkParticle[] {
  const shapes: SparkParticle["shape"][] = ["ribbon", "circle", "diamond"];
  return Array.from({ length: 24 }, (_, idx) => {
    const h1 = (idx * 37 + seed * 17 + 13) % 100;
    const h2 = (idx * 53 + seed * 29 + 7) % 100;
    const startX = 12 + (idx / 23) * 76;
    const drift = ((h1 % 21) - 10) * 1.4;
    return {
      id: idx,
      startX,
      endX: startX + drift,
      endY: 95 + (h2 % 140),
      size: 6 + (h1 % 5),
      rotate: ((h2 * 7) % 320) - 160,
      delay: (idx % 6) * 0.045,
      color: CONFETTI_PALETTE[(idx + seed) % CONFETTI_PALETTE.length],
      shape: shapes[idx % shapes.length],
    };
  });
}

function renderStationIcon(id: FTLabStationId, className = "w-4 h-4") {
  switch (id) {
    case "artigos-vivos":
      return <FlaskConical className={className} aria-hidden="true" />;
    case "gamificacao-etica":
      return <Gamepad2 className={className} aria-hidden="true" />;
    case "ciencia-interativa":
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

function renderVitrineMiniIcon(id: string) {
  switch (id) {
    case "mim":
      return <Heart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case "alguem":
      return <HeartHandshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case "nos":
      return <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    default:
      return <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
}

export default function FTLabDossierModal({
  isOpen,
  initialStationId,
  onClose,
  onOpenFullFtProtocol,
}: FTLabDossierModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeStationId, setActiveStationId] =
    useState<FTLabStationId>(initialStationId);
  const [burstSeed, setBurstSeed] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setActiveStationId(initialStationId);
      setBurstSeed((s) => s + 1);
    }
  }, [isOpen, initialStationId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const activeStation = useMemo(
    () =>
      FTLAB_STATIONS.find((s) => s.id === activeStationId) ?? FTLAB_STATIONS[0],
    [activeStationId],
  );

  const sparks = useMemo(() => buildDeterministicSparks(burstSeed), [burstSeed]);

  const handleSelectTab = (id: FTLabStationId) => {
    if (id === activeStationId) return;
    setActiveStationId(id);
    setBurstSeed((s) => s + 1);
  };

  const handleAskAlegria = () => {
    onClose();
    openGlobalAlegriaChat({
      studioTab: "mentoria",
      prompt: activeStation.alegriaPrompt,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-2.5 sm:p-5 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ftlab-dossier-modal-title"
          data-testid="ftlab-dossier-modal"
        >
          {/* Luminous Daylight Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F172A]/62 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* 5-Star Dossier Surface */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[92vh] flex flex-col rounded-[26px] bg-[#FFFDF9] dark:bg-[#131926] border border-[#E5DEC9] dark:border-[#293548] shadow-[0_32px_90px_-18px_rgba(15,23,42,0.52)] overflow-hidden"
          >
            {/* Top Signature 5-Petal Luminous Prism Seam */}
            <div
              className="h-1.5 w-full shrink-0"
              style={{
                background:
                  "linear-gradient(90deg, #D71765 0%, #FEA917 25%, #FFBD0C 50%, #4EAD2B 75%, #00C2CB 100%)",
              }}
              aria-hidden="true"
            />

            {/* Subtle Celebratory Light-Confetti & Optical Shimmer Burst on Open / Station Switch */}
            {!shouldReduceMotion && (
              <div
                key={`sparks-${burstSeed}`}
                className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden z-20"
                aria-hidden="true"
              >
                {/* Soft Solar Light Sweep */}
                <motion.div
                  initial={{ x: "-35%", opacity: 0.55 }}
                  animate={{ x: "135%", opacity: 0 }}
                  transition={{ duration: 1.15, ease: "easeOut" }}
                  className="absolute inset-y-0 w-1/3 -skew-x-12"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,189,12,0.22), rgba(0,194,203,0.18), transparent)",
                  }}
                />
                {/* Delicate Brand-Colored Confetti Sparkles */}
                {sparks.map((spark) => (
                  <motion.span
                    key={spark.id}
                    initial={{
                      left: `${spark.startX}%`,
                      top: -6,
                      opacity: 0.92,
                      scale: 0.6,
                      rotate: 0,
                    }}
                    animate={{
                      left: `${spark.endX}%`,
                      top: spark.endY,
                      opacity: 0,
                      scale: 1,
                      rotate: spark.rotate,
                    }}
                    transition={{
                      duration: 1.35,
                      delay: spark.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute block"
                    style={{
                      width:
                        spark.shape === "ribbon"
                          ? spark.size * 1.45
                          : spark.size,
                      height:
                        spark.shape === "ribbon"
                          ? Math.max(3, spark.size * 0.45)
                          : spark.size,
                      borderRadius:
                        spark.shape === "circle"
                          ? "9999px"
                          : spark.shape === "diamond"
                            ? "2px"
                            : "2px",
                      backgroundColor: spark.color,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Modal Sticky Header with Brand Mark & Close */}
            <div className="relative z-10 px-5 sm:px-7 pt-5 pb-4 bg-[#FAF8F2]/90 dark:bg-[#171F30]/95 border-b border-[#EAE4D8] dark:border-[#242E42] shrink-0">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <FTLabBrandMark size="sm" showSubtitle />
                  <h3
                    id="ftlab-dossier-modal-title"
                    className="sr-only"
                  >
                    FTLab — {activeStation.shortTabLabel}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar janela do FTLab"
                  data-testid="ftlab-dossier-close"
                  className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E5DEC9] dark:border-[#2D384D] bg-white dark:bg-[#1E2738] text-[#162033] dark:text-slate-200 hover:border-[#162033] dark:hover:border-slate-400 inline-flex items-center justify-center transition-colors shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Internal 3-Station Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Estações de Inovação do FTLab"
                className="mt-4 flex items-center gap-2 overflow-x-auto pb-0.5"
              >
                {FTLAB_STATIONS.map((station) => {
                  const isActive = station.id === activeStation.id;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      data-testid={`ftlab-modal-tab-${station.id}`}
                      onClick={() => handleSelectTab(station.id)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 border ${
                        isActive
                          ? "bg-[#162033] dark:bg-white text-white dark:text-[#162033] border-transparent shadow-sm"
                          : "bg-white dark:bg-[#1A2334] text-[#4A5568] dark:text-slate-300 border-[#E6DFD0] dark:border-[#2A3548] hover:border-[#0B6E75] dark:hover:border-[#2DD4BF]"
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: station.petal.hex }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] opacity-75">
                        {station.index}
                      </span>
                      <span>{station.shortTabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable 5-Star Dossier Body */}
            <div className="relative z-10 flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStation.id}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-7"
                >
                  {/* 1. Editorial Hero Card with Dynamic Correlated Imagery */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 space-y-3">
                      <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0B6E75] dark:text-[#2DD4BF]">
                        <span
                          className="inline-flex items-center justify-center w-6 h-6 rounded-lg text-white"
                          style={{ backgroundColor: activeStation.petal.hex }}
                        >
                          {renderStationIcon(activeStation.id, "w-3.5 h-3.5")}
                        </span>
                        <span>{activeStation.kicker}</span>
                      </p>

                      <h4 className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.16] [text-wrap:balance]">
                        {activeStation.modalHeadline}
                      </h4>

                      <p className="text-sm sm:text-[15px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {activeStation.modalLead}
                      </p>

                      {/* Clean Telemetry Metadata Row (Zero Pill Clutter) */}
                      <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#EFEAE0] dark:border-[#242E42]">
                        {activeStation.hologramTelemetry.map((item) => (
                          <div key={item.label} className="space-y-0.5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                              {item.label}
                            </p>
                            <p className="text-xs sm:text-[13px] font-semibold text-[#162033] dark:text-slate-100">
                              {item.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Dual Optical Visual Frame */}
                    <div className="lg:col-span-5">
                      <div className="relative rounded-2xl overflow-hidden border border-[#E6DFD0] dark:border-[#2A3548] bg-[#FAF9F5] dark:bg-[#192233] aspect-[16/10] shadow-[0_18px_38px_-20px_rgba(22,32,51,0.3)]">
                        <img
                          src={activeStation.heroImage}
                          alt={activeStation.heroImageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(16,24,40,0.04) 45%, rgba(16,24,40,0.62) 100%)",
                          }}
                          aria-hidden="true"
                        />
                        {/* Secondary Floating Lab Detail Preview */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-mono uppercase tracking-wider text-[#FFBD0C]">
                              Estação {activeStation.index} · FTLab
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-white truncate">
                              {activeStation.shortTabLabel}
                            </p>
                          </div>
                          <img
                            src={activeStation.secondaryImage}
                            alt={activeStation.secondaryImageAlt}
                            referrerPolicy="no-referrer"
                            className="w-14 h-10 sm:w-16 sm:h-11 rounded-lg object-cover border border-white/60 shadow-md shrink-0"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 2. Three High-Impact Innovation Highlights */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activeStation.highlights.map((hl, idx) => (
                      <div
                        key={hl.title}
                        className="rounded-2xl p-4 sm:p-5 bg-[#FAF9F5] dark:bg-[#171F30] border border-[#EAE4D8] dark:border-[#253045] space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="h-1 w-6 rounded-full shrink-0"
                            style={{
                              backgroundColor:
                                CONFETTI_PALETTE[idx % CONFETTI_PALETTE.length],
                            }}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                        <h5 className="font-editorial text-base font-semibold text-[#162033] dark:text-white leading-snug">
                          {hl.title}
                        </h5>
                        <p className="text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          {hl.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* 3. Animated Graphic Data Visualization */}
                  <div className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#161E2E] border border-[#E6DFD0] dark:border-[#263147] space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                          Design Gráfico de Evidência
                        </p>
                        <h5 className="font-editorial text-lg sm:text-xl font-semibold text-[#162033] dark:text-white mt-0.5">
                          {activeStation.chartTitle}
                        </h5>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 max-w-sm sm:text-right">
                        {activeStation.chartSubtitle}
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-1">
                      {activeStation.dataBars.map((bar, idx) => (
                        <div key={bar.id} className="space-y-1.5">
                          <div className="flex items-center justify-between gap-3 text-xs sm:text-[13px]">
                            <span className="inline-flex items-center gap-2 font-semibold text-[#162033] dark:text-slate-100">
                              {activeStation.id === "gamificacao-etica" ? (
                                <span style={{ color: bar.colorHex }}>
                                  {renderVitrineMiniIcon(bar.id)}
                                </span>
                              ) : (
                                <span
                                  className="w-2.5 h-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: bar.colorHex }}
                                  aria-hidden="true"
                                />
                              )}
                              <span>{bar.label}</span>
                            </span>
                            <span
                              className="font-mono text-xs font-semibold tabular-nums shrink-0"
                              style={{
                                color: bar.isHighlighted
                                  ? "#0B6E75"
                                  : undefined,
                              }}
                            >
                              {bar.displayValue}
                            </span>
                          </div>

                          <div className="h-2.5 w-full rounded-full bg-[#EFEAE0] dark:bg-[#232D42] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.valuePct}%` }}
                              transition={{
                                duration: shouldReduceMotion ? 0 : 0.72,
                                delay: shouldReduceMotion ? 0 : 0.08 * idx,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: bar.colorHex }}
                            />
                          </div>

                          <p className="text-[11px] sm:text-xs text-[#64748B] dark:text-slate-400">
                            {bar.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* For Station 02: Integrated 4-Stage Method Cycle from Protocolo FTs */}
                    {activeStation.id === "gamificacao-etica" && (
                      <div className="pt-4 mt-4 border-t border-[#EFEAE0] dark:border-[#242E42] space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#162033] dark:text-white inline-flex items-center gap-1.5">
                            <Compass className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                            <span>Ciclo Metodológico Integrado aos FTs</span>
                          </p>
                          <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                            4 etapas auditáveis
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          {FT_METHOD_STAGES.map((stage) => (
                            <div
                              key={stage.id}
                              className="rounded-xl p-3 bg-[#FAF9F5] dark:bg-[#1B2436] border border-[#EAE4D8] dark:border-[#2A3548] space-y-1"
                            >
                              <div className="flex items-center justify-between">
                                <span
                                  className="font-mono text-[11px] font-bold tabular-nums"
                                  style={{ color: stage.petal.inkHex }}
                                >
                                  {stage.stepNumber}
                                </span>
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: stage.petal.hex }}
                                  aria-hidden="true"
                                />
                              </div>
                              <p className="font-editorial text-sm font-semibold text-[#162033] dark:text-white">
                                {stage.title}
                              </p>
                              <p className="text-[11px] text-[#4A5568] dark:text-slate-300 leading-snug">
                                {stage.verbTag}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className="text-[11px] text-[#64748B] dark:text-slate-400 pt-2 border-t border-[#F1ECE2] dark:border-[#222C40]">
                      {activeStation.chartFootnote}
                    </p>
                  </div>

                  {/* 4. Structured Comparison Table (Clean Hairlines, High Contrast) */}
                  <div className="rounded-2xl overflow-hidden border border-[#E6DFD0] dark:border-[#263147] bg-white dark:bg-[#161E2E]">
                    <div className="px-5 py-3.5 bg-[#FAF8F2] dark:bg-[#1A2334] border-b border-[#EAE4D8] dark:border-[#263147] flex items-center justify-between gap-2">
                      <h5 className="font-editorial text-base sm:text-lg font-semibold text-[#162033] dark:text-white">
                        {activeStation.comparisonTitle}
                      </h5>
                      <ShieldCheck
                        className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                        <thead>
                          <tr className="border-b border-[#EFEAE0] dark:border-[#242E42] text-[#64748B] dark:text-slate-400">
                            <th className="py-3 px-4 sm:px-5 font-semibold">
                              Dimensão
                            </th>
                            <th className="py-3 px-4 sm:px-5 font-semibold">
                              {activeStation.comparisonLeftHeader}
                            </th>
                            <th className="py-3 px-4 sm:px-5 font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                              {activeStation.comparisonRightHeader}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1ECE2] dark:divide-[#222C40]">
                          {activeStation.comparisonRows.map((row) => (
                            <tr key={row.dimension}>
                              <td className="py-3.5 px-4 sm:px-5 font-semibold text-[#162033] dark:text-white align-top whitespace-nowrap">
                                {row.dimension}
                              </td>
                              <td className="py-3.5 px-4 sm:px-5 text-[#64748B] dark:text-slate-400 align-top leading-relaxed">
                                {row.traditional}
                              </td>
                              <td className="py-3.5 px-4 sm:px-5 text-[#162033] dark:text-slate-100 font-medium align-top leading-relaxed">
                                <span className="inline-flex items-start gap-2">
                                  <CheckCircle2
                                    className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{row.ftLab}</span>
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sticky Action Footer with Real Ecosystem Launchers */}
            <div className="relative z-10 px-5 sm:px-7 py-4 bg-[#FAF8F2] dark:bg-[#171F30] border-t border-[#EAE4D8] dark:border-[#242E42] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5">
                {activeStation.actions.map((act) => {
                  const isPrimary = act.emphasis === "primary";
                  const btnClass = isPrimary
                    ? "min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl bg-[#162033] hover:bg-[#0B6E75] dark:bg-[#FFBD0C] dark:hover:bg-[#FEA917] text-white dark:text-[#162033] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-sm"
                    : "min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#1E2738] border border-[#DDD5C4] dark:border-[#2E3A50] hover:border-[#0B6E75] dark:hover:border-[#2DD4BF] text-[#162033] dark:text-slate-100 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0";

                  if (act.action === "open-ft-protocol") {
                    return (
                      <button
                        key={act.label}
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenFullFtProtocol();
                        }}
                        data-testid="ftlab-open-full-protocol"
                        className={btnClass}
                      >
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                        <span>{act.label}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    );
                  }

                  return (
                    <Link
                      key={act.label}
                      to={act.to ?? "/ciencia-da-felicidade"}
                      onClick={onClose}
                      className={btnClass}
                    >
                      <span>{act.label}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleAskAlegria}
                className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:bg-[#0B6E75]/10 dark:hover:bg-[#2DD4BF]/10 inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Explorar com a Sra. AlegrIA</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
