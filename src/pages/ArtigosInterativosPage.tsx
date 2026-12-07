import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, CheckCircle2, Compass } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InteractiveArticleLabStage from "@/components/youth-academy/InteractiveArticleLabStage";
import { getArticleCardTheme } from "@/components/youth-academy/ScientificArticleCardVisuals";
import YouthGamificationSuite from "@/components/youth-academy/YouthGamificationSuite";
import {
  getInteractiveArticleById,
  INTERACTIVE_ARTICLES,
} from "@/lib/youth-academy/interactiveArticlesData";
import { getInteractiveArticleMedia } from "@/curso/data/interactiveArticleMedia";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import scienceLabHeroImg from "@/assets/images/youth_science_lab_articles_1795871011653.jpg";

const MODULE_FILTERS = [
  { id: "all", label: "Todos (8)" },
  { id: "mentiras", label: "M1 · Mentiras" },
  { id: "expectativas", label: "M2 · Expectativas" },
  { id: "rewirements", label: "M3 · Rewirements" },
  { id: "hacks", label: "M4 · Hacks" },
  { id: "habitos", label: "M5 · Hábitos" },
] as const;

export default function ArtigosInterativosPage() {
  const { articleId } = useParams<{ articleId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const moduleParam = searchParams.get("module");

  const [moduleFilter, setModuleFilter] = useState<string>(moduleParam || "all");

  const filteredArticles = useMemo(() => {
    if (moduleFilter === "all") return INTERACTIVE_ARTICLES;
    return INTERACTIVE_ARTICLES.filter((a) => a.moduleId === moduleFilter);
  }, [moduleFilter]);

  const activeArticle = useMemo(() => {
    if (articleId) return getInteractiveArticleById(articleId);
    return filteredArticles[0] ?? INTERACTIVE_ARTICLES[0];
  }, [articleId, filteredArticles]);

  const activeMedia = getInteractiveArticleMedia(activeArticle.id);
  const activeIdx = INTERACTIVE_ARTICLES.findIndex((a) => a.id === activeArticle.id);
  const prevArticle = activeIdx > 0 ? INTERACTIVE_ARTICLES[activeIdx - 1] : null;
  const nextArticle =
    activeIdx >= 0 && activeIdx < INTERACTIVE_ARTICLES.length - 1
      ? INTERACTIVE_ARTICLES[activeIdx + 1]
      : null;

  const {
    state,
    levelInfo,
    unlockedBadges,
    comboMultiplier,
    nextBestAction,
    recentLevelUp,
    dismissLevelUp,
    completeArticle,
    completeSomaticEmotion,
    activateStreakShield,
    completeQuest,
  } = useYouthAcademy();

  const handleOpenArticleAndScroll = (id: string) => {
    navigate(`/artigos-interativos/${id}${moduleParam ? `?module=${moduleParam}` : ""}`);
    window.setTimeout(() => {
      document
        .getElementById("dinamica-interativa-academia")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-ui flex flex-col">
      <Navbar />

      <header className="relative isolate overflow-hidden bg-slate-950 border-b border-border/60 mt-16">
        <img
          src={articleId ? activeMedia.image : scienceLabHeroImg}
          alt={articleId ? activeMedia.imageAlt : "Escultura científica 3D de conexões neurais iluminadas em vidro fosco e latão sobre ardósia"}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 via-[52%] to-slate-950/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-slate-950/55"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          <nav aria-label="Navegação dos artigos interativos" className="mb-7 flex flex-wrap items-center justify-between gap-3 text-xs">
            <Link
              to={moduleParam ? `/module/${moduleParam}` : "/academia-felicidade"}
              className="inline-flex items-center gap-2 font-medium text-slate-200 hover:text-white transition-colors min-h-[36px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{moduleParam ? "Voltar ao módulo" : "Voltar à Academia da Felicidade"}</span>
            </Link>

            <Link
              to="/perma"
              className="inline-flex items-center gap-1.5 font-semibold text-[#FBBF24] hover:underline"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Abrir Estúdio PERMA+V</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </nav>

          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#5EEAD4] font-semibold">
              {articleId
                ? `Artigo ${activeMedia.indexLabel} de 08 · ${activeMedia.dynamicTypeLabel}`
                : "Artigos Científicos Interativos & Laboratórios da Academia"}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-white leading-[1.08] [text-wrap:balance]">
              {articleId ? (
                activeArticle.title
              ) : (
                <>
                  Não apenas leia a pesquisa —{" "}
                  <span className="text-[#FBBF24]">manipule as variáveis</span>
                </>
              )}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              {articleId
                ? activeMedia.heroLead
                : "Cada artigo traz uma simulação interativa em tempo real e verificação ativa de aprendizagem conectada aos módulos do curso."}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("dinamica-interativa-academia")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="min-h-[44px] px-5 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#111827] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Começar dinâmica interativa abaixo</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Module Filter & Article Picker Strip */}
        <section className="space-y-4" aria-label="Selecionar artigo científico animado">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filtrar artigos por módulo"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-muted/70 border border-border"
            >
              {MODULE_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={moduleFilter === f.id}
                  onClick={() => setModuleFilter(f.id)}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    moduleFilter === f.id
                      ? "bg-card text-foreground shadow-xs border border-border"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {state.completedArticleIds.length}/{INTERACTIVE_ARTICLES.length} artigos concluídos
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {filteredArticles.map((art) => {
              const selected = art.id === activeArticle.id;
              const done = state.completedArticleIds.includes(art.id);
              const theme = getArticleCardTheme(art);
              const media = getInteractiveArticleMedia(art.id);
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => handleOpenArticleAndScroll(art.id)}
                  className={`group text-left rounded-2xl overflow-hidden bg-card border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col ${
                    selected
                      ? "border-[#0F766E] ring-2 ring-[#0F766E]/25 shadow-sm"
                      : "border-border hover:border-foreground/30"
                  }`}
                >
                  <div className="relative h-24 w-full overflow-hidden bg-slate-950">
                    <img
                      src={media.image}
                      alt={media.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${media.objectPosition} transition-transform duration-500 motion-safe:group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent"
                    />
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2 text-white">
                      <span className="font-mono text-[10px] font-bold text-[#FFBD0C] truncate">
                        {theme.shortLabTag}
                      </span>
                      {done && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                          aria-label="Concluído"
                        />
                      )}
                    </div>
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between gap-1.5">
                    <p className="font-editorial text-xs sm:text-sm font-semibold text-foreground leading-snug line-clamp-2">
                      {art.title}
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground flex items-center justify-between gap-2">
                      <span>
                        Pilar {art.permaPillar} · {art.readingMinutes} min
                      </span>
                      <span className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                        Abrir ↓
                      </span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Interactive Animated Article & Lab Stage */}
        <div id="dinamica-interativa-academia" className="scroll-mt-24">
          <InteractiveArticleLabStage
            article={activeArticle}
            isCompleted={state.completedArticleIds.includes(activeArticle.id)}
            onCompleteArticle={completeArticle}
            onCompleteSomaticEmotion={completeSomaticEmotion}
          />
        </div>

        {/* Prev / Next Article Navigation */}
        <nav
          aria-label="Navegação entre artigos animados"
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2"
        >
          {prevArticle ? (
            <Link
              to={`/artigos-interativos/${prevArticle.id}`}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Anterior: {prevArticle.academyLabBadge}</span>
            </Link>
          ) : (
            <span />
          )}
          {nextArticle && (
            <Link
              to={`/artigos-interativos/${nextArticle.id}`}
              className="min-h-[48px] px-4 py-2.5 rounded-xl bg-foreground text-background hover:opacity-90 text-xs font-semibold inline-flex items-center justify-center gap-2 transition-opacity"
            >
              <span className="truncate">Próximo: {nextArticle.academyLabBadge}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          )}
        </nav>

        <YouthGamificationSuite
          variant="compact"
          state={state}
          levelInfo={levelInfo}
          unlockedBadges={unlockedBadges}
          comboMultiplier={comboMultiplier}
          nextBestAction={nextBestAction}
          recentLevelUp={recentLevelUp}
          onDismissLevelUp={dismissLevelUp}
          onActivateStreakShield={activateStreakShield}
          onCompleteQuest={completeQuest}
        />
      </main>

      <Footer />
    </div>
  );
}
