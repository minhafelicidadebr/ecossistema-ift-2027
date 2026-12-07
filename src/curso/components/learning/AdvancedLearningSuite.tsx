import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Brain, Sparkles, CheckCircle2, AlertTriangle, Calendar, Lightbulb, Target, Eye, ChevronRight, RotateCw, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { resolveEvidences, resolveFlashcards } from "@/curso/data/contentResolver";

/**
 * AdvancedLearningSuite — 3 ferramentas de aprendizagem com base científica:
 *
 * 1. Modo Feynman (Active Recall + Teach-back)
 *    └─ Bjork (1994) — Desirable Difficulty; Karpicke & Roediger (2008) — Testing Effect
 *    └─ Anti-hallucination: rubrica + citações ancoradas em evidences do módulo (sem invenção)
 *
 * 2. Curva de Esquecimento (SRS-Lite, Ebbinghaus)
 *    └─ Ebbinghaus (1885); Cepeda et al. (2008) — Spaced Practice
 *    └─ Intervalos: 1d → 3d → 7d → 16d → 35d. Persistência local por módulo.
 *
 * 3. Diário Metacognitivo (3 fases — Planejar / Monitorar / Avaliar)
 *    └─ Schraw & Dennison (1994) — MAI; Flavell (1979)
 */

interface Props {
  moduleId: string;
  axisAccent?: string;
}

type Tab = "feynman" | "srs" | "meta";

const TABS: { id: Tab; label: string; icon: LucideIcon; sub: string }[] = [
  { id: "feynman", label: "Modo Feynman", icon: Brain, sub: "Ensine para aprender" },
  { id: "srs", label: "Curva de Esquecimento", icon: Calendar, sub: "Revisão espaçada" },
  { id: "meta", label: "Diário Metacognitivo", icon: Eye, sub: "Pensar sobre pensar" },
];

const SRS_INTERVALS_DAYS = [1, 3, 7, 16, 35];

