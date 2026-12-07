import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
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
  resolveNextAccordionPillar,
  type ExtraFeatureIconKey,
  type ExtraLearningFeature,
  type HomeV2PillarId,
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

export function AccordionPhoneCarouselShowcase() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  // Pillar 01 (Formação em Ciência da Felicidade — 7 Cursos) starts OPEN by default
  const [openPillarId, setOpenPillarId] = useState<HomeV2PillarId | null>(
    "pilar_7_cursos",
  );
  const [selectedDeepDive, setSelectedDeepDive] =
    useState<EcosystemPhoneItem | null>(null);
  const [activeExtraFeature, setActiveExtraFeature] =
    useState<ExtraLearningFeature | null>(null);

  const handleTogglePillar = (pillarId: HomeV2PillarId) => {
    setOpenPillarId((prev) => resolveNextAccordionPillar(prev, pillarId));
  };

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
