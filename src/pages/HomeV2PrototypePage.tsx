import { useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Globe2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import Footer from "@/components/Footer";
import HeroAmbientPrismBackdrop from "@/components/warm-prism-home/HeroAmbientPrismBackdrop";
import { MultisectorCrisisFlipGrid } from "@/components/home-v2/MultisectorCrisisFlipGrid";
import { AccordionPhoneCarouselShowcase } from "@/components/home-v2/AccordionPhoneCarouselShowcase";
import {
  ECOSYSTEM_NETWORKS_V2,
  IMPACT_PROFILES_V2,
  STRATEGIC_FAQ_V2,
} from "@/lib/home-v2/homeV2EcosystemData";

export default function HomeV2PrototypePage() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    STRATEGIC_FAQ_V2[0]?.id ?? null,
  );

  useLayoutEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("mf_theme_v2", "light");
    window.dispatchEvent(new CustomEvent("mf-theme-change", { detail: { dark: false } }));
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] dark:bg-[#111622] text-[#162033] dark:text-[#F6F2EB] font-ui overflow-x-clip">
      <a
        href="#home-v2-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#162033] focus:text-white text-sm font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      {/* Prototype Comparison Bar — Keeps original `/` untouched for side-by-side validation */}
      <div className="bg-[#162033] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="inline-flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full bg-[#00C2CB] shrink-0"
              aria-hidden="true"
            />
            <span className="font-semibold">Protótipo Home 2.0</span>
            <span className="text-slate-300 hidden sm:inline">
              — Página principal atual preservada intacta para comparação.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-teal-300 hover:text-white font-semibold underline-offset-4 hover:underline"
            >
              Ver página atual (/)
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link
              to="/estudio-educador-ia"
              className="text-amber-300 hover:text-white font-semibold underline-offset-4 hover:underline"
            >
              Testar Estúdio IA 6.0
            </Link>
          </div>
        </div>
      </div>

      {/* Official Institute Mega Navbar */}
      <EcosystemMegaNavbar />

      <main id="home-v2-main">
        {/* BAND 1: Compact Editorial Hero + 4 Multissetorial 3D Flip-Cards */}
        <section className="relative overflow-hidden pt-10 sm:pt-14 pb-14 sm:pb-20">
          <HeroAmbientPrismBackdrop variant="hero" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Compact Hero Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B6E75] dark:text-[#2DD4BF]">
                  Instituto Felicidade para Todos · Ecossistema Minha Felicidade
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#162033] dark:text-white leading-[1.08] tracking-tight [text-wrap:balance]">
                  A crise de bem-estar é real.{" "}
                  <span className="text-[#0B6E75] dark:text-[#2DD4BF]">
                    A solução científica já existe.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                  Democratizamos a Ciência da Felicidade e do Bem-Estar em formações, diagnósticos
                  e ferramentas práticas para escolas, empresas (NR-1), famílias e cidades — com
                  rigor científico de Harvard, Oxford e Yale.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <button
                  type="button"
                  onClick={() => scrollToSection("ecossistemas-3d")}
                  className="min-h-[48px] px-6 rounded-2xl bg-[#0B6E75] hover:bg-[#095A60] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Explorar os 3 Ecossistemas 3D</span>
                </button>
                <Link
                  to="/provinha-da-alegria"
                  className="min-h-[46px] px-5 rounded-2xl bg-white dark:bg-[#141C2F] border border-[#DFD7C8] dark:border-slate-700 hover:border-[#D71765] text-[#162033] dark:text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Testar Provinha & Roleta 3D</span>
                  <ArrowRight className="w-4 h-4 text-[#D71765]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* 4 Multissetorial 3D Flip-Cards */}
            <MultisectorCrisisFlipGrid />
          </div>
        </section>

        {/* BAND 2: 3 Ecosystems in Smart Accordion 3D Phone Carousel Mode */}
        <section
          id="ecossistemas-3d"
          className="py-14 sm:py-20 bg-[#F4EFE4]/70 dark:bg-[#0D1422] border-y border-[#E5DEC9] dark:border-slate-800"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AccordionPhoneCarouselShowcase />
          </div>
        </section>

        {/* BAND 3: Repositioned Impact Profiles (Clean Value Propositions) */}
        <section
          id="perfis-impacto"
          aria-labelledby="impact-profiles-heading"
          className="py-14 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D71765]">
                Para Quem Construímos · Formações Ancoradas em Ciência
              </p>
              <h2
                id="impact-profiles-heading"
                className="font-editorial text-3xl sm:text-4xl font-bold text-[#162033] dark:text-white tracking-tight"
              >
                Escolha a porta de entrada ideal para o seu contexto
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Cada perfil sintetiza diagnósticos validados, trilhas formativas e ferramentas
                práticas desenhadas para gerar impacto humano mensurável.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {IMPACT_PROFILES_V2.map((profile) => (
                <article
                  key={profile.id}
                  className="rounded-3xl bg-white dark:bg-[#141C2F] border border-[#E5DEC9] dark:border-slate-800 p-6 flex flex-col justify-between gap-5 shadow-[0_12px_30px_-18px_rgba(22,32,51,0.14)]"
                >
                  <div className="space-y-3">
                    <p
                      className="text-[11px] font-bold uppercase tracking-[0.14em]"
                      style={{ color: profile.accentHex }}
                    >
                      {profile.kicker}
                    </p>
                    <h3 className="font-editorial text-xl font-bold text-[#162033] dark:text-white">
                      {profile.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {profile.summary}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {profile.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-[#162033] dark:text-slate-200 leading-snug"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 shrink-0 mt-0.5"
                            style={{ color: profile.accentHex }}
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={profile.ctaRoute}
                    className="min-h-[42px] px-4 rounded-xl border text-xs font-bold inline-flex items-center justify-between transition-colors hover:text-white"
                    style={{
                      borderColor: profile.accentHex,
                      color: profile.accentHex,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = profile.accentHex;
                      e.currentTarget.style.color = "#FFFFFF";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = profile.accentHex;
                    }}
                  >
                    <span>{profile.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 4: Global Scientific Evidence & Ecosystem Networks */}
        <section className="py-14 sm:py-20 bg-white dark:bg-[#0D1422] border-y border-[#E5DEC9] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Scientific Rigor Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Protocolo Anti-Alucinação PAA v4.0</span>
                </p>
                <h2 className="font-editorial text-3xl font-bold text-[#162033] dark:text-white leading-tight">
                  Ciência de classe mundial traduzida para a realidade brasileira
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Combinamos os 4 diagnósticos internacionais de bem-estar (FIB-T, PERMA+V,
                  COPSOQ II e 24 Forças VIA) com governança ética LGPD Art. 14 e sigilo estatístico
                  k ≥ 5.
                </p>
                <Link
                  to="/proposito-metodologico"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline pt-1"
                >
                  <span>Ler Manifesto, Princípios e Metodologia</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {[
                  { value: "40", label: "Módulos formativos (35 + 5)" },
                  { value: "+3.000", label: "Estudos em drivers NR-1" },
                  { value: "85+ anos", label: "Evidência longitudinal Harvard" },
                  { value: "k ≥ 5", label: "Sigilo agregado & LGPD Art. 14" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-[#FAF8F3] dark:bg-[#141C2F] border border-[#E5DEC9] dark:border-slate-800 p-4 space-y-1"
                  >
                    <span className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B6E75] dark:text-[#2DD4BF] tabular-nums block">
                      {stat.value}
                    </span>
                    <span className="text-xs text-slate-600 dark:text-slate-300 leading-snug block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ecosystem & Networks */}
            <div className="space-y-5 pt-6 border-t border-[#EFE9DC] dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D97706] inline-flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ecossistema em Rede</span>
                  </p>
                  <h3 className="font-editorial text-2xl font-bold text-[#162033] dark:text-white">
                    Redes e alianças das quais o Instituto faz parte
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ECOSYSTEM_NETWORKS_V2.map((net) => (
                  <div
                    key={net.id}
                    className="rounded-2xl bg-[#FAF9F5] dark:bg-[#141C2F] border border-[#E5DEC9] dark:border-slate-800 p-5 space-y-2"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                      {net.role}
                    </p>
                    <h4 className="font-editorial text-base font-bold text-[#162033] dark:text-white">
                      {net.name}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {net.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BAND 5: Strategic Expandable FAQ + Warm Final Call to Action */}
        <section className="py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
                Dúvidas Frequentes
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#162033] dark:text-white">
                Perguntas estratégicas sobre o ecossistema
              </h2>
            </div>

            <div className="space-y-3">
              {STRATEGIC_FAQ_V2.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white dark:bg-[#141C2F] border border-[#E5DEC9] dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B6E75]"
                    >
                      <span className="font-semibold text-sm sm:text-base text-[#162033] dark:text-white">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0B6E75]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-[#F2ECE0] dark:border-slate-800">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Warm Final Conversion Banner */}
            <div className="rounded-3xl bg-gradient-to-br from-[#0B6E75] via-[#0F766E] to-[#162033] text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFBD0C] inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Comece Hoje · Acesso Imediato</span>
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
                  Pronto para levar Ciência da Felicidade para sua escola, empresa ou família?
                </h3>
                <p className="text-sm text-teal-50/90 leading-relaxed">
                  Experimente a Provinha da Alegria com Roleta 3D ou explore a proposta completa das
                  5 Escolas Piloto e do Playbook NR-1.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                <Link
                  to="/escolas"
                  className="min-h-[46px] px-5 rounded-xl bg-[#FFBD0C] hover:bg-[#F5AE00] text-[#162033] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Ver 5 Escolas Piloto</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/playbook-nr1"
                  className="min-h-[44px] px-5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Explorar Playbook NR-1</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