const AdvancedLearningSuite = ({ moduleId, axisAccent = "hsl(18 95% 52%)" }: Props) => {
  const [tab, setTab] = useState<Tab>("feynman");

  return (
    <section
      aria-labelledby={`adv-suite-${moduleId}`}
      className="relative rounded-3xl border border-border bg-card/70 backdrop-blur p-5 md:p-7 mb-6 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-25 blur-3xl"
        style={{ background: axisAccent }}
      />

      <header className="flex items-start gap-3 mb-5">
        <div
          className="h-11 w-11 rounded-2xl flex items-center justify-center text-white shadow-md flex-shrink-0"
          style={{ background: axisAccent }}
        >
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.18em] font-heading font-bold text-muted-foreground">
            Aprendizagem Avançada · Ciência Aplicada
          </p>
          <h3 id={`adv-suite-${moduleId}`} className="font-heading font-bold text-lg md:text-xl leading-tight">
            3 ferramentas para fixar, revisar e refletir
          </h3>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            Feynman + Espaçamento de Ebbinghaus + Metacognição (Schraw & Dennison)
          </p>
        </div>
      </header>

      <div role="tablist" aria-label="Ferramentas avançadas" className="grid grid-cols-3 gap-2 mb-5">
        {TABS.map(t => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className="group relative rounded-2xl p-3 text-left transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              style={{
                background: active ? axisAccent : "hsl(var(--muted))",
                color: active ? "white" : "hsl(var(--foreground))",
                borderColor: active ? axisAccent : "hsl(var(--border))",
              }}
            >
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 flex-shrink-0" />
                <span className="font-heading font-bold text-xs md:text-sm truncate">{t.label}</span>
              </div>
              <p className="text-[10px] md:text-[11px] opacity-80 mt-1 truncate">{t.sub}</p>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22 }}
        >
          {tab === "feynman" && <FeynmanMode moduleId={moduleId} accent={axisAccent} />}
          {tab === "srs" && <SpacedRepetition moduleId={moduleId} accent={axisAccent} />}
          {tab === "meta" && <MetacognitiveJournal moduleId={moduleId} accent={axisAccent} />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

/* ────────────────────────────── 1. Feynman Mode ─────────────────────────────── */
const FeynmanMode = ({ moduleId, accent }: { moduleId: string; accent: string }) => {
  const evidences = useMemo(() => resolveEvidences(moduleId).slice(0, 3), [moduleId]);
  const concept = evidences[0]?.title ?? "Conceito-chave do módulo";
  const [explanation, setExplanation] = useState("");
  const [analyzed, setAnalyzed] = useState(false);

  const metrics = useMemo(() => {
    const text = explanation.trim();
    if (!text) return null;
    const words = text.split(/\s+/).filter(Boolean);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgWordsPerSentence = sentences.length ? words.length / sentences.length : 0;
    const simpleVocab = words.filter(w => w.length <= 6).length / Math.max(1, words.length);
    const hasAnalogy = /como|igual|parece|imagine|tal qual|assim como/i.test(text);
    const hasExample = /exemplo|por exemplo|caso|situação/i.test(text);
    // Anti-hallucination: anchor only to sources actually present in module evidences
    const groundedTerms = evidences.flatMap(e => (e.title + " " + (e.detail || "")).toLowerCase().split(/\W+/)).filter(w => w.length > 4);
    const matched = words.filter(w => groundedTerms.includes(w.toLowerCase())).length;
    const grounding = Math.min(100, Math.round((matched / Math.max(6, words.length)) * 100));
    const clarity = Math.round(Math.max(0, 100 - Math.abs(avgWordsPerSentence - 14) * 5));
    const simplicity = Math.round(simpleVocab * 100);
    return {
      clarity,
      simplicity,
      grounding,
      hasAnalogy,
      hasExample,
      words: words.length,
      score: Math.round((clarity * 0.3 + simplicity * 0.25 + grounding * 0.35 + (hasAnalogy ? 5 : 0) + (hasExample ? 5 : 0))),
    };
  }, [explanation, evidences]);

  return (
    <div className="grid md:grid-cols-2 gap-5">
      <div>
        <div className="rounded-2xl border border-border bg-background p-4 mb-3">
          <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-muted-foreground mb-1">Conceito a explicar</p>
          <h4 className="font-heading font-bold text-base leading-snug">{concept}</h4>
          <p className="text-xs text-muted-foreground mt-1">
            Explique como se contasse a uma criança de 12 anos. Use analogias e exemplos do dia a dia.
          </p>
        </div>
        <label htmlFor={`feynman-${moduleId}`} className="sr-only">Sua explicação</label>
        <textarea
          id={`feynman-${moduleId}`}
          value={explanation}
          onChange={e => { setExplanation(e.target.value); setAnalyzed(false); }}
          placeholder="Comece com: 'Imagine que…' ou 'É como quando…'"
          className="w-full min-h-[180px] p-3 rounded-xl border border-border bg-background text-sm font-body outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        />
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span>{explanation.trim().split(/\s+/).filter(Boolean).length} palavras · ideal 80–200</span>
          <Button
            size="sm"
            onClick={() => setAnalyzed(true)}
            disabled={explanation.trim().split(/\s+/).filter(Boolean).length < 20}
            className="rounded-full font-heading text-xs"
            style={{ background: accent, color: "white" }}
          >
            Analisar explicação
          </Button>
        </div>
      </div>

      <div>
        <div className="rounded-2xl border border-border bg-background p-4 h-full">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-4 w-4" style={{ color: accent }} />
            <h5 className="font-heading font-bold text-sm">Rubrica científica</h5>
          </div>
          {!analyzed || !metrics ? (
            <div className="text-xs text-muted-foreground space-y-2">
              <p>A análise avalia 5 dimensões baseadas em <strong>Karpicke &amp; Roediger (2008)</strong> sobre testing effect e <strong>Bjork (1994)</strong> sobre desirable difficulty:</p>
              <ul className="space-y-1 list-disc pl-4">
                <li>Clareza (estrutura das frases)</li>
                <li>Simplicidade do vocabulário</li>
                <li>Ancoragem nas fontes do módulo (anti-alucinação)</li>
                <li>Uso de analogia</li>
                <li>Uso de exemplo</li>
              </ul>
            </div>
          ) : (
            <div className="space-y-3">
              <ScoreBar label="Clareza" value={metrics.clarity} accent={accent} />
              <ScoreBar label="Simplicidade" value={metrics.simplicity} accent={accent} />
              <ScoreBar label="Ancoragem na fonte" value={metrics.grounding} accent={accent} />
              <div className="flex gap-2 text-[11px]">
                <Badge ok={metrics.hasAnalogy} label="Analogia" />
                <Badge ok={metrics.hasExample} label="Exemplo" />
              </div>
              <div className="pt-2 border-t border-border">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-display font-bold" style={{ color: accent }}>{metrics.score}</span>
                  <span className="text-xs text-muted-foreground">/100</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  {metrics.grounding < 30
                    ? "⚠️ Baixa ancoragem nas fontes do módulo. Releia as evidências antes de explicar."
                    : metrics.score < 60
                      ? "Bom começo — adicione analogias e simplifique o vocabulário."
                      : "Excelente. Você passou no teste de Feynman."}
                </p>
              </div>
              {evidences.length > 0 && (
                <div className="pt-2 border-t border-border">
                  <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-muted-foreground mb-1">Fontes auditáveis</p>
                  <ul className="space-y-1">
                    {evidences.map(e => (
                      <li key={e.title} className="text-[11px] text-muted-foreground flex items-start gap-1">
                        <BookOpen className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span><strong>{e.source}</strong> — {e.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ScoreBar = ({ label, value, accent }: { label: string; value: number; accent: string }) => (
  <div>
    <div className="flex items-center justify-between text-[11px] mb-1">
      <span className="font-heading font-semibold">{label}</span>
      <span className="font-mono">{value}%</span>
    </div>
    <div className="h-2 rounded-full bg-muted overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ background: accent }}
      />
    </div>
  </div>
);

const Badge = ({ ok, label }: { ok: boolean; label: string }) => (
  <span
    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-heading font-bold"
    style={{
      background: ok ? "hsl(var(--primary) / 0.12)" : "hsl(var(--muted))",
      color: ok ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
    }}
  >
    {ok ? <CheckCircle2 className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
    {label}
  </span>
);

/* ────────────────────────── 2. Spaced Repetition (SRS) ─────────────────────── */
interface SrsCard {
  id: string;
  front: string;
  back: string;
  step: number;
  nextReview: number; // ms
  easiness: number;
}

const srsKey = (moduleId: string) => `ift_srs_${moduleId}`;

const SpacedRepetition = ({ moduleId, accent }: { moduleId: string; accent: string }) => {
  const flashcards = useMemo(() => resolveFlashcards(moduleId).slice(0, 8), [moduleId]);
  const [deck, setDeck] = useState<SrsCard[]>([]);
  const [idx, setIdx] = useState(0);
  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(srsKey(moduleId));
    if (raw) {
      try {
        setDeck(JSON.parse(raw));
        return;
      } catch {
        // Ignore corrupted SRS state
      }
    }
    const initial: SrsCard[] = flashcards.map((c, i: number) => {
      const rec = c as unknown as Record<string, string | undefined>;
      return {
        id: rec.id ?? `${moduleId}-card-${i}`,
        front: rec.front ?? rec.question ?? rec.term ?? `Card ${i + 1}`,
        back: rec.back ?? rec.answer ?? rec.definition ?? "—",
        step: 0,
        nextReview: Date.now(),
        easiness: 2.5,
      };
    });
    setDeck(initial);
  }, [moduleId, flashcards]);

  const persist = (next: SrsCard[]) => {
    setDeck(next);
    localStorage.setItem(srsKey(moduleId), JSON.stringify(next));
  };

  const dueCards = useMemo(() => deck.filter(c => c.nextReview <= Date.now()), [deck]);
  const card = dueCards[idx % Math.max(1, dueCards.length)];

  const grade = (quality: 0 | 1 | 2 | 3) => {
    if (!card) return;
    const newStep = quality === 0 ? 0 : Math.min(card.step + 1, SRS_INTERVALS_DAYS.length - 1);
    const days = SRS_INTERVALS_DAYS[newStep];
    const updated = deck.map(c =>
      c.id === card.id
        ? { ...c, step: newStep, nextReview: Date.now() + days * 86400_000, easiness: Math.max(1.3, c.easiness + (quality - 1) * 0.15) }
        : c
    );
    persist(updated);
    setShowBack(false);
    setIdx(i => i + 1);
  };

  const totalReviewed = deck.filter(c => c.step > 0).length;
  const mastery = deck.length ? Math.round((deck.reduce((s, c) => s + c.step, 0) / (deck.length * (SRS_INTERVALS_DAYS.length - 1))) * 100) : 0;

  if (!deck.length) {
    return <div className="text-sm text-muted-foreground text-center py-8">Nenhum flashcard disponível para este módulo ainda.</div>;
  }

  return (
    <div className="grid md:grid-cols-[1fr_280px] gap-5">
      <div>
        {dueCards.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-background p-8 text-center">
            <CheckCircle2 className="h-8 w-8 mx-auto mb-2" style={{ color: accent }} />
            <h4 className="font-heading font-bold">Revisões em dia 🎯</h4>
            <p className="text-xs text-muted-foreground mt-1">
              Próxima revisão: {new Date(Math.min(...deck.map(c => c.nextReview))).toLocaleDateString("pt-BR")}
            </p>
          </div>
        ) : (
          <div
            className="rounded-2xl border-2 p-5 min-h-[220px] flex flex-col cursor-pointer select-none"
            style={{ borderColor: accent }}
            onClick={() => setShowBack(s => !s)}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-muted-foreground">
                {showBack ? "Verso" : "Frente"} · Card {(idx % dueCards.length) + 1}/{dueCards.length}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">passo {card.step + 1}/{SRS_INTERVALS_DAYS.length}</span>
            </div>
            <p className="font-heading font-bold text-base md:text-lg flex-1 flex items-center justify-center text-center px-2">
              {showBack ? card.back : card.front}
            </p>
            <p className="text-[11px] text-center text-muted-foreground mt-3">Toque para virar</p>
          </div>
        )}

        {dueCards.length > 0 && showBack && (
          <div className="grid grid-cols-4 gap-2 mt-3">
            <Button size="sm" variant="outline" onClick={() => grade(0)} className="rounded-full text-xs">😣 Errei</Button>
            <Button size="sm" variant="outline" onClick={() => grade(1)} className="rounded-full text-xs">🤔 Difícil</Button>
            <Button size="sm" variant="outline" onClick={() => grade(2)} className="rounded-full text-xs">🙂 Bom</Button>
            <Button size="sm" onClick={() => grade(3)} className="rounded-full text-xs text-white" style={{ background: accent }}>✨ Fácil</Button>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl border border-border bg-background p-4">
          <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-muted-foreground mb-2">Domínio do módulo</p>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-3xl font-display font-bold" style={{ color: accent }}>{mastery}</span>
            <span className="text-xs text-muted-foreground">%</span>
          </div>
          <Progress value={mastery} className="h-1.5" />
          <p className="text-[11px] text-muted-foreground mt-2">{totalReviewed}/{deck.length} cards em rotação</p>
        </div>
        <div className="rounded-2xl border border-border bg-muted/40 p-4">
          <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-muted-foreground mb-2">Intervalos (dias)</p>
          <div className="flex gap-1 flex-wrap">
            {SRS_INTERVALS_DAYS.map((d, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-background border border-border font-mono">{d}d</span>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground mt-2">Curva de Ebbinghaus (1885) · Cepeda et al. (2008)</p>
        </div>
        <button
          onClick={() => { localStorage.removeItem(srsKey(moduleId)); setDeck([]); setIdx(0); }}
          className="text-[11px] text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
        >
          <RotateCw className="h-3 w-3" /> Resetar progresso deste módulo
        </button>
      </div>
    </div>
  );
};

/* ────────────────────────── 3. Metacognitive Journal ───────────────────────── */
interface MetaEntry {
  date: number;
  planning: string;
  monitoring: string;
  evaluation: string;
  confidence: number;
}

const metaKey = (moduleId: string) => `ift_meta_${moduleId}`;

const PROMPTS: { id: keyof Omit<MetaEntry, "date" | "confidence">; phase: string; q: string; hint: string; icon: LucideIcon }[] = [
  { id: "planning", phase: "Planejar", q: "O que pretendo aprender com este módulo e por quê?", hint: "Defina 1 objetivo concreto e mensurável.", icon: Target },
  { id: "monitoring", phase: "Monitorar", q: "Onde encontrei mais dificuldade e como reagi?", hint: "Nomear a confusão é o primeiro passo para superá-la.", icon: Eye },
  { id: "evaluation", phase: "Avaliar", q: "Como aplicarei isso na próxima semana?", hint: "Conecte o conhecimento a uma ação observável.", icon: CheckCircle2 },
];

const MetacognitiveJournal = ({ moduleId, accent }: { moduleId: string; accent: string }) => {
  const [step, setStep] = useState(0);
  const [entry, setEntry] = useState<MetaEntry>({ date: Date.now(), planning: "", monitoring: "", evaluation: "", confidence: 50 });
  const [history, setHistory] = useState<MetaEntry[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(metaKey(moduleId));
    if (raw) {
      try {
        setHistory(JSON.parse(raw));
      } catch {
        // Ignore corrupted reflection history
      }
    }
  }, [moduleId]);

  const current = PROMPTS[step];
  const Icon = current.icon;

  const next = () => {
    if (step < PROMPTS.length - 1) setStep(step + 1);
    else {
      const updated = [{ ...entry, date: Date.now() }, ...history].slice(0, 10);
      setHistory(updated);
      localStorage.setItem(metaKey(moduleId), JSON.stringify(updated));
      setDone(true);
    }
  };

  const reset = () => {
    setEntry({ date: Date.now(), planning: "", monitoring: "", evaluation: "", confidence: 50 });
    setStep(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-border bg-background p-5 text-center">
          <CheckCircle2 className="h-8 w-8 mx-auto mb-2" style={{ color: accent }} />
          <h4 className="font-heading font-bold">Reflexão registrada</h4>
          <p className="text-xs text-muted-foreground">Schraw &amp; Dennison (1994) — Metacognitive Awareness Inventory</p>
          <Button size="sm" onClick={reset} className="rounded-full mt-3 text-white" style={{ background: accent }}>Nova reflexão</Button>
        </div>
        {history.length > 0 && (
          <div>
            <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-muted-foreground mb-2">Suas últimas reflexões</p>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {history.slice(0, 5).map((h, i) => (
                <div key={i} className="rounded-xl border border-border bg-background p-3 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-muted-foreground">{new Date(h.date).toLocaleDateString("pt-BR")}</span>
                    <span className="font-mono font-bold" style={{ color: accent }}>conf. {h.confidence}%</span>
                  </div>
                  <p className="line-clamp-2"><strong>Planejei:</strong> {h.planning}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        {PROMPTS.map((p, i) => (
          <div key={p.id} className="flex-1 h-1.5 rounded-full" style={{ background: i <= step ? accent : "hsl(var(--muted))" }} />
        ))}
      </div>
      <div className="rounded-2xl border border-border bg-background p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-8 w-8 rounded-xl flex items-center justify-center text-white" style={{ background: accent }}>
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-muted-foreground">Fase {step + 1} de 3 · {current.phase}</p>
            <h4 className="font-heading font-bold text-sm md:text-base">{current.q}</h4>
          </div>
        </div>
        <textarea
          value={entry[current.id]}
          onChange={e => setEntry({ ...entry, [current.id]: e.target.value })}
          placeholder={current.hint}
          className="w-full min-h-[120px] p-3 rounded-xl border border-border bg-background text-sm font-body outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        />
        {step === PROMPTS.length - 1 && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] mb-2">
              <span className="font-heading font-semibold">Quão confiante você está no domínio deste módulo?</span>
              <span className="font-mono font-bold" style={{ color: accent }}>{entry.confidence}%</span>
            </div>
            <Slider
              value={[entry.confidence]}
              onValueChange={v => setEntry({ ...entry, confidence: v[0] })}
              min={0} max={100} step={5}
            />
          </div>
        )}
        <div className="flex justify-between mt-4">
          <Button size="sm" variant="ghost" onClick={() => step > 0 && setStep(step - 1)} disabled={step === 0} className="text-xs">Voltar</Button>
          <Button
            size="sm"
            onClick={next}
            disabled={entry[current.id].trim().length < 8}
            className="rounded-full text-xs text-white gap-1"
            style={{ background: accent }}
          >
            {step < PROMPTS.length - 1 ? "Próxima fase" : "Concluir reflexão"}
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdvancedLearningSuite;
