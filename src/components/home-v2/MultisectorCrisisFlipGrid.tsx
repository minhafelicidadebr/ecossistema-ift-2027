import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, RotateCw, Sparkles } from "lucide-react";
import {
  CRISIS_SOLUTION_FLIP_CARDS,
  type CrisisSolutionFlipCard,
} from "@/lib/home-v2/homeV2EcosystemData";

interface FlipCardItemProps {
  card: CrisisSolutionFlipCard;
  flipped: boolean;
  onToggle: () => void;
}

function FlipCardItem({ card, flipped, onToggle }: FlipCardItemProps) {
  return (
    <div
      data-testid={`flip-card-${card.id}`}
      data-flipped={flipped ? "true" : "false"}
      className="relative h-[436px] sm:h-[452px] w-full [perspective:1200px]"
    >
      <div
        className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* FRONT FACE — A Crise Real */}
        <div
          aria-hidden={flipped}
          className="absolute inset-0 rounded-3xl bg-white dark:bg-[#141C2F] border border-[#E5DEC9] dark:border-slate-800 shadow-[0_14px_34px_-18px_rgba(22,32,51,0.16)] p-5 sm:p-6 flex flex-col justify-between overflow-hidden [backface-visibility:hidden]"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-[11px] font-bold uppercase tracking-[0.14em]"
                style={{ color: card.accentHex }}
              >
                {card.sectorLabel}
              </span>
              <span className="text-[11px] font-semibold text-slate-400">
                Cenário Atual
              </span>
            </div>

            <div
              className="rounded-2xl p-4 border border-black/5 space-y-1"
              style={{ backgroundColor: card.softBgHex }}
            >
              <span
                className="font-editorial text-3xl sm:text-4xl font-bold leading-none tabular-nums block"
                style={{ color: card.accentHex }}
              >
                {card.crisisMetric}
              </span>
              <p className="text-[11.5px] font-medium text-[#162033]/85 leading-snug">
                {card.crisisMetricContext}
              </p>
            </div>

            <h3 className="font-editorial text-lg font-bold text-[#162033] dark:text-white leading-snug">
              {card.crisisHeadline}
            </h3>

            <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {card.crisisSummary}
            </p>
          </div>

          <button
            type="button"
            tabIndex={flipped ? -1 : 0}
            aria-pressed={flipped}
            data-testid={`flip-trigger-${card.id}`}
            onClick={onToggle}
            className="w-full min-h-[42px] px-4 rounded-xl bg-[#162033] hover:bg-[#0B6E75] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] shrink-0"
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Virar card · Ver solução científica</span>
          </button>
        </div>

        {/* BACK FACE — A Solução Comprovada */}
        <div
          aria-hidden={!flipped}
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FAF9F5] via-white to-[#F2FAF9] dark:from-[#121D30] dark:via-[#141E33] dark:to-[#10242A] border-2 shadow-[0_20px_42px_-16px_rgba(11,110,117,0.22)] p-5 flex flex-col justify-between gap-3 overflow-hidden [transform:rotateY(180deg)] [backface-visibility:hidden]"
          style={{ borderColor: card.accentHex }}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.13em]"
                style={{ color: card.accentHex }}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Solução Comprovada
              </span>
              <button
                type="button"
                tabIndex={flipped ? 0 : -1}
                onClick={onToggle}
                aria-label={`Voltar frente do card ${card.sectorLabel}`}
                className="text-[11px] font-semibold text-slate-500 hover:text-[#162033] dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <RotateCw className="w-3 h-3" aria-hidden="true" />
                Voltar
              </button>
            </div>

            <div className="border-b border-[#E5DEC9] dark:border-slate-700 pb-2.5 space-y-1">
              <span
                className="font-editorial text-2xl sm:text-[1.7rem] font-bold tabular-nums leading-none block"
                style={{ color: card.accentHex }}
              >
                {card.solutionMetric}
              </span>
              <h3 className="font-editorial text-[15px] font-bold text-[#162033] dark:text-white leading-snug">
                {card.solutionHeadline}
              </h3>
            </div>

            <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {card.solutionSummary}
            </p>

            <ul className="space-y-1.5">
              {card.solutionProofPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-1.5 text-[11px] text-[#162033] dark:text-slate-200 leading-snug"
                >
                  <CheckCircle2
                    className="w-3.5 h-3.5 shrink-0 mt-0.5"
                    style={{ color: card.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            to={card.ctaRoute}
            tabIndex={flipped ? 0 : -1}
            className="w-full min-h-[40px] px-3.5 rounded-xl text-white text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.01] active:scale-[0.99] shadow-sm shrink-0"
            style={{ backgroundColor: card.accentHex }}
          >
            <span className="truncate">{card.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function MultisectorCrisisFlipGrid() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const allFlipped = CRISIS_SOLUTION_FLIP_CARDS.every((c) => flippedIds[c.id]);

  const toggleOne = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allFlipped) {
      setFlippedIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const c of CRISIS_SOLUTION_FLIP_CARDS) {
        next[c.id] = true;
      }
      setFlippedIds(next);
    }
  };

  return (
    <div className="space-y-5" data-testid="multisector-flip-grid">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
            Diagnóstico × Virada Científica · 4 Frentes de Atuação
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#162033] dark:text-white tracking-tight">
            Clique em cada card para virar da crise para a solução
          </h2>
        </div>

        <button
          type="button"
          data-testid="flip-all-cards-btn"
          onClick={toggleAll}
          className="min-h-[40px] px-4 rounded-xl bg-white dark:bg-[#141C2F] border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0B6E75] text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
          <span>{allFlipped ? "Mostrar cenário atual" : "Revelar todas as soluções"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {CRISIS_SOLUTION_FLIP_CARDS.map((card) => (
          <FlipCardItem
            key={card.id}
            card={card}
            flipped={Boolean(flippedIds[card.id])}
            onToggle={() => toggleOne(card.id)}
          />
        ))}
      </div>
    </div>
  );
}
