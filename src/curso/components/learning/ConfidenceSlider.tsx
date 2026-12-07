import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Check } from "lucide-react";

interface Props {
  /** Pergunta para o usuário antes da prática (ex: "Qual a chance de você acertar este quiz?") */
  question?: string;
  /** Callback quando usuário envia confiança (0-100) */
  onCommit?: (confidence: number) => void;
  /** Score real após a prática (0-100) — quando definido, mostra calibração */
  actualScore?: number;
  className?: string;
}

/**
 * Aprimoramento #06 — Calibragem Metacognitiva (Dunlosky & Metcalfe, 2009)
 * Slider 0–100 antes de quizzes; após, mostra gap entre confiança e desempenho.
 */
const ConfidenceSlider = ({
  question = "Antes de começar — qual sua confiança em acertar?",
  onCommit,
  actualScore,
  className = "",
}: Props) => {
  const [value, setValue] = useState(60);
  const [committed, setCommitted] = useState(false);

  const gap =
    actualScore !== undefined && committed ? Math.abs(value - actualScore) : null;
  const calibrationLabel =
    gap === null
      ? null
      : gap < 10
      ? { text: "Excelente calibração", tone: "hsl(145 54% 41%)" }
      : gap < 25
      ? { text: "Calibração razoável", tone: "hsl(48 100% 45%)" }
      : value > (actualScore ?? 0)
      ? { text: "Excesso de confiança", tone: "hsl(18 95% 52%)" }
      : { text: "Subestimou seu domínio", tone: "hsl(212 90% 55%)" };

  return (
    <div
      className={`rounded-2xl border border-border bg-card p-5 shadow-card ${className}`}
      role="group"
      aria-label="Calibragem metacognitiva"
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Brain className="w-5 h-5 text-primary" />
        </div>
        <div>
          <div className="text-[10px] font-heading font-bold uppercase tracking-wider text-primary">
            #06 · Metacognição
          </div>
          <p className="font-heading text-sm font-semibold mt-0.5">{question}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={value}
          onChange={(e) => !committed && setValue(Number(e.target.value))}
          disabled={committed}
          aria-valuetext={`${value} por cento de confiança`}
          className="w-full accent-primary"
        />
        <div className="font-display text-2xl font-bold tabular-nums w-14 text-right">
          {value}%
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!committed ? (
          <motion.button
            key="commit"
            onClick={() => {
              setCommitted(true);
              onCommit?.(value);
            }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 w-full px-4 py-2.5 rounded-full bg-foreground text-background text-sm font-heading font-bold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" /> Registrar confiança
          </motion.button>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-xl border border-border bg-muted/40 p-3"
          >
            <div className="text-[10px] font-heading font-bold uppercase tracking-wider text-muted-foreground">
              Sua aposta registrada: {value}%
            </div>
            {calibrationLabel && (
              <div
                className="mt-1 text-sm font-heading font-bold"
                style={{ color: calibrationLabel.tone }}
              >
                {calibrationLabel.text} · gap {gap}%
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConfidenceSlider;
