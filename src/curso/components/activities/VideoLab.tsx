import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Film,
  Gift,
  HelpCircle,
  Layers,
  Play,
  RotateCw,
  Sparkles,
  X,
} from "lucide-react";
import { CURATED_TED_CATALOG, getModuleEnrichedBundle } from "@/lib/knowledge";
import { TED_PERMA_CATALOG, type TedPermaTalk } from "@/data/tedPermaCatalog";
import { getTedLearningPack } from "@/data/tedLearningPacks";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import TedCoverImage from "@/components/youth-academy/TedCoverImage";
import FptDiplomaModal from "@/curso/components/FptDiplomaModal";
import {
  FPT_DIPLOMA_EVENT,
  loadEarnedDiplomas,
  type EarnedDiploma,
} from "@/curso/lib/diplomaStorage";
import { touchCursoActivity } from "@/curso/lib/cursoStorage";
import { useAuth } from "@/curso/hooks/useAuth";
import ModuleRagBridgePanel from "./ModuleRagBridgePanel";

interface VideoLabProps {
  moduleId: string;
  initialTedId?: string | null;
}

type VideoScope = "modulo" | "eixo";
type InlineStudyTab = "pratica_cards" | "pratica_quiz" | "reflexao";

function inferAxisFromModuleId(moduleId: string): number {
  const match = moduleId.match(/(?:^m|axis-|eixo-)([1-7])/i);
  if (match) return Number(match[1]);
  const firstDigit = moduleId.match(/[1-7]/);
  return firstDigit ? Number(firstDigit[0]) : 1;
}

const TED_MEDIA_BY_CODE = new Map<string, TedPermaTalk>(
  TED_PERMA_CATALOG.map((talk) => [talk.code, talk]),
);

