import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookMarked,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Info,
  Pause,
  Play,
} from "lucide-react";
import {
  SCIENTIFIC_CASE_STUDIES,
  type ScientificCaseStudy,
} from "@/lib/escolas/escolasEvidenceData";
import { VERIFIED_FPT_PROOF_METRICS } from "@/lib/warm-prism-home/knowledgeTreeEngine";
import {
  interpolateMetricValue,
  parseNumericMetric,
} from "@/lib/escolas/bnccAndMeasurementEngine";
import jovensEscolaImg from "@/assets/images/escolas_transformacao_hollywood_1796502619136.jpg";
import butaoEscolaImg from "@/assets/images/evidence_bhutan_school_hollywood_1796566478747.jpg";
import peruEscolaImg from "@/assets/images/evidence_peru_school_hollywood_1796566478197.jpg";
import mexicoEscolaImg from "@/assets/images/evidence_mexico_school_hollywood_1796566477160.jpg";

interface EvidenceSlide {
  id: string;
  countryLabel: string;
  metricBadge: string;
  headline: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  accentHex: string;
  linkedStudyId: ScientificCaseStudy["id"];
}

const EVIDENCE_SLIDES: readonly EvidenceSlide[] = [
  {
    id: "jovens",
    countryLabel: "Jovens na Escola · Meta-Análise Global",
    metricBadge: "+11 pontos percentis",
    headline: "Estudantes com habilidades de bem-estar aprendem melhor",
    caption: "213 programas escolares e 270.034 estudantes comprovam avanço simultâneo em notas e clima.",
    imageSrc: jovensEscolaImg,
    imageAlt: "Jovens estudantes brasileiros sorrindo e colaborando em sala de aula iluminada",
    accentHex: "#00C2CB",
    linkedStudyId: "durlak_sel",
  },
  {
    id: "butao",
    countryLabel: "Reino do Butão · Seligman & Adler",
    metricBadge: "18 escolas · 8.385 alunos",
    headline: "Educação Positiva elevou notas nos exames nacionais do Butão",
    caption: "Ensaio clínico randomizado de 15 meses manteve ganhos acadêmicos 12 meses após a intervenção.",
    imageSrc: butaoEscolaImg,
    imageAlt: "Estudantes e professor sorrindo em sala de aula ensolarada nas montanhas do Butão",
    accentHex: "#4EAD2B",
    linkedStudyId: "butao_seligman",
  },
  {
    id: "peru",
    countryLabel: "Peru · Escala Nacional",
    metricBadge: "694 escolas · 694.153 alunos",
    headline: "Maior replicação controlada da América Latina",
    caption: "Habilidades socioemocionais e vínculos escolares impulsionaram o desempenho em centenas de escolas.",
    imageSrc: peruEscolaImg,
    imageAlt: "Estudantes peruanos sorrindo em atividade colaborativa em pátio escolar ensolarado",
    accentHex: "#FFBD0C",
    linkedStudyId: "butao_seligman",
  },
  {
    id: "mexico",
    countryLabel: "México · Ensino Médio",
    metricBadge: "70 escolas · 68.762 alunos",
    headline: "Mais engajamento, perseverança e pertencimento escolar",
    caption: "Replicação controlada confirmou que bem-estar fortalece o foco e reduz desgaste na adolescência.",
    imageSrc: mexicoEscolaImg,
    imageAlt: "Estudantes mexicanos e professora sorrindo juntos em biblioteca escolar moderna e iluminada",
    accentHex: "#D71765",
    linkedStudyId: "yale_ruler",
  },
] as const;

const FPT_CARD_ACCENTS = ["#00C2CB", "#4EAD2B", "#FFBD0C", "#D71765"] as const;

interface AnimatedMetricProps {
  value: string;
  triggerKey?: string;
  className?: string;
}

function AnimatedMetricNumber({ value, triggerKey = "static", className = "" }: AnimatedMetricProps) {
  const shouldReduceMotion = useReducedMotion();
  const parsed = useMemo(() => parseNumericMetric(value), [value]);
  const [displayValue, setDisplayValue] = useState(value);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasEnteredViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!parsed.animatable || shouldReduceMotion || !hasEnteredViewport) {
      setDisplayValue(value);
      return;
    }

    let frameId = 0;
    const durationMs = 880;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      setDisplayValue(interpolateMetricValue(parsed, progress));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [parsed, value, triggerKey, shouldReduceMotion, hasEnteredViewport]);

  return (
    <span ref={spanRef} className={className}>
      {displayValue}
    </span>
  );
}

