import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  FlaskConical,
  GitBranch,
  Lightbulb,
  MessageSquare,
  NotebookPen,
  ShieldCheck,
  Table2,
  Target,
  UserCheck,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { ModuleContent } from "@/curso/data/axis1Content";

interface GenericModuleContentCardProps {
  modules: ModuleContent[];
  selectedModule: number;
  accentColor?: string;
  gradientColors?: string;
  axisNumber?: number;
  onSelectModule?: (idx: number) => void;
  onStartNextDynamic?: (dynamicId: string) => void;
  onAskAlegria?: (prompt: string) => void;
  onOpenFacilitator?: () => void;
}

const MODULE_NOTES_STORAGE_KEY = "mf_module_notes_v1";

function loadAllModuleNotes(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(MODULE_NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveModuleNote(moduleId: string, note: string) {
  if (typeof window === "undefined") return;
  try {
    const all = loadAllModuleNotes();
    all[moduleId] = note;
    window.localStorage.setItem(MODULE_NOTES_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

const parseTimeline = (content: string) => {
  const lines = content.split("\n\n");
  const timelineItems: { name: string; dates: string; description: string }[] = [];
  const textParagraphs: string[] = [];

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("•") || trimmed.startsWith("-")) {
      const match = trimmed.match(/[•-]\s*(.+?)\s*\((.+?)\)\s*[—–-]\s*(.+)/);
      if (match) {
        timelineItems.push({
          name: match[1].replace(/\*\*/g, ""),
          dates: match[2],
          description: match[3],
        });
      } else {
        textParagraphs.push(trimmed.replace(/^[•-]\s*/, ""));
      }
    } else {
      textParagraphs.push(trimmed);
    }
  });

  return { timelineItems, textParagraphs };
};

const renderFormattedText = (text: string) => {
  return text.split(/(\*\*.*?\*\*|\*[^*]+?\*)/g).map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic text-foreground/90">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
};

const GenericModuleContentCard = ({
  modules,
  selectedModule,
  accentColor = "#0F766E",
  axisNumber,
  onSelectModule,
  onStartNextDynamic,
  onAskAlegria,
  onOpenFacilitator,
}: GenericModuleContentCardProps) => {
  const mod = modules[selectedModule];

  const [milestoneView, setMilestoneView] = useState<"table" | "timeline">("table");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [recallOpen, setRecallOpen] = useState(false);
  const [recallDraft, setRecallDraft] = useState("");
  const [recallRevealed, setRecallRevealed] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);

  const moduleId = mod?.id || "";

  // Sync per-module study notes & reset ephemeral states on module change
  useEffect(() => {
    if (!moduleId) return;
    const notes = loadAllModuleNotes();
    setNoteText(notes[moduleId] || "");
    setNoteSaved(false);
    setRecallDraft("");
    setRecallRevealed(false);
    setRecallOpen(false);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [moduleId]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const parsed = useMemo(
    () => (mod ? parseTimeline(mod.content) : { timelineItems: [], textParagraphs: [] }),
    [mod],
  );

  if (!mod) return null;

  const { timelineItems, textParagraphs } = parsed;
  const hasPrev = selectedModule > 0;
  const hasNext = selectedModule < modules.length - 1;
  const prevModule = hasPrev ? modules[selectedModule - 1] : null;
  const nextModule = hasNext ? modules[selectedModule + 1] : null;

  const triggerAskAlegria = (prompt: string) => {
    if (onAskAlegria) {
      onAskAlegria(prompt);
    } else {
      window.dispatchEvent(new CustomEvent("alegria:ask-context", { detail: { prompt } }));
      window.dispatchEvent(new CustomEvent("alegria:focus-chat"));
    }
  };

  const triggerOpenFacilitator = () => {
    if (onOpenFacilitator) {
      onOpenFacilitator();
    } else {
      window.dispatchEvent(
        new CustomEvent("alegria:ask-context", { detail: { openFacilitator: true } }),
      );
      window.dispatchEvent(new CustomEvent("alegria:focus-chat"));
    }
  };

  const handleToggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const spokenSummary = [
      `Módulo ${selectedModule + 1}: ${mod.title}.`,
      mod.subtitle,
      `Síntese-chave: ${mod.keyInsight}.`,
      `Referência científica principal: ${mod.scientist}.`,
    ].join(" ");

    const utterance = new SpeechSynthesisUtterance(spokenSummary);
    utterance.lang = "pt-BR";
    utterance.rate = 1.02;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleNoteChange = (value: string) => {
    setNoteText(value);
    saveModuleNote(mod.id, value);
    setNoteSaved(true);
  };

  const synthesisMatrixRows = [
    {
      dimension: "Conceito Central",
      foundation: mod.subtitle,
      action: "Releia o eixo conceitual e anote 1 exemplo do seu cotidiano.",
    },
    {
      dimension: "Evidência-Âncora",
      foundation: `${mod.scientist} — ${mod.reference}`,
      action: "Explore o estudo original no Explorador de Evidências (+45 IFT).",
    },
    {
      dimension: "Síntese Aplicada",
      foundation: mod.keyInsight,
      action: "Valide sua compreensão no Check de 30s ou no Quiz Adaptativo.",
    },
  ];

  const speechAvailable = typeof window !== "undefined" && "speechSynthesis" in window;

  return (
    <div className="space-y-5">
      <motion.article
        className="rounded-2xl bg-card border border-border overflow-hidden"
        data-module-card
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
        {/* Subtle institutional hairline accent bar */}
        <div
          aria-hidden="true"
          className="h-1 w-full"
          style={{ backgroundColor: accentColor }}
        />

        <div className="p-5 sm:p-7 lg:p-8">
          {/* ─── 1. Editorial Module Header ─── */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 pb-6 border-b border-border">
            <div className="flex items-start gap-3.5 min-w-0 flex-1">
              <div
                className="h-11 w-11 rounded-xl border border-border bg-muted/60 flex items-center justify-center font-mono text-sm font-bold tabular-nums shrink-0 text-foreground"
                aria-hidden="true"
              >
                0{selectedModule + 1}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-1.5">
                  <span className="font-semibold text-foreground">
                    {axisNumber ? `Eixo 0${axisNumber} · ` : ""}Módulo 0{selectedModule + 1} de 0
                    {modules.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    ~30 min
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Fontes Verificadas
                  </span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight text-foreground [text-wrap:balance]">
                  {mod.title}
                </h2>
                <p className="mt-1.5 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                  {mod.subtitle}
                </p>
              </div>
            </div>

            {speechAvailable && (
              <button
                type="button"
                onClick={handleToggleSpeech}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 rounded-xl border text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                  isSpeaking
                    ? "bg-teal-700 text-white border-teal-700 dark:bg-teal-400 dark:text-slate-950 dark:border-teal-400"
                    : "bg-card text-foreground border-border hover:bg-muted"
                }`}
                aria-pressed={isSpeaking}
                title="Ouvir resumo estruturado deste módulo em português"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    Parar áudio
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    Ouvir síntese
                  </>
                )}
              </button>
            )}
          </div>

          {/* ─── 2. Executive Blueprint Strip (3 Spacious Reference Cards) ─── */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="rounded-xl border border-border/80 bg-muted/35 p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1.5">
                <Compass className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.13em]">
                  Conceito Central
                </span>
              </div>
              <p className="text-xs sm:text-[13px] font-medium text-foreground leading-relaxed">
                {mod.subtitle}
              </p>
            </div>

            <div className="rounded-xl border border-border/80 bg-muted/35 p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1.5">
                <FlaskConical className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.13em]">
                  Pesquisador-Âncora
                </span>
              </div>
              <p className="text-xs sm:text-[13px] font-medium text-foreground leading-relaxed">
                {mod.scientist}
              </p>
            </div>

            <div className="rounded-xl border border-border/80 bg-muted/35 p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1.5">
                <Target className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.13em]">
                  Aplicação Prática
                </span>
              </div>
              <p className="text-xs sm:text-[13px] font-medium text-foreground leading-relaxed tabular-nums">
                10 dinâmicas ativas · 4 ciclos pedagógicos
              </p>
            </div>
          </div>

          {/* ─── 3. Core Academic Prose (72ch comfortable wide editorial measure) ─── */}
          <div className="module-content mt-7 space-y-4 max-w-[72ch]">
            {textParagraphs
              .filter((p) => p.length > 0)
              .map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] sm:text-base text-muted-foreground leading-[1.74] whitespace-pre-line"
                >
                  {renderFormattedText(para)}
                </p>
              ))}
          </div>

          {/* ─── 4. Graphic Instructional Table ↔ Timeline Matrix ─── */}
          <section className="mt-8 pt-6 border-t border-border/80" aria-label="Matriz de síntese do módulo">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                  {timelineItems.length > 0
                    ? "Marcos Científicos Estruturados"
                    : "Matriz Instrucional do Módulo"}
                </h3>
              </div>

              {timelineItems.length > 0 && (
                <div
                  className="inline-flex items-center rounded-lg border border-border bg-muted/40 p-0.5"
                  role="group"
                  aria-label="Formato de visualização dos marcos"
                >
                  <button
                    type="button"
                    onClick={() => setMilestoneView("table")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                      milestoneView === "table"
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Table2 className="h-3 w-3" aria-hidden="true" />
                    Tabela
                  </button>
                  <button
                    type="button"
                    onClick={() => setMilestoneView("timeline")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                      milestoneView === "timeline"
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <GitBranch className="h-3 w-3" aria-hidden="true" />
                    Linha do Tempo
                  </button>
                </div>
              )}
            </div>

            {timelineItems.length > 0 ? (
              milestoneView === "table" ? (
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="py-2.5 px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                          Marco / Autor
                        </th>
                        <th className="py-2.5 px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold whitespace-nowrap">
                          Período
                        </th>
                        <th className="py-2.5 px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                          Contribuição Científica
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {timelineItems.map((item, i) => (
                        <tr
                          key={i}
                          className="bg-card hover:bg-muted/30 transition-colors align-top"
                        >
                          <td className="py-3 px-3.5 font-semibold text-foreground whitespace-nowrap">
                            {item.name}
                          </td>
                          <td className="py-3 px-3.5 font-mono text-[11px] tabular-nums text-muted-foreground whitespace-nowrap">
                            {item.dates}
                          </td>
                          <td className="py-3 px-3.5 text-muted-foreground leading-relaxed">
                            {item.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="relative pl-5 space-y-3 border-l border-border max-w-[68ch]">
                  {timelineItems.map((item, i) => (
                    <div
                      key={i}
                      className="relative rounded-xl bg-muted/40 border border-border/70 p-3.5"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -left-[25px] top-4 h-2.5 w-2.5 rounded-full border-2 bg-card"
                        style={{ borderColor: accentColor }}
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-foreground">
                          {item.name}
                        </span>
                        <span className="font-mono text-[11px] font-medium tabular-nums px-2 py-0.5 rounded bg-muted text-muted-foreground">
                          {item.dates}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="py-2.5 px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold whitespace-nowrap">
                        Dimensão
                      </th>
                      <th className="py-2.5 px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                        Fundamento do Módulo
                      </th>
                      <th className="py-2.5 px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold">
                        Ação Recomendada
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {synthesisMatrixRows.map((row) => (
                      <tr
                        key={row.dimension}
                        className="bg-card hover:bg-muted/30 transition-colors align-top"
                      >
                        <td className="py-3 px-3.5 font-semibold text-foreground whitespace-nowrap">
                          {row.dimension}
                        </td>
                        <td className="py-3 px-3.5 text-muted-foreground leading-relaxed">
                          {row.foundation}
                        </td>
                        <td className="py-3 px-3.5 text-foreground/85 leading-relaxed">
                          {row.action}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* ─── 5. Key Insight Callout + Ask-in-Context CTA ─── */}
          <div className="mt-7 rounded-xl border border-border bg-muted/40 p-5">
            <div className="flex items-start gap-3.5">
              <div
                className="h-9 w-9 rounded-lg flex items-center justify-center shrink-0 text-white"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              >
                <Lightbulb className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
                    Síntese-Chave do Módulo
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      triggerAskAlegria(
                        `Quero aprofundar a síntese-chave do módulo "${mod.title}": "${mod.keyInsight}". Dê um exemplo prático e 1 limite científico.`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-[11px] font-semibold text-foreground transition-colors cursor-pointer"
                  >
                    <MessageSquare className="h-3 w-3 text-primary" aria-hidden="true" />
                    Debater com AlegrIA
                  </button>
                </div>
                <p className="text-sm sm:text-[15px] text-foreground/90 leading-relaxed max-w-[66ch]">
                  {mod.keyInsight}
                </p>
              </div>
            </div>
          </div>

          {/* ─── 6. Verified Scientific Evidence Block + Facilitator Bridge ─── */}
          <div className="mt-4 rounded-xl border border-border/80 bg-card p-4">
            <div className="flex items-start gap-3">
              <FlaskConical
                className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-foreground">
                    Evidência Primária · {mod.scientist}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Base Científica Verificada
                  </span>
                </div>
                <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                  {mod.reference}
                </p>
                <div className="mt-3 pt-2.5 border-t border-border/70 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      triggerAskAlegria(
                        `Explique a metodologia, a amostra e os limites críticos da evidência de ${mod.scientist} (${mod.reference}) no módulo "${mod.title}".`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-[11px] font-semibold text-foreground transition-colors cursor-pointer"
                  >
                    <MessageSquare className="h-3 w-3 text-primary" aria-hidden="true" />
                    Explorar estudo com a AlegrIA
                  </button>
                  <button
                    type="button"
                    onClick={triggerOpenFacilitator}
                    className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <UserCheck className="h-3 w-3" aria-hidden="true" />
                    Falar com Facilitador Humano
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ─── 7. Active Recall Check (30s) & Module Study Notes ─── */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* 30s Active Recall */}
            <div className="rounded-xl border border-border bg-muted/25 overflow-hidden">
              <button
                type="button"
                onClick={() => setRecallOpen((v) => !v)}
                className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left hover:bg-muted/50 transition-colors cursor-pointer"
                aria-expanded={recallOpen}
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <BrainCircuit className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
                  Check de Retenção · 30s
                </span>
                {recallOpen ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
                )}
              </button>

              {recallOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-border/70 space-y-2.5">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Sem consultar o texto acima, explique em 1 frase qual é o principal achado de{" "}
                    <strong className="text-foreground">{mod.scientist}</strong> em{" "}
                    <strong className="text-foreground">{mod.title}</strong>:
                  </p>
                  <textarea
                    value={recallDraft}
                    onChange={(e) => setRecallDraft(e.target.value)}
                    rows={2}
                    placeholder="Escreva sua síntese de memória..."
                    className="w-full rounded-lg border border-border bg-card px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRecallRevealed(true)}
                      className="inline-flex items-center gap-1.5 min-h-[32px] px-3 rounded-lg bg-slate-900 text-white dark:bg-primary dark:text-primary-foreground text-[11px] font-semibold cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Comparar com gabarito
                    </button>
                    {recallDraft.trim().length >= 8 && (
                      <button
                        type="button"
                        onClick={() =>
                          triggerAskAlegria(
                            `Avalie minha síntese de evocação ativa sobre "${mod.title}": "${recallDraft.trim()}". O que está preciso e o que posso refinar?`,
                          )
                        }
                        className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-[11px] font-semibold text-foreground cursor-pointer"
                      >
                        <MessageSquare className="h-3 w-3 text-primary" aria-hidden="true" />
                        Validar com AlegrIA
                      </button>
                    )}
                  </div>
                  {recallRevealed && (
                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-2.5 text-xs text-foreground leading-relaxed">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-emerald-700 dark:text-emerald-400 block mb-1">
                        Referência Auditada
                      </span>
                      {mod.keyInsight}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Module Quick Notes (persisted in localStorage) */}
            <div className="rounded-xl border border-border bg-muted/25 overflow-hidden">
              <button
                type="button"
                onClick={() => setNotesOpen((v) => !v)}
                className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left hover:bg-muted/50 transition-colors cursor-pointer"
                aria-expanded={notesOpen}
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <NotebookPen className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                  Caderno do Módulo
                  {noteText.trim().length > 0 && (
                    <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                      · {noteText.trim().length} car.
                    </span>
                  )}
                </span>
                {notesOpen ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
                )}
              </button>

              {notesOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-border/70 space-y-2">
                  <textarea
                    value={noteText}
                    onChange={(e) => handleNoteChange(e.target.value)}
                    rows={3}
                    placeholder="Registre insights, dúvidas ou ideias de aplicação deste módulo (salvo automaticamente neste dispositivo)..."
                    className="w-full rounded-lg border border-border bg-card px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-y"
                  />
                  <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                    <span>{noteSaved ? "Salvo automaticamente." : "Privado no seu navegador."}</span>
                    {noteText.trim().length >= 8 && (
                      <button
                        type="button"
                        onClick={() =>
                          triggerAskAlegria(
                            `Aqui estão minhas anotações do módulo "${mod.title}": "${noteText.trim()}". Ajude-me a transformar isso em 1 ação concreta.`,
                          )
                        }
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline cursor-pointer"
                      >
                        Refinar com AlegrIA
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ─── 8. Direct Editorial Footer Navigation ─── */}
          {(onSelectModule || onStartNextDynamic) && (
            <div className="mt-7 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {onSelectModule && (
                  <button
                    type="button"
                    disabled={!hasPrev}
                    onClick={() => hasPrev && onSelectModule(selectedModule - 1)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl border border-border bg-card hover:bg-muted disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-foreground transition-colors cursor-pointer"
                    title={prevModule ? `Ir para: ${prevModule.title}` : undefined}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Anterior
                  </button>
                )}
                {onSelectModule && (
                  <button
                    type="button"
                    disabled={!hasNext}
                    onClick={() => hasNext && onSelectModule(selectedModule + 1)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl border border-border bg-card hover:bg-muted disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-foreground transition-colors cursor-pointer"
                    title={nextModule ? `Ir para: ${nextModule.title}` : undefined}
                  >
                    Próximo
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {onStartNextDynamic && (
                <button
                  type="button"
                  onClick={() => onStartNextDynamic("adaptive_quiz")}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl text-xs font-semibold text-white transition-opacity hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: accentColor }}
                >
                  Praticar no Quiz Adaptativo
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </motion.article>
    </div>
  );
};

export default GenericModuleContentCard;
