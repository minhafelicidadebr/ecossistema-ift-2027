import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, ChevronLeft, ChevronRight, Landmark, Pause, Play } from "lucide-react";
import cinemaLiderancasImg from "@/assets/images/instituto_cinema_liderancas_1796264802385.jpg";
import cinemaEducacaoImg from "@/assets/images/instituto_cinema_educacao_1796264806605.jpg";
import cinemaPesquisaImg from "@/assets/images/instituto_cinema_pesquisa_1796264806230.jpg";
import InstituteLogo from "@/components/InstituteLogo";
import HeroAmbientPrismBackdrop from "@/components/warm-prism-home/HeroAmbientPrismBackdrop";
import InstitutionalServiceModal from "@/components/warm-prism-home/InstitutionalServiceModal";
import {
  INSTITUTIONAL_CINEMA_SCENES,
  OFFICIAL_INSTITUTIONAL_SERVICES,
  type InstitutionalServiceItem,
} from "@/lib/warm-prism-home/institutionalServicesData";

const CINEMA_IMAGES: Record<string, string> = {
  liderancas: cinemaLiderancasImg,
  educacao: cinemaEducacaoImg,
  pesquisa: cinemaPesquisaImg,
};

const SCENE_DURATION_MS = 7200;

export default function SubtleInstituteServices() {
  const shouldReduceMotion = useReducedMotion();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedService, setSelectedService] = useState<InstitutionalServiceItem | null>(null);

  const activeScene =
    INSTITUTIONAL_CINEMA_SCENES[sceneIndex] ?? INSTITUTIONAL_CINEMA_SCENES[0];
  const activeImageSrc = CINEMA_IMAGES[activeScene.id];
  const effectivelyPlaying = isPlaying && !isHovered && !shouldReduceMotion && !selectedService;

  const goToScene = useCallback((nextIndex: number) => {
    const wrapped =
      (nextIndex + INSTITUTIONAL_CINEMA_SCENES.length) % INSTITUTIONAL_CINEMA_SCENES.length;
    setSceneIndex(wrapped);
  }, []);

  useEffect(() => {
    if (!effectivelyPlaying) return;
    const timer = window.setTimeout(() => {
      setSceneIndex((prev) => (prev + 1) % INSTITUTIONAL_CINEMA_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [sceneIndex, effectivelyPlaying]);

  return (
    <section
      id="outros-servicos"
      aria-labelledby="outros-servicos-heading"
      className="scroll-mt-16 bg-[#FAF9F5] dark:bg-[#111622] border-t border-[#E8E2D5] dark:border-[#242D3F] overflow-x-clip"
    >
      {/* 1. Full-Width Hollywood-Lit Cinematic Institutional Hero Band */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        data-testid="institutional-cinema-banner"
        className="relative w-full min-h-[420px] sm:min-h-[460px] lg:min-h-[500px] overflow-hidden bg-[#121A2B] flex items-center"
      >
        {/* Warm Cinema Fallback Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 65% at 78% 45%, rgba(255, 189, 12, 0.24), transparent 62%), linear-gradient(135deg, #101726 0%, #1C263B 100%)",
          }}
          aria-hidden="true"
        />

        {/* Crossfading Hollywood-Lit Hyper-Realistic Scenes with Right-Focused Ken Burns */}
        <AnimatePresence mode="sync" initial={false}>
          {!failedImages[activeScene.id] && (
            <motion.img
              key={activeScene.id}
              src={activeImageSrc}
              alt={activeScene.alt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [activeScene.id]: true,
                }))
              }
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: activeScene.kenBurns.fromScale,
                      x: `${activeScene.kenBurns.fromX}%`,
                      y: `${activeScene.kenBurns.fromY}%`,
                    }
              }
              animate={
                !effectivelyPlaying
                  ? { opacity: 1, scale: 1.04, x: "0%", y: "0%" }
                  : {
                      opacity: 1,
                      scale: activeScene.kenBurns.toScale,
                      x: `${activeScene.kenBurns.toX}%`,
                      y: `${activeScene.kenBurns.toY}%`,
                    }
              }
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: SCENE_DURATION_MS / 1000, ease: "linear" },
                x: { duration: SCENE_DURATION_MS / 1000, ease: "linear" },
                y: { duration: SCENE_DURATION_MS / 1000, ease: "linear" },
              }}
              style={{ objectPosition: activeScene.objectPosition }}
              className="absolute inset-0 w-full h-full object-cover will-change-transform"
            />
          )}
        </AnimatePresence>

        {/* Directional Editorial Scrim (Protects Left Typography while Letting Right Subjects Shine) */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(96deg, rgba(14, 21, 35, 0.94) 0%, rgba(14, 21, 35, 0.84) 38%, rgba(14, 21, 35, 0.44) 64%, rgba(14, 21, 35, 0.14) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 sm:hidden"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(180deg, rgba(14, 21, 35, 0.72) 0%, rgba(14, 21, 35, 0.88) 100%)",
          }}
        />

        {/* Matching Subtle Luminous FPT Prism Lines */}
        <HeroAmbientPrismBackdrop variant="cinema" />

        {/* Editorial Content & Institute Brand Mark */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="max-w-2xl space-y-5">
            {/* Official Institute Brand Signature on Clean Luminous Surface */}
            <div className="flex flex-wrap items-center gap-3.5">
              <div className="inline-flex items-center px-3 py-1.5 rounded-xl bg-white/95 shadow-sm">
                <InstituteLogo size="sm" />
              </div>
              <span className="text-xs sm:text-[13px] font-medium text-[#F5EBD6]/90 tracking-wide">
                Aprofundamento institucional sob medida
              </span>
            </div>

            <h2
              id="outros-servicos-heading"
              className="font-editorial text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
            >
              Outros serviços institucionais para quem deseja ir além das trilhas gratuitas.
            </h2>

            <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-xl">
              O acesso gratuito à população é viabilizado pelo investimento social de empresas,
              organizações parceiras e iniciativas comprometidas com o bem-estar de Brasília. Para
              municípios, escolas e empresas que desejam levar o ecossistema com governança própria,
              atuamos em dois modelos de sustentabilidade e cinco frentes complementares.
            </p>

            {/* Discreet Cinema Storyboard Controls */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToScene(sceneIndex - 1)}
                  aria-label="Cena institucional anterior"
                  className="min-w-[38px] min-h-[38px] rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((v) => !v)}
                  aria-label={isPlaying ? "Pausar cenas institucionais" : "Reproduzir cenas institucionais"}
                  aria-pressed={!isPlaying}
                  className="min-w-[38px] min-h-[38px] rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5 translate-x-0.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => goToScene(sceneIndex + 1)}
                  aria-label="Próxima cena institucional"
                  className="min-w-[38px] min-h-[38px] rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Selecionar cena institucional">
                  {INSTITUTIONAL_CINEMA_SCENES.map((scene, idx) => {
                    const active = idx === sceneIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Cena ${idx + 1}: ${scene.caption}`}
                        onClick={() => goToScene(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          active
                            ? "w-8 bg-[#FFBD0C]"
                            : "w-3 bg-white/35 hover:bg-white/60"
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="hidden sm:inline text-xs text-slate-300/90 truncate">
                  {activeScene.caption}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 5-Petal Architectural Hairline Seam */}
        <div
          className="absolute bottom-0 inset-x-0 h-[3px]"
          style={{
            background:
              "linear-gradient(90deg, #D71765 0%, #FEA917 25%, #FFBD0C 50%, #4EAD2B 75%, #00C2CB 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* 2. Official 5 Complementary Services Ecosystem (Audited from felicidadeparatodos.com.br) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        {/* 2A. Transparência de Sustentabilidade: Como a gratuidade cidadã se sustenta */}
        <div
          aria-label="Modelo de sustentabilidade e parcerias institucionais"
          className="rounded-[24px] border border-[#E6DFD0] dark:border-[#263147] bg-[#FFFDF9] dark:bg-[#161D2C] p-6 sm:p-8 space-y-6 shadow-[0_14px_34px_-24px_rgba(22,32,51,0.16)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#EFEAE0] dark:border-[#242D3F] pb-5">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs sm:text-sm font-medium text-[#0B6E75] dark:text-[#2DD4BF]">
                Transparência & Sustentabilidade Social · Como o ecossistema permanece gratuito
              </p>
              <h3 className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-tight text-[#162033] dark:text-white leading-tight [text-wrap:balance]">
                Gratuidade cidadã sustentada por alianças territoriais e institucionais
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 max-w-md leading-relaxed">
              Cada investimento social e institucional mantém o acesso aberto à população — começando
              por Brasília e escalando para municípios, escolas e organizações em todo o país.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Pillar 1: Municípios & Governos */}
            <div className="relative overflow-hidden rounded-[20px] border border-[#E6DFD0] dark:border-[#263147] bg-[#FAF9F5] dark:bg-[#121826] p-6 flex flex-col justify-between gap-5">
              <span
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px]"
                style={{ background: "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 100%)" }}
                aria-hidden="true"
              />
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                  <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>01 · Municípios & Governos · Assinatura Territorial</span>
                </div>
                <h4 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white leading-snug">
                  Cidade Feliz: acesso 100% aberto para toda a população
                </h4>
                <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Quando o município assina o ecossistema do Instituto, todos os cidadãos passam a
                  ter acesso gratuito às trilhas de ciência da felicidade — enquanto a gestão pública
                  acompanha indicadores territoriais consolidados (FIB, ODS e ISO 37120).
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EAE4D8] dark:border-[#242D3F]">
                <span className="text-xs text-[#64748B] dark:text-slate-400">
                  FIB · Políticas Públicas · ISO 37120
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const pdService = OFFICIAL_INSTITUTIONAL_SERVICES.find((s) => s.id === "pd");
                    if (pdService) setSelectedService(pdService);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
                >
                  <span>Explorar solução territorial</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Pillar 2: Escolas, Empresas & Organizações */}
            <div className="relative overflow-hidden rounded-[20px] border border-[#E6DFD0] dark:border-[#263147] bg-[#FAF9F5] dark:bg-[#121826] p-6 flex flex-col justify-between gap-5">
              <span
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px]"
                style={{ background: "linear-gradient(90deg, #FEA917 0%, #D71765 100%)" }}
                aria-hidden="true"
              />
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#9A5B00] dark:text-[#FFBD0C]">
                  <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>02 · Escolas, Empresas & Organizações · Planos Dedicados</span>
                </div>
                <h4 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white leading-snug">
                  Ambientes exclusivos com governança, dados e NR-1
                </h4>
                <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Para instituições fora de municípios patrocinados — ou redes que buscam painéis
                  dedicados por turma e equipe, Estúdio do Educador IA, pesquisa de clima e
                  adequação completa à NR-1 e Lei 14.831/2024.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EAE4D8] dark:border-[#242D3F]">
                <button
                  type="button"
                  onClick={() => {
                    const consultoriaService = OFFICIAL_INSTITUTIONAL_SERVICES.find(
                      (s) => s.id === "consultoria",
                    );
                    if (consultoriaService) setSelectedService(consultoriaService);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#162033] dark:text-white hover:text-[#0B6E75] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap"
                >
                  <span>Ver implantação institucional</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <Link
                  to="/assinatura"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#9A5B00] dark:text-[#FFBD0C] hover:underline whitespace-nowrap"
                >
                  <span>Conhecer planos</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs sm:text-sm font-medium text-[#0B6E75] dark:text-[#2DD4BF]">
              Soluções complementares · Instituto Felicidade para Todos
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#162033] dark:text-white [text-wrap:balance]">
              Um ecossistema para cada etapa da transformação
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 max-w-sm">
            Clique em qualquer frente abaixo para abrir o detalhamento completo, entregas e
            condições de atendimento.
          </p>
        </div>

        {/* Balanced 6-Column Grid (Row 1: 3 Cards × 2 Cols | Row 2: 2 Cards × 3 Cols — Zero Empty Tail Slot) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {OFFICIAL_INSTITUTIONAL_SERVICES.map((service, index) => {
            const colSpanClass =
              index < 3
                ? "lg:col-span-2"
                : index === 3
                  ? "lg:col-span-3"
                  : "md:col-span-2 lg:col-span-3";

            return (
              <button
                key={service.id}
                type="button"
                data-testid={`institutional-service-card-${service.id}`}
                onClick={() => setSelectedService(service)}
                className={`${colSpanClass} group relative text-left rounded-[22px] overflow-hidden bg-[#FFFDF9] dark:bg-[#161D2C] border border-[#E6DFD0] dark:border-[#263147] shadow-[0_14px_34px_-22px_rgba(22,32,51,0.18)] hover:shadow-[0_24px_50px_-22px_rgba(22,32,51,0.26)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between p-6 sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162033] dark:focus-visible:ring-white`}
              >
                {/* Signature Top FPT Brand Color Accent Line */}
                <span
                  className="pointer-events-none absolute top-0 inset-x-0 h-[3px] transition-opacity duration-200 opacity-85 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, ${service.petal.hex} 0%, ${service.petal.hex}CC 65%, transparent 100%)`,
                  }}
                  aria-hidden="true"
                />

                {/* Soft Ambient Petal Corner Glow on Hover */}
                <span
                  className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle, ${service.petal.glowRgba} 0%, transparent 70%)`,
                  }}
                  aria-hidden="true"
                />

                <div className="relative space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono tabular-nums font-semibold text-[#64748B] dark:text-slate-400">
                      {service.index}.
                    </span>
                    <span
                      className="h-1.5 w-8 rounded-full transition-all duration-200 group-hover:w-12"
                      style={{ backgroundColor: service.petal.hex }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-editorial text-xl sm:text-[22px] font-semibold text-[#162033] dark:text-white leading-snug">
                      {service.title}
                    </h4>
                    <p
                      className="text-xs font-semibold tracking-tight"
                      style={{ color: service.petal.inkHex }}
                    >
                      <span className="dark:text-[#FFBD0C]">{service.cardSubtitle}</span>
                    </p>
                  </div>

                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {service.cardDescription}
                  </p>
                </div>

                <div className="relative mt-6 pt-4 border-t border-[#EFEAE0] dark:border-[#242D3F] space-y-3">
                  {/* Unboxed Clean Metadata Topics (Zero Pill Clutter) */}
                  <p className="text-xs text-[#64748B] dark:text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    {service.cardHighlights.map((topic, tIdx) => (
                      <span key={topic} className="inline-flex items-center gap-1.5">
                        {tIdx > 0 && (
                          <span aria-hidden="true" className="text-[#94A3B8]">
                            ·
                          </span>
                        )}
                        <span>{topic}</span>
                      </span>
                    ))}
                  </p>

                  {/* Explicit Interactive CTA to Open Official Detail Window */}
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="text-xs sm:text-sm font-semibold text-[#162033] dark:text-white group-hover:text-[#0B6E75] dark:group-hover:text-[#2DD4BF] transition-colors whitespace-nowrap">
                      {service.cardCtaLabel}
                    </span>
                    <span
                      className="w-8 h-8 rounded-xl border border-[#E6DFD0] dark:border-[#2A3447] bg-[#FAF9F5] dark:bg-[#1E273B] group-hover:bg-[#162033] group-hover:border-[#162033] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#162033] text-[#162033] dark:text-slate-200 inline-flex items-center justify-center transition-colors shrink-0"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Official Audited Service Detail Modal */}
      <InstitutionalServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
