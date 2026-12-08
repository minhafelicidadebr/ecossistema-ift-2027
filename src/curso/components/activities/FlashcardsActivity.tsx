import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Brain,
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle2,
  Database,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { resolveFlashcards } from "@/curso/data/contentResolver";
import {
  computeNextSm2Review,
  getModuleRagEnrichment,
  type Sm2CardProgress,
  type Sm2Rating,
} from "@/lib/knowledge";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import { toast } from "sonner";

const CARD_CONFETTI_PARTICLES = [
  { id: 1, x: -118, y: -64, rotate: -38, color: "#00C2CB", size: 9, delay: 0.02 },
  { id: 2, x: -74, y: -92, rotate: 45, color: "#4EAD2B", size: 8, delay: 0.04 },
  { id: 3, x: -20, y: -102, rotate: -22, color: "#FFBD0C", size: 10, delay: 0.03 },
  { id: 4, x: 42, y: -96, rotate: 62, color: "#FEA917", size: 8, delay: 0.05 },
  { id: 5, x: 108, y: -68, rotate: 28, color: "#D71765", size: 9, delay: 0.02 },
  { id: 6, x: 126, y: 12, rotate: -54, color: "#00C2CB", size: 7, delay: 0.06 },
  { id: 7, x: -124, y: 18, rotate: 52, color: "#D71765", size: 7, delay: 0.05 },
  { id: 8, x: 86, y: 74, rotate: 34, color: "#4EAD2B", size: 8, delay: 0.04 },
  { id: 9, x: -86, y: 72, rotate: -42, color: "#FFBD0C", size: 8, delay: 0.03 },
  { id: 10, x: 14, y: 86, rotate: 18, color: "#FEA917", size: 9, delay: 0.06 },
] as const;

interface FlashcardsActivityProps {
  moduleId: string;
}

interface UnifiedDeckCard {
  key: string;
  front: string;
  back: string;
  isRag?: boolean;
  evidenceBadge?: string;
  sourceCitation?: string;
}

const SM2_BUTTONS: readonly {
  rating: Sm2Rating;
  label: string;
  keyHint: string;
  toneClass: string;
}[] = [
  {
    rating: "again",
    label: "Rever já",
    keyHint: "1",
    toneClass:
      "border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-500/40 dark:hover:bg-rose-900/20",
  },
  {
    rating: "hard",
    label: "Difícil",
    keyHint: "2",
    toneClass:
      "border-amber-300 hover:bg-amber-50 hover:text-amber-700 dark:border-amber-500/40 dark:hover:bg-amber-900/20",
  },
  {
    rating: "good",
    label: "Bom",
    keyHint: "3",
    toneClass:
      "border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-sky-500/40 dark:hover:bg-sky-900/20",
  },
  {
    rating: "easy",
    label: "Fácil",
    keyHint: "4",
    toneClass:
      "border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-emerald-500/40 dark:hover:bg-emerald-900/20",
  },
];

