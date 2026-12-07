import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  ExternalLink,
  Film,
  FlaskConical,
  HelpCircle,
  Layers,
  MessageSquare,
  Play,
  RotateCw,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  buildModuleAlegriaDeepPrompt,
  getModuleEnrichedBundle,
  type EvidenceLevel,
} from "@/lib/knowledge";
import { getTedLearningPack } from "@/data/tedLearningPacks";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import { touchCursoActivity } from "@/curso/lib/cursoStorage";
import { useAuth } from "@/curso/hooks/useAuth";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import TedCoverImage from "@/components/youth-academy/TedCoverImage";
import InteractiveArticleLabStage from "@/components/youth-academy/InteractiveArticleLabStage";

interface ModuleScientificEcosystemCardProps {
  moduleId: string;
  moduleTitle: string;
  axisNumber: number;
  accentColor: string;
  onAskAlegria: (prompt: string) => void;
}

type EcosystemTabId = "laboratorio" | "cinema_ted" | "rigor_paa";
type TedInlineMode = "reflexao" | "quiz" | "flashcards";

const ECOSYSTEM_STORAGE_KEY = "mf_curso_ecosystem_completed_v1";

function loadCompletedKeys(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ECOSYSTEM_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

function saveCompletedKeys(keys: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ECOSYSTEM_STORAGE_KEY, JSON.stringify(keys));
  } catch {
    // Ignora quota local
  }
}

const EVIDENCE_BADGE_LABEL: Record<EvidenceLevel, string> = {
  N1: "N1 · Meta-análise / RCT",
  N2: "N2 · Longitudinal / Global",
  N3: "N3 · Observacional",
  N4: "N4 · Divulgação Curada",
};

const PILLAR_LABEL: Record<string, string> = {
  P: "P · Emoções Positivas",
  E: "E · Engajamento",
  R: "R · Relacionamentos",
  M: "M · Significado",
  A: "A · Realização",
  V: "V · Vitalidade",
};

