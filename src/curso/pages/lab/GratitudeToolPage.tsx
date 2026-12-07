import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookHeart,
  Calendar,
  CheckCircle2,
  Flame,
  Heart,
  RefreshCw,
  Search,
  Send,
  Shuffle,
  Sparkles,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

const PROMPTS = [
  "Quem fez um gesto concreto por você nos últimos dias que facilitou sua rotina?",
  "Qual momento simples trouxe serenidade ou alívio hoje?",
  "O que no seu corpo ou na sua saúde funcionou silenciosamente bem hoje?",
  "Que aprendizado recente ampliou sua forma de enxergar um desafio?",
  "Que pessoa merece um agradecimento específico que ainda não recebeu?",
  "Qual pequeno detalhe do ambiente hoje merece ser saboreado com calma?",
  "Por qual obstáculo superado recentemente você reconhece seu próprio esforço?",
  "Que conversa ou encontro desta semana nutriu seu pertencimento?",
];

const AFFECT_STATES = [
  { value: 1, label: "Cansado" },
  { value: 2, label: "Tenso" },
  { value: 3, label: "Equilibrado" },
  { value: 4, label: "Sereno" },
  { value: 5, label: "Grato" },
] as const;

interface GratitudeEntry {
  readonly id?: string;
  readonly text: string;
  readonly why?: string;
  readonly prompt: string;
  readonly date: string;
  readonly mood: number;
}

const KEY = "lab-gratitude";

function readEntries(): GratitudeEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? (parsed as GratitudeEntry[]) : [];
  } catch {
    return [];
  }
}

