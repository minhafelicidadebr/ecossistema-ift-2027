import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  CalendarClock,
  CheckCircle2,
  GitBranch,
  MessageCircle,
  MessageSquareQuote,
  RotateCcw,
  Scale,
  Target,
  XCircle,
  Zap,
} from "lucide-react";
import {
  computeSpacedRetentionCurve,
  evaluateFeynmanDraft,
  evaluatePredictionError,
  getNeuroPackForArticle,
  type DualCodingNode,
} from "@/lib/youth-academy/neuroLearningEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import type { CourseModuleId } from "@/lib/youth-academy/permaHubsData";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";

type InnovationTab =
  | "prediction"
  | "dual_coding"
  | "feynman"
  | "myths"
  | "spaced"
  | "if_then";

interface Props {
  articleId: string;
  articleTitle: string;
  moduleId: CourseModuleId;
}

const STORAGE_PREFIX = "mf_neuro_toolkit_v1_";

function buildSpacedSvgPath(
  values: number[],
  xStart = 38,
  xStep = 74,
  yBase = 172,
  yScale = 1.42,
): string {
  return values
    .map((v, idx) => `${idx === 0 ? "M" : "L"} ${xStart + idx * xStep} ${(yBase - v * yScale).toFixed(1)}`)
    .join(" ");
}

