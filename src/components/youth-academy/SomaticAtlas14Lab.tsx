import { useId, useMemo, useState } from "react";
import {
  BookOpen,
  ExternalLink,
  Eye,
  Flame,
  Image as ImageIcon,
  MessageCircle,
  PlayCircle,
  RotateCcw,
  Shuffle,
  Sparkles,
  Thermometer,
  X,
} from "lucide-react";
import type {
  BodyPartId,
  Sensation,
} from "@/lib/youth-academy/interactiveArticlesData";

const BODY_PART_IDS: BodyPartId[] = ["HEAD", "CHEST", "STOMACH", "ARMS", "HANDS", "LEGS", "FEET"];
import {
  PNAS_SOMATIC_REFERENCE,
  SOMATIC_ATLAS_14,
  getSomaticEmotionById,
  scoreEmbodyHypothesis,
  type SomaticAtlasEmotion,
  type ThermalHotspot,
} from "@/lib/youth-academy/somaticAtlas14Data";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";

/**
 * Anatomically proportional, sculpted human silhouette path (viewBox 0 0 120 270)
 * Matching the clean silhouette proportions of the Aalto University / PNAS atlas.
 */
const ANATOMICAL_SILHOUETTE_PATH =
  "M 60 8 " +
  "C 68.5 8 73.5 15 73.5 24.5 " +
  "C 73.5 32.5 70 38.5 66 41.5 " +
  "L 66 48 " +
  "C 74 49.5 85 53 91 60.5 " +
  "C 95 65.5 96.5 76 98.5 92 " +
  "L 103 128 " +
  "C 104 134 103 142 100 147 " +
  "C 98 150 93.5 149.5 92.5 145 " +
  "L 88 122 L 83 84 " +
  "C 81.5 92 80 106 81.5 123 " +
  "C 83.5 137 85 148 84 162 " +
  "L 80.5 208 L 78.5 248 " +
  "C 78.5 253 81 257 81.5 260 " +
  "C 82 263 77.5 264 72 263.5 " +
  "C 67.5 263 66 259.5 66.5 254 " +
  "L 65.5 208 L 62.5 162 L 60 156 L 57.5 162 " +
  "L 54.5 208 L 53.5 254 " +
  "C 54 259.5 52.5 263 48 263.5 " +
  "C 42.5 264 38 263 38.5 260 " +
  "C 39 257 41.5 253 41.5 248 " +
  "L 39.5 208 L 36 162 " +
  "C 35 148 36.5 137 38.5 123 " +
  "C 40 106 38.5 92 37 84 " +
  "L 32 122 L 27.5 145 " +
  "C 26.5 149.5 22 150 20 147 " +
  "C 17 142 16 134 17 128 " +
  "L 21.5 92 " +
  "C 23.5 76 25 65.5 29 60.5 " +
  "C 35 53 46 49.5 54 48 " +
  "L 54 41.5 " +
  "C 50 38.5 46.5 32.5 46.5 24.5 " +
  "C 46.5 15 51.5 8 60 8 Z";

const BODY_PART_LABELS: Record<BodyPartId, string> = {
  HEAD: "Cabeça",
  CHEST: "Peito",
  ARMS: "Braços",
  HANDS: "Mãos",
  STOMACH: "Abdômen",
  LEGS: "Pernas",
  FEET: "Pés",
};

const PAINT_ZONES: Array<{
  part: BodyPartId;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}> = [
  { part: "HEAD", cx: 60, cy: 25, rx: 16, ry: 17 },
  { part: "CHEST", cx: 60, cy: 76, rx: 24, ry: 23 },
  { part: "STOMACH", cx: 60, cy: 124, rx: 22, ry: 24 },
  { part: "ARMS", cx: 28, cy: 96, rx: 12, ry: 30 },
  { part: "ARMS", cx: 92, cy: 96, rx: 12, ry: 30 },
  { part: "HANDS", cx: 22, cy: 138, rx: 11, ry: 15 },
  { part: "HANDS", cx: 98, cy: 138, rx: 11, ry: 15 },
  { part: "LEGS", cx: 48, cy: 196, rx: 14, ry: 44 },
  { part: "LEGS", cx: 72, cy: 196, rx: 14, ry: 44 },
  { part: "FEET", cx: 47, cy: 254, rx: 12, ry: 12 },
  { part: "FEET", cx: 73, cy: 254, rx: 12, ry: 12 },
];

