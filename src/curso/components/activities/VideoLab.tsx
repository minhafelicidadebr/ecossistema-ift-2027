import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Clock,
  ExternalLink,
  Film,
  HelpCircle,
  Layers,
  Play,
  RotateCw,
  X,
} from "lucide-react";
import { resolveVideos } from "@/curso/data/contentResolver";
import { CURATED_TED_CATALOG, getModuleEnrichedBundle } from "@/lib/knowledge";
import { TED_PERMA_CATALOG, type TedPermaTalk } from "@/data/tedPermaCatalog";
import { getTedLearningPack } from "@/data/tedLearningPacks";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import TedCoverImage from "@/components/youth-academy/TedCoverImage";
import ModuleRagBridgePanel from "./ModuleRagBridgePanel";

interface VideoLabProps {
  moduleId: string;
}

type VideoScope = "modulo" | "eixo";
type InlineStudyTab = "reflexao" | "quiz" | "flashcards";

function inferAxisFromModuleId(moduleId: string): number {
  const match = moduleId.match(/(?:^m|axis-|eixo-)([1-7])/i);
  if (match) return Number(match[1]);
  const firstDigit = moduleId.match(/[1-7]/);
  return firstDigit ? Number(firstDigit[0]) : 1;
}

const TED_MEDIA_BY_CODE = new Map<string, TedPermaTalk>(
  TED_PERMA_CATALOG.map((talk) => [talk.code, talk]),
);

