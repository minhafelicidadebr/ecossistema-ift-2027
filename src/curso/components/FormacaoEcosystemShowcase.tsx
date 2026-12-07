import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Film,
  FlaskConical,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { INTERACTIVE_ARTICLES } from "@/lib/youth-academy/interactiveArticlesData";
import { PERMA_HUBS } from "@/lib/youth-academy/permaHubsData";
import { TED_PERMA_CATALOG } from "@/data/tedPermaCatalog";
import TedCoverImage from "@/components/youth-academy/TedCoverImage";
import { getArticleCardTheme } from "@/components/youth-academy/ScientificArticleCardVisuals";

type ShowcaseTab = "artigos" | "teds" | "perma";

const FEATURED_ARTICLE_IDS = [
  "somatic-emotion-map",
  "cognitive-illusions-miswanting",
  "harvard-85-years-life-sim",
  "christakis-social-contagion",
] as const;

const FEATURED_TED_CODES = ["TED-001", "TED-002", "TED-003", "TED-030"] as const;

export default function FormacaoEcosystemShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("artigos");

  const featuredArticles = FEATURED_ARTICLE_IDS.map((id) =>
    INTERACTIVE_ARTICLES.find((a) => a.id === id),
  ).filter((a): a is NonNullable<typeof a> => Boolean(a));

  const featuredTeds = FEATURED_TED_CODES.map((code) =>
    TED_PERMA_CATALOG.find((t) => t.code === code),
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <section
      aria-labelledby="formacao-ecosystem-showcase-title"
      className="py-20 bg-[#F4EFE6] dark:bg-[#141925] border-y border-[#E4DDD0] dark:border-[#273043]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Ecossistema Interativo Integrado aos 35 Módulos
            </p>
            <h2
              id="formacao-ecosystem-showcase-title"
              className="font-editorial text-3xl sm:text-4xl font-semibold text-[#162033] dark:text-white leading-[1.12] [text-wrap:balance]"
            >
              Simulações científicas vivas, 45 palestras TED e Arena PERMA+V — dentro da sua Formação
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Acesse direto por aqui ou pratique dentro de cada módulo dos 7 Eixos com a mesma
              experiência ativa de quiz, flashcards, simulações em tempo real e rigor científico
              PAA v3.0.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#4A5568] dark:text-slate-300 bg-white dark:bg-[#1B2233] border border-[#E4DDD0] dark:border-[#273043] rounded-xl px-3.5 py-2.5 shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>8 Simulações · 45 TEDs · 6 Pilares PERMA+V</span>
          </div>
        </div>

        {/* Clean 3-Tab Segmented Switcher */}
        <div
          role="tablist"
          aria-label="Recursos interativos da Formação em Ciência da Felicidade"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#1B2233] border border-[#E4DDD0] dark:border-[#273043]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "artigos"}
            onClick={() => setActiveTab("artigos")}
            className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === "artigos"
                ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            8 Artigos Científicos Interativos
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "teds"}
            onClick={() => setActiveTab("teds")}
            className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === "teds"
                ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            <Film className="w-4 h-4" aria-hidden="true" />
            45 Palestras TED (Padrão Yale)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "perma"}
            onClick={() => setActiveTab("perma")}
            className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === "perma"
                ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            Arena PERMA+V (6 Pilares)
          </button>
        </div>

        {/* TAB 1: 8 ARTIGOS CIENTÍFICOS INTERATIVOS */}
        {activeTab === "artigos" && (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredArticles.map((art, idx) => {
                const theme = getArticleCardTheme(art);
                const ArtIcon = theme.icon;
                const isLead = idx === 0;

                const cardInner = (
                  <div
                    className={`group relative overflow-hidden h-full bg-white dark:bg-[#1B2233] p-5 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5 ${
                      isLead
                        ? "rounded-[14.5px]"
                        : "rounded-2xl border border-[#E4DDD0] dark:border-[#273043] hover:border-[#0F766E]/45 dark:hover:border-[#2DD4BF]/45"
                    }`}
                  >
                    {/* Selective top-edge Institute brand trace (only top hairline) */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[3px]"
                      style={{ background: theme.brandGradientCss }}
                    />
                    {/* Soft localized top-right corner glow behind icon only */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-[0.14] group-hover:opacity-[0.26] transition-opacity duration-200 blur-2xl"
                      style={{ backgroundColor: theme.accentHex }}
                    />

                    <div className="relative z-10 space-y-3 pt-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <p
                            className="font-mono text-[10px] font-bold truncate"
                            style={{ color: theme.accentHex }}
                          >
                            {theme.shortLabTag}
                          </p>
                          <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                            {isLead ? "Destaque · Pilar " : "Pilar "}
                            {art.permaPillar}
                          </p>
                        </div>

                        <span
                          className="h-9 w-9 rounded-xl border border-[#E4DDD0] dark:border-white/10 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                          style={{
                            backgroundColor: theme.iconBgTint,
                            color: theme.accentHex,
                          }}
                          aria-hidden="true"
                        >
                          <ArtIcon className="w-4 h-4" />
                        </span>
                      </div>

                      <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                        {art.title}
                      </h3>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed line-clamp-3">
                        {art.narrativeIntro}
                      </p>
                    </div>

                    <div className="relative z-10 pt-3 border-t border-[#E4DDD0] dark:border-[#273043] flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tabular-nums text-[#64748B] dark:text-slate-400">
                        {art.readingMinutes} min · +{art.xpReward} IFT
                      </span>
                      <Link
                        to={`/ciencia-da-felicidade/artigos/${art.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                        style={{ color: theme.accentHex }}
                      >
                        Experimentar
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );

                return isLead ? (
                  <article
                    key={art.id}
                    className="rounded-2xl p-[1.5px] shadow-xs"
                    style={{ background: theme.brandGradientCss }}
                  >
                    {cardInner}
                  </article>
                ) : (
                  <article key={art.id}>{cardInner}</article>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300">
                Inclui <strong>A Ciência das Emoções no Corpo (Atlas Somático)</strong>, Museu de
                Ilusões, Estudo de Harvard (85 Anos), Contágio Social 3D, Fórmula da Felicidade,
                Esteira Hedônica, Mente Errante e WOOP.
              </p>
              <Link
                to="/ciencia-da-felicidade/artigos"
                className="min-h-[44px] px-5 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity shrink-0"
              >
                Abrir todos os 8 Artigos Interativos
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 2: 45 PALESTRAS TED/TEDx COM ESTÚDIO DE APRENDIZAGEM */}
        {activeTab === "teds" && (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredTeds.map((talk) => (
                <article
                  key={talk.id}
                  className="rounded-2xl border border-[#E4DDD0] dark:border-[#273043] bg-white dark:bg-[#1B2233] overflow-hidden flex flex-col justify-between hover:border-[#0F766E]/45 dark:hover:border-[#2DD4BF]/45 transition-colors"
                >
                  <div>
                    <Link
                      to={`/ciencia-da-felicidade/ted?talk=${talk.id}`}
                      aria-label={`Assistir ${talk.titlePt} com ${talk.speaker}`}
                      className="block"
                    >
                      <TedCoverImage talk={talk} accentHex="#0F766E" size="card" />
                    </Link>
                    <div className="p-4 space-y-1.5">
                      <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                        <span className="font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                          {talk.code}
                        </span>{" "}
                        · {talk.year} · PERMA {talk.permaPillars.join("/")}
                      </p>
                      <h3 className="font-editorial text-base font-semibold text-[#162033] dark:text-white leading-snug line-clamp-2">
                        {talk.titlePt}
                      </h3>
                      <p className="text-xs font-medium text-[#4A5568] dark:text-slate-300">
                        {talk.speaker}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-2.5 border-t border-[#E4DDD0] dark:border-[#273043] flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                      PT-BR · Quiz · Cards
                    </span>
                    <Link
                      to={`/ciencia-da-felicidade/ted?talk=${talk.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                    >
                      <Play className="w-3 h-3" aria-hidden="true" />
                      Assistir
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300">
                Todas as <strong>45 palestras TED e TEDx</strong> em 9 lotes temáticos com player
                PT-BR, mini-quiz, flashcards ativos, rewirement prático e debate guiado com a
                AlegrIA.
              </p>
              <Link
                to="/ciencia-da-felicidade/ted"
                className="min-h-[44px] px-5 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity shrink-0"
              >
                Abrir Cinema TED Completo (45 Palestras)
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 3: ARENA PERMA+V INTERATIVA */}
        {activeTab === "perma" && (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PERMA_HUBS.map((hub) => (
                <article
                  key={hub.pillar}
                  className="rounded-2xl border border-[#E4DDD0] dark:border-[#273043] bg-white dark:bg-[#1B2233] p-5 flex flex-col justify-between gap-4 hover:border-[#0F766E]/45 dark:hover:border-[#2DD4BF]/45 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center font-editorial font-bold text-sm text-white shrink-0"
                        style={{ backgroundColor: hub.accentHex }}
                      >
                        {hub.letter}
                      </span>
                      <div>
                        <h3 className="font-editorial text-base font-semibold text-[#162033] dark:text-white leading-tight">
                          {hub.title}
                        </h3>
                        <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                          {hub.tools.length} protocolos práticos
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {hub.narrativeHook}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#273043] flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-[#64748B] dark:text-slate-400 truncate">
                      {hub.tools[0]?.title}
                    </span>
                    <Link
                      to={`/ciencia-da-felicidade/lab?aba=perma&pillar=${hub.pillar}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline shrink-0"
                    >
                      Praticar
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300">
                Arena PERMA+V com simulador de cascata de hábitos, desafios interativos, radar sob
                demanda e 18 micro-protocolos integrados ao Laboratório da Formação.
              </p>
              <Link
                to="/ciencia-da-felicidade/lab?aba=perma"
                className="min-h-[44px] px-5 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity shrink-0"
              >
                Abrir Arena PERMA+V no Laboratório
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
