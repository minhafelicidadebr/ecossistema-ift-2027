import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Download, BookOpen, ArrowLeft, Info, RotateCcw, CalendarCheck, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { permaQuestions } from "@/curso/data/axis1Content";
import { permaFramework } from "@/curso/data/courseData";
import { generateProgressPDF } from "@/curso/utils/pdfGenerator";
import { savePermaAssessment } from "@/curso/lib/cursoStorage";
import { useAuth } from "@/curso/hooks/useAuth";
import { prescribeSevenDayProtocol, type PermaPillar } from "@/lib/knowledge";
import avatarAlegria from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";

interface PermaAssessmentProps {
  moduleId?: string;
  onClose: () => void;
}

// Frases de efeito da AlegrIA por dimensão (anti-alucinação: alinhadas à literatura PERMA+V de Seligman 2011 / Butler & Kern 2016)
const INTROS: Record<string, string[]> = {
  P: [
    "Vamos começar pelas **Emoções Positivas** 🌸 — a base hedônica do florescer.",
    "Continuando em **P**, mais uma sobre o seu repertório afetivo positivo ✨",
    "Ainda em **Positive Emotions** — sua resposta nutre o radar.",
    "Última de **P** 💛 Próxima dimensão chegando!",
  ],
  E: [
    "Agora **Engajamento** 🎯 — o Flow de Csikszentmihalyi mora aqui.",
    "Mais uma de **E** — como você se entrega ao que faz?",
    "Engajamento profundo é um preditor robusto de bem-estar 🔬",
    "Fechando **E** com chave de ouro 🗝️",
  ],
  R: [
    "Bora para **Relacionamentos** 🤝 — o fator #1 no Harvard Study (Waldinger, 85 anos de pesquisa).",
    "Conexões de qualidade > quantidade. Mais uma de **R** 💞",
    "**R** é onde a felicidade se torna compartilhada.",
    "Última de **Relacionamentos** — obrigada pela honestidade! 🌷",
  ],
  M: [
    "**Meaning** 🌟 — propósito segundo Frankl e Seligman.",
    "Sentido transcende o prazer. Mais uma de **M** ✨",
    "Significado é o combustível do florescimento duradouro.",
    "Última de **M** 🎯 Vamos seguir!",
  ],
  A: [
    "Agora **Accomplishment** 🏆 — o senso de realização.",
    "Vitórias importam, mesmo as pequenas. Mais uma de **A** 💪",
    "Realização gera autoeficácia (Bandura, 1997).",
    "Fechando **A** — quase lá! 🚀",
  ],
  V: [
    "Por fim, **Vitalidade** 🌿 — saúde e energia (Butler & Kern, 2016).",
    "Corpo e mente em sintonia. Mais uma de **V** ⚡",
    "Vitalidade física é o solo do PERMA.",
    "Última pergunta! Você está finalizando seu mapa de florescimento 🎉",
  ],
};

const dimIndex = (dim: string, qId: string) => {
  const sameDim = permaQuestions.filter((q) => q.dimension === dim);
  return sameDim.findIndex((q) => q.id === qId);
};