const VideoLab = ({ moduleId }: VideoLabProps) => {
  const videos = resolveVideos(moduleId);
  const axisNumber = useMemo(() => inferAxisFromModuleId(moduleId), [moduleId]);
  const moduleBundle = useMemo(() => getModuleEnrichedBundle(moduleId), [moduleId]);

  const [scope, setScope] = useState<VideoScope>("modulo");
  const [activeTedId, setActiveTedId] = useState<string | null>(null);
  const [studyTab, setStudyTab] = useState<InlineStudyTab>("reflexao");
  const [quizSelection, setQuizSelection] = useState<Record<string, number>>({});
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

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

  const displayedTeds = scope === "modulo" && moduleTeds.length > 0 ? moduleTeds : axisTeds;

  const handleToggleTed = (talkId: string) => {
    if (activeTedId === talkId) {
      setActiveTedId(null);
      return;
    }
    setActiveTedId(talkId);
    setStudyTab("reflexao");
    setQuizSelection({});
    setCardIndex(0);
    setCardFlipped(false);
  };

  if (videos.length === 0 && axisTeds.length === 0 && moduleTeds.length === 0) {
    return (
      <div className="p-8 rounded-2xl bg-card shadow-card border border-border text-center">
        <p className="text-muted-foreground">Nenhum vídeo para este módulo.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      <div className="p-5 border-b border-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 dark:bg-[#2DD4BF]/12 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
            <Film className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-foreground">
              VideoLab · Curadoria N4 com Capas 16:9 &amp; Estudo Ativo
            </h3>
            <p className="text-xs text-muted-foreground">
              Palestras TED/TEDx oficiais com legenda PT-BR, mini-quiz, flashcards e notas PAA
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/ciencia-da-felicidade/ted"
            className="min-h-[36px] px-3 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            Todas as 45 TEDs
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          {moduleTeds.length > 0 && (
            <div
              role="tablist"
              aria-label="Escopo das palestras TED"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-muted/60 border border-border"
            >
              <button
                type="button"
                role="tab"
                aria-selected={scope === "modulo"}
                onClick={() => setScope("modulo")}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  scope === "modulo"
                    ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Deste Módulo ({moduleTeds.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={scope === "eixo"}
                onClick={() => setScope("eixo")}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  scope === "eixo"
                    ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Todo o Eixo 0{axisNumber} ({axisTeds.length})
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="p-5 space-y-6">
        {videos.length > 0 && (
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Vídeos Complementares do Módulo
            </p>
            {videos.map((v, i) => (
              <motion.a
                key={v.title}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl border border-border hover:shadow-card hover:border-primary/30 transition-all group"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <Play className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-heading font-bold text-sm text-foreground truncate">
                        {v.title}
                      </h4>
                      <ExternalLink
                        className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-primary font-heading font-semibold">
                      {v.speaker} · {v.platform}
                    </p>
                    <p className="text-xs text-muted-foreground font-body mt-1">{v.topic}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {v.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3 w-3" aria-hidden="true" />
                        {v.relevance}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {displayedTeds.length > 0 && (
          <div className="space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {scope === "modulo" && moduleTeds.length > 0
                ? `Intersecção TED do Módulo ${moduleId.toUpperCase()} (Nível N4 · Player PT-BR / TEDx)`
                : `Catálogo Auditado TED Talks · Eixo 0${axisNumber} (Nível N4 · Player PT-BR / TEDx)`}
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {displayedTeds.map((ted) => {
                const isOpen = activeTedId === ted.id;
                const pack = isOpen ? getTedLearningPack(ted.id) : undefined;
                const providerLabel =
                  ted.videoProvider === "youtube" ? "TEDx / YouTube" : "TED.com";

                return (
                  <article
                    key={ted.id}
                    className={`rounded-xl border border-border bg-muted/20 overflow-hidden flex flex-col justify-between ${
                      isOpen ? "md:col-span-2 ring-1 ring-[#0F766E]/35" : ""
                    }`}
                  >
                    <div>
                      {!isOpen ? (
                        <button
                          type="button"
                          onClick={() => handleToggleTed(ted.id)}
                          aria-label={`Assistir ${ted.titlePtBr} com ${ted.speaker}`}
                          className="block w-full text-left cursor-pointer"
                        >
                          <TedCoverImage
                            talk={ted}
                            accentHex="#0F766E"
                            isSelected={false}
                            size="card"
                          />
                        </button>
                      ) : (
                        <div className="aspect-video w-full bg-slate-950 border-b border-border">
                          <iframe
                            src={ted.embedUrlPtBr}
                            title={`${ted.titlePtBr} — ${ted.speaker} (${providerLabel})`}
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full border-0"
                          />
                        </div>
                      )}

                      <div className="p-4 space-y-2.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="space-y-1 flex-1 min-w-0">
                            <p className="font-mono text-[11px] text-muted-foreground">
                              <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                                {ted.code}
                              </span>{" "}
                              · N4 · {ted.year} · {providerLabel} · PERMA {ted.permaPillars.join("/")}
                            </p>
                            <h4 className="font-editorial font-semibold text-base text-foreground leading-snug">
                              {ted.titlePtBr}
                            </h4>
                            <p className="text-xs font-medium text-muted-foreground">
                              {ted.speaker} · {ted.fibDomain}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-foreground/90 leading-relaxed">
                          {ted.centralThesisPtBr}
                        </p>

                        {ted.paaCautionNote && (
                          <div className="rounded-lg border border-amber-500/30 bg-amber-500/8 p-2.5 flex items-start gap-2 text-xs text-foreground leading-relaxed">
                            <AlertTriangle
                              className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{ted.paaCautionNote}</span>
                          </div>
                        )}

                        {isOpen && (
                          <div className="pt-3 border-t border-border space-y-3">
                            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-card border border-border">
                              {(
                                [
                                  { id: "reflexao", label: "Reflexão", icon: BookOpen },
                                  { id: "quiz", label: "Mini-Quiz", icon: HelpCircle },
                                  { id: "flashcards", label: "Flashcards", icon: Layers },
                                ] as const
                              ).map((t) => {
                                const TIcon = t.icon;
                                const active = studyTab === t.id;
                                return (
                                  <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => setStudyTab(t.id)}
                                    className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                                      active
                                        ? "bg-muted text-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                    }`}
                                  >
                                    <TIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                    {t.label}
                                  </button>
                                );
                              })}
                            </div>

                            {studyTab === "reflexao" && (
                              <p className="text-xs text-muted-foreground leading-relaxed bg-card border border-border rounded-lg p-3">
                                <strong className="font-semibold text-foreground">
                                  Reflexão guiada:
                                </strong>{" "}
                                {pack?.reflectionQuestion ??
                                  ted.reflectionPromptPtBr ??
                                  ted.centralThesisPtBr}
                              </p>
                            )}

                            {studyTab === "quiz" && pack && (
                              <div className="space-y-2.5">
                                {pack.quiz.slice(0, 2).map((q, idx) => {
                                  const picked = quizSelection[q.id];
                                  const answered = picked !== undefined;
                                  return (
                                    <div
                                      key={q.id}
                                      className="rounded-lg border border-border bg-card p-3 space-y-2"
                                    >
                                      <p className="text-xs font-semibold text-foreground">
                                        {idx + 1}. {q.question}
                                      </p>
                                      <div className="grid gap-1.5">
                                        {q.options.map((opt, optIdx) => {
                                          const isCorrect = optIdx === q.correctIndex;
                                          const isPicked = picked === optIdx;
                                          let cls =
                                            "border-border bg-background hover:bg-muted text-foreground";
                                          if (answered) {
                                            if (isCorrect) {
                                              cls =
                                                "border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-semibold";
                                            } else if (isPicked) {
                                              cls =
                                                "border-rose-500/50 bg-rose-500/10 text-rose-900 dark:text-rose-200";
                                            } else {
                                              cls = "border-border opacity-70 text-muted-foreground";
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
                                                    title: "Excelente síntese científica!",
                                                    subtitle: `Você dominou um ponto-chave de ${ted.speaker}.`,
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
                                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                                          <strong className="text-foreground">Explicação:</strong>{" "}
                                          {q.explanation}
                                        </p>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {studyTab === "flashcards" && pack && pack.flashcards.length > 0 && (
                              <div className="space-y-2">
                                {(() => {
                                  const cards = pack.flashcards;
                                  const idx = cardIndex % cards.length;
                                  const card = cards[idx];
                                  return (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => setCardFlipped((f) => !f)}
                                        className="w-full text-left rounded-lg border border-border bg-card hover:bg-muted/40 p-3.5 cursor-pointer space-y-1.5"
                                      >
                                        <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground">
                                          <span>
                                            Card {idx + 1}/{cards.length} ·{" "}
                                            {cardFlipped ? "Resposta" : "Pergunta"}
                                          </span>
                                          <span className="inline-flex items-center gap-1 text-[#0F766E] dark:text-[#2DD4BF]">
                                            <RotateCw className="h-3 w-3" aria-hidden="true" />
                                            Virar
                                          </span>
                                        </div>
                                        <p className="text-xs font-medium text-foreground leading-relaxed">
                                          {cardFlipped ? card.back : card.front}
                                        </p>
                                      </button>
                                      <div className="flex justify-between text-xs">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setCardIndex((i) => (i - 1 + cards.length) % cards.length);
                                            setCardFlipped(false);
                                          }}
                                          className="min-h-[32px] px-3 rounded-lg border border-border bg-card hover:bg-muted font-semibold cursor-pointer"
                                        >
                                          Anterior
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setCardIndex((i) => (i + 1) % cards.length);
                                            setCardFlipped(false);
                                          }}
                                          className="min-h-[32px] px-3 rounded-lg border border-border bg-card hover:bg-muted font-semibold cursor-pointer"
                                        >
                                          Próximo
                                        </button>
                                      </div>
                                    </>
                                  );
                                })()}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-4 py-3 border-t border-border bg-card/70 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleTed(ted.id)}
                        className="min-h-[36px] px-3 rounded-lg bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        {isOpen ? (
                          <>
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            Fechar player
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            Assistir + Estudar
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-2">
                        <Link
                          to={`/ciencia-da-felicidade/ted?talk=${ted.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                        >
                          Estúdio TED
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <a
                          href={ted.directUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir ${ted.titlePtBr} em ${providerLabel}`}
                          className="min-h-[34px] px-2.5 rounded-lg border border-border hover:bg-muted text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                        >
                          <span>{providerLabel}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <ModuleRagBridgePanel moduleId={moduleId} variant="videolab" />
    </div>
  );
};

export default VideoLab;
