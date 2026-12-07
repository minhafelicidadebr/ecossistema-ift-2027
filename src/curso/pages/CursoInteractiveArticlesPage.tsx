import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Film,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import articlesHeroImg from "@/assets/images/articles_hero_observatory_1796437286619.jpg";
import InteractiveArticleLabStage from "@/components/youth-academy/InteractiveArticleLabStage";
import { getArticleCardTheme } from "@/components/youth-academy/ScientificArticleCardVisuals";
import {
  getInteractiveArticleById,
  INTERACTIVE_ARTICLES,
} from "@/lib/youth-academy/interactiveArticlesData";
import { getInteractiveArticleMedia } from "@/curso/data/interactiveArticleMedia";
import { MODULE_INTERSECTION_MATRIX } from "@/lib/knowledge";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import { useAuth } from "@/curso/hooks/useAuth";
import { touchCursoActivity } from "@/curso/lib/cursoStorage";

const FORMATION_FILTERS = [
  { id: "all", label: "Todos os 8 Artigos" },
  { id: "1", label: "Formação 01" },
  { id: "2", label: "Formação 02" },
  { id: "3", label: "Formação 03" },
  { id: "4", label: "Formação 04" },
  { id: "5", label: "Formação 05" },
  { id: "6", label: "Formação 06" },
  { id: "7", label: "Formação 07" },
] as const;

