import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  Film,
  FlaskConical,
  Globe2,
  Lightbulb,
  MessageCircle,
  Play,
  Quote,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import type { PermaDimension } from "@/lib/perma-assessment";
import {
  TED_LOTES,
  TED_PERMA_CATALOG,
  type TedPermaTalk,
} from "@/data/tedPermaCatalog";
import { getTedLearningPack } from "@/data/tedLearningPacks";
import {
  buildTedAlegriaPrompt,
  computeTedEcosystemStats,
  extractUniqueOdsNumbers,
  filterTedTalks,
  getTedAdjacentTalks,
  getTedProviderMeta,
} from "@/lib/youth-academy/tedPermaEngine";
import { PILLAR_BRAND_VISUALS } from "@/lib/youth-academy/permaStudioV2Data";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import ExternalResourceNotice from "@/components/learning/ExternalResourceNotice";
import { ALEGRIA_AVATAR_URL } from "@/components/AlegriaAvatar";
import TedCoverImage from "./TedCoverImage";
import { TedSessionStepper, type TedJourneyStep } from "@/curso/components/TedGuidedJourneyRail";
import FptDiplomaModal from "@/curso/components/FptDiplomaModal";
import { loadSavedRecipientName, upsertEarnedDiploma } from "@/curso/lib/diplomaStorage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PILLAR_TO_MODULE: Record<PermaDimension, string> = {
  P: "rewirements",
  E: "hacks",
  R: "rewirements",
  M: "mentiras",
  A: "habitos",
  V: "hacks",
};

const QUICK_SHORTCUTS = [
  {
    Icon: Sparkles,
    title: "8 Artigos Científicos Interativos",
    cursoPath: "/ciencia-da-felicidade/artigos?from=/ciencia-da-felicidade/ted",
    legacyPath: "/artigos-interativos",
    desc: "Manipule as variáveis da ciência",
    accent: "text-[#0F766E] dark:text-[#2DD4BF]",
  },
  {
    Icon: FlaskConical,
    title: "Lab PERMA+V & Práticas",
    cursoPath: "/ciencia-da-felicidade/lab",
    legacyPath: "/perma",
    desc: "9 ferramentas científicas práticas",
    accent: "text-[#D96B16] dark:text-[#FFBD0C]",
  },
  {
    Icon: Compass,
    title: "Painel & Meus Diplomas",
    cursoPath: "/ciencia-da-felicidade/painel",
    legacyPath: "/academia-felicidade",
    desc: "Acompanhe seus FTs e certificados",
    accent: "text-[#0B6E75] dark:text-[#5EEAD4]",
  },
];

interface Props {
  initialPillarFilter?: PermaDimension | "ALL";
  initialTalkId?: string | null;
  completedTalkIds: string[];
  onCompleteTalk: (talkId: string, moduleId: string, xp: number) => void;
}

