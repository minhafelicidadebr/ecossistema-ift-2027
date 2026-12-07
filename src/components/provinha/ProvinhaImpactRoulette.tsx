import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Building2,
  Check,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FlaskConical,
  Gift,
  Heart,
  PlayCircle,
  RotateCw,
  SlidersHorizontal,
  Sparkles,
  Tag,
  UserCheck,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  BENEFIT_TIERS,
  IMPACT_WHEEL_SLICES,
  SCIENTIFIC_DOING_GOOD_STUDIES,
  computeSpinTargetAngle,
  getPartnerById,
  getStudyById,
  resolveWheelSliceFromAngle,
  type BenefitTierId,
  type ImpactWheelSlice,
  type NeurochemicalId,
} from "@/lib/provinha-da-alegria/provinhaAlegria2Engine";
import {
  PERMA_PILLAR_LIST,
  PERMA_PILLAR_META,
  getDiscountForPillar,
  getFamilyTedsForPillar,
  getOpportunitiesSummaryStats,
  pickAdaptiveSliceIndex,
  type PermaPillarCode,
} from "@/lib/provinha-da-alegria/adaptiveRewardEngine";
import { downloadRouletteGiftPdf } from "@/lib/provinha-da-alegria/provinhaGiftPdf";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import { PermaFibOpportunitiesModal } from "./PermaFibOpportunitiesModal";

interface ProvinhaImpactRouletteProps {
  studentName: string;
  partnerId: string;
  compact?: boolean;
}

const NEURO_LABELS: Record<
  NeurochemicalId,
  { readonly title: string; readonly subtitle: string; readonly color: string }
> = {
  dopamina: {
    title: "Dopamina",
    subtitle: "Energia da conquista",
    color: "#00B4BE",
  },
  ocitocina: {
    title: "Ocitocina",
    subtitle: "Vínculo & gratidão",
    color: "#D71765",
  },
  serotonina: {
    title: "Serotonina",
    subtitle: "Propósito & bem-estar",
    color: "#F59E0B",
  },
};

/**
 * Estúdio de Áudio Sintetizado Web Audio (+90% realismo):
 * - "spin": 22 cliques acústicos de pino de madeira + cristal desacelerando com curva cúbica real (3.8s)
 * - "win": fanfarra musical alegre em 2 vozes harmônicas (C5 -> E5 -> G5 -> B5 -> C6) com brilho suave
 */
function playStudioRouletteSound(kind: "spin" | "win", muted: boolean): void {
  if (muted || typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (kind === "spin") {
      // 26 pinos com início mais veloz e desaceleração fluida acompanhando cubic-bezier(0.08, 0.92, 0.18, 1)
      const totalTicks = 26;
      for (let i = 0; i < totalTicks; i += 1) {
        const p = i / (totalTicks - 1);
        const offset = Math.pow(p, 2.55) * 3.05;
        const baseFreq = 720 - p * 250 + (i % 2) * 55;

        // Corpo percussivo de madeira/marimba
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(baseFreq, now + offset);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.62, now + offset + 0.032);

        const vol = 0.042 + p * 0.02;
        gain.gain.setValueAtTime(vol, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + offset + 0.042);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.046);

        // Harmônico cristalino sutil no clique
        const ping = ctx.createOscillator();
        const pingGain = ctx.createGain();
        ping.type = "sine";
        ping.frequency.setValueAtTime(baseFreq * 2.5, now + offset);
        pingGain.gain.setValueAtTime(0.012, now + offset);
        pingGain.gain.exponentialRampToValueAtTime(0.0005, now + offset + 0.025);
        ping.connect(pingGain);
        pingGain.connect(ctx.destination);
        ping.start(now + offset);
        ping.stop(now + offset + 0.03);
      }
    } else {
      // Fanfarra radiante em acorde maior com brilho (C5 -> E5 -> G5 -> B5 -> C6)
      const melody = [523.25, 659.25, 783.99, 987.77, 1046.5];
      melody.forEach((freq, i) => {
        const start = now + i * 0.075;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        overtone.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        overtone.frequency.setValueAtTime(freq * 2, start);

        const isFinal = i === melody.length - 1;
        const dur = isFinal ? 0.72 : 0.36;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(isFinal ? 0.075 : 0.055, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + dur);

        const overtoneGain = ctx.createGain();
        overtoneGain.gain.setValueAtTime(0.018, start);
        overtoneGain.gain.exponentialRampToValueAtTime(0.0005, start + dur * 0.8);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        overtone.start(start);
        osc.stop(start + dur + 0.04);
        overtone.stop(start + dur + 0.04);
      });
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 4200);
  } catch {
    // Ignore autoplay blocks gracefully
  }
}

