import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpenCheck,
  Brain,
  Flame,
  RotateCcw,
  Sparkles,
  Star,
  Timer,
  Trophy,
  Zap,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import { MEMORY_DECKS, type MemoryConceptPair } from "@/curso/data/labCurriculumDecks";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

interface MemoryCard {
  id: number;
  text: string;
  pairId: string;
  type: "concept" | "definition";
  flipped: boolean;
  matched: boolean;
}

const RECORDS_KEY = "lab-memory-records-v2";

function readBestMoves(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(RECORDS_KEY) || "{}");
    return parsed && typeof parsed === "object" ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

const MemoryToolPage = () => {
  const tool = getTool("memory")!;
  const { award } = useLabProgress();

  const [deckId, setDeckId] = useState<string>(MEMORY_DECKS[0].id);
  const deck = useMemo(
    () => MEMORY_DECKS.find((d) => d.id === deckId) ?? MEMORY_DECKS[0],
    [deckId],
  );

  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);
  const [moves, setMoves] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [timer, setTimer] = useState(0);
  const [over, setOver] = useState(false);
  const [started, setStarted] = useState(false);
  const [lastMatchedPair, setLastMatchedPair] = useState<MemoryConceptPair | null>(null);
  const [missedPairIds, setMissedPairIds] = useState<string[]>([]);
  const [bestByDeck, setBestByDeck] = useState<Record<string, number>>(() => readBestMoves());
  const [showReview, setShowReview] = useState(false);

  const init = useCallback(
    (targetDeck = deck) => {
      const shuffled: MemoryCard[] = [];
      targetDeck.pairs.forEach((p, i) => {
        shuffled.push({
          id: i * 2,
          text: p.concept,
          pairId: p.id,
          type: "concept",
          flipped: false,
          matched: false,
        });
        shuffled.push({
          id: i * 2 + 1,
          text: p.definition,
          pairId: p.id,
          type: "definition",
          flipped: false,
          matched: false,
        });
      });
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      setCards(shuffled);
      setSelected([]);
      setMatches(0);
      setMoves(0);
      setCombo(0);
      setMaxCombo(0);
      setTimer(0);
      setOver(false);
      setStarted(true);
      setLastMatchedPair(null);
      setMissedPairIds([]);
      setShowReview(false);
    },
    [deck],
  );

  useEffect(() => {
    init(deck);
  }, [deck, init]);

  useEffect(() => {
    if (!started || over) return;
    const iv = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(iv);
  }, [started, over]);

  const flip = (id: number) => {
    if (selected.length >= 2) return;
    const card = cards.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;

    const next = cards.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    setCards(next);
    const sel = [...selected, id];
    setSelected(sel);

    if (sel.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [a, b] = sel.map((sid) => next.find((c) => c.id === sid)!);

      if (a.pairId === b.pairId) {
        const matchedDef = deck.pairs.find((p) => p.id === a.pairId) ?? null;
        setLastMatchedPair(matchedDef);
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setMaxCombo((prev) => Math.max(prev, nextCombo));

        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.pairId === a.pairId ? { ...c, matched: true } : c)),
          );
          setMatches((m) => {
            const nm = m + 1;
            if (nm === deck.pairs.length) {
              setOver(true);
              const starsEarned =
                nextMoves <= deck.pairs.length + 2
                  ? 3
                  : nextMoves <= deck.pairs.length * 2
                    ? 2
                    : 1;
              award("memory", starsEarned * 10, {
                reason: `Memória Científica · ${deck.shortLabel} (${starsEarned}/3 estrelas)`,
                maxPerDay: 8,
              });
              setBestByDeck((prevBest) => {
                const currentBest = prevBest[deck.id];
                if (!currentBest || nextMoves < currentBest) {
                  const updated = { ...prevBest, [deck.id]: nextMoves };
                  try {
                    localStorage.setItem(RECORDS_KEY, JSON.stringify(updated));
                  } catch {
                    // Ignore storage errors
                  }
                  return updated;
                }
                return prevBest;
              });
            }
            return nm;
          });
          setSelected([]);
        }, 420);
      } else {
        setCombo(0);
        setMissedPairIds((prev) =>
          Array.from(new Set([...prev, a.pairId, b.pairId])),
        );
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (sel.includes(c.id) ? { ...c, flipped: false } : c)),
          );
          setSelected([]);
        }, 900);
      }
    }
  };

  const totalPairs = deck.pairs.length;
  const stars = moves <= totalPairs + 2 ? 3 : moves <= totalPairs * 2 ? 2 : 1;
  const challengingPairs = useMemo(
    () => deck.pairs.filter((p) => missedPairIds.includes(p.id)),
    [deck.pairs, missedPairIds],
  );

  return (
    <LabShell
      toolId="memory"
      title={tool.name}
      subtitle={tool.description}
      badge="Cognitivo"
      sessionInsight={
        over
          ? `Baralho ${deck.shortLabel} concluído em ${moves} jogadas (combo máx. ${maxCombo}×, ${stars}/3 estrelas).`
          : `Baralho ativo: ${deck.label} (${matches}/${totalPairs} pares consolidados).`
      }
      alegriaPrompt={`AlegrIA, acabei de praticar o baralho "${deck.label}" no Jogo da Memória Científica${
        challengingPairs.length > 0
          ? ` e tive mais dúvida nos conceitos: ${challengingPairs.map((c) => c.concept).join(", ")}.`
          : "."
      } Explique esses conceitos com exemplos práticos do cotidiano.`}
    >
      {/* 8-Deck Selector (Mix Global + Eixos 1..7) */}
      <div className="mb-6 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
            Selecione o baralho temático ({MEMORY_DECKS.length} baralhos · 48 conceitos PAA)
          </p>
          {bestByDeck[deck.id] && (
            <span className="font-mono text-[11px] tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
              Recorde em {deck.shortLabel}: {bestByDeck[deck.id]} jogadas
            </span>
          )}
        </div>
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
          {MEMORY_DECKS.map((d) => {
            const active = d.id === deck.id;
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDeckId(d.id)}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                    : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                }`}
              >
                {d.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Match Telemetry Bar */}
      <div className="rounded-2xl p-4 mb-5 flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono tabular-nums">
          <span className="inline-flex items-center gap-1.5 text-[#162033] dark:text-white">
            <Zap className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <strong>{moves}</strong> jogadas
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#162033] dark:text-white">
            <Timer className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
            <strong>
              {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}
            </strong>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#162033] dark:text-white">
            <Trophy className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
            <strong>
              {matches}/{totalPairs}
            </strong>{" "}
            pares
          </span>
          {combo >= 2 && (
            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
              <Flame className="w-4 h-4" aria-hidden="true" />
              Combo {combo}×
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="w-28 h-2 rounded-full bg-[#E6E0D3] dark:bg-[#252E42] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300 bg-[#0F766E] dark:bg-[#2DD4BF]"
              style={{ width: `${(matches / totalPairs) * 100}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => init(deck)}
            className="min-h-[36px] px-3 rounded-lg border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      </div>

      {/* Post-Match Consolidation Card (Testing Effect Immediate Feedback) */}
      <AnimatePresence mode="wait">
        {lastMatchedPair && (
          <motion.div
            key={lastMatchedPair.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl p-4 sm:p-5 mb-5 bg-[#0F766E]/8 dark:bg-[#2DD4BF]/10 border border-[#0F766E]/30 dark:border-[#2DD4BF]/30 space-y-1"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Consolidação imediata · {lastMatchedPair.concept}
              </span>
              <span className="text-[#64748B] dark:text-slate-400">
                {lastMatchedPair.reference}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#162033] dark:text-white leading-relaxed">
              {lastMatchedPair.consolidationInsight}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        {cards.map((card) => {
          const revealed = card.flipped || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => flip(card.id)}
              disabled={revealed}
              className={`min-h-[124px] sm:aspect-[4/3] rounded-2xl p-3.5 text-center border transition-all flex flex-col items-center justify-center cursor-pointer disabled:cursor-default ${
                card.matched
                  ? "border-[#0F766E] dark:border-[#2DD4BF] bg-[#0F766E]/10 dark:bg-[#2DD4BF]/12"
                  : card.flipped
                    ? "border-[#08151E] dark:border-white bg-white dark:bg-[#1E2638]"
                    : "border-[#E6E0D3] dark:border-[#252E42] bg-white dark:bg-[#161C29] hover:border-[#0F766E]/60"
              }`}
            >
              {revealed ? (
                <div className="space-y-1.5">
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-[0.12em] block ${
                      card.type === "concept"
                        ? "text-[#0F766E] dark:text-[#2DD4BF]"
                        : "text-[#B45309] dark:text-[#FDE047]"
                    }`}
                  >
                    {card.type === "concept" ? "Conceito" : "Definição"}
                  </span>
                  <span
                    className={`leading-snug block text-[#162033] dark:text-white ${
                      card.type === "concept"
                        ? "font-editorial text-sm sm:text-base font-semibold"
                        : "text-xs"
                    }`}
                  >
                    {card.text}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-1.5 opacity-55">
                  <Brain className="w-6 h-6 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B] dark:text-slate-400">
                    IFT · PAA
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Completion + Active Review Mode */}
      <AnimatePresence>
        {over && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#161C29] border border-[#0F766E]/40 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Baralho concluído · {deck.label}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white">
                  {moves} jogadas em {Math.floor(timer / 60)}:
                  {String(timer % 60).padStart(2, "0")} · Combo máx. {maxCombo}×
                </h2>
              </div>

              <div className="flex items-center gap-1">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`w-6 h-6 ${
                      s <= stars
                        ? "text-[#F59E0B] fill-[#F59E0B]"
                        : "text-[#CBD5E1] dark:text-slate-600"
                    }`}
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 font-mono text-sm font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                  +{stars * 10} IFT
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => init(deck)}
                className="min-h-[44px] px-5 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Jogar novamente
              </button>

              {challengingPairs.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowReview((v) => !v)}
                  className="min-h-[44px] px-5 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <BookOpenCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  {showReview
                    ? "Ocultar revisão ativa"
                    : `Revisar ${challengingPairs.length} conceitos desafiadores`}
                </button>
              )}
            </div>

            {showReview && challengingPairs.length > 0 && (
              <div className="pt-4 border-t border-[#ECE6DA] dark:border-[#252E42] grid sm:grid-cols-2 gap-3">
                {challengingPairs.map((pair) => (
                  <div
                    key={pair.id}
                    className="rounded-xl p-4 bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] space-y-1"
                  >
                    <p className="font-editorial text-base font-semibold text-[#162033] dark:text-white">
                      {pair.concept}
                    </p>
                    <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {pair.consolidationInsight}
                    </p>
                    <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                      {pair.reference}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </LabShell>
  );
};

export default MemoryToolPage;
