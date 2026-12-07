import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  Film,
  FlaskConical,
  Sparkles,
  Trophy,
  Wrench,
} from "lucide-react";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import AcademyPracticalToolsGrid from "@/components/youth-academy/AcademyPracticalToolsGrid";
import permaHeroImg from "@/assets/images/youth_perma_studio_hero_1795871009770.jpg";
import scienceLabImg from "@/assets/images/youth_science_lab_articles_1795871011653.jpg";
import academyHubImg from "@/assets/images/youth_academy_hub_hero_1795871011172.jpg";
import constellationImg from "@/assets/images/youth_gamification_constellation_1795871013630.jpg";

type ShowcaseStation = "praticas" | "labs" | "perma-ted" | "passaporte";

const SIGNATURE_LABS_PREVIEW = [
  {
    id: "somatic-emotion-map",
    kicker: "Atlas Somático · 14 Emoções (PNAS)",
    title: "Laboratório do Corpo",
    desc: "Compare mapas térmicos corporais (Nummenmaa et al., 2014) e pratique regulação de 30s.",
    image: scienceLabImg,
  },
  {
    id: "harvard-85-years-life-sim",
    kicker: "Estudo de Harvard · 85 Anos",
    title: "O Segredo da Vida",
    desc: "Decisões dos 18 aos 85 anos, Protocolo WISER e impacto real dos vínculos na longevidade.",
    image: academyHubImg,
  },
  {
    id: "hedonic-treadmill-savoring",
    kicker: "Simulador Hedônico · Pilar P",
    title: "Vencendo a Esteira Hedônica",
    desc: "4 duelos interativos, Reset de Contraste de 48h e Savoring em 3 tempos.",
    image: permaHeroImg,
  },
  {
    id: "woop-if-then-architecture",
    kicker: "Arquiteto WOOP · Pilar A",
    title: "Hábitos & Planos SE-ENTÃO",
    desc: "Simulador de 21 dias e construtor guiado de cartão WOOP baseado em Oettingen e Lally.",
    image: constellationImg,
  },
];

