import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  ArrowRight,
  RotateCcw,
  Target,
  BookOpen,
  Sparkles,
  Gauge,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { resolveQuiz } from "@/curso/data/contentResolver";
import ModuleRagBridgePanel from "./ModuleRagBridgePanel";

interface QuizActivityProps {
  moduleId: string;
}

type ConfidenceLevel = "low" | "medium" | "high";

const CONFIDENCE_OPTIONS: readonly {
  id: ConfidenceLevel;
  label: string;
  hint: string;
}[] = [
  { id: "low", label: "Baixa", hint: "Palpite / dúvida" },
  { id: "medium", label: "Parcial", hint: "Lembro a ideia" },
  { id: "high", label: "Certeza", hint: "Segurança alta" },
];

function getCalibrationInsight(
  confidence: ConfidenceLevel | null,
  isCorrect: boolean
): string | null {
  if (!confidence) return null;
  if (confidence === "high" && !isCorrect) {
    return "Hiperconfiança detectada (efeito Metcalfe): corrigir um erro de alta confiança produz um dos maiores ganhos de retenção em memória de longo prazo.";
  }
  if (confidence === "high" && isCorrect) {
    return "Calibração precisa: sua segurança correspondeu ao domínio científico do conceito.";
  }
  if (confidence === "low" && isCorrect) {
    return "Acerto com baixa confiança: revise a justificativa abaixo para transformar intuição em memória consolidada.";
  }
  if (confidence === "medium" && isCorrect) {
    return "Consolidação ativa: recuperar uma memória parcial fortalece o traço neural (efeito de testagem).";
  }
  return "Calibração honesta: reconhecer a dúvida antes da resposta orienta exatamente o que revisar nos Flashcards SM-2.";
}