export default function ScientificEvidenceSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<ScientificCaseStudy["id"]>("butao_seligman");
  const [slideIndex, setSlideIndex] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);

  const activeStudy =
    SCIENTIFIC_CASE_STUDIES.find((item) => item.id === activeId) ?? SCIENTIFIC_CASE_STUDIES[0];
  const activeSlide = EVIDENCE_SLIDES[slideIndex] ?? EVIDENCE_SLIDES[0];

  useEffect(() => {
    if (shouldReduceMotion || sliderPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % EVIDENCE_SLIDES.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, sliderPaused]);

  const handleSelectStudy = (studyId: ScientificCaseStudy["id"]) => {
    setActiveId(studyId);
    const matchingSlideIndex = EVIDENCE_SLIDES.findIndex((s) => s.linkedStudyId === studyId);
    if (matchingSlideIndex >= 0) {
      setSlideIndex(matchingSlideIndex);
    }
  };

  const handleStepSlide = (delta: number) => {
    setSlideIndex((prev) => (prev + delta + EVIDENCE_SLIDES.length) % EVIDENCE_SLIDES.length);
  };

  return (
    <section
      id="evidencias"
      aria-labelledby="evidencias-heading"
      className="py-20 lg:py-24 bg-[#FAF9F5] dark:bg-[#111622] border-y border-[#E8E2D5] dark:border-[#242D3F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Faixa Editorial Superior + Slider Cinematográfico Ken Burns (4 países/cenários) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF] mb-3">
              Evidência Científica Global · Zero Achismo
            </p>
            <h2
              id="evidencias-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#162033] dark:text-[#F6F2EB] leading-[1.08] mb-4"
            >
              Educação Positiva não concorre com a nota. Ela multiplica o aprendizado.
            </h2>
            <p className="text-base sm:text-lg text-[#4A5568] dark:text-slate-300 leading-relaxed mb-6">
              Explore os estudos controlados que comprovaram em centenas de milhares de estudantes
              que ensinar habilidades de bem-estar eleva o desempenho acadêmico e protege a equipe
              docente.
            </p>

            {/* Seletor rápido de cenários do slider (Jovens · Butão · Peru · México) */}
            <div
              role="tablist"
              aria-label="Selecionar cenário fotográfico dos estudos globais"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {EVIDENCE_SLIDES.map((slide, idx) => {
                const isCurrent = idx === slideIndex;
                const shortName =
                  slide.id === "jovens"
                    ? "Jovens"
                    : slide.id === "butao"
                      ? "Butão"
                      : slide.id === "peru"
                        ? "Peru"
                        : "México";
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => setSlideIndex(idx)}
                    className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      isCurrent
                        ? "bg-[#162033] text-white border-[#162033] shadow-sm dark:bg-[#F6F2EB] dark:text-[#162033]"
                        : "bg-white dark:bg-[#182032] text-[#162033] dark:text-slate-200 border-[#E4DDD0] dark:border-[#2A344B] hover:border-[#0B6E75]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: slide.accentHex }}
                    />
                    <span>{shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slider Cinematográfico 4 Imagens com Efeito Zoom Ken Burns */}
          <div className="lg:col-span-6">
            <div
              data-testid="evidence-kenburns-slider"
              className="relative rounded-3xl p-[2.5px] shadow-xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 56%, #FEA917 78%, #D71765 100%)",
              }}
            >
              <div className="relative rounded-[22px] overflow-hidden bg-[#101827] aspect-[16/10]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0"
                  >
                    <motion.img
                      src={activeSlide.imageSrc}
                      alt={activeSlide.imageAlt}
                      referrerPolicy="no-referrer"
                      initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.0 }}
                      animate={shouldReduceMotion ? { scale: 1 } : { scale: 1.07 }}
                      transition={{ duration: 5.6, ease: "easeOut" }}
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Scrim editorial medido */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(14,22,38,0.92) 0%, rgba(14,22,38,0.34) 48%, rgba(14,22,38,0.12) 100%)",
                  }}
                />

                {/* Barra superior discreta: País + Controles */}
                <div className="absolute top-3.5 inset-x-4 flex items-center justify-between gap-2 z-10">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-[#101827]/75 backdrop-blur-md border border-white/15 px-3 py-1.5 text-white">
                    <Globe2
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: activeSlide.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                      {activeSlide.countryLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSliderPaused((p) => !p)}
                      aria-label={sliderPaused ? "Retomar slider cinematográfico" : "Pausar slider cinematográfico"}
                      className="w-8 h-8 rounded-full bg-[#101827]/70 hover:bg-[#101827]/90 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {sliderPaused ? (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepSlide(-1)}
                      aria-label="Slide anterior da evidência global"
                      className="w-8 h-8 rounded-full bg-[#101827]/70 hover:bg-[#101827]/90 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepSlide(1)}
                      aria-label="Próximo slide da evidência global"
                      className="w-8 h-8 rounded-full bg-[#101827]/70 hover:bg-[#101827]/90 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Legenda e número de destaque na base */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white z-10">
                  <p
                    className="font-mono text-xs font-extrabold uppercase tracking-[0.14em]"
                    style={{ color: activeSlide.accentHex }}
                  >
                    {activeSlide.metricBadge}
                  </p>
                  <p className="font-display font-bold text-base sm:text-lg leading-snug mt-0.5">
                    {activeSlide.headline}
                  </p>
                  <p className="text-xs text-slate-200/90 mt-1 leading-relaxed line-clamp-2">
                    {activeSlide.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Segmented Study Selector */}
        <div
          role="tablist"
          aria-label="Selecionar estudo científico de referência"
          className="grid sm:grid-cols-3 gap-3 mb-8"
        >
          {SCIENTIFIC_CASE_STUDIES.map((study, idx) => {
            const isActive = study.id === activeStudy.id;
            const tabAccent = FPT_CARD_ACCENTS[idx % FPT_CARD_ACCENTS.length];
            return (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectStudy(study.id)}
                className={`relative overflow-hidden text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#162033] text-white border-[#162033] shadow-lg dark:bg-[#F6F2EB] dark:text-[#162033] dark:border-[#F6F2EB]"
                    : "bg-white dark:bg-[#182032] text-[#162033] dark:text-slate-200 border-[#E4DDD0] dark:border-[#2A344B] hover:border-[#0B6E75]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-1"
                  style={{ backgroundColor: tabAccent }}
                />
                <span
                  className={`block text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5 ${
                    isActive
                      ? "text-[#FFBD0C] dark:text-[#0B6E75]"
                      : "text-[#0B6E75] dark:text-[#2DD4BF]"
                  }`}
                >
                  Estudo 0{idx + 1}
                </span>
                <span className="block font-display font-bold text-base sm:text-lg leading-snug">
                  {study.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Study Editorial Sheet */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStudy.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            role="tabpanel"
            className="relative overflow-hidden rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] shadow-sm"
          >
            {/* Fio superior FPT 5 Pétalas */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full"
              style={{
                background:
                  "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 54%, #FEA917 76%, #D71765 100%)",
              }}
            />

            <div className="p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Narrative + Hero Metric com Count-Up */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] mb-3">
                  {activeStudy.eyebrow}
                </p>
                <div className="pb-6 mb-6 border-b border-[#EFEAE0] dark:border-[#273043]">
                  <p className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-[#162033] dark:text-white tabular-nums">
                    <AnimatedMetricNumber value={activeStudy.leadMetric} triggerKey={activeStudy.id} />
                  </p>
                  <p className="text-sm font-medium text-[#4A5568] dark:text-slate-300 mt-1.5">
                    {activeStudy.leadMetricCaption}
                  </p>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[#162033] dark:text-white leading-snug mb-3">
                  {activeStudy.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  {activeStudy.summary}
                </p>
              </div>

              {/* Right Empirical Cards com FPT Top Hairline + Barra Visual + Principal Takeaway */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid sm:grid-cols-3 gap-4">
                  {activeStudy.keyStats.map((stat, idx) => {
                    const cardAccent = FPT_CARD_ACCENTS[idx % FPT_CARD_ACCENTS.length];
                    const barWidth = idx === 0 ? "88%" : idx === 1 ? "78%" : "94%";
                    return (
                      <div
                        key={stat.label}
                        className="relative overflow-hidden rounded-2xl bg-[#FAF9F5] dark:bg-[#111726] border border-[#EAE3D7] dark:border-[#252E42] p-4 sm:p-5 flex flex-col justify-between"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-0 inset-x-0 h-1"
                          style={{ backgroundColor: cardAccent }}
                        />
                        <div>
                          <p className="text-lg sm:text-xl font-display font-bold text-[#162033] dark:text-white tabular-nums leading-tight">
                            <AnimatedMetricNumber
                              value={stat.value}
                              triggerKey={`${activeStudy.id}-${idx}`}
                            />
                          </p>
                          <p className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] mt-1.5 mb-2">
                            {stat.label}
                          </p>
                          <div
                            aria-hidden="true"
                            className="h-1.5 w-full rounded-full bg-[#E8E2D5] dark:bg-[#222C40] overflow-hidden mb-3"
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: barWidth }}
                              viewport={{ once: true, amount: 0.3 }}
                              transition={{ duration: 0.75, delay: idx * 0.08 }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: cardAccent }}
                            />
                          </div>
                        </div>
                        <p className="text-xs text-[#4A5568] dark:text-slate-400 leading-relaxed">
                          {stat.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Takeaway for School Leadership */}
                <div className="rounded-2xl bg-[#EFFCFC] dark:bg-[#0B6E75]/15 border border-[#A5E8EC] dark:border-[#0B6E75]/40 p-5 flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF] mb-1">
                      Impacto direto para a gestão escolar
                    </p>
                    <p className="text-sm text-[#162033] dark:text-slate-100 leading-relaxed">
                      {activeStudy.takeawayForPrincipal}
                    </p>
                  </div>
                </div>

                {/* Citation + Independence Transparency */}
                <div className="pt-2 space-y-2 text-xs text-[#5B6475] dark:text-slate-400">
                  <p className="flex items-start gap-2 leading-relaxed">
                    <BookMarked
                      className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0B6E75] dark:text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#162033] dark:text-slate-200">Fonte científica:</strong>{" "}
                      {activeStudy.citation}
                    </span>
                  </p>
                  {activeStudy.complianceNote && (
                    <p className="flex items-start gap-2 leading-relaxed">
                      <Info
                        className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8A5A00] dark:text-[#FFBD0C]"
                        aria-hidden="true"
                      />
                      <span>{activeStudy.complianceNote}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Institutional Track Record Strip — Real Verified FPT Proof Metrics com Count-Up e Detalhes FPT */}
        <div className="mt-12 pt-10 border-t border-[#E4DDD0] dark:border-[#242D3F]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A5A00] dark:text-[#FFBD0C] mb-1">
                Lastro Aplicado no Brasil
              </p>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#162033] dark:text-white">
                Ciência internacional traduzida por quem já pesquisou em escala nacional
              </h3>
            </div>
            <p className="text-xs text-[#4A5568] dark:text-slate-400 max-w-sm">
              Números institucionais consolidados pelo Instituto Felicidade para Todos em escolas,
              municípios e organizações brasileiras.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {VERIFIED_FPT_PROOF_METRICS.map((metric, idx) => {
              const cardAccent = FPT_CARD_ACCENTS[idx % FPT_CARD_ACCENTS.length];
              return (
                <div
                  key={metric.id}
                  className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-5 shadow-xs"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-1"
                    style={{ backgroundColor: cardAccent }}
                  />
                  <p className="text-2xl sm:text-3xl font-display font-bold text-[#162033] dark:text-white tabular-nums">
                    <AnimatedMetricNumber value={metric.value} triggerKey={`fpt-${metric.id}`} />
                  </p>
                  <p className="text-sm font-semibold text-[#0B6E75] dark:text-[#2DD4BF] mt-1">
                    {metric.label}
                  </p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-400 mt-1 leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
