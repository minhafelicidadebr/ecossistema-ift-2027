import {
  ArrowDownRight,
  BookOpenCheck,
  Check,
  Compass,
  FileText,
  Film,
  Layers,
  MessageSquare,
  PlayCircle,
  Target,
} from "lucide-react";

export interface DriverQuickCommandDeckProps {
  driverNamePt: string;
  activeDynamic: string;
  completedPhases: {
    explorar: boolean;
    dialogar: boolean;
    consolidar: boolean;
    aplicar: boolean;
  };
  onSelectDynamic: (dynamicId: string) => void;
}

export default function DriverQuickCommandDeck({
  driverNamePt,
  activeDynamic,
  completedPhases,
  onSelectDynamic,
}: DriverQuickCommandDeckProps) {
  const isPracticesActive = activeDynamic === "PB2-RAG";
  const isChatActive = activeDynamic === "CHAT";
  const isQuizOrFlashActive = activeDynamic === "D1-QUIZ" || activeDynamic === "D2-FLASH";
  const isMediaOrPdfActive =
    activeDynamic === "D3-VIDEOLAB" ||
    activeDynamic === "D5-PDF-PLAN" ||
    activeDynamic === "X1-SCENARIO";

  return (
    <section
      aria-label={`Estações de aprendizagem do driver ${driverNamePt}`}
      className="border-b border-border/70 bg-gradient-to-b from-muted/40 via-background to-background"
    >
      <div className="container py-7 md:py-9 space-y-5">
        {/* Clean editorial band header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              Estações de Aprendizagem · Acesso Direto ao Palco
            </p>
            <h2 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-foreground tracking-tight [text-wrap:balance]">
              Escolha por onde começar sua jornada em {driverNamePt}
            </h2>
          </div>
          <p className="text-xs text-muted-foreground max-w-md sm:text-right leading-relaxed">
            Toque em qualquer recurso abaixo para abrir imediatamente no palco interativo logo a seguir — sem rolar a página à toa.
          </p>
        </div>

        {/* 4-Station Command Deck Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Station 01 · Práticas Recomendadas */}
          <button
            type="button"
            onClick={() => onSelectDynamic("PB2-RAG")}
            data-testid="deck-open-practices"
            className={`group text-left rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[172px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              isPracticesActive
                ? "border-primary bg-primary/[0.06] shadow-sm"
                : "border-border bg-card hover:border-primary/45 hover:bg-card/90"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isPracticesActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary group-hover:bg-primary/15"
                    }`}
                  >
                    <Compass className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-muted-foreground">
                    01
                  </span>
                </div>
                {completedPhases.explorar ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Explorado
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    ~4 min
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-foreground leading-snug">
                  Práticas Recomendadas
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Veja ações concretas, exemplos de aplicação e cuidados importantes sobre {driverNamePt.toLowerCase()}.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
              <span>{isPracticesActive ? "Aberto no palco" : "Abrir matriz prática"}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </div>
          </button>

          {/* Station 02 · Assistente de Aprendizagem */}
          <button
            type="button"
            onClick={() => onSelectDynamic("CHAT")}
            data-testid="deck-open-assistant"
            className={`group text-left rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[172px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              isChatActive
                ? "border-primary bg-primary/[0.06] shadow-sm"
                : "border-border bg-card hover:border-primary/45 hover:bg-card/90"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isChatActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary group-hover:bg-primary/15"
                    }`}
                  >
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-muted-foreground">
                    02
                  </span>
                </div>
                {completedPhases.dialogar ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Dialogado
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    Diálogo guiado
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-foreground leading-snug">
                  Assistente de Aprendizagem
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Converse para tirar dúvidas e descobrir como adaptar as boas práticas à realidade da sua equipe.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
              <span>{isChatActive ? "Aberto no palco" : "Iniciar conversa"}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </div>
          </button>

          {/* Station 03 · Quiz & Flashcards */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[172px] ${
              isQuizOrFlashActive
                ? "border-primary bg-primary/[0.06] shadow-sm"
                : "border-border bg-card hover:border-primary/45"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isQuizOrFlashActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <Target className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-muted-foreground">
                    03
                  </span>
                </div>
                {completedPhases.consolidar ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Consolidado
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    1 Toque
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-foreground leading-snug">
                  Quiz &amp; Flashcards
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Teste seus conhecimentos ou vire os cartões de memorização rápida direto no palco.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border/60 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectDynamic("D1-QUIZ")}
                data-testid="hero-quick-open-quiz"
                className={`flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeDynamic === "D1-QUIZ"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-primary/15 hover:text-primary"
                }`}
              >
                <BookOpenCheck className="h-3.5 w-3.5 shrink-0" />
                <span>Abrir Quiz</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectDynamic("D2-FLASH")}
                data-testid="hero-quick-open-flashcards"
                className={`flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeDynamic === "D2-FLASH"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-primary/15 hover:text-primary"
                }`}
              >
                <Layers className="h-3.5 w-3.5 shrink-0" />
                <span>Flashcards</span>
              </button>
            </div>
          </div>

          {/* Station 04 · Vídeos & Simulações */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[172px] ${
              isMediaOrPdfActive
                ? "border-primary bg-primary/[0.06] shadow-sm"
                : "border-border bg-card hover:border-primary/45"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isMediaOrPdfActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <PlayCircle className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-muted-foreground">
                    04
                  </span>
                </div>
                {completedPhases.aplicar ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Aplicado
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    1 Toque
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-foreground leading-snug">
                  Vídeos &amp; Simulações
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Assista a palestras selecionadas, faça simulações de decisão e gere roteiros em PDF.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border/60 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectDynamic("D3-VIDEOLAB")}
                data-testid="hero-quick-open-videolab"
                className={`flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeDynamic === "D3-VIDEOLAB"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-primary/15 hover:text-primary"
                }`}
              >
                <Film className="h-3.5 w-3.5 shrink-0" />
                <span>VideoLab</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectDynamic("D5-PDF-PLAN")}
                data-testid="hero-quick-open-pdfplan"
                className={`flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeDynamic === "D5-PDF-PLAN"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-primary/15 hover:text-primary"
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span>Roteiro PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
