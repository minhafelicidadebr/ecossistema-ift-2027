import { Award, Check, Gift, Play, Sparkles } from "lucide-react";

export type TedJourneyStep = 1 | 2 | 3 | 4;

interface TedOverviewStepsCardProps {
  diplomasCount?: number;
}

/**
 * Clean 4-Step Overview Card (Crisp White/Ivory Warm Prism, zero pink tint)
 * Used in the Estúdio 45 TEDs intro section.
 */
export function TedOverviewStepsCard({ diplomasCount = 0 }: TedOverviewStepsCardProps) {
  const steps = [
    {
      num: 1,
      title: "Assista",
      desc: "Um TED curto legendado",
      icon: Play,
      highlight: false,
    },
    {
      num: 2,
      title: "Pratique",
      desc: "3 cartões e 3 perguntas",
      icon: Sparkles,
      highlight: false,
    },
    {
      num: 3,
      title: "Receba o Diploma",
      desc: "Baixe em PDF ou imprima",
      icon: Award,
      highlight: false,
    },
    {
      num: 4,
      title: "Ganhe FTs",
      desc: "Reconhecimento na jornada",
      icon: Gift,
      highlight: true,
    },
  ] as const;

  return (
    <section
      aria-label="Como funciona a jornada de 4 passos nos TEDs"
      data-testid="ted-overview-4step-card"
      className="relative rounded-2xl bg-white dark:bg-[#141A26] border border-[#E6DFD0] dark:border-[#273043] p-5 sm:p-7 overflow-hidden shadow-[0_10px_28px_-22px_rgba(22,32,51,0.14)]"
    >
      {/* Ultra-clean hairline accent */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, #0F766E 0%, #00C2CB 45%, #FFBD0C 100%)",
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div className="flex items-center gap-2.5">
          <Award className="h-5 w-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white">
            Assista, pratique e conquiste seu Diploma do Bem-Estar
          </h2>
        </div>

        {diplomasCount > 0 && (
          <span className="font-mono text-xs font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
            {diplomasCount} {diplomasCount === 1 ? "diploma conquistado" : "diplomas conquistados"}
          </span>
        )}
      </div>

      {/* 4 Minimalist White Medallions linked by delicate neutral dashed rail */}
      <div className="relative grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-7 left-[13%] right-[13%] border-t border-dashed border-[#CBD5E1] dark:border-[#334155]"
        />

        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.num} className="relative z-10 flex flex-col items-center text-center">
              <div className="relative mb-3">
                <div
                  className={`h-14 w-14 rounded-full border flex items-center justify-center transition-colors ${
                    step.highlight
                      ? "bg-[#FAF9F5] dark:bg-[#1B2435] border-[#0F766E]/45 text-[#0F766E] dark:text-[#2DD4BF]"
                      : "bg-white dark:bg-[#182031] border-[#E2D9C8] dark:border-[#334155] text-[#162033] dark:text-slate-100"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] font-mono text-[10px] font-bold flex items-center justify-center">
                  {step.num}
                </span>
              </div>
              <p className="font-ui text-sm font-semibold text-[#162033] dark:text-white">
                {step.title}
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5 leading-snug">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
        Cada palestra concluída libera seu{" "}
        <strong className="text-[#162033] dark:text-slate-200 font-semibold">
          Diploma do Bem-Estar em PDF
        </strong>{" "}
        para salvar, imprimir ou compartilhar — além de somar{" "}
        <strong className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold">+25 FTs</strong> na sua
        jornada.
      </p>
    </section>
  );
}

interface TedSessionStepperProps {
  currentStep: TedJourneyStep;
  watchedDone: boolean;
  cardsDone: boolean;
  quizDone: boolean;
  diplomaUnlocked: boolean;
  motivationalQuote: string;
  onSelectStep: (step: TedJourneyStep) => void;
  onOpenDiploma: () => void;
}

/**
 * Active TED Session Ultra-Clean 4-Step Progression Rail (Pure White/Dark Surface, Zero Pink Band)
 */
export function TedSessionStepper({
  currentStep,
  watchedDone,
  cardsDone,
  quizDone,
  diplomaUnlocked,
  motivationalQuote,
  onSelectStep,
  onOpenDiploma,
}: TedSessionStepperProps) {
  const nodes = [
    {
      step: 1 as TedJourneyStep,
      label: "Assistir",
      done: watchedDone,
      isIcon: false,
    },
    {
      step: 2 as TedJourneyStep,
      label: "Revisar",
      done: cardsDone,
      isIcon: false,
    },
    {
      step: 3 as TedJourneyStep,
      label: "Desafio",
      done: quizDone,
      isIcon: false,
    },
    {
      step: 4 as TedJourneyStep,
      label: "Diploma & FTs",
      done: diplomaUnlocked,
      isIcon: true,
    },
  ];

  const nudgeMessage = diplomaUnlocked
    ? "Passo 4 de 4 · Parabéns! Seu Diploma do Bem-Estar e seus +25 FTs foram desbloqueados."
    : currentStep === 1
      ? "Passo 1 de 4 · Dê o play no TED. Seu Diploma do Bem-Estar está a 3 passos."
      : currentStep === 2
        ? "Passo 2 de 4 · Revise os 3 cartões-chave. Seu Diploma está a 2 passos."
        : "Passo 3 de 4 · Responda às 3 perguntas rápidas para liberar seu Diploma e seus FTs.";

  return (
    <div
      data-testid="ted-session-4step-stepper"
      className="px-5 sm:px-6 py-4 bg-white dark:bg-[#141A26] border-b border-[#E6DFD0] dark:border-[#273043] space-y-3"
    >
      <div className="relative flex items-center justify-between max-w-2xl mx-auto">
        <div
          aria-hidden="true"
          className="absolute top-4 left-7 right-7 border-t border-dashed border-[#CBD5E1] dark:border-[#334155]"
        />

        {nodes.map((node) => {
          const isCurrent = currentStep === node.step;
          return (
            <button
              key={node.step}
              type="button"
              onClick={() => {
                if (node.step === 4 && diplomaUnlocked) {
                  onOpenDiploma();
                } else {
                  onSelectStep(node.step);
                }
              }}
              className="relative z-10 flex flex-col items-center gap-1.5 group cursor-pointer focus-visible:outline-none"
            >
              <span
                className={`h-8 w-8 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                  node.done
                    ? "bg-[#4EAD2B] text-white ring-4 ring-[#4EAD2B]/15"
                    : isCurrent
                      ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] ring-4 ring-[#0F766E]/15"
                      : node.isIcon
                        ? "bg-white dark:bg-[#1B2334] border border-dashed border-[#94A3B8] text-[#0F766E] dark:text-[#2DD4BF]"
                        : "bg-white dark:bg-[#1B2334] border border-[#CBD5E1] dark:border-[#37435B] text-[#64748B] dark:text-slate-300 group-hover:border-[#162033]"
                }`}
              >
                {node.done ? (
                  <Check className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
                ) : node.isIcon ? (
                  <Award className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  node.step
                )}
              </span>
              <span
                className={`text-[11px] font-semibold whitespace-nowrap ${
                  isCurrent || node.done
                    ? "text-[#162033] dark:text-white"
                    : "text-[#64748B] dark:text-slate-400"
                }`}
              >
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Crisp Editorial Nudge & Science Quote */}
      <div className="text-center space-y-0.5">
        <p className="text-xs font-medium text-[#162033] dark:text-slate-100">{nudgeMessage}</p>
        {motivationalQuote && (
          <p className="text-[11px] italic text-[#0F766E] dark:text-[#2DD4BF]">
            {motivationalQuote}
          </p>
        )}
      </div>
    </div>
  );
}
