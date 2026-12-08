import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Disc3,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import EcosystemPhoneCoverflow from "@/components/escolas/EcosystemPhoneCoverflow";
import EcosystemPhoneDeepDiveModal from "@/components/escolas/EcosystemPhoneDeepDiveModal";
import type { EcosystemPhoneItem } from "@/lib/escolas/ecosystemPhoneDeckEngine";
import {
  HOME_V2_ACCORDION_PILLARS,
  resolveActiveStagePillar,
  resolveNextAccordionPillar,
  resolveRecommendedAudienceForPillar,
  type ExtraFeatureIconKey,
  type ExtraLearningFeature,
  type HomeV2PillarId,
  type RecommendedHomeAudienceId,
} from "@/lib/home-v2/homeV2EcosystemData";

function renderExtraFeatureIcon(iconKey: ExtraFeatureIconKey) {
  switch (iconKey) {
    case "articles":
      return <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case "ted":
      return <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case "diploma":
      return <Award className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case "roulette":
      return <Disc3 className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case "studio":
      return <Wand2 className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case "nr1":
      return <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
}

interface ExtraFeatureConversionModalProps {
  feature: ExtraLearningFeature | null;
  onClose: () => void;
}

function ExtraFeatureConversionModal({
  feature,
  onClose,
}: ExtraFeatureConversionModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!feature) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [feature, onClose]);

  return (
    <AnimatePresence>
      {feature && (
        <motion.div
          className="fixed inset-0 z-[96] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-[#0D1422]/75 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="extra-feature-modal-title"
            data-testid="extra-feature-conversion-modal"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF9F5] dark:bg-[#141C2F] border border-[#E5DEC9] dark:border-slate-700 shadow-2xl text-[#162033] dark:text-white"
          >
            <div
              className="h-2 w-full"
              style={{
                background:
                  "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
              }}
              aria-hidden="true"
            />

            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: feature.accentHex }}
                  >
                    {renderExtraFeatureIcon(feature.iconKey)}
                    <span>Recurso Extra de Aprendizagem</span>
                  </span>
                  <h3
                    id="extra-feature-modal-title"
                    className="font-editorial text-2xl font-bold leading-snug text-[#162033] dark:text-white"
                  >
                    {feature.modalTitle}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {feature.modalTagline}
                  </p>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar janela explicativa"
                  className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-[#DFD7C8] dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-200 hover:text-[#162033] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0E1626] border border-[#E5DEC9] dark:border-slate-800 p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                  Por que acelera a aprendizagem
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {feature.neuroscienceWhy}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F3FAF9] dark:bg-[#0F2428] border border-[#CBE5E2] dark:border-teal-900 p-4 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                  Como funciona na prática
                </p>
                <p className="text-sm text-[#162033] dark:text-slate-100 leading-relaxed">
                  {feature.practicalExample}
                </p>
              </div>

              <ul className="space-y-2">
                {feature.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#162033] dark:text-slate-200"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: feature.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 border-t border-[#E5DEC9] dark:border-slate-800 pt-3">
                Base verificada: {feature.evidenceAnchor}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] px-4 rounded-xl border border-[#DFD7C8] dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
                >
                  Continuar explorando
                </button>
                <Link
                  to={feature.ctaRoute}
                  onClick={onClose}
                  className="min-h-[42px] px-5 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm transition-transform hover:scale-[1.01]"
                  style={{ backgroundColor: feature.accentHex }}
                >
                  <span>{feature.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export interface AccordionPhoneCarouselShowcaseProps {
  /**
   * "accordion": 3 pilares expansíveis (usado no protótipo /home-v2).
   * "tabbed-stage": palco unificado de altura controlada com 3 abas-pilares + ponte cognitiva (Home principal).
   */
  variant?: "accordion" | "tabbed-stage";
  /** Callback opcional para abrir diretamente a trilha coerente em "Quem é você hoje?" */
  onSelectRecommendedAudience?: (audienceId: RecommendedHomeAudienceId) => void;
  /** Callback opcional para rolar suavemente até os 6 cards de perfil */
  onScrollToProfiles?: () => void;
}

export function AccordionPhoneCarouselShowcase({
  variant = "accordion",
  onSelectRecommendedAudience,
  onScrollToProfiles,
}: AccordionPhoneCarouselShowcaseProps = {}) {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  // Pillar 01 (Formação em Ciência da Felicidade — 7 Cursos) starts OPEN/ACTIVE by default
  const [openPillarId, setOpenPillarId] = useState<HomeV2PillarId | null>(
    "pilar_7_cursos",
  );
  const [activeStagePillarId, setActiveStagePillarId] =
    useState<HomeV2PillarId>("pilar_7_cursos");
  const [selectedDeepDive, setSelectedDeepDive] =
    useState<EcosystemPhoneItem | null>(null);
  const [activeExtraFeature, setActiveExtraFeature] =
    useState<ExtraLearningFeature | null>(null);

  const handleTogglePillar = (pillarId: HomeV2PillarId) => {
    setOpenPillarId((prev) => resolveNextAccordionPillar(prev, pillarId));
  };

  const handleSelectStagePillar = (pillarId: HomeV2PillarId) => {
    setActiveStagePillarId((prev) => resolveActiveStagePillar(prev, pillarId));
  };

  if (variant === "tabbed-stage") {
    const activePillar =
      HOME_V2_ACCORDION_PILLARS.find((p) => p.id === activeStagePillarId) ??
      HOME_V2_ACCORDION_PILLARS[0];
    const activeMeta = resolveRecommendedAudienceForPillar(activePillar.id);

    return (
      <div className="space-y-6 sm:space-y-8" data-testid="home-tabbed-solutions-showcase">
        {/* Cabeçalho Editorial Enxuto (Ato 2: Conheça as 3 Soluções por Dentro) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
              <span>Nossas 3 soluções por dentro</span>
              <span aria-hidden="true"> · </span>
              <span className="text-[#4A5568] dark:text-slate-300 font-medium">
                Navegue nos smartphones 3D antes de escolher seu perfil
              </span>
            </p>
            <h2
              id="solutions-stage-heading"
              className="font-editorial text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.1] [text-wrap:balance]"
            >
              Conheça os 3 aplicativos que levam a Ciência da Felicidade para a vida real
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl">
              Toque em um dos 3 aplicativos abaixo para explorar os módulos por dentro, deslize
              os celulares 3D ou clique nos recursos extras incluídos.
            </p>
          </div>

          {onScrollToProfiles && (
            <button
              type="button"
              onClick={onScrollToProfiles}
              className="self-start lg:self-end min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DFD7C8] dark:border-slate-700 bg-white dark:bg-[#172034] hover:border-[#0B6E75] text-xs font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Ir direto aos 6 perfis</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Seletor Unificado dos 3 Pilares-Apps (3 colunas no desktop, compacto e tátil no mobile) */}
        <div
          role="tablist"
          aria-label="Escolha qual aplicativo do ecossistema explorar"
          className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3"
        >
          {HOME_V2_ACCORDION_PILLARS.map((pillar) => {
            const isSelected = pillar.id === activePillar.id;
            const meta = resolveRecommendedAudienceForPillar(pillar.id);
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                id={`stage-tab-${pillar.id}`}
                aria-selected={isSelected}
                aria-controls={`stage-panel-${pillar.id}`}
                data-testid={`stage-tab-${pillar.id}`}
                onClick={() => handleSelectStagePillar(pillar.id)}
                className={`group relative text-left rounded-2xl px-4 py-3.5 sm:p-4 border transition-all duration-200 flex items-center gap-3.5 min-h-[60px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] overflow-hidden ${
                  isSelected
                    ? "bg-white dark:bg-[#172034] border-[#CFC5B1] dark:border-slate-600 shadow-[0_14px_32px_-18px_rgba(22,32,51,0.22)]"
                    : "bg-[#FFFDF9]/85 dark:bg-[#131A2A] border-[#E8E2D5] dark:border-slate-800 hover:bg-white dark:hover:bg-[#172034] hover:border-[#CFC5B1]"
                }`}
              >
                {/* Filete superior discreto apenas no pilar ativo */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{ backgroundColor: pillar.accentHex }}
                  />
                )}

                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-xl font-editorial font-bold text-base tabular-nums flex items-center justify-center shrink-0 transition-colors"
                  style={{
                    backgroundColor: isSelected ? pillar.accentHex : pillar.softBgHex,
                    color: isSelected ? "#FFFFFF" : pillar.accentHex,
                  }}
                >
                  {pillar.orderNumber}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="font-editorial text-[15px] sm:text-base font-bold text-[#162033] dark:text-white leading-snug truncate">
                    {meta.shortTabTitle}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 truncate mt-0.5">
                    {meta.shortTabSubtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Palco Único Unificado (Altura Controlada, Zero CLS ao alternar entre os 3 apps) */}
        <div
          role="tabpanel"
          id={`stage-panel-${activePillar.id}`}
          aria-labelledby={`stage-tab-${activePillar.id}`}
          data-testid={`stage-panel-${activePillar.id}`}
          className="rounded-[28px] bg-white dark:bg-[#141C2F] border border-[#E5DEC9] dark:border-slate-800 p-4 sm:p-6 lg:p-8 shadow-[0_24px_60px_-28px_rgba(22,32,51,0.14)]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 sm:space-y-6"
            >
              {/* Cabeçalho do Aplicativo Ativo + 1 CTA Direto */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#EFE9DC] dark:border-slate-800">
                <div className="space-y-1.5 max-w-3xl">
                  <p
                    className="text-xs font-semibold"
                    style={{ color: activePillar.accentHex }}
                  >
                    <span>App {activePillar.orderNumber} de 03</span>
                    <span aria-hidden="true"> · </span>
                    <span>{activePillar.countBadge}</span>
                  </p>
                  <h3 className="font-editorial text-xl sm:text-2xl lg:text-[26px] font-bold text-[#162033] dark:text-white leading-snug">
                    {activePillar.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {activePillar.objectivePhrase}
                  </p>
                </div>

                <Link
                  to={activePillar.primaryCtaRoute}
                  data-testid={`stage-primary-cta-${activePillar.id}`}
                  className="self-start lg:self-center min-h-[44px] px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 shadow-xs transition-transform hover:scale-[1.01] whitespace-nowrap"
                  style={{ backgroundColor: activePillar.accentHex }}
                >
                  <span>{activePillar.primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Carrossel 3D de Smartphones (Foco Visual Central) */}
              <div>
                <EcosystemPhoneCoverflow
                  key={activePillar.id}
                  items={activePillar.phoneItems}
                  trackLabel={activePillar.title}
                  onSelectDeepDive={(item) => setSelectedDeepDive(item)}
                />
              </div>

              {/* Faixa Limpa de Recursos Extras Incluídos (sem caixa aninhada) */}
              <div className="pt-5 border-t border-[#EFE9DC] dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-[#162033] dark:text-white">
                    Recursos extras incluídos neste aplicativo
                  </p>
                  <span className="text-xs text-[#64748B] dark:text-slate-400">
                    Toque para entender a base científica e abrir direto
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activePillar.extraFeatures.map((feat) => (
                    <button
                      key={feat.id}
                      type="button"
                      data-testid={`extra-feature-btn-${feat.id}`}
                      onClick={() => setActiveExtraFeature(feat)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#111827] border border-[#E5DEC9] dark:border-slate-700 hover:border-[#0B6E75] hover:bg-white dark:hover:bg-[#1A2438] text-xs font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75]"
                    >
                      <span style={{ color: feat.accentHex }}>
                        {renderExtraFeatureIcon(feat.iconKey)}
                      </span>
                      <span>{feat.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Ponte Cognitiva Fluida -> "Quem é você hoje?" */}
              {(onSelectRecommendedAudience || onScrollToProfiles) && (
                <div className="pt-5 border-t border-[#EFE9DC] dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    <strong className="font-semibold text-[#162033] dark:text-white">
                      Gostou do que viu por dentro?
                    </strong>{" "}
                    Escolha seu perfil logo abaixo para a Sra. AlegrIA abrir sua trilha gratuita.
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {onSelectRecommendedAudience && (
                      <button
                        type="button"
                        data-testid={`stage-bridge-audience-btn-${activePillar.id}`}
                        onClick={() =>
                          onSelectRecommendedAudience(activeMeta.recommendedAudienceId)
                        }
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>{activeMeta.bridgeCtaLabel}</span>
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {onScrollToProfiles && (
                      <button
                        type="button"
                        data-testid="stage-bridge-all-profiles-btn"
                        onClick={onScrollToProfiles}
                        className="min-h-[42px] px-3 py-2 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <span>Ver todos os 6 perfis</span>
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Deep-Dive Modal when clicking the Center Phone */}
        <EcosystemPhoneDeepDiveModal
          item={selectedDeepDive}
          onClose={() => setSelectedDeepDive(null)}
          onApplyPilot={() => {
            const targetRoute = selectedDeepDive?.deepDive.exploreRoute.to || "/escolas";
            setSelectedDeepDive(null);
            navigate(targetRoute);
          }}
        />

        {/* Explanatory Conversion Modal for Extra Learning Features */}
        <ExtraFeatureConversionModal
          feature={activeExtraFeature}
          onClose={() => setActiveExtraFeature(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="home-v2-accordion-showcase">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>3 Ecossistemas Interativos · Navegação em Smartphones 3D</span>
        </p>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#162033] dark:text-white leading-tight tracking-tight">
          Explore cada solução por dentro — sem sair da página
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          O primeiro ecossistema já está aberto para você navegar nos celulares 3D. Clique nos
          outros pilares para expandir, arraste os módulos ou clique nos recursos extras de
          aprendizagem.
        </p>
      </div>

      {/* 3 Smart Accordion Pillars */}
      <div className="space-y-4">
        {HOME_V2_ACCORDION_PILLARS.map((pillar) => {
          const isOpen = openPillarId === pillar.id;
          return (
            <section
              key={pillar.id}
              data-testid={`accordion-pillar-${pillar.id}`}
              data-open={isOpen ? "true" : "false"}
              className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "bg-white dark:bg-[#141C2F] border-[#CFC5B1] dark:border-slate-700 shadow-[0_24px_60px_-24px_rgba(22,32,51,0.18)]"
                  : "bg-[#FDFBF7] dark:bg-[#111827] border-[#E5DEC9] dark:border-slate-800 hover:border-[#0B6E75]/60"
              }`}
            >
              {/* Accordion Header Trigger */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`panel-${pillar.id}`}
                data-testid={`accordion-toggle-${pillar.id}`}
                onClick={() => handleTogglePillar(pillar.id)}
                className="w-full text-left p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B6E75]"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <span
                    className="w-11 h-11 rounded-2xl font-editorial font-bold text-lg flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      backgroundColor: isOpen ? pillar.accentHex : pillar.softBgHex,
                      color: isOpen ? "#FFFFFF" : pillar.accentHex,
                    }}
                    aria-hidden="true"
                  >
                    {pillar.orderNumber}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <p
                      className="text-[11px] font-bold uppercase tracking-[0.14em]"
                      style={{ color: pillar.accentHex }}
                    >
                      {pillar.kicker}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#162033] dark:text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                      {pillar.objectivePhrase}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {isOpen ? "Recolher vitrine" : `Expandir (${pillar.countBadge})`}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#162033] text-white border-[#162033]"
                        : "bg-white dark:bg-slate-800 text-[#162033] dark:text-white border-[#DFD7C8] dark:border-slate-700"
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </div>
              </button>

              {/* Accordion Expanded Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`panel-${pillar.id}`}
                    initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-7 pb-7 pt-2 border-t border-[#EFE9DC] dark:border-slate-800 space-y-6">
                      {/* Pedagogical Subtitle + Direct Route CTA */}
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-3">
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                          {pillar.pedagogicalSubtitle}
                        </p>
                        <Link
                          to={pillar.primaryCtaRoute}
                          className="min-h-[42px] px-5 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 shadow-sm transition-transform hover:scale-[1.01]"
                          style={{ backgroundColor: pillar.accentHex }}
                        >
                          <span>{pillar.primaryCtaLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>

                      {/* Separate Extra Learning Features CTA Bar -> Opens Conversion Modals */}
                      <div className="rounded-2xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#E5DEC9] dark:border-slate-800 p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#162033] dark:text-white">
                            Recursos extras de aprendizagem incluídos (clique para entender como funcionam)
                          </p>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            Abre explicação + acesso direto
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {pillar.extraFeatures.map((feat) => (
                            <button
                              key={feat.id}
                              type="button"
                              data-testid={`extra-feature-btn-${feat.id}`}
                              onClick={() => setActiveExtraFeature(feat)}
                              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#141C2F] border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0B6E75] text-xs font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center gap-2 transition-all hover:shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75]"
                            >
                              <span style={{ color: feat.accentHex }}>
                                {renderExtraFeatureIcon(feat.iconKey)}
                              </span>
                              <span>{feat.shortLabel}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Upgraded 3D Smartphone Coverflow Carousel */}
                      <div className="pt-1">
                        <EcosystemPhoneCoverflow
                          items={pillar.phoneItems}
                          trackLabel={pillar.title}
                          onSelectDeepDive={(item) => setSelectedDeepDive(item)}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          );
        })}
      </div>

      {/* Deep-Dive Modal when clicking the Center Phone */}
      <EcosystemPhoneDeepDiveModal
        item={selectedDeepDive}
        onClose={() => setSelectedDeepDive(null)}
        onApplyPilot={() => {
          const targetRoute = selectedDeepDive?.deepDive.exploreRoute.to || "/escolas";
          setSelectedDeepDive(null);
          navigate(targetRoute);
        }}
      />

      {/* Explanatory Conversion Modal for Extra Learning Features */}
      <ExtraFeatureConversionModal
        feature={activeExtraFeature}
        onClose={() => setActiveExtraFeature(null)}
      />
    </div>
  );
}
