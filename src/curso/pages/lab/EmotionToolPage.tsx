import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

type QuadrantId = "high-pos" | "low-pos" | "high-neg" | "low-neg";

interface GranularEmotion {
  readonly label: string;
  readonly quadrant: QuadrantId;
  readonly valence: number; // 1..5
  readonly energy: number; // 1..5
}

const QUADRANTS: Record<
  QuadrantId,
  {
    title: string;
    axesLabel: string;
    color: string;
    actionTitle: string;
    actionBody: string;
    actionHref: string;
    actionCta: string;
  }
> = {
  "high-pos": {
    title: "Alta Energia · Positiva",
    axesLabel: "Valência positiva + Ativação alta",
    color: "#D97706",
    actionTitle: "Canalize em Flow ou Compartilhe",
    actionBody:
      "Ótima janela para criar, estudar um tema desafiador ou registrar o porquê no Diário de Gratidão.",
    actionHref: "/ciencia-da-felicidade/lab/gratidao",
    actionCta: "Registrar no Diário",
  },
  "low-pos": {
    title: "Calma · Restauradora",
    axesLabel: "Valência positiva + Ativação baixa",
    color: "#0F766E",
    actionTitle: "Prolongue com Savoring (90s)",
    actionBody:
      "Estado ideal de consolidação. Respire devagar e saboreie os detalhes sensoriais deste momento.",
    actionHref: "/ciencia-da-felicidade/lab/roda-da-vida",
    actionCta: "Revisar Roda da Vida",
  },
  "high-neg": {
    title: "Tensão · Alerta",
    axesLabel: "Valência negativa + Ativação alta",
    color: "#EA580C",
    actionTitle: "Desacelere o sistema autônomo primeiro",
    actionBody:
      "Antes de decidir ou responder mensagens, faça 3 ciclos de Suspiro Fisiológico para reduzir hiperativação.",
    actionHref: "/ciencia-da-felicidade/lab/respiracao",
    actionCta: "Abrir Respiração",
  },
  "low-neg": {
    title: "Baixa Energia · Recolhimento",
    axesLabel: "Valência negativa + Ativação baixa",
    color: "#0284C7",
    actionTitle: "Micro-passo gentil e conexão segura",
    actionBody:
      "Evite cobrança excessiva. Escolha 1 micro-ação mínima (água, luz natural ou mensagem para alguém de confiança).",
    actionHref: "/ciencia-da-felicidade/lab/missoes",
    actionCta: "Ver micro-conexões",
  },
};

const EMOTIONS_16: readonly GranularEmotion[] = [
  // Alta Energia Positiva
  { label: "Entusiasmo", quadrant: "high-pos", valence: 5, energy: 5 },
  { label: "Curiosidade", quadrant: "high-pos", valence: 4, energy: 4 },
  { label: "Inspiração", quadrant: "high-pos", valence: 5, energy: 4 },
  { label: "Orgulho", quadrant: "high-pos", valence: 4, energy: 4 },
  // Calma Restauradora
  { label: "Serenidade", quadrant: "low-pos", valence: 5, energy: 2 },
  { label: "Gratidão", quadrant: "low-pos", valence: 5, energy: 2 },
  { label: "Alívio", quadrant: "low-pos", valence: 4, energy: 2 },
  { label: "Segurança", quadrant: "low-pos", valence: 4, energy: 1 },
  // Tensão / Alerta
  { label: "Ansiedade", quadrant: "high-neg", valence: 2, energy: 5 },
  { label: "Sobrecarga", quadrant: "high-neg", valence: 2, energy: 4 },
  { label: "Irritação", quadrant: "high-neg", valence: 1, energy: 5 },
  { label: "Apreensão", quadrant: "high-neg", valence: 2, energy: 4 },
  // Baixa Energia / Recolhimento
  { label: "Cansaço", quadrant: "low-neg", valence: 2, energy: 1 },
  { label: "Desânimo", quadrant: "low-neg", valence: 1, energy: 1 },
  { label: "Tristeza", quadrant: "low-neg", valence: 1, energy: 2 },
  { label: "Solidão", quadrant: "low-neg", valence: 1, energy: 1 },
];

interface EmotionEntry {
  readonly emotion: string;
  readonly quadrant?: QuadrantId;
  readonly value: number; // valence 1..5
  readonly energy?: number; // 1..5
  readonly intensity?: number; // 1..5
  readonly note: string;
  readonly date: string;
  readonly time: string;
}

const KEY = "lab-emotions";

function readEntries(): EmotionEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? (parsed as EmotionEntry[]) : [];
  } catch {
    return [];
  }
}