const FlashcardsActivity = ({ moduleId }: FlashcardsActivityProps) => {
  const shouldReduceMotion = useReducedMotion();
  const baseCards = resolveFlashcards(moduleId);
  const enrichment = useMemo(
    () => getModuleRagEnrichment(moduleId),
    [moduleId]
  );
  const [includeRagCards, setIncludeRagCards] = useState(true);

  const deck = useMemo<UnifiedDeckCard[]>(() => {
    const core: UnifiedDeckCard[] = baseCards.map((c, idx) => ({
      key: `${moduleId}-core-${idx}`,
      front: c.front,
      back: c.back,
    }));
    if (!includeRagCards) return core;
    const rag: UnifiedDeckCard[] = enrichment.ragFlashcards.map((rc) => ({
      key: rc.id,
      front: rc.front,
      back: rc.back,
      isRag: true,
      evidenceBadge: `${rc.evidenceCode} · ${rc.evidenceLevel}`,
      sourceCitation: rc.sourceCitation,
    }));
    return [...core, ...rag];
  }, [baseCards, enrichment.ragFlashcards, includeRagCards, moduleId]);

  const SRS_KEY = `srs-sm2-v4-${moduleId}`;

  const [sm2Map, setSm2Map] = useState<Record<string, Sm2CardProgress>>(() => {
    try {
      return JSON.parse(localStorage.getItem(SRS_KEY) || "{}");
    } catch {
      return {};
    }
  });
  const [order, setOrder] = useState<number[]>([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Reload storage on module switch
  useEffect(() => {
    try {
      setSm2Map(JSON.parse(localStorage.getItem(`srs-sm2-v4-${moduleId}`) || "{}"));
    } catch {
      setSm2Map({});
    }
  }, [moduleId]);

  // Build review order: unseen & shortest-interval cards first
  useEffect(() => {
    const idxs = deck.map((_, i) => i);
    idxs.sort((a, b) => {
      const sa = sm2Map[deck[a].key];
      const sb = sm2Map[deck[b].key];
      const intA = sa ? sa.intervalDays : -1;
      const intB = sb ? sb.intervalDays : -1;
      return intA - intB;
    });
    setOrder(idxs);
    setPos(0);
    setFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId, deck.length, includeRagCards]);

  const persist = (nextMap: Record<string, Sm2CardProgress>) => {
    setSm2Map(nextMap);
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore storage errors
    }
  };

  const currentIdx = order[pos] ?? 0;
  const card = deck[currentIdx];
  const cardProgress = card ? sm2Map[card.key] : undefined;

  const mastered = useMemo(
    () =>
      deck.filter((c) => {
        const p = sm2Map[c.key];
        return p && p.repetitions >= 2 && p.intervalDays >= 5;
      }).length,
    [deck, sm2Map]
  );
  const seen = useMemo(
    () => deck.filter((c) => Boolean(sm2Map[c.key])).length,
    [deck, sm2Map]
  );
  const progressPct =
    deck.length > 0 ? Math.round((mastered / deck.length) * 100) : 0;

  const next = () => {
    setFlipped(false);
    setPos((p) => (p + 1) % Math.max(1, order.length));
  };
  const prev = () => {
    setFlipped(false);
    setPos((p) => (p - 1 + Math.max(1, order.length)) % Math.max(1, order.length));
  };

  const grade = (rating: Sm2Rating) => {
    if (!card) return;
    const prevState = sm2Map[card.key];
    const updated = computeNextSm2Review(prevState, card.key, rating);
    persist({ ...sm2Map, [card.key]: updated });

    const courage = rating === "again" || rating === "hard" ? 2 : 0;
    const ift =
      (rating === "easy" ? 8 : rating === "good" ? 6 : rating === "hard" ? 4 : 2) +
      courage;

    if (rating === "easy" || rating === "good") {
      triggerAcademyCelebration({
        milestone: "correct_answer",
        title: rating === "easy" ? "Domínio brilhante!" : "Memória fortalecida!",
        subtitle: `+${ift} FTs · ${updated.nextReviewLabelPtBr}`,
        contextLabel: "FLASHCARDS 3D",
      });
    }

    toast.success(`+${ift} FTs`, {
      description:
        rating === "again"
          ? "Coragem metacognitiva: carta reagendada para esta sessão"
          : `SM-2 · ${updated.nextReviewLabelPtBr} · EF ${updated.easeFactor.toFixed(2)}`,
      duration: 1800,
    });

    setTimeout(() => {
      setFlipped(false);
      setPos((p) => (p + 1) % Math.max(1, order.length));
    }, 260);
  };

  // Neuro-Flow keyboard shortcuts: Space flips, 1/2/3/4 SM-2 grade, arrows navigate
  useEffect(() => {
    if (deck.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      ) {
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && e.key === "1") grade("again");
      else if (flipped && e.key === "2") grade("hard");
      else if (flipped && e.key === "3") grade("good");
      else if (flipped && e.key === "4") grade("easy");
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (deck.length === 0 || !card) {
    return (
      <div className="p-8 rounded-2xl bg-card shadow-card border border-border text-center">
        <p className="text-muted-foreground">
          Nenhum flashcard para este módulo.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-border flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center shrink-0">
            <span className="text-xl">🃏</span>
          </div>
          <div>
            <h3 className="font-heading font-bold text-foreground">
              Flashcards Ativos · Repetição Espaçada SM-2
            </h3>
            <p className="text-xs text-muted-foreground tabular-nums">
              {pos + 1}/{deck.length} · {mastered} consolidados · {seen} vistos
              · {progressPct}%
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {enrichment.ragFlashcards.length > 0 && (
            <button
              type="button"
              onClick={() => setIncludeRagCards((v) => !v)}
              aria-pressed={includeRagCards}
              className={`min-h-[34px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                includeRagCards
                  ? "border-[#0F766E]/40 bg-[#0F766E]/10 dark:bg-[#2DD4BF]/12 text-[#0F766E] dark:text-[#2DD4BF]"
                  : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
              }`}
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {includeRagCards
                  ? `Aprofundamento científico ativo (+${enrichment.ragFlashcards.length})`
                  : `Incluir +${enrichment.ragFlashcards.length} cards de aprofundamento`}
              </span>
            </button>
          )}
          <div className="h-2 w-20 rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-accent"
              animate={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Card area — 3D Solar Brand Flip with 5-Petal Brushstroke & Luminous Confetti */}
      <div className="p-6 sm:p-8 flex flex-col items-center bg-gradient-to-b from-[#FFFDF9] via-[#FAF9F5] to-[#FFFDF9] dark:from-[#141B29] dark:via-[#111724] dark:to-[#141B29]">
        <div
          className="relative w-full max-w-xl cursor-pointer"
          style={{ perspective: "1200px" }}
          onClick={() => setFlipped(!flipped)}
        >
          {/* Floating Brand Confetti Burst when revealing the positive scientific answer */}
          <AnimatePresence>
            {flipped && !shouldReduceMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-visible"
              >
                {CARD_CONFETTI_PARTICLES.map((p) => (
                  <motion.span
                    key={`${card.key}-confetti-${p.id}`}
                    initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
                    animate={{
                      x: p.x,
                      y: p.y,
                      scale: [0.4, 1.15, 0.85],
                      opacity: [1, 1, 0],
                      rotate: p.rotate * 2,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: p.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      width: p.size,
                      height: p.size * 0.58,
                      backgroundColor: p.color,
                    }}
                    className="absolute rounded-xs shadow-xs"
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${card.key}-${flipped}`}
              className="w-full rounded-3xl p-7 sm:p-9 min-h-[300px] flex flex-col items-center justify-center text-center relative overflow-hidden border shadow-[0_22px_50px_-28px_rgba(22,32,51,0.24)]"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { rotateY: flipped ? -84 : 84, scale: 0.96, opacity: 0 }
              }
              animate={{ rotateY: 0, scale: 1, opacity: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { rotateY: flipped ? 84 : -84, scale: 0.96, opacity: 0 }
              }
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              style={{
                borderColor: flipped
                  ? "#00C2CB"
                  : card.isRag
                    ? "#0F766E66"
                    : "#E6DFD0",
                background: flipped
                  ? "linear-gradient(135deg, #FFFDF7 0%, #F1FBF9 48%, #FFF7E6 100%)"
                  : card.isRag
                    ? "linear-gradient(135deg, #F3FBF9 0%, #FFFDF8 62%, #F0F9FF 100%)"
                    : "linear-gradient(135deg, #FFFDF9 0%, #FFF8EA 56%, #FDF2F8 100%)",
              }}
            >
              {/* Signature 5-Petal Brand Brushstroke Sweep across top & subtle radial prism glow */}
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  transformOrigin: "left center",
                  background:
                    "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 25%, #FFBD0C 50%, #FEA917 75%, #D71765 100%)",
                }}
                className="absolute top-0 inset-x-0 h-[5px]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -right-12 h-40 w-40 rounded-full blur-3xl opacity-35"
                style={{
                  background: flipped
                    ? "radial-gradient(circle, #00C2CB 0%, #4EAD2B 55%, transparent 72%)"
                    : "radial-gradient(circle, #FFBD0C 0%, #FEA917 55%, transparent 72%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full blur-3xl opacity-25"
                style={{
                  background: flipped
                    ? "radial-gradient(circle, #FFBD0C 0%, #D71765 55%, transparent 72%)"
                    : "radial-gradient(circle, #00C2CB 0%, #D71765 55%, transparent 72%)",
                }}
              />

              <div className="relative z-10 flex items-center gap-2 mb-3.5">
                {flipped ? (
                  <Sparkles className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                ) : (
                  <Brain className="h-4 w-4 text-[#D71765]" aria-hidden="true" />
                )}
                <p
                  className="text-[11px] uppercase tracking-[0.16em] font-mono font-bold"
                  style={{
                    color: flipped
                      ? "#0F766E"
                      : card.isRag
                        ? "#00767D"
                        : "#9A5B00",
                  }}
                >
                  {flipped
                    ? "Frequência Científica Revelada"
                    : card.isRag
                      ? `Reforço Científico · ${card.evidenceBadge}`
                      : "Carta de Memória Ativa"}
                </p>
              </div>

              <p
                className={`relative z-10 ${
                  card.isRag
                    ? "text-base sm:text-lg"
                    : "text-lg sm:text-xl md:text-2xl"
                } font-editorial font-semibold leading-relaxed px-2 text-[#162033]`}
              >
                {flipped ? card.back : card.front}
              </p>

              {flipped && card.sourceCitation && (
                <p className="relative z-10 text-[11px] font-mono mt-4 text-[#0F766E] font-semibold">
                  Fonte: {card.sourceCitation}
                </p>
              )}

              <p className="relative z-10 text-xs mt-5 font-medium text-[#64748B]">
                {flipped
                  ? "↩ Toque (ou Espaço) para voltar à frente · Avalie abaixo para ganhar FTs"
                  : "↪ Tente lembrar antes de tocar (ou aperte Espaço para virar com efeito)"}
              </p>

              {cardProgress &&
                cardProgress.repetitions >= 2 &&
                cardProgress.intervalDays >= 5 && (
                  <div className="absolute top-4 left-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#4EAD2B] text-white shadow-xs">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    <span className="text-[10px] font-heading font-bold">
                      Consolidado
                    </span>
                  </div>
                )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SM-2 self-grading buttons — only after flip */}
        <AnimatePresence>
          {flipped && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 w-full max-w-lg"
            >
              <p className="text-xs text-center text-muted-foreground font-heading mb-2.5 tabular-nums">
                Avalie sua recuperação ativa (algoritmo SM-2 ·{" "}
                {cardProgress
                  ? `EF ${cardProgress.easeFactor.toFixed(2)} · ${cardProgress.repetitions} revisões`
                  : "Primeira exposição"}
                )
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SM2_BUTTONS.map((btn) => {
                  const preview = computeNextSm2Review(
                    cardProgress,
                    card.key,
                    btn.rating
                  );
                  return (
                    <Button
                      key={btn.rating}
                      onClick={() => grade(btn.rating)}
                      variant="outline"
                      className={`rounded-xl h-12 font-heading text-xs ${btn.toneClass}`}
                    >
                      <span className="flex flex-col items-center leading-tight">
                        <span>
                          {btn.label}{" "}
                          <kbd className="opacity-60">{btn.keyHint}</kbd>
                        </span>
                        <span className="text-[10px] opacity-75 font-mono">
                          {preview.nextReviewLabelPtBr.replace("Rever ", "")}
                        </span>
                      </span>
                    </Button>
                  );
                })}
              </div>
              <p className="text-[10px] text-center text-muted-foreground mt-2 flex items-center justify-center gap-1">
                <Zap className="h-3 w-3" /> Espaçamento SM-2 (Cepeda et al.,
                2006) — revisões calibradas pela facilidade de recordação
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center gap-4 mt-6">
          <Button
            variant="outline"
            size="icon"
            onClick={prev}
            className="rounded-full h-10 w-10 border-border"
            aria-label="Flashcard anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-xs text-muted-foreground font-heading tabular-nums">
            {pos + 1} / {deck.length}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={next}
            className="rounded-full h-10 w-10 border-border"
            aria-label="Próximo flashcard"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Indicators */}
        <div className="flex gap-1.5 mt-5 flex-wrap justify-center max-w-md">
          {order.map((idx, i) => {
            const c = deck[idx];
            const s = c ? sm2Map[c.key] : undefined;
            const isMastered = s && s.repetitions >= 2 && s.intervalDays >= 5;
            return (
              <button
                key={c?.key ?? idx}
                onClick={() => {
                  setFlipped(false);
                  setPos(i);
                }}
                className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                  i === pos
                    ? "bg-primary scale-125 shadow-alegria"
                    : isMastered
                      ? "bg-accent"
                      : s
                        ? "bg-amber-400"
                        : c?.isRag
                          ? "bg-[#0F766E]/40"
                          : "bg-muted hover:bg-muted-foreground/30"
                }`}
                title={
                  s
                    ? `${s.nextReviewLabelPtBr} · EF ${s.easeFactor.toFixed(2)}`
                    : c?.isRag
                      ? "Card de aprofundamento científico (não visto)"
                      : "Não visto"
                }
              />
            );
          })}
        </div>

        {seen > 0 && (
          <button
            onClick={() => {
              persist({});
              toast("Progresso SM-2 resetado", { duration: 1500 });
            }}
            className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors font-heading cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" /> Resetar SM-2
          </button>
        )}
      </div>
    </div>
  );
};

export default FlashcardsActivity;