const PermaAssessment = ({ moduleId, onClose }: PermaAssessmentProps) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [showMethodology, setShowMethodology] = useState(false);
  const [saving, setSaving] = useState(false);
  const { user } = useAuth();
  const chatEndRef = useRef<HTMLDivElement>(null);

  const q = permaQuestions[currentQ];
  const totalQ = permaQuestions.length;
  const currentDim = permaFramework.find((p) => p.letter === q?.dimension);
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / totalQ) * 100);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [currentQ, showResults]);

  const getScores = () => {
    const dims = ["P", "E", "R", "M", "A", "V"];
    return dims.map((d) => {
      const qs = permaQuestions.filter((qq) => qq.dimension === d);
      const sum = qs.reduce((acc, qq) => acc + (answers[qq.id] || 0), 0);
      return {
        dimension: d,
        score: Math.round((sum / (qs.length * 10)) * 100),
        name: permaFramework.find((p) => p.letter === d)?.pt || d,
      };
    });
  };

  const finish = async (finalAnswers: Record<string, number>) => {
    setSaving(true);
    const dims = ["P", "E", "R", "M", "A", "V"];
    const scores: Record<string, number> = {};
    dims.forEach((d) => {
      const qs = permaQuestions.filter((qq) => qq.dimension === d);
      const sum = qs.reduce((acc, qq) => acc + (finalAnswers[qq.id] || 0), 0);
      scores[d] = Math.round((sum / (qs.length * 10)) * 100);
    });
    savePermaAssessment(user?.id || "guest", {
      axis_id: "axis-1",
      p_score: scores.P,
      e_score: scores.E,
      r_score: scores.R,
      m_score: scores.M,
      a_score: scores.A,
      v_score: scores.V,
      answers: finalAnswers,
    });
    setSaving(false);
    setShowResults(true);
  };

  const handleAnswer = (value: number) => {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    if (currentQ < totalQ - 1) {
      setTimeout(() => setCurrentQ((c) => c + 1), 280);
    } else {
      setTimeout(() => finish(next), 380);
    }
  };

  const goBack = () => {
    if (currentQ > 0) setCurrentQ((c) => c - 1);
  };

  const restart = () => {
    setAnswers({});
    setCurrentQ(0);
    setShowResults(false);
  };

  const handleDownloadPDF = () => {
    const scores = getScores();
    generateProgressPDF({
      userName: "Estudante",
      points: 0,
      level: { name: "Semente", emoji: "🌱", id: 1 },
      moduleProgress: [],
      permaScores: scores,
    });
  };

  // ===== Avatar component =====
  const Avatar = ({ size = 40 }: { size?: number }) => (
    <div
      className="relative rounded-full overflow-hidden ring-2 ring-primary/30 shadow-md shrink-0"
      style={{ width: size, height: size }}
    >
      <img src={avatarAlegria} alt="AlegrIA" className="w-full h-full object-cover" />
      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent ring-2 ring-card" />
    </div>
  );

  // ===== Methodology Sheet =====
  const MethodologySheet = () => (
    <AnimatePresence>
      {showMethodology && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 z-20 bg-card/95 backdrop-blur-sm overflow-y-auto"
        >
          <div className="p-5 md:p-7 max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-extrabold text-xl flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" /> Metodologia PERMA+V
              </h3>
              <button onClick={() => setShowMethodology(false)} className="p-2 rounded-full hover:bg-muted" aria-label="Fechar">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 text-sm font-body text-foreground/85 leading-relaxed">
              <p>
                <strong>PERMA+V</strong> é o modelo de florescimento humano de <strong>Martin Seligman</strong> (Universidade da Pensilvânia,
                2011, livro <em>Flourish</em>), estendido com <strong>Vitalidade</strong> por
                <strong> Butler & Kern (2016)</strong> no instrumento <em>PERMA-Profiler</em>.
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {permaFramework.map((d) => (
                  <div key={d.letter} className="rounded-xl border border-border/60 p-3 bg-muted/30">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white" style={{ background: d.color }}>{d.letter}</span>
                      <span className="font-heading font-bold text-sm">{d.pt}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{d.description}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-accent/10 border border-accent/20 p-3">
                <p className="text-xs">
                  <strong>Como responder:</strong> escala de <strong>0 a 10</strong>, onde <strong>0 = Nunca/Discordo totalmente</strong> e
                  <strong> 10 = Sempre/Concordo totalmente</strong>. Responda com base nas <em>últimas 2 semanas</em>. Não há respostas certas — apenas honestas.
                </p>
              </div>
              <p className="text-xs text-muted-foreground italic">
                Fontes: Seligman, M. (2011) <em>Flourish</em>; Butler, J. & Kern, M.L. (2016) <em>The PERMA-Profiler</em>, Int. J. of Wellbeing 6(3).
              </p>
            </div>
            <Button onClick={() => setShowMethodology(false)} className="w-full mt-5 rounded-full gradient-warm border-0 font-heading" style={{ color: "hsl(0,0%,100%)" }}>
              Entendi, voltar à conversa ✨
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // ===== RESULTS VIEW =====
  if (showResults) {
    const scores = getScores();
    const avg = Math.round(scores.reduce((a, b) => a + b.score, 0) / scores.length);
    const lowest = scores.reduce((a, b) => (a.score < b.score ? a : b));
    const highest = scores.reduce((a, b) => (a.score > b.score ? a : b));
    const lowDim =
      permaFramework.find((p) => p.letter === lowest.dimension) ??
      permaFramework[0];
    const highDim =
      permaFramework.find((p) => p.letter === highest.dimension) ??
      permaFramework[0];
    const scoreRecord = scores.reduce<Record<PermaPillar, number>>(
      (acc, item) => {
        acc[item.dimension as PermaPillar] = item.score;
        return acc;
      },
      { P: 50, E: 50, R: 50, M: 50, A: 50, V: 50 },
    );
    const prescribed = prescribeSevenDayProtocol({ scores: scoreRecord });
    const primaryProto = prescribed.primaryProtocol;

    return (
      <div className="relative flex flex-col h-[88vh] md:h-[85vh]">
        <MethodologySheet />
        <header className="flex items-center justify-between gap-3 px-5 md:px-6 py-4 border-b border-border/60 bg-card/95 backdrop-blur">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar size={44} />
            <div className="min-w-0">
              <h2 className="font-heading font-extrabold text-lg leading-tight truncate">Seu Mapa PERMA+V (24 itens)</h2>
              <p className="text-[11px] text-muted-foreground">AlegrIA · Orientação Baseada em Evidências</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-muted min-h-10 min-w-10" aria-label="Fechar">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 md:px-6 py-5 space-y-4 bg-gradient-to-b from-background to-muted/20">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 items-start">
            <Avatar size={36} />
            <div className="rounded-2xl rounded-tl-sm bg-card border border-border/60 px-4 py-3 shadow-sm max-w-[85%]">
              <p className="text-sm font-body">
                Pronto! Aqui está seu <strong>Índice de Florescimento</strong> com base em Seligman &amp; Butler-Kern (24 itens) e seu Protocolo de Ativação de 7 Dias.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-md rounded-3xl gradient-warm p-6 text-center shadow-elevated">
            <p className="text-xs font-heading font-bold uppercase tracking-wider" style={{ color: "hsl(0,0%,100%)" }}>Índice Geral</p>
            <p className="text-6xl font-display font-extrabold tabular-nums mt-1" style={{ color: "hsl(0,0%,100%)" }}>{avg}%</p>
            <p className="text-xs mt-1 opacity-90" style={{ color: "hsl(0,0%,100%)" }}>Florescimento Humano · 24 itens</p>
          </motion.div>

          <div className="grid gap-2.5">
            {scores.map((s, i) => {
              const dim =
                permaFramework.find((p) => p.letter === s.dimension) ??
                permaFramework[0];
              return (
                <motion.div key={s.dimension}
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-3 rounded-2xl bg-card border border-border/60 p-3 shadow-sm">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-base font-bold shrink-0" style={{ background: dim.color, color: "hsl(0,0%,100%)" }}>
                    {dim.letter}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-heading font-bold truncate">{dim.pt}</p>
                      <span className="text-sm font-mono font-bold tabular-nums ml-2">{s.score}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                      <motion.div className="h-full rounded-full" style={{ background: dim.color }}
                        initial={{ width: 0 }} animate={{ width: `${s.score}%` }} transition={{ duration: 1, delay: 0.2 + i * 0.07 }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="flex gap-3 items-start">
            <Avatar size={36} />
            <div className="rounded-2xl rounded-tl-sm bg-accent/10 border border-accent/30 px-4 py-3 shadow-sm">
              <p className="text-sm font-body">
                Seu maior brilho hoje é <strong style={{ color: highDim.color }}>{highDim.pt}</strong> ({highest.score}%).
                A maior alavanca de crescimento está em <strong style={{ color: lowDim.color }}>{lowDim.pt}</strong> ({lowest.score}%).
                Prescrevi abaixo o protocolo de 7 dias para ativar essa dimensão com rigor científico:
              </p>
            </div>
          </motion.div>

          {/* Prescribed 7-Day Activation Protocol */}
          <div className="rounded-2xl bg-card border border-border p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Prescrição de 7 Dias · Pilar {primaryProto.pillar}
                </p>
                <h3 className="font-heading font-bold text-base mt-0.5">{primaryProto.protocolTitlePtBr}</h3>
              </div>
              {prescribed.matchedTedTalks[0] && (
                <a
                  href={prescribed.matchedTedTalks[0].directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  <span>TED N4</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {primaryProto.days.map((step) => (
                <div key={step.day} className="rounded-xl bg-muted/40 border border-border/60 p-3 space-y-1">
                  <p className="text-xs font-heading font-bold text-foreground">
                    Dia 0{step.day} · {step.title}{" "}
                    <span className="font-mono font-normal text-muted-foreground">({step.durationLabel})</span>
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.microActionPtBr}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">{step.evidenceAnchor}</p>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed pt-1 border-t border-border/60">
              {primaryProto.paaGuardrailNotePtBr}
            </p>
          </div>

          <div ref={chatEndRef} />
        </div>

        <footer className="flex flex-wrap gap-2 p-4 border-t border-border/60 bg-card">
          <Button onClick={restart} variant="outline" className="rounded-full font-heading text-xs">
            <RotateCcw className="mr-1 h-3.5 w-3.5" /> Refazer
          </Button>
          <Button onClick={handleDownloadPDF} variant="outline" className="rounded-full font-heading text-xs">
            <Download className="mr-1 h-3.5 w-3.5" /> Baixar PDF
          </Button>
          <Button onClick={onClose} className="flex-1 min-w-[140px] rounded-full gradient-warm border-0 font-heading" style={{ color: "hsl(0,0%,100%)" }}>
            <Sparkles className="mr-2 h-4 w-4" /> Continuar a jornada
          </Button>
        </footer>
      </div>
    );
  }

  // ===== CHAT QUESTION VIEW =====
  const introPhrase = currentDim ? (INTROS[currentDim.letter]?.[dimIndex(currentDim.letter, q.id)] ?? "") : "";
  const userAnswerValue = answers[q.id];

  return (
    <div className="relative flex flex-col h-[88vh] md:h-[85vh]">
      <MethodologySheet />

      {/* Header */}
      <header className="px-4 md:px-6 pt-4 pb-3 border-b border-border/60 bg-card/95 backdrop-blur">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar size={48} />
            <div className="min-w-0">
              <h2 className="font-heading font-extrabold text-lg md:text-xl leading-tight truncate">
                AlegrIA · Avaliação PERMA+V
              </h2>
              <p className="text-[11px] md:text-xs text-muted-foreground">
                {answeredCount}/{totalQ} respondidas · {progress}% concluído
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setShowMethodology(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 hover:bg-primary/15 text-primary text-xs font-heading font-bold transition min-h-10"
              aria-label="Saber mais sobre a metodologia PERMA+V"
            >
              <Info className="h-3.5 w-3.5" /> Saber mais
            </button>
            <button
              onClick={() => setShowMethodology(true)}
              className="sm:hidden p-2 rounded-full bg-primary/10 text-primary min-h-10 min-w-10"
              aria-label="Metodologia"
            >
              <Info className="h-4 w-4" />
            </button>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-muted min-h-10 min-w-10" aria-label="Fechar avaliação">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <motion.div className="h-full gradient-warm" initial={false} animate={{ width: `${progress}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </div>

        {/* Dimension chips */}
        <div className="flex gap-1 mt-2.5 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
          {["P", "E", "R", "M", "A", "V"].map((d) => {
            const dim =
              permaFramework.find((p) => p.letter === d) ?? permaFramework[0];
            const dimQs = permaQuestions.filter((qq) => qq.dimension === d);
            const dimAns = dimQs.filter((qq) => answers[qq.id] !== undefined).length;
            const isActive = q.dimension === d;
            const done = dimAns === dimQs.length;
            return (
              <div
                key={d}
                className={`shrink-0 px-2.5 py-1.5 rounded-full text-[11px] font-heading font-bold transition-all flex items-center gap-1 ${isActive ? "ring-2 ring-offset-1 ring-offset-card scale-105" : ""}`}
                style={{
                  background: isActive || done ? dim.color : "hsl(var(--muted))",
                  color: isActive || done ? "hsl(0,0%,100%)" : "hsl(var(--muted-foreground))",
                }}
              >
                {d} <span className="opacity-80 font-mono text-[10px]">{dimAns}/{dimQs.length}</span>
              </div>
            );
          })}
        </div>
      </header>

      {/* Chat body */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-5 space-y-4 bg-gradient-to-b from-background via-background to-muted/20">
        <AnimatePresence mode="wait">
          <motion.div
            key={`intro-${currentQ}`}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="flex gap-3 items-start"
          >
            <Avatar size={36} />
            <div className="space-y-2 max-w-[88%]">
              {introPhrase && (
                <div className="rounded-2xl rounded-tl-sm bg-card border border-border/60 px-4 py-2.5 shadow-sm">
                  <p
                    className="text-sm font-body"
                    dangerouslySetInnerHTML={{ __html: introPhrase.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }}
                  />
                </div>
              )}
              <div className="rounded-2xl rounded-tl-sm border px-4 py-3 shadow-sm"
                style={{ background: `${currentDim?.color}10`, borderColor: `${currentDim?.color}40` }}>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-bold text-white" style={{ background: currentDim?.color }}>
                    {currentDim?.letter}
                  </span>
                  <span className="text-[11px] font-heading font-bold uppercase tracking-wide" style={{ color: currentDim?.color }}>
                    {currentDim?.pt}
                  </span>
                </div>
                <p className="text-base md:text-lg font-heading font-semibold leading-snug">{q.text}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {userAnswerValue !== undefined && (
          <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="flex justify-end">
            <div className="rounded-2xl rounded-tr-sm gradient-warm px-4 py-2 shadow-sm">
              <p className="text-sm font-heading font-bold" style={{ color: "hsl(0,0%,100%)" }}>
                Minha resposta: {userAnswerValue}/10
              </p>
            </div>
          </motion.div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Scale composer */}
      <footer className="border-t border-border/60 bg-card px-3 md:px-5 py-3 md:py-4">
        <div className="flex items-center justify-between text-[10px] md:text-xs text-muted-foreground font-body mb-1.5 px-1">
          <span>0 · Nunca / Discordo</span>
          <span>Sempre / Concordo · 10</span>
        </div>
        <div className="grid grid-cols-11 gap-1 md:gap-1.5">
          {Array.from({ length: 11 }, (_, i) => {
            const selected = userAnswerValue === i;
            return (
              <motion.button
                key={i}
                onClick={() => handleAnswer(i)}
                whileTap={{ scale: 0.9 }}
                className={`aspect-square rounded-xl text-sm md:text-base font-bold transition-all min-h-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${selected ? "scale-110 shadow-alegria" : "hover:scale-105"}`}
                style={{
                  background: selected ? currentDim?.color : "hsl(var(--muted))",
                  color: selected ? "hsl(0,0%,100%)" : "hsl(var(--foreground))",
                }}
                aria-label={`Resposta ${i} de 10`}
              >
                {i}
              </motion.button>
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-2 mt-3">
          <Button variant="ghost" size="sm" onClick={goBack} disabled={currentQ === 0} className="rounded-full text-xs">
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Anterior
          </Button>
          <p className="text-[11px] text-muted-foreground font-body text-center hidden sm:block">
            👉 Toque na escala — avançamos automaticamente
          </p>
          <p className="text-[11px] text-muted-foreground font-mono">
            {currentQ + 1}/{totalQ}{saving ? " · salvando…" : ""}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PermaAssessment;