const EmotionToolPage = () => {
  const tool = getTool("emotions")!;
  const { award } = useLabProgress();

  const [entries, setEntries] = useState<EmotionEntry[]>(() => readEntries());
  const [picked, setPicked] = useState<GranularEmotion | null>(null);
  const [intensity, setIntensity] = useState<number>(3);
  const [note, setNote] = useState("");
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors
    }
  }, [entries]);

  const save = () => {
    if (!picked) return;
    const entry: EmotionEntry = {
      emotion: picked.label,
      quadrant: picked.quadrant,
      value: picked.valence,
      energy: picked.energy,
      intensity,
      note: note.trim(),
      date: new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    };
    setEntries((prev) => [entry, ...prev]);

    const granted = award("emotions", tool.baseXp, {
      reason: `Rotulação afetiva · ${picked.label}`,
      maxPerDay: 3,
    });

    setSavedFeedback(
      granted
        ? `${picked.label} registrada (+${tool.baseXp} IFT)`
        : `${picked.label} registrada no histórico (teto diário de 3 check-ins pontuados atingido hoje)`,
    );
    setNote("");
    setTimeout(() => setSavedFeedback(null), 3500);
  };

  const today = new Date().toISOString().split("T")[0];
  const todayEntries = entries.filter((e) => e.date === today);
  const last7 = entries.filter(
    (e) => (Date.now() - new Date(e.date).getTime()) / 86400000 < 7,
  );
  const avgValence = last7.length
    ? (last7.reduce((a, e) => a + e.value, 0) / last7.length).toFixed(1)
    : "—";
  const avgEnergy = last7.length
    ? (last7.reduce((a, e) => a + (e.energy ?? 3), 0) / last7.length).toFixed(1)
    : "—";

  const days = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const ds = d.toISOString().split("T")[0];
        const de = entries.filter((e) => e.date === ds);
        const avgV = de.length ? de.reduce((s, e) => s + e.value, 0) / de.length : 0;
        const avgE = de.length ? de.reduce((s, e) => s + (e.energy ?? 3), 0) / de.length : 0;
        return {
          label: d.toLocaleDateString("pt-BR", { weekday: "short" }).slice(0, 3),
          avgV,
          avgE,
        };
      }),
    [entries],
  );

  const quadrantCounts = useMemo(() => {
    const counts: Record<QuadrantId, number> = {
      "high-pos": 0,
      "low-pos": 0,
      "high-neg": 0,
      "low-neg": 0,
    };
    for (const e of last7) {
      if (e.quadrant && counts[e.quadrant] !== undefined) {
        counts[e.quadrant] += 1;
      }
    }
    return counts;
  }, [last7]);

  const activeQuadrantInfo = picked ? QUADRANTS[picked.quadrant] : null;

  return (
    <LabShell
      toolId="emotions"
      title={tool.name}
      subtitle={tool.description}
      badge="Reflexão"
      sessionInsight={
        last7.length > 0
          ? `Últimos 7 dias: valência média ${avgValence}/5 · energia média ${avgEnergy}/5 (${last7.length} check-ins).`
          : undefined
      }
      alegriaPrompt={
        picked
          ? `AlegrIA, registrei a emoção "${picked.label}" (${QUADRANTS[picked.quadrant].title}, intensidade ${intensity}/5) no Termômetro Emocional. Que micro-regulação prática baseada em evidências você sugere agora?`
          : undefined
      }
    >
      {/* KPI Summary */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <TrendingUp className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {avgValence}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Valência 7d</p>
        </div>
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <Sparkles className="w-5 h-5 text-[#D97706] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {avgEnergy}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Energia 7d</p>
        </div>
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <Calendar className="w-5 h-5 text-[#0284C7] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {todayEntries.length}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Check-ins hoje</p>
        </div>
      </div>

      {/* True 2D Russell Circumplex Matrix (Valence × Activation/Energy) */}
      <div className="rounded-2xl p-5 sm:p-6 mb-6 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
              Circumplexo 2D de Russell · Granularidade Emocional (16 rótulos)
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white mt-0.5">
              Escolha o rótulo mais preciso para o seu estado agora
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
            Eixo vertical: Energia · Horizontal: Valência
          </span>
        </div>

        {/* 2x2 Quadrant Grid: Top = High Energy, Bottom = Low Energy; Left = Negative, Right = Positive */}
        <div className="grid md:grid-cols-2 gap-4">
          {(["high-neg", "high-pos", "low-neg", "low-pos"] as const).map((qId) => {
            const q = QUADRANTS[qId];
            const qEmotions = EMOTIONS_16.filter((e) => e.quadrant === qId);
            return (
              <div
                key={qId}
                className="rounded-2xl p-4 border border-[#E6E0D3] dark:border-[#252E42] bg-[#FAF7F2]/70 dark:bg-[#0F1420]/70 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: q.color }}
                    >
                      {q.title}
                    </p>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400">{q.axesLabel}</p>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-400">
                    {quadrantCounts[qId]}× (7d)
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {qEmotions.map((em) => {
                    const selected = picked?.label === em.label;
                    return (
                      <button
                        key={em.label}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setPicked(em)}
                        className={`min-h-[42px] px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          selected
                            ? "text-white border-transparent"
                            : "bg-white dark:bg-[#161C29] border-[#E6E0D3] dark:border-[#252E42] text-[#162033] dark:text-white hover:border-[#0F766E]/60"
                        }`}
                        style={selected ? { backgroundColor: q.color } : undefined}
                      >
                        {em.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Affect Labeling Intensity + Note + Instant Contextual Recommendation */}
        <AnimatePresence>
          {picked && activeQuadrantInfo && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pt-4 border-t border-[#ECE6DA] dark:border-[#252E42] grid lg:grid-cols-12 gap-5"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="emotion-intensity"
                    className="text-xs font-semibold text-[#162033] dark:text-white"
                  >
                    Intensidade de <span style={{ color: activeQuadrantInfo.color }}>{picked.label}</span>
                  </label>
                  <span className="font-mono text-xs font-bold tabular-nums text-[#162033] dark:text-white">
                    {intensity}/5
                  </span>
                </div>
                <input
                  id="emotion-intensity"
                  type="range"
                  min={1}
                  max={5}
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full h-2 rounded-full cursor-pointer"
                  style={{ accentColor: activeQuadrantInfo.color }}
                />

                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="Qual gatilho, contexto ou pensamento acompanhou essa emoção? (opcional)"
                  className="w-full p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-sm resize-none outline-none focus:ring-2 focus:ring-[#0F766E]/30"
                />

                <button
                  type="button"
                  onClick={save}
                  className="w-full min-h-[44px] rounded-xl text-white font-semibold text-sm cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: activeQuadrantInfo.color }}
                >
                  Registrar {picked.label} (+{tool.baseXp} IFT)
                </button>
              </div>

              <div className="lg:col-span-5 rounded-2xl p-4 bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-1"
                    style={{ color: activeQuadrantInfo.color }}
                  >
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    Micro-intervenção sugerida
                  </p>
                  <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white">
                    {activeQuadrantInfo.actionTitle}
                  </h3>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {activeQuadrantInfo.actionBody}
                  </p>
                </div>
                <Link
                  to={activeQuadrantInfo.actionHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                >
                  {activeQuadrantInfo.actionCta}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {savedFeedback && (
          <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            {savedFeedback}
          </p>
        )}
      </div>

      {/* 7-Day Dual Chart (Valence + Energy) */}
      <div className="rounded-2xl p-5 mb-6 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
            Tendência dos últimos 7 dias (Valência & Energia)
          </p>
          <div className="flex items-center gap-4 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#0F766E]" /> Valência
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#F59E0B]" /> Energia
            </span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2 items-end h-32">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="flex items-end gap-1 h-24 w-full justify-center">
                <div
                  className="w-3 sm:w-4 rounded-t-md bg-[#0F766E] transition-all"
                  style={{ height: d.avgV ? `${(d.avgV / 5) * 100}%` : "4px" }}
                  title={`Valência: ${d.avgV.toFixed(1)}/5`}
                />
                <div
                  className="w-3 sm:w-4 rounded-t-md bg-[#F59E0B] transition-all"
                  style={{ height: d.avgE ? `${(d.avgE / 5) * 100}%` : "4px" }}
                  title={`Energia: ${d.avgE.toFixed(1)}/5`}
                />
              </div>
              <span className="font-mono text-[10px] uppercase text-[#64748B] dark:text-slate-400">
                {d.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Entries */}
      {entries.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
            Histórico de check-ins ({entries.length})
          </h2>
          <div className="space-y-2.5">
            {entries.slice(0, 10).map((e, i) => (
              <div
                key={`${e.date}-${e.time}-${i}`}
                className="rounded-xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] flex flex-wrap items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs">
                    <strong className="font-semibold text-[#162033] dark:text-white">
                      {e.emotion}
                    </strong>
                    <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                      · Valência {e.value}/5 · Energia {e.energy ?? 3}/5
                      {e.intensity ? ` · Intensidade ${e.intensity}/5` : ""}
                    </span>
                  </div>
                  {e.note && (
                    <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {e.note}
                    </p>
                  )}
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-400">
                  {e.date} {e.time}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </LabShell>
  );
};

export default EmotionToolPage;