export default function CursoInteractiveArticlesPage() {
  const { articleId } = useParams<{ articleId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialAxis = searchParams.get("eixo") || "all";
  const rawFrom = searchParams.get("from");
  const safeFromHref =
    rawFrom && rawFrom.startsWith("/ciencia-da-felicidade") ? rawFrom : null;
  const [axisFilter, setAxisFilter] = useState<string>(initialAxis);

  const { state, completeArticle, completeSomaticEmotion } = useYouthAcademy();
  const { user } = useAuth();
  const activeUserId = user?.id || "guest";

  // Smoothly scroll to top whenever opening a dedicated article page
  useEffect(() => {
    if (articleId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [articleId]);

  // Map each interactive article to the exact Formações/modules it enriches
  const articleAxisMap = useMemo(() => {
    const map = new Map<
      string,
      { axisNumber: number; moduleId: string; moduleIndex: number; title: string }[]
    >();
    for (const entry of MODULE_INTERSECTION_MATRIX) {
      const list = map.get(entry.featuredArticleId) ?? [];
      list.push({
        axisNumber: entry.axisNumber,
        moduleId: entry.moduleId,
        moduleIndex: entry.moduleIndex,
        title: entry.moduleShortTitle,
      });
      map.set(entry.featuredArticleId, list);
    }
    return map;
  }, []);

  const filteredArticles = useMemo(() => {
    if (axisFilter === "all") return INTERACTIVE_ARTICLES;
    const axisNum = Number(axisFilter);
    return INTERACTIVE_ARTICLES.filter((art) =>
      (articleAxisMap.get(art.id) ?? []).some((m) => m.axisNumber === axisNum),
    );
  }, [axisFilter, articleAxisMap]);

  const focusedArticle = useMemo(() => {
    if (!articleId) return null;
    return getInteractiveArticleById(articleId);
  }, [articleId]);

  const handleCompleteArticle = (
    artId: string,
    moduleId: string,
    xp: number,
    score: number,
  ) => {
    completeArticle(artId, moduleId, xp, score);
    touchCursoActivity(activeUserId, `curso_article_${artId}`, Math.max(30, xp));
  };

  const buildArticleUrl = (id: string) => {
    const params = new URLSearchParams();
    if (axisFilter !== "all") params.set("eixo", axisFilter);
    if (safeFromHref) params.set("from", safeFromHref);
    const qs = params.toString();
    return `/ciencia-da-felicidade/artigos/${id}${qs ? `?${qs}` : ""}`;
  };

  const backToGalleryUrl = () => {
    const params = new URLSearchParams();
    if (axisFilter !== "all") params.set("eixo", axisFilter);
    if (safeFromHref) params.set("from", safeFromHref);
    const qs = params.toString();
    return `/ciencia-da-felicidade/artigos${qs ? `?${qs}` : ""}`;
  };

  const handleScrollToDynamic = () => {
    const el = document.getElementById("dinamica-interativa");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ═══════════════════════════════════════════════════════════════════════════
   * DEDICATED ARTICLE PAGE (/ciencia-da-felicidade/artigos/:articleId)
   * ToT Architecture: Quick 8-Article Switcher + Cinema Hero + Anchor to Lab + 7 Other Shelf
   * ═══════════════════════════════════════════════════════════════════════════ */
  if (focusedArticle) {
    const linkedModules = articleAxisMap.get(focusedArticle.id) ?? [];
    const theme = getArticleCardTheme(focusedArticle);
    const media = getInteractiveArticleMedia(focusedArticle.id);
    const currentIdx = INTERACTIVE_ARTICLES.findIndex((a) => a.id === focusedArticle.id);
    const prevArticle = currentIdx > 0 ? INTERACTIVE_ARTICLES[currentIdx - 1] : null;
    const nextArticle =
      currentIdx >= 0 && currentIdx < INTERACTIVE_ARTICLES.length - 1
        ? INTERACTIVE_ARTICLES[currentIdx + 1]
        : null;
    const isCurrentDone = state.completedArticleIds.includes(focusedArticle.id);

    // Recommend the next uncompleted article (Zeigarnik effect)
    const nextRecommended =
      INTERACTIVE_ARTICLES.find(
        (a) => a.id !== focusedArticle.id && !state.completedArticleIds.includes(a.id),
      ) ?? nextArticle ?? INTERACTIVE_ARTICLES[0];
    const nextRecMedia = getInteractiveArticleMedia(nextRecommended.id);
    const nextRecTheme = getArticleCardTheme(nextRecommended);
    const otherArticles = INTERACTIVE_ARTICLES.filter((a) => a.id !== focusedArticle.id);

    return (
      <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-white pb-20">
        {/* 1. Compact Sticky Focus Navigation + Instant 8-Article Switcher */}
        <div className="sticky top-[56px] z-30 bg-[#FFFDF9]/95 dark:bg-[#131926]/95 backdrop-blur-md border-b border-[#E6DFD0] dark:border-[#273043]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <Link
                  to={backToGalleryUrl()}
                  data-testid="article-back-to-gallery"
                  className="min-h-[36px] px-3 rounded-xl border border-[#E6DFD0] dark:border-[#2A3347] bg-[#FAF9F5] dark:bg-[#0F1420] hover:bg-[#EFEAE0] dark:hover:bg-slate-800 text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Todos os 8 Artigos</span>
                </Link>

                <Link
                  to={safeFromHref || "/ciencia-da-felicidade/painel"}
                  data-testid="article-back-to-origin"
                  className="min-h-[36px] px-3 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {safeFromHref?.includes("/aprender")
                      ? "Voltar ao Módulo"
                      : "Voltar ao Painel"}
                  </span>
                </Link>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-[#64748B] dark:text-slate-400">
                <span className="tabular-nums">
                  {state.completedArticleIds.length}/{INTERACTIVE_ARTICLES.length} concluídos
                </span>
                <button
                  type="button"
                  onClick={handleScrollToDynamic}
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-ui font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <span>Ir para a dinâmica</span>
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quick 8-Article Switcher Strip (1-Click Jump to Any Experiment) */}
            <nav
              aria-label="Trocar rapidamente entre os 8 Artigos Científicos Interativos"
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {INTERACTIVE_ARTICLES.map((art, i) => {
                const artTheme = getArticleCardTheme(art);
                const isSelected = art.id === focusedArticle.id;
                const isDone = state.completedArticleIds.includes(art.id);
                return (
                  <Link
                    key={art.id}
                    to={buildArticleUrl(art.id)}
                    aria-current={isSelected ? "page" : undefined}
                    className={`snap-start shrink-0 min-h-[32px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      isSelected
                        ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] border-[#162033] dark:border-[#2DD4BF]"
                        : "bg-[#FAF9F5] dark:bg-[#0F1420] text-[#4A5568] dark:text-slate-300 border-[#E6DFD0] dark:border-[#273043] hover:bg-white dark:hover:bg-[#1B2435] hover:text-[#162033] dark:hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-75 tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{artTheme.shortLabTag}</span>
                    {isDone && (
                      <Check
                        className={`w-3 h-3 shrink-0 ${
                          isSelected ? "text-[#FFBD0C] dark:text-[#08151E]" : "text-[#4EAD2B]"
                        }`}
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* 2. Cinema-Grade Dedicated Hero Band (Hyper-Realistic Visual + Light Intro + Anchor CTA) */}
        <header
          data-testid="article-dedicated-hero"
          className="relative bg-[#0B1420] text-white overflow-hidden border-b border-[#E6DFD0]/15"
        >
          <div className="absolute inset-0">
            <img
              src={media.image}
              alt={media.imageAlt}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${media.objectPosition}`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(96deg, rgba(10,18,30,0.96) 0%, rgba(10,18,30,0.90) 44%, rgba(10,18,30,0.50) 70%, rgba(10,18,30,0.18) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 lg:hidden bg-gradient-to-t from-[#0A121E]/95 via-[#0A121E]/70 to-[#0A121E]/40"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-white/80">
                  <span className="font-bold uppercase tracking-[0.14em] text-[#FFBD0C]">
                    Artigo {media.indexLabel} de 08 · {theme.shortLabTag}
                  </span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span>Pilar {focusedArticle.permaPillar}</span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {focusedArticle.readingMinutes} min
                  </span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span className="font-semibold text-[#5EEAD4] tabular-nums">
                    {isCurrentDone ? "Experimento concluído" : `+${focusedArticle.xpReward} FTs`}
                  </span>
                </div>

                <h1 className="font-editorial text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.1] tracking-tight text-white [text-wrap:balance]">
                  {focusedArticle.title}
                </h1>

                <p className="font-ui text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
                  {media.heroLead}
                </p>

                {/* 3-Step Neurolearning Scaffolding (Zero Pill Clutter) */}
                <ol className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/85">
                  {media.discoverySteps.map((step, sIdx) => (
                    <li key={step} className="inline-flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-[#FFBD0C]">
                        0{sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                {/* Primary Smooth-Scroll Anchor CTA directly into the Live Simulation */}
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={handleScrollToDynamic}
                    data-testid="article-anchor-start-dynamic"
                    className="min-h-[46px] px-6 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#111827] text-sm font-bold inline-flex items-center justify-center gap-2 shadow-[0_12px_28px_rgba(255,189,12,0.28)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Começar dinâmica interativa abaixo</span>
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <span className="font-mono text-[11px] text-white/75">
                    Base: {media.scienceOrigin}
                  </span>
                </div>
              </div>

              {/* Right Framing Card: Crisp Framed Preview Highlighting the Photograph */}
              <div className="hidden lg:block lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl aspect-[16/10] bg-[#08151E]">
                  <img
                    src={media.image}
                    alt={media.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${media.objectPosition}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#08151E]/80 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
                    <span className="font-mono text-[11px] font-semibold text-[#FFBD0C]">
                      {media.dynamicTypeLabel}
                    </span>
                    <span className="font-mono text-[11px] text-white/80">
                      Pilar {focusedArticle.permaPillar} · +{focusedArticle.xpReward} FTs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="h-[3px] w-full"
            style={{ background: theme.brandGradientCss }}
          />
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
          {/* 3. Connected 7 Formações Bridge */}
          {linkedModules.length > 0 && (
            <div className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#151C2A] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                  Integrado nas 7 Formações:
                </span>
                {linkedModules.slice(0, 4).map((m) => (
                  <Link
                    key={m.moduleId}
                    to={`/ciencia-da-felicidade/eixo-${m.axisNumber}/aprender?modulo=${m.moduleIndex}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#E6DFD0] dark:border-[#2A3347] bg-[#FAF9F5] dark:bg-[#0F1420] hover:border-[#0F766E] text-[#162033] dark:text-white font-semibold transition-colors"
                  >
                    <span className="font-mono text-[10px] text-[#0F766E] dark:text-[#2DD4BF]">
                      F0{m.axisNumber} · M0{m.moduleIndex + 1}
                    </span>
                    <span className="truncate max-w-[160px]">{m.title}</span>
                    <ArrowRight className="w-3 h-3 text-[#64748B]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 4. Interactive Simulation Stage (Anchor Target #dinamica-interativa) */}
          <section
            id="dinamica-interativa"
            aria-label={`Simulação interativa: ${focusedArticle.title}`}
            className="scroll-mt-36"
          >
            <InteractiveArticleLabStage
              article={focusedArticle}
              isCompleted={isCurrentDone}
              onCompleteArticle={handleCompleteArticle}
              onCompleteSomaticEmotion={completeSomaticEmotion}
            />
          </section>

          {/* 5. Prev / Next + Zeigarnik "Próximo Experimento Recomendado" Banner */}
          <section
            aria-label="Continuar explorando os Artigos Científicos Interativos"
            className="space-y-6 pt-4 border-t border-[#E6DFD0] dark:border-[#273043]"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {prevArticle ? (
                <Link
                  to={buildArticleUrl(prevArticle.id)}
                  className="min-h-[46px] px-4 rounded-xl border border-[#E2D9C8] dark:border-[#2A3347] bg-[#FFFDF9] dark:bg-[#151C2A] hover:bg-[#F3EEE4] dark:hover:bg-slate-800 text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    Anterior: {getArticleCardTheme(prevArticle).shortLabTag}
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {nextArticle && (
                <Link
                  to={buildArticleUrl(nextArticle.id)}
                  className="min-h-[46px] px-5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#2DD4BF] dark:hover:bg-[#14B8A6] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="truncate">
                    Próximo: {getArticleCardTheme(nextArticle).shortLabTag}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>

            {/* Recommended Next Uncompleted Experiment Spotlight */}
            {nextRecommended && nextRecommended.id !== focusedArticle.id && (
              <div className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#151C2A] overflow-hidden grid md:grid-cols-12 items-stretch">
                <div className="md:col-span-4 relative aspect-[16/9] md:aspect-auto bg-[#08151E]">
                  <img
                    src={nextRecMedia.image}
                    alt={nextRecMedia.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${nextRecMedia.objectPosition}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#08151E]/65 to-transparent"
                  />
                </div>
                <div className="md:col-span-8 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                      Próximo Experimento Recomendado · +{nextRecommended.xpReward} FTs
                    </p>
                    <h2 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white leading-snug">
                      {nextRecTheme.shortLabTag}: {nextRecommended.title}
                    </h2>
                    <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed line-clamp-2">
                      {nextRecMedia.heroLead}
                    </p>
                  </div>
                  <Link
                    to={buildArticleUrl(nextRecommended.id)}
                    className="min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Abrir experimento</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}

            {/* 6. Visual Shelf: Explore the Other 7 Interactive Articles */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white">
                  Explorar os outros 7 Artigos Científicos Interativos
                </h2>
                <Link
                  to={backToGalleryUrl()}
                  className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                >
                  Ver galeria completa →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {otherArticles.map((art) => {
                  const artTheme = getArticleCardTheme(art);
                  const artMedia = getInteractiveArticleMedia(art.id);
                  const artDone = state.completedArticleIds.includes(art.id);
                  return (
                    <Link
                      key={art.id}
                      to={buildArticleUrl(art.id)}
                      className="group rounded-2xl overflow-hidden bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] hover:border-[#0F766E]/50 transition-all hover:-translate-y-0.5 flex flex-col"
                    >
                      <div className="relative h-28 overflow-hidden bg-[#08151E]">
                        <img
                          src={artMedia.image}
                          alt={artMedia.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${artMedia.objectPosition} transition-transform duration-500 motion-safe:group-hover:scale-105`}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#08151E]/85 via-[#08151E]/20 to-transparent"
                        />
                        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2 text-white">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFBD0C] truncate">
                            {artTheme.shortLabTag}
                          </span>
                          {artDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#82E45F] shrink-0" aria-hidden="true" />
                          ) : (
                            <span className="font-mono text-[10px] text-white/85 shrink-0">
                              +{art.xpReward} FTs
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                        <p className="font-editorial text-sm font-semibold text-[#162033] dark:text-white leading-snug line-clamp-2 group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                          {art.title}
                        </p>
                        <span className="text-[11px] font-mono text-[#64748B] dark:text-slate-400">
                          Pilar {art.permaPillar} · {art.readingMinutes} min
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  /* ═══════════════════════════════════════════════════════════════════════════
   * GALLERY SHOWCASE VIEW (/ciencia-da-felicidade/artigos)
   * All 8 Cards with Bespoke Hyper-Realistic Hollywood Photography
   * ═══════════════════════════════════════════════════════════════════════════ */
  const completedCount = state.completedArticleIds.length;
  const progressPct = Math.round((completedCount / INTERACTIVE_ARTICLES.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-white pb-20">
      {/* Contemporary Science Museum Hollywood-Lit Hero */}
      <header className="relative bg-[#0B1420] text-white overflow-hidden border-b border-[#E6DFD0]/15">
        <div className="absolute inset-0">
          <img
            src={articlesHeroImg}
            alt="Galeria contemporânea iluminada de experimentos interativos em Ciência da Felicidade"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(11,20,32,0.96) 0%, rgba(11,20,32,0.88) 46%, rgba(11,20,32,0.52) 74%, rgba(11,20,32,0.28) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to={safeFromHref || "/ciencia-da-felicidade"}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-xs font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {safeFromHref?.includes("/aprender")
                ? "Voltar ao Módulo da Formação"
                : "Voltar às 7 Formações"}
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/ciencia-da-felicidade/ted"
                className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Film className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden="true" />
                45 Palestras TED
              </Link>
              <Link
                to="/ciencia-da-felicidade/lab"
                className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-[#00C2CB]" aria-hidden="true" />
                Lab PERMA+V
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-7 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00C2CB] inline-flex items-center gap-2">
                <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                8 Artigos Científicos Interativos · Simulações Vivas
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                Manipule as variáveis da ciência — do Atlas Somático das Emoções ao Estudo de Harvard.
              </h1>
              <p className="font-ui text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                Cada artigo abre sua própria página imersiva com apresentação guiada e simulação
                prática em tempo real — traduzindo pesquisas clássicas em descoberta viva com
                reconhecimento de <strong className="text-[#FFBD0C]">+30 FTs</strong>.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-[#0B1420]/75 backdrop-blur-md p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="uppercase tracking-[0.14em] text-white/70">
                  Experimentos Concluídos
                </span>
                <span className="text-[#4EAD2B] font-semibold">+30 FTs cada</span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-2xl font-bold tabular-nums text-[#FFBD0C]">
                  {completedCount} / {INTERACTIVE_ARTICLES.length}{" "}
                  <span className="text-xs font-normal text-white/75">simulações</span>
                </p>
                <span className="font-mono text-xs tabular-nums text-white/75">{progressPct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#00C2CB] via-[#FFBD0C] to-[#4EAD2B] transition-all duration-500"
                  style={{ width: `${Math.max(4, progressPct)}%` }}
                />
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                Toque em qualquer cartão abaixo para abrir a página dedicada da dinâmica com retorno
                rápido e troca livre entre os 8 experimentos.
              </p>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 35%, #FFBD0C 70%, #D71765 100%)",
          }}
        />
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 space-y-8">
        {/* Filter by Formação */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filtrar artigos por Formação"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043]"
          >
            {FORMATION_FILTERS.map((f) => {
              const selected = axisFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setAxisFilter(f.id)}
                  className={`min-h-[36px] px-3.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
            Exibindo {filteredArticles.length} de {INTERACTIVE_ARTICLES.length} simulações
          </span>
        </div>

        {/* 100% Hyper-Realistic Illustrated 8-Articles Compact Showcase Grid */}
        <section
          aria-label="Vitrine de Artigos Científicos Interativos"
          data-testid="interactive-articles-showcase-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {filteredArticles.map((art) => {
            const isDone = state.completedArticleIds.includes(art.id);
            const theme = getArticleCardTheme(art);
            const media = getInteractiveArticleMedia(art.id);
            const ArtIcon = theme.icon;
            const artAxes = Array.from(
              new Set((articleAxisMap.get(art.id) ?? []).map((m) => m.axisNumber)),
            ).sort((a, b) => a - b);

            return (
              <article
                key={art.id}
                className="group relative rounded-2xl overflow-hidden bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] hover:border-[#162033]/25 dark:hover:border-white/25 shadow-[0_14px_34px_-24px_rgba(22,32,51,0.18)] hover:shadow-[0_24px_46px_-22px_rgba(22,32,51,0.26)] hover:-translate-y-0.5 transition-all flex flex-col"
              >
                {/* Bespoke Hyper-Realistic Studio Cover (ALL 8 Cards) */}
                <div className="relative h-36 overflow-hidden bg-[#0B1420] flex items-end p-3.5">
                  <img
                    src={media.image}
                    alt={media.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover ${media.objectPosition} transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#08151E]/92 via-[#08151E]/32 to-[#08151E]/10"
                  />

                  {/* Top Left Number + Dynamic Type Label */}
                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-white/90 bg-[#08151E]/60 backdrop-blur-sm px-2 py-0.5 rounded-md">
                      {media.indexLabel} · {media.dynamicTypeLabel}
                    </span>
                    <span
                      className="h-8 w-8 rounded-lg bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 text-white"
                      aria-hidden="true"
                    >
                      <ArtIcon className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                  </div>

                  {/* Bottom Title Tag + Duration */}
                  <div className="relative z-10 w-full flex items-end justify-between gap-2 text-white">
                    <div className="space-y-0.5 min-w-0">
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFBD0C] truncate">
                        {theme.shortLabTag}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/85">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {art.readingMinutes} min · Pilar {art.permaPillar}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Compact Card Body */}
                <div className="flex-1 p-4 flex flex-col justify-between gap-3.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#64748B] dark:text-slate-400">
                      <span className="truncate">
                        Formações {artAxes.map((n) => `0${n}`).join(", ")}
                      </span>
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 text-[#2D7315] dark:text-[#82E45F] font-semibold shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Feito
                        </span>
                      ) : (
                        <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums shrink-0">
                          +{art.xpReward} FTs
                        </span>
                      )}
                    </div>

                    <h2 className="font-editorial text-base sm:text-[17px] font-semibold text-[#162033] dark:text-white leading-snug line-clamp-2 group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                      {art.title}
                    </h2>

                    <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed line-clamp-2">
                      {media.heroLead}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#ECE6DA] dark:border-[#252E42]">
                    <button
                      type="button"
                      onClick={() => navigate(buildArticleUrl(art.id))}
                      data-testid={`open-article-${art.id}`}
                      className="w-full min-h-[38px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#0F1420] hover:bg-[#162033] hover:text-white dark:hover:bg-[#2DD4BF] dark:hover:text-[#08151E] border border-[#E2D9C8] dark:border-[#2A3347] text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#FEA917] shrink-0" aria-hidden="true" />
                      <span>Abrir página da dinâmica</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Bottom Petal Hairline */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full"
                  style={{ background: theme.brandGradientCss }}
                />
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}
