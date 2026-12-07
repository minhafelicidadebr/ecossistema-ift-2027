import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Film, Menu, Sparkles, X } from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import Footer from "@/components/Footer";
import HeroAmbientPrismBackdrop from "@/components/warm-prism-home/HeroAmbientPrismBackdrop";
import PermaInteractiveStudio from "@/components/youth-academy/PermaInteractiveStudio";
import YouthGamificationSuite from "@/components/youth-academy/YouthGamificationSuite";
import type { PermaDimension } from "@/lib/perma-assessment";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import { getRecommendedPillarQuest } from "@/lib/youth-academy/permaGameBossesData";
import { PERMA_PILLAR_KEYS, PERMA_PILLAR_VISUALS } from "@/curso/components/lab/permaPillarVisuals";
import { TED_PERMA_CATALOG } from "@/data/tedPermaCatalog";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import permaWarmPrismHeroImg from "@/assets/images/perma_warm_prism_hero_1796493291921.jpg";

const VALID_PILLARS: PermaDimension[] = ["P", "E", "R", "M", "A", "V"];

const DEFAULT_SCORES: Record<PermaDimension, number> = {
  P: 7,
  E: 6,
  R: 7,
  M: 6,
  A: 6,
  V: 6,
};

export default function PermaStudioPage() {
  const [searchParams] = useSearchParams();
  const rawPillar = (searchParams.get("pillar") || "P").toUpperCase() as PermaDimension;
  const initialPillar = VALID_PILLARS.includes(rawPillar) ? rawPillar : "P";
  const initialView = searchParams.get("view") === "ted" ? "ted" : "studio";
  const initialTalkId = searchParams.get("talk");
  const moduleId = searchParams.get("module");

  const studioRef = useRef<HTMLDivElement | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [controlledView, setControlledView] = useState<"studio" | "ted">(initialView);
  const [focusedPillar, setFocusedPillar] = useState<PermaDimension>(initialPillar);
  const [pulseModalSignal, setPulseModalSignal] = useState(0);

  // Align initial appearance with Warm Prism daylight identity (while respecting theme toggles)
  useLayoutEffect(() => {
    const savedTheme = localStorage.getItem("mf_theme_v2");
    if (!savedTheme) {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const {
    state,
    levelInfo,
    unlockedBadges,
    comboMultiplier,
    nextBestAction,
    recentLevelUp,
    dismissLevelUp,
    completePermaTool,
    completeTedTalk,
    recordPermaSnapshot,
    activateStreakShield,
    completeQuest,
  } = useYouthAcademy();

  const latestSnapshot =
    state.permaSnapshots.length > 0
      ? state.permaSnapshots[state.permaSnapshots.length - 1]
      : null;

  const liveScores = latestSnapshot ? latestSnapshot.scores : DEFAULT_SCORES;
  const liveOverall = useMemo(() => {
    if (latestSnapshot) return latestSnapshot.overall;
    const vals = Object.values(DEFAULT_SCORES);
    return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
  }, [latestSnapshot]);

  const dailyFocus = useMemo(() => getRecommendedPillarQuest(liveScores), [liveScores]);
  const dailyFocusVisual = PERMA_PILLAR_VISUALS[dailyFocus.recommendedPillar];

  const scrollToStudio = () => {
    window.requestAnimationFrame(() => {
      studioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleOpenPulseFromHero = () => {
    setPulseModalSignal((n) => n + 1);
  };

  const handleOpenTedFromHero = () => {
    setControlledView("ted");
    scrollToStudio();
  };

  const handleFocusRecommendedPillar = () => {
    setFocusedPillar(dailyFocus.recommendedPillar);
    setControlledView("studio");
    scrollToStudio();
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] dark:bg-[#111622] text-[#162033] dark:text-[#F6F2EB] font-ui overflow-x-clip flex flex-col">
      {/* Skip to content (WCAG AA) */}
      <a
        href="#estudio-perma-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#162033] focus:text-white focus:text-sm focus:font-semibold"
      >
        Ir para o estúdio PERMA+V
      </a>

      {/* Strict 3-Zone Top Bar Contract (Harmonized with Warm Prism Home) */}
      <header className="sticky top-0 z-30 h-16 bg-[#FAF9F5]/95 dark:bg-[#111622]/95 backdrop-blur-md border-b border-[#E8E2D5] dark:border-[#242D3F]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Clean single brand lockup */}
          <Link
            to="/"
            aria-label="Instituto Felicidade para Todos — Página Inicial"
            className="inline-flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] rounded-lg"
          >
            <InstituteLogo size="sm" />
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navegação do Estúdio PERMA+V"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5568] dark:text-slate-300"
          >
            <button
              type="button"
              onClick={() => {
                setControlledView("studio");
                scrollToStudio();
              }}
              className={`hover:text-[#162033] dark:hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                controlledView === "studio"
                  ? "text-[#162033] dark:text-white font-semibold"
                  : ""
              }`}
            >
              Estúdio 6 Dimensões
            </button>
            <button
              type="button"
              onClick={handleOpenTedFromHero}
              className={`hover:text-[#162033] dark:hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                controlledView === "ted"
                  ? "text-[#162033] dark:text-white font-semibold"
                  : ""
              }`}
            >
              Cinema TED ({TED_PERMA_CATALOG.length})
            </button>
            <Link
              to="/artigos-interativos"
              className="hover:text-[#162033] dark:hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Artigos Científicos
            </Link>
            <Link
              to={moduleId ? `/module/${moduleId}` : "/academia-felicidade"}
              className="hover:text-[#162033] dark:hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {moduleId ? "Voltar ao Módulo" : "Academia"}
            </Link>
          </nav>

          {/* Zone 3: 1 Primary Action + mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                openGlobalAlegriaChat({
                  prompt: `Olá Sra. AlegrIA! Estou no Estúdio PERMA+V (índice atual ${liveOverall}/10, dimensão sugerida ${dailyFocusVisual.shortName}). Me ajude a escolher uma prática rápida para hoje.`,
                })
              }
              className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs font-semibold items-center justify-center transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Falar com a AlegrIA
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#162033] dark:text-slate-100 hover:bg-[#EFEAE0] dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF9F5] dark:bg-[#161C29] border-b border-[#E8E2D5] dark:border-[#242D3F] px-4 py-4 space-y-1.5 shadow-lg">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setControlledView("studio");
                scrollToStudio();
              }}
              className="w-full text-left flex items-center min-h-[44px] px-3 rounded-xl text-sm font-semibold text-[#162033] dark:text-slate-100 hover:bg-[#EFEAE0] dark:hover:bg-slate-800"
            >
              Estúdio 6 Dimensões
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenTedFromHero();
              }}
              className="w-full text-left flex items-center min-h-[44px] px-3 rounded-xl text-sm font-semibold text-[#162033] dark:text-slate-100 hover:bg-[#EFEAE0] dark:hover:bg-slate-800"
            >
              Cinema TED ({TED_PERMA_CATALOG.length})
            </button>
            <Link
              to="/artigos-interativos"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl text-sm font-semibold text-[#162033] dark:text-slate-100 hover:bg-[#EFEAE0] dark:hover:bg-slate-800"
            >
              Artigos Científicos
            </Link>
            <Link
              to={moduleId ? `/module/${moduleId}` : "/academia-felicidade"}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl text-sm font-semibold text-[#162033] dark:text-slate-100 hover:bg-[#EFEAE0] dark:hover:bg-slate-800"
            >
              {moduleId ? "Voltar ao Módulo" : "Academia da Felicidade"}
            </Link>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openGlobalAlegriaChat({
                    prompt:
                      "Olá Sra. AlegrIA! Quero ajuda para praticar uma dimensão do método PERMA+V hoje.",
                  });
                }}
                className="w-full min-h-[44px] px-4 rounded-xl bg-[#162033] dark:bg-white text-white dark:text-[#162033] text-sm font-semibold flex items-center justify-center"
              >
                Falar com a AlegrIA
              </button>
            </div>
          </div>
        )}
      </header>

      {/* BAND 1: Warm Prism Daylight Solar Hero Split (Matches Home Visual DNA) */}
      <section
        aria-labelledby="perma-hero-heading"
        className="relative overflow-hidden pt-8 sm:pt-11 lg:pt-12 pb-10 sm:pb-12 border-b border-[#E8E2D5] dark:border-[#242D3F]"
      >
        <HeroAmbientPrismBackdrop variant="hero" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Subtle Contextual Back Link */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B] dark:text-slate-400">
            <Link
              to={moduleId ? `/module/${moduleId}` : "/"}
              className="inline-flex items-center gap-1.5 font-medium text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{moduleId ? "Voltar ao módulo" : "Voltar à página inicial"}</span>
            </Link>

            <span className="font-mono tabular-nums">
              18 micro-práticas · {TED_PERMA_CATALOG.length} palestras TED em PT-BR
            </span>
          </div>

          {/* Balanced 2-Column Hero Split (6-col Editorial Manifesto + 6-col Sunlit Photography Showcase) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Daylight Editorial Manifesto */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs sm:text-sm font-medium text-[#4A5568] dark:text-slate-300">
                <span>Instituto Felicidade para Todos</span>
                <span aria-hidden="true"> · </span>
                <span className="text-[#0B6E75] dark:text-[#2DD4BF] font-semibold">
                  Método PERMA+V · Estúdio de Bem-Estar
                </span>
              </p>

              <h1
                id="perma-hero-heading"
                className="font-editorial text-[clamp(2rem,3.5vw,3.15rem)] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.09] [text-wrap:balance]"
              >
                Cultive seu bem-estar em 6 dimensões com ciência viva.
              </h1>

              <p className="text-base sm:text-[17px] text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-xl">
                Mapeie seu equilíbrio em 60 segundos, pratique micro-hábitos validados para o
                cotidiano e explore 45 palestras TED comentadas em português.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={handleOpenPulseFromHero}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75]"
                >
                  <Sparkles className="w-4 h-4 text-[#FBBF24] dark:text-[#0B6E75]" aria-hidden="true" />
                  <span>
                    {latestSnapshot
                      ? "Atualizar meu Pulso (60s)"
                      : "Fazer meu Pulso PERMA+V (60s)"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenTedFromHero}
                  className="min-h-[48px] px-3 py-2 text-sm font-semibold text-[#162033] dark:text-slate-200 hover:text-[#0B6E75] dark:hover:text-[#2DD4BF] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Film className="w-4 h-4 text-[#D96B16] dark:text-[#FBBF24]" aria-hidden="true" />
                  <span>Explorar Cinema TED</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Clean Single-Line Smart Daily Suggestion */}
              <div className="pt-3 border-t border-[#EAE4D8] dark:border-[#242D3F] flex flex-wrap items-center justify-between gap-3 text-xs">
                <p className="text-[#4A5568] dark:text-slate-300">
                  <span>Sugestão para hoje: </span>
                  <strong className="text-[#162033] dark:text-white">
                    {dailyFocusVisual.shortName} ({dailyFocus.recommendedPillar})
                  </strong>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono tabular-nums text-[#0B6E75] dark:text-[#2DD4BF] font-semibold">
                    {liveScores[dailyFocus.recommendedPillar].toFixed(1)}/10
                  </span>
                </p>

                <button
                  type="button"
                  onClick={handleFocusRecommendedPillar}
                  className="font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Focar nesta dimensão</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Column: Hyper-Realistic Sunlit Photography Showcase + Live Mini-Balance */}
            <div className="lg:col-span-6 flex items-stretch">
              <div className="relative w-full min-h-[290px] sm:min-h-[340px] lg:h-full rounded-2xl overflow-hidden border border-[#E6DFD0] dark:border-[#242D3F] bg-gradient-to-br from-[#23302A] via-[#3A4A3E] to-[#1A2420] shadow-sm">
                {!heroImgFailed && (
                  <img
                    src={permaWarmPrismHeroImg}
                    alt="Pessoas sorrindo em conversa acolhedora e registro de bem-estar ao redor de uma mesa de madeira sob luz natural da manhã"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                )}

                {/* Measured Bottom Contrast Scrim (Preserves Full Sunlit Top & Faces) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1622]/90 via-[#0D1622]/25 to-transparent"
                />

                {/* Sleek Live PERMA+V Pulse Readout Docked at Bottom */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <div className="rounded-xl bg-[#0D1622]/70 backdrop-blur-md border border-white/15 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-medium text-white/75">
                        Índice Geral PERMA+V
                      </p>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-editorial text-2xl sm:text-[26px] font-semibold text-white tabular-nums leading-none">
                          {liveOverall.toFixed(1)}
                          <span className="text-sm font-normal text-white/70">/10</span>
                        </span>
                        <span className="text-[11px] font-mono tabular-nums text-[#5EEAD4]">
                          {state.completedPermaToolIds.length}/18 práticas ·{" "}
                          {state.completedTedTalkIds.length}/{TED_PERMA_CATALOG.length} TEDs
                        </span>
                      </div>
                    </div>

                    {/* 6 Live Dimension Micro-Bars */}
                    <div
                      className="grid grid-cols-6 gap-2 min-w-[180px]"
                      aria-label="Equilíbrio atual das seis dimensões PERMA+V"
                    >
                      {PERMA_PILLAR_KEYS.map((pillar) => {
                        const score = liveScores[pillar] ?? 6;
                        const pct = Math.round((score / 10) * 100);
                        const vis = PERMA_PILLAR_VISUALS[pillar];
                        return (
                          <button
                            key={pillar}
                            type="button"
                            onClick={() => {
                              setFocusedPillar(pillar);
                              setControlledView("studio");
                              scrollToStudio();
                            }}
                            title={`${vis.shortName}: ${score.toFixed(1)}/10`}
                            className="group flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
                          >
                            <div className="w-full h-9 rounded-md bg-white/15 flex items-end p-0.5 overflow-hidden">
                              <div
                                className={`w-full rounded-sm transition-all duration-300 ${vis.accentBarClass}`}
                                style={{ height: `${Math.max(16, pct)}%` }}
                              />
                            </div>
                            <span className="font-mono text-[10px] font-semibold text-white/85 group-hover:text-white">
                              {pillar}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: Focused Warm Prism PERMA+V Studio Workspace */}
      <main
        id="estudio-perma-principal"
        ref={studioRef}
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 space-y-10"
      >
        <PermaInteractiveStudio
          initialPillar={focusedPillar}
          initialView={controlledView}
          initialTalkId={initialTalkId}
          externalView={controlledView}
          onViewChange={setControlledView}
          externalPulseSignal={pulseModalSignal}
          onActivePillarChange={setFocusedPillar}
          completedToolIds={state.completedPermaToolIds}
          completedTedTalkIds={state.completedTedTalkIds}
          snapshots={state.permaSnapshots}
          onCompleteTool={completePermaTool}
          onCompleteTedTalk={completeTedTalk}
          onSavePulse={recordPermaSnapshot}
        />

        {/* BAND 3: Compact Continuity & Progress Band */}
        <section
          aria-label="Sua jornada e conquistas na Academia"
          className="pt-4 border-t border-[#E8E2D5] dark:border-[#242D3F]"
        >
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
        </section>
      </main>

      <Footer />
    </div>
  );
}
