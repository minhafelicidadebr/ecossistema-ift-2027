import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  FlaskConical,
  Gauge,
  Lightbulb,
  MessageSquarePlus,
  Plus,
  Scale,
  Sparkles,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import { HYPOTHESIS_SUGGESTIONS_BY_AXIS } from "@/curso/data/labCurriculumDecks";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

interface FieldObservation {
  readonly date: string;
  readonly text: string;
}

interface HypothesisRecord {
  readonly id: string;
  readonly hypothesis: string;
  readonly prediction: string;
  readonly windowDays?: 7 | 14;
  readonly initialConfidence?: number; // 10..100%
  readonly axisNumber?: number;
  readonly status: "testing" | "confirmed" | "refuted";
  readonly observations?: readonly FieldObservation[];
  readonly result?: string;
  readonly createdAt: string;
}

const KEY = "lab-hypotheses";

function readItems(): HypothesisRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? (parsed as HypothesisRecord[]) : [];
  } catch {
    return [];
  }
}

const HypothesisToolPage = () => {
  const tool = getTool("hypothesis")!;
  const { award } = useLabProgress();

  const [items, setItems] = useState<HypothesisRecord[]>(() => readItems());
  const [axisFilter, setAxisFilter] = useState<number>(0);
  const [showForm, setShowForm] = useState(false);

  const [hypothesis, setHypothesis] = useState("");
  const [prediction, setPrediction] = useState("");
  const [windowDays, setWindowDays] = useState<7 | 14>(7);
  const [initialConfidence, setInitialConfidence] = useState<number>(70);
  const [selectedAxis, setSelectedAxis] = useState<number>(1);

  const [obsTargetId, setObsTargetId] = useState<string | null>(null);
  const [obsText, setObsText] = useState("");

  const [verdictInput, setVerdictInput] = useState<{
    id: string;
    type: "confirmed" | "refuted";
  } | null>(null);
  const [verdictText, setVerdictText] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const filteredSuggestions = useMemo(
    () =>
      axisFilter === 0
        ? HYPOTHESIS_SUGGESTIONS_BY_AXIS
        : HYPOTHESIS_SUGGESTIONS_BY_AXIS.filter((s) => s.axisNumber === axisFilter),
    [axisFilter],
  );

  const create = () => {
    if (!hypothesis.trim()) return;
    const newId = `h-${Date.now()}`;
    const record: HypothesisRecord = {
      id: newId,
      hypothesis: hypothesis.trim(),
      prediction: prediction.trim(),
      windowDays,
      initialConfidence,
      axisNumber: selectedAxis,
      status: "testing",
      observations: [],
      createdAt: new Date().toISOString().split("T")[0],
    };
    setItems((prev) => [record, ...prev]);
    award("hypothesis", tool.baseXp, {
      reason: "Nova hipótese N=1 formulada",
      maxPerDay: 3,
    });
    setHypothesis("");
    setPrediction("");
    setShowForm(false);
  };

  const addObservation = (id: string) => {
    if (!obsText.trim()) return;
    const obs: FieldObservation = {
      date: new Date().toISOString().split("T")[0],
      text: obsText.trim(),
    };
    setItems((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, observations: [obs, ...(h.observations ?? [])] } : h,
      ),
    );
    award("hypothesis", 5, {
      reason: "Observação de campo registrada",
      claimKey: `hyp:obs:${id}`,
    });
    setObsText("");
    setObsTargetId(null);
  };

  const concludeExperiment = (
    id: string,
    status: "confirmed" | "refuted",
    res: string,
  ) => {
    setItems((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, status, result: res.trim() || undefined } : h,
      ),
    );
    award("hypothesis", 10, {
      reason:
        status === "confirmed"
          ? "Experimento concluído (confirmado)"
          : "Experimento concluído (refutado — alto valor científico!)",
      claimKey: `hyp:verdict:${id}`,
    });
    setVerdictInput(null);
    setVerdictText("");
  };

  // Autonomous Upgrade: Epistemic Calibration Score (Tetlock / Brier simplified 0-100%)
  const calibrationScore = useMemo(() => {
    const concluded = items.filter((h) => h.status !== "testing");
    if (concluded.length === 0) return null;
    const brierSum = concluded.reduce((acc, h) => {
      const p = (h.initialConfidence ?? 70) / 100;
      const y = h.status === "confirmed" ? 1 : 0;
      return acc + Math.pow(p - y, 2);
    }, 0);
    const meanBrier = brierSum / concluded.length;
    return Math.round((1 - meanBrier) * 100);
  }, [items]);

  const stats = {
    total: items.length,
    testing: items.filter((h) => h.status === "testing").length,
    concluded: items.filter((h) => h.status !== "testing").length,
  };

  return (
    <LabShell
      toolId="hypothesis"
      title={tool.name}
      subtitle={tool.description}
      badge="Cognitivo"
      sessionInsight={
        stats.total > 0
          ? `${stats.total} experimentos N=1 (${stats.concluded} concluídos)${
              calibrationScore !== null
                ? ` · Índice de calibração científica: ${calibrationScore}%.`
                : "."
            }`
          : undefined
      }
      alegriaPrompt={
        items[0]
          ? `AlegrIA, estou conduzindo o experimento pessoal "${items[0].hypothesis}" (status: ${items[0].status}). Ajude-me a avaliar possíveis vieses de confirmação e interpretar os dados com rigor científico.`
          : undefined
      }
    >
      {/* Telemetry & Calibration Score */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <FlaskConical className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {stats.total}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Experimentos</p>
        </div>
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <Clock className="w-4 h-4 text-[#D97706] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {stats.testing}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Em campo</p>
        </div>
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <CheckCircle2 className="w-4 h-4 text-[#0284C7] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {stats.concluded}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Concluídos</p>
        </div>
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <Gauge className="w-4 h-4 text-[#7C3AED] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {calibrationScore !== null ? `${calibrationScore}%` : "—"}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Calibração</p>
        </div>
      </div>

      {/* 7-Axis Falsifiable Suggestions Bank */}
      <div className="rounded-2xl p-5 sm:p-6 mb-6 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
              Banco de Hipóteses Falseáveis · 7 Eixos
            </p>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Clique em qualquer hipótese para preencher o protocolo N=1 e adaptar à sua rotina.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="min-h-[40px] px-4 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {showForm ? "Fechar formulário" : "Nova hipótese"}
          </button>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42]">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((ax) => (
            <button
              key={ax}
              type="button"
              aria-pressed={axisFilter === ax}
              onClick={() => setAxisFilter(ax)}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                axisFilter === ax
                  ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                  : "text-[#4A5568] dark:text-slate-300"
              }`}
            >
              {ax === 0 ? "Todos os Eixos" : `Eixo ${ax}`}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {filteredSuggestions.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setHypothesis(s.statement);
                setPrediction(s.suggestedMetric);
                setWindowDays(s.recommendedDays);
                setSelectedAxis(s.axisNumber);
                setShowForm(true);
              }}
              className="text-left p-4 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] hover:border-[#0F766E] bg-[#FAF7F2]/60 dark:bg-[#0F1420]/60 space-y-1.5 transition-colors cursor-pointer"
            >
              <p className="font-mono text-[10px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                {s.axisLabel} · {s.recommendedDays} dias · {s.evidenceAnchor}
              </p>
              <p className="text-xs sm:text-sm text-[#162033] dark:text-white leading-relaxed">
                {s.statement}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Guided N=1 Experiment Builder */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl p-5 sm:p-6 mb-6 bg-white dark:bg-[#161C29] border border-[#0F766E]/40 space-y-4"
          >
            <h2 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white inline-flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              Protocolo de Experimento Pessoal (N=1)
            </h2>

            <div className="space-y-1.5">
              <label
                htmlFor="hyp-statement"
                className="text-xs font-semibold text-[#162033] dark:text-white block"
              >
                Hipótese falseável (SE eu fizer X, ENTÃO observarei Y)
              </label>
              <textarea
                id="hyp-statement"
                value={hypothesis}
                onChange={(e) => setHypothesis(e.target.value)}
                rows={2}
                placeholder="Se eu fizer [intervenção] por [janela], então [métrica] mudará em..."
                className="w-full p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-sm resize-none outline-none focus:ring-2 focus:ring-[#0F766E]/30"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="hyp-metric"
                  className="text-xs font-semibold text-[#162033] dark:text-white block"
                >
                  Como vou medir objetivamente?
                </label>
                <input
                  id="hyp-metric"
                  value={prediction}
                  onChange={(e) => setPrediction(e.target.value)}
                  placeholder="Ex.: Nota diária de foco (1–10) às 17h"
                  className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-sm outline-none focus:ring-2 focus:ring-[#0F766E]/30"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#162033] dark:text-white block">
                  Janela de observação
                </span>
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42]">
                  {([7, 14] as const).map((days) => (
                    <button
                      key={days}
                      type="button"
                      aria-pressed={windowDays === days}
                      onClick={() => setWindowDays(days)}
                      className={`min-h-[36px] px-4 rounded-lg text-xs font-semibold cursor-pointer ${
                        windowDays === days
                          ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                          : "text-[#4A5568] dark:text-slate-300"
                      }`}
                    >
                      {days} dias
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calibration Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="hyp-confidence"
                  className="font-semibold text-[#162033] dark:text-white"
                >
                  Confiança prévia na confirmação (calibração Tetlock)
                </label>
                <span className="font-mono font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                  {initialConfidence}%
                </span>
              </div>
              <input
                id="hyp-confidence"
                type="range"
                min={10}
                max={95}
                step={5}
                value={initialConfidence}
                onChange={(e) => setInitialConfidence(Number(e.target.value))}
                className="w-full h-2 rounded-full cursor-pointer accent-[#0F766E]"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={create}
                disabled={!hypothesis.trim()}
                className="min-h-[44px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0D6660] disabled:opacity-40 text-white text-sm font-semibold cursor-pointer"
              >
                Iniciar experimento (+{tool.baseXp} IFT)
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="min-h-[44px] px-4 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Experiments List */}
      {items.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
            Caderno de Experimentos ({items.length})
          </h2>

          <div className="space-y-4">
            {items.map((h) => {
              const statusLabel =
                h.status === "testing"
                  ? "Em campo"
                  : h.status === "confirmed"
                    ? "Confirmada"
                    : "Refutada (aprendizagem científica)";
              const statusColor =
                h.status === "testing"
                  ? "#D97706"
                  : h.status === "confirmed"
                    ? "#0F766E"
                    : "#7C3AED";
              const obsList = h.observations ?? [];

              return (
                <article
                  key={h.id}
                  className="rounded-2xl p-5 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] space-y-3"
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                    <span className="font-semibold" style={{ color: statusColor }}>
                      {statusLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Início {h.createdAt}</span>
                    {h.windowDays && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Janela {h.windowDays}d</span>
                      </>
                    )}
                    {typeof h.initialConfidence === "number" && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Confiança prévia {h.initialConfidence}%</span>
                      </>
                    )}
                  </div>

                  <p className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                    {h.hypothesis}
                  </p>

                  {h.prediction && (
                    <p className="text-xs text-[#4A5568] dark:text-slate-300">
                      <strong className="text-[#162033] dark:text-white">Métrica:</strong>{" "}
                      {h.prediction}
                    </p>
                  )}

                  {obsList.length > 0 && (
                    <div className="rounded-xl p-3.5 bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] space-y-1.5">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                        Diário de campo ({obsList.length})
                      </p>
                      {obsList.map((o, idx) => (
                        <p key={idx} className="text-xs text-[#4A5568] dark:text-slate-300">
                          <span className="font-mono text-[10px] text-[#64748B] mr-1.5">
                            {o.date}
                          </span>
                          {o.text}
                        </p>
                      ))}
                    </div>
                  )}

                  {h.result && (
                    <div className="rounded-xl p-3.5 bg-[#0F766E]/8 dark:bg-[#2DD4BF]/10 border border-[#0F766E]/25 text-xs text-[#162033] dark:text-slate-200 leading-relaxed">
                      <strong className="font-semibold inline-flex items-center gap-1 mr-1">
                        <Scale className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                        Conclusão N=1:
                      </strong>
                      {h.result}
                    </div>
                  )}

                  {h.status === "testing" && (
                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setObsTargetId(obsTargetId === h.id ? null : h.id)
                        }
                        className="min-h-[38px] px-3.5 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <MessageSquarePlus className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                        Anotar observação
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setVerdictInput({ id: h.id, type: "confirmed" })
                        }
                        className="min-h-[38px] px-3.5 rounded-xl bg-[#0F766E]/10 text-[#0F766E] dark:text-[#2DD4BF] text-xs font-semibold cursor-pointer"
                      >
                        Confirmada (+10 IFT)
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setVerdictInput({ id: h.id, type: "refuted" })
                        }
                        className="min-h-[38px] px-3.5 rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] dark:text-violet-300 text-xs font-semibold cursor-pointer inline-flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        Refutada · Aprendi (+10 IFT)
                      </button>
                    </div>
                  )}

                  {obsTargetId === h.id && (
                    <div className="pt-2 flex flex-col sm:flex-row gap-2">
                      <input
                        value={obsText}
                        onChange={(e) => setObsText(e.target.value)}
                        placeholder="O que observou hoje na métrica definida?"
                        className="flex-1 min-h-[40px] px-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-xs outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => addObservation(h.id)}
                        className="min-h-[40px] px-4 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold cursor-pointer"
                      >
                        Salvar nota
                      </button>
                    </div>
                  )}

                  {verdictInput?.id === h.id && (
                    <div className="pt-2 space-y-2">
                      <textarea
                        value={verdictText}
                        onChange={(e) => setVerdictText(e.target.value)}
                        rows={2}
                        placeholder={
                          verdictInput.type === "confirmed"
                            ? "Quais evidências sustentaram a hipótese?"
                            : "Excelente rigor científico! O que você descobriu ao refutar a previsão inicial?"
                        }
                        className="w-full p-3 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-xs resize-none outline-none"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            concludeExperiment(h.id, verdictInput.type, verdictText)
                          }
                          className="min-h-[38px] px-4 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold cursor-pointer"
                        >
                          Registrar conclusão
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setVerdictInput(null);
                            setVerdictText("");
                          }}
                          className="min-h-[38px] px-3.5 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] text-xs cursor-pointer"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </LabShell>
  );
};

export default HypothesisToolPage;