function createNeutralBodyMap(): Record<BodyPartId, Sensation> {
  return {
    HEAD: "NEUTRAL",
    CHEST: "NEUTRAL",
    ARMS: "NEUTRAL",
    HANDS: "NEUTRAL",
    STOMACH: "NEUTRAL",
    LEGS: "NEUTRAL",
    FEET: "NEUTRAL",
  };
}

function hotspotsFromUserMap(map: Record<BodyPartId, Sensation>): ThermalHotspot[] {
  const result: ThermalHotspot[] = [];
  for (const zone of PAINT_ZONES) {
    const val = map[zone.part];
    if (val === "HEAT") {
      result.push({
        cx: zone.cx,
        cy: zone.cy,
        rx: zone.rx * 1.05,
        ry: zone.ry * 1.05,
        intensity: 0.92,
        polarity: "warm",
      });
    } else if (val === "COLD") {
      result.push({
        cx: zone.cx,
        cy: zone.cy,
        rx: zone.rx * 1.05,
        ry: zone.ry * 1.05,
        intensity: 0.88,
        polarity: "cool",
      });
    }
  }
  return result;
}

/**
 * Reusable High-Fidelity Sculpted Anatomical Thermographic Silhouette SVG
 */
function AnatomicalThermalFigure({
  hotspots,
  className = "w-full h-auto",
  interactivePaint,
  label,
}: {
  hotspots: ThermalHotspot[];
  className?: string;
  interactivePaint?: (part: BodyPartId) => void;
  label: string;
}) {
  const uid = useId().replace(/:/g, "");
  const clipId = `anat-clip-${uid}`;
  const blurId = `anat-blur-${uid}`;

  return (
    <svg
      viewBox="0 0 120 270"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={ANATOMICAL_SILHOUETTE_PATH} />
        </clipPath>
        <filter id={blurId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="5.5" />
        </filter>
        <radialGradient id={`warm-hi-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="1" />
          <stop offset="42%" stopColor="#F97316" stopOpacity="0.92" />
          <stop offset="76%" stopColor="#DC2626" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`warm-mid-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FB923C" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#B91C1C" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#450A0A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`cool-hi-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.98" />
          <stop offset="48%" stopColor="#2563EB" stopOpacity="0.88" />
          <stop offset="82%" stopColor="#1E3A8A" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dark Neutral Anatomical Body Base (exact PNAS obsidian tone) */}
      <path d={ANATOMICAL_SILHOUETTE_PATH} fill="#090D16" />

      {/* Clipped Spectral Thermal Layers */}
      <g clipPath={`url(#${clipId})`} filter={`url(#${blurId})`}>
        {hotspots.map((spot, idx) => {
          const fillRef =
            spot.polarity === "warm"
              ? spot.intensity >= 0.78
                ? `url(#warm-hi-${uid})`
                : `url(#warm-mid-${uid})`
              : `url(#cool-hi-${uid})`;
          return (
            <ellipse
              key={idx}
              cx={spot.cx}
              cy={spot.cy}
              rx={spot.rx}
              ry={spot.ry}
              fill={fillRef}
              fillOpacity={Math.min(1, spot.intensity + 0.08)}
            />
          );
        })}
      </g>

      {/* Subtle Sculpted Silhouette Rim */}
      <path
        d={ANATOMICAL_SILHOUETTE_PATH}
        fill="none"
        stroke="#475569"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />

      {/* Interactive Transparent Hit Zones (for emBODY hypothesis painter) */}
      {interactivePaint &&
        PAINT_ZONES.map((zone, i) => (
          <ellipse
            key={`${zone.part}-${i}`}
            cx={zone.cx}
            cy={zone.cy}
            rx={zone.rx}
            ry={zone.ry}
            fill="transparent"
            stroke="rgba(255,255,255,0.16)"
            strokeDasharray="2 3"
            strokeWidth="0.9"
            className="cursor-pointer hover:fill-white/10 transition-colors"
            onClick={() => interactivePaint(zone.part)}
          >
            <title>{`Pintar ${BODY_PART_LABELS[zone.part]}`}</title>
          </ellipse>
        ))}
    </svg>
  );
}

interface Props {
  onEmotionChecked?: (emotionId: string, accuracyPercent: number) => void;
}

export default function SomaticAtlas14Lab({ onEmotionChecked }: Props) {
  const [activeTab, setActiveTab] = useState<"atlas14" | "embody_game">("atlas14");
  const [selectedId, setSelectedId] = useState<string>("happiness");
  const [showOriginalModal, setShowOriginalModal] = useState(false);

  // emBODY hypothesis game state
  const [gameEmotionId, setGameEmotionId] = useState<string>("anxiety");
  const [brush, setBrush] = useState<Sensation>("HEAT");
  const [userMap, setUserMap] = useState<Record<BodyPartId, Sensation>>(createNeutralBodyMap);
  const [revealed, setRevealed] = useState(false);

  const selectedEmotion: SomaticAtlasEmotion = useMemo(
    () => getSomaticEmotionById(selectedId),
    [selectedId],
  );
  const gameEmotion: SomaticAtlasEmotion = useMemo(
    () => getSomaticEmotionById(gameEmotionId),
    [gameEmotionId],
  );
  const userHotspots = useMemo(() => hotspotsFromUserMap(userMap), [userMap]);
  const embodyScore = useMemo(
    () => scoreEmbodyHypothesis(userMap, gameEmotionId),
    [userMap, gameEmotionId],
  );

  const basicEmotions = useMemo(
    () => SOMATIC_ATLAS_14.filter((e) => e.category === "basic"),
    [],
  );
  const complexEmotions = useMemo(
    () => SOMATIC_ATLAS_14.filter((e) => e.category === "complex"),
    [],
  );

  const paintPart = (part: BodyPartId) => {
    setRevealed(false);
    setUserMap((prev) => ({ ...prev, [part]: brush }));
  };

  const handleRevealGame = () => {
    setRevealed(true);
    onEmotionChecked?.(gameEmotion.id, embodyScore.accuracyPercent);
    if (embodyScore.accuracyPercent >= 60) {
      triggerAcademyCelebration({
        variant: embodyScore.accuracyPercent >= 80 ? "spotlight_ovation" : "constellation_ripple",
        milestone: "neuro_insight",
        title: `Mapa Somático: ${embodyScore.accuracyPercent}% de Precisão!`,
        subtitle: `Você leu os sinais corporais de ${gameEmotion.namePt} segundo Nummenmaa et al. (2014).`,
        contextLabel: "Atlas Somático · PNAS",
      });
    }
  };

  const handleRandomEmotion = () => {
    const others = SOMATIC_ATLAS_14.filter((e) => e.id !== gameEmotionId && e.id !== "neutral");
    const pick = others[Math.floor(Math.random() * others.length)] ?? SOMATIC_ATLAS_14[0];
    setGameEmotionId(pick.id);
    setUserMap(createNeutralBodyMap());
    setRevealed(false);
  };

  return (
    <div className="space-y-5">
      {/* Top Mode Switcher + Scientific Original Proof Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Modos do Laboratório Somático"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-muted border border-border"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "atlas14"}
            onClick={() => setActiveTab("atlas14")}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === "atlas14"
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Atlas 14 Emoções (Scanner)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "embody_game"}
            onClick={() => setActiveTab("embody_game")}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === "embody_game"
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Desafio emBODY (Pinte sua Hipótese)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowOriginalModal(true)}
            className="min-h-[38px] px-3.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
            <span>Ver Mapa Original (Aalto / PNAS)</span>
          </button>
          <a
            href={PNAS_SOMATIC_REFERENCE.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[38px] px-3.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <PlayCircle className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
            <span>Vídeo do Estudo</span>
          </a>
        </div>
      </div>

      {/* ─── TAB 1: FULL 14-EMOTION ANATOMICAL THERMOGRAPHIC ATLAS ─── */}
      {activeTab === "atlas14" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 7 cols: 2 x 7 Sculpted Silhouettes Grid */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-amber-300 font-semibold">
                <Thermometer className="w-4 h-4" aria-hidden="true" />
                <span>Passe o mouse ou toque em cada silhueta</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[10px] text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                  <span>+Ativação</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-500" aria-hidden="true" />
                  <span>Neutro</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400" aria-hidden="true" />
                  <span>−Ativação</span>
                </span>
              </div>
            </div>

            {/* Row 1: 7 Basic Emotions */}
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                Emoções Básicas (Nummenmaa et al., 2014 · PNAS)
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                {basicEmotions.map((emo) => {
                  const active = emo.id === selectedEmotion.id;
                  return (
                    <button
                      key={emo.id}
                      type="button"
                      onMouseEnter={() => setSelectedId(emo.id)}
                      onFocus={() => setSelectedId(emo.id)}
                      onClick={() => setSelectedId(emo.id)}
                      aria-pressed={active}
                      className={`group rounded-xl py-2 px-1 flex flex-col items-center gap-1.5 border transition-all ${
                        active
                          ? "bg-slate-900 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.22)] -translate-y-0.5"
                          : "bg-slate-900/50 border-slate-800 hover:border-slate-600"
                      }`}
                    >
                      <span className="text-[10px] font-semibold tracking-tight text-slate-100 leading-tight w-full text-center">
                        {emo.namePt}
                      </span>
                      <AnatomicalThermalFigure
                        hotspots={emo.hotspots}
                        className="w-12 sm:w-14 h-auto"
                        label={`Mapa corporal de ${emo.namePt}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 2: 7 Complex Emotions */}
            <div className="space-y-1.5 pt-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                Emoções Complexas & Sociais
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                {complexEmotions.map((emo) => {
                  const active = emo.id === selectedEmotion.id;
                  return (
                    <button
                      key={emo.id}
                      type="button"
                      onMouseEnter={() => setSelectedId(emo.id)}
                      onFocus={() => setSelectedId(emo.id)}
                      onClick={() => setSelectedId(emo.id)}
                      aria-pressed={active}
                      className={`group rounded-xl py-2 px-1 flex flex-col items-center gap-1.5 border transition-all ${
                        active
                          ? "bg-slate-900 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.22)] -translate-y-0.5"
                          : "bg-slate-900/50 border-slate-800 hover:border-slate-600"
                      }`}
                    >
                      <span className="text-[10px] font-semibold tracking-tight text-slate-100 leading-tight w-full text-center">
                        {emo.namePt}
                      </span>
                      <AnatomicalThermalFigure
                        hotspots={emo.hotspots}
                        className="w-12 sm:w-14 h-auto"
                        label={`Mapa corporal de ${emo.namePt}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>{PNAS_SOMATIC_REFERENCE.institutionCredit}</span>
              <a
                href={PNAS_SOMATIC_REFERENCE.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-300 hover:text-teal-200 font-semibold inline-flex items-center gap-1"
              >
                <span>Artigo PNAS (DOI)</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right 5 cols: Floating Portuguese "Raio-X das Cores" Inspector */}
          <div className="lg:col-span-5 rounded-2xl bg-card border border-border p-5 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-24 rounded-xl bg-slate-950 border border-slate-800 p-2 shrink-0 flex items-center justify-center">
                <AnatomicalThermalFigure
                  hotspots={selectedEmotion.hotspots}
                  className="w-16 h-auto"
                  label={`Raio-X somático de ${selectedEmotion.namePt}`}
                />
              </div>
              <div className="space-y-1 min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                  Raio-X das Cores · {selectedEmotion.nameEn}
                </p>
                <h4 className="font-editorial text-2xl font-semibold text-foreground leading-tight">
                  {selectedEmotion.namePt}
                </h4>
                <p className="text-xs font-medium text-[#0F766E] dark:text-[#5EEAD4] leading-snug">
                  {selectedEmotion.shortTagline}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold mb-1">
                  O que as cores significam no corpo
                </p>
                <p className="text-sm text-foreground/95 leading-relaxed">
                  {selectedEmotion.colorSummaryPt}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold mb-1">
                  Mecanismo fisiológico
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {selectedEmotion.physiologyPt}
                </p>
              </div>

              <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 border border-border p-3.5 space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-semibold inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>Na rotina jovem</span>
                </p>
                <p className="text-xs text-foreground/90 leading-relaxed">
                  {selectedEmotion.youthHumorNote}
                </p>
              </div>

              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70 p-3.5 space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold inline-flex items-center gap-1">
                  <Flame className="w-3 h-3" aria-hidden="true" />
                  <span>Comando de Regulação (30s)</span>
                </p>
                <p className="text-xs text-foreground/95 leading-relaxed">
                  {selectedEmotion.regulationCue30s}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setGameEmotionId(selectedEmotion.id);
                  setUserMap(createNeutralBodyMap());
                  setRevealed(false);
                  setActiveTab("embody_game");
                }}
                className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>Testar no Desafio emBODY</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  openGlobalAlegriaChat({
                    prompt: `No Laboratório Somático (Nummenmaa et al., 2014 · PNAS), estou analisando o mapa corporal de "${selectedEmotion.namePt}". Explique por que essas cores aparecem no corpo e como aplicar a regulação somática no dia a dia.`,
                  })
                }
                className="min-h-[42px] px-3.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D96B16]" aria-hidden="true" />
                <span>AlegrIA</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ─── TAB 2: PLAYABLE emBODY HYPOTHESIS PAINTER ─── */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 7 cols: Side-by-Side Sculpted Painter & Scientific Comparison */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-amber-300 font-semibold">
                Desafio emBODY · Pinte {gameEmotion.namePt}
              </div>
              <button
                type="button"
                onClick={handleRandomEmotion}
                className="min-h-[34px] px-3 rounded-lg bg-slate-900 border border-slate-700 hover:border-slate-500 text-xs font-semibold text-slate-100 inline-flex items-center gap-1.5 transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sortear Emoção</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 py-2">
              <div className="flex flex-col items-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400 mb-2">
                  Sua Hipótese Corporal
                </p>
                <AnatomicalThermalFigure
                  hotspots={userHotspots}
                  interactivePaint={paintPart}
                  className="w-36 sm:w-40 h-auto"
                  label={`Silhueta interativa para pintar ${gameEmotion.namePt}`}
                />
              </div>

              {revealed && (
                <div className="flex flex-col items-center">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-teal-300 mb-2">
                    Média Científica (PNAS · n=701)
                  </p>
                  <AnatomicalThermalFigure
                    hotspots={gameEmotion.hotspots}
                    className="w-36 sm:w-40 h-auto"
                    label={`Mapa científico PNAS de ${gameEmotion.namePt}`}
                  />
                </div>
              )}
            </div>

            {/* Accessible Region Paint Buttons */}
            <div className="pt-3 border-t border-slate-800 flex flex-wrap justify-center gap-1.5">
              {BODY_PART_IDS.map((part) => {
                const state = userMap[part];
                const dotColor =
                  state === "HEAT" ? "#F97316" : state === "COLD" ? "#38BDF8" : "#64748B";
                return (
                  <button
                    key={part}
                    type="button"
                    onClick={() => paintPart(part)}
                    className="min-h-[36px] px-2.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-slate-400 text-xs font-medium text-slate-100 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: dotColor }}
                      aria-hidden="true"
                    />
                    <span>{BODY_PART_LABELS[part]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 cols: Controls + Score */}
          <div className="lg:col-span-5 rounded-2xl bg-card border border-border p-5 space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-2">
                1. Emoção do Desafio
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SOMATIC_ATLAS_14.filter((e) => e.id !== "neutral").slice(0, 8).map((emo) => (
                  <button
                    key={`pick-${emo.id}`}
                    type="button"
                    onClick={() => {
                      setGameEmotionId(emo.id);
                      setUserMap(createNeutralBodyMap());
                      setRevealed(false);
                    }}
                    className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                      emo.id === gameEmotionId
                        ? "bg-foreground text-background border-foreground"
                        : "bg-muted/40 text-foreground border-border hover:bg-muted"
                    }`}
                  >
                    {emo.namePt}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">
                {gameEmotion.embodyPromptScenario}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-2">
                2. Pincel Térmico
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "HEAT", label: "Calor (+)", color: "#F97316" },
                    { id: "COLD", label: "Frio (−)", color: "#38BDF8" },
                    { id: "NEUTRAL", label: "Neutro", color: "#64748B" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBrush(item.id)}
                    className={`min-h-[42px] px-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-colors ${
                      brush === item.id
                        ? "border-foreground bg-muted text-foreground"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleRevealGame}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>Comparar com o PNAS</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setUserMap(createNeutralBodyMap());
                  setRevealed(false);
                }}
                aria-label="Limpar silhueta pintada"
                className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground inline-flex items-center justify-center transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {revealed && (
              <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 border border-border p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                    {embodyScore.rankLabel}
                  </span>
                  <span className="font-mono text-lg font-bold tabular-nums text-foreground">
                    {embodyScore.accuracyPercent}%
                  </span>
                </div>
                <p className="text-xs text-foreground/90 leading-relaxed">
                  {embodyScore.feedbackPt}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {gameEmotion.colorSummaryPt}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openGlobalAlegriaChat({
                      prompt: `Acabei de jogar o Desafio emBODY para "${gameEmotion.namePt}" e fiz ${embodyScore.accuracyPercent}% de convergência com Nummenmaa et al. (2014). O que essa assinatura corporal ensina sobre autorregulação?`,
                    })
                  }
                  className="w-full min-h-[40px] px-3 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
                  <span>Comentar meu resultado com a AlegrIA</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── LIGHTBOX MODAL: ORIGINAL PNAS / AALTO UNIVERSITY ATLAS ─── */}
      {showOriginalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pnas-original-atlas-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowOriginalModal(false);
          }}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card text-foreground border border-border shadow-2xl">
            <div className="flex items-start justify-between gap-4 p-5 border-b border-border">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                  Prancha Científica Original · PNAS (2014)
                </p>
                <h3
                  id="pnas-original-atlas-title"
                  className="font-editorial text-xl font-semibold text-foreground mt-0.5"
                >
                  Bodily Maps of Emotions — Aalto University & Turku PET Centre
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowOriginalModal(false)}
                aria-label="Fechar imagem original do artigo PNAS"
                className="min-h-[40px] min-w-[40px] rounded-xl border border-border bg-muted/40 hover:bg-muted text-foreground inline-flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="rounded-xl overflow-hidden bg-white border border-border p-2 flex items-center justify-center">
                <img
                  src={PNAS_SOMATIC_REFERENCE.originalAtlasImageUrl}
                  alt="Mapa corporal original das 14 emoções publicado por Nummenmaa et al. (2014, PNAS) — Aalto University e Turku PET Centre"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-lg h-auto object-contain"
                />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Referência completa:</strong> {PNAS_SOMATIC_REFERENCE.authors} (
                {PNAS_SOMATIC_REFERENCE.year}). <em>{PNAS_SOMATIC_REFERENCE.title}</em>.{" "}
                {PNAS_SOMATIC_REFERENCE.journal}. Cores quentes (amarelo/laranja/vermelho) mostram
                aumento de sensação relatado por 701 participantes; cores frias (azul/ciano) mostram
                diminuição de ativação corporal.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PNAS_SOMATIC_REFERENCE.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Ler Artigo na PNAS (DOI)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PNAS_SOMATIC_REFERENCE.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  <PlayCircle className="w-4 h-4 text-[#D96B16]" aria-hidden="true" />
                  <span>Assistir Apresentação no YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
