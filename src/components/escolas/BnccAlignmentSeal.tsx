import { useId, useState } from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import BnccMatrixModal from "./BnccMatrixModal";

interface BnccAlignmentSealProps {
  /** Compact mode for tighter hero placements (ex.: Home /) */
  compact?: boolean;
  /** Visual tone: "dark" for dark hero banners (/escolas), "light" for daylight editorial heroes (Home /) */
  variant?: "dark" | "light";
}

/**
 * Selo institucional interativo "Alinhado às 10 Competências da BNCC · Saiba mais →".
 * Ao clicar, abre a matriz gráfico-instrucional completa com as 10 Competências Gerais (7 diretas + 3 transversais).
 */
export default function BnccAlignmentSeal({
  compact = false,
  variant = "dark",
}: BnccAlignmentSealProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const gradientId = useId();
  const isLight = variant === "light";

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        data-testid="bncc-alignment-seal"
        aria-label="Alinhado às 10 Competências da BNCC — Saiba mais e abrir matriz pedagógica"
        className={`group relative inline-flex items-center gap-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2CB] ${
          isLight
            ? "border-[#DDD5C7] hover:border-[#0B6E75] bg-white/95 dark:bg-[#171F30]/95 text-[#162033] dark:text-white shadow-sm hover:shadow-md"
            : "border-[#FFBD0C]/50 hover:border-[#00C2CB] bg-[#101827]/80 hover:bg-[#101827]/95 backdrop-blur-md text-white shadow-lg"
        } ${compact ? "px-3.5 py-2" : "px-4 py-2.5"}`}
      >
        {/* Medalhão Vetorial BNCC com anel FPT 5 pétalas */}
        <div className="relative shrink-0 w-10 h-10 flex items-center justify-center">
          <svg viewBox="0 0 44 44" className="w-10 h-10" aria-hidden="true">
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00C2CB" />
                <stop offset="35%" stopColor="#4EAD2B" />
                <stop offset="68%" stopColor="#FFBD0C" />
                <stop offset="100%" stopColor="#D71765" />
              </linearGradient>
            </defs>
            <circle
              cx="22"
              cy="22"
              r="20"
              fill={isLight ? "#162033" : "#162033"}
              stroke={`url(#${gradientId})`}
              strokeWidth="2.4"
            />
            <circle
              cx="22"
              cy="22"
              r="15.5"
              fill="none"
              stroke="#FFBD0C"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeDasharray="2.2 2"
            />
          </svg>
          <ShieldCheck
            className="w-4 h-4 text-[#FFBD0C] absolute inset-0 m-auto"
            aria-hidden="true"
          />
        </div>

        {/* Texto Editorial Limpo + Micro-CTA "Saiba mais" */}
        <div className="text-left leading-tight">
          <p
            className={`font-mono text-[10px] font-extrabold uppercase tracking-[0.15em] ${
              isLight ? "text-[#0B6E75] dark:text-[#2DD4BF]" : "text-[#FFBD0C]"
            }`}
          >
            Alinhado às 10 Competências da BNCC
          </p>
          <p
            className={`text-xs sm:text-[13px] font-bold mt-0.5 flex items-center gap-1.5 ${
              isLight ? "text-[#162033] dark:text-white" : "text-white"
            }`}
          >
            <span>{compact ? "BNCC Integral (10/10)" : "7 Diretas + 3 Transversais Aplicadas"}</span>
            <span
              className={`inline-flex items-center gap-0.5 text-[11px] font-semibold underline decoration-dotted underline-offset-2 transition-colors ${
                isLight
                  ? "text-[#D71765] group-hover:text-[#0B6E75]"
                  : "text-[#00C2CB] group-hover:text-[#FFBD0C]"
              }`}
            >
              Saiba mais
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </p>
          {!compact && (
            <p className={`text-[11px] mt-0.5 ${isLight ? "text-[#4A5568] dark:text-slate-300" : "text-white/80"}`}>
              Autoconhecimento · Empatia · Projeto de Vida · Cultura Digital &amp; Cidadania
            </p>
          )}
        </div>
      </button>

      <BnccMatrixModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
