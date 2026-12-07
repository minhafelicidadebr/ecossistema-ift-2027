import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Compass,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import type { ProjectIconKey, ShowcaseProjectItem } from "@/lib/warm-prism-home/featuredProjectsData";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import ProjectBrandStage from "./ProjectBrandStage";

interface ProjectInstructionalModalProps {
  project: ShowcaseProjectItem | null;
  onClose: () => void;
}

function renderProjectIcon(iconKey: ProjectIconKey, className = "w-4 h-4") {
  switch (iconKey) {
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "graduation":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "target":
      return <Target className={className} aria-hidden="true" />;
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}

export default function ProjectInstructionalModal({
  project,
  onClose,
}: ProjectInstructionalModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const handleAskAlegria = () => {
    if (!project) return;
    const prompt = project.alegriaPrompt;
    onClose();
    openGlobalAlegriaChat({ prompt, studioTab: "mentoria" });
  };

  const handleSchedulePresencial = () => {
    if (!project) return;
    const topic = project.attendanceTopic;
    onClose();
    openGlobalAlegriaChat({
      studioTab: "facilitador",
      facilitatorTopic: topic,
    });
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-instructional-modal-title"
          data-testid="project-instructional-modal"
        >
          {/* Scrim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B1220]/60 backdrop-blur-[4px]"
            aria-hidden="true"
          />

          {/* Wide Editorial Learning-Science Container (Zero Nested Cards, Hairline Structure) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-[24px] overflow-hidden bg-[#FFFDF9] dark:bg-[#131A29] text-[#162033] dark:text-[#F6F2EB] border border-[#E5DEC9] dark:border-[#263248] shadow-[0_34px_96px_-24px_rgba(11,18,32,0.52)]"
          >
            {/* Brand Stage Header (Featured) or Hollywood-Lit Cinema Header (Completed) */}
            <div className="relative h-48 sm:h-56 shrink-0 bg-[#121A2B] overflow-hidden">
              {project.category === "destaque" ? (
                <ProjectBrandStage
                  projectId={project.id}
                  index={project.index}
                  shortTagline={project.shortTagline}
                  externalDomainLabel={project.externalDomainLabel}
                  variant="modal"
                />
              ) : (
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              )}
              <div
                className={`absolute inset-0 ${
                  project.category === "destaque"
                    ? "bg-gradient-to-t from-[#07151C]/90 via-[#07151C]/25 to-transparent"
                    : "bg-gradient-to-t from-[#0D1624]/90 via-[#0D1624]/50 to-[#0D1624]/25"
                }`}
                aria-hidden="true"
              />

              {/* Top Close Control */}
              <button
                type="button"
                data-testid="project-modal-close"
                onClick={onClose}
                aria-label="Fechar dossiê do projeto"
                className="absolute top-3.5 right-3.5 z-10 min-h-[40px] px-3.5 rounded-xl bg-[#0D1624]/80 hover:bg-[#162033] text-white border border-white/20 backdrop-blur-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Fechar</span>
              </button>

              {/* Editorial Header Copy */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white space-y-1.5">
                <p className="text-xs font-medium text-white/85 flex items-center gap-2">
                  <span
                    className="w-6 h-[2.5px] rounded-full shrink-0"
                    style={{ backgroundColor: project.petal.hex }}
                    aria-hidden="true"
                  />
                  <span>{project.kicker}</span>
                </p>
                <h3
                  id="project-instructional-modal-title"
                  className="font-editorial text-2xl sm:text-[30px] font-semibold tracking-tight leading-tight [text-wrap:balance]"
                >
                  {project.modalHeadline}
                </h3>
                <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
                  {project.modalSubtitle}
                </p>
              </div>

              {/* Signature 3px FPT 5-Petal Hairline */}
              <div
                className="absolute inset-x-0 bottom-0 h-[3px]"
                style={{
                  background:
                    "linear-gradient(90deg, #D71765 0%, #FEA917 26%, #FFBD0C 50%, #4EAD2B 74%, #00C2CB 100%)",
                }}
                aria-hidden="true"
              />
            </div>

            {/* Scrollable Learning-Science Information Architecture (4 Clean Hairline-Separated Blocks) */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-7 space-y-7">
              {/* BLOCK 01: Neuromarketing Framing (Challenge -> Scientific Breakthrough) */}
              <section aria-label="Diagnóstico e proposta de valor" className="space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                  {renderProjectIcon(project.iconKey, "w-4 h-4 shrink-0")}
                  <span>01. Diagnóstico & Proposta de Valor</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                  <div className="space-y-1.5">
                    <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                      {project.challengeTitle}
                    </h4>
                    <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {project.challengeCopy}
                    </p>
                  </div>
                  <div className="space-y-1.5 md:pl-6 md:border-l md:border-[#E6DFD0] md:dark:border-[#263248]">
                    <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                      {project.breakthroughTitle}
                    </h4>
                    <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {project.breakthroughCopy}
                    </p>
                  </div>
                </div>
              </section>

              <hr className="border-[#E6DFD0] dark:border-[#243044]" />

              {/* BLOCK 02: Learning-Science Step Architecture (01 -> 02 -> 03 -> 04 with Hairline Flow) */}
              <section aria-label="Arquitetura de funcionamento" className="space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                  <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>02. Arquitetura de Funcionamento (Passo a Passo)</span>
                </div>

                <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-1">
                  {project.architectureSteps.map((step) => (
                    <li
                      key={step.step}
                      className="relative pt-3.5 border-t border-[#DFD7C8] dark:border-[#2A364C] space-y-1.5"
                    >
                      <span
                        className="absolute -top-[2px] left-0 h-[3px] w-8 rounded-full"
                        style={{ backgroundColor: project.petal.hex }}
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs font-semibold text-[#64748B] dark:text-slate-400 tabular-nums">
                        Etapa {step.step}
                      </p>
                      <h5 className="text-sm font-semibold text-[#162033] dark:text-white leading-snug">
                        {step.title}
                      </h5>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <hr className="border-[#E6DFD0] dark:border-[#243044]" />

              {/* BLOCK 03: Evidence Metrics (Tabular Numerals) + Scientific Anchors */}
              <section aria-label="Evidências e base científica" className="space-y-5">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>03. Evidências, Indicadores & Rigor Científico</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {project.proofMetrics.map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <p
                        className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight"
                        style={{ color: project.petal.inkHex }}
                      >
                        <span className="dark:text-white">{metric.value}</span>
                      </p>
                      <p className="text-sm font-semibold text-[#162033] dark:text-white">
                        {metric.label}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                        {metric.context}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-[#EFEAE0] dark:border-[#222D40]">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#162033] dark:text-white">
                      Resultados & Entregas Concretas
                    </p>
                    <ul className="space-y-2">
                      {project.outcomes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5 text-[#0B6E75] dark:text-[#2DD4BF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#162033] dark:text-white">
                      Âncoras Metodológicas & Científicas
                    </p>
                    <ul className="space-y-2">
                      {project.scientificAnchors.map((anchor) => (
                        <li
                          key={anchor}
                          className="text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed pb-2 border-b border-[#F1ECE2] dark:border-[#202B3D] last:border-b-0 last:pb-0"
                        >
                          {anchor}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            {/* BLOCK 04: Executive Conversion Footer Bar */}
            <div className="px-5 sm:px-8 py-4 bg-[#FAF8F2] dark:bg-[#0F1522] border-t border-[#E6DFD0] dark:border-[#243044] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.externalUrl ? (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shadow-sm"
                  >
                    <span>Acessar {project.name}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleSchedulePresencial}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shadow-sm cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Solicitar apresentação do projeto</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleAskAlegria}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#192338] border border-[#DDD5C5] dark:border-slate-700 hover:border-[#0B6E75] text-[#162033] dark:text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Aprofundar com a Sra. AlegrIA</span>
                </button>
              </div>

              {project.externalUrl && (
                <button
                  type="button"
                  onClick={handleSchedulePresencial}
                  className="min-h-[40px] px-2 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>Agendar Atendimento Presencial</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