export default function UnifiedAcademyShowcase() {
  const [station, setStation] = useState<ShowcaseStation>("praticas");
  const {
    state,
    levelInfo,
    unlockedBadges,
    analytics,
    nextBestAction,
    completePracticalTool,
    setEmotionalState,
  } = useYouthAcademy();

  return (
    <section
      id="academia-felicidade"
      aria-labelledby="unified-academy-heading"
      className="py-16 sm:py-24 bg-[#FAF6EE] dark:bg-[#0D121D] border-y border-slate-200/80 dark:border-[#222B3D] relative"
    >
      {/* Backwards-compatible anchor alias so legacy links to #ferramentas scroll smoothly here */}
      <span id="ferramentas" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Editorial Header + Live Mastery Status Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
              <span>Academia da Felicidade · Ecossistema Unificado</span>
            </p>
            <h2
              id="unified-academy-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#0F172A] dark:text-white leading-[1.1] [text-wrap:balance]"
            >
              Ferramentas práticas, GameLabs, Arena PERMA+V e 45 TEDs em um só lugar
            </h2>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
              Tudo o que você pratica — de uma respiração de 60 segundos a um laboratório de Harvard
              ou uma palestra TED legendada — soma no mesmo Passaporte Ético e alimenta sua evolução.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
            <div className="font-mono text-xs tabular-nums text-[#334155] dark:text-slate-300 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                Domínio {analytics.overallCoveragePercent}%
              </span>
              <span aria-hidden="true">·</span>
              <span>Nível {levelInfo.current.level}</span>
              <span aria-hidden="true">·</span>
              <span>{state.xp} XP</span>
              <span aria-hidden="true">·</span>
              <span>{unlockedBadges.length} conquistas</span>
            </div>
            <Link
              to="/academia-felicidade"
              className="min-h-[46px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shadow-xs"
            >
              <span>Entrar na Academia Completa</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Unicorn-Style 4-Station Progressive Disclosure Switcher */}
        <div
          role="tablist"
          aria-label="Estações da Academia da Felicidade"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-white dark:bg-[#151C2B] border border-slate-200 dark:border-[#273043]"
        >
          {(
            [
              {
                id: "praticas",
                label: "Ferramentas Práticas (13)",
                meta: `${analytics.stations.tools.completed}/13 · 60s inline`,
                icon: Wrench,
              },
              {
                id: "labs",
                label: "8 GameLabs Científicos",
                meta: `${analytics.stations.labs.completed}/8 · PNAS & Harvard`,
                icon: FlaskConical,
              },
              {
                id: "perma-ted",
                label: "Arena PERMA+V & 45 TEDs",
                meta: `${analytics.stations.perma.completed}/18 · ${analytics.stations.ted.completed}/45 TED`,
                icon: Compass,
              },
              {
                id: "passaporte",
                label: "Passaporte Ético & BNCC",
                meta: `Nível ${levelInfo.current.level} · ${unlockedBadges.length} insígnias`,
                icon: Trophy,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = station === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStation(tab.id)}
                className={`min-h-[56px] px-3.5 py-2.5 rounded-xl text-left transition-all flex items-center gap-3 ${
                  active
                    ? "bg-[#0F172A] dark:bg-[#D96B16] text-white shadow-xs"
                    : "text-[#334155] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    active
                      ? "bg-white/15 text-[#FBBF24] dark:text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-[#0F766E] dark:text-[#5EEAD4]"
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold leading-tight truncate">{tab.label}</span>
                  <span
                    className={`block font-mono text-[10px] tabular-nums mt-0.5 truncate ${
                      active ? "text-slate-300 dark:text-amber-100" : "text-muted-foreground"
                    }`}
                  >
                    {tab.meta}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* STATION 1: ADAPTIVE COMPASS + 13 PRACTICAL TOOLS (INLINE 60s) */}
        {station === "praticas" && (
          <AcademyPracticalToolsGrid
            completedToolIds={state.completedPracticalToolIds}
            activeEmotionalState={state.lastEmotionalState}
            onSelectEmotionalState={setEmotionalState}
            onCompleteTool={completePracticalTool}
            compact
          />
        )}

        {/* STATION 2: 8 INTERACTIVE SCIENTIFIC GAMELABS */}
        {station === "labs" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SIGNATURE_LABS_PREVIEW.map((lab) => {
                const done = state.completedArticleIds.includes(lab.id);
                return (
                  <Link
                    key={lab.id}
                    to={`/artigos-interativos/${lab.id}`}
                    className="group rounded-2xl bg-white dark:bg-[#151C2B] border border-slate-200 dark:border-[#273043] hover:border-[#D96B16] overflow-hidden flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="aspect-[16/10] relative overflow-hidden bg-slate-950">
                        <img
                          src={lab.image}
                          alt={lab.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                          {done ? "Concluído · " : ""}
                          {lab.kicker}
                        </p>
                        <h3 className="font-editorial text-lg font-semibold text-[#0F172A] dark:text-white leading-snug">
                          {lab.title}
                        </h3>
                        <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                          {lab.desc}
                        </p>
                      </div>
                    </div>
                    <div className="px-4 pb-4 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D96B16] dark:text-[#FBBF24] group-hover:underline">
                        <span>Jogar laboratório</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#151C2B] border border-slate-200 dark:border-[#273043] p-5">
              <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                Todos os <strong className="text-[#0F172A] dark:text-white">8 Artigos Científicos Animados</strong> incluem
                Estação de Neuroaprendizagem (6 técnicas) e Quiz com Calibração Metacognitiva.
              </p>
              <Link
                to="/artigos-interativos"
                className="min-h-[42px] px-5 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Ver todos os 8 GameLabs</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* STATION 3: ARENA PERMA+V + CINEMA TED (45 PALESTRAS PT-BR) */}
        {station === "perma-ted" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div
              className="rounded-2xl p-[1.5px]"
              style={{ background: "linear-gradient(125deg, #D96B16, #F59E0B, #0F766E)" }}
            >
              <div className="h-full rounded-[14.5px] bg-white dark:bg-[#151C2B] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Arena PERMA+V · 6 Pilares Cinematográficos</span>
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] dark:text-white leading-tight">
                    Enfrente Bosses Cotidianos, simule cascatas e acompanhe seu Radar sob demanda
                  </h3>
                  <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    18 micro-práticas científicas distribuídas entre Emoções Positivas, Flow,
                    Relacionamentos, Propósito, Realizações e Vitalidade, com barra de energia HP,
                    deck de Neuro-Fixação e Pulso Longitudinal de 60s.
                  </p>
                </div>
                <Link
                  to="/perma"
                  className="self-start min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Entrar na Arena PERMA+V</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950 text-white border border-[#D96B16]/45 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FBBF24] font-semibold inline-flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cinema TED PERMA+V · 45 Palestras PT-BR</span>
                </p>
                <h3 className="font-editorial text-2xl font-semibold text-white leading-tight">
                  Aprenda com 45 TED Talks no formato ativo da formação de Yale
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Legendas automáticas em português, transcrição oficial, 135 perguntas de quiz,
                  135 flashcards 3D, matriz PERMA+V · FIB · ODS e mentoria direta da AlegrIA.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/perma?view=ted"
                  className="min-h-[44px] px-5 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explorar 45 TEDs em PT-BR</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/perma?view=ted&talk=ted-003"
                  className="min-h-[44px] px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Começar por Harvard (TED-003)</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* STATION 4: ETHICAL PASSPORT & BNCC/FIB/ODS COVERAGE */}
        {station === "passaporte" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#151C2B] border border-slate-200 dark:border-[#273043] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.13em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                    Progresso Unificado por Competência BNCC
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#0F172A] dark:text-white mt-0.5">
                    Gamificação Ética sem Rankings Tóxicos
                  </h3>
                </div>
                <span className="font-mono text-sm font-bold text-[#D96B16] dark:text-[#FBBF24] tabular-nums">
                  {analytics.overallCoveragePercent}% domínio
                </span>
              </div>

              <div className="space-y-2.5">
                {analytics.bnccCoverage.map((item) => (
                  <div key={item.code} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0F172A] dark:text-white">
                        {item.code} · {item.label}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                        {item.evidenceCount} evidência(s)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#D96B16] to-[#0F766E] transition-all duration-300"
                        style={{ width: `${Math.max(6, item.percent)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5EEAD4] font-semibold">
                  Próximo Melhor Passo · {nextBestAction.xpHint}
                </p>
                <h3 className="font-editorial text-xl font-semibold leading-snug">
                  {nextBestAction.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {nextBestAction.reason}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to={nextBestAction.route}
                  className="min-h-[42px] px-4 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{nextBestAction.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/academia-felicidade?tab=passaporte"
                  className="min-h-[42px] px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Abrir Passaporte</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
