import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Info,
  MessageCircle,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { InteractiveScientificArticle } from "@/lib/youth-academy/interactiveArticlesData";
import { getScientificDossier } from "@/lib/youth-academy/scientificDossiersData";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import {
  evaluateMetacognitiveCalibration,
  type ConfidenceLevel,
} from "@/lib/youth-academy/neuroLearningEngine";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import SomaticAtlas14Lab from "./SomaticAtlas14Lab";
import SocialContagionLivingNetwork from "./SocialContagionLivingNetwork";
import HappinessHologramObservatory from "./HappinessHologramObservatory";
import HedonicTreadmillArena from "./HedonicTreadmillArena";
import Harvard85LifeJourneyLab from "./Harvard85LifeJourneyLab";
import IllusionsMindLab from "./IllusionsMindLab";
import AttentionRadarLab from "./AttentionRadarLab";
import WoopArchitectStudio from "./WoopArchitectStudio";
import NeuroLearningToolkit from "./NeuroLearningToolkit";
import ScientificDossierModal from "./ScientificDossierModal";

interface Props {
  article: InteractiveScientificArticle;
  isCompleted: boolean;
  onCompleteArticle: (articleId: string, moduleId: string, xp: number, score: number) => void;
  onCompleteSomaticEmotion?: (emotionId: string, accuracyPercent: number) => void;
}

/* ─── ALL 8 CINEMATOGRAPHIC GAMELABS ARE MODULAR COMPONENTS ─── */


