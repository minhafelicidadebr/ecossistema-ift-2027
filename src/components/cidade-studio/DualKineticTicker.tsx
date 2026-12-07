import { Pause, Play, TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  VERIFIED_TICKER_ITEMS,
  type WhiteLabelPalette,
} from "@/lib/cidade-studio/brandChameleonEngine";

interface DualKineticTickerProps {
  palette: WhiteLabelPalette;
  isDark: boolean;
}

/**
 * Mini Faixa Dupla Contínua — Leitura Confortável e Clara:
 * Card-âncora fixo no início de cada faixa ("Custos da Inação" vs. "Benefícios Comprovados"),
 * velocidade lenta para leitura serena, pausa no hover/botão e modo Claro/Escuro.
 */
export default function DualKineticTicker({ palette, isDark }: DualKineticTickerProps) {
  const [paused, setPaused] = useState(false);

  const criseItems = VERIFIED_TICKER_ITEMS.filter((i) => i.track === "crise");
  const evidenciaItems = VERIFIED_TICKER_ITEMS.filter((i) => i.track === "evidencia");

  return (
    <section
      aria-label="Panorama verificado: custos da inação em saúde mental e benefícios comprovados da ciência do bem-estar"
      data-testid="dual-kinetic-ticker"
      className={`wl-ticker-shell relative border-y transition-colors duration-300 ${
        isDark
          ? "border-white/10 bg-[#0A101B]/95 text-slate-200"
          : "border-slate-200/90 bg-white/95 text-slate-800 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
      }`}
    >
      {/* Cabeçalho compacto da faixa */}
      <div
        className={`max-w-[1440px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 border-b ${
          isDark ? "border-white/[0.06]" : "border-slate-100"
        }`}
      >
        <p
          className={`text-[11px] font-medium truncate ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Dados Verificados · Custos da Crise de Saúde Mental vs. Benefícios da Ciência do Bem-Estar
        </p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isDark
              ? "text-slate-300 hover:text-white"
              : "text-slate-600 hover:text-slate-950"
          }`}
        >
          {paused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>Retomar faixa</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>Pausar leitura</span>
            </>
          )}
        </button>
      </div>

      {/* Trilho 1: Card-âncora "Custos da Inação" + Dados lentos da crise */}
      <div
        className={`relative flex items-center border-b ${
          isDark ? "border-white/[0.06]" : "border-slate-100"
        }`}
      >
        {/* Card-âncora leve fixo no início da faixa */}
        <div
          data-testid="ticker-anchor-custos"
          className={`relative z-20 shrink-0 pl-3 sm:pl-5 pr-3 py-2 flex items-center border-r ${
            isDark
              ? "bg-[#0A101B] border-white/10"
              : "bg-white border-slate-200/80"
          }`}
        >
          <div
            className={`px-2.5 py-1 rounded-lg border flex items-center gap-1.5 text-[11px] font-semibold whitespace-nowrap ${
              isDark
                ? "bg-amber-500/12 border-amber-400/25 text-amber-300"
                : "bg-amber-50 border-amber-200/90 text-amber-900"
            }`}
          >
            <TrendingDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Custos da Inação</span>
          </div>
        </div>

        {/* Conteúdo deslizante suave com fade nas bordas */}
        <div className="relative flex-1 overflow-hidden py-2.5">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-12 z-10 bg-gradient-to-r ${
              isDark ? "from-[#0A101B] to-transparent" : "from-white to-transparent"
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l ${
              isDark ? "from-[#0A101B] to-transparent" : "from-white to-transparent"
            }`}
          />

          <div
            className="wl-ticker-track-left"
            style={paused ? { animationPlayState: "paused" } : undefined}
          >
            {[...criseItems, ...criseItems].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center gap-2.5 px-7 text-xs whitespace-nowrap"
              >
                <span
                  className={`font-mono font-bold tabular-nums ${
                    isDark ? "text-amber-300" : "text-amber-800"
                  }`}
                >
                  {item.metric}
                </span>
                <span className={isDark ? "text-slate-200" : "text-slate-700"}>
                  {item.text}
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  ({item.source})
                </span>
                <span
                  className={isDark ? "text-slate-700 pl-3" : "text-slate-300 pl-3"}
                  aria-hidden="true"
                >
                  ·
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trilho 2: Card-âncora "Benefícios Comprovados" + Retorno da Ciência do Bem-Estar */}
      <div className="relative flex items-center">
        {/* Card-âncora leve fixo no início da faixa */}
        <div
          data-testid="ticker-anchor-beneficios"
          className={`relative z-20 shrink-0 pl-3 sm:pl-5 pr-3 py-2 flex items-center border-r ${
            isDark
              ? "bg-[#0A101B] border-white/10"
              : "bg-white border-slate-200/80"
          }`}
        >
          <div
            className={`px-2.5 py-1 rounded-lg border flex items-center gap-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors duration-300 ${
              isDark
                ? "bg-emerald-500/12 border-emerald-400/25 text-emerald-300"
                : "bg-emerald-50 border-emerald-200/90 text-emerald-900"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Benefícios</span>
          </div>
        </div>

        {/* Conteúdo deslizante suave com fade nas bordas */}
        <div className="relative flex-1 overflow-hidden py-2.5">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-12 z-10 bg-gradient-to-r ${
              isDark ? "from-[#0A101B] to-transparent" : "from-white to-transparent"
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l ${
              isDark ? "from-[#0A101B] to-transparent" : "from-white to-transparent"
            }`}
          />

          <div
            className="wl-ticker-track-right"
            style={paused ? { animationPlayState: "paused" } : undefined}
          >
            {[...evidenciaItems, ...evidenciaItems].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center gap-2.5 px-7 text-xs whitespace-nowrap"
              >
                <span
                  className="font-mono font-bold tabular-nums transition-colors duration-300"
                  style={{ color: isDark ? palette.primaryBright : palette.textOnLight }}
                >
                  {item.metric}
                </span>
                <span className={isDark ? "text-slate-200" : "text-slate-700"}>
                  {item.text}
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  ({item.source})
                </span>
                <span
                  className={isDark ? "text-slate-700 pl-3" : "text-slate-300 pl-3"}
                  aria-hidden="true"
                >
                  ·
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
