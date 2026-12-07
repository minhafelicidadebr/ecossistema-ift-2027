import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  History,
  RotateCcw,
  Save,
  Scale,
  TrendingUp,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { PERMA_SEVEN_DAY_PROTOCOLS, type PermaPillar } from "@/lib/knowledge";

interface WheelDimension {
  readonly id: string;
  readonly shortLabel: string;
  readonly label: string;
  readonly color: string;
  readonly tip: string;
  readonly protocolPillar: PermaPillar;
}

const DIMENSIONS: readonly WheelDimension[] = [
  {
    id: "P",
    shortLabel: "Emoções",
    label: "Emoções Positivas",
    color: "#D97706",
    tip: "Frequência de serenidade, alegria, gratidão e esperança",
    protocolPillar: "P",
  },
  {
    id: "E",
    shortLabel: "Flow",
    label: "Engajamento (Flow)",
    color: "#EA580C",
    tip: "Imersão em atividades desafiadoras e uso das suas forças",
    protocolPillar: "E",
  },
  {
    id: "R",
    shortLabel: "Vínculos",
    label: "Relacionamentos",
    color: "#DB2777",
    tip: "Qualidade dos vínculos, escuta ativa e pertencimento",
    protocolPillar: "R",
  },
  {
    id: "M",
    shortLabel: "Sentido",
    label: "Sentido & Propósito",
    color: "#7C3AED",
    tip: "Conexão com uma contribuição maior que você",
    protocolPillar: "M",
  },
  {
    id: "A",
    shortLabel: "Realização",
    label: "Realização",
    color: "#0284C7",
    tip: "Progresso consistente em metas significativas",
    protocolPillar: "A",
  },
  {
    id: "V",
    shortLabel: "Vitalidade",
    label: "Vitalidade Física",
    color: "#0F766E",
    tip: "Sono restaurador, movimento regular e energia diária",
    protocolPillar: "V",
  },
  {
    id: "T",
    shortLabel: "Tempo",
    label: "Abundância de Tempo",
    color: "#0891B2",
    tip: "Autonomia e espaço na agenda para o que importa",
    protocolPillar: "E",
  },
  {
    id: "G",
    shortLabel: "Crescimento",
    label: "Crescimento Contínuo",
    color: "#16A34A",
    tip: "Curiosidade, aprendizagem ativa e evolução pessoal",
    protocolPillar: "A",
  },
];

interface LifeWheelSnapshot {
  readonly id: string;
  readonly date: string;
  readonly scores: Record<string, number>;
  readonly avg: number;
}

const STORAGE_KEY = "lab-lifewheel-snapshots-v2";

function defaultScores(): Record<string, number> {
  return Object.fromEntries(DIMENSIONS.map((d) => [d.id, 6]));
}

function readSnapshots(): LifeWheelSnapshot[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LifeWheelSnapshot[]) : [];
  } catch {
    return [];
  }
}