const QuizActivity = ({ moduleId }: QuizActivityProps) => {
  const questions = resolveQuiz(moduleId);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<boolean[]>([]);
  const [calibratedHits, setCalibratedHits] = useState(0);

  // Reset cleanly when switching modules
  useEffect(() => {
    setCurrentQ(0);
    setSelected(null);
    setConfidence(null);
    setShowResult(false);
    setScore(0);
    setAnswered([]);
    setCalibratedHits(0);
  }, [moduleId]);

  // Neuro-Flow shortcuts: 1-4 / A-D answer, Enter/Space advance
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      ) {
        return;
      }
      if (questions.length === 0 || answeredRef.length === questions.length) {
        return;
      }
      const qq = questions[currentQ];
      if (!qq) return;
      const k = e.key.toLowerCase();
      const idx =
        "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
      if (!showResult && idx >= 0 && idx < qq.options.length) {
        e.preventDefault();
        handleAnswer(idx);
      } else if (showResult && (e.key === "Enter" || e.code === "Space")) {
        e.preventDefault();
        nextQuestion();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const answeredRef = answered;

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
        <div className="p-8 text-center">
          <p className="text-muted-foreground">
            Nenhuma questão disponível para este módulo.
          </p>
        </div>
        <ModuleRagBridgePanel moduleId={moduleId} variant="quiz" />
      </div>
    );
  }

  const q = questions[currentQ] ?? questions[0];
  const isCorrect = selected === q.correct;
  const isFinished = answered.length === questions.length;
  const calibrationNote = showResult
    ? getCalibrationInsight(confidence, isCorrect)
    : null;

  const handleAnswer = (idx: number) => {
    if (showResult) return;
    const hit = idx === q.correct;
    setSelected(idx);
    setShowResult(true);
    if (hit) setScore((s) => s + 1);
    if (
      (confidence === "high" && hit) ||
      (confidence === "low" && !hit) ||
      (confidence === "medium" && hit)
    ) {
      setCalibratedHits((c) => c + 1);
    }
    setAnswered((a) => [...a, hit]);
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setConfidence(null);
      setShowResult(false);
    }
  };

  const restart = () => {
    setCurrentQ(0);
    setSelected(null);
    setConfidence(null);
    setShowResult(false);
    setScore(0);
    setAnswered([]);
    setCalibratedHits(0);
  };

  const handleOpenSocratic = () => {
    const chosenText = selected !== null ? q.options[selected] : "";
    const rightText = q.options[q.correct];
    const prompt = `AlegrIA, ative o Modo Socrático (skill socratic_scaffolder) sobre a questão do módulo ${moduleId.toUpperCase()}: "${q.question}". Minha resposta foi "${chosenText}" (${isCorrect ? "correta" : `gabarito: "${rightText}"`}). Me faça 1 pergunta curta para consolidar o mecanismo científico (${q.source}) e a trava PAA correspondente.`;
    window.dispatchEvent(
      new CustomEvent("alegria:ask-context", { detail: { prompt } })
    );
    window.dispatchEvent(new CustomEvent("alegria:focus-chat"));
  };

  const difficultyLabel =
    q.difficulty === "basic"
      ? "Básico"
      : q.difficulty === "intermediate"
        ? "Intermediário"
        : "Avançado";

  if (isFinished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
        <motion.div
          className="p-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-6xl mb-4">
            {pct >= 80 ? "🏆" : pct >= 60 ? "🌟" : "📚"}
          </div>
          <h2 className="text-3xl font-display font-bold mb-2">
            {pct >= 80
              ? "Excelente!"
              : pct >= 60
                ? "Bom trabalho!"
                : "Continue estudando!"}
          </h2>
          <p className="text-4xl font-display font-bold tabular-nums text-primary mb-2">
            {pct}%
          </p>
          <p className="text-muted-foreground font-body mb-2 tabular-nums">
            {score} de {questions.length} questões corretas · +{score * 25} IFT
            {calibratedHits > 0
              ? ` · ${calibratedHits} calibrações metacognitivas`
              : ""}
          </p>
          <p className="text-xs text-muted-foreground mb-6">
            Próximo passo de neuroaprendizagem: consolide os erros nos
            Flashcards SM-2 ou abra o Modo Socrático abaixo.
          </p>
          <Button
            onClick={restart}
            className="rounded-full gradient-warm border-0 font-heading"
            style={{ color: "hsl(0,0%,100%)" }}
          >
            <RotateCcw className="mr-2 h-4 w-4" /> Tentar Novamente
          </Button>
        </motion.div>
        <ModuleRagBridgePanel moduleId={moduleId} variant="quiz" defaultOpen />
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      <div className="p-5 border-b border-border flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Target className="h-5 w-5 text-primary shrink-0" />
          <div>
            <h3 className="font-heading font-bold">
              Quiz Adaptativo · Recuperação Ativa
            </h3>
            <p className="text-xs text-muted-foreground tabular-nums">
              Questão {currentQ + 1} de {questions.length} · Nível{" "}
              {difficultyLabel}
            </p>
          </div>
        </div>
        <span className="font-mono text-[11px] font-semibold text-muted-foreground tabular-nums">
          {score}/{answered.length} acertos
        </span>
      </div>

      <div className="px-5 pt-4">
        <Progress
          value={((currentQ + 1) / questions.length) * 100}
          className="h-2"
        />
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <p className="text-lg font-heading font-bold mb-4">{q.question}</p>

            {/* Metacognitive confidence calibration pre-selector */}
            {!showResult && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/30 px-3.5 py-2.5">
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
                  <Gauge className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <strong className="font-semibold text-foreground">
                    Calibração metacognitiva:
                  </strong>{" "}
                  qual sua confiança antes de responder?
                </span>
                <div
                  role="group"
                  aria-label="Nível de confiança antes de responder"
                  className="inline-flex items-center gap-1"
                >
                  {CONFIDENCE_OPTIONS.map((opt) => {
                    const active = confidence === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setConfidence(active ? null : opt.id)
                        }
                        title={opt.hint}
                        className={`min-h-[30px] px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                            : "bg-card border border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-3">
              {q.options.map((opt, i) => {
                let style = "bg-muted hover:bg-muted/80 border-transparent";
                if (showResult) {
                  if (i === q.correct)
                    style = "bg-accent/10 border-accent text-accent";
                  else if (i === selected)
                    style =
                      "bg-destructive/10 border-destructive text-destructive";
                  else style = "bg-muted/50 border-transparent opacity-50";
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={showResult}
                    className={`w-full p-4 rounded-xl text-left font-body text-sm border-2 transition-all flex items-center gap-3 ${style}`}
                  >
                    <span className="w-8 h-8 rounded-full bg-background flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {!showResult && (
                      <kbd className="hidden md:inline text-[10px] text-muted-foreground border border-border rounded px-1.5">
                        {i + 1}
                      </kbd>
                    )}
                    {showResult && i === q.correct && (
                      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    )}
                    {showResult && i === selected && i !== q.correct && (
                      <XCircle className="h-5 w-5 text-destructive shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {showResult && (
            <motion.div
              className={`mt-6 p-4 rounded-xl border ${
                isCorrect
                  ? "bg-accent/5 border-accent/20"
                  : "bg-destructive/5 border-destructive/20"
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p
                className={`text-sm font-heading font-bold mb-1 ${
                  isCorrect ? "text-accent" : "text-destructive"
                }`}
              >
                {isCorrect ? "✅ Correto!" : "❌ Não foi dessa vez"}
              </p>
              <p className="text-sm font-body text-muted-foreground">
                {q.explanation}
              </p>
              <p className="text-xs font-mono text-muted-foreground mt-2 flex items-center gap-1">
                <BookOpen className="h-3 w-3 shrink-0" /> {q.source}
              </p>

              {calibrationNote && (
                <p className="mt-2.5 text-xs font-body text-foreground/85 rounded-lg bg-background/70 border border-border px-3 py-2">
                  <strong className="font-semibold">Metacognição:</strong>{" "}
                  {calibrationNote}
                </p>
              )}

              {!isCorrect && (
                <p className="mt-2.5 text-xs font-body rounded-lg bg-background/70 border border-border p-2.5">
                  🔁 <strong>Reparação do erro:</strong> antes de seguir,
                  explique com suas palavras por que a alternativa{" "}
                  <strong>{String.fromCharCode(65 + q.correct)}</strong> está
                  correta — depois revise este conceito nos Flashcards SM-2 ou
                  no Modo Socrático.
                  <span className="block text-[10px] text-muted-foreground mt-1">
                    Metcalfe (2017) — Learning from Errors
                  </span>
                </p>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {currentQ < questions.length - 1 && (
                  <Button
                    onClick={nextQuestion}
                    size="sm"
                    className="rounded-full font-heading text-xs"
                  >
                    Próxima <ArrowRight className="ml-1 h-3 w-3" />{" "}
                    <kbd className="hidden md:inline ml-1 opacity-70 text-[10px]">
                      Enter
                    </kbd>
                  </Button>
                )}
                <button
                  type="button"
                  onClick={handleOpenSocratic}
                  className="min-h-[34px] px-3 rounded-full border border-border bg-card hover:bg-muted text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Aprofundar no Modo Socrático (AlegrIA)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ModuleRagBridgePanel moduleId={moduleId} variant="quiz" />
    </div>
  );
};

export default QuizActivity;