export default function ModuleScientificEcosystemCard({
  moduleId,
  moduleTitle,
  axisNumber,
  accentColor,
  onAskAlegria,
}: ModuleScientificEcosystemCardProps) {
  const { user } = useAuth();
  const activeUserId = user?.id || "guest";
  const {
    state: academyState,
    completeArticle,
    completeSomaticEmotion,
    completeTedTalk,
  } = useYouthAcademy();

  const bundle = useMemo(() => getModuleEnrichedBundle(moduleId), [moduleId]);

  const [activeTab, setActiveTab] = useState<EcosystemTabId>("laboratorio");
  const [recallOpen, setRecallOpen] = useState(false);
  const [inlineLabOpen, setInlineLabOpen] = useState(false);
  const [completedKeys, setCompletedKeys] = useState<string[]>(loadCompletedKeys);

  // Cinema TED inline player & study pack state
  const [activeTalkId, setActiveTalkId] = useState<string | null>(null);
  const [tedInlineMode, setTedInlineMode] = useState<TedInlineMode>("reflexao");
  const [quizSelection, setQuizSelection] = useState<Record<string, number>>({});
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Reset transient UI when switching modules
  useEffect(() => {
    setActiveTab("laboratorio");
    setRecallOpen(false);
    setInlineLabOpen(false);
    setActiveTalkId(null);
    setTedInlineMode("reflexao");
    setQuizSelection({});
    setCardIndex(0);
    setCardFlipped(false);
  }, [moduleId]);

  if (!bundle) return null;

  const { entry, article, permaHub, tedTalks, evidences, legalAnchors } = bundle;

  const articleKey = `${moduleId}:article:${entry.featuredArticleId}`;
  const permaKey = `${moduleId}:perma:${entry.permaLabBridge.pillar}`;
  const tedAnyDone = tedTalks.some((t) => completedKeys.includes(`${moduleId}:ted:${t.id}`));

  const articleDone = completedKeys.includes(articleKey);
  const permaDone = completedKeys.includes(permaKey);
  const completedMilestonesCount =
    (articleDone ? 1 : 0) + (permaDone ? 1 : 0) + (tedAnyDone ? 1 : 0);

  const activeTalk = activeTalkId
    ? tedTalks.find((t) => t.id === activeTalkId) ?? null
    : null;
  const activePack = activeTalk ? getTedLearningPack(activeTalk.id) : undefined;

  const markEcosystemMilestone = (
    key: string,
    points: number,
    title: string,
    subtitle: string,
    milestone: "neuro_insight" | "perma_practice" | "mission_complete",
    contextLabel: string,
  ) => {
    if (completedKeys.includes(key)) return;
    const next = [...completedKeys, key];
    setCompletedKeys(next);
    saveCompletedKeys(next);
    touchCursoActivity(activeUserId, `eco_${key}`, points);
    triggerAcademyCelebration({
      milestone,
      title,
      subtitle,
      xpLabel: `+${points} IFT`,
      contextLabel,
    });
  };

  const handleSelectTalk = (talkId: string) => {
    if (activeTalkId === talkId) {
      setActiveTalkId(null);
      return;
    }
    setActiveTalkId(talkId);
    setTedInlineMode("reflexao");
    setQuizSelection({});
    setCardIndex(0);
    setCardFlipped(false);
  };

  const handleAnswerTedQuiz = (questionId: string, optionIdx: number, correctIdx: number) => {
    if (quizSelection[questionId] !== undefined) return;
    setQuizSelection((prev) => ({ ...prev, [questionId]: optionIdx }));
    if (optionIdx === correctIdx) {
      triggerAcademyCelebration({
        milestone: "correct_answer",
        title: "Leitura científica precisa!",
        subtitle: "Você conectou o conceito da palestra ao rigor do módulo.",
        contextLabel: activeTalk ? `${activeTalk.code} · Eixo 0${axisNumber}` : undefined,
      });
    }
  };

  const tabs: { id: EcosystemTabId; label: string; countLabel: string; icon: typeof FlaskConical }[] = [
    {
      id: "laboratorio",
      label: "Experimento & PERMA+V",
      countLabel: `${(articleDone ? 1 : 0) + (permaDone ? 1 : 0)}/2`,
      icon: FlaskConical,
    },
    {
      id: "cinema_ted",
      label: "Cinema TED do Módulo",
      countLabel: `${tedTalks.length}`,
      icon: Film,
    },
    {
      id: "rigor_paa",
      label: "Evidências & Rigor",
      countLabel: `${evidences.length + legalAnchors.length}`,
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      aria-labelledby={`module-ecosystem-title-${moduleId}`}
      className="rounded-2xl border border-border bg-card overflow-hidden shadow-xs"
    >
      {/* Top Editorial Bar */}
      <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-border bg-muted/25 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <p
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: accentColor }}
            >
              Ecossistema Científico Integrado · {entry.moduleId.toUpperCase()} ·{" "}
              {PILLAR_LABEL[entry.primaryPillar] ?? `Pilar ${entry.primaryPillar}`}
            </p>
            <h3
              id={`module-ecosystem-title-${moduleId}`}
              className="font-editorial text-lg sm:text-xl font-semibold text-foreground leading-snug"
            >
              Aprofundamento Interativo, Arena PERMA+V e Curadoria TED
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[11px] font-semibold tabular-nums text-muted-foreground bg-card border border-border rounded-lg px-2.5 py-1.5">
              {completedMilestonesCount}/3 marcos · até +50 IFT
            </span>
          </div>
        </div>

        {/* Clean 3-Tab Progressive Disclosure Rail */}
        <div
          role="tablist"
          aria-label="Dimensões do ecossistema científico do módulo"
          className="flex flex-wrap items-center gap-1.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[38px] px-3 sm:px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                <span className="font-mono text-[10px] tabular-nums opacity-80">
                  {tab.countLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── TAB 1: NEURO-NARRATIVE + INTERACTIVE ARTICLE LAB + PERMA+V MICRO-PROTOCOL ─── */}
      {activeTab === "laboratorio" && (
        <div className="p-5 sm:p-6 space-y-5">
          {/* Neuro-Learning Hook + Collapsible Active Recall */}
          <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-3">
            <div className="flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}
                aria-hidden="true"
              >
                <Brain className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  Gatilho de Curiosidade · Neuroaprendizagem
                </p>
                <p className="text-sm font-medium text-foreground leading-relaxed">
                  {entry.neuroNarrative.curiosityTrigger}
                </p>
              </div>
            </div>

            <div className="sm:pl-11">
              <button
                type="button"
                onClick={() => setRecallOpen((v) => !v)}
                aria-expanded={recallOpen}
                className="inline-flex items-center gap-1.5 text-left text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline cursor-pointer"
              >
                {recallOpen ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    Ocultar recuperação ativa e transferência
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    Abrir checagem de recuperação ativa &amp; transferência real
                  </>
                )}
              </button>

              {recallOpen && (
                <div className="mt-3 pt-3 border-t border-border/80 grid sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div className="rounded-lg bg-card border border-border p-3 space-y-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                      Recuperação Ativa
                    </p>
                    <p className="text-foreground/90">{entry.neuroNarrative.activeRecallPrompt}</p>
                  </div>
                  <div className="rounded-lg bg-card border border-border p-3 space-y-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                      Transferência para a Vida Real
                    </p>
                    <p className="text-foreground/90">{entry.neuroNarrative.realWorldTransfer}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 2-Column Editorial Split: Interactive Scientific Article + PERMA+V Micro-Protocol */}
          <div className="grid lg:grid-cols-2 gap-4">
            {/* Interactive Scientific Article Card */}
            {article && (
              <article className="min-w-0 rounded-xl border border-border bg-background/60 p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                    <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF] truncate">
                      {article.academyLabBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums shrink-0">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {article.readingMinutes} min
                    </span>
                  </div>

                  <h4 className="font-editorial text-base sm:text-lg font-semibold text-foreground leading-snug">
                    {article.title}
                  </h4>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="font-semibold text-foreground">Por que neste módulo:</strong>{" "}
                    {entry.articleBridgeReason}
                  </p>

                  <p className="text-[11px] font-mono text-muted-foreground pt-1">
                    {article.authors} · {article.journal}
                  </p>
                </div>

                <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setInlineLabOpen((v) => !v)}
                    className="min-h-[38px] px-3.5 rounded-lg bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    {inlineLabOpen ? "Ocultar Simulação" : "Iniciar Simulação Aqui"}
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/ciencia-da-felicidade/artigos/${article.id}`}
                      className="min-h-[36px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                    >
                      Ver 8 Artigos
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      disabled={articleDone}
                      onClick={() => {
                        completeArticle(article.id, moduleId, 30, 100);
                        markEcosystemMilestone(
                          articleKey,
                          15,
                          "Experimento Científico Registrado!",
                          `Você conectou "${article.academyLabBadge}" ao módulo ${entry.moduleId.toUpperCase()}.`,
                          "neuro_insight",
                          `Eixo 0${axisNumber} · ${entry.moduleId.toUpperCase()}`,
                        );
                      }}
                      className={`min-h-[36px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        articleDone
                          ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 cursor-default"
                          : "border-border bg-card hover:bg-muted text-foreground cursor-pointer"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {articleDone ? "Concluído (+15 IFT)" : "+15 IFT"}
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Arena PERMA+V Micro-Protocol Card */}
            <article className="min-w-0 rounded-xl border border-border bg-background/60 p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                  <span
                    className="font-semibold truncate"
                    style={{ color: permaHub?.accentHex ?? accentColor }}
                  >
                    Arena PERMA+V · {PILLAR_LABEL[entry.permaLabBridge.pillar]}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums shrink-0">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {entry.permaLabBridge.duration}
                  </span>
                </div>

                <h4 className="font-editorial text-base sm:text-lg font-semibold text-foreground leading-snug">
                  {entry.permaLabBridge.protocolTitle}
                </h4>

                <p className="text-xs text-foreground/90 leading-relaxed">
                  {entry.permaLabBridge.microAction}
                </p>

                {permaHub && (
                  <p className="text-[11px] text-muted-foreground leading-relaxed pt-1">
                    {permaHub.citation}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <Link
                  to={`/ciencia-da-felicidade/lab?aba=perma&pillar=${entry.permaLabBridge.pillar}`}
                  className="min-h-[38px] px-3.5 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  <Compass className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  Abrir Arena PERMA+V
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  disabled={permaDone}
                  onClick={() =>
                    markEcosystemMilestone(
                      permaKey,
                      10,
                      "Micro-Protocolo PERMA+V Aplicado!",
                      `Prática "${entry.permaLabBridge.protocolTitle}" concluída com sucesso.`,
                      "perma_practice",
                      `Pilar ${entry.permaLabBridge.pillar} · Eixo 0${axisNumber}`,
                    )
                  }
                  className={`min-h-[38px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    permaDone
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 cursor-default"
                      : "border-border bg-card hover:bg-muted text-foreground cursor-pointer"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {permaDone ? "Praticado (+10 IFT)" : "Pratiquei (+10 IFT)"}
                </button>
              </div>
            </article>
          </div>

          {/* Native In-Place Live Scientific Article Simulation Stage */}
          {inlineLabOpen && article && (
            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0F766E]/30 bg-[#0F766E]/8 dark:bg-[#2DD4BF]/10 px-4 py-2.5 text-xs">
                <span className="font-semibold text-foreground">
                  Laboratório Científico Interativo em execução no módulo {entry.moduleId.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => setInlineLabOpen(false)}
                  className="inline-flex items-center gap-1 font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Recolher simulação
                </button>
              </div>
              <InteractiveArticleLabStage
                article={article}
                isCompleted={articleDone || academyState.completedArticleIds.includes(article.id)}
                onCompleteArticle={(artId, modId, xp, score) => {
                  completeArticle(artId, modId, xp, score);
                  markEcosystemMilestone(
                    articleKey,
                    15,
                    "Simulação Científica Concluída!",
                    `Você concluiu "${article.academyLabBadge}" diretamente neste módulo.`,
                    "neuro_insight",
                    `Eixo 0${axisNumber} · ${entry.moduleId.toUpperCase()}`,
                  );
                }}
                onCompleteSomaticEmotion={completeSomaticEmotion}
              />
            </div>
          )}
        </div>
      )}

      {/* ─── TAB 2: CINEMA TED DO MÓDULO (16:9 COVERS + REPAIRED MULTI-PROVIDER PLAYER + STUDY PACK) ─── */}
      {activeTab === "cinema_ted" && (
        <div className="p-5 sm:p-6 space-y-5">
          {/* Direct Banner to Full 45-TED Yale-Standard Cinema Studio */}
          <div className="rounded-xl border border-border bg-muted/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              <strong className="text-foreground">Seleção deste módulo ({tedTalks.length} palestras)</strong>{" "}
              com legenda PT-BR, mini-quiz e flashcards. Quer explorar todo o acervo?
            </p>
            <Link
              to="/ciencia-da-felicidade/ted"
              className="min-h-[34px] px-3 rounded-lg bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity shrink-0"
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              Ver todas as 45 Palestras TED
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          {/* Active Inline Cinema Stage */}
          {activeTalk && (
            <div className="rounded-xl border border-border bg-background overflow-hidden">
              <div className="px-4 py-3 border-b border-border bg-muted/35 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {activeTalk.code} · {activeTalk.speaker} ({activeTalk.year}) ·{" "}
                    {activeTalk.videoProvider === "youtube" ? "TEDx · YouTube" : "TED Oficial PT-BR"}
                  </p>
                  <h4 className="font-editorial text-sm sm:text-base font-semibold text-foreground truncate">
                    {activeTalk.titlePtBr}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeTalk.directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[34px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-[11px] font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                  >
                    {activeTalk.videoProvider === "youtube" ? "TEDx / YouTube" : "TED.com"}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveTalkId(null)}
                    aria-label="Fechar player da palestra"
                    className="min-h-[34px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Fechar
                  </button>
                </div>
              </div>

              {/* 16:9 Multi-Provider Video Embed */}
              <div className="aspect-video w-full bg-slate-950">
                <iframe
                  key={activeTalk.id}
                  src={activeTalk.embedUrlPtBr}
                  title={`${activeTalk.titlePtBr} — ${activeTalk.speaker}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              {/* PAA Caution Banner if present */}
              {activeTalk.paaCautionNote && (
                <div className="px-4 py-3 border-t border-amber-500/30 bg-amber-500/10 flex items-start gap-2.5 text-xs text-foreground leading-relaxed">
                  <AlertTriangle
                    className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{activeTalk.paaCautionNote}</span>
                </div>
              )}

              {/* Inline Active Learning Strip: Reflexão | Quiz | Flashcards */}
              <div className="p-4 border-t border-border space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-muted/60 border border-border">
                    {(
                      [
                        { id: "reflexao", label: "Reflexão", icon: BookOpen },
                        { id: "quiz", label: "Mini-Quiz", icon: HelpCircle },
                        { id: "flashcards", label: "Flashcards", icon: Layers },
                      ] as const
                    ).map((m) => {
                      const MIcon = m.icon;
                      const sel = tedInlineMode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setTedInlineMode(m.id)}
                          className={`min-h-[34px] px-3 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            sel
                              ? "bg-card text-foreground shadow-xs"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <MIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          {m.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/ciencia-da-felicidade/ted?talk=${activeTalk.id}`}
                      className="min-h-[34px] px-3 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                    >
                      Estúdio completo
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {(() => {
                      const tedKey = `${moduleId}:ted:${activeTalk.id}`;
                      const isDone = completedKeys.includes(tedKey);
                      return (
                        <button
                          type="button"
                          disabled={isDone}
                          onClick={() => {
                            completeTedTalk(activeTalk.id, moduleId, 25);
                            markEcosystemMilestone(
                              tedKey,
                              25,
                              "Palestra TED Concluída!",
                              `Você completou o estudo de ${activeTalk.speaker} (${activeTalk.code}).`,
                              "mission_complete",
                              `${activeTalk.code} · Eixo 0${axisNumber}`,
                            );
                          }}
                          className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                            isDone
                              ? "border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 cursor-default"
                              : "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] hover:opacity-90 cursor-pointer"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {isDone ? "Concluída (+25 IFT)" : "Concluir (+25 IFT)"}
                        </button>
                      );
                    })()}
                  </div>
                </div>

                {tedInlineMode === "reflexao" && (
                  <div className="grid sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div className="rounded-lg border border-border bg-muted/25 p-3 space-y-1">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                        Pergunta de Reflexão
                      </p>
                      <p className="text-foreground">
                        {activePack?.reflectionQuestion ??
                          activeTalk.reflectionPromptPtBr ??
                          activeTalk.centralThesisPtBr}
                      </p>
                    </div>
                    {activePack?.rewirement && (
                      <div className="rounded-lg border border-border bg-muted/25 p-3 space-y-1">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                          Rewirement · {activePack.rewirement.durationLabel}
                        </p>
                        <p className="font-semibold text-foreground">
                          {activePack.rewirement.action}
                        </p>
                        <p className="text-muted-foreground">{activePack.rewirement.challenge}</p>
                      </div>
                    )}
                  </div>
                )}

                {tedInlineMode === "quiz" && activePack && (
                  <div className="space-y-3">
                    {activePack.quiz.slice(0, 2).map((q, qIdx) => {
                      const picked = quizSelection[q.id];
                      const answered = picked !== undefined;
                      return (
                        <div
                          key={q.id}
                          className="rounded-lg border border-border bg-muted/20 p-3.5 space-y-2.5"
                        >
                          <p className="text-xs font-semibold text-foreground">
                            {qIdx + 1}. {q.question}
                          </p>
                          <div className="grid gap-1.5">
                            {q.options.map((opt, optIdx) => {
                              const isPicked = picked === optIdx;
                              const isCorrect = optIdx === q.correctIndex;
                              let cls =
                                "border-border bg-card hover:bg-muted text-foreground";
                              if (answered) {
                                if (isCorrect) {
                                  cls =
                                    "border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-semibold";
                                } else if (isPicked) {
                                  cls =
                                    "border-rose-500/50 bg-rose-500/10 text-rose-900 dark:text-rose-200";
                                } else {
                                  cls = "border-border bg-card/60 text-muted-foreground opacity-75";
                                }
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  disabled={answered}
                                  onClick={() => handleAnswerTedQuiz(q.id, optIdx, q.correctIndex)}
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
                            <p className="text-[11px] text-muted-foreground leading-relaxed pt-1">
                              <strong className="text-foreground">Base científica:</strong>{" "}
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {tedInlineMode === "flashcards" && activePack && activePack.flashcards.length > 0 && (
                  <div className="space-y-3">
                    {(() => {
                      const cards = activePack.flashcards;
                      const safeIdx = cardIndex % cards.length;
                      const card = cards[safeIdx];
                      return (
                        <>
                          <button
                            type="button"
                            onClick={() => setCardFlipped((f) => !f)}
                            className="w-full text-left rounded-xl border border-border bg-muted/25 hover:bg-muted/40 p-4 transition-colors cursor-pointer space-y-2"
                          >
                            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                              <span>
                                Flashcard {safeIdx + 1}/{cards.length} ·{" "}
                                {cardFlipped ? "Resposta" : "Pergunta"}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[#0F766E] dark:text-[#2DD4BF]">
                                <RotateCw className="h-3 w-3" aria-hidden="true" />
                                Virar
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-medium text-foreground leading-relaxed">
                              {cardFlipped ? card.back : card.front}
                            </p>
                          </button>
                          <div className="flex items-center justify-between text-xs">
                            <button
                              type="button"
                              onClick={() => {
                                setCardIndex((i) => (i - 1 + cards.length) % cards.length);
                                setCardFlipped(false);
                              }}
                              className="min-h-[34px] px-3 rounded-lg border border-border bg-card hover:bg-muted font-semibold cursor-pointer"
                            >
                              Anterior
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setCardIndex((i) => (i + 1) % cards.length);
                                setCardFlipped(false);
                              }}
                              className="min-h-[34px] px-3 rounded-lg border border-border bg-card hover:bg-muted font-semibold cursor-pointer"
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
            </div>
          )}

          {/* Module Curated TED Cards Grid with 16:9 Official Covers */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tedTalks.map((talk) => {
              const isPlaying = activeTalkId === talk.id;
              const isDone = completedKeys.includes(`${moduleId}:ted:${talk.id}`);
              return (
                <article
                  key={talk.id}
                  className={`rounded-xl border bg-background/60 overflow-hidden flex flex-col justify-between transition-colors ${
                    isPlaying
                      ? "border-[#0F766E] dark:border-[#2DD4BF] ring-1 ring-[#0F766E]/30"
                      : "border-border hover:border-foreground/25"
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => handleSelectTalk(talk.id)}
                      aria-label={`Assistir ${talk.titlePtBr} com ${talk.speaker}`}
                      className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <TedCoverImage
                        talk={talk}
                        accentHex={accentColor}
                        isSelected={isPlaying}
                        isCompleted={isDone}
                        size="card"
                      />
                    </button>

                    <div className="p-3.5 space-y-1.5">
                      <p className="font-mono text-[10px] text-muted-foreground">
                        <span className="font-semibold" style={{ color: accentColor }}>
                          {talk.code}
                        </span>{" "}
                        · {talk.year} ·{" "}
                        {talk.videoProvider === "youtube" ? "TEDx / YouTube" : "TED PT-BR"}
                      </p>
                      <h4 className="font-editorial text-sm font-semibold text-foreground leading-snug line-clamp-2">
                        {talk.titlePtBr}
                      </h4>
                      <p className="text-xs font-medium text-muted-foreground truncate">
                        {talk.speaker}
                      </p>
                      <p className="text-xs text-muted-foreground/90 leading-relaxed line-clamp-2 pt-0.5">
                        {talk.centralThesisPtBr}
                      </p>
                    </div>
                  </div>

                  <div className="px-3.5 pb-3.5 pt-2 border-t border-border/70 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectTalk(talk.id)}
                      className="min-h-[34px] px-3 rounded-lg bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
                    >
                      <Play className="h-3 w-3" aria-hidden="true" />
                      {isPlaying ? "Em reprodução" : "Assistir + Quiz"}
                    </button>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      N4 · +25 IFT
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── TAB 3: EVIDÊNCIAS BENCHMARK N1/N2 & PROTOCOLO ANTI-ALUCINAÇÃO (PAA v3.0) ─── */}
      {activeTab === "rigor_paa" && (
        <div className="p-5 sm:p-6 space-y-5">
          {/* Module PAA v3.0 Guardrail Callout */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-4 flex items-start gap-3">
            <ShieldCheck
              className="h-5 w-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-amber-800 dark:text-amber-300">
                Rigor Metodológico · Limites da Evidência no Módulo
              </p>
              <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                {entry.paaModuleGuardrail}
              </p>
            </div>
          </div>

          {/* Canonical Evidence Cards */}
          <div className="grid md:grid-cols-2 gap-4">
            {evidences.map((ev) => (
              <article
                key={ev.id}
                className="rounded-xl border border-border bg-background/60 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] text-muted-foreground">
                    <span className="font-bold" style={{ color: accentColor }}>
                      {ev.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{EVIDENCE_BADGE_LABEL[ev.evidenceLevel]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{ev.year}</span>
                  </div>

                  <h4 className="font-editorial text-sm sm:text-base font-semibold text-foreground leading-snug">
                    {ev.title}
                  </h4>

                  <p className="text-[11px] font-medium text-muted-foreground">
                    {ev.authors} — {ev.venue}
                  </p>

                  <p className="text-xs text-foreground/90 leading-relaxed">{ev.findingPtBr}</p>

                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    <strong className="font-semibold text-foreground">Limite metodológico:</strong>{" "}
                    {ev.usageAndLimitPtBr}
                  </p>

                  {ev.paaCautionNote && (
                    <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                      <strong>Nota de cautela:</strong> {ev.paaCautionNote}
                    </p>
                  )}
                </div>

                <div className="pt-2.5 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[10px] text-muted-foreground">
                    PERMA: {ev.permaPillars.join(" · ")}
                  </span>
                  <a
                    href={ev.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                  >
                    Fonte oficial
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Eixo 5 Legal Anchors (D01-D04) */}
          {legalAnchors.length > 0 && (
            <div className="space-y-3 pt-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground inline-flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5" style={{ color: accentColor }} aria-hidden="true" />
                Marcos Jurídicos Auditados (D01–D04)
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {legalAnchors.map((norm) => (
                  <div
                    key={norm.id}
                    className="rounded-xl border border-border bg-muted/25 p-3.5 space-y-1.5 text-xs"
                  >
                    <p className="font-mono text-[10px] font-bold" style={{ color: accentColor }}>
                      {norm.code} · {norm.year}
                    </p>
                    <p className="font-semibold text-foreground">{norm.titlePtBr}</p>
                    <p className="text-muted-foreground leading-relaxed">
                      {norm.mandatoryPaaRulePtBr}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Deep RAG v3.0 Debate CTA with AlegrIA */}
          <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              Acervo científico curado e sincronizado com o módulo {entry.moduleId.toUpperCase()}.
            </p>
            <button
              type="button"
              onClick={() => onAskAlegria(buildModuleAlegriaDeepPrompt(moduleId, moduleTitle))}
              className="min-h-[38px] px-4 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Debater este dossiê com a AlegrIA
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
