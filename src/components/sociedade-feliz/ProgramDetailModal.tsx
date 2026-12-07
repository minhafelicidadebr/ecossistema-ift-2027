import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Trophy, X } from "lucide-react";
import type { DemocratizedProgramInfo } from "@/lib/sociedade-feliz/citizenJourneyEngine";

interface ProgramDetailModalProps {
  program: DemocratizedProgramInfo | null;
  onClose: () => void;
  onStartCitizenFunnel: () => void;
}

export default function ProgramDetailModal({
  program,
  onClose,
  onStartCitizenFunnel,
}: ProgramDetailModalProps) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!program) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-detail-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#FDFBF7] dark:bg-[#0D1424] border border-[#DFD7C8] dark:border-slate-700 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Brand Accent Bar */}
        <div
          className="h-1 w-full bg-gradient-to-r from-[#0F766E] via-[#D96B16] to-[#F59E0B]"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E7E0D3] dark:border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
              Programa {program.numberLabel} · {program.audience} · {program.durationLabel}
            </p>
            <h3
              id="program-detail-modal-title"
              className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white leading-tight text-balance"
            >
              {program.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
              {program.modalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do programa"
            className="min-h-[36px] px-3 rounded-xl bg-[#0F172A] hover:bg-rose-600 text-white dark:bg-white dark:text-[#0F172A] dark:hover:bg-rose-500 dark:hover:text-white inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            <span>Fechar</span>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-6">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#0F172A] dark:text-white">
              O que está incluído no acesso gratuito
            </h4>
            <ul className="space-y-2.5">
              {program.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-[#E7E0D3] dark:border-slate-800">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Fundamentação científica verificada
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {program.scientificBasis}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#B45309] dark:text-[#F59E0B] inline-flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                Diplominha & sorteios de parceiros
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {program.gamificationBenefit}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E7E0D3] dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartCitizenFunnel();
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Fazer PERMA+V Express e liberar trilha</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                navigate(program.accessRoute);
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-[#0F172A] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{program.accessCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