const LifeWheelToolPage = () => {
  const tool = getTool("lifewheel")!;
  const { award } = useLabProgress();

  const [snapshots, setSnapshots] = useState<LifeWheelSnapshot[]>(() => readSnapshots());
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const existing = readSnapshots();
    return existing[0]?.scores ? { ...defaultScores(), ...existing[0].scores } : defaultScores();
  });
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [activeDim, setActiveDim] = useState<string | null>(null);
  const [showCompare, setShowCompare] = useState(true);

  const values = DIMENSIONS.map((d) => scores[d.id] ?? 5);
  const avg = values.reduce((a, b) => a + b, 0) / DIMENSIONS.length;
  const maxScore = Math.max(...values);
  const minScore = Math.min(...values);
  const spread = maxScore - minScore;
  // Índice de Harmonia Sistêmica (0–100%): penaliza grande assimetria entre maior e menor pilar
  const harmonyIndex = Math.max(0, Math.round(100 - (spread / 9) * 100));

  const wellnessLevel =
    avg >= 8
      ? "Florescimento elevado"
      : avg >= 6.5
        ? "Base consistente"
        : avg >= 4.5
          ? "Em desenvolvimento"
          : "Atenção prioritária";

  const lowestDim = useMemo(
    () => [...DIMENSIONS].sort((a, b) => (scores[a.id] ?? 5) - (scores[b.id] ?? 5))[0],
    [scores],
  );
  const highestDim = useMemo(
    () => [...DIMENSIONS].sort((a, b) => (scores[b.id] ?? 5) - (scores[a.id] ?? 5))[0],
    [scores],
  );

  const prescribedProtocol = PERMA_SEVEN_DAY_PROTOCOLS[lowestDim.protocolPillar];
  const previousSnapshot = snapshots.length >= 2 ? snapshots[1] : snapshots[0] ?? null;

  const handleSave = () => {
    const today = new Date().toISOString().slice(0, 10);
    const snap: LifeWheelSnapshot = {
      id: `lw-${Date.now()}`,
      date: today,
      scores: { ...scores },
      avg: Number(avg.toFixed(1)),
    };
    const nextSnapshots = [snap, ...snapshots].slice(0, 12);
    setSnapshots(nextSnapshots);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSnapshots));
    } catch {
      // Ignore storage errors
    }

    const granted = award("lifewheel", tool.baseXp, {
      reason: `Snapshot Roda da Vida (${avg.toFixed(1)}/10)`,
      claimKey: `lifewheel:${today}`,
    });
    setSavedNotice(
      granted
        ? `Snapshot salvo (+${tool.baseXp} IFT concedido hoje)`
        : "Snapshot salvo no seu histórico (IFT diário desta prática já creditado hoje)",
    );
    setTimeout(() => setSavedNotice(null), 4000);
  };

  const handleReset = () => {
    setScores(defaultScores());
    setSavedNotice(null);
  };

  const size = 400;
  const center = size / 2;
  const maxR = 136;
  const angleStep = (2 * Math.PI) / DIMENSIONS.length;

  const getPoint = (idx: number, value: number) => {
    const angle = angleStep * idx - Math.PI / 2;
    const r = (value / 10) * maxR;
    return { x: center + r * Math.cos(angle), y: center + r * Math.sin(angle) };
  };

  const currentPolygon = DIMENSIONS.map((d, i) => {
    const p = getPoint(i, scores[d.id] ?? 5);
    return `${p.x},${p.y}`;
  }).join(" ");

  const previousPolygon =
    previousSnapshot && showCompare
      ? DIMENSIONS.map((d, i) => {
          const p = getPoint(i, previousSnapshot.scores[d.id] ?? 5);
          return `${p.x},${p.y}`;
        }).join(" ")
      : null;

  return (
    <LabShell
      toolId="lifewheel"
      title={tool.name}
      subtitle={tool.description}
      badge="Reflexão"
      sessionInsight={`Média ${avg.toFixed(1)}/10 · Equilíbrio sistêmico ${harmonyIndex}% · Alavanca prioritária: ${lowestDim.label} (${scores[lowestDim.id]}/10).`}
      alegriaPrompt={`AlegrIA, fiz minha Roda da Vida PERMA+V com média ${avg.toFixed(1)}/10 e índice de harmonia ${harmonyIndex}%. Meu ponto mais forte foi ${highestDim.label} (${scores[highestDim.id]}/10) e minha alavanca prioritária foi ${lowestDim.label} (${scores[lowestDim.id]}/10). Qual micro-plano de 7 dias você recomenda?`}
    >
      <div className="grid lg:grid-cols-12 gap-7">
        {/* Left: Comparative Radar + Systemic Balance */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] p-6 flex flex-col items-center">
            <div className="w-full flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
                Radar PERMA+V (8 drivers)
              </span>
              {previousSnapshot && (
                <button
                  type="button"
                  onClick={() => setShowCompare((v) => !v)}
                  aria-pressed={showCompare}
                  className="font-mono text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                >
                  {showCompare ? "Ocultar anterior" : "Comparar anterior"}
                </button>
              )}
            </div>

            <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[380px]">
              <defs>
                <radialGradient id="lw-grad">
                  <stop offset="0%" stopColor="#0F766E" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0.06" />
                </radialGradient>
              </defs>

              {[2, 4, 6, 8, 10].map((v) => (
                <circle
                  key={v}
                  cx={center}
                  cy={center}
                  r={(v / 10) * maxR}
                  fill="none"
                  stroke="currentColor"
                  className="text-[#E2DDD2] dark:text-[#2A3347]"
                  strokeWidth="0.9"
                  strokeDasharray="3 4"
                />
              ))}

              {DIMENSIONS.map((d, i) => {
                const p = getPoint(i, 10);
                return (
                  <line
                    key={d.id}
                    x1={center}
                    y1={center}
                    x2={p.x}
                    y2={p.y}
                    stroke="currentColor"
                    className="text-[#E2DDD2] dark:text-[#2A3347]"
                    strokeWidth="0.9"
                  />
                );
              })}

              {/* Ghost polygon (Previous Snapshot) */}
              {previousPolygon && (
                <polygon
                  points={previousPolygon}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                  opacity="0.75"
                />
              )}

              {/* Current polygon */}
              <motion.polygon
                points={currentPolygon}
                fill="url(#lw-grad)"
                stroke="#0F766E"
                strokeWidth="2.5"
                strokeLinejoin="round"
                animate={{ opacity: 1 }}
              />

              {DIMENSIONS.map((d, i) => {
                const p = getPoint(i, scores[d.id] ?? 5);
                const active = activeDim === d.id;
                return (
                  <circle
                    key={d.id}
                    cx={p.x}
                    cy={p.y}
                    r={active ? 7.5 : 5.5}
                    fill={d.color}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                );
              })}

              {DIMENSIONS.map((d, i) => {
                const p = getPoint(i, 12.1);
                return (
                  <text
                    key={`${d.id}-lbl`}
                    x={p.x}
                    y={p.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="11"
                    fontWeight="600"
                    className="fill-[#334155] dark:fill-slate-300"
                  >
                    {d.shortLabel}
                  </text>
                );
              })}
            </svg>

            {/* Summary KPIs: Average + Systemic Harmony Index */}
            <div className="mt-4 w-full grid grid-cols-2 gap-3">
              <div className="rounded-xl p-4 border border-[#E6E0D3] dark:border-[#252E42] bg-[#FAF7F2] dark:bg-[#0F1420] text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
                  Média global
                </p>
                <p className="font-mono text-3xl font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF] mt-1">
                  {avg.toFixed(1)}
                </p>
                <p className="text-xs font-medium text-[#4A5568] dark:text-slate-300 mt-0.5">
                  {wellnessLevel}
                </p>
              </div>

              <div className="rounded-xl p-4 border border-[#E6E0D3] dark:border-[#252E42] bg-[#FAF7F2] dark:bg-[#0F1420] text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400 inline-flex items-center gap-1">
                  <Scale className="w-3 h-3" aria-hidden="true" />
                  Harmonia sistêmica
                </p>
                <p className="font-mono text-3xl font-bold tabular-nums text-[#162033] dark:text-white mt-1">
                  {harmonyIndex}%
                </p>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5 tabular-nums">
                  Gap máx-mín: {spread} pts
                </p>
              </div>
            </div>
          </div>

          {/* Priority Lever + 7-Day Protocol Bridge */}
          <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B45309] dark:text-[#FDE047] inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                Alavanca Prioritária Detectada
              </p>
              <span className="font-mono text-xs font-bold tabular-nums text-[#162033] dark:text-white">
                {lowestDim.label}: {scores[lowestDim.id]}/10
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Pela arquitetura PERMA+V, ativar primeiro sua menor dimensão gera o maior retorno
              sistêmico. Dia 1 sugerido do{" "}
              <strong className="text-[#162033] dark:text-white">
                {prescribedProtocol.protocolTitlePtBr}
              </strong>
              : {prescribedProtocol.days[0].microActionPtBr}
            </p>
            <Link
              to="/ciencia-da-felicidade/lab"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
            >
              Abrir Protocolo completo de 7 dias no Laboratório
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Sliders + Save + Snapshot History */}
        <div className="lg:col-span-6 space-y-3">
          {DIMENSIONS.map((d) => {
            const val = scores[d.id] ?? 5;
            const prevVal = previousSnapshot?.scores[d.id];
            const delta = typeof prevVal === "number" ? val - prevVal : null;
            return (
              <div
                key={d.id}
                onMouseEnter={() => setActiveDim(d.id)}
                onMouseLeave={() => setActiveDim(null)}
                className={`rounded-2xl p-4 border bg-white dark:bg-[#161C29] transition-colors ${
                  activeDim === d.id
                    ? "border-[#0F766E] dark:border-[#2DD4BF]"
                    : "border-[#E6E0D3] dark:border-[#252E42]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor={`lw-slider-${d.id}`}
                    className="text-sm font-semibold text-[#162033] dark:text-white"
                  >
                    {d.label}
                  </label>
                  <div className="flex items-center gap-2 font-mono tabular-nums">
                    {delta !== null && delta !== 0 && (
                      <span
                        className={`text-[11px] font-semibold ${
                          delta > 0
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {delta > 0 ? `+${delta}` : delta}
                      </span>
                    )}
                    <span className="text-lg font-bold" style={{ color: d.color }}>
                      {val}
                    </span>
                  </div>
                </div>
                <input
                  id={`lw-slider-${d.id}`}
                  type="range"
                  min={1}
                  max={10}
                  value={val}
                  onChange={(e) => {
                    setScores((prev) => ({ ...prev, [d.id]: Number(e.target.value) }));
                    setSavedNotice(null);
                  }}
                  className="w-full h-2 rounded-full cursor-pointer"
                  style={{ accentColor: d.color }}
                />
                <p className="text-[11px] text-[#64748B] dark:text-slate-400 mt-1">{d.tip}</p>
              </div>
            );
          })}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 min-h-[46px] px-6 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer hover:opacity-90"
            >
              {savedNotice ? (
                <>
                  <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  Snapshot salvo
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" aria-hidden="true" />
                  Salvar snapshot (+{tool.baseXp} IFT/dia)
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Restaurar valores padrão"
              className="min-h-[46px] px-4 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Zerar
            </button>
          </div>

          {savedNotice && (
            <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">{savedNotice}</p>
          )}

          {snapshots.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] p-4 space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400 inline-flex items-center gap-1.5">
                <History className="w-3.5 h-3.5" aria-hidden="true" />
                Histórico salvo ({snapshots.length})
              </p>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {snapshots.slice(0, 5).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setScores({ ...defaultScores(), ...s.scores })}
                    className="w-full flex items-center justify-between text-xs px-3 py-2 rounded-lg hover:bg-[#FAF7F2] dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[#64748B] dark:text-slate-400">{s.date}</span>
                    <span className="font-mono font-semibold tabular-nums text-[#162033] dark:text-white">
                      Média {s.avg.toFixed(1)}/10
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};

export default LifeWheelToolPage;