export default function NeuroLearningToolkit({ articleId, articleTitle, moduleId }: Props) {
  const { completeQuest } = useYouthAcademy();
  const pack = useMemo(() => getNeuroPackForArticle(articleId), [articleId]);

  const [activeTab, setActiveTab] = useState<InnovationTab>("prediction");

  // 1. Pre-Test Prediction
  const [guess, setGuess] = useState(pack.prediction.defaultGuess);
  const [predictionLocked, setPredictionLocked] = useState(false);

  // 2. Dual-Coding Mind Map
  const [activeNodeId, setActiveNodeId] = useState<DualCodingNode["id"]>("trigger");
  const [visitedNodes, setVisitedNodes] = useState<Record<string, boolean>>({ trigger: true });

  // 3. Feynman 1-Sentence Builder
  const [feynmanDraft, setFeynmanDraft] = useState("");

  // 4. Myth Buster
  const [mythVotes, setMythVotes] = useState<Record<string, boolean>>({});

  // 5. Spaced Repetition Schedule
  const [activeReviews, setActiveReviews] = useState<Array<"d1" | "d3" | "d7">>(["d1", "d3"]);

  // 6. SE-ENTÃO Transfer Bridge
  const [triggerIdx, setTriggerIdx] = useState(0);
  const [actionIdx, setActionIdx] = useState(0);
  const [planSaved, setPlanSaved] = useState(false);

  // Reset & hydrate saved plan when switching articles
  useEffect(() => {
    setActiveTab("prediction");
    setGuess(pack.prediction.defaultGuess);
    setPredictionLocked(false);
    setActiveNodeId("trigger");
    setVisitedNodes({ trigger: true });
    setFeynmanDraft("");
    setMythVotes({});
    setTriggerIdx(0);
    setActionIdx(0);
    setPlanSaved(false);

    try {
      const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${articleId}`);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          reviews?: Array<"d1" | "d3" | "d7">;
          triggerIdx?: number;
          actionIdx?: number;
          planSaved?: boolean;
        };
        if (Array.isArray(parsed.reviews)) setActiveReviews(parsed.reviews);
        else setActiveReviews(["d1", "d3"]);
        if (typeof parsed.triggerIdx === "number") setTriggerIdx(parsed.triggerIdx);
        if (typeof parsed.actionIdx === "number") setActionIdx(parsed.actionIdx);
        if (parsed.planSaved) setPlanSaved(true);
      } else {
        setActiveReviews(["d1", "d3"]);
      }
    } catch {
      setActiveReviews(["d1", "d3"]);
    }
  }, [articleId, pack.prediction.defaultGuess]);

  const predictionResult = useMemo(
    () => evaluatePredictionError(pack.prediction, guess),
    [pack.prediction, guess],
  );
  const activeNode =
    pack.dualCodingNodes.find((n) => n.id === activeNodeId) ?? pack.dualCodingNodes[0];
  const feynmanEval = useMemo(
    () => evaluateFeynmanDraft(feynmanDraft, pack.feynman.conceptKeywords),
    [feynmanDraft, pack.feynman.conceptKeywords],
  );
  const spacedCurve = useMemo(
    () => computeSpacedRetentionCurve(activeReviews),
    [activeReviews],
  );

  const mythsAnswered = Object.keys(mythVotes).length;
  const completedInnovationsCount = [
    predictionLocked,
    Object.keys(visitedNodes).length >= 3,
    feynmanEval.scorePercent >= 67,
    mythsAnswered === pack.myths.length,
    activeReviews.length === 3,
    planSaved,
  ].filter(Boolean).length;

  const persistLocal = (
    nextReviews: Array<"d1" | "d3" | "d7">,
    nextTrigger: number,
    nextAction: number,
    saved: boolean,
  ) => {
    try {
      window.localStorage.setItem(
        `${STORAGE_PREFIX}${articleId}`,
        JSON.stringify({
          reviews: nextReviews,
          triggerIdx: nextTrigger,
          actionIdx: nextAction,
          planSaved: saved,
        }),
      );
    } catch {
      // ignore storage quota
    }
  };

  const toggleReview = (id: "d1" | "d3" | "d7") => {
    setActiveReviews((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      persistLocal(next, triggerIdx, actionIdx, planSaved);
      return next;
    });
  };

  const handleSaveTransferPlan = () => {
    setPlanSaved(true);
    persistLocal(activeReviews, triggerIdx, actionIdx, true);
    completeQuest(`neuro-bridge-${articleId}`, moduleId, 15);
    triggerAcademyCelebration({
      variant: "alegria_cheer_card",
      milestone: "mission_complete",
      title: "Ponte SE-ENTÃO Ativada!",
      subtitle: "Ciência transformada em gatilho real para os próximos 7 dias.",
      xpLabel: "+15 XP",
      contextLabel: "Estação de Neuroaprendizagem",
    });
  };

  const handleSelectNode = (id: DualCodingNode["id"]) => {
    setActiveNodeId(id);
    setVisitedNodes((prev) => ({ ...prev, [id]: true }));
  };

  const navItems: Array<{
    id: InnovationTab;
    num: string;
    label: string;
    done: boolean;
    Icon: typeof Target;
  }> = [
    { id: "prediction", num: "01", label: "Previsão", done: predictionLocked, Icon: Target },
    {
      id: "dual_coding",
      num: "02",
      label: "Mapa Visual",
      done: Object.keys(visitedNodes).length >= 3,
      Icon: GitBranch,
    },
    {
      id: "feynman",
      num: "03",
      label: "Feynman",
      done: feynmanEval.scorePercent >= 67,
      Icon: MessageSquareQuote,
    },
    {
      id: "myths",
      num: "04",
      label: "Mito vs. Fato",
      done: mythsAnswered === pack.myths.length,
      Icon: Scale,
    },
    {
      id: "spaced",
      num: "05",
      label: "Curva 30d",
      done: activeReviews.length === 3,
      Icon: CalendarClock,
    },
    { id: "if_then", num: "06", label: "Ponte Real", done: planSaved, Icon: Zap },
  ];

  const baselinePath = useMemo(
    () => buildSpacedSvgPath(spacedCurve.points.map((p) => p.baselineRetention)),
    [spacedCurve.points],
  );
  const spacedPath = useMemo(
    () => buildSpacedSvgPath(spacedCurve.points.map((p) => p.spacedRetention)),
    [spacedCurve.points],
  );

  const selectedTrigger = pack.ifThenBridge.triggers[triggerIdx] ?? pack.ifThenBridge.triggers[0];
  const selectedAction = pack.ifThenBridge.actions[actionIdx] ?? pack.ifThenBridge.actions[0];

  return (
    <section
      aria-label="Estação de Neuroaprendizagem"
      className="px-6 sm:px-8 py-6 sm:py-7 border-t border-border bg-muted/20 dark:bg-slate-950/35 space-y-5"
    >
      {/* Header Row — Zero-pill editorial typography */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.13em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
            <Brain className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Estação de Neuroaprendizagem</span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">6 Técnicas de Fixação Científica</span>
          </div>
          <h3 className="font-editorial text-lg sm:text-xl font-semibold text-foreground leading-snug">
            Transforme o estudo em memória de longo prazo
          </h3>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-muted-foreground">
          <span>
            Concluídas:{" "}
            <strong className="text-foreground">{completedInnovationsCount}/6</strong>
          </span>
          <div className="w-20 h-1.5 rounded-full bg-border overflow-hidden">
            <div
              className="h-full bg-[#0F766E] transition-all duration-300"
              style={{ width: `${(completedInnovationsCount / 6) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* 6-Innovation Responsive Selector Grid (2x3 mobile, 3x2 tablet, 6-col desktop) */}
      <div
        role="tablist"
        aria-label="6 Inovações de Neuroaprendizagem"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
      >
        {navItems.map(({ id, num, label, done, Icon }) => {
          const selected = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(id)}
              className={`min-h-[54px] px-3 py-2.5 rounded-xl border text-left transition-colors flex flex-col justify-between gap-1 ${
                selected
                  ? "bg-card border-[#0F766E] text-foreground shadow-sm"
                  : "bg-card/60 border-border text-muted-foreground hover:text-foreground hover:bg-card"
              }`}
            >
              <div className="flex items-center justify-between w-full gap-1">
                <span className="font-mono text-[10px] font-semibold opacity-75">{num}</span>
                {done ? (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4] shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      selected ? "text-[#D96B16] dark:text-[#FBBF24]" : "opacity-60"
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="text-xs font-semibold truncate w-full">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Focused Single-Elevation Workspace Card */}
      <div className="rounded-2xl bg-card border border-border p-5 sm:p-6">
        {/* ─── 01. PREVISÃO PRÉ-TESTE (Efeito Pré-Teste · Richland et al., 2009) ─── */}
        {activeTab === "prediction" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                01. Efeito Pré-Teste (Richland et al., 2009)
              </span>
              <span>Arrisque um palpite antes de ver o resultado</span>
            </div>

            <p className="font-editorial text-base sm:text-lg font-semibold text-foreground leading-snug max-w-3xl">
              {pack.prediction.prompt}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <label htmlFor={`neuro-guess-${articleId}`} className="text-muted-foreground">
                      Sua estimativa intuitiva
                    </label>
                    <span className="font-mono text-lg font-bold tabular-nums text-foreground">
                      {guess}
                      {pack.prediction.unit}
                    </span>
                  </div>
                  <input
                    id={`neuro-guess-${articleId}`}
                    type="range"
                    min={pack.prediction.min}
                    max={pack.prediction.max}
                    step={pack.prediction.step}
                    value={guess}
                    disabled={predictionLocked}
                    onChange={(e) => setGuess(Number(e.target.value))}
                    className="w-full accent-[#D96B16] h-2 rounded-lg cursor-pointer disabled:opacity-60"
                  />
                  <div className="flex justify-between font-mono text-[11px] text-muted-foreground tabular-nums">
                    <span>
                      {pack.prediction.min}
                      {pack.prediction.unit}
                    </span>
                    <span>
                      {pack.prediction.max}
                      {pack.prediction.unit}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {!predictionLocked ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPredictionLocked(true);
                        if (predictionResult.relativeAccuracy >= 85) {
                          triggerAcademyCelebration({
                            variant: "constellation_ripple",
                            milestone: "neuro_insight",
                            title: "Intuição Científica na Mosca!",
                            subtitle: "Sua estimativa pré-teste ficou super próxima do dado real do estudo.",
                            contextLabel: "01. Efeito Pré-Teste",
                          });
                        }
                      }}
                      className="min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <Target className="w-4 h-4" aria-hidden="true" />
                      <span>Travar palpite e comparar com o estudo</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPredictionLocked(false)}
                      className="min-h-[44px] px-4 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Testar outro palpite</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                {predictionLocked ? (
                  <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4 sm:p-5 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                        {predictionResult.verdictTitle}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        Desvio: {predictionResult.absoluteDelta}
                        {pack.prediction.unit}
                      </span>
                    </div>

                    {/* Instructional Comparative Bar Graphic */}
                    <div className="space-y-2.5">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono tabular-nums">
                          <span className="text-muted-foreground">Sua Intuição</span>
                          <span className="font-semibold text-foreground">
                            {predictionResult.guess}
                            {pack.prediction.unit}
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-border overflow-hidden">
                          <div
                            className="h-full bg-[#D96B16] transition-all duration-300"
                            style={{
                              width: `${Math.max(
                                6,
                                ((predictionResult.guess - pack.prediction.min) /
                                  Math.max(1, pack.prediction.max - pack.prediction.min)) *
                                  100,
                              )}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono tabular-nums">
                          <span className="text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                            Dado Científico Real
                          </span>
                          <span className="font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                            {predictionResult.actual}
                            {pack.prediction.unit}
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-border overflow-hidden">
                          <div
                            className="h-full bg-[#0F766E] transition-all duration-300"
                            style={{
                              width: `${Math.max(
                                6,
                                ((predictionResult.actual - pack.prediction.min) /
                                  Math.max(1, pack.prediction.max - pack.prediction.min)) *
                                  100,
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-foreground leading-relaxed">
                      <strong>Achado:</strong> {pack.prediction.actualLabel}. {pack.prediction.whyBrainMisses}
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      {predictionResult.encodingNote} · {pack.prediction.studyRef}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-border p-5 text-xs text-muted-foreground leading-relaxed space-y-2">
                    <p className="font-semibold text-foreground">Por que chutar antes ajuda o cérebro?</p>
                    <p>
                      Quando você arrisca um valor antes de ler a resposta, seu hipocampo cria uma expectativa
                      ativa. Se o dado real surpreender você, o erro de predição multiplica a retenção na
                      memória de longo prazo.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── 02. MAPA MENTAL DUAL-CODING (Paivio, 1986) ─── */}
        {activeTab === "dual_coding" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                02. Codificação Dupla — Fluxo Visual (Paivio, 1986)
              </span>
              <span>Toque nos 4 nós do esquema para mapear causa e contramedida</span>
            </div>

            {/* Interactive SVG Instructional Causal Diagram */}
            <div className="rounded-xl bg-muted/35 dark:bg-slate-900/65 border border-border p-4">
              <svg
                viewBox="0 0 760 118"
                className="w-full h-auto hidden sm:block"
                role="img"
                aria-label="Diagrama causal interativo em 4 etapas do mecanismo científico"
              >
                {pack.dualCodingNodes.map((node, idx) => {
                  const x = 14 + idx * 190;
                  const isActive = node.id === activeNodeId;
                  const strokeColor =
                    node.accent === "amber"
                      ? "#D96B16"
                      : node.accent === "teal"
                        ? "#0F766E"
                        : node.accent === "rose"
                          ? "#BE123C"
                          : "#059669";
                  return (
                    <g key={node.id}>
                      {idx < pack.dualCodingNodes.length - 1 && (
                        <g stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4">
                          <line x1={x + 162} y1="59" x2={x + 186} y2="59" />
                          <polygon points={`${x + 188},59 ${x + 180},54 ${x + 180},64`} fill="#94A3B8" stroke="none" />
                        </g>
                      )}
                      <rect
                        x={x}
                        y="16"
                        width="162"
                        height="86"
                        rx="14"
                        fill={isActive ? strokeColor : "transparent"}
                        fillOpacity={isActive ? 0.14 : 0}
                        stroke={isActive ? strokeColor : "#94A3B8"}
                        strokeOpacity={isActive ? 1 : 0.45}
                        strokeWidth={isActive ? 2.5 : 1.5}
                      />
                      <text
                        x={x + 14}
                        y="38"
                        fontSize="10"
                        fontWeight="700"
                        fill={strokeColor}
                      >
                        {node.stepLabel.toUpperCase()}
                      </text>
                      <text
                        x={x + 14}
                        y="61"
                        fontSize="13"
                        fontWeight="700"
                        fill="currentColor"
                      >
                        {node.shortGraphicLabel}
                      </text>
                      <text
                        x={x + 14}
                        y="82"
                        fontSize="11"
                        fill="currentColor"
                        opacity="0.7"
                      >
                        {visitedNodes[node.id] ? "Explorada ✓" : "Clique abaixo"}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Accessible Interactive Node Buttons (Desktop + Mobile) */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:mt-3">
                {pack.dualCodingNodes.map((node) => {
                  const isActive = node.id === activeNodeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleSelectNode(node.id)}
                      className={`min-h-[54px] px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                        isActive
                          ? "bg-[#0F766E] text-white border-[#0F766E]"
                          : "bg-card text-foreground border-border hover:bg-muted/60"
                      }`}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-80">
                        {node.stepLabel}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold leading-snug mt-0.5">
                        {node.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="space-y-1 max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                  {activeNode.stepLabel} · {activeNode.shortGraphicLabel}
                </p>
                <h4 className="font-editorial text-lg font-semibold text-foreground">
                  {activeNode.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {activeNode.explanation}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const idx = pack.dualCodingNodes.findIndex((n) => n.id === activeNodeId);
                  const next = pack.dualCodingNodes[(idx + 1) % pack.dualCodingNodes.length];
                  handleSelectNode(next.id);
                }}
                className="min-h-[44px] px-4 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <span>Próximo passo do fluxo</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* ─── 03. MÉTODO FEYNMAN EM 1 FRASE (Slamecka & Graf, 1978) ─── */}
        {activeTab === "feynman" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                03. Efeito Geração &amp; Método Feynman (Slamecka &amp; Graf, 1978)
              </span>
              <span>Público-alvo: {pack.feynman.targetAudience}</span>
            </div>

            <p className="font-editorial text-base sm:text-lg font-semibold text-foreground leading-snug">
              {pack.feynman.promptQuestion}
            </p>

            {/* Quick-start modular phrase blocks for smooth mobile & desktop composition */}
            <div className="space-y-1.5">
              <p className="text-xs text-muted-foreground">
                Toque nos blocos abaixo para montar rápido ou escreva com suas próprias palavras:
              </p>
              <div className="flex flex-wrap gap-2">
                {pack.feynman.starterChips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() =>
                      setFeynmanDraft((prev) =>
                        prev.includes(chip) ? prev : `${prev.trim()} ${chip}`.trim(),
                      )
                    }
                    className="min-h-[40px] px-3 py-2 rounded-xl border border-border bg-muted/35 hover:bg-muted text-left text-xs text-foreground transition-colors"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor={`feynman-input-${articleId}`} className="sr-only">
                Sua explicação Feynman em uma frase
              </label>
              <textarea
                id={`feynman-input-${articleId}`}
                rows={3}
                value={feynmanDraft}
                onChange={(e) => setFeynmanDraft(e.target.value)}
                placeholder="Ex.: Nosso cérebro se acostuma rápido com..."
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>

            {/* 3-Criteria Feynman Clarity Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              {[
                { label: "Linguagem direta (8–55 palavras)", ok: feynmanEval.hasSimpleLength },
                { label: "Mecanismo científico citado", ok: feynmanEval.hasScientificConcept },
                { label: "Ação prática incluída", ok: feynmanEval.hasPracticalCue },
              ].map((criterion) => (
                <div
                  key={criterion.label}
                  className={`rounded-xl border px-3.5 py-2.5 flex items-center gap-2 ${
                    criterion.ok
                      ? "bg-emerald-500/10 border-emerald-600/60 text-foreground"
                      : "bg-muted/30 border-border text-muted-foreground"
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      criterion.ok ? "text-emerald-600 dark:text-emerald-400" : "opacity-30"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-medium">{criterion.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Radar Feynman ({feynmanEval.scorePercent}%):</strong>{" "}
                {feynmanEval.feedback}
              </p>
              <button
                type="button"
                onClick={() =>
                  openGlobalAlegriaChat({
                    prompt: `Pratiquei o Método Feynman sobre "${articleTitle}". Minha explicação em 1 frase para um amigo foi: "${
                      feynmanDraft.trim() || pack.feynman.modelAnswer
                    }". O que ficou bom e como posso deixá-la ainda mais clara e fiel à ciência?`,
                  })
                }
                className="min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Validar frase com a AlegrIA</span>
              </button>
            </div>
          </div>
        )}

        {/* ─── 04. CAÇADOR DE MITOS (Textos de Refutação · Tippett, 2010) ─── */}
        {activeTab === "myths" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                04. Refutação Cognitiva — Mito vs. Ciência (Tippett, 2010)
              </span>
              <span className="font-mono tabular-nums">
                Verificados: <strong className="text-foreground">{mythsAnswered}/{pack.myths.length}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
              {pack.myths.map((item, idx) => {
                const voted = mythVotes[item.id];
                const answered = voted !== undefined;
                const isRight = answered && voted === item.isMyth;

                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-4 flex flex-col justify-between gap-3.5 ${
                      answered
                        ? isRight
                          ? "bg-emerald-500/8 border-emerald-600/60"
                          : "bg-amber-500/8 border-amber-600/60"
                        : "bg-muted/25 border-border"
                    }`}
                  >
                    <div className="space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                        Afirmação 0{idx + 1}
                      </p>
                      <p className="text-sm font-semibold text-foreground leading-snug">
                        &ldquo;{item.statement}&rdquo;
                      </p>
                    </div>

                    {!answered ? (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setMythVotes((prev) => ({ ...prev, [item.id]: true }));
                            if (item.isMyth) {
                              triggerAcademyCelebration({
                                milestone: "correct_answer",
                                title: "Mito Desmascarado!",
                                subtitle: "Olhar crítico afiado — evidência científica no comando.",
                                contextLabel: "04. Caçador de Mitos",
                              });
                            }
                          }}
                          className="min-h-[42px] px-3 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
                        >
                          É Mito
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMythVotes((prev) => ({ ...prev, [item.id]: false }));
                            if (!item.isMyth) {
                              triggerAcademyCelebration({
                                milestone: "correct_answer",
                                title: "Fato Científico Confirmado!",
                                subtitle: "Você acertou a evidência sem cair em armadilhas.",
                                contextLabel: "04. Caçador de Mitos",
                              });
                            }
                          }}
                          className="min-h-[42px] px-3 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
                        >
                          É Verdade
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2 pt-2 border-t border-border/70 text-xs leading-relaxed">
                        <p className="font-semibold text-foreground inline-flex items-center gap-1.5">
                          {isRight ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-amber-600 shrink-0" />
                          )}
                          <span>{item.verdictTitle}</span>
                        </p>
                        <p className="text-muted-foreground">{item.refutation}</p>
                        <p className="font-mono text-[10px] text-muted-foreground">{item.studyRef}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── 05. REVISÃO ESPAÇADA (Curva de Ebbinghaus · Cepeda et al., 2006) ─── */}
        {activeTab === "spaced" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                  05. Curva de Ebbinghaus · Retenção em 30 Dias
                </span>
                <span className="font-mono text-xs tabular-nums text-foreground font-semibold">
                  Dia 30: {spacedCurve.day30Spaced}%{" "}
                  <span className="text-[#0F766E] dark:text-[#5EEAD4]">
                    (+{spacedCurve.gainPercent} pts)
                  </span>
                </span>
              </div>

              <div className="rounded-xl bg-muted/35 dark:bg-slate-900/65 border border-border p-4 space-y-2">
                <svg
                  viewBox="0 0 440 198"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Gráfico comparando a curva de esquecimento sem revisão com a retenção usando revisão espaçada em 30 dias"
                >
                  {[25, 50, 75, 100].map((v) => (
                    <g key={v}>
                      <line
                        x1="32"
                        y1={172 - v * 1.42}
                        x2="420"
                        y2={172 - v * 1.42}
                        stroke="currentColor"
                        strokeOpacity="0.1"
                      />
                      <text x="4" y={176 - v * 1.42} fontSize="10" fill="currentColor" opacity="0.55">
                        {v}%
                      </text>
                    </g>
                  ))}

                  <path
                    d={baselinePath}
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />
                  <path
                    d={spacedPath}
                    fill="none"
                    stroke="#0F766E"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {spacedCurve.points.map((pt, idx) => {
                    const x = 38 + idx * 74;
                    return (
                      <g key={pt.label}>
                        <circle cx={x} cy={172 - pt.spacedRetention * 1.42} r="4.5" fill="#0F766E" />
                        <text x={x} y="191" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.7">
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-slate-400 inline-block" /> Sem revisão (~21% no Dia 30)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-1 bg-[#0F766E] rounded inline-block" /> Com suas revisões ({spacedCurve.day30Spaced}% no Dia 30)
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <p className="text-xs text-muted-foreground leading-relaxed">
                Ative seus 3 micro-lembretes espaçados (Cepeda et al., 2006) e veja a memória blindar ao vivo:
              </p>
              {pack.spacedReviews.map((rev) => {
                const active = activeReviews.includes(rev.id);
                return (
                  <button
                    key={rev.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleReview(rev.id)}
                    className={`w-full min-h-[54px] p-3.5 rounded-xl border text-left transition-colors flex items-start justify-between gap-3 ${
                      active
                        ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground"
                        : "bg-muted/25 border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <p className="font-mono text-[11px] font-semibold text-foreground">
                        {rev.label} · {rev.durationLabel}
                      </p>
                      <p className="text-xs text-muted-foreground leading-snug">{rev.microPrompt}</p>
                    </div>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        active ? "text-[#0F766E] dark:text-[#5EEAD4]" : "opacity-25"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── 06. PONTE SE-ENTÃO PARA O COTIDIANO (Transferência · Gollwitzer & Sheeran, 2006) ─── */}
        {activeTab === "if_then" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                06. Ponte de Transferência SE-ENTÃO (+15 XP)
              </span>
              <span>Transforme ciência em ação automática nos próximos 7 dias</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-foreground">
                  1. SE acontecer este gatilho real...
                </p>
                {pack.ifThenBridge.triggers.map((trig, idx) => (
                  <button
                    key={trig}
                    type="button"
                    onClick={() => {
                      setTriggerIdx(idx);
                      setPlanSaved(false);
                    }}
                    className={`w-full min-h-[46px] p-3 rounded-xl border text-left text-xs sm:text-sm leading-snug transition-colors ${
                      triggerIdx === idx
                        ? "bg-[#D96B16]/10 border-[#D96B16] text-foreground font-medium"
                        : "bg-muted/25 border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    SE {trig}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-foreground">
                  2. ENTÃO eu vou acionar esta micro-ação...
                </p>
                {pack.ifThenBridge.actions.map((act, idx) => (
                  <button
                    key={act}
                    type="button"
                    onClick={() => {
                      setActionIdx(idx);
                      setPlanSaved(false);
                    }}
                    className={`w-full min-h-[46px] p-3 rounded-xl border text-left text-xs sm:text-sm leading-snug transition-colors ${
                      actionIdx === idx
                        ? "bg-[#0F766E]/10 border-[#0F766E] text-foreground font-medium"
                        : "bg-muted/25 border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    ENTÃO {act}
                  </button>
                ))}
              </div>
            </div>

            {/* Generated Transfer Card */}
            <div className="rounded-xl bg-muted/40 dark:bg-slate-900/70 border border-border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                  Seu Cartão de Transferência Ativo
                </p>
                <p className="font-editorial text-sm sm:text-base font-semibold text-foreground leading-relaxed">
                  &ldquo;SE {selectedTrigger}, ENTÃO {selectedAction}.&rdquo;
                </p>
                <p className="text-[11px] text-muted-foreground">{pack.ifThenBridge.scienceNote}</p>
              </div>
              <button
                type="button"
                onClick={handleSaveTransferPlan}
                className="min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 shrink-0"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{planSaved ? "Plano Salvo (+15 XP ✓)" : "Salvar Plano (+15 XP)"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
