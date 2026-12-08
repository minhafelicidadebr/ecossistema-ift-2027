import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Gift,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Ticket,
  X,
  XCircle,
} from "lucide-react";
import {
  formatGradePtBr,
  gradeProvinhaAttempt,
  shuffleQuestionOptions,
  type ProvinhaAttemptResult,
  type ProvinhaExamDefinition,
} from "@/lib/provinha-da-alegria/provinhaEngine";
import {
  getDisplayDiplomaName,
  getNextAttemptSeed,
  getProvinhaProfileSummary,
  getProvinhaRecord,
  loadProvinhaStore,
  saveProvinhaAttemptResult,
} from "@/lib/provinha-da-alegria/provinhaStorage";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { ProvinhaDiplomaCard } from "./ProvinhaDiplomaCard";
import { ProvinhaImpactRoulette } from "./ProvinhaImpactRoulette";
import { ProvinhaRewardsShowcase } from "./ProvinhaRewardsShowcase";

export type ProvinhaInitialView = "intro" | "diploma" | "rewards";

export interface ProvinhaModalRunnerProps {
  exam: ProvinhaExamDefinition;
  open: boolean;
  onClose?: () => void;
  mode?: "modal" | "page";
  initialView?: ProvinhaInitialView;
  onCompleted?: (result: ProvinhaAttemptResult) => void;
}

type RunnerStage = "intro" | "exam" | "result" | "rewards";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const DIFFICULTY_LABEL: Record<string, string> = {
  base: "Fundamento Científico",
  aplicacao: "Aplicação Prática",
  sintese: "Síntese Crítica",
};