const VideoLab = ({ moduleId, initialTedId = null }: VideoLabProps) => {
  const shouldReduceMotion = useReducedMotion();
  const { user, profile } = useAuth();
  const activeUserId = user?.id || "guest";
  const defaultRecipientName = profile?.full_name || user?.email?.split("@")[0] || "";

  const axisNumber = useMemo(() => inferAxisFromModuleId(moduleId), [moduleId]);
  const moduleBundle = useMemo(() => getModuleEnrichedBundle(moduleId), [moduleId]);

  const [scope, setScope] = useState<VideoScope>("modulo");
  const [activeTedId, setActiveTedId] = useState<string | null>(null);
  const [studyTab, setStudyTab] = useState<InlineStudyTab>("pratica_cards");
  const [quizSelection, setQuizSelection] = useState<Record<string, number>>({});
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [cardsReviewed, setCardsReviewed] = useState<Record<string, boolean>>({});
  const [diplomaTarget, setDiplomaTarget] = useState<{
    id: string;
    title: string;
    speaker: string;
  } | null>(null);
  const [earnedDiplomas, setEarnedDiplomas] = useState<EarnedDiploma[]>(() =>
    loadEarnedDiplomas(),
  );

  // Sync earned diplomas live
  useEffect(() => {
    const sync = () => setEarnedDiplomas(loadEarnedDiplomas());
    window.addEventListener(FPT_DIPLOMA_EVENT, sync);
    return () => window.removeEventListener(FPT_DIPLOMA_EVENT, sync);
  }, []);

  const earnedSourceIds = useMemo(
    () => new Set(earnedDiplomas.map((d) => d.sourceId)),
    [earnedDiplomas],
  );

  const moduleTeds = useMemo(() => moduleBundle?.tedTalks ?? [], [moduleBundle]);

  const axisTeds = useMemo(() => {
    return CURATED_TED_CATALOG.filter((t) => t.axisNumbers.includes(axisNumber))
      .slice(0, 8)
      .map((curated) => {
        const media = TED_MEDIA_BY_CODE.get(curated.id);
        if (!media) return null;
        return {
          ...media,
          titlePtBr: curated.titlePtBr,
          embedUrlPtBr: curated.embedUrlPtBr,
          centralThesisPtBr: curated.centralThesisPtBr,
          paaCautionNote: curated.paaCautionNote,
          reflectionPromptPtBr: curated.reflectionPromptPtBr,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [axisNumber]);

  const featuredRequestedTed = useMemo(() => {
    if (!initialTedId) return null;
    const norm = initialTedId.trim().toLowerCase();
    const media = TED_PERMA_CATALOG.find(
      (t) => t.id.toLowerCase() === norm || t.code.toLowerCase() === norm,
    );
    if (!media) return null;
    const curated = CURATED_TED_CATALOG.find(
      (c) => c.id.toLowerCase() === media.code.toLowerCase(),
    );
    return {
      ...media,
      titlePtBr: curated?.titlePtBr ?? media.titlePt,
      embedUrlPtBr: curated?.embedUrlPtBr ?? media.embedUrl,
      centralThesisPtBr: curated?.centralThesisPtBr ?? media.thesis,
      paaCautionNote: curated?.paaCautionNote,
      reflectionPromptPtBr: curated?.reflectionPromptPtBr,
    };
  }, [initialTedId]);

  // Reset or auto-open requested TED talk when switching module or receiving a card CTA
  useEffect(() => {
    setStudyTab("pratica_cards");
    setQuizSelection({});
    setCardIndex(0);
    setCardFlipped(false);
    setCardsReviewed({});

    if (featuredRequestedTed) {
      setActiveTedId(featuredRequestedTed.id);
    } else {
      setActiveTedId(null);
    }
  }, [moduleId, featuredRequestedTed]);

  const displayedTeds = useMemo(() => {
    const base = scope === "modulo" && moduleTeds.length > 0 ? moduleTeds : axisTeds;
    if (!featuredRequestedTed) return base;
    const alreadyInList = base.some((t) => t.id === featuredRequestedTed.id);
    if (alreadyInList) {
      return [
        ...base.filter((t) => t.id === featuredRequestedTed.id),
        ...base.filter((t) => t.id !== featuredRequestedTed.id),
      ];
    }
    return [featuredRequestedTed, ...base];
  }, [scope, moduleTeds, axisTeds, featuredRequestedTed]);

  const handleToggleTed = (talkId: string) => {
    if (activeTedId === talkId) {
      setActiveTedId(null);
      return;
    }
    setActiveTedId(talkId);
    setStudyTab("pratica_cards");
    setQuizSelection({});
    setCardIndex(0);
    setCardFlipped(false);
    setCardsReviewed({});
  };

  const handleOpenDiploma = (ted: { id: string; titlePtBr: string; speaker: string }) => {
    touchCursoActivity(activeUserId, `curso_ted_${ted.id}`, 40);
    triggerAcademyCelebration({
      milestone: "mission_complete",
      title: "Diploma do Bem-Estar liberado!",
      subtitle: `+40 FTs conquistados com ${ted.speaker}. Personalize e baixe em PDF agora.`,
      contextLabel: "ESTÚDIO TED",
    });
    setDiplomaTarget({
      id: ted.id,
      title: ted.titlePtBr,
      speaker: ted.speaker,
    });
  };

  if (axisTeds.length === 0 && moduleTeds.length === 0) {
    return (
      <div className="p-8 rounded-2xl bg-[#FFFDF9] dark:bg-[#141B29] border border-[#E6DFD0] dark:border-[#273043] text-center">
        <p className="text-muted-foreground">Nenhuma palestra TED vinculada a este módulo.</p>
      </div>
    );
  }

  return (
    <div
      data-testid="module-videolab-perma-studio"
      className="rounded-2xl bg-[#FFFDF9] dark:bg-[#141B29] border border-[#E6DFD0] dark:border-[#273043] overflow-hidden shadow-[0_18px_40px_-28px_rgba(22,32,51,0.18)]"
    >
      {/* Signature 5-Petal Seam */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 25%, #FFBD0C 50%, #FEA917 75%, #D71765 100%)",
        }}
      />

      {/* Header */}
      <div className="p-5 border-b border-[#E6DFD0] dark:border-[#273043] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#00C2CB]/15 text-[#00767D] dark:text-[#00C2CB] flex items-center justify-center shrink-0">
            <Film className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-tight">
              VideoLab Curado · Estúdio TED PERMA Lab na Página
            </h3>
            <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-0.5">
              Assista aqui mesmo com legenda PT-BR, pratique 3 cartões e 3 perguntas e emita seu Diploma em PDF
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {moduleTeds.length > 0 && (
            <div
              role="tablist"
              aria-label="Escopo das palestras TED"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#273043]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={scope === "modulo"}
                onClick={() => setScope("modulo")}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  scope === "modulo"
                    ? "bg-[#0F766E] text-white"
                    : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                }`}
              >
                Deste Módulo ({moduleTeds.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={scope === "eixo"}
                onClick={() => setScope("eixo")}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  scope === "eixo"
                    ? "bg-[#0F766E] text-white"
                    : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                }`}
              >
                Formação 0{axisNumber} ({axisTeds.length})
              </button>
            </div>
          )}

          <Link
            to="/ciencia-da-felicidade/ted"
            className="min-h-[36px] px-3 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#1B2435] hover:bg-[#FAF9F5] dark:hover:bg-slate-800 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <span>Explorar todas as 45 TEDs</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Compact 4-Step PERMA Lab TED Journey Strip */}
      <div className="px-5 py-3.5 bg-[#FAF9F5] dark:bg-[#101624] border-b border-[#ECE6DA] dark:border-[#242D3F]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { num: "01", label: "Assista", sub: "TED legendado aqui", icon: Play, color: "#00C2CB" },
            { num: "02", label: "Pratique", sub: "3 cartões + 3 perguntas", icon: Sparkles, color: "#D71765" },
            { num: "03", label: "Receba o Diploma", sub: "PDF pronto p/ baixar", icon: Award, color: "#FEA917" },
            { num: "04", label: "Ganhe +40 FTs", sub: "Reconhecimento vivo", icon: Gift, color: "#4EAD2B" },
          ].map((step) => {
            const SIcon = step.icon;
            return (
              <div key={step.num} className="flex items-center gap-2.5">
                <span
                  className="h-8 w-8 rounded-xl flex items-center justify-center shrink-0 text-white shadow-xs"
                  style={{ backgroundColor: step.color }}
                >
                  <SIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#162033] dark:text-white leading-tight truncate">
                    {step.num}. {step.label}
                  </p>
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                    {step.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rich Visual 16:9 TED Gallery with Inline PERMA Lab Studio */}
      <div className="p-5 space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          {displayedTeds.map((ted) => {
            const isOpen = activeTedId === ted.id;
            const pack = isOpen ? getTedLearningPack(ted.id) : undefined;
            const hasDiploma = earnedSourceIds.has(ted.id);
            const providerLabel =
              ted.videoProvider === "youtube" ? "Player YouTube PT-BR" : "Player TED PT-BR";

            const quizQuestions = pack ? pack.quiz.slice(0, 3) : [];
            const cards = pack ? pack.flashcards.slice(0, 3) : [];
            const quizCorrectCount = quizQuestions.filter(
              (q) => quizSelection[q.id] === q.correctIndex,
            ).length;
            const quizAnsweredCount = quizQuestions.filter(
              (q) => quizSelection[q.id] !== undefined,
            ).length;
            const reviewedCardsCount = Object.values(cardsReviewed).filter(Boolean).length;

            return (
              <article
                key={ted.id}
                className={`rounded-2xl border bg-white dark:bg-[#161F30] overflow-hidden flex flex-col justify-between transition-all ${
                  isOpen
                    ? "md:col-span-2 border-[#0F766E] shadow-lg"
                    : "border-[#E6DFD0] dark:border-[#273043] hover:border-[#0F766E]/45 hover:shadow-sm"
                }`}
              >
                <div>
                  {/* Cover Image (Closed) OR Embedded Player (Open In-Page) */}
                  {!isOpen ? (
                    <button
                      type="button"
                      onClick={() => handleToggleTed(ted.id)}
                      aria-label={`Abrir estúdio TED de ${ted.titlePtBr} com ${ted.speaker}`}
                      className="group relative block w-full text-left cursor-pointer"
                    >
                      <TedCoverImage
                        talk={ted}
                        accentHex="#0F766E"
                        isSelected={false}
                        size="card"
                      />
                      {hasDiploma && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#4EAD2B] text-white px-2.5 py-1 text-[10px] font-bold shadow-md">
                          <Award className="h-3 w-3" aria-hidden="true" />
                          Diploma Emitido
                        </span>
                      )}
                    </button>
                  ) : (
                    <div className="bg-[#0F172A] border-b border-[#E6DFD0] dark:border-[#273043]">
                      <div className="aspect-video w-full">
                        <iframe
                          src={ted.embedUrlPtBr}
                          title={`${ted.titlePtBr} — ${ted.speaker} (${providerLabel})`}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      </div>
                    </div>
                  )}

                  {/* Metadata & Thesis */}
                  <div className="p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1 flex-1 min-w-0">
                        <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                          <span className="font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                            {ted.code}
                          </span>{" "}
                          · {ted.year} · PERMA {ted.permaPillars.join("/")} · {providerLabel}
                        </p>
                        <h4 className="font-editorial font-semibold text-base sm:text-lg text-[#162033] dark:text-white leading-snug">
                          {ted.titlePtBr}
                        </h4>
                        <p className="text-xs font-semibold text-[#4A5568] dark:text-slate-300">
                          {ted.speaker} · {ted.fibDomain}
                        </p>
                      </div>
                      {hasDiploma && (
                        <button
                          type="button"
                          onClick={() => handleOpenDiploma(ted)}
                          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-xl bg-[#4EAD2B]/12 text-[#2D7315] dark:text-[#7CE05A] text-xs font-bold cursor-pointer whitespace-nowrap"
                        >
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Ver Diploma</span>
                        </button>
                      )}
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#334155] dark:text-slate-200 leading-relaxed">
                      {ted.centralThesisPtBr}
                    </p>

                    {ted.paaCautionNote && (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-3 flex items-start gap-2 text-xs text-[#162033] dark:text-slate-200 leading-relaxed">
                        <AlertTriangle
                          className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{ted.paaCautionNote}</span>
                      </div>
                    )}

                    {/* FULL PERMA LAB IN-PAGE ACTIVITIES + DIPLOMA ISSUANCE */}
                    {isOpen && (
                      <div className="pt-4 border-t border-[#ECE6DA] dark:border-[#242D3F] space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#273043]">
                            {(
                              [
                                {
                                  id: "pratica_cards",
                                  label: `3 Cartões (${reviewedCardsCount}/${Math.max(1, cards.length)})`,
                                  icon: Layers,
                                },
                                {
                                  id: "pratica_quiz",
                                  label: `3 Perguntas (${quizAnsweredCount}/${Math.max(1, quizQuestions.length)})`,
                                  icon: HelpCircle,
                                },
                                {
                                  id: "reflexao",
                                  label: "Reflexão Guiada",
                                  icon: BookOpen,
                                },
                              ] as const
                            ).map((t) => {
                              const TIcon = t.icon;
                              const active = studyTab === t.id;
                              return (
                                <button
                                  key={t.id}
                                  type="button"
                                  onClick={() => setStudyTab(t.id)}
                                  className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                                    active
                                      ? "bg-white dark:bg-[#1B2435] text-[#162033] dark:text-white shadow-xs"
                                      : "text-[#4A5568] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                                  }`}
                                >
                                  <TIcon className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                                  <span>{t.label}</span>
                                </button>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleOpenDiploma(ted)}
                            data-testid={`ted-emit-diploma-${ted.id}`}
                            className="min-h-[38px] px-4 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 shadow-sm transition-transform hover:scale-[1.01] cursor-pointer whitespace-nowrap"
                            style={{
                              background:
                                "linear-gradient(90deg, #0F766E 0%, #00A8B5 100%)",
                            }}
                          >
                            <Award className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {hasDiploma
                                ? "Reabrir Meu Diploma PDF"
                                : "Emitir Diploma do Bem-Estar (+40 FTs)"}
                            </span>
                          </button>
                        </div>

                        {/* Sub-tab 1: 3 Interactive Flashcards with Brand Brushstroke */}
                        {studyTab === "pratica_cards" && cards.length > 0 && (
                          <div className="space-y-3">
                            {(() => {
                              const idx = cardIndex % cards.length;
                              const card = cards[idx];
                              return (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setCardFlipped((f) => {
                                        const next = !f;
                                        if (next) {
                                          setCardsReviewed((prev) => ({
                                            ...prev,
                                            [idx]: true,
                                          }));
                                        }
                                        return next;
                                      });
                                    }}
                                    className="relative w-full text-left rounded-2xl border overflow-hidden p-5 cursor-pointer transition-all"
                                    style={{
                                      borderColor: cardFlipped ? "#00C2CB" : "#E6DFD0",
                                      background: cardFlipped
                                        ? "linear-gradient(135deg, rgba(0,194,203,0.12) 0%, rgba(255,253,249,1) 60%, rgba(255,189,12,0.12) 100%)"
                                        : "#FAF9F5",
                                    }}
                                  >
                                    {cardFlipped && (
                                      <motion.div
                                        aria-hidden="true"
                                        initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: 0.4 }}
                                        style={{
                                          transformOrigin: "left center",
                                          background:
                                            "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 25%, #FFBD0C 50%, #FEA917 75%, #D71765 100%)",
                                        }}
                                        className="absolute top-0 inset-x-0 h-[4px]"
                                      />
                                    )}
                                    <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#64748B] mb-2">
                                      <span>
                                        Cartão {idx + 1} de {cards.length} ·{" "}
                                        {cardFlipped ? "Resposta Revelada" : "Pergunta"}
                                      </span>
                                      <span className="inline-flex items-center gap-1 text-[#0F766E] font-bold">
                                        <RotateCw className="h-3 w-3" aria-hidden="true" />
                                        Virar cartão
                                      </span>
                                    </div>
                                    <p className="text-sm font-semibold text-[#162033] leading-relaxed">
                                      {cardFlipped ? card.back : card.front}
                                    </p>
                                  </button>

                                  <div className="flex items-center justify-between gap-2 text-xs">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCardIndex((i) => (i - 1 + cards.length) % cards.length);
                                        setCardFlipped(false);
                                      }}
                                      className="min-h-[36px] px-3.5 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#1B2435] hover:bg-[#FAF9F5] font-semibold cursor-pointer"
                                    >
                                      ← Anterior
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (idx === cards.length - 1) {
                                          setStudyTab("pratica_quiz");
                                        } else {
                                          setCardIndex((i) => (i + 1) % cards.length);
                                          setCardFlipped(false);
                                        }
                                      }}
                                      className="min-h-[36px] px-3.5 rounded-xl bg-[#0F766E] text-white font-semibold cursor-pointer"
                                    >
                                      {idx === cards.length - 1
                                        ? "Ir para as 3 Perguntas →"
                                        : "Próximo cartão →"}
                                    </button>
                                  </div>
                                </>
                              );
                            })()}
                          </div>
                        )}

                        {/* Sub-tab 2: 3 Active Recall Questions */}
                        {studyTab === "pratica_quiz" && quizQuestions.length > 0 && (
                          <div className="space-y-3">
                            {quizQuestions.map((q, idx) => {
                              const picked = quizSelection[q.id];
                              const answered = picked !== undefined;
                              return (
                                <div
                                  key={q.id}
                                  className="rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] p-3.5 space-y-2.5"
                                >
                                  <p className="text-xs sm:text-sm font-semibold text-[#162033] dark:text-white">
                                    {idx + 1}. {q.question}
                                  </p>
                                  <div className="grid gap-1.5">
                                    {q.options.map((opt, optIdx) => {
                                      const isCorrect = optIdx === q.correctIndex;
                                      const isPicked = picked === optIdx;
                                      let cls =
                                        "border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#161F30] hover:border-[#0F766E]/50 text-[#162033] dark:text-slate-100";
                                      if (answered) {
                                        if (isCorrect) {
                                          cls =
                                            "border-[#4EAD2B] bg-[#4EAD2B]/12 text-[#1E4D0E] dark:text-[#A3E68A] font-semibold";
                                        } else if (isPicked) {
                                          cls =
                                            "border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-200";
                                        } else {
                                          cls = "border-[#ECE6DA] opacity-65 text-[#64748B]";
                                        }
                                      }
                                      return (
                                        <button
                                          key={opt}
                                          type="button"
                                          disabled={answered}
                                          onClick={() => {
                                            if (answered) return;
                                            setQuizSelection((prev) => ({
                                              ...prev,
                                              [q.id]: optIdx,
                                            }));
                                            if (isCorrect) {
                                              triggerAcademyCelebration({
                                                milestone: "correct_answer",
                                                title: "Boa! Resposta correta!",
                                                subtitle: `Você consolidou um aprendizado-chave de ${ted.speaker}.`,
                                                contextLabel: ted.code,
                                              });
                                            }
                                          }}
                                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors ${cls} ${
                                            answered ? "cursor-default" : "cursor-pointer"
                                          }`}
                                        >
                                          {opt}
                                        </button>
                                      );
                                    })}
                                  </div>
                                  {answered && (
                                    <p className="text-[11px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                                      <strong className="text-[#162033] dark:text-white">
                                        Explicação:
                                      </strong>{" "}
                                      {q.explanation}
                                    </p>
                                  )}
                                </div>
                              );
                            })}

                            <AnimatePresence>
                              {quizAnsweredCount === quizQuestions.length && quizQuestions.length > 0 && (
                                <motion.div
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="rounded-xl border border-[#4EAD2B]/40 bg-[#4EAD2B]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                >
                                  <div className="flex items-start gap-2.5">
                                    <CheckCircle2 className="h-5 w-5 text-[#4EAD2B] shrink-0 mt-0.5" />
                                    <div>
                                      <p className="text-xs sm:text-sm font-bold text-[#162033] dark:text-white">
                                        Desafio concluído ({quizCorrectCount}/{quizQuestions.length} acertos)!
                                      </p>
                                      <p className="text-xs text-[#4A5568] dark:text-slate-300">
                                        Seu Diploma do Bem-Estar desta palestra TED já está pronto para emissão e download em PDF.
                                      </p>
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleOpenDiploma(ted)}
                                    className="min-h-[40px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                                  >
                                    <Award className="h-4 w-4" aria-hidden="true" />
                                    <span>Receber Diploma PDF</span>
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}

                        {/* Sub-tab 3: Guided Reflection */}
                        {studyTab === "reflexao" && (
                          <div className="rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] p-4 space-y-2">
                            <p className="text-xs font-bold text-[#0F766E] dark:text-[#2DD4BF] uppercase tracking-wider font-mono">
                              Reflexão Guiada · Conexão com a Vida Real
                            </p>
                            <p className="text-xs sm:text-sm text-[#162033] dark:text-slate-100 leading-relaxed">
                              {pack?.reflectionQuestion ??
                                ted.reflectionPromptPtBr ??
                                ted.centralThesisPtBr}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Always Opens Inline PERMA Lab Studio (Never forces user out to ted.com) */}
                <div className="px-4 py-3 border-t border-[#ECE6DA] dark:border-[#242D3F] bg-[#FAF9F5]/80 dark:bg-[#121927] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleTed(ted.id)}
                    className="min-h-[38px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    {isOpen ? (
                      <>
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Fechar Estúdio TED</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Abrir Estúdio TED + Diploma aqui</span>
                      </>
                    )}
                  </button>

                  <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                    3 cartões · 3 perguntas · Diploma PDF
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ModuleRagBridgePanel moduleId={moduleId} variant="videolab" />

      {/* In-Page FPT Diploma Modal (PDF / Print / Save without leaving the module) */}
      <FptDiplomaModal
        open={Boolean(diplomaTarget)}
        onClose={() => setDiplomaTarget(null)}
        themeTitle={diplomaTarget?.title ?? ""}
        speaker={diplomaTarget?.speaker}
        sourceId={diplomaTarget?.id ?? ""}
        sourceType="ted"
        ftsEarned={40}
        defaultRecipientName={defaultRecipientName}
      />
    </div>
  );
};

export default VideoLab;