function polarToCartesian(cx: number, cy: number, r: number, angleDegClockwiseFromTop: number) {
  const rad = ((angleDegClockwiseFromTop - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
): string {
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
}

const SLICE_GRADIENT_LIGHT: Record<string, string> = {
  individual: "#2BD9E2",
  familia: "#F04A8C",
  escola: "#6ED046",
  professor: "#FFCA38",
  sociedade: "#9D6BFF",
};

const LED_COUNT = 20;

export function ProvinhaImpactRoulette({
  studentName,
  partnerId,
  compact = false,
}: ProvinhaImpactRouletteProps) {
  const shouldReduceMotion = useReducedMotion();
  const [tierId, setTierId] = useState<BenefitTierId>("semente");
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedSlice, setSelectedSlice] = useState<ImpactWheelSlice | null>(null);
  const [showScienceDrawer, setShowScienceDrawer] = useState(false);
  const [showTedGallery, setShowTedGallery] = useState(false);
  const [opportunitiesModalOpen, setOpportunitiesModalOpen] = useState(false);
  const [opportunitiesInitialTab, setOpportunitiesInitialTab] = useState<"perma" | "fib" | "teds">("perma");
  const [pdfDownloaded, setPdfDownloaded] = useState(false);
  const [couponCopied, setCouponCopied] = useState(false);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const [soundMuted, setSoundMuted] = useState(false);

  // Motor Adaptativo PERMA+V (pronto para ler perfil salvo no banco de dados futuramente)
  const [adaptiveMode, setAdaptiveMode] = useState(true);
  const [vulnerablePillar, setVulnerablePillar] = useState<PermaPillarCode>("R");
  const [customOfferorName, setCustomOfferorName] = useState("");
  const [scienceHighlightPulse, setScienceHighlightPulse] = useState(false);
  const spinCounterRef = useRef(0);
  const scienceCardRef = useRef<HTMLDivElement | null>(null);

  const partner = getPartnerById(partnerId);
  const sliceCount = IMPACT_WHEEL_SLICES.length;
  const sliceDeg = 360 / sliceCount;
  const stats = useMemo(() => getOpportunitiesSummaryStats(), []);

  const activePillarMeta = PERMA_PILLAR_META[vulnerablePillar];
  const matchedDiscount = useMemo(() => getDiscountForPillar(vulnerablePillar), [vulnerablePillar]);
  const matchedFamilyTeds = useMemo(
    () => getFamilyTedsForPillar(vulnerablePillar, 2),
    [vulnerablePillar],
  );

  const activeStudy = useMemo(
    () => (selectedSlice ? getStudyById(selectedSlice.studyId) : SCIENTIFIC_DOING_GOOD_STUDIES[0]),
    [selectedSlice],
  );

  const handleSpin = (forcedSliceIdx?: number) => {
    if (isSpinning) return;

    setIsSpinning(true);
    setPdfDownloaded(false);
    setCouponCopied(false);

    spinCounterRef.current += 1;
    let targetIdx: number;
    if (typeof forcedSliceIdx === "number") {
      targetIdx = forcedSliceIdx;
    } else if (adaptiveMode) {
      // No modo adaptativo PERMA+V, prioriza a dimensão mais vulnerável do perfil (ex.: R -> Família/Professor)
      targetIdx =
        spinCounterRef.current === 1
          ? activePillarMeta.primarySliceIndex
          : pickAdaptiveSliceIndex(vulnerablePillar, Math.random, sliceCount);
    } else {
      targetIdx = Math.floor(Math.random() * sliceCount);
    }

    const offset = 0.28 + Math.random() * 0.44;
    // 8 voltas completas em 3.25s: início empolgante e mais rápido com desaceleração elegante sem cansar
    const targetAngle = computeSpinTargetAngle(rotationDeg, targetIdx, 8, sliceCount, offset);
    setRotationDeg(targetAngle);
    playStudioRouletteSound("spin", soundMuted);

    const spinMs = shouldReduceMotion ? 350 : 3250;
    window.setTimeout(() => {
      const landedIdx = resolveWheelSliceFromAngle(targetAngle, sliceCount);
      const winner = IMPACT_WHEEL_SLICES[landedIdx] ?? IMPACT_WHEEL_SLICES[0];
      setSelectedSlice(winner);
      setIsSpinning(false);
      setConfettiBurstKey((k) => k + 1);
      playStudioRouletteSound("win", soundMuted);

      triggerAcademyCelebration({
        title: `Roleta da Alegria · ${winner.shortLabel}!`,
        subtitle: winner.tiers[tierId].prizeTitle,
        xpLabel: `PERMA (${winner.permaCode})`,
      });
    }, spinMs);
  };

  const handleDownloadGift = () => {
    if (!selectedSlice) return;
    downloadRouletteGiftPdf({
      slice: selectedSlice,
      tierId,
      studentName,
      partnerId,
      offerorName: customOfferorName.trim() || undefined,
    });
    setPdfDownloaded(true);
    window.setTimeout(() => setPdfDownloaded(false), 2800);
  };

  const handleCopyCoupon = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(matchedDiscount.couponCode).catch(() => undefined);
    }
    setCouponCopied(true);
    window.setTimeout(() => setCouponCopied(false), 2400);
  };

  const openOpportunities = (tab: "perma" | "fib" | "teds") => {
    setOpportunitiesInitialTab(tab);
    setOpportunitiesModalOpen(true);
  };

  const handleScienceAnchorClick = () => {
    const nextOpen = !showScienceDrawer;
    setShowScienceDrawer(nextOpen);
    if (nextOpen) {
      setScienceHighlightPulse(true);
      window.setTimeout(() => {
        scienceCardRef.current?.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }, 80);
      window.setTimeout(() => setScienceHighlightPulse(false), 1600);
    }
  };

  return (
    <div className="space-y-5">
      {/* Barra Superior: Escala de Níveis + Som Estúdio + Atribuição Marketing 3.0 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EAE2D1] dark:border-slate-800">
        <div className="space-y-1">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
            Escala Progressiva de Benefícios · PERMA+V &amp; FIB
          </p>
          <div
            role="tablist"
            aria-label="Nível de benefícios da Roleta"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F3EEE4] dark:bg-slate-900 border border-[#E5DCC9] dark:border-slate-800"
          >
            {BENEFIT_TIERS.map((tier) => {
              const active = tierId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTierId(tier.id)}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                      : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full mr-1.5"
                    style={{ backgroundColor: tier.accentHex }}
                    aria-hidden="true"
                  />
                  {tier.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <button
            type="button"
            onClick={() => setSoundMuted((m) => !m)}
            aria-pressed={soundMuted}
            aria-label={soundMuted ? "Ativar som da roleta" : "Silenciar som da roleta"}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl border border-[#DFD4BE] dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#FAF6EC] text-[11px] font-bold text-[#334155] dark:text-slate-200 transition-colors cursor-pointer"
          >
            {soundMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>Som mudo</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                <span>Som Estúdio</span>
              </>
            )}
          </button>

          <div className="text-right">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#8C5A12] dark:text-amber-300">
              <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Oferecimento: {partner.name}</span>
            </p>
            <p className="text-[11px] text-[#5B6475] dark:text-slate-400 hidden sm:block">
              {partner.benefitContribution}
            </p>
          </div>
        </div>
      </div>

      {/* Motor Adaptativo PERMA+V (Pronto para integração ao perfil do usuário) + Resumo Didático Limpo */}
      <div className="rounded-2xl border border-[#E6D5A9] dark:border-slate-800 bg-[#FAF6EC] dark:bg-[#111B2B] p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex items-start gap-2.5">
            <SlidersHorizontal
              className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="space-y-0.5">
              <p className="text-xs font-extrabold text-[#162033] dark:text-white">
                Roleta Inteligente por Perfil PERMA+V{" "}
                <span className="font-normal text-[#5B6475] dark:text-slate-400">
                  · pronta para conectar ao seu diagnóstico futuro
                </span>
              </p>
              <p className="text-[11px] text-[#475569] dark:text-slate-300 leading-snug">
                {adaptiveMode ? (
                  <>
                    Foco atual em{" "}
                    <strong style={{ color: activePillarMeta.colorHex }}>
                      {activePillarMeta.code} — {activePillarMeta.title}
                    </strong>
                    : {activePillarMeta.adaptiveStrategyPtBr}
                  </>
                ) : (
                  "Modo sorteio livre ativo: todas as 5 dimensões de impacto têm o mesmo peso no giro."
                )}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-[#E5DCC9] dark:border-slate-800 shrink-0 self-start">
            <button
              type="button"
              onClick={() => setAdaptiveMode(true)}
              className={`min-h-[30px] px-2.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                adaptiveMode
                  ? "bg-[#0B6E75] text-white"
                  : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033]"
              }`}
            >
              Adaptativo
            </button>
            <button
              type="button"
              onClick={() => setAdaptiveMode(false)}
              className={`min-h-[30px] px-2.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                !adaptiveMode
                  ? "bg-[#162033] text-white"
                  : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033]"
              }`}
            >
              Livre
            </button>
          </div>
        </div>

        {/* Seletor rápido de dimensão mais sensível do perfil */}
        {adaptiveMode && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EAE0C8] dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8C5A12] dark:text-amber-300 mr-1">
                Simular indicador mais sensível:
              </span>
              {PERMA_PILLAR_LIST.map((pillar) => {
                const selected = vulnerablePillar === pillar.code;
                return (
                  <button
                    key={pillar.code}
                    type="button"
                    onClick={() => setVulnerablePillar(pillar.code)}
                    className={`min-h-[28px] px-2.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      selected
                        ? "text-white border-transparent shadow-xs"
                        : "bg-white dark:bg-slate-900 text-[#334155] dark:text-slate-300 border-[#DFD4BE] dark:border-slate-700 hover:border-[#B8903A]"
                    }`}
                    style={selected ? { backgroundColor: pillar.colorHex } : undefined}
                  >
                    {pillar.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openOpportunities("perma")}
              data-testid="open-opportunities-matrix-btn"
              className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Ver {stats.totalAwardModalities} oportunidades (PERMA+V &amp; 9 FIB)
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Palco Principal: Roleta 3D Estúdio (Esquerda) + Painel de Premiação, Desconto & TEDs (Direita) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coluna da Roleta 3D */}
        <div className="lg:col-span-5 lg:sticky lg:top-2 flex flex-col items-center space-y-4">
          <div className="relative flex items-center justify-center py-2">
            {/* Aura Solar atrás da Roleta */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full blur-2xl opacity-35"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,189,12,0.55) 0%, rgba(215,23,101,0.22) 55%, transparent 74%)",
              }}
            />

            {/* Confete Prismático + Ouro 36 partículas */}
            {confettiBurstKey > 0 && !shouldReduceMotion && (
              <div
                key={confettiBurstKey}
                className="pointer-events-none absolute inset-0 overflow-visible z-30"
                aria-hidden="true"
              >
                {Array.from({ length: 36 }).map((_, i) => {
                  const colors = [
                    "#00C2CB",
                    "#4EAD2B",
                    "#FFBD0C",
                    "#D4A438",
                    "#FEA917",
                    "#D71765",
                    "#7C3AED",
                  ];
                  const angle = (i / 36) * Math.PI * 2;
                  const dist = 115 + (i % 5) * 26;
                  return (
                    <motion.span
                      key={i}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 0.35, rotate: 0 }}
                      animate={{
                        x: Math.cos(angle) * dist,
                        y: Math.sin(angle) * dist - 26,
                        opacity: 0,
                        scale: 1.15,
                        rotate: (i % 2 === 0 ? 1 : -1) * (210 + i * 22),
                      }}
                      transition={{ duration: 1.25, ease: "easeOut" }}
                      className={`absolute left-1/2 top-1/2 ${
                        i % 3 === 0 ? "w-2 h-2 rounded-full" : "w-3 h-1.5 rounded-xs"
                      }`}
                      style={{ backgroundColor: colors[i % colors.length] }}
                    />
                  );
                })}
              </div>
            )}

            {/* Ponteiro Físico 3D com Deflexão de Mola no Topo (12 horas) */}
            <motion.div
              className="absolute -top-2 left-1/2 -translate-x-1/2 z-30 origin-[50%_18%] drop-shadow-[0_6px_10px_rgba(15,23,42,0.45)]"
              animate={
                isSpinning && !shouldReduceMotion
                  ? { rotate: [0, -22, 6, -18, 4, -14, 2, -8, 0] }
                  : { rotate: 0 }
              }
              transition={
                isSpinning
                  ? { duration: 0.48, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
              aria-hidden="true"
            >
              <svg width="40" height="44" viewBox="0 0 40 44">
                <defs>
                  <linearGradient id="flapperGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF0B8" />
                    <stop offset="45%" stopColor="#E6B23C" />
                    <stop offset="100%" stopColor="#946611" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 42 L5 13 C3 8 6.5 2 13 2 L27 2 C33.5 2 37 8 35 13 Z"
                  fill="#162033"
                  stroke="url(#flapperGold)"
                  strokeWidth="3"
                />
                <circle cx="20" cy="13" r="5" fill="url(#flapperGold)" />
                <circle cx="20" cy="13" r="2" fill="#FFFDF8" />
              </svg>
            </motion.div>

            {/* Moldura 3D Metálica Dourada com 20 Lâmpadas LED Perimetrais */}
            <div
              className="relative rounded-full p-[11px] shadow-[0_28px_60px_-14px_rgba(15,23,42,0.42),inset_0_2px_4px_rgba(255,255,255,0.65)]"
              style={{
                background:
                  "linear-gradient(145deg, #FBF0C9 0%, #DFB145 28%, #8F6314 68%, #F2D78B 100%)",
              }}
            >
              {/* Anel Escuro com 20 LEDs */}
              <div className="relative rounded-full bg-[#131C2E] p-[11px] shadow-[inset_0_4px_12px_rgba(0,0,0,0.65)]">
                {/* 20 LEDs ao redor da moldura */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-full"
                  aria-hidden="true"
                >
                  {Array.from({ length: LED_COUNT }).map((_, i) => {
                    const deg = (i / LED_COUNT) * 360;
                    const rad = ((deg - 90) * Math.PI) / 180;
                    const leftPct = 50 + Math.cos(rad) * 48.2;
                    const topPct = 50 + Math.sin(rad) * 48.2;
                    const isEven = i % 2 === 0;
                    return (
                      <motion.span
                        key={i}
                        className="absolute w-[6px] h-[6px] -ml-[3px] -mt-[3px] rounded-full"
                        style={{
                          left: `${leftPct}%`,
                          top: `${topPct}%`,
                          backgroundColor: isEven ? "#FFF4C2" : "#FFBD0C",
                          boxShadow: isSpinning
                            ? "0 0 8px 2px rgba(255, 205, 60, 0.9)"
                            : "0 0 4px 1px rgba(255, 205, 60, 0.55)",
                        }}
                        animate={
                          isSpinning && !shouldReduceMotion
                            ? { opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] }
                            : { opacity: isEven ? 0.95 : 0.65, scale: 1 }
                        }
                        transition={
                          isSpinning
                            ? {
                                duration: 0.4,
                                repeat: Infinity,
                                delay: (i % 4) * 0.1,
                              }
                            : undefined
                        }
                      />
                    );
                  })}
                </div>

                {/* Aro Interno Dourado + Disco Giratório SVG 3D */}
                <div className="rounded-full bg-[#FFFDF8] p-[3px] shadow-inner">
                  <div
                    data-testid="impact-roulette-wheel"
                    className={`relative rounded-full overflow-hidden ${
                      compact
                        ? "w-[244px] h-[244px] sm:w-[272px] sm:h-[272px]"
                        : "w-[264px] h-[264px] sm:w-[300px] sm:h-[300px]"
                    }`}
                    style={{
                      transform: `rotate(${rotationDeg}deg)`,
                      transition: isSpinning
                        ? shouldReduceMotion
                          ? "transform 0.35s ease-out"
                          : "transform 3.25s cubic-bezier(0.08, 0.92, 0.18, 1)"
                        : "none",
                    }}
                  >
                    <svg viewBox="0 0 320 320" className="w-full h-full">
                      <defs>
                        {IMPACT_WHEEL_SLICES.map((slice) => (
                          <radialGradient
                            key={`grad-${slice.id}`}
                            id={`slice-grad-${slice.id}`}
                            cx="50%"
                            cy="50%"
                            r="65%"
                          >
                            <stop
                              offset="0%"
                              stopColor={SLICE_GRADIENT_LIGHT[slice.id] ?? slice.colorHex}
                            />
                            <stop offset="82%" stopColor={slice.colorHex} />
                            <stop offset="100%" stopColor="#162033" stopOpacity="0.88" />
                          </radialGradient>
                        ))}
                        <radialGradient id="wheelGloss" cx="35%" cy="28%" r="70%">
                          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                          <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.04" />
                          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.18" />
                        </radialGradient>
                      </defs>

                      {IMPACT_WHEEL_SLICES.map((slice, idx) => {
                        const start = idx * sliceDeg;
                        const end = (idx + 1) * sliceDeg;
                        const mid = start + sliceDeg / 2;
                        const labelPos = polarToCartesian(160, 160, 105, mid);
                        const codePos = polarToCartesian(160, 160, 66, mid);

                        return (
                          <g key={slice.id}>
                            <path
                              d={createSlicePath(160, 160, 158, start, end)}
                              fill={`url(#slice-grad-${slice.id})`}
                              stroke="#FFFDF8"
                              strokeWidth="2.8"
                            />
                            {/* Medalha sutil da letra PERMA */}
                            <circle
                              cx={codePos.x}
                              cy={codePos.y}
                              r="13"
                              fill="rgba(22,32,51,0.28)"
                              stroke="rgba(255,255,255,0.45)"
                              strokeWidth="1"
                            />
                            <text
                              x={codePos.x}
                              y={codePos.y}
                              fill="#FFFFFF"
                              fontSize="11.5"
                              fontWeight="800"
                              textAnchor="middle"
                              dominantBaseline="central"
                              transform={`rotate(${mid}, ${codePos.x}, ${codePos.y})`}
                            >
                              {slice.permaCode}
                            </text>
                            {/* Rótulo da Categoria */}
                            <text
                              x={labelPos.x}
                              y={labelPos.y}
                              fill="#FFFFFF"
                              fontSize="15"
                              fontWeight="800"
                              textAnchor="middle"
                              dominantBaseline="central"
                              transform={`rotate(${mid}, ${labelPos.x}, ${labelPos.y})`}
                              style={{ textShadow: "0 1px 3px rgba(0,0,0,0.4)" }}
                            >
                              {slice.shortLabel}
                            </text>
                          </g>
                        );
                      })}

                      {/* Camada especular 3D de estúdio */}
                      <circle cx="160" cy="160" r="158" fill="url(#wheelGloss)" />

                      {/* 10 Pinos metálicos dourados na borda */}
                      {Array.from({ length: 10 }).map((_, idx) => {
                        const pin = polarToCartesian(160, 160, 148, idx * (360 / 10));
                        return (
                          <g key={`pin-${idx}`}>
                            <circle cx={pin.x} cy={pin.y} r="4.6" fill="#162033" opacity="0.35" />
                            <circle
                              cx={pin.x}
                              cy={pin.y}
                              r="3.8"
                              fill="#FFF4C2"
                              stroke="#9C711E"
                              strokeWidth="1.4"
                            />
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Hub Central 3D Chanfrado em Ouro & Azul Noturno */}
                  <button
                    type="button"
                    onClick={() => handleSpin()}
                    disabled={isSpinning}
                    aria-label="Girar a Roleta do Bem-Estar e Impacto Positivo"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[82px] h-[82px] rounded-full p-[3px] shadow-[0_12px_26px_rgba(15,23,42,0.55)] transition-transform active:scale-95 cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(145deg, #FFF2C2 0%, #DFB145 50%, #8E6212 100%)",
                    }}
                  >
                    <span className="w-full h-full rounded-full bg-gradient-to-b from-[#233352] to-[#0F172A] hover:from-[#0E7490] hover:to-[#0B5D63] text-white flex flex-col items-center justify-center border border-white/20 transition-colors">
                      <RotateCw
                        className={`w-5 h-5 text-[#FFD147] ${isSpinning ? "animate-spin" : ""}`}
                        aria-hidden="true"
                      />
                      <span className="text-[10px] font-extrabold uppercase tracking-wider mt-0.5">
                        {isSpinning ? "Girando" : "Girar"}
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSpin()}
            disabled={isSpinning}
            className="w-full max-w-[290px] min-h-[48px] px-5 rounded-xl bg-gradient-to-r from-[#D96B16] via-[#F59E0B] to-[#D71765] hover:opacity-95 disabled:opacity-70 text-white text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>
              {isSpinning
                ? "Sorteando seu impacto..."
                : adaptiveMode
                  ? `Girar Roleta (${activePillarMeta.code} · ${activePillarMeta.title.split(" ")[0]})`
                  : "Girar Roleta da Alegria"}
            </span>
          </button>

          {/* Atalhos discretos para explorar cada uma das 5 fatias diretamente */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {IMPACT_WHEEL_SLICES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                disabled={isSpinning}
                onClick={() => handleSpin(idx)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#F5F0E6] dark:bg-slate-800 hover:bg-[#EAE2D1] dark:hover:bg-slate-700 text-[#334155] dark:text-slate-200 transition-colors cursor-pointer"
              >
                {s.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Coluna de Resultado, Desconto em Curso, Galeria TED Família & Ciência */}
        <div className="lg:col-span-7 space-y-4">
          <AnimatePresence mode="wait">
            {selectedSlice ? (
              <motion.div
                key={`${selectedSlice.id}-${tierId}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                data-testid="roulette-prize-reveal"
                className="rounded-2xl border-2 bg-white dark:bg-[#131C2E] p-5 sm:p-6 shadow-md space-y-4"
                style={{ borderColor: selectedSlice.colorHex }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <p
                      className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em]"
                      style={{ color: selectedSlice.colorHex }}
                    >
                      Parabéns! Você sorteou: {selectedSlice.label}
                    </p>
                    <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[#162033] dark:text-white leading-snug">
                      {selectedSlice.tiers[tierId].prizeTitle}
                    </h4>
                  </div>
                  <span
                    className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white font-display font-extrabold text-sm shadow-xs"
                    style={{ backgroundColor: selectedSlice.colorHex }}
                    title={selectedSlice.permaDimension}
                  >
                    {selectedSlice.permaCode}
                  </span>
                </div>

                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {selectedSlice.tiers[tierId].prizeDescription}
                </p>

                {/* Prévia do Poema da Aula 1 + Campo do Oferecedor para o PDF +120% */}
                {selectedSlice.aula1Poem && (
                  <div className="rounded-xl bg-[#FAF6EC] dark:bg-amber-950/20 border border-[#E6D5A9] dark:border-amber-800/40 p-4 space-y-2.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A6B20] dark:text-amber-300">
                      Prévia do Poema Ilustrado em PDF · {selectedSlice.aula1Poem.title}
                    </p>
                    <p className="font-editorial italic text-sm text-[#2C2418] dark:text-amber-100 leading-relaxed">
                      “{selectedSlice.aula1Poem.stanzas[0].join(" / ")}”
                    </p>
                  </div>
                )}

                {/* Espaço para o Nome do Oferecedor (impresso com chancela no PDF) */}
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/70 border border-[#E2E8F0] dark:border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <label
                    htmlFor="roulette-offeror-input"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#334155] dark:text-slate-200 shrink-0"
                  >
                    <UserCheck className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                    <span>Oferecedor no PDF:</span>
                  </label>
                  <input
                    id="roulette-offeror-input"
                    type="text"
                    value={customOfferorName}
                    onChange={(e) => setCustomOfferorName(e.target.value.slice(0, 60))}
                    placeholder={
                      studentName.trim()
                        ? `${studentName.trim()} (ou Escola / Família parceira)`
                        : "Seu nome, Família ou Escola Parceira"
                    }
                    className="flex-1 min-h-[36px] px-3 rounded-lg border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                  />
                </div>

                {/* Bônus Adaptativo: Desconto em Curso de Bem-Estar */}
                <div className="rounded-xl border border-[#0B6E75]/25 bg-[#F2FCFC] dark:bg-teal-950/20 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                      <Tag className="w-3 h-3" aria-hidden="true" />
                      <span>{matchedDiscount.discountBadge} · Desconto em Curso de Bem-Estar</span>
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#162033] dark:text-white leading-snug">
                      {matchedDiscount.courseTitle}
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-slate-300">
                      {matchedDiscount.benefitSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCoupon}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 rounded-lg bg-white dark:bg-slate-900 border border-[#0B6E75]/35 hover:bg-[#E6F8F8] text-[#0B6E75] dark:text-[#2DD4BF] font-mono text-[11px] font-extrabold cursor-pointer"
                  >
                    {couponCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{matchedDiscount.couponCode}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Termômetro Neuroquímico */}
                <div className="space-y-2 pt-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5B6475] dark:text-slate-400">
                    Circuitos de Neuroaprendizagem Ativados
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(["dopamina", "ocitocina", "serotonina"] as const).map((chem) => {
                      const active = selectedSlice.neurochemicals.includes(chem);
                      const meta = NEURO_LABELS[chem];
                      return (
                        <div
                          key={chem}
                          className={`rounded-xl px-3 py-2 border transition-all ${
                            active
                              ? "bg-[#FFFDF8] dark:bg-slate-900 border-current shadow-xs"
                              : "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-50"
                          }`}
                          style={active ? { borderColor: meta.color } : undefined}
                        >
                          <p
                            className="text-xs font-extrabold"
                            style={{ color: active ? meta.color : undefined }}
                          >
                            {meta.title}
                          </p>
                          <p className="text-[10px] text-[#5B6475] dark:text-slate-400 leading-tight">
                            {meta.subtitle}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Ações do Prêmio: PDF +120%, Galeria TED Família e Estudos */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EFE8DA] dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handleDownloadGift}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-white text-xs sm:text-sm font-bold shadow-sm transition-opacity hover:opacity-95 cursor-pointer"
                    style={{ backgroundColor: selectedSlice.colorHex }}
                  >
                    {pdfDownloaded ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>PDF Premium gerado!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>{selectedSlice.giftPdfButtonLabel}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowTedGallery((v) => !v)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#D71765]/35 bg-[#FDF0F5] dark:bg-pink-950/30 hover:bg-[#FCE2EC] text-[#9F1249] dark:text-pink-300 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{showTedGallery ? "Ocultar TEDs" : "TEDs p/ compartilhar em família"}</span>
                  </button>

                  <button
                    type="button"
                    data-testid="science-anchor-btn"
                    onClick={handleScienceAnchorClick}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#0B6E75]/35 bg-[#EFFCFC] dark:bg-teal-950/30 hover:bg-[#DFF8F8] text-[#0B6E75] dark:text-[#2DD4BF] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <FlaskConical className="w-4 h-4" aria-hidden="true" />
                    <span>{showScienceDrawer ? "Ocultar estudos" : "Ver ciência de fazer o bem ↓"}</span>
                  </button>

                  {(selectedSlice.id === "escola" || selectedSlice.id === "individual" || selectedSlice.id === "familia") && (
                    <Link
                      to="/mural-gentilezas"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#48BB78]/40 bg-[#EEF9E9] dark:bg-emerald-950/30 hover:bg-[#DCF4D3] text-[#2B6A15] dark:text-emerald-300 text-xs font-bold transition-colors"
                    >
                      <Users className="w-4 h-4" aria-hidden="true" />
                      <span>Enviar Gentileza / TED para colega</span>
                    </Link>
                  )}
                </div>

                {/* Galeria Expansível de Vídeos TED para a Família */}
                {showTedGallery && (
                  <div
                    data-testid="family-ted-inline-gallery"
                    className="pt-3 border-t border-[#EFE8DA] dark:border-slate-800 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#9F1249] dark:text-pink-300">
                        Sugestões TED para assistir com a Família · Foco {activePillarMeta.shortLabel}
                      </p>
                      <button
                        type="button"
                        onClick={() => openOpportunities("teds")}
                        className="text-[11px] font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                      >
                        Ver todos os {stats.familyTedCount} TEDs →
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {matchedFamilyTeds.map((ted) => (
                        <div
                          key={ted.id}
                          className="rounded-xl bg-[#FAF8F2] dark:bg-slate-900 border border-[#E6D5A9] dark:border-slate-800 p-3 space-y-1.5"
                        >
                          <p className="text-xs font-bold text-[#162033] dark:text-white leading-snug">
                            {ted.titlePt}
                          </p>
                          <p className="text-[11px] font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                            {ted.speaker} · {ted.durationLabel}
                          </p>
                          <p className="text-[11px] text-[#475569] dark:text-slate-300 leading-snug">
                            {ted.whatItBringsToFamily}
                          </p>
                          <a
                            href={ted.directUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D71765] dark:text-pink-300 hover:underline pt-0.5"
                          >
                            <span>Assistir e compartilhar</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="empty-wheel"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-2xl border border-dashed border-[#D8CEB8] dark:border-slate-700 bg-[#FFFDF8] dark:bg-[#111B2B] p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#D97706]">
                    {stats.totalAwardModalities} Modalidades · 6 Dimensões PERMA+V &amp; 9 Dimensões da FIB
                  </p>
                  <h4 className="font-editorial text-xl font-bold text-[#162033] dark:text-white">
                    Gire a Roleta 3D para descobrir seu presente personalizado!
                  </h4>
                  <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    Além de{" "}
                    <strong className="text-[#162033] dark:text-white">
                      poemas ilustrados em PDF com espaço para o oferecedor
                    </strong>
                    , você desbloqueia descontos em cursos de bem-estar, curadoria TED para assistir
                    em família e ações reais coletivas na escola.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#EAE2D1] dark:border-slate-800 p-2.5 flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[#00B4BE] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-[#162033] dark:text-white">Individual</span>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#EAE2D1] dark:border-slate-800 p-2.5 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#D71765] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-[#162033] dark:text-white">Família (Poema)</span>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#EAE2D1] dark:border-slate-800 p-2.5 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#4EAD2B] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-[#162033] dark:text-white">Escola &amp; Turma</span>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#EAE2D1] dark:border-slate-800 p-2.5 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-[#162033] dark:text-white">Professor (PDF)</span>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#EAE2D1] dark:border-slate-800 p-2.5 flex items-center gap-2 col-span-2 sm:col-span-2">
                    <Sparkles className="w-4 h-4 text-[#7C3AED] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-[#162033] dark:text-white">
                      Sociedade &amp; Parceiros da Educação
                    </span>
                  </div>
                </div>

                {/* Atalhos limpos para Galeria TED e Janela de Oportunidades */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => openOpportunities("perma")}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-[#D8CEB8] dark:border-slate-700 hover:border-[#0B6E75] text-xs font-bold text-[#162033] dark:text-white transition-colors cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
                    <span>Tabela de Ações PERMA+V &amp; 9 FIB</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openOpportunities("teds")}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-[#D8CEB8] dark:border-slate-700 hover:border-[#D71765] text-xs font-bold text-[#162033] dark:text-white transition-colors cursor-pointer"
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-[#D71765]" aria-hidden="true" />
                    <span>Galeria TED para Família</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Card Científico Sempre Acessível com Âncora Suave: A Neurociência de Fazer o Bem */}
          <div
            id="ciencia-de-fazer-o-bem"
            ref={scienceCardRef}
            data-testid="science-of-doing-good-card"
            className={`scroll-mt-4 rounded-2xl border bg-gradient-to-br from-[#F3FDFD] via-[#FFFDF8] to-[#FFF9EE] dark:from-[#0F2429] dark:via-[#141D2F] dark:to-[#1F1A12] p-4 sm:p-5 space-y-3 transition-all duration-500 ${
              scienceHighlightPulse
                ? "border-[#00B4D8] ring-4 ring-[#00B4D8]/30 shadow-lg"
                : "border-[#0B6E75]/25"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FlaskConical
                  className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                  Ciência de Fazer o Bem · {activeStudy.headlineMetric}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[#5B6475] dark:text-slate-400">
                {activeStudy.authorsAndYear} · {activeStudy.journal}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#1E293B] dark:text-slate-200 leading-relaxed">
              {activeStudy.summaryPtBr}
            </p>
            <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
              <strong className="text-[#0B6E75] dark:text-[#2DD4BF]">Na neuroaprendizagem:</strong>{" "}
              {activeStudy.mechanismPtBr}
            </p>

            {showScienceDrawer && (
              <div className="pt-3 border-t border-[#D8EAEA] dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SCIENTIFIC_DOING_GOOD_STUDIES.filter((s) => s.id !== activeStudy.id).map((st) => (
                  <div
                    key={st.id}
                    className="rounded-xl bg-white/90 dark:bg-slate-900/70 border border-[#E3ECEC] dark:border-slate-800 p-3 space-y-1"
                  >
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                      {st.headlineMetric} · {st.authorsAndYear}
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-slate-300 leading-snug">
                      {st.summaryPtBr}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal Didático: Janela de Oportunidades PERMA+V (6), FIB (9) & Galeria TED */}
      <PermaFibOpportunitiesModal
        open={opportunitiesModalOpen}
        onClose={() => setOpportunitiesModalOpen(false)}
        initialTab={opportunitiesInitialTab}
        highlightedPillar={adaptiveMode ? vulnerablePillar : undefined}
      />
    </div>
  );
}