export function ProvinhaModalRunner({
  exam,
  open,
  onClose,
  mode = "modal",
  initialView = "intro",
  onCompleted,
}: ProvinhaModalRunnerProps) {
  const existingRecord = useMemo(
    () => (open ? getProvinhaRecord(exam.track, exam.moduleId) : null),
    [exam.track, exam.moduleId, open]
  );

  const [stage, setStage] = useState<RunnerStage>(() => {
    if (initialView === "rewards") return "rewards";
    if (initialView === "diploma" && existingRecord?.passed) return "result";
    return "intro";
  });

  const [attemptSeed, setAttemptSeed] = useState<number>(() =>
    getNextAttemptSeed(exam.track, exam.moduleId)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(() =>
    Array(exam.questions.length).fill(-1)
  );
  const [lastResult, setLastResult] = useState<ProvinhaAttemptResult | null>(null);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [studentName, setStudentName] = useState<string>(() => loadProvinhaStore().studentName);
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>("instituto");
  const [summaryVersion, setSummaryVersion] = useState(0);

  // Sync stage when modal re-opens for a new exam or view
  useEffect(() => {
    if (!open) return;
    const record = getProvinhaRecord(exam.track, exam.moduleId);
    setAttemptSeed(getNextAttemptSeed(exam.track, exam.moduleId));
    setCurrentIndex(0);
    setSelectedAnswers(Array(exam.questions.length).fill(-1));
    setShowAnswerKey(false);
    setStudentName(loadProvinhaStore().studentName);

    if (initialView === "rewards") {
      setStage("rewards");
      setLastResult(null);
    } else if (initialView === "diploma" && record?.passed) {
      setStage("result");
      setLastResult({
        examKey: record.examKey,
        track: record.track,
        trackLabel: record.trackLabel,
        moduleId: record.moduleId,
        moduleTitle: record.moduleTitle,
        axisNumber: record.axisNumber,
        correctCount: record.bestCorrectCount,
        totalQuestions: record.totalQuestions,
        scorePercent: record.bestScorePercent,
        gradeTen: record.bestGradeTen,
        passed: true,
        distinction: record.distinction,
        xpAwarded: 0,
        bonusXpAwarded: 0,
        passTicketAwarded: 0,
        certificateCode: record.certificateCode,
        completedAt: record.firstPassedAt ?? record.lastAttemptAt,
        answers: [],
      });
    } else {
      setStage("intro");
      setLastResult(null);
    }
  }, [exam.examKey, exam.moduleId, exam.questions.length, exam.track, initialView, open]);

  // Body scroll lock in modal mode + Escape to close
  useEffect(() => {
    if (!open || mode !== "modal") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mode, onClose, open]);

  const activeQuestions = useMemo(
    () => exam.questions.map((q) => shuffleQuestionOptions(q, attemptSeed)),
    [exam.questions, attemptSeed]
  );

  const summary = useMemo(() => {
    void summaryVersion;
    return getProvinhaProfileSummary();
  }, [summaryVersion]);

  const currentQuestion = activeQuestions[currentIndex];
  const currentSelected = selectedAnswers[currentIndex] ?? -1;
  const isLastQuestion = currentIndex === activeQuestions.length - 1;

  const startFreshExam = (nextSeed?: number) => {
    setAttemptSeed(nextSeed ?? getNextAttemptSeed(exam.track, exam.moduleId));
    setCurrentIndex(0);
    setSelectedAnswers(Array(exam.questions.length).fill(-1));
    setLastResult(null);
    setShowAnswerKey(false);
    setStage("exam");
  };

  const handleSelectOption = (optIdx: number) => {
    setSelectedAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optIdx;
      return next;
    });
  };

  const handleFinishExam = () => {
    const prevRecord = getProvinhaRecord(exam.track, exam.moduleId);
    const result = gradeProvinhaAttempt({
      exam: {
        ...exam,
        questions: activeQuestions,
      },
      selectedAnswers,
      existingRecord: prevRecord,
    });

    saveProvinhaAttemptResult(result);
    setSummaryVersion((v) => v + 1);
    setLastResult(result);
    setStage("result");
    setShowAnswerKey(!result.passed);
    onCompleted?.(result);

    if (result.passed) {
      const gainedXp = result.xpAwarded + result.bonusXpAwarded;
      triggerAcademyCelebration({
        variant: "confetti_burst",
        milestone: "quiz_mastery",
        title: result.distinction
          ? "Nota Máxima na Provinha da Alegria!"
          : "Parabéns! Diplominha Desbloqueado!",
        subtitle: `${exam.moduleTitle} · Nota ${formatGradePtBr(result.gradeTen)}/10 (${result.scorePercent}%)`,
        xpLabel:
          gainedXp > 0
            ? `+${gainedXp} XP · +1 Passe`
            : `Nota ${formatGradePtBr(result.gradeTen)} / 10`,
        contextLabel: "Provinha da Alegria · IFT",
      });
    }
  };

  const handleNextOrSubmit = () => {
    if (currentSelected < 0) return;
    if (isLastQuestion) {
      handleFinishExam();
    } else {
      setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1));
    }
  };

  // Keyboard shortcuts during exam: 1-4 to select, Enter to continue
  useEffect(() => {
    if (!open || stage !== "exam") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key >= "1" && e.key <= "4") {
        e.preventDefault();
        handleSelectOption(Number(e.key) - 1);
      } else if (e.key === "Enter" && currentSelected >= 0) {
        e.preventDefault();
        handleNextOrSubmit();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleStudyWithAlegria = () => {
    const missedTopics =
      lastResult?.answers
        .map((ans, idx) =>
          !ans.isCorrect ? activeQuestions[idx]?.prompt : null
        )
        .filter((item): item is string => Boolean(item))
        .slice(0, 2) ?? [];

    const prompt =
      missedTopics.length > 0
        ? `Acabei de fazer a Provinha da Alegria do módulo "${exam.moduleTitle}" (${exam.trackLabel}) e quero revisar no Modo Socrático os pontos que errei: ${missedTopics.join(" | ")}. Me ajude com perguntas curtas e exemplos práticos sem me dar apenas respostas prontas.`
        : `Quero revisar os conceitos principais da Provinha da Alegria do módulo "${exam.moduleTitle}" no Modo Socrático.`;

    if (onClose && mode === "modal") {
      onClose();
    }

    if (exam.track === "felicidade") {
      window.dispatchEvent(
        new CustomEvent("alegria:ask-context", { detail: { prompt } })
      );
      window.dispatchEvent(new CustomEvent("alegria:focus-chat"));
    }
    openGlobalAlegriaChat({ prompt, tab: "pagina" });
  };

  if (!open) return null;

  const currentRecord = getProvinhaRecord(exam.track, exam.moduleId);

  const shellContent = (
    <div
      className={
        mode === "modal"
          ? "relative w-full max-w-4xl max-h-[94dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-[#FDFBF7] dark:bg-[#08151E] border border-border shadow-2xl overflow-hidden"
          : "relative w-full rounded-2xl sm:rounded-3xl bg-[#FDFBF7] dark:bg-[#08151E] border border-border shadow-sm overflow-hidden flex flex-col"
      }
    >
      {/* Assinatura tricolor institucional */}
      <div className="flex h-1.5 w-full shrink-0" aria-hidden="true">
        <div className="w-[52%] bg-[#0F766E]" />
        <div className="w-[30%] bg-[#D96B16]" />
        <div className="w-[18%] bg-[#F59E0B]" />
      </div>

      {/* Cabeçalho compacto (<= 56px) */}
      <header className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 h-14 border-b border-border bg-white/90 dark:bg-[#0B1924]/95 backdrop-blur-sm">
        <div className="min-w-0 flex items-center gap-2.5">
          <span className="h-8 w-8 rounded-lg bg-[#0F766E]/12 dark:bg-[#0F766E]/25 border border-[#0F766E]/25 flex items-center justify-center shrink-0">
            <Award
              className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]"
              aria-hidden="true"
            />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] truncate">
              Provinha da Alegria ·{" "}
              {exam.axisNumber
                ? `Eixo 0${exam.axisNumber} · Módulo 0${exam.moduleNumber}`
                : `Módulo 0${exam.moduleNumber}`}
            </p>
            <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
              {exam.moduleTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {stage === "exam" && (
            <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
              {currentIndex + 1}/{activeQuestions.length}
            </span>
          )}

          {stage === "rewards" && (
            <button
              type="button"
              onClick={() => setStage(lastResult ? "result" : "intro")}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Voltar</span>
            </button>
          )}

          {mode === "modal" && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar Provinha da Alegria"
              className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {/* Barra de progresso linear durante a prova */}
      {stage === "exam" && (
        <div className="h-1 w-full bg-muted shrink-0" aria-hidden="true">
          <div
            className="h-full bg-[#0F766E] dark:bg-[#2DD4BF] transition-all duration-300"
            style={{
              width: `${Math.round(((currentIndex + 1) / activeQuestions.length) * 100)}%`,
            }}
          />
        </div>
      )}

      {/* Área rolável de conteúdo */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-7 py-6 sm:py-7">
        {/* ─── ETAPA 1: INTRO ─── */}
        {stage === "intro" && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#D96B16] dark:text-amber-400">
                Instituto Felicidade para Todos · Avaliação Interativa Online
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-foreground leading-tight">
                {exam.moduleTitle}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {exam.moduleSubtitle}. Responda às 5 questões científicas deste módulo para receber
                sua nota na hora, conquistar o{" "}
                <strong className="font-semibold text-foreground">
                  Diplominha de Participação
                </strong>{" "}
                e somar XPs para o Clube de Experiências.
              </p>
            </div>

            {/* 3 Métricas da Provinha */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-border bg-card p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Formato Rápido</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground tabular-nums">
                  5 questões · ~{exam.estimatedMinutes} min
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Nota na Hora</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground tabular-nums">
                  Aprovação &ge; 7,0 (4/5)
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground flex items-center gap-1.5">
                  <Ticket className="h-3.5 w-3.5 text-[#D96B16] dark:text-amber-400" aria-hidden="true" />
                  <span>Recompensa</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground tabular-nums">
                  Diplominha + {exam.xpReward} XP
                </p>
              </div>
            </div>

            {/* Aviso caso já tenha aprovado antes */}
            {currentRecord?.passed && (
              <div className="rounded-xl border border-[#0F766E]/35 bg-[#0F766E]/8 dark:bg-[#0F766E]/15 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Você já foi aprovado neste módulo com nota{" "}
                      <span className="font-mono tabular-nums">
                        {formatGradePtBr(currentRecord.bestGradeTen)} / 10
                      </span>
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Código do Diplominha:{" "}
                    <span className="font-mono font-semibold text-foreground">
                      {currentRecord.certificateCode}
                    </span>
                    {currentRecord.bestScorePercent < 100
                      ? " · Tire 10/10 para ganhar +25 XP de distinção!"
                      : " · Você já atingiu nota máxima neste módulo."}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLastResult({
                      examKey: currentRecord.examKey,
                      track: currentRecord.track,
                      trackLabel: currentRecord.trackLabel,
                      moduleId: currentRecord.moduleId,
                      moduleTitle: currentRecord.moduleTitle,
                      axisNumber: currentRecord.axisNumber,
                      correctCount: currentRecord.bestCorrectCount,
                      totalQuestions: currentRecord.totalQuestions,
                      scorePercent: currentRecord.bestScorePercent,
                      gradeTen: currentRecord.bestGradeTen,
                      passed: true,
                      distinction: currentRecord.distinction,
                      xpAwarded: 0,
                      bonusXpAwarded: 0,
                      passTicketAwarded: 0,
                      certificateCode: currentRecord.certificateCode,
                      completedAt:
                        currentRecord.firstPassedAt ?? currentRecord.lastAttemptAt,
                      answers: [],
                    });
                    setStage("result");
                  }}
                  className="min-h-[40px] px-3.5 rounded-xl border border-[#0F766E]/40 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors cursor-pointer"
                >
                  Ver meu Diplominha
                </button>
              </div>
            )}

            {/* Ações da Intro */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => startFreshExam()}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>
                  {currentRecord?.passed
                    ? "Refazer Provinha para Praticar"
                    : "Começar Provinha Agora"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setStage("rewards")}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-xl border border-border bg-card hover:bg-muted text-sm font-semibold text-foreground transition-colors cursor-pointer"
              >
                <Gift className="h-4 w-4 text-[#D96B16] dark:text-amber-400" aria-hidden="true" />
                <span>Ver Prêmios e Parceiros</span>
              </button>
            </div>
          </div>
        )}

        {/* ─── ETAPA 2: PROVA (1 QUESTÃO POR TELA) ─── */}
        {stage === "exam" && currentQuestion && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                Questão 0{currentIndex + 1} de 0{activeQuestions.length}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                {DIFFICULTY_LABEL[currentQuestion.difficulty] ?? "Questão Científica"}
              </span>
            </div>

            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-foreground leading-snug">
              {currentQuestion.prompt}
            </h3>

            {/* 4 Opções com hitbox generosa (>= 54px) */}
            <div className="space-y-3" role="radiogroup" aria-label="Alternativas da questão">
              {currentQuestion.options.map((optText, optIdx) => {
                const isSelected = currentSelected === optIdx;
                return (
                  <button
                    key={`${currentQuestion.id}-${optIdx}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full min-h-[56px] p-4 rounded-xl border text-left flex items-start gap-3.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      isSelected
                        ? "border-[#0F766E] bg-[#0F766E]/10 dark:bg-[#0F766E]/20 shadow-xs"
                        : "border-border bg-card hover:border-foreground/30 hover:bg-muted/35"
                    }`}
                  >
                    <span
                      className={`h-7 w-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? "bg-[#0F766E] text-white"
                          : "bg-muted text-muted-foreground border border-border"
                      }`}
                    >
                      {OPTION_LETTERS[optIdx]}
                    </span>
                    <span className="text-sm sm:text-[15px] text-foreground leading-relaxed">
                      {optText}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="hidden sm:block font-mono text-[11px] text-muted-foreground">
              Dica de teclado: teclas 1 a 4 selecionam a alternativa · Enter avança.
            </p>
          </div>
        )}

        {/* ─── ETAPA 3: RESULTADO IMEDIATO + DIPLOMINHA + GABARITO ─── */}
        {stage === "result" && lastResult && (
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Painel de Nota Imediata */}
            <div
              className={`rounded-2xl border p-5 sm:p-6 ${
                lastResult.passed
                  ? "border-[#0F766E]/40 bg-[#0F766E]/8 dark:bg-[#0F766E]/15"
                  : "border-amber-500/40 bg-amber-500/8 dark:bg-amber-500/12"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <p
                    className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] flex items-center gap-1.5 ${
                      lastResult.passed
                        ? "text-[#0F766E] dark:text-[#2DD4BF]"
                        : "text-[#D96B16] dark:text-amber-400"
                    }`}
                  >
                    {lastResult.passed ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {lastResult.distinction
                            ? "Aprovado com Distinção!"
                            : "Aprovado na Provinha da Alegria!"}
                        </span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Quase lá · Revisão Científica Recomendada</span>
                      </>
                    )}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground leading-tight">
                    {lastResult.passed
                      ? "Seu Diplominha de Participação está pronto!"
                      : "Você chegou perto — revise os pontos e tente novamente"}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {lastResult.passed
                      ? lastResult.xpAwarded + lastResult.bonusXpAwarded > 0
                        ? `Você conquistou +${
                            lastResult.xpAwarded + lastResult.bonusXpAwarded
                          } XP${
                            lastResult.passTicketAwarded > 0
                              ? " e +1 Passe para o Clube de Experiências!"
                              : " de bônus por excelência!"
                          }`
                        : "Ótima revisão ativa! Seu Diplominha oficial segue válido no seu painel."
                      : "Para desbloquear o Diplominha e o Passe de Experiência, alcance pelo menos 4 acertos (nota 7,0)."}
                  </p>
                </div>

                {/* Nota em Destaque */}
                <div className="rounded-2xl border border-border bg-card px-5 py-3.5 text-center shrink-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    Nota Final
                  </p>
                  <p className="font-mono text-3xl font-bold tabular-nums text-foreground leading-none mt-1">
                    {formatGradePtBr(lastResult.gradeTen)}
                    <span className="text-sm font-medium text-muted-foreground">/10</span>
                  </p>
                  <p className="mt-1 font-mono text-xs tabular-nums text-muted-foreground">
                    {lastResult.correctCount}/{lastResult.totalQuestions} acertos (
                    {lastResult.scorePercent}%)
                  </p>
                </div>
              </div>

              {/* Ações Principais do Resultado */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {lastResult.passed ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setStage("rewards")}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#D96B16] hover:bg-[#C05D10] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Gift className="h-4 w-4" aria-hidden="true" />
                      <span>Saber mais sobre os Prêmios</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startFreshExam(attemptSeed + 1)}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl border border-border bg-card hover:bg-muted text-sm font-semibold text-foreground transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Refazer Provinha</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => startFreshExam(attemptSeed + 1)}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Refazer Provinha Agora</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleStudyWithAlegria}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl border border-border bg-card hover:bg-muted text-sm font-semibold text-foreground transition-colors cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                      <span>Estudar erros com AlegrIA</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Diplominha de Participação (quando aprovado) */}
            {lastResult.passed && lastResult.certificateCode && (
              <>
                <ProvinhaDiplomaCard
                  studentName={studentName || getDisplayDiplomaName()}
                  onStudentNameChange={(next) => setStudentName(next)}
                  track={exam.track}
                  trackLabel={exam.trackLabel}
                  moduleTitle={exam.moduleTitle}
                  axisNumber={exam.axisNumber}
                  gradeTen={currentRecord?.bestGradeTen ?? lastResult.gradeTen}
                  scorePercent={currentRecord?.bestScorePercent ?? lastResult.scorePercent}
                  xpEarned={currentRecord?.xpEarnedTotal ?? exam.xpReward}
                  certificateCode={lastResult.certificateCode}
                  issuedAtIso={
                    currentRecord?.firstPassedAt ?? lastResult.completedAt
                  }
                  distinction={Boolean(
                    currentRecord?.distinction || lastResult.distinction
                  )}
                  initialPartnerId={selectedPartnerId}
                  onPartnerChange={setSelectedPartnerId}
                  onNavigateExternal={onClose}
                />

                {/* Roleta do Bem-Estar & Impacto Positivo desbloqueada na aprovação */}
                <section
                  aria-label="Roleta do Bem-Estar e Impacto Positivo"
                  className="rounded-2xl border border-[#E7DEC9] dark:border-slate-800 bg-[#FFFDF8] dark:bg-[#0F1829] p-5 sm:p-6 space-y-3"
                >
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#D71765] dark:text-[#F472B6]">
                      Conquista Desbloqueada · Gire sua Roleta do Bem-Estar
                    </p>
                    <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[#162033] dark:text-white">
                      Escolha o giro e descubra quem mais vai sorrir com a sua aprovação!
                    </h4>
                  </div>
                  <ProvinhaImpactRoulette
                    studentName={studentName || getDisplayDiplomaName()}
                    partnerId={selectedPartnerId}
                    compact
                  />
                </section>
              </>
            )}

            {/* Gabarito Científico Comentado (PAA v4.0) */}
            {lastResult.answers.length > 0 && (
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAnswerKey((v) => !v)}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-muted/40 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Protocolo Anti-Alucinação · PAA v4.0
                    </p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">
                      Gabarito Científico Comentado ({lastResult.correctCount}/
                      {lastResult.totalQuestions} acertos)
                    </p>
                  </div>
                  {showAnswerKey ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                </button>

                {showAnswerKey && (
                  <div className="border-t border-border divide-y divide-border">
                    {activeQuestions.map((q, idx) => {
                      const ans = lastResult.answers[idx];
                      const ok = Boolean(ans?.isCorrect);
                      return (
                        <div key={q.id} className="p-5 space-y-2.5">
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-semibold text-foreground leading-snug">
                              <span className="font-mono text-xs text-muted-foreground mr-2">
                                0{idx + 1}.
                              </span>
                              {q.prompt}
                            </p>
                            <span
                              className={`inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] shrink-0 ${
                                ok
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              {ok ? (
                                <>
                                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Acerto</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Revisar</span>
                                </>
                              )}
                            </span>
                          </div>

                          {!ok && ans && ans.selectedIndex >= 0 && (
                            <p className="text-xs text-rose-700 dark:text-rose-300">
                              Sua resposta: {q.options[ans.selectedIndex]}
                            </p>
                          )}

                          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                            Resposta correta: {q.options[q.correctIndex]}
                          </p>

                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {q.explanation}
                          </p>
                          <p className="font-mono text-[10px] text-muted-foreground">
                            Fonte: {q.source}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ─── ETAPA 4: CLUBE DE EXPERIÊNCIAS & PRÊMIOS ─── */}
        {stage === "rewards" && (
          <ProvinhaRewardsShowcase
            summary={summary}
            compact
            onStartNextExam={() => startFreshExam()}
          />
        )}
      </div>

      {/* Barra Inferior Fixa durante a Prova (ergonomia mobile <= 68px) */}
      {stage === "exam" && (
        <footer className="shrink-0 border-t border-border bg-white/95 dark:bg-[#0B1924]/95 backdrop-blur-sm px-4 sm:px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 rounded-xl border border-border bg-card hover:bg-muted text-xs sm:text-sm font-semibold text-foreground disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              disabled={currentSelected < 0}
              onClick={handleNextOrSubmit}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-xs sm:text-sm font-semibold disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              {isLastQuestion ? (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Finalizar e Ver Nota</span>
                </>
              ) : (
                <>
                  <span>Próxima Questão</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </footer>
      )}
    </div>
  );

  if (mode === "page") {
    return shellContent;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Provinha da Alegria — ${exam.moduleTitle}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/70 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      {shellContent}
    </div>
  );
}
