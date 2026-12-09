import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import sraAlegriaPortrait from "@/assets/images/sra_alegria_hollywood_cta_1796273626201.jpg";
import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import Footer from "@/components/Footer";
import HeroCinemaVideoBand from "@/components/warm-prism-home/HeroCinemaVideoBand";
import FrequencyShiftCarouselSection from "@/components/warm-prism-home/FrequencyShiftCarouselSection";
import FreeSolutionsVideoFrame from "@/components/warm-prism-home/FreeSolutionsVideoFrame";
import SraAlegriaStudioPanel from "@/components/warm-prism-home/SraAlegriaStudioPanel";
import ProjectsShowcaseSection from "@/components/warm-prism-home/ProjectsShowcaseSection";
import PartnersLogoMarquee from "@/components/warm-prism-home/PartnersLogoMarquee";
import SubtleInstituteServices from "@/components/warm-prism-home/SubtleInstituteServices";
import FTLabSection from "@/components/warm-prism-home/FTLabSection";
import { AccordionPhoneCarouselShowcase } from "@/components/home-v2/AccordionPhoneCarouselShowcase";
import {
  AUDIENCE_DOORS,
  VERIFIED_FPT_PROOF_METRICS,
  parseAudienceQueryParam,
  type AudienceId,
} from "@/lib/warm-prism-home/knowledgeTreeEngine";
import PilotSchoolPopoutModal from "@/components/conversion/PilotSchoolPopoutModal";

/**
 * Página principal do ecossistema IFT (rota "/").
 *
 * Ordem oficial das seções, a mesma do app no AI Studio (felicidadeparatodos2027):
 *  1. Hero "Felicidade é uma habilidade…" + vídeo (HeroCinemaVideoBand)
 *  2. Faixa de números verificados (110.000+, 219+, 700+, 1.300+)
 *  3. Observatório Interativo de Evidências (FrequencyShiftCarouselSection)
 *  4. Conheça os 3 aplicativos (AccordionPhoneCarouselShowcase)
 *  5. Aprenda a ser mais feliz + 6 perfis (#escolher-caminho)
 *  6. Projetos em destaque e vozes reais (ProjectsShowcaseSection)
 *  7. FTLab (FTLabSection)
 *  8. Rede de parceiros (PartnersLogoMarquee)
 *  9. Outros serviços institucionais (SubtleInstituteServices)
 * 10. Rodapé
 *
 * A home antiga (HeroSolarShowcase + WarmDualKineticTicker) NÃO entra aqui.
 * O teste LandingPage.order.test.ts trava esta ordem.
 */
