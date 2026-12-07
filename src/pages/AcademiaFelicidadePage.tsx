import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  CheckCircle2,
  Compass,
  FlaskConical,
  Heart,
  Network,
  Sparkles,
  Thermometer,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AcademyPracticalToolsGrid from "@/components/youth-academy/AcademyPracticalToolsGrid";
import PermaInteractiveStudio from "@/components/youth-academy/PermaInteractiveStudio";
import YouthGamificationSuite from "@/components/youth-academy/YouthGamificationSuite";
import { INTERACTIVE_ARTICLES } from "@/lib/youth-academy/interactiveArticlesData";
import {
  ACADEMY_PRACTICAL_TOOLS,
  getAdaptiveEcosystemPath,
  getPracticalToolById,
} from "@/lib/youth-academy/academyEcosystemEngine";
import { STATE_META, type StateKey } from "@/lib/tools-lab";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import academyHeroImg from "@/assets/images/youth_academy_hub_hero_1795871011172.jpg";

type AcademyTab = "hoje" | "ferramentas" | "labs" | "perma" | "passaporte";

const VALID_TABS: readonly AcademyTab[] = ["hoje", "ferramentas", "labs", "perma", "passaporte"];

function parseTabParam(raw: string | null): AcademyTab {
  if (raw === "gamificacao") return "passaporte";
  if (raw && (VALID_TABS as readonly string[]).includes(raw)) {
    return raw as AcademyTab;
  }
  return "hoje";
}

const SIGNATURE_LABS = [
  {
    id: "somatic-emotion-map",
    code: "ATLAS SOMÁTICO · 14 EMOÇÕES",
    title: "Laboratório do Corpo (PNAS)",
    desc: "Explore 14 mapas térmicos corporais com Raio-X em português, mapa original Aalto e Desafio emBODY.",
    icon: Thermometer,
    accent: "#0F766E",
  },
  {
    id: "christakis-social-contagion",
    code: "REDE VIVA · 3 GRAUS",
    title: "Poder das Conexões na Escola",
    desc: "Dispare ondas de gentileza com personagens 3D da escola e família (Bia, Dona Cida, Seu João e Helena).",
    icon: Network,
    accent: "#6D28D9",
  },
  {
    id: "happiness-formula-nuance",
    code: "OBSERVATÓRIO HOLOGRÁFICO",
    title: "Fórmula 40% & Modelo HAP",
    desc: "Compare 3 eras científicas no radar holográfico e teste builds anti-adaptação hedônica.",
    icon: Brain,
    accent: "#D96B16",
  },
  {
    id: "harvard-85-years-life-sim",
    code: "SOCIAL LAB · HARVARD 85 ANOS",
    title: "O Segredo da Vida (Harvard)",
    desc: "Simule 85 anos de trajetória comparando vínculos reais, saúde e busca por status.",
    icon: Users,
    accent: "#BE123C",
  },
];

const QUICK_STATES = Object.keys(STATE_META) as StateKey[];

