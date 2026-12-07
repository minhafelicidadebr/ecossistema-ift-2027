import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { permaQuestions } from "@/curso/data/axis1Content";
import { permaFramework } from "@/curso/data/courseData";
import { savePermaAssessment } from "@/curso/lib/cursoStorage";
import { useAuth } from "@/curso/hooks/useAuth";
import { Download, Sparkles, RotateCcw } from "lucide-react";
import { generateProgressPDF } from "@/curso/utils/pdfGenerator";

interface PermaChatAssessmentProps {
  onComplete?: (scores: { dimension: string; name: string; score: number }[]) => void;
}

const dimensionEmoji: Record<string, string> = {
  P: "💛", E: "🔥", R: "❤️", M: "🌿", A: "💎", V: "💜"
};

const PermaChatAssessment = ({ onComplete }: PermaChatAssessmentProps) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);
  const [animatingNext, setAnimatingNext] = useState(false);
  const { user, profile } = useAuth();
  const containerRef = useRef<HTMLDivElement>(null);

  const q = permaQuestions[currentQ];
  const totalQ = permaQuestions.length;
  const currentDim = permaFramework.find(p => p.letter === q?.dimension);

  const getScores = () => {
    const dims = ["P", "E", "R", "M", "A", "V"];
    return dims.map(d => {
      const qs = permaQuestions.filter(qq => qq.dimension === d);
      const sum = qs.reduce((acc, qq) => acc + (answers[qq.id] || 0), 0);
      return {
        dimension: d,
        score: Math.round((sum / (qs.length * 10)) * 100),
        name: permaFramework.find(p => p.letter === d)?.pt || d,
      };
    });
  };

  const handleSelectValue = async (value: number) => {
    setAnswers(prev => ({ ...prev, [q.id]: value }));
    setAnimatingNext(true);

    // Auto-advance after 400ms
    setTimeout(async () => {
      if (currentQ < totalQ - 1) {
        setCurrentQ(c => c + 1);
      } else {
        // Final question — save and show results
        const finalAnswers = { ...answers, [q.id]: value };
        const dims = ["P", "E", "R", "M", "A", "V"];
        const scores = dims.map(d => {
          const qs = permaQuestions.filter(qq => qq.dimension === d);
          const sum = qs.reduce((acc, qq) => acc + (finalAnswers[qq.id] || 0), 0);
          return {
            dimension: d,
            score: Math.round((sum / (qs.length * 10)) * 100),
            name: permaFramework.find(p => p.letter === d)?.pt || d,
          };
        });

        savePermaAssessment(user?.id || "guest", {
          axis_id: "axis-1",
          p_score: scores.find(s => s.dimension === "P")?.score || 0,
          e_score: scores.find(s => s.dimension === "E")?.score || 0,
          r_score: scores.find(s => s.dimension === "R")?.score || 0,
          m_score: scores.find(s => s.dimension === "M")?.score || 0,
          a_score: scores.find(s => s.dimension === "A")?.score || 0,
          v_score: scores.find(s => s.dimension === "V")?.score || 0,
          answers: finalAnswers,
        });
        onComplete?.(scores);
        setShowResults(true);
      }
      setAnimatingNext(false);
    }, 400);
  };

  const scaleLabels = ["Nunca", "", "", "Raramente", "", "Às vezes", "", "Frequente", "", "", "Sempre"];

  const getScaleColor = (value: number, dimColor: string) => {
    const intensity = value / 10;
    return `hsl(${dimColor} / ${0.15 + intensity * 0.85})`;
  };

  useEffect(() => {
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [currentQ, showResults]);

  if (showResults) {
    const scores = getScores();
    const avg = Math.round(scores.reduce((a, b) => a + b.score, 0) / scores.length);
    const highest = scores.reduce((a, b) => a.score > b.score ? a : b);
    const lowest = scores.reduce((a, b) => a.score < b.score ? a : b);

    return (
      <div ref={containerRef} className="space-y-3">
        {/* Results header */}
        <motion.div
          className="p-4 rounded-2xl border border-border bg-gradient-to-br from-card to-muted/30"
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-center mb-4">
            <p className="text-xs font-heading font-bold uppercase tracking-widest text-muted-foreground mb-1">Índice de Florescimento</p>
            <motion.p
              className="text-5xl font-display font-bold text-primary"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}
            >
              {avg}%
            </motion.p>
            <p className="text-xs text-muted-foreground mt-1">Baseado em {totalQ} indicadores científicos (Seligman, 2011)</p>
          </div>

          {/* Radar-like bars */}
          <div className="space-y-2.5">
            {scores.map((s, i) => {
              const dim =
                permaFramework.find((p) => p.letter === s.dimension) ??
                permaFramework[0];
              return (
                <motion.div
                  key={s.dimension}
                  className="flex items-center gap-2.5"
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-sm"
                    style={{ background: dim.color, color: "hsl(0,0%,100%)" }}>
                    {dim.letter}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className="text-xs font-heading font-bold truncate">{dim.pt}</p>
                      <span className="text-xs font-mono font-bold ml-2" style={{ color: dim.color }}>{s.score}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${dim.color}, ${dim.color}cc)` }}
                        initial={{ width: 0 }} animate={{ width: `${s.score}%` }}
                        transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Insight card */}
        <motion.div
          className="p-3 rounded-xl bg-accent/10 border border-accent/20"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        >
          <p className="text-xs font-heading font-bold text-accent mb-1">
            {dimensionEmoji[highest.dimension]} Ponto Forte: {highest.name} ({highest.score}%)
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {dimensionEmoji[lowest.dimension]} Oportunidade: {lowest.name} ({lowest.score}%).
            Diferença de {highest.score - lowest.score}pp sugere {highest.score - lowest.score > 25 ? "foco especial" : "bom equilíbrio"} nesta dimensão.
          </p>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => {
              const scores = getScores();
              generateProgressPDF({
                userName: profile?.full_name || user?.email || "Estudante",
                points: profile?.total_points || 0,
                level: { name: "Semente", emoji: "🌱", id: 1 },
                moduleProgress: [],
                permaScores: scores,
              });
            }}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-muted text-xs font-heading font-bold hover:bg-muted/80 transition-colors"
          >
            <Download className="h-3 w-3" /> Baixar PDF
          </button>
          <button
            onClick={() => { setCurrentQ(0); setAnswers({}); setShowResults(false); }}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-primary/10 text-primary text-xs font-heading font-bold hover:bg-primary/20 transition-colors"
          >
            <RotateCcw className="h-3 w-3" /> Refazer
          </button>
        </div>
      </div>
    );
  }

  // Question view
  const answeredCount = Object.keys(answers).length;
  const progressPct = ((currentQ + 1) / totalQ) * 100;
  const dimQuestions = permaQuestions.filter(qq => qq.dimension === q.dimension);
  const dimIndex = dimQuestions.findIndex(qq => qq.id === q.id) + 1;

  return (
    <div ref={containerRef} className="space-y-3">
      {/* Progress header */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {["P", "E", "R", "M", "A", "V"].map(d => {
            const dim =
              permaFramework.find((p) => p.letter === d) ?? permaFramework[0];
            const isActive = q.dimension === d;
            const dimQs = permaQuestions.filter(qq => qq.dimension === d);
            const dimDone = dimQs.filter(qq => answers[qq.id] !== undefined).length;
            const allDone = dimDone === dimQs.length;
            return (
              <div key={d}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all"
                style={{
                  background: isActive ? dim.color : allDone ? `${dim.color}40` : "hsl(var(--muted))",
                  color: isActive ? "hsl(0,0%,100%)" : allDone ? dim.color : "hsl(var(--muted-foreground))",
                  boxShadow: isActive ? `0 2px 8px ${dim.color}50` : "none",
                  transform: isActive ? "scale(1.1)" : "scale(1)",
                }}
              >
                {allDone ? "✓" : d}
              </div>
            );
          })}
        </div>
        <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
          <motion.div className="h-full rounded-full gradient-warm" animate={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">{currentQ + 1}/{totalQ}</span>
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          className="p-4 rounded-2xl border-2 transition-colors"
          style={{ borderColor: `${currentDim?.color}40`, background: `${currentDim?.color}08` }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {/* Dimension badge */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
              style={{ background: currentDim?.color, color: "hsl(0,0%,100%)" }}>
              {q.dimension}
            </div>
            <span className="text-xs font-heading font-semibold" style={{ color: currentDim?.color }}>
              {currentDim?.pt} · {dimIndex}/{dimQuestions.length}
            </span>
          </div>

          {/* Question text */}
          <p className="text-sm font-heading font-semibold leading-relaxed mb-4">{q.text}</p>

          {/* Premium scale selector */}
          <div className="space-y-2">
            <div className="flex gap-1">
              {Array.from({ length: 11 }, (_, i) => {
                const isSelected = answers[q.id] === i;
                const isHovered = hoveredValue === i;
                const isInRange = hoveredValue !== null && i <= hoveredValue;
                return (
                  <motion.button
                    key={i}
                    onClick={() => handleSelectValue(i)}
                    onMouseEnter={() => setHoveredValue(i)}
                    onMouseLeave={() => setHoveredValue(null)}
                    className="flex-1 relative"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    disabled={animatingNext}
                  >
                    <div
                      className="aspect-square rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-150 cursor-pointer"
                      style={{
                        background: isSelected
                          ? currentDim?.color
                          : isInRange
                            ? `${currentDim?.color}50`
                            : "hsl(var(--muted))",
                        color: isSelected
                          ? "hsl(0,0%,100%)"
                          : isHovered
                            ? currentDim?.color
                            : "hsl(var(--muted-foreground))",
                        boxShadow: isSelected
                          ? `0 3px 12px ${currentDim?.color}50`
                          : isHovered
                            ? `0 2px 8px ${currentDim?.color}30`
                            : "none",
                        border: isHovered && !isSelected ? `2px solid ${currentDim?.color}60` : "2px solid transparent",
                      }}
                    >
                      {i}
                    </div>
                    {isSelected && (
                      <motion.div
                        className="absolute -top-1 -right-1 w-3 h-3 rounded-full flex items-center justify-center"
                        style={{ background: currentDim?.color }}
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                      >
                        <span className="text-[7px] text-white">✓</span>
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground font-body px-1">
              <span>Nunca / Discordo</span>
              <span>Sempre / Concordo</span>
            </div>
          </div>

          {/* Hover feedback */}
          {hoveredValue !== null && (
            <motion.div
              className="mt-2 text-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            >
              <span className="text-xs font-heading font-bold px-3 py-1 rounded-full"
                style={{ background: `${currentDim?.color}15`, color: currentDim?.color }}>
                {hoveredValue === 0 ? "Nunca" : hoveredValue <= 2 ? "Raramente" : hoveredValue <= 4 ? "Às vezes" : hoveredValue <= 6 ? "Com alguma frequência" : hoveredValue <= 8 ? "Frequentemente" : hoveredValue === 9 ? "Quase sempre" : "Sempre"} ({hoveredValue}/10)
              </span>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation hint */}
      {animatingNext && (
        <motion.p
          className="text-center text-xs text-muted-foreground font-body"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        >
          <Sparkles className="inline h-3 w-3 mr-1" />
          Avançando...
        </motion.p>
      )}
    </div>
  );
};

export default PermaChatAssessment;
