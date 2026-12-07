import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  ExternalLink,
  MapPin,
  MessageSquare,
} from "lucide-react";
import HeroAmbientPrismBackdrop from "./HeroAmbientPrismBackdrop";
import ProjectBrandStage from "./ProjectBrandStage";
import ProjectInstructionalModal from "./ProjectInstructionalModal";
import ProjectsTestimonialSlider from "./ProjectsTestimonialSlider";
import {
  COMPLETED_PROJECTS,
  FEATURED_PROJECTS,
  type ShowcaseProjectItem,
} from "@/lib/warm-prism-home/featuredProjectsData";
import { VERIFIED_FPT_PROOF_METRICS } from "@/lib/warm-prism-home/knowledgeTreeEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

type ProjectsTabId = "destaques" | "realizados";

export default function ProjectsShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ProjectsTabId>("destaques");
  const [selectedProject, setSelectedProject] = useState<ShowcaseProjectItem | null>(null);

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-section-heading"
      className="relative overflow-hidden py-16 sm:py-24 bg-[#FAF9F5] dark:bg-[#111622] border-t border-[#E8E2D5] dark:border-[#242D3F]"
    >
      {/* Subtle Visual Link to Band 1 Hero: Soft Warm Prism FPT 5-Petal Ambient Lines */}
      <div className="pointer-events-none absolute inset-0 opacity-65" aria-hidden="true">
        <HeroAmbientPrismBackdrop variant="hero" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Top Editorial Split: Section Heading + Compact Elegant Hollywood-Lit Banner Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-3.5">
            <p className="text-xs sm:text-sm font-medium text-[#4A5568] dark:text-slate-300">
              <span>Instituto Felicidade para Todos</span>
              <span aria-hidden="true"> · </span>
              <span className="text-[#0B6E75] dark:text-[#2DD4BF] font-semibold">
                Inovação aplicada & marcos históricos
              </span>
            </p>

            <h2
              id="projetos-section-heading"
              className="font-editorial text-[clamp(1.95rem,3.4vw,2.9rem)] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.1] [text-wrap:balance]"
            >
              Projetos em destaque e marcos que transformam ecossistemas humanos.
            </h2>

            <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl">
              Explore as plataformas de inovação em destaque e conheça as pesquisas e conferências
              pioneiras realizadas pelo Instituto em todo o Brasil.
            </p>

            {/* Interactive Touch Segmented Switcher (Destaques <-> Realizados) */}
            <div className="pt-2">
              <div
                role="tablist"
                aria-label="Alternar entre Projetos em Destaque e Projetos Realizados"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFECE3] dark:bg-[#192235] border border-[#E2DACB] dark:border-[#28344B]"
              >
                <button
                  type="button"
                  role="tab"
                  data-testid="projects-tab-destaques"
                  aria-selected={activeTab === "destaques"}
                  onClick={() => setActiveTab("destaques")}
                  className={`min-h-[42px] px-4 sm:px-5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === "destaques"
                      ? "bg-[#162033] text-white dark:bg-white dark:text-[#162033] shadow-sm"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  Projetos em Destaque
                </button>
                <button
                  type="button"
                  role="tab"
                  data-testid="projects-tab-realizados"
                  aria-selected={activeTab === "realizados"}
                  onClick={() => setActiveTab("realizados")}
                  className={`min-h-[42px] px-4 sm:px-5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === "realizados"
                      ? "bg-[#162033] text-white dark:bg-white dark:text-[#162033] shadow-sm"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  Projetos Realizados
                </button>
              </div>
            </div>
          </div>

          {/* Compact Luminous Editorial Testimonial Slider (4 Authentic Institutional Voices) */}
          <div className="lg:col-span-5">
            <ProjectsTestimonialSlider />
          </div>
        </div>

        {/* Dynamic Tab Content Stage */}
        <AnimatePresence mode="wait">
          {activeTab === "destaques" ? (
            <motion.div
              key="tab-destaques"
              id="projetos-destaque"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {FEATURED_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  data-testid={`featured-project-card-${project.id}`}
                  className="group relative rounded-[22px] overflow-hidden bg-[#FFFDF9] dark:bg-[#161E2F] border border-[#E6DFD0] dark:border-[#263248] hover:border-[#CFC5B2] dark:hover:border-slate-600 transition-colors flex flex-col justify-between shadow-[0_20px_48px_-28px_rgba(22,32,51,0.18)]"
                >
                  <div>
                    {/* Minimalist Brand Identity Stage (Official VitalOS Dark Green / Bespoke Game da Felicidade Logo) */}
                    <ProjectBrandStage
                      projectId={project.id}
                      index={project.index}
                      shortTagline={project.shortTagline}
                      externalDomainLabel={project.externalDomainLabel}
                      variant="card"
                    />

                    {/* Neuromarketing Self-Conversion Body */}
                    <div className="p-6 sm:p-7 space-y-4">
                      <h3 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#162033] dark:text-white tracking-tight leading-tight">
                        {project.name}
                      </h3>
                      <p className="font-editorial text-base sm:text-[18px] font-medium text-[#1F2D45] dark:text-slate-100 leading-snug">
                        {project.conversionLead}
                      </p>

                      <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {project.cardSummary}
                      </p>

                      {/* Clean Unboxed Metadata Line (Zero Pill Clutter) */}
                      <p className="pt-2 border-t border-[#EFEAE0] dark:border-[#243044] text-xs font-medium text-[#64748B] dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                        {project.keyHighlights.map((item, idx) => (
                          <span key={item} className="inline-flex items-center gap-2">
                            {idx > 0 && <span aria-hidden="true">·</span>}
                            <span>{item}</span>
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      data-testid={`project-saiba-mais-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Saiba mais</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-2 text-xs sm:text-sm font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <span>Visitar {project.externalDomainLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="tab-realizados"
              id="projetos-realizados"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              {/* 3 Historical FPT Milestone Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {COMPLETED_PROJECTS.map((project) => (
                  <article
                    key={project.id}
                    data-testid={`completed-project-card-${project.id}`}
                    className="group rounded-[22px] overflow-hidden bg-[#FFFDF9] dark:bg-[#161E2F] border border-[#E6DFD0] dark:border-[#263248] hover:border-[#CFC5B2] dark:hover:border-slate-600 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/9] bg-[#162033] overflow-hidden">
                        <img
                          src={project.imageSrc}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#101826]/75 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <span
                          className="absolute top-0 inset-x-0 h-[3px]"
                          style={{ backgroundColor: project.petal.hex }}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="p-6 space-y-3">
                        <p className="text-xs text-[#64748B] dark:text-slate-400">
                          <span className="font-mono tabular-nums">{project.index}.</span>
                          <span aria-hidden="true"> · </span>
                          <span>Projeto Realizado FPT</span>
                        </p>

                        <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white leading-snug">
                          {project.name}
                        </h3>

                        <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          {project.cardSummary}
                        </p>

                        <p className="pt-2 border-t border-[#EFEAE0] dark:border-[#243044] text-xs font-medium text-[#64748B] dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                          {project.keyHighlights.map((item, idx) => (
                            <span key={item} className="inline-flex items-center gap-2">
                              {idx > 0 && <span aria-hidden="true">·</span>}
                              <span>{item}</span>
                            </span>
                          ))}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-1">
                      <button
                        type="button"
                        data-testid={`project-saiba-mais-${project.id}`}
                        onClick={() => setSelectedProject(project)}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FAF8F2] dark:bg-[#1E293E] border border-[#DFD7C8] dark:border-slate-700 hover:border-[#162033] dark:hover:border-white text-[#162033] dark:text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Saiba mais · Ver dossiê</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Integrated Institutional Footprint Strip — Instituto Felicidade para Todos */}
              <div className="rounded-[22px] bg-[#FFFDF9] dark:bg-[#151D2E] border border-[#E6DFD0] dark:border-[#263248] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#EFEAE0] dark:border-[#243044]">
                  <div className="space-y-1.5 max-w-2xl">
                    <p className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                      Instituto Felicidade para Todos · Brasília & Ecossistema Nacional
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
                      Ciência brasileira aplicada em escala histórica de impacto humano e socioambiental.
                    </h3>
                    <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      Com sede no Impact HUB Brasília (Asa Norte) e articulação da Rede de Pesquisa
                      Científica da Felicidade (RPCF), unimos rigor acadêmico, tecnologia aberta e
                      atuação territorial para cidades, escolas, empresas e comunidades.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        openGlobalAlegriaChat({
                          studioTab: "facilitador",
                          facilitatorTopic: "Consultoria / Mentoria FPT",
                        })
                      }
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Agendar Atendimento Presencial</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openGlobalAlegriaChat({
                          prompt:
                            "Apresente os números oficiais, pesquisas e projetos realizados pelo Instituto Felicidade para Todos.",
                        })
                      }
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#1B253A] border border-[#DDD5C5] dark:border-slate-700 hover:border-[#0B6E75] text-[#162033] dark:text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                      <span>Perguntar à Sra. AlegrIA</span>
                    </button>
                  </div>
                </div>

                {/* Audited Numbers Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {VERIFIED_FPT_PROOF_METRICS.map((metric) => (
                    <div key={metric.id} className="space-y-1">
                      <p className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums text-[#162033] dark:text-white">
                        {metric.value}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#162033] dark:text-slate-100">
                        {metric.label}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400">
                        {metric.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-[#64748B] dark:text-slate-400 flex items-center gap-1.5 pt-2 border-t border-[#EFEAE0] dark:border-[#243044]">
                  <MapPin className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
                  <span>
                    Impact HUB Brasília (Asa Norte) · Atendimento presencial em Brasília e projetos
                    presenciais em todo o Brasil.
                  </span>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Premium Learning-Science Modal */}
      <ProjectInstructionalModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