export default function AcademiaFelicidadePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabsSectionRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState<AcademyTab>(() =>
    parseTabParam(searchParams.get("tab")),
  );

  useEffect(() => {
    const parsed = parseTabParam(searchParams.get("tab"));
    setActiveTab(parsed);
  }, [searchParams]);

  const handleSelectTab = (tab: AcademyTab, scrollToTabs = false) => {
    setActiveTab(tab);
    const next = new URLSearchParams(searchParams);
    if (tab === "hoje") {
      next.delete("tab");
    } else {
      next.set("tab", tab);
    }
    setSearchParams(next, { replace: true });
    if (scrollToTabs) {
      window.setTimeout(() => {
        tabsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const {
    state,
    levelInfo,
    unlockedBadges,
    comboMultiplier,
    nextBestAction,
    analytics,
    recentLevelUp,
    dismissLevelUp,
    completePracticalTool,
    setEmotionalState,
    completePermaTool,
    completeTedTalk,
    recordPermaSnapshot,
    activateStreakShield,
    completeQuest,
  } = useYouthAcademy();

  const activeStateKey = state.lastEmotionalState;
  const activeAdaptivePath = activeStateKey ? getAdaptiveEcosystemPath(activeStateKey) : null;

  return (
    <div className="min-h-screen bg-background text-foreground font-ui flex flex-col">
      <Navbar />

      {/* Studio-Lit Editorial Hero */}
      <header className="relative isolate overflow-hidden bg-slate-950 border-b border-border/60 mt-16">
        <img
          src={academyHeroImg}
          alt="Jovens brasileiros colaborando em estúdio biofílico da Academia da Felicidade"
          className="absolute inset-0 h-full w-full object-cover object-[72%_32%] opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/96 via-slate-950/88 sm:via-slate-950/92 sm:via-[50%] to-slate-950/65 sm:to-slate-950/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-slate-950/55"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-10 lg:pb-14">
          <nav
            aria-label="Navegação da Academia"
            className="mb-7 flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <Link
              to="/ciencia-do-bem-estar"
              className="inline-flex items-center gap-2 font-medium text-slate-200 hover:text-white transition-colors min-h-[36px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Voltar à Ciência do Bem-Estar</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300 tabular-nums">
              Nível {levelInfo.current.level} · {state.xp} XP · {analytics.overallCoveragePercent}% do ecossistema
            </span>
          </nav>

          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#5EEAD4] font-semibold">
              Ecossistema Unificado · Academia da Felicidade
            </p>
            <h1 className="font-editorial text-[1.85rem] sm:text-5xl font-semibold text-white leading-[1.08] [text-wrap:balance]">
              Ferramentas práticas, GameLabs e{" "}
              <span className="text-[#FBBF24]">Ciência PERMA+V em um só lugar</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Pratique 13 ferramentas de 60 segundos, experimente 8 laboratórios científicos animados,
              explore os 6 pilares PERMA+V com 45 TEDs em português e acompanhe seu Passaporte Ético
              alinhado à BNCC e aos ODS.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleSelectTab("ferramentas", true)}
                className="min-h-[46px] px-5 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Wrench className="w-4 h-4" aria-hidden="true" />
                <span>Abrir 13 Ferramentas Práticas</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab("perma", true)}
                className="min-h-[46px] px-5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold inline-flex items-center gap-2 backdrop-blur-sm transition-colors whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#5EEAD4]" aria-hidden="true" />
                <span>Arena PERMA+V & 45 TEDs</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main
        ref={tabsSectionRef}
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 scroll-mt-20"
      >
        {/* Clean 5-Tab Segmented Switcher */}
        <div
          role="tablist"
          aria-label="Estações da Academia da Felicidade"
          className="flex items-center gap-1 p-1.5 rounded-2xl bg-muted/70 border border-border overflow-x-auto"
        >
          {(
            [
              { id: "hoje", label: "Para Você Agora", icon: Sparkles },
              {
                id: "ferramentas",
                label: `Ferramentas Práticas (${ACADEMY_PRACTICAL_TOOLS.length})`,
                icon: Wrench,
              },
              { id: "labs", label: `GameLabs (${INTERACTIVE_ARTICLES.length})`, icon: FlaskConical },
              { id: "perma", label: "Arena PERMA+V & TEDs", icon: Compass },
              { id: "passaporte", label: "Passaporte & BNCC", icon: Trophy },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const selected = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectTab(t.id)}
                className={`min-h-[42px] px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                  selected
                    ? "bg-card text-foreground shadow-xs border border-border"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PARA VOCÊ AGORA (ADAPTIVE HUB OVERVIEW) */}
        {activeTab === "hoje" && (
          <div className="space-y-8">
            {/* Next Best Action + Mastery Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 rounded-2xl bg-card border border-border overflow-hidden flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full"
                  style={{ background: "linear-gradient(90deg, #D96B16, #F59E0B, #0F766E)" }}
                />
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24]">
                      Próximo Passo Inteligente · Motor Adaptativo
                    </p>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      Combo {comboMultiplier.toFixed(1)}x · {state.streakDays}d sequência
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground leading-tight">
                      {nextBestAction.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {nextBestAction.reason}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      to={nextBestAction.route}
                      className="min-h-[44px] px-5 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <span>{nextBestAction.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleSelectTab("ferramentas")}
                      className="min-h-[44px] px-4 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Wrench className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                      <span>Prática de 60s agora</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 4-Station Coverage Card */}
              <div className="lg:col-span-5 rounded-2xl bg-card border border-border p-6 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                      Cobertura do Ecossistema
                    </p>
                    <h3 className="font-editorial text-xl font-semibold text-foreground mt-0.5">
                      4 Estações Integradas
                    </h3>
                  </div>
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                    {analytics.overallCoveragePercent}%
                  </span>
                </div>

                <div className="space-y-3">
                  {(
                    [
                      { id: "tools", label: "Ferramentas Práticas", targetTab: "ferramentas" as AcademyTab, stat: analytics.stations.tools },
                      { id: "labs", label: "GameLabs Científicos", targetTab: "labs" as AcademyTab, stat: analytics.stations.labs },
                      { id: "perma", label: "Arena PERMA+V", targetTab: "perma" as AcademyTab, stat: analytics.stations.perma },
                      { id: "ted", label: "Cinema TED (45 PT-BR)", targetTab: "perma" as AcademyTab, stat: analytics.stations.ted },
                    ]
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleSelectTab(st.targetTab)}
                      className="w-full text-left group space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-foreground group-hover:text-[#0F766E] dark:group-hover:text-[#5EEAD4] transition-colors">
                          {st.label}
                        </span>
                        <span className="font-mono tabular-nums text-muted-foreground">
                          {st.stat.completed}/{st.stat.total} ({st.stat.percent}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#D96B16] to-[#0F766E] transition-all duration-500"
                          style={{ width: st.stat.completed > 0 ? `${Math.max(st.stat.percent, 6)}%` : "0%" }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Emotional Compass Launcher */}
            <section className="rounded-2xl bg-card border border-border p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold inline-flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
                    <span>Bússola Emocional Adaptativa</span>
                  </p>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-foreground mt-1">
                    Como você está chegando hoje?
                  </h2>
                </div>
                <span className="text-xs text-muted-foreground">
                  Toque em um estado para gerar sua Trilha Relâmpago (Ferramenta + GameLab + TED)
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {QUICK_STATES.map((key) => {
                  const meta = STATE_META[key];
                  const selected = activeStateKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setEmotionalState(selected ? null : key)}
                      className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                        selected
                          ? "bg-[#0F766E] border-[#0F766E] text-white"
                          : "bg-muted/40 border-border text-foreground hover:border-[#0F766E]/60"
                      }`}
                    >
                      {meta.label}
                    </button>
                  );
                })}
              </div>

              {activeAdaptivePath && (
                <div className="pt-3 border-t border-border/70 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {activeAdaptivePath.headline}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectTab("ferramentas")}
                      className="text-xs font-semibold text-[#D96B16] dark:text-[#FBBF24] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Abrir práticas filtradas</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {(() => {
                      const step1Tool = getPracticalToolById(activeAdaptivePath.step1ToolId);
                      const steps = [
                        {
                          id: "step1",
                          duration: step1Tool?.durationLabel ?? "60s",
                          title: step1Tool?.name ?? "Prática Rápida",
                          subtitle: step1Tool?.desc ?? "Regulação prática imediata",
                          route: step1Tool?.route ?? "/breathing",
                        },
                        {
                          id: "step2",
                          duration: "4 min",
                          title: activeAdaptivePath.step2LabTitle,
                          subtitle: "Experimento interativo de neurociência aplicada",
                          route: `/artigos-interativos/${activeAdaptivePath.step2LabId}`,
                        },
                        {
                          id: "step3",
                          duration: `Pilar ${activeAdaptivePath.step3Pillar}`,
                          title: activeAdaptivePath.step3TedLabel,
                          subtitle: "Palestra TED em PT-BR + prática PERMA+V",
                          route: `/perma?view=ted&talk=${activeAdaptivePath.step3TedId}`,
                        },
                      ];
                      return steps.map((step, index) => (
                        <Link
                          key={step.id}
                          to={step.route}
                          className="group rounded-xl bg-muted/40 border border-border hover:border-[#0F766E] p-4 flex flex-col justify-between gap-2 transition-colors"
                        >
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4]">
                              Passo 0{index + 1} · {step.duration}
                            </span>
                            <p className="text-sm font-semibold text-foreground">{step.title}</p>
                            <p className="text-xs text-muted-foreground line-clamp-2">{step.subtitle}</p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D96B16] dark:text-[#FBBF24] group-hover:underline">
                            <span>Iniciar</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </Link>
                      ));
                    })()}
                  </div>
                </div>
              )}
            </section>

            {/* Quick Station Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(
                [
                  {
                    tab: "ferramentas" as AcademyTab,
                    kicker: "Estação 01",
                    title: "13 Ferramentas Práticas",
                    desc: "Respiração, Gratidão, Roda da Vida, Forças VIA e mais — com prática de 60s.",
                    accent: "#D96B16",
                    icon: Wrench,
                  },
                  {
                    tab: "labs" as AcademyTab,
                    kicker: "Estação 02",
                    title: "8 GameLabs Científicos",
                    desc: "Atlas Somático, Rede Viva 3D, Fórmula 40% e Estudo de Harvard 85 Anos.",
                    accent: "#0F766E",
                    icon: FlaskConical,
                  },
                  {
                    tab: "perma" as AcademyTab,
                    kicker: "Estação 03",
                    title: "Arena PERMA+V & 45 TEDs",
                    desc: "6 pilares jogáveis, Bosses Cotidianos e curadoria de 45 TEDs em PT-BR.",
                    accent: "#6D28D9",
                    icon: Compass,
                  },
                  {
                    tab: "passaporte" as AcademyTab,
                    kicker: "Estação 04",
                    title: "Passaporte Ético & BNCC",
                    desc: `${unlockedBadges.length} insígnias, Escudo de Constância e mapa BNCC/ODS.`,
                    accent: "#B45309",
                    icon: Award,
                  },
                ]
              ).map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.tab}
                    type="button"
                    onClick={() => handleSelectTab(card.tab)}
                    className="group text-left rounded-2xl bg-card border border-border hover:border-foreground/40 p-5 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0"
                          style={{ backgroundColor: card.accent }}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                          {card.kicker}
                        </span>
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-foreground leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{card.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground group-hover:underline">
                      <span>Acessar estação</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </section>
          </div>
        )}

        {/* TAB 2: 13 PRACTICAL TOOLS + ADAPTIVE COMPASS + 7-DAY RITUAL */}
        {activeTab === "ferramentas" && (
          <AcademyPracticalToolsGrid
            completedToolIds={state.completedPracticalToolIds}
            activeEmotionalState={state.lastEmotionalState}
            onSelectEmotionalState={setEmotionalState}
            onCompleteTool={completePracticalTool}
          />
        )}

        {/* TAB 3: 4 SIGNATURE LABS + ALL 8 ANIMATED SCIENTIFIC ARTICLES */}
        {activeTab === "labs" && (
          <div className="space-y-10">
            <section className="space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                  4 Laboratórios Interativos da Academia
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground mt-1">
                  Experimentos de Neurociência, Corpo e Conexões
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SIGNATURE_LABS.map((lab) => {
                  const Icon = lab.icon;
                  const done = state.completedArticleIds.includes(lab.id);
                  return (
                    <Link
                      key={lab.id}
                      to={`/artigos-interativos/${lab.id}`}
                      className="group rounded-2xl bg-card border border-border hover:border-foreground/40 p-6 flex flex-col justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
                            style={{ backgroundColor: lab.accent }}
                          >
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                            {done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Concluído
                              </span>
                            ) : (
                              lab.code
                            )}
                          </span>
                        </div>
                        <h3 className="font-editorial text-xl font-semibold text-foreground">
                          {lab.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{lab.desc}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground group-hover:underline pt-2 border-t border-border/60">
                        <span>Entrar no laboratório animado</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Full Catalog of 8 Animated Scientific Articles */}
            <section className="space-y-5 pt-4 border-t border-border">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
                    Biblioteca Animada · {INTERACTIVE_ARTICLES.length} Artigos Interativos
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground mt-1">
                    Artigos Científicos com Simulação e Nuance PAA v2.0
                  </h2>
                </div>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {state.completedArticleIds.length}/{INTERACTIVE_ARTICLES.length} concluídos
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {INTERACTIVE_ARTICLES.map((art) => {
                  const done = state.completedArticleIds.includes(art.id);
                  return (
                    <Link
                      key={art.id}
                      to={`/artigos-interativos/${art.id}`}
                      className="group rounded-2xl bg-card border border-border hover:border-foreground/40 p-5 flex flex-col justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                          <span className="text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                            Pilar {art.permaPillar}
                          </span>
                          <span>{done ? "Concluído" : `+${art.xpReward} XP`}</span>
                        </div>
                        <h3 className="font-editorial text-base font-semibold text-foreground leading-snug">
                          {art.academyLabBadge}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                          {art.title}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground group-hover:underline">
                        <Sparkles className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
                        <span>Explorar</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: PERMA+V INTERACTIVE STUDIO & 45 TEDs */}
        {activeTab === "perma" && (
          <PermaInteractiveStudio
            completedToolIds={state.completedPermaToolIds}
            completedTedTalkIds={state.completedTedTalkIds}
            snapshots={state.permaSnapshots}
            onCompleteTool={completePermaTool}
            onCompleteTedTalk={completeTedTalk}
            onSavePulse={recordPermaSnapshot}
          />
        )}

        {/* TAB 5: ETHICAL PASSPORT, BNCC & ODS ANALYTICS */}
        {activeTab === "passaporte" && (
          <div className="space-y-8">
            {/* Unified BNCC & ODS Evidence Coverage */}
            <section className="rounded-2xl bg-card border border-border p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                    Estatísticas Formativas · BNCC & ODS da ONU
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-foreground mt-0.5">
                    Cobertura Real das suas Práticas no Ecossistema
                  </h2>
                </div>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {analytics.stations.tools.completed}/{ACADEMY_PRACTICAL_TOOLS.length} ferramentas ·{" "}
                  {analytics.totalActionsCompleted} práticas concluídas no ecossistema
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {analytics.bnccCoverage.map((item) => (
                  <div
                    key={item.code}
                    className="rounded-xl bg-muted/40 border border-border p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                        {item.code}
                      </span>
                      <span className="font-mono text-xs font-bold tabular-nums text-foreground">
                        {item.percent}%
                      </span>
                    </div>
                    <p className="text-xs font-medium text-foreground leading-snug">{item.label}</p>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0F766E] dark:bg-[#5EEAD4]"
                        style={{ width: `${Math.max(item.percent, item.evidenceCount > 0 ? 10 : 0)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <YouthGamificationSuite
              variant="full"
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
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
