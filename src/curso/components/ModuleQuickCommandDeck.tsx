import {
  ArrowDownRight,
  Award,
  BookOpen,
  BookOpenCheck,
  Check,
  Film,
  Layers,
  MessageSquare,
  Sparkles,
  Target,
} from "lucide-react";

interface ModuleQuickCommandDeckProps {
  moduleLabel: string;
  moduleTitle: string;
  activeTab: "aprender" | "praticar" | "aprofundar";
  activeActivity: string;
  completedDynamics: string[];
  petalHex: string;
  onOpenAprender: () => void;
  onOpenActivity: (activityId: string) => void;
  onOpenAlegria: () => void;
}

export default function ModuleQuickCommandDeck({
  moduleLabel,
  moduleTitle,
  activeTab,
  activeActivity,
  completedDynamics,
  petalHex,
  onOpenAprender,
  onOpenActivity,
  onOpenAlegria,
}: ModuleQuickCommandDeckProps) {
  const isAprender = activeTab === "aprender";
  const isFlashOrQuiz =
    activeTab === "praticar" &&
    (activeActivity === "flashcards" || activeActivity === "adaptive_quiz");
  const isVideoLab = activeTab === "praticar" && activeActivity === "videolab";
  const isApply =
    activeTab === "praticar" &&
    (activeActivity === "decision_simulator" ||
      activeActivity === "implementation_trail" ||
      activeActivity === "codesign_studio");

  const doneAprender = completedDynamics.includes("chatbot_ia");
  const doneFlashOrQuiz =
    completedDynamics.includes("flashcards") ||
    completedDynamics.includes("adaptive_quiz");
  const doneVideoLab = completedDynamics.includes("videolab");
  const doneApply =
    completedDynamics.includes("decision_simulator") ||
    completedDynamics.includes("implementation_trail");

  return (
    <section
      aria-label={`Estações de aprendizagem do Módulo ${moduleLabel}`}
      data-testid="module-quick-command-deck"
      className="border-b border-[#E6DFD0] dark:border-[#273043] bg-gradient-to-b from-[#FFFDF9] via-[#FAF9F5] to-[#FAF9F5] dark:from-[#121826] dark:via-[#0F1420] dark:to-[#0F1420]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
              Estações de Aprendizagem · Módulo {moduleLabel}
            </p>
            <h2 className="font-editorial text-lg sm:text-xl md:text-2xl font-semibold text-[#162033] dark:text-white tracking-tight [text-wrap:balance]">
              Toque em qualquer estação para abrir direto no palco
            </h2>
          </div>
          <p className="text-xs text-[#64748B] dark:text-slate-400 max-w-md sm:text-right leading-relaxed">
            A jornada começa sempre em <strong className="text-[#162033] dark:text-white">01 · Aprender</strong> e integra todas as atividades sem tirar você da página.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Station 01 · Aprender */}
          <button
            type="button"
            onClick={onOpenAprender}
            data-testid="module-deck-aprender"
            className={`group text-left rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[168px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
              isAprender
                ? "border-[#0F766E] bg-white dark:bg-[#172032] shadow-sm"
                : "border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] hover:border-[#0F766E]/50"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
                    style={{ backgroundColor: isAprender ? petalHex : "#0F766E" }}
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-[#64748B] dark:text-slate-400">
                    01
                  </span>
                </div>
                {doneAprender ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D18] dark:text-[#4EAD2B]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Iniciado
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                    Comece aqui
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-editorial text-sm sm:text-base font-semibold text-[#162033] dark:text-white leading-snug">
                  Aprender · Conceito Vivo
                </h3>
                <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1 leading-relaxed">
                  Diagrama visual interativo, 3 níveis de leitura, Mito vs. Ciência e experimento de 90s sobre {moduleTitle.split(":")[0]}.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ECE6DA] dark:border-[#242D3F] flex items-center justify-between text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
              <span>{isAprender ? "Aberto no palco" : "Abrir aula interativa"}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </div>
          </button>

          {/* Station 02 · Flashcards 3D & Quiz */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[168px] ${
              isFlashOrQuiz
                ? "border-[#0F766E] bg-white dark:bg-[#172032] shadow-sm"
                : "border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] hover:border-[#0F766E]/50"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D71765]/12 text-[#D71765]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-[#64748B] dark:text-slate-400">
                    02
                  </span>
                </div>
                {doneFlashOrQuiz ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D18] dark:text-[#4EAD2B]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Praticado
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                    1 Toque
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-editorial text-sm sm:text-base font-semibold text-[#162033] dark:text-white leading-snug">
                  Flashcards 3D &amp; Quiz
                </h3>
                <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1 leading-relaxed">
                  Vire cartas com efeito de pincelada e confete luminoso ou teste sua memória com feedback imediato.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ECE6DA] dark:border-[#242D3F] flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenActivity("flashcards")}
                data-testid="module-deck-flashcards"
                className={`flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === "praticar" && activeActivity === "flashcards"
                    ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E]"
                    : "bg-[#F3EFE6] dark:bg-[#1E2738] text-[#162033] dark:text-slate-100 hover:bg-[#EAE3D5] dark:hover:bg-slate-700"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Flashcards</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenActivity("adaptive_quiz")}
                data-testid="module-deck-quiz"
                className={`flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === "praticar" && activeActivity === "adaptive_quiz"
                    ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E]"
                    : "bg-[#F3EFE6] dark:bg-[#1E2738] text-[#162033] dark:text-slate-100 hover:bg-[#EAE3D5] dark:hover:bg-slate-700"
                }`}
              >
                <BookOpenCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Abrir Quiz</span>
              </button>
            </div>
          </div>

          {/* Station 03 · VideoLab Curado (PERMA Lab TED + Diploma) */}
          <button
            type="button"
            onClick={() => onOpenActivity("videolab")}
            data-testid="module-deck-videolab"
            className={`group text-left rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[168px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
              isVideoLab
                ? "border-[#0F766E] bg-white dark:bg-[#172032] shadow-sm"
                : "border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] hover:border-[#0F766E]/50"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#00C2CB]/15 text-[#00767D] dark:text-[#00C2CB]">
                    <Film className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-[#64748B] dark:text-slate-400">
                    03
                  </span>
                </div>
                {doneVideoLab ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D18] dark:text-[#4EAD2B]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Explorado
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A5B00] dark:text-[#FFBD0C]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Diploma PDF
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-editorial text-sm sm:text-base font-semibold text-[#162033] dark:text-white leading-snug">
                  VideoLab Curado · TEDs
                </h3>
                <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1 leading-relaxed">
                  Assista a palestras TED com capas 16:9, faça 3 cartões e 3 perguntas e emita seu Diploma aqui dentro.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ECE6DA] dark:border-[#242D3F] flex items-center justify-between text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
              <span>{isVideoLab ? "Aberto no palco" : "Abrir Estúdio TED"}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </div>
          </button>

          {/* Station 04 · Aplicar & Mentora AlegrIA */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[168px] ${
              isApply
                ? "border-[#0F766E] bg-white dark:bg-[#172032] shadow-sm"
                : "border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] hover:border-[#0F766E]/50"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#4EAD2B]/15 text-[#2D7315] dark:text-[#4EAD2B]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-[#64748B] dark:text-slate-400">
                    04
                  </span>
                </div>
                {doneApply ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D18] dark:text-[#4EAD2B]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Aplicado
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                    Na Página
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-editorial text-sm sm:text-base font-semibold text-[#162033] dark:text-white leading-snug">
                  Aplicar &amp; Sra. AlegrIA
                </h3>
                <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1 leading-relaxed">
                  Simule decisões reais da sua rotina ou converse com a Mentora AlegrIA para adaptar à sua vida.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ECE6DA] dark:border-[#242D3F] flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenActivity("decision_simulator")}
                data-testid="module-deck-simulator"
                className={`flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === "praticar" && activeActivity === "decision_simulator"
                    ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E]"
                    : "bg-[#F3EFE6] dark:bg-[#1E2738] text-[#162033] dark:text-slate-100 hover:bg-[#EAE3D5] dark:hover:bg-slate-700"
                }`}
              >
                <Target className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Simulador</span>
              </button>
              <button
                type="button"
                onClick={onOpenAlegria}
                data-testid="module-deck-alegria"
                className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 bg-[#0F766E]/10 hover:bg-[#0F766E]/20 text-[#0F766E] dark:text-[#2DD4BF] transition-colors cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Sra. AlegrIA</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