/* ─── Inline TED Quiz (1:1 Mirror of Yale InlineActivities Quiz) ─── */
function TedInlineQuiz({
  talk,
  onQuizFinish,
}: {
  talk: TedPermaTalk;
  onQuizFinish: (score: number, total: number) => void;
}) {
  const pack = getTedLearningPack(talk.id);
  const questions = pack?.quiz ?? [];
  const [idx, setIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setDone(false);
  }, [talk.id]);

  if (questions.length === 0) {
    return (
      <p className="p-4 text-xs text-muted-foreground text-center">
        Perguntas em preparação para esta palestra.
      </p>
    );
  }

  const q = questions[idx];
  const revealed = selectedIdx !== null;

  const handleChoose = (optIdx: number) => {
    if (revealed) return;
    setSelectedIdx(optIdx);
    const isRight = optIdx === q.correctIndex;
    if (isRight) {
      setScore((s) => s + 1);
      triggerAcademyCelebration({
        variant: "constellation_ripple",
        milestone: "correct_answer",
        title: "Resposta Científica Certa!",
        subtitle: `${talk.speaker} (${talk.year}) · Cada acerto fortalece novas conexões de bem-estar.`,
        xpLabel: "+10 FTs",
        contextLabel: `${talk.code} · Desafio TED`,
      });
    }
  };

  const handleAdvance = () => {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelectedIdx(null);
    } else {
      setDone(true);
      onQuizFinish(score, questions.length);
    }
  };

  const handleRestart = () => {
    setIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="p-5 text-center space-y-3">
        <Trophy className="w-9 h-9 text-[#D96B16] dark:text-[#FBBF24] mx-auto" aria-hidden="true" />
        <p className="font-editorial font-semibold text-lg text-foreground tabular-nums">
          {score}/{questions.length} acertos nesta palestra
        </p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Recuperação ativa concluída sobre <strong>{talk.speaker}</strong>. Seu cérebro consolidou
          os conceitos-chave do vídeo.
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="w-full min-h-[40px] rounded-xl text-xs font-semibold bg-muted hover:bg-muted/80 text-foreground inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Refazer Quiz da Palestra</span>
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-muted-foreground">
        <span className="font-semibold text-[#D96B16] dark:text-[#FBBF24]">
          Pergunta {idx + 1}/{questions.length}
        </span>
        <span className="inline-flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
          <span>{score * 10} FTs</span>
        </span>
      </div>

      <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">{q.question}</p>

      <div className="space-y-1.5">
        {q.options.map((opt, optIdx) => {
          const isCorrect = revealed && optIdx === q.correctIndex;
          const isWrong = revealed && optIdx === selectedIdx && optIdx !== q.correctIndex;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(optIdx)}
              disabled={revealed}
              className={`w-full text-left text-xs p-3 rounded-xl border transition-colors min-h-[42px] ${
                isCorrect
                  ? "bg-emerald-500/15 border-emerald-600/60 text-foreground font-medium"
                  : isWrong
                    ? "bg-rose-500/15 border-rose-600/60 text-foreground"
                    : "bg-card border-border hover:border-foreground/40 text-foreground"
              }`}
            >
              <span className="inline-flex items-start gap-2">
                {isCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
                {isWrong && (
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
                <span className="leading-snug">{opt}</span>
              </span>
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className="space-y-2.5 pt-1">
          <p className="text-xs text-foreground/90 leading-relaxed p-3 rounded-xl bg-muted/60 border border-border">
            <strong className="text-foreground">Base da Palestra:</strong> {q.explanation}
          </p>
          <button
            type="button"
            onClick={handleAdvance}
            className="w-full min-h-[40px] rounded-xl text-xs font-semibold bg-[#0F766E] hover:bg-[#0D625B] text-white inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>{idx + 1 < questions.length ? "Próxima pergunta" : "Ver resultado"}</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── Inline TED 3D Flashcards (1:1 Mirror of Yale InlineActivities Flashcards) ─── */
function TedInlineFlashcards({
  talk,
  onCardsMastered,
}: {
  talk: TedPermaTalk;
  onCardsMastered?: () => void;
}) {
  const pack = getTedLearningPack(talk.id);
  const cards = pack?.flashcards ?? [];
  const reducedMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  useEffect(() => {
    setIdx(0);
    setFlipped(false);
    setMasteredIds([]);
  }, [talk.id]);

  if (cards.length === 0) {
    return (
      <p className="p-4 text-xs text-muted-foreground text-center">
        Flashcards em preparação para esta palestra.
      </p>
    );
  }

  const card = cards[idx];
  const isMastered = masteredIds.includes(card.id);

  const handleNext = () => {
    setFlipped(false);
    setIdx((prev) => (prev + 1) % cards.length);
  };

  const handleMaster = () => {
    const nextList = isMastered ? masteredIds : [...masteredIds, card.id];
    setMasteredIds(nextList);
    if (!isMastered && nextList.length === cards.length) {
      triggerAcademyCelebration({
        variant: "confetti_burst",
        milestone: "flashcards_mastery",
        title: "Revisão dos 3 Cartões Concluída!",
        subtitle: `“Pequenas práticas repetidas reescrevem nossos hábitos emocionais.” — Agora avance para o Desafio!`,
        xpLabel: "+15 FTs",
        contextLabel: `${talk.code} · Passo 2 de 4`,
      });
      onCardsMastered?.();
    }
    handleNext();
  };

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-muted-foreground">
        <span className="font-semibold text-[#D96B16] dark:text-[#FBBF24]">
          Card {idx + 1}/{cards.length}
        </span>
        <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
          {masteredIds.length}/{cards.length} dominados
        </span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Mostrar frente do flashcard" : "Virar flashcard para ver resposta"}
        className="w-full min-h-[156px] p-5 rounded-xl border border-[#D96B16]/35 dark:border-[#F59E0B]/35 bg-gradient-to-br from-amber-500/[0.08] via-card to-teal-500/[0.06] flex flex-col items-center justify-center text-center relative transition-transform active:scale-[0.99]"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={flipped ? `back-${card.id}` : `front-${card.id}`}
            initial={reducedMotion ? { opacity: 0 } : { rotateY: 85, opacity: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { rotateY: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { rotateY: -85, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`text-xs sm:text-sm leading-relaxed ${
              flipped ? "text-foreground/95 font-normal" : "text-foreground font-semibold"
            }`}
          >
            {flipped ? card.back : card.front}
          </motion.span>
        </AnimatePresence>
        <span className="absolute bottom-2 right-3 font-mono text-[10px] text-muted-foreground">
          {flipped ? "Toque para frente" : "Toque para virar"}
        </span>
      </button>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleNext}
          className="min-h-[40px] rounded-xl text-xs font-semibold bg-muted hover:bg-muted/80 text-foreground transition-colors"
        >
          Próximo card
        </button>
        <button
          type="button"
          onClick={handleMaster}
          className="min-h-[40px] rounded-xl text-xs font-semibold bg-[#D96B16] hover:bg-[#B8570F] text-white transition-colors"
        >
          {isMastered ? "Já domino ✓" : "Sei isso ✓"}
        </button>
      </div>
    </div>
  );
}

/* ─── Main Cinema TED PERMA+V Studio (45 Palestras) ─── */
export default function TedPermaCinemaStudio({
  initialPillarFilter = "ALL",
  initialTalkId = null,
  completedTalkIds,
  onCompleteTalk,
}: Props) {
  const navigate = useNavigate();
  const [pillarFilter, setPillarFilter] = useState<PermaDimension | "ALL">(initialPillarFilter);
  const [loteFilter, setLoteFilter] = useState<number | "ALL">("ALL");
  const [odsFilter, setOdsFilter] = useState<number | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyCompleted, setOnlyCompleted] = useState(false);
  const [inlineTab, setInlineTab] = useState("sintese");

  const [selectedTalkId, setSelectedTalkId] = useState<string>(() => {
    if (initialTalkId && TED_PERMA_CATALOG.some((t) => t.id === initialTalkId)) {
      return initialTalkId;
    }
    return TED_PERMA_CATALOG[0].id;
  });
  const [playerExpanded, setPlayerExpanded] = useState(true);
  const [iframeReady, setIframeReady] = useState(false);
  const [journeyStep, setJourneyStep] = useState<TedJourneyStep>(1);
  const [watchedDone, setWatchedDone] = useState(false);
  const [cardsDone, setCardsDone] = useState(false);
  const [quizDone, setQuizDone] = useState(false);
  const [motivationalQuote, setMotivationalQuote] = useState(
    "“Atenção plena por alguns minutos já ativa circuitos de clareza e aprendizado duradouro.”",
  );
  const [diplomaModalOpen, setDiplomaModalOpen] = useState(false);

  useEffect(() => {
    if (initialTalkId && TED_PERMA_CATALOG.some((t) => t.id === initialTalkId)) {
      setSelectedTalkId(initialTalkId);
      setPlayerExpanded(true);
    }
  }, [initialTalkId]);

  useEffect(() => {
    if (initialPillarFilter !== "ALL") {
      setPillarFilter(initialPillarFilter);
    }
  }, [initialPillarFilter]);

  const odsOptions = useMemo(() => extractUniqueOdsNumbers(TED_PERMA_CATALOG), []);
  const stats = useMemo(
    () => computeTedEcosystemStats(TED_PERMA_CATALOG, completedTalkIds),
    [completedTalkIds],
  );

  const filteredTalks = useMemo(
    () =>
      filterTedTalks(TED_PERMA_CATALOG, {
        pillar: pillarFilter,
        lote: loteFilter,
        ods: odsFilter,
        query: searchQuery,
        onlyCompleted,
        completedIds: completedTalkIds,
      }),
    [pillarFilter, loteFilter, odsFilter, searchQuery, onlyCompleted, completedTalkIds],
  );

  const activeTalk: TedPermaTalk = useMemo(
    () =>
      TED_PERMA_CATALOG.find((t) => t.id === selectedTalkId) ??
      filteredTalks[0] ??
      TED_PERMA_CATALOG[0],
    [selectedTalkId, filteredTalks],
  );

  useEffect(() => {
    setIframeReady(false);
    const alreadyDone = completedTalkIds.includes(activeTalk.id);
    setWatchedDone(alreadyDone);
    setCardsDone(alreadyDone);
    setQuizDone(alreadyDone);
    setJourneyStep(alreadyDone ? 4 : 1);
    setMotivationalQuote(
      alreadyDone
        ? "“Constância transforma conhecimento em bem-estar real — seu Diploma já está disponível!”"
        : "“Atenção plena por alguns minutos já ativa circuitos de clareza e aprendizado duradouro.”",
    );
  }, [activeTalk.id, completedTalkIds]);

  const activePack = useMemo(() => getTedLearningPack(activeTalk.id), [activeTalk.id]);
  const primaryPillar = activeTalk.permaPillars[0] ?? "M";
  const visual = PILLAR_BRAND_VISUALS[primaryPillar];
  const isCompleted = completedTalkIds.includes(activeTalk.id);
  const activeLoteMeta = TED_LOTES.find((l) => l.lote === activeTalk.lote);
  const providerMeta = useMemo(() => getTedProviderMeta(activeTalk), [activeTalk]);
  const adjacentTalks = useMemo(
    () => getTedAdjacentTalks(filteredTalks.length > 0 ? filteredTalks : TED_PERMA_CATALOG, activeTalk.id),
    [filteredTalks, activeTalk.id],
  );

  const handleSelectTalk = (talk: TedPermaTalk) => {
    setSelectedTalkId(talk.id);
    setPlayerExpanded(true);
    setInlineTab("sintese");
    const el = document.getElementById("ted-cinema-player");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCompleteActiveTalk = () => {
    const modId = PILLAR_TO_MODULE[primaryPillar] ?? "rewirements";
    onCompleteTalk(activeTalk.id, modId, 25);
    setWatchedDone(true);
    setCardsDone(true);
    setQuizDone(true);
    setJourneyStep(4);
    setMotivationalQuote(
      "“Você transformou inspiração em prática ativa. Seu Diploma do Bem-Estar foi liberado!”",
    );
    upsertEarnedDiploma({
      id: `diploma_ted_${activeTalk.id}`,
      recipientName: loadSavedRecipientName("Estudante do Bem-Estar"),
      themeTitle: activeTalk.titlePt,
      speaker: activeTalk.speaker,
      sourceType: "ted",
      sourceId: activeTalk.id,
      ftsEarned: 25,
      issuedAtIso: new Date().toISOString(),
      edition: "padrao",
    });
    triggerAcademyCelebration({
      variant: "confetti_burst",
      milestone: "mission_complete",
      title: `Diploma do Bem-Estar Desbloqueado!`,
      subtitle: `${activeTalk.speaker} (${activeTalk.year}) · “Felicidade é uma habilidade que cresce quando é praticada.”`,
      xpLabel: isCompleted ? "+5 FTs Revisão" : "+25 FTs",
      contextLabel: "Estúdio TED · Passo 4 de 4",
    });
    setDiplomaModalOpen(true);
  };

  const handleSelectJourneyStep = (step: TedJourneyStep) => {
    setJourneyStep(step);
    if (step === 1) {
      setInlineTab("sintese");
    } else if (step === 2) {
      setWatchedDone(true);
      setInlineTab("cards");
      setMotivationalQuote(
        "“Revisar em voz própria multiplica em até 3× a fixação na memória de longo prazo.”",
      );
    } else if (step === 3) {
      setWatchedDone(true);
      setInlineTab("quiz");
      setMotivationalQuote(
        "“Testar o que você aprendeu é o caminho mais rápido da ciência para consolidar um hábito.”",
      );
    } else if (step === 4) {
      handleCompleteActiveTalk();
    }
  };

  const location = useLocation();
  const isCursoContext = location.pathname.startsWith("/ciencia-da-felicidade");

  const handleOpenShortcut = (cursoPath: string, legacyPath: string) => {
    navigate(isCursoContext ? cursoPath : legacyPath);
  };

  const handleAskAlegria = () => {
    openGlobalAlegriaChat({ prompt: buildTedAlegriaPrompt(activeTalk) });
  };

  const handleResetFilters = () => {
    setPillarFilter("ALL");
    setLoteFilter("ALL");
    setOdsFilter("ALL");
    setSearchQuery("");
    setOnlyCompleted(false);
  };

  const hasActiveFilters =
    pillarFilter !== "ALL" ||
    loteFilter !== "ALL" ||
    odsFilter !== "ALL" ||
    searchQuery.trim().length > 0 ||
    onlyCompleted;

  return (
    <div className="space-y-8" data-testid="ted-cinema-studio">
      {/* ─── 1. ECOSYSTEM OVERVIEW STRIP ─── */}
      <div
        className="rounded-2xl p-[1.5px]"
        style={{ background: "linear-gradient(120deg, #D96B16 0%, #F59E0B 48%, #0F766E 100%)" }}
      >
        <div className="rounded-[14.5px] bg-card px-5 sm:px-7 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-xs font-semibold text-[#D96B16] dark:text-[#FBBF24]">
              Ecossistema TED PERMA+V · 9 Lotes Curados · Legendas Automáticas PT-BR
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground leading-tight [text-wrap:balance]">
              45 Palestras TED com o método ativo de Yale
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Assista com legendas automáticas em português, acesse a transcrição oficial e fixe o
              conteúdo no mesmo painel com quiz, flashcards 3D, matriz PERMA+V · FIB · ODS e mentoria
              da AlegrIA.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <div className="min-w-[190px] space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="text-muted-foreground">Seu progresso TED</span>
                <span className="font-bold text-foreground">
                  {stats.completedCount}/{stats.total} ({stats.completionPercent}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(4, stats.completionPercent)}%`,
                    background: "linear-gradient(90deg, #D96B16, #0F766E)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── 2. SPLIT-SCREEN TED PLAYER + INLINE LEARNING STUDIO (ULTRA-CLEAN WARM PRISM) ─── */}
      {playerExpanded && (
        <section
          id="ted-cinema-player"
          aria-label="Estúdio interativo da palestra TED"
          className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#141A26] scroll-mt-24 shadow-sm overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="h-[2.5px] w-full"
            style={{
              background: "linear-gradient(90deg, #0F766E 0%, #00C2CB 50%, #FFBD0C 100%)",
            }}
          />
          <div className="bg-white dark:bg-[#141A26] overflow-hidden">
            {/* Top Bar of Active TED Talk */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-border bg-muted/25">
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="font-mono text-xs text-muted-foreground tabular-nums flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className={`font-semibold ${visual.badgeTextClass}`}>
                    {activeTalk.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Lote {activeTalk.lote}: {activeLoteMeta?.title}</span>
                  <span aria-hidden="true">·</span>
                  <span>Pilares {activeTalk.permaPillars.join(", ")}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTalk.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{providerMeta.providerLabel}</span>
                </p>
                <h3 className="font-editorial text-lg sm:text-2xl font-semibold text-foreground leading-snug">
                  {activeTalk.titlePt}{" "}
                  <span className="font-ui text-sm sm:text-base font-normal text-muted-foreground">
                    — {activeTalk.speaker}
                  </span>
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={activeTalk.transcriptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg text-xs font-semibold text-foreground bg-muted/60 hover:bg-muted border border-border transition-colors whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                  <span>{providerMeta.transcriptLinkLabel}</span>
                </a>
                <a
                  href={activeTalk.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted border border-border transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{providerMeta.externalLinkLabel}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPlayerExpanded(false)}
                  className="min-w-[38px] min-h-[38px] rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label="Recolher painel da palestra TED"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Guided 4-Step Alinharte-Style Progression Rail */}
            <TedSessionStepper
              currentStep={journeyStep}
              watchedDone={watchedDone || isCompleted}
              cardsDone={cardsDone || isCompleted}
              quizDone={quizDone || isCompleted}
              diplomaUnlocked={isCompleted || journeyStep === 4}
              motivationalQuote={motivationalQuote}
              onSelectStep={handleSelectJourneyStep}
              onOpenDiploma={() => setDiplomaModalOpen(true)}
            />

            {/* 5-Column Split: 3 Cols Official TED/TEDx PT-BR Video + 2 Cols Inline Learning Studio */}
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Left 3 Cols: Video Player + Auto PT-BR Subtitle Guide + Complete CTA */}
              <div className="lg:col-span-3 p-5 sm:p-6 space-y-4">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-border">
                  {/* Official Cover Backdrop visible while iframe streams in */}
                  {!iframeReady && (
                    <div className="absolute inset-0 z-0 pointer-events-none">
                      <TedCoverImage
                        talk={activeTalk}
                        accentHex={visual.accentHex}
                        size="poster"
                        priority
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-6">
                        <span className="w-12 h-12 rounded-full bg-black/65 border border-white/30 flex items-center justify-center text-white">
                          <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                        <p className="font-mono text-xs text-white/90">
                          Carregando player oficial ({providerMeta.providerLabel})…
                        </p>
                      </div>
                    </div>
                  )}

                  <iframe
                    key={activeTalk.embedUrl}
                    width="100%"
                    height="100%"
                    src={activeTalk.embedUrl}
                    title={`${activeTalk.titlePt} — ${activeTalk.speaker} (Legendas PT-BR)`}
                    onLoad={() => setIframeReady(true)}
                    className={`relative z-10 w-full h-full border-0 transition-opacity duration-300 ${
                      iframeReady ? "opacity-100" : "opacity-0"
                    }`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>

                {/* Primary Completion, Diploma & Mentor Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCompleteActiveTalk}
                      data-testid="ted-complete-and-diploma-btn"
                      className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                        isCompleted
                          ? "bg-[#4EAD2B] hover:bg-[#3F9122] text-white"
                          : "bg-[#0F766E] hover:bg-[#0B5D57] text-white"
                      }`}
                    >
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {isCompleted
                          ? "Abrir Diploma do Bem-Estar (PDF)"
                          : "Concluir TED · Liberar Diploma (+25 FTs)"}
                      </span>
                    </button>

                    {!watchedDone && !isCompleted && (
                      <button
                        type="button"
                        onClick={() => handleSelectJourneyStep(2)}
                        className="min-h-[44px] px-3.5 rounded-xl border border-[#DFD5C0] dark:border-[#2A3347] bg-[#FAF6EE] dark:bg-[#151C2A] hover:bg-[#F1E8D6] text-xs font-semibold text-[#2C241B] dark:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Já assisti → Ir para Cartões</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {adjacentTalks.prev && (
                      <button
                        type="button"
                        onClick={() => handleSelectTalk(adjacentTalks.prev!)}
                        aria-label={`Palestra anterior: ${adjacentTalks.prev.code} ${adjacentTalks.prev.titlePt}`}
                        className="min-h-[44px] px-3 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Anterior</span>
                      </button>
                    )}
                    {adjacentTalks.next && (
                      <button
                        type="button"
                        onClick={() => handleSelectTalk(adjacentTalks.next!)}
                        aria-label={`Próxima palestra: ${adjacentTalks.next.code} ${adjacentTalks.next.titlePt}`}
                        className="min-h-[44px] px-3 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                      >
                        <span className="hidden sm:inline">Próxima</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleAskAlegria}
                      className="min-h-[44px] px-4 rounded-xl border border-[#D96B16]/45 bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <img
                        src={ALEGRIA_AVATAR_URL}
                        alt=""
                        aria-hidden="true"
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <span>Debater com AlegrIA</span>
                    </button>
                  </div>
                </div>

                <ExternalResourceNotice
                  title={`${activeTalk.titlePt} (${activeTalk.speaker})`}
                  platform={providerMeta.isYoutubeTedx ? "TEDx Talks (YouTube)" : "TED"}
                  sourceUrl={activeTalk.directUrl}
                />

                <details className="rounded-xl bg-muted/40 border border-border group">
                  <summary className="cursor-pointer px-4 py-3 list-none flex items-center justify-between gap-2 text-xs font-semibold text-foreground">
                    <span>
                      {providerMeta.isYoutubeTedx
                        ? "Como confirmar legendas em Português no player TEDx (YouTube)"
                        : "Como confirmar legendas e transcrição em Português no player TED"}
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-muted-foreground transition-transform duration-150 group-open:rotate-90"
                      aria-hidden="true"
                    />
                  </summary>
                  {providerMeta.isYoutubeTedx ? (
                    <ol className="px-4 pb-3.5 space-y-1.5 text-xs text-muted-foreground list-decimal list-inside">
                      <li>{providerMeta.subtitleHint}</li>
                      <li>
                        Caso queira traduzir automaticamente para Português, clique em{" "}
                        <strong className="text-foreground font-semibold">
                          Configurações (engrenagem) → Legendas → Traduzir automaticamente → Português
                        </strong>
                        .
                      </li>
                      <li>
                        Se a rede escolar filtrar players incorporados, clique em{" "}
                        <strong className="text-foreground font-semibold">TEDx no YouTube</strong>{" "}
                        acima para assistir na fonte oficial.
                      </li>
                    </ol>
                  ) : (
                    <ol className="px-4 pb-3.5 space-y-1.5 text-xs text-muted-foreground list-decimal list-inside">
                      <li>{providerMeta.subtitleHint}</li>
                      <li>
                        Se o navegador mantiver o inglês, clique no ícone de{" "}
                        <strong className="text-foreground font-semibold">Legendas (balão/CC)</strong>{" "}
                        no canto inferior direito do player e selecione{" "}
                        <strong className="text-foreground font-semibold">Português (Brasil)</strong>.
                      </li>
                      <li>
                        Para ler acompanhando o vídeo, clique em{" "}
                        <strong className="text-foreground font-semibold">Transcrição PT-BR</strong>{" "}
                        acima e navegue parágrafo por parágrafo no TED.com.
                      </li>
                    </ol>
                  )}
                </details>
              </div>

              {/* Right 2 Cols: TedInlineActivities (1:1 Mirror of Yale InlineActivities) */}
              <div className="lg:col-span-2 p-5 sm:p-6 lg:border-l border-t lg:border-t-0 border-border bg-muted/15 flex flex-col justify-between gap-4">
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h4 className="font-mono text-xs font-semibold text-foreground inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                      <span>Aprender com o vídeo</span>
                    </h4>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      3 Cartões · 3 Perguntas
                    </span>
                  </div>

                  {/* Value Strip */}
                  <div className="mb-3 p-3 rounded-xl bg-gradient-to-r from-[#D96B16]/10 via-transparent to-[#0F766E]/10 border border-border">
                    <p className="text-xs font-semibold text-foreground leading-tight">
                      Aprenda fazendo, não só assistindo
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-snug mt-0.5">
                      Quiz, flashcards 3D e matriz treinados nos estudos de {activeTalk.speaker}.
                    </p>
                  </div>

                  <Tabs value={inlineTab} onValueChange={setInlineTab} className="flex flex-col flex-1">
                    <TabsList className="grid grid-cols-4 h-9 mb-3">
                      <TabsTrigger value="sintese" className="text-[11px] px-1">
                        Síntese
                      </TabsTrigger>
                      <TabsTrigger value="quiz" className="text-[11px] px-1">
                        Quiz (3)
                      </TabsTrigger>
                      <TabsTrigger value="cards" className="text-[11px] px-1">
                        Cards (3)
                      </TabsTrigger>
                      <TabsTrigger value="matriz" className="text-[11px] px-1">
                        Matriz
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="sintese" className="m-0 space-y-3">
                      <div className="rounded-xl bg-card border border-border p-3.5 space-y-2">
                        <p className="font-mono text-[11px] font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                          Tese Central
                        </p>
                        <p className="text-xs text-foreground/90 leading-relaxed">
                          {activeTalk.thesis}
                        </p>
                      </div>

                      <div className="rounded-xl bg-card border border-border p-3.5 space-y-2">
                        <p className="font-mono text-[11px] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                          3 Insights-Chave da Pesquisa
                        </p>
                        <ul className="space-y-1.5 text-xs text-foreground/90 leading-snug">
                          {activeTalk.insights.map((ins, i) => (
                            <li key={ins} className="flex items-start gap-2">
                              <span className="font-mono text-[11px] font-bold text-[#D96B16] dark:text-[#FBBF24] shrink-0">
                                0{i + 1}.
                              </span>
                              <span>{ins}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-1.5">
                        {QUICK_SHORTCUTS.map((act) => (
                          <button
                            key={act.title}
                            type="button"
                            onClick={() => handleOpenShortcut(act.cursoPath, act.legacyPath)}
                            className="w-full flex items-center gap-2.5 p-2.5 rounded-xl bg-card hover:bg-muted/70 border border-border transition-colors text-left group cursor-pointer"
                          >
                            <span
                              className={`w-8 h-8 rounded-lg flex items-center justify-center bg-muted/70 shrink-0 ${act.accent}`}
                            >
                              <act.Icon className="w-4 h-4" strokeWidth={1.75} />
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-foreground leading-tight">
                                {act.title}
                              </p>
                              <p className="text-[11px] text-muted-foreground truncate">{act.desc}</p>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                          </button>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="quiz" className="m-0 rounded-xl border border-border bg-card">
                      <TedInlineQuiz
                        talk={activeTalk}
                        onQuizFinish={(score, total) => {
                          setQuizDone(true);
                          setJourneyStep(4);
                          setMotivationalQuote(
                            "“Excelente! Você concluiu o desafio científico — seu Diploma do Bem-Estar está pronto!”",
                          );
                          triggerAcademyCelebration({
                            variant: "confetti_burst",
                            milestone: "quiz_mastery",
                            title: `Desafio ${activeTalk.code}: ${score}/${total} acertos!`,
                            subtitle: `“Cada passo consciente fortalece seu florescimento.” — Clique para abrir seu Diploma.`,
                            xpLabel: `+${Math.max(15, score * 10)} FTs`,
                            contextLabel: "Estúdio TED · Passo 3 de 4",
                          });
                        }}
                      />
                    </TabsContent>

                    <TabsContent value="cards" className="m-0 rounded-xl border border-border bg-card">
                      <TedInlineFlashcards
                        talk={activeTalk}
                        onCardsMastered={() => {
                          setCardsDone(true);
                          setJourneyStep(3);
                          setInlineTab("quiz");
                          setMotivationalQuote(
                            "“Cartões dominados! Agora responda às 3 perguntas rápidas para desbloquear seu Diploma.”",
                          );
                        }}
                      />
                    </TabsContent>

                    <TabsContent value="matriz" className="m-0 space-y-2.5">
                      <div className="rounded-xl bg-card border border-border p-3.5 space-y-1">
                        <p className="font-mono text-[11px] font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                          PERMA+V · {activeTalk.permaLabel}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {activeTalk.permaJustification}
                        </p>
                      </div>

                      <div className="rounded-xl bg-card border border-border p-3.5 space-y-1">
                        <p className="font-mono text-[11px] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                          FIB (Butão) · {activeTalk.fibDomain}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {activeTalk.fibJustification}
                        </p>
                      </div>

                      <div className="rounded-xl bg-card border border-border p-3.5 space-y-1">
                        <p className="font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-400 inline-flex items-center gap-1.5">
                          <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Agenda 2030 · {activeTalk.odsLabel}</span>
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {activeTalk.odsJustification}
                        </p>
                      </div>

                      {activePack && (
                        <div className="rounded-xl bg-muted/50 border border-border p-3.5 space-y-1">
                          <p className="font-mono text-[11px] font-semibold text-foreground inline-flex items-center gap-1.5">
                            <Quote className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Pergunta Reflexiva</span>
                          </p>
                          <p className="text-xs text-foreground/90 leading-relaxed">
                            {activePack.reflectionQuestion}
                          </p>
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </div>

                <button
                  type="button"
                  onClick={handleAskAlegria}
                  className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Pergunte à AlegrIA sobre esta palestra</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 3. ASYMMETRIC 7/5 EDITORIAL BRIEF: LITERAL TRANSCRIPT QUOTE + REWIREMENT (MIRROR OF YALE SECTION 2) ─── */}
      <section aria-label="Trecho da transcrição e desafio prático da palestra">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <article className="lg:col-span-7 rounded-2xl bg-card border border-[#D96B16]/30 dark:border-[#F59E0B]/30 p-6 sm:p-7 flex flex-col justify-between gap-4 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{ background: "linear-gradient(90deg, #D96B16, #F59E0B)" }}
            />
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>Trecho Literal da Transcrição (PT-BR) · {activeTalk.code}</span>
              </div>
              <blockquote className="font-editorial text-lg sm:text-2xl font-semibold text-foreground leading-snug [text-wrap:balance]">
                “{activeTalk.quotePt}”
              </blockquote>
            </div>
            <p className="pt-3 border-t border-border/70 text-xs text-muted-foreground">
              <strong className="text-foreground">{activeTalk.speaker}</strong> ({activeTalk.year}) ·{" "}
              <em>{activeTalk.titleOriginal}</em>
            </p>
          </article>

          {activePack && (
            <article className="lg:col-span-5 rounded-2xl bg-card border border-[#0F766E]/30 dark:border-[#2DD4BF]/30 p-6 sm:p-7 flex flex-col justify-between gap-4 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ background: "linear-gradient(90deg, #0F766E, #10B981)" }}
              />
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>Rewirement da Palestra · {activePack.rewirement.durationLabel}</span>
                </div>
                <h4 className="font-editorial text-lg font-semibold text-foreground leading-snug">
                  {activePack.rewirement.theme}
                </h4>
                <p className="text-xs font-mono text-muted-foreground">
                  Prática: <strong className="text-foreground">{activePack.rewirement.action}</strong>
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {activePack.rewirement.challenge}
                </p>
              </div>
              <div className="pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-muted-foreground">Transferência prática</span>
                <button
                  type="button"
                  onClick={() => handleOpenShortcut("/ciencia-da-felicidade/lab/desafio-21", "/challenge21")}
                  className="font-semibold text-foreground hover:text-[#0F766E] dark:hover:text-[#5EEAD4] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                >
                  <span>Registrar hábito</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* ─── 4. FILTERABLE 45-TALK CURATED LIBRARY (9 LOTES) ─── */}
      <section aria-labelledby="ted-library-heading" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
              Catálogo Científico Completo · 9 Lotes Temáticos
            </p>
            <h3
              id="ted-library-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground mt-0.5"
            >
              Biblioteca TED PERMA+V ({filteredTalks.length} de {TED_PERMA_CATALOG.length})
            </h3>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="self-start md:self-auto min-h-[36px] px-3 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Limpar filtros</span>
            </button>
          )}
        </div>

        {/* Functional Filter Toolbar */}
        <div className="rounded-2xl bg-card border border-border p-4 space-y-3.5">
          {/* Pillar Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filtrar palestras TED por pilar PERMA+V"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-muted/70 border border-border"
            >
              {(["ALL", "P", "E", "R", "M", "A", "V"] as const).map((p) => {
                const selected = pillarFilter === p;
                const count = p === "ALL" ? TED_PERMA_CATALOG.length : stats.byPillar[p].total;
                return (
                  <button
                    key={p}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setPillarFilter(p)}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                      selected
                        ? "bg-foreground text-background shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p === "ALL" ? `Todos (${count})` : `Pilar ${p} (${count})`}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOnlyCompleted((v) => !v)}
              aria-pressed={onlyCompleted}
              className={`min-h-[38px] px-3.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap ${
                onlyCompleted
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "bg-card text-foreground border-border hover:bg-muted"
              }`}
            >
              Concluídas ({stats.completedCount})
            </button>
          </div>

          {/* Search + Lote + ODS Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <label className="md:col-span-6 relative block">
              <span className="sr-only">Buscar palestra TED por palestrante, título ou conceito</span>
              <Search
                className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por palestrante, tema, conceito ou código (ex.: Seligman, Flow, Harvard, TED-012)..."
                className="w-full min-h-[42px] pl-10 pr-3.5 rounded-xl bg-background border border-border text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40"
              />
            </label>

            <label className="md:col-span-4 block">
              <span className="sr-only">Filtrar por lote temático</span>
              <select
                value={loteFilter === "ALL" ? "ALL" : String(loteFilter)}
                onChange={(e) =>
                  setLoteFilter(e.target.value === "ALL" ? "ALL" : Number(e.target.value))
                }
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-background border border-border text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40"
              >
                <option value="ALL">Todos os 9 Lotes Temáticos</option>
                {TED_LOTES.map((l) => (
                  <option key={l.lote} value={String(l.lote)}>
                    Lote {l.lote} · {l.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="md:col-span-2 block">
              <span className="sr-only">Filtrar por ODS Agenda 2030</span>
              <select
                value={odsFilter === "ALL" ? "ALL" : String(odsFilter)}
                onChange={(e) =>
                  setOdsFilter(e.target.value === "ALL" ? "ALL" : Number(e.target.value))
                }
                className="w-full min-h-[42px] px-3 rounded-xl bg-background border border-border text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40"
              >
                <option value="ALL">Todos ODS</option>
                {odsOptions.map((n) => (
                  <option key={n} value={String(n)}>
                    ODS {n}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Talk Cards Grid */}
        {filteredTalks.length === 0 ? (
          <div className="rounded-2xl bg-card border border-border p-10 text-center space-y-3">
            <Film className="w-8 h-8 text-muted-foreground mx-auto" aria-hidden="true" />
            <p className="font-editorial text-lg font-semibold text-foreground">
              Nenhuma palestra encontrada com esses filtros
            </p>
            <p className="text-xs text-muted-foreground">
              Experimente limpar a busca ou trocar o pilar PERMA+V selecionado.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[40px] px-4 rounded-xl bg-[#0F766E] text-white text-xs font-semibold"
            >
              Mostrar todas as 45 palestras
            </button>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            data-testid="ted-cinema-catalog-grid"
          >
            {filteredTalks.map((talk, index) => {
              const isSelected = talk.id === activeTalk.id && playerExpanded;
              const done = completedTalkIds.includes(talk.id);
              const mainPillar = talk.permaPillars[0] ?? "M";
              const cardVisual = PILLAR_BRAND_VISUALS[mainPillar];

              return (
                <button
                  key={talk.id}
                  type="button"
                  onClick={() => handleSelectTalk(talk)}
                  aria-label={`Assistir e praticar ${talk.code}: ${talk.titlePt} por ${talk.speaker}`}
                  className={`group rounded-2xl bg-card text-left flex flex-col relative overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    isSelected
                      ? "border-[#D96B16] dark:border-[#F59E0B] shadow-md ring-1 ring-[#D96B16]/25"
                      : "border-border hover:border-[#D96B16]/55 dark:hover:border-[#F59E0B]/55 hover:shadow-sm"
                  }`}
                >
                  {/* Signature Institute Top Accent Hairline */}
                  <span
                    aria-hidden="true"
                    className="h-[3px] w-full shrink-0"
                    style={{
                      background: isSelected
                        ? "linear-gradient(90deg, #D96B16, #F59E0B, #0F766E)"
                        : cardVisual.accentHex,
                    }}
                  />

                  {/* Official 16:9 Cinema Cover Thumbnail with Resilient Fallback */}
                  <TedCoverImage
                    talk={talk}
                    accentHex={cardVisual.accentHex}
                    isSelected={isSelected}
                    isCompleted={done}
                    size="card"
                    priority={index < 6}
                  />

                  {/* Editorial Card Body (Zero-Pill Discipline + High Legibility Sol/Lua) */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-muted-foreground">
                        <span className={`font-semibold ${cardVisual.badgeTextClass}`}>
                          Pilares {talk.permaPillars.join(" · ")}
                        </span>
                        <span className="truncate">
                          {talk.odsNumbers.map((n) => `ODS ${n}`).join(" · ")}
                        </span>
                      </div>

                      <h4 className="font-editorial text-base sm:text-[17px] font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-[#D96B16] dark:group-hover:text-[#FBBF24] transition-colors">
                        {talk.titlePt}
                      </h4>

                      <p className="text-xs font-medium text-foreground/85 truncate">
                        {talk.speaker}
                      </p>

                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {talk.thesis}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-foreground whitespace-nowrap">
                        {done ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            <span className="text-emerald-700 dark:text-emerald-400">Concluída</span>
                          </>
                        ) : isSelected ? (
                          <>
                            <Play className="w-3.5 h-3.5 text-[#D96B16] fill-current" aria-hidden="true" />
                            <span className="text-[#D96B16] dark:text-[#FBBF24]">No ar agora</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                            <span>Assistir & praticar</span>
                          </>
                        )}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                        PT-BR · Quiz · Cards
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      <FptDiplomaModal
        open={diplomaModalOpen}
        onClose={() => setDiplomaModalOpen(false)}
        themeTitle={activeTalk.titlePt}
        speaker={activeTalk.speaker}
        sourceId={activeTalk.id}
        sourceType="ted"
        ftsEarned={25}
      />
    </div>
  );
}