/* ─── MAIN UNIFIED ARTICLE + LAB STAGE COMPONENT ─── */
export default function InteractiveArticleLabStage({
  article,
  isCompleted,
  onCompleteArticle,
  onCompleteSomaticEmotion,
}: Props) {
  const questions = useMemo(
    () => (article.microQuizzes?.length ? article.microQuizzes : [article.microQuiz]),
    [article.microQuizzes, article.microQuiz],
  );
  const [activeQIndex, setActiveQIndex] = useState(0);
  const [answersByIndex, setAnswersByIndex] = useState<Record<number, number>>({});
  const [confidenceByIndex, setConfidenceByIndex] = useState<Record<number, ConfidenceLevel>>({});
  const [quizClaimed, setQuizClaimed] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);

  const dossier = useMemo(() => getScientificDossier(article.id), [article.id]);

  useEffect(() => {
    setActiveQIndex(0);
    setAnswersByIndex({});
    setConfidenceByIndex({});
    setQuizClaimed(false);
    setDossierOpen(false);
  }, [article.id]);

  const currentQuestion = questions[activeQIndex] ?? questions[0];
  const selectedOption = answersByIndex[activeQIndex] ?? null;
  const currentConfidence: ConfidenceLevel = confidenceByIndex[activeQIndex] ?? "unsure";

  const correctCount = useMemo(
    () =>
      questions.reduce(
        (acc, q, idx) => (answersByIndex[idx] === q.correctIndex ? acc + 1 : acc),
        0,
      ),
    [questions, answersByIndex],
  );
  const answeredCount = Object.keys(answersByIndex).length;
  const allQuestionsAnswered = answeredCount === questions.length;

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    const nextAnswers = { ...answersByIndex, [activeQIndex]: idx };
    setAnswersByIndex(nextAnswers);

    const isRight = idx === currentQuestion.correctIndex;
    const nextAnsweredCount = Object.keys(nextAnswers).length;
    const nextCorrectCount = questions.reduce(
      (acc, q, qIdx) => (nextAnswers[qIdx] === q.correctIndex ? acc + 1 : acc),
      0,
    );

    if (nextAnsweredCount === questions.length && !quizClaimed) {
      setQuizClaimed(true);
      const score = Math.round((nextCorrectCount / questions.length) * 100);
      onCompleteArticle(article.id, article.moduleId, article.xpReward, score);
      triggerAcademyCelebration({
        variant: nextCorrectCount === questions.length ? "spotlight_ovation" : "alegria_cheer_card",
        milestone: "quiz_mastery",
        title:
          nextCorrectCount === questions.length
            ? "Domínio Total nas 3 Dimensões!"
            : `Desafio Temático Concluído (${nextCorrectCount}/${questions.length})!`,
        subtitle: "Excelente recuperação ativa — seu aprendizado acabou de virar memória duradoura.",
        xpLabel: `+${article.xpReward} XP`,
        contextLabel: `${article.code} · Pilar ${article.permaPillar}`,
      });
    } else if (isRight) {
      triggerAcademyCelebration({
        milestone: "correct_answer",
        title: "Muito bem! Resposta certa!",
        subtitle: "Você conectou evidência científica e vida prática com precisão.",
        contextLabel: `${article.code} · Q${activeQIndex + 1}/${questions.length}`,
      });
    }
  };

  const handleRetryCurrentQuestion = () => {
    setAnswersByIndex((prev) => {
      const next = { ...prev };
      delete next[activeQIndex];
      return next;
    });
  };

  const currentMetaEval = useMemo(() => {
    if (selectedOption === null) return null;
    return evaluateMetacognitiveCalibration(
      currentConfidence,
      selectedOption === currentQuestion.correctIndex,
    );
  }, [selectedOption, currentConfidence, currentQuestion.correctIndex]);

  return (
    <article className="rounded-2xl bg-card border border-border overflow-hidden">
      {/* Editorial & GameLab Article Header */}
      <div className="p-6 sm:p-8 border-b border-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.13em] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
              {article.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>Pilar {article.permaPillar}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readingMinutes} min jogáveis</span>
            <span aria-hidden="true">·</span>
            <span>Evidência: {article.evidenceLevel}</span>
          </div>
          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Fase Concluída</span>
            </span>
          )}
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground leading-tight [text-wrap:balance]">
          {article.title}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
          {article.narrativeIntro}
        </p>

        {/* GameLab 3-Step Flow + Verifiable Dossier & AlegrIA Debrief Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="font-mono text-xs text-muted-foreground">
            Fonte: <strong className="text-foreground font-medium">{article.authors}</strong> ({article.year}) · {article.journal}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDossierOpen(true)}
              className="min-h-[40px] px-3.5 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
              <span>Dossiê Científico & Fontes</span>
            </button>
            <button
              type="button"
              onClick={() => openGlobalAlegriaChat({ prompt: dossier.alegriaDebriefPrompt })}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Debriefing com a AlegrIA</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Interactive Simulation Stage */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-foreground">
          <div className="flex items-center gap-2 font-semibold">
            <Activity className="w-4 h-4 text-[#D96B16] dark:text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>{article.interactivePrompt}</span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            1. Teste · 2. Explore · 3. Desbloqueie +{article.xpReward} XP
          </span>
        </div>

        {article.simulationKind === "somatic_body_map" && (
          <SomaticAtlas14Lab onEmotionChecked={onCompleteSomaticEmotion} />
        )}
        {article.simulationKind === "cognitive_illusions" && <IllusionsMindLab />}
        {article.simulationKind === "harvard_85_years" && <Harvard85LifeJourneyLab />}
        {article.simulationKind === "social_contagion_3d" && <SocialContagionLivingNetwork />}
        {article.simulationKind === "happiness_formula" && <HappinessHologramObservatory />}
        {article.simulationKind === "hedonic_treadmill" && <HedonicTreadmillArena />}
        {article.simulationKind === "mind_wandering" && <AttentionRadarLab />}
        {article.simulationKind === "woop_if_then" && <WoopArchitectStudio />}
      </div>

      <ScientificDossierModal
        article={article}
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
      />

      {/* Key Takeaways & PAA v2.0 Scientific Nuance */}
      <div className="px-6 sm:px-8 pb-6 sm:pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-border pt-6">
        <div className="lg:col-span-7 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
            Síntese Científica Aplicada
          </p>
          <ul className="space-y-2.5">
            {article.keyTakeaways.map((point, idx) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-foreground/90 leading-relaxed">
                <span className="font-mono text-xs font-bold text-muted-foreground mt-0.5 tabular-nums">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-muted/40 dark:bg-slate-900/60 border border-border p-5 space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-foreground">
            <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
            <span>Nuance Metodológica (PAA v2.0)</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{article.paaNuance}</p>
          <p className="text-[11px] text-muted-foreground/90 flex items-center gap-1.5 pt-1">
            <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Conteúdo educativo de prevenção e promoção — não substitui cuidado clínico.</span>
          </p>
        </div>
      </div>

      {/* 6 Neuro-Learning Innovations Station */}
      <NeuroLearningToolkit
        articleId={article.id}
        articleTitle={article.title}
        moduleId={article.moduleId}
      />

      {/* Multi-Question Active-Recall & Metacognitive Mastery Check -> Awards XP */}
      <div className="px-6 sm:px-8 py-6 bg-muted/30 dark:bg-slate-900/50 border-t border-border space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D96B16] dark:text-[#FBBF24]" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-[0.13em] font-semibold text-foreground">
                Desafio Temático ({answeredCount}/{questions.length} perguntas) · +{article.xpReward} XP
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Responda às {questions.length} questões progressivas (conceito, vida real e nuance científica) calibrando sua confiança.
            </p>
          </div>

          {/* 3-Question Stepper */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Etapas do desafio temático">
            {questions.map((q, qIdx) => {
              const ans = answersByIndex[qIdx];
              const isCurrent = qIdx === activeQIndex;
              const isRight = ans !== undefined && ans === q.correctIndex;
              const isWrong = ans !== undefined && ans !== q.correctIndex;
              return (
                <button
                  key={q.question}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => setActiveQIndex(qIdx)}
                  className={`min-h-[38px] px-3 rounded-lg border font-mono text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                    isCurrent
                      ? "bg-foreground text-background border-foreground"
                      : isRight
                        ? "bg-emerald-500/12 border-emerald-600/60 text-foreground"
                        : isWrong
                          ? "bg-rose-500/12 border-rose-600/60 text-foreground"
                          : "bg-card border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>Q{qIdx + 1}</span>
                  <span className="hidden sm:inline font-sans font-medium">
                    · {q.tierLabel ?? `Etapa ${qIdx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Confidence Calibration Dial (Metacognition) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              Sua confiança antes de responder:
            </span>
            <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-card border border-border">
              {(
                [
                  { id: "guess", label: "Palpite" },
                  { id: "unsure", label: "Quase certo" },
                  { id: "certain", label: "Certeza" },
                ] as const
              ).map((lvl) => {
                const active = currentConfidence === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() =>
                      setConfidenceByIndex((prev) => ({ ...prev, [activeQIndex]: lvl.id }))
                    }
                    className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold transition-colors disabled:opacity-65 ${
                      active
                        ? "bg-[#0F766E] text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lvl.label}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="font-mono text-[11px] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
            Pergunta {activeQIndex + 1} de {questions.length} ·{" "}
            {currentQuestion.tierLabel ?? "Aplicação Temática"}
          </span>
        </div>

        <p className="font-editorial text-base sm:text-lg font-semibold text-foreground leading-snug">
          {currentQuestion.question}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {currentQuestion.options.map((opt, idx) => {
            const isChosen = selectedOption === idx;
            const isCorrect = selectedOption !== null && idx === currentQuestion.correctIndex;
            const isWrong = isChosen && idx !== currentQuestion.correctIndex;

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectOption(idx)}
                disabled={selectedOption !== null}
                className={`min-h-[56px] p-4 rounded-xl border text-left text-xs sm:text-sm leading-snug transition-colors flex items-start gap-2.5 ${
                  isCorrect
                    ? "bg-emerald-500/10 border-emerald-600 text-foreground"
                    : isWrong
                      ? "bg-rose-500/10 border-rose-600 text-foreground"
                      : "bg-card border-border hover:border-foreground/40 text-foreground"
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : isWrong ? (
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                ) : (
                  <Flame className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                )}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div className="rounded-xl bg-card border border-border p-4 space-y-2.5">
            {currentMetaEval && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  className={`font-mono font-bold uppercase tracking-[0.1em] ${
                    currentMetaEval.isHypercorrection
                      ? "text-[#D96B16] dark:text-[#FBBF24]"
                      : "text-[#0F766E] dark:text-[#5EEAD4]"
                  }`}
                >
                  Metacognição · {currentMetaEval.label}
                </span>
                {selectedOption !== currentQuestion.correctIndex && (
                  <button
                    type="button"
                    onClick={handleRetryCurrentQuestion}
                    className="text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4] hover:underline"
                  >
                    Refazer esta pergunta
                  </button>
                )}
              </div>
            )}

            <p className="text-xs sm:text-sm text-foreground leading-relaxed">
              <strong>Por que isso importa:</strong> {currentQuestion.explanation}
            </p>
            {currentMetaEval && (
              <p className="text-xs text-muted-foreground leading-relaxed">
                {currentMetaEval.insight}
              </p>
            )}

            {activeQIndex < questions.length - 1 && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setActiveQIndex((prev) => prev + 1)}
                  className="min-h-[42px] px-4 rounded-xl bg-foreground text-background text-xs font-semibold transition-opacity hover:opacity-90"
                >
                  Ir para Pergunta {activeQIndex + 2} de {questions.length} →
                </button>
              </div>
            )}
          </div>
        )}

        {allQuestionsAnswered && (
          <div className="rounded-2xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.13em] text-[#0F766E] dark:text-[#5EEAD4] font-bold">
                Verificação Temática Concluída · {correctCount}/{questions.length} acertos · +{article.xpReward} XP
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                {correctCount === questions.length
                  ? "Domínio completo nas 3 dimensões: conceito científico, transferência para o dia a dia e leitura crítica."
                  : "Ótimo treino ativo! Você pode clicar em qualquer etapa acima para revisar e transformar cada erro em memória duradoura."}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openGlobalAlegriaChat({
                  prompt: `Concluí as ${questions.length} perguntas do desafio temático de "${article.title}" com ${correctCount}/${questions.length} acertos. Pode me fazer 1 pergunta bônus criativa sobre como aplicar isso na minha semana?`,
                })
              }
              className="min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Pergunta bônus com a AlegrIA</span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
