import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Info, Sparkles } from "lucide-react";
import { buildEducatorStudioDeepLink } from "@/lib/estudio-educador/educatorPromptEngine";
import { EducatorStudioShowcaseModal } from "@/components/estudio-educador/EducatorStudioShowcaseModal";

export interface EducatorStudioModuleBannerProps {
  /** Exact catalog key, e.g. "felicidade:m1-2" or "bem-estar:expectativas" */
  moduleKey: string;
  /** Short friendly label shown in the modal & banner, e.g. "Formação 01 · Módulo 02" */
  moduleLabel: string;
  /** Full module title */
  moduleTitle: string;
  /** Program name shown inside the explanatory modal */
  programLabel?: string;
  /** "editorial" for syllabus & full-width pages; "compact" for workspace sidebars */
  variant?: "editorial" | "compact";
  /** Optional custom heading override */
  headline?: string;
  /** Optional custom subcopy override */
  description?: string;
}

export function EducatorStudioModuleBanner({
  moduleKey,
  moduleLabel,
  moduleTitle,
  programLabel = "Ecossistema Felicidade para Todos",
  variant = "editorial",
  headline,
  description,
}: EducatorStudioModuleBannerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const deepLinkUrl = buildEducatorStudioDeepLink(moduleKey);

  if (variant === "compact") {
    return (
      <>
        <div
          data-testid="educator-studio-compact-cta"
          className="relative rounded-2xl bg-[#FFFDF9] dark:bg-[#161C29] border border-[#E6DFD0] dark:border-[#273043] p-4 overflow-hidden space-y-3"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, #0F766E 0%, #D96B16 55%, #FFBD0C 100%)",
            }}
          />

          <div className="flex items-start gap-2.5">
            <span className="h-8 w-8 rounded-xl bg-[#0F766E]/10 dark:bg-[#2DD4BF]/15 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF]">
                Para Educadores · IA
              </p>
              <h3 className="text-xs font-semibold text-[#162033] dark:text-white leading-snug mt-0.5">
                {headline ?? "Crie sua própria aula sobre este módulo"}
              </h3>
            </div>
          </div>

          <p className="text-[11px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
            {description ??
              "Gere 15 slides, Podcast-Aula em 2 vozes e mídias já preparados com a ciência desta aula."}
          </p>

          <div className="flex flex-col gap-1.5">
            <Link
              to={deepLinkUrl}
              className="w-full min-h-[38px] px-3 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Criar aula deste módulo</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full min-h-[34px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0F1420] hover:bg-[#F2EDE3] dark:hover:bg-slate-800 border border-[#E6DFD0] dark:border-[#2A3347] text-[11px] font-semibold text-[#334155] dark:text-slate-300 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
              <span>Como funciona o Estúdio</span>
            </button>
          </div>
        </div>

        <EducatorStudioShowcaseModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          moduleKey={moduleKey}
          moduleLabel={moduleLabel}
          moduleTitle={moduleTitle}
          programLabel={programLabel}
        />
      </>
    );
  }

  return (
    <>
      <div
        data-testid="educator-studio-editorial-cta"
        className="relative rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] p-5 sm:p-6 overflow-hidden shadow-[0_14px_34px_-26px_rgba(15,23,42,0.18)]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, #FEA917 0%, #00C2CB 35%, #D71765 70%, #4EAD2B 100%)",
          }}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="h-11 w-11 rounded-2xl bg-[#0F766E]/10 dark:bg-[#2DD4BF]/15 border border-[#0F766E]/20 dark:border-[#2DD4BF]/25 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
            </div>

            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.13em] text-[#0F766E] dark:text-[#2DD4BF]">
                Estúdio Educador com IA · {moduleLabel}
              </p>
              <h3 className="font-editorial text-xl sm:text-[1.4rem] font-semibold text-[#162033] dark:text-white leading-snug">
                {headline ?? "Quer dar uma aula ou criar mídias sobre este tema?"}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                {description ??
                  "Acesse o Estúdio Educador já treinado neste conteúdo para criar apresentações de 15 slides, Podcast-Aula em 2 vozes, infográficos e roteiros prontos para sua turma."}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="min-h-[44px] px-4 rounded-xl bg-[#FAF8F3] dark:bg-[#0F1420] hover:bg-[#F2EDE3] dark:hover:bg-slate-800 border border-[#D9D0BE] dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Info className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
              <span>Como funciona o Estúdio</span>
            </button>

            <Link
              to={deepLinkUrl}
              className="min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-xs"
            >
              <span>Criar aula deste módulo</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <EducatorStudioShowcaseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        moduleKey={moduleKey}
        moduleLabel={moduleLabel}
        moduleTitle={moduleTitle}
        programLabel={programLabel}
      />
    </>
  );
}

export default EducatorStudioModuleBanner;
