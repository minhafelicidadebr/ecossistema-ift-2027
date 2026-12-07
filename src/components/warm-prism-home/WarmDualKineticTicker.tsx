import { useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  getDualKineticEvidenceTracks,
  type KineticEvidenceItem,
} from "@/lib/warm-prism-home/knowledgeTreeEngine";

function EvidenceTrackRow({
  items,
  direction,
  paused,
  label,
  tone,
}: {
  items: readonly KineticEvidenceItem[];
  direction: "left" | "right";
  paused: boolean;
  label: string;
  tone: "cost" | "benefit";
}) {
  const repeated = [...items, ...items];
  const trackClass =
    direction === "left" ? "warm-prism-ticker-left" : "warm-prism-ticker-right";

  return (
    <div className="relative flex items-stretch border-b last:border-b-0 border-[#E8E2D5] dark:border-[#242D3F]">
      {/* Fixed quiet editorial track label */}
      <div
        className={`shrink-0 w-28 sm:w-36 px-3 sm:px-5 py-3 flex items-center border-r border-[#E8E2D5] dark:border-[#242D3F] z-10 ${
          tone === "cost"
            ? "bg-[#FDF7F4] dark:bg-[#191820] text-[#9A3412] dark:text-[#FDBA74]"
            : "bg-[#F4FAF8] dark:bg-[#131E22] text-[#0B6E75] dark:text-[#5EEAD4]"
        }`}
      >
        <span className="text-xs font-semibold tracking-tight leading-tight">
          {label}
        </span>
      </div>

      {/* Scrolling kinetic viewport */}
      <div className="relative flex-1 min-w-0 overflow-hidden py-3">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 z-10 bg-gradient-to-r from-[#FAF9F5] dark:from-[#121722] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 z-10 bg-gradient-to-l from-[#FAF9F5] dark:from-[#121722] to-transparent"
          aria-hidden="true"
        />

        <div
          className={`${trackClass} ${paused ? "warm-prism-ticker-paused" : ""}`}
        >
          {repeated.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex items-baseline gap-2.5 pr-10 sm:pr-14 whitespace-nowrap text-sm"
            >
              <span
                className={`font-semibold tabular-nums ${
                  tone === "cost"
                    ? "text-[#A6114E] dark:text-[#F472B6]"
                    : "text-[#0B6E75] dark:text-[#2DD4BF]"
                }`}
              >
                {item.lead}
              </span>
              <span
                className={
                  item.isQuote
                    ? "italic text-[#162033] dark:text-[#F3EFE6]"
                    : "text-[#2D3748] dark:text-slate-200"
                }
              >
                {item.quoteOrFact}
              </span>
              <span className="text-xs text-[#64748B] dark:text-slate-400">
                · {item.source}
              </span>
              <span
                className="pl-4 text-[#D5CCBC] dark:text-slate-600 select-none"
                aria-hidden="true"
              >
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function WarmDualKineticTicker() {
  const [paused, setPaused] = useState(false);
  const { custos, beneficios } = getDualKineticEvidenceTracks();

  return (
    <section
      aria-label="Evidências científicas: custos da inação e benefícios do bem-estar"
      className="warm-prism-ticker-shell w-full max-w-full overflow-x-clip border-y border-[#E8E2D5] dark:border-[#242D3F] bg-[#FAF9F5] dark:bg-[#121722]"
      data-testid="warm-dual-kinetic-ticker"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E2D5]/80 dark:border-[#242D3F]">
        <p className="text-xs text-[#4A5568] dark:text-slate-300">
          Evidências verificadas em movimento · passe o cursor ou pause para ler com calma
        </p>
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium text-[#162033] dark:text-slate-200 hover:bg-[#EFEAE0] dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          {paused ? (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retomar leitura</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pausar faixa</span>
            </>
          )}
        </button>
      </div>

      <EvidenceTrackRow
        items={custos}
        direction="left"
        paused={paused}
        label="Custo de não agir"
        tone="cost"
      />
      <EvidenceTrackRow
        items={beneficios}
        direction="right"
        paused={paused}
        label="Ciência & ganhos"
        tone="benefit"
      />
    </section>
  );
}