export default function LandingPage() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const studioContainerRef = useRef<HTMLDivElement | null>(null);

  const [selectedAudience, setSelectedAudience] = useState<AudienceId | null>(() =>
    parseAudienceQueryParam(location.search),
  );

  // Start the Warm Prism Home in luminous daylight mode while respecting subsequent toggles
  useLayoutEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("mf_theme_v2", "light");
    window.dispatchEvent(new CustomEvent("mf-theme-change", { detail: { dark: false } }));
  }, []);

  const handleSelectDoor = (audienceId: AudienceId) => {
    setSelectedAudience((current) => (current === audienceId ? current : audienceId));
    window.requestAnimationFrame(() => {
      studioContainerRef.current?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const handleScrollToTree = () => {
    const el = document.getElementById("escolher-caminho");
    el?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "start" });
  };


  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] dark:bg-[#111622] text-[#162033] dark:text-[#F6F2EB] font-ui overflow-x-clip">
      {/* Skip to content (WCAG AA) */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#162033] focus:text-white focus:text-sm focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      {/* Unicorn Mega-Menu Header (Mensurar · Educar · Transformar · Evoluir) */}
      <EcosystemMegaNavbar />

      <main id="conteudo-principal">
        {/* BAND 1: Full-Bleed 21s Cinema Hero (Left: Editorial Manifesto, Primary CTA & Aligned Standards | Right: Living Ecosystem Video) */}
        <section id="nosso-principio" aria-labelledby="hero-principle-heading" className="relative">
          <HeroCinemaVideoBand
            onScrollToProfiles={handleScrollToTree}
            onSelectAudience={handleSelectDoor}
          />

          {/* Full-Width 4-Column Verified Proof Row (Clean Hairline Structure Directly Below Hero) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
            <div
              aria-label="Indicadores verificados do Instituto Felicidade para Todos"
              className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8"
            >
              {VERIFIED_FPT_PROOF_METRICS.map((metric) => (
                <div key={metric.id} className="space-y-1">
                  <p className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums text-[#162033] dark:text-white tracking-tight">
                    {metric.value}
                  </p>
                  <p className="text-sm font-semibold text-[#162033] dark:text-slate-100">
                    {metric.label}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 2: Interactive 3D Holographic Crisis -> 5-Petal Brushstroke -> Scientific Turnaround Observatory */}
        <FrequencyShiftCarouselSection onSelectAudience={handleSelectDoor} />

        {/* BAND 2.5: Unified 3-App 3D Smartphone Showcase (Ato 2 -> Ponte para "Quem é você hoje?") */}
        <section
          id="nossas-solucoes"
          aria-labelledby="solutions-stage-heading"
          className="py-14 sm:py-20 bg-[#FAF9F5] dark:bg-[#111622] border-b border-[#EAE4D8] dark:border-[#242D3F]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AccordionPhoneCarouselShowcase
              variant="tabbed-stage"
              onSelectRecommendedAudience={handleSelectDoor}
              onScrollToProfiles={handleScrollToTree}
            />
          </div>
        </section>

        {/* BAND 3: Touch Knowledge Tree ("Árvore de Conhecimento Touch") */}
        <section
          id="escolher-caminho"
          aria-labelledby="touch-tree-heading"
          className="py-16 sm:py-24 bg-[#FFFDF9] dark:bg-[#131926]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
              <div className="lg:col-span-6 space-y-4">
                <p
                  data-testid="intelligent-recommendations-kicker"
                  className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-bold tracking-tight text-[#0B6E75] dark:text-[#2DD4BF]"
                >
                  <Sparkles className="w-4 h-4 text-[#D71765] dark:text-[#F472B6] shrink-0" aria-hidden="true" />
                  <span>Recomendações inteligentes para o seu perfil</span>
                  <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                  <span className="font-semibold text-[#4A5568] dark:text-slate-300">
                    Curadoria gratuita com a Sra. AlegrIA
                  </span>
                </p>
                <h2
                  id="touch-tree-heading"
                  className="font-editorial text-[clamp(2rem,3.6vw,3.05rem)] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.09] [text-wrap:balance]"
                >
                  Aprenda a ser mais feliz de forma compartilhada e gratuita{" "}
                  <span className="text-[#0B6E75] dark:text-[#2DD4BF] whitespace-nowrap">:)</span>
                </h2>
                <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-xl">
                  Toque no seu perfil abaixo para a Sra. Alegr
                  <span className="font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">IA</span>{" "}
                  montar sua trilha de bem-estar e florescimento humano gratuita — aprenda a ser
                  mais feliz todo dia com conhecimentos dos cursos mais concorridos da história das{" "}
                  <span className="font-semibold text-[#162033] dark:text-white">
                    Universidades de Harvard e Yale
                  </span>
                  .
                </p>
                <p className="pt-1 text-xs text-[#64748B] dark:text-slate-400">
                  Gratuidade sustentada por investimento social em Brasília · 6 trilhas personalizadas · Sem cadastro obrigatório
                </p>
              </div>

              <div className="lg:col-span-6">
                <FreeSolutionsVideoFrame
                  videoUrl="/assets/aistudio/IFT-institucional-2027-oficial-master.mp4"
                  posterUrl="/assets/aistudio/IFT-institucional-2027-oficial-poster.jpg"
                  onExploreProfiles={(audienceId) => {
                    if (audienceId) {
                      handleSelectDoor(audienceId);
                      return;
                    }
                    const firstDoor = document.querySelector<HTMLElement>(
                      '[data-testid="touch-door-cidadao"]',
                    );
                    firstDoor?.scrollIntoView({
                      behavior: shouldReduceMotion ? "auto" : "smooth",
                      block: "center",
                    });
                    firstDoor?.focus({ preventScroll: true });
                  }}
                />
              </div>
            </div>

            {/* Discreet Profile Orientation Cue directly above the 6 optional profile cards */}
            <div className="mb-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 border-t border-[#EAE4D8] dark:border-[#242D3F] pt-6">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-editorial text-lg sm:text-xl font-medium tracking-tight text-[#162033] dark:text-slate-100">
                  Quem é você hoje?
                </h3>
                <span className="text-xs sm:text-[13px] text-[#64748B] dark:text-slate-400">
                  Escolha seu perfil para receber recomendações inteligentes e abrir sua trilha gratuita
                </span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-slate-400 hidden sm:block">
                6 caminhos disponíveis · 1 toque
              </p>
            </div>

            {/* 6 Clean Touch Doors (1-Tap Profile Selection) */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              role="group"
              aria-label="Quem é você hoje? Escolha o seu perfil para receber recomendações gratuitas"
            >
              {AUDIENCE_DOORS.map((door, idx) => {
                const isSelected = selectedAudience === door.id;
                return (
                  <button
                    key={door.id}
                    type="button"
                    aria-pressed={isSelected}
                    data-testid={`touch-door-${door.id}`}
                    onClick={() => handleSelectDoor(door.id)}
                    className={`group relative text-left rounded-[20px] p-6 border transition-all duration-200 flex flex-col justify-between gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162033] dark:focus-visible:ring-white ${
                      isSelected
                        ? "bg-white dark:bg-[#1A2233] shadow-[0_18px_40px_-20px_rgba(22,32,51,0.18)]"
                        : "bg-[#FAF9F5] dark:bg-[#171E2D] border-[#E8E2D5] dark:border-[#253045] hover:bg-white dark:hover:bg-[#1C2436] hover:border-[#CFC7B7]"
                    }`}
                    style={
                      isSelected
                        ? {
                            borderColor: door.petal.hex,
                            boxShadow: `0 18px 40px -22px ${door.petal.glowRgba}`,
                          }
                        : undefined
                    }
                  >
                    {/* Top hairline petal indicator */}
                    <span
                      className="block h-1 w-10 rounded-full transition-all duration-200 group-hover:w-14"
                      style={{
                        background:
                          door.id === "oscs"
                            ? "linear-gradient(90deg, #D71765, #FFBD0C, #00C2CB)"
                            : door.petal.hex,
                      }}
                      aria-hidden="true"
                    />

                    <div className="space-y-2">
                      <p className="text-xs text-[#64748B] dark:text-slate-400">
                        <span className="font-mono tabular-nums">0{idx + 1}.</span>
                        <span aria-hidden="true"> · </span>
                        <span>Felicidade para Todos</span>
                      </p>
                      <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white leading-snug">
                        {door.shortTitle}
                      </h3>
                      <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {door.doorSubtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 text-xs font-semibold">
                      <span
                        style={{ color: isSelected ? door.petal.inkHex : undefined }}
                        className={
                          isSelected
                            ? "dark:text-[#FFBD0C]"
                            : "text-[#162033] dark:text-slate-200 group-hover:text-[#0B6E75] dark:group-hover:text-[#2DD4BF]"
                        }
                      >
                        {isSelected ? "Recomendações abertas" : "Ver recomendações gratuitas"}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isSelected
                            ? "translate-x-0.5 text-[#162033] dark:text-white"
                            : "text-[#64748B] group-hover:translate-x-1"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Sra. AlegrIA Warm Prism Expansion Studio */}
            <div ref={studioContainerRef} className="scroll-mt-24">
              <AnimatePresence mode="wait">
                {selectedAudience ? (
                  <SraAlegriaStudioPanel
                    key={selectedAudience}
                    audienceId={selectedAudience}
                    onClose={() => setSelectedAudience(null)}
                  />
                ) : (
                  <motion.div
                    key="idle-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="mt-8 rounded-[20px] border border-[#E8E2D5] dark:border-[#253045] bg-[#FAF9F5] dark:bg-[#171E2D] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={sraAlegriaPortrait}
                        alt="Retrato da Sra. AlegrIA"
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-2xl object-cover shrink-0 border border-[#E5DEC9] dark:border-slate-700"
                      />
                      <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        <strong className="text-[#162033] dark:text-white">
                          Olá, eu sou a Sra. AlegrIA.
                        </strong>{" "}
                        Toque em qualquer uma das 6 portas acima para abrir o vídeo de boas-vindas,
                        sua trilha gratuita e um teste prático de 45 segundos.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectDoor("cidadao")}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-[#121722] border border-[#E5DEC9] dark:border-slate-700 hover:border-[#162033] text-xs sm:text-sm font-semibold text-[#162033] dark:text-white inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Abrir com Cidadão</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* BAND 4: Projetos em Destaque (VitalOS & Game da Felicidade) & Projetos Realizados FPT */}
        <ProjectsShowcaseSection />

        {/* BAND 5: FTLab — Laboratório de Inovação Social (Artigos Vivos · Gamificação Ética FTs · Ciência Interativa) */}
        <FTLabSection />

        {/* BAND 6: Rede de Parceiros & Alianças Institucionais (Authority Bridge before Institutional Services) */}
        <PartnersLogoMarquee />

        {/* BAND 7: Subtle Institutional Services (Consultoria, Mentoria, FIB, White-Label) */}
        <SubtleInstituteServices />
      </main>

      <PilotSchoolPopoutModal delayMs={14_000} />
      <Footer />
    </div>
  );
}