const GratitudeToolPage = () => {
  const tool = getTool("gratitude")!;
  const { award } = useLabProgress();

  const [entries, setEntries] = useState<GratitudeEntry[]>(() => readEntries());
  const [text, setText] = useState("");
  const [why, setWhy] = useState("");
  const [mood, setMood] = useState(4);
  const [promptIdx, setPromptIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [vaultMemory, setVaultMemory] = useState<GratitudeEntry | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  useEffect(() => {
    setPromptIdx(Math.floor(Math.random() * PROMPTS.length));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors
    }
  }, [entries]);

  const today = new Date().toISOString().split("T")[0];
  const todayEntries = entries.filter((e) => e.date === today);

  const streak = useMemo(() => {
    let s = 0;
    const d = new Date();
    while (s < 365) {
      const ds = d.toISOString().split("T")[0];
      if (entries.some((e) => e.date === ds)) {
        s += 1;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return s;
  }, [entries]);

  // Indicador de Especificidade Cognitiva (Seligman 2005: concreto + porquê causal)
  const specificityScore = useMemo(() => {
    const wordsFact = text.trim().split(/\s+/).filter(Boolean).length;
    const wordsWhy = why.trim().split(/\s+/).filter(Boolean).length;
    if (wordsFact >= 6 && wordsWhy >= 4) return { level: "Alta especificidade", pct: 100 };
    if (wordsFact >= 5 || wordsWhy >= 3) return { level: "Boa concretude", pct: 66 };
    if (wordsFact > 0) return { level: "Adicione o porquê causal", pct: 33 };
    return { level: "Aguardando registro", pct: 0 };
  }, [text, why]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter((e) =>
      `${e.text} ${e.why ?? ""} ${e.prompt} ${e.date}`.toLowerCase().includes(q),
    );
  }, [entries, searchQuery]);

  const submit = () => {
    if (!text.trim()) return;
    const newEntry: GratitudeEntry = {
      id: `gr-${Date.now()}`,
      text: text.trim(),
      why: why.trim() || undefined,
      prompt: PROMPTS[promptIdx],
      date: today,
      mood,
    };
    setEntries((prev) => [newEntry, ...prev]);

    const granted = award("gratitude", tool.baseXp, {
      reason: "Registro de gratidão específica",
      maxPerDay: 3,
    });

    setText("");
    setWhy("");
    setPromptIdx((i) => (i + 1) % PROMPTS.length);
    setFeedbackMsg(
      granted
        ? `Gratidão salva no seu Cofre (+${tool.baseXp} IFT)`
        : "Gratidão salva no seu Cofre (teto diário de 3 registros pontuados já alcançado hoje)",
    );
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const drawVaultMemory = () => {
    if (entries.length === 0) return;
    const pick = entries[Math.floor(Math.random() * entries.length)];
    setVaultMemory(pick);
  };

  const affectLabel = (val: number) =>
    AFFECT_STATES.find((a) => a.value === val)?.label ?? "Sereno";

  return (
    <LabShell
      toolId="gratitude"
      title={tool.name}
      subtitle={tool.description}
      badge="Reflexão"
      sessionInsight={
        entries.length > 0
          ? `${entries.length} registros no Cofre de Evidências Positivas · sequência atual de ${streak} ${streak === 1 ? "dia" : "dias"}.`
          : undefined
      }
      alegriaPrompt="AlegrIA, me ajude a aprofundar minha prática de gratidão específica (Fato + Porquê Causal) sem cair no piloto automático."
    >
      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <Flame className="w-5 h-5 text-amber-600 dark:text-amber-400 mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {streak}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Dias seguidos</p>
        </div>
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <Heart className="w-5 h-5 text-[#DB2777] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {todayEntries.length}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">Hoje</p>
        </div>
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-center">
          <Calendar className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] mx-auto mb-1" aria-hidden="true" />
          <p className="font-mono text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
            {entries.length}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">No Cofre</p>
        </div>
      </div>

      {/* Rotating Evidence Prompt */}
      <div className="rounded-2xl p-5 sm:p-6 mb-5 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DB2777] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Prompt Guiado · Seligman (2005)
          </p>
          <p className="font-editorial text-lg sm:text-xl font-semibold text-[#162033] dark:text-white">
            {PROMPTS[promptIdx]}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPromptIdx((i) => (i + 1) % PROMPTS.length)}
          aria-label="Trocar prompt de gratidão"
          className="min-h-[40px] min-w-[40px] rounded-xl border border-[#E6E0D3] dark:border-[#252E42] hover:bg-[#FAF7F2] dark:hover:bg-slate-800 flex items-center justify-center shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
        </button>
      </div>

      {/* Structured 2-Step Journal Card (Fato + Porquê Causal) */}
      <div className="rounded-2xl p-5 sm:p-6 mb-6 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] space-y-5">
        <div className="space-y-2">
          <span className="text-xs font-semibold text-[#162033] dark:text-white block">
            Estado afetivo neste momento
          </span>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42]">
            {AFFECT_STATES.map((a) => {
              const active = mood === a.value;
              return (
                <button
                  key={a.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMood(a.value)}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  {a.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="gratitude-fact"
            className="text-xs font-semibold text-[#162033] dark:text-white block"
          >
            1. O quê aconteceu de concreto?
          </label>
          <textarea
            id="gratitude-fact"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Descreva um fato específico e real de hoje (evite listas genéricas)..."
            rows={3}
            className="w-full p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40 resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="gratitude-why"
            className="text-xs font-semibold text-[#162033] dark:text-white block"
          >
            2. Por que isso aconteceu?{" "}
            <span className="font-normal text-[#64748B] dark:text-slate-400">
              (qual pessoa, escolha ou força tornou isso possível?)
            </span>
          </label>
          <input
            id="gratitude-why"
            value={why}
            onChange={(e) => setWhy(e.target.value)}
            placeholder="Ex.: Porque reservei tempo para conversar com calma / porque minha colega se importou..."
            className="w-full min-h-[44px] px-4 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40"
          />
        </div>

        {/* Specificity meter + Submit */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <div className="space-y-1 flex-1 max-w-xs">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#64748B] dark:text-slate-400">
              <span>Especificidade cognitiva</span>
              <span className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                {specificityScore.level}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[#E6E0D3] dark:bg-[#252E42] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300 bg-[#0F766E] dark:bg-[#2DD4BF]"
                style={{ width: `${specificityScore.pct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={submit}
            disabled={!text.trim()}
            className="min-h-[44px] px-6 rounded-xl bg-[#DB2777] hover:bg-[#BE185D] disabled:opacity-40 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            Registrar gratidão
          </button>
        </div>

        <AnimatePresence>
          {feedbackMsg && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              {feedbackMsg}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Savoring Evidence Vault */}
      {entries.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookHeart className="w-5 h-5 text-[#DB2777]" aria-hidden="true" />
              <h2 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
                Cofre de Evidências Positivas ({entries.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar registros..."
                  className="min-h-[38px] pl-8 pr-3 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-xs outline-none focus:ring-2 focus:ring-[#0F766E]/30"
                />
              </div>

              <button
                type="button"
                onClick={drawVaultMemory}
                className="min-h-[38px] px-3.5 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] bg-white dark:bg-[#161C29] hover:bg-[#FAF7F2] dark:hover:bg-slate-800 text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5 text-[#DB2777]" aria-hidden="true" />
                Relembrar (Savoring)
              </button>
            </div>
          </div>

          <AnimatePresence>
            {vaultMemory && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl p-5 bg-[#08151E] text-white border border-white/15 space-y-2"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#5EEAD4]">
                  <span>Memória sorteada para Savoring · {vaultMemory.date}</span>
                  <button
                    type="button"
                    onClick={() => setVaultMemory(null)}
                    className="text-white/70 hover:text-white cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>
                <p className="font-editorial text-lg text-white leading-snug">
                  “{vaultMemory.text}”
                </p>
                {vaultMemory.why && (
                  <p className="text-xs text-white/80">Porquê causal: {vaultMemory.why}</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-3">
            {filteredEntries.slice(0, 15).map((entry, idx) => (
              <article
                key={entry.id ?? `${entry.date}-${idx}`}
                className="rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] space-y-2"
              >
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                  <span>{entry.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#DB2777]">{affectLabel(entry.mood)}</span>
                </div>
                <p className="text-sm text-[#162033] dark:text-white leading-relaxed">
                  {entry.text}
                </p>
                {entry.why && (
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    <strong className="font-semibold text-[#162033] dark:text-white">
                      Porquê causal:
                    </strong>{" "}
                    {entry.why}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </LabShell>
  );
};

export default GratitudeToolPage;
