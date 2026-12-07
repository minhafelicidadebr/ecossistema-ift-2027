import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Globe,
  Heart,
  HeartHandshake,
  Info,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import FtProtocolModal from "./FtProtocolModal";
import {
  FT_INFO_TOOLTIPS,
  FT_METHOD_STAGES,
  FT_VITRINE_DESTINATIONS,
  type FtDestinationId,
  type FtMethodStepId,
  type FtModalTabId,
} from "@/lib/warm-prism-home/ftProtocolData";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

function renderDestinationIcon(id: FtDestinationId, className = "w-4 h-4") {
  switch (id) {
    case "mim":
      return <Heart className={className} aria-hidden="true" />;
    case "alguem":
      return <HeartHandshake className={className} aria-hidden="true" />;
    case "nos":
      return <Users className={className} aria-hidden="true" />;
    case "sociedade":
      return <Globe className={className} aria-hidden="true" />;
  }
}

export default function FtRewardsProtocolSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeDestinationId, setActiveDestinationId] = useState<FtDestinationId>("mim");
  const [activeMethodId, setActiveMethodId] = useState<FtMethodStepId>("mensurar");
  const [openInfoId, setOpenInfoId] = useState<string | null>(null);
  const [showHierarchyInfo, setShowHierarchyInfo] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInitialTab, setModalInitialTab] = useState<FtModalTabId>("visao");

  const activeDestination =
    FT_VITRINE_DESTINATIONS.find((item) => item.id === activeDestinationId) ??
    FT_VITRINE_DESTINATIONS[0];
  const activeMethod =
    FT_METHOD_STAGES.find((item) => item.id === activeMethodId) ?? FT_METHOD_STAGES[0];
  const activeInfo = FT_INFO_TOOLTIPS.find((item) => item.id === openInfoId) ?? null;

  const openDossierAt = (tab: FtModalTabId) => {
    setModalInitialTab(tab);
    setModalOpen(true);
  };

  return (
    <section
      id="protocolo-fts"
      aria-labelledby="ft-protocol-heading"
      className="relative overflow-hidden py-16 sm:py-20 bg-[#FFFDF9] dark:bg-[#131926] border-t border-[#E8E2D5] dark:border-[#242D3F]"
    >
      {/* Subtle FPT 5-Petal Top Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-65"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #D71765 18%, #FEA917 38%, #FFBD0C 50%, #4EAD2B 68%, #00C2CB 84%, transparent 100%)",
        }}
      />

      {/* Delicate Warm Prism Daylight Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[320px] opacity-35 dark:opacity-15"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 189, 12, 0.28) 0%, rgba(0, 194, 203, 0.14) 48%, transparent 74%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Editorial Split: Neurolearning Value Narrative + 3 Interactive (i) Epistemic Anchors */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-3.5">
            <p className="text-xs sm:text-sm font-medium text-[#4A5568] dark:text-slate-300">
              <span>Protocolo Metodológico Registrado</span>
              <span aria-hidden="true"> · </span>
              <span className="text-[#0B6E75] dark:text-[#2DD4BF] font-semibold">
                Letramento em Ciência da Felicidade
              </span>
            </p>

            <h2
              id="ft-protocol-heading"
              className="font-editorial text-[clamp(1.85rem,3.1vw,2.6rem)] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.12] [text-wrap:balance]"
            >
              Recompensas éticas para educar o cuidado em uma cultura que raramente o estimula.
            </h2>

            <p className="text-sm sm:text-[15.5px] text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl">
              Nos aplicativos do Instituto Felicidade para Todos e no ecossistema VitalOS, os{" "}
              <strong className="text-[#162033] dark:text-white">FTs (Felicidade para Todos)</strong>{" "}
              são pontos de reconhecimento e participação que conectam aprendizagem científica a
              escolhas reais na{" "}
              <strong className="text-[#162033] dark:text-white">Vitrine do Bem Comum</strong> —
              estimulando cuidado pessoal, generosidade e cooperação sem competição individual
              excessiva.
            </p>
          </div>

          {/* Right Frameless Hairline Column: 3 Interactive (i) Micro-Disclosures */}
          <div className="lg:col-span-5 pt-5 border-t border-[#E6DFD0] dark:border-[#242D3F] lg:pt-0 lg:border-t-0 lg:border-l lg:pl-8 space-y-3">
            <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
              Toque no ícone{" "}
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-[#0B6E75] text-[#0B6E75] dark:border-[#2DD4BF] dark:text-[#2DD4BF] text-[10px] font-bold align-middle mx-0.5">
                i
              </span>{" "}
              para compreender os princípios científicos:
            </p>

            <div className="divide-y divide-[#ECE6DA] dark:divide-[#242D3F]">
              {FT_INFO_TOOLTIPS.map((item) => {
                const isExpanded = openInfoId === item.id;
                return (
                  <div key={item.id} className="py-2.5 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => setOpenInfoId(isExpanded ? null : item.id)}
                      aria-expanded={isExpanded}
                      data-testid={`ft-info-trigger-${item.id}`}
                      className="w-full flex items-center justify-between gap-3 text-left group cursor-pointer focus-visible:outline-none"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#162033] dark:text-white group-hover:text-[#0B6E75] dark:group-hover:text-[#2DD4BF] transition-colors">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#64748B] dark:text-slate-400">
                          {item.shortTag}
                        </p>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isExpanded
                            ? "bg-[#162033] border-[#162033] text-white dark:bg-white dark:border-white dark:text-[#162033]"
                            : "bg-white dark:bg-[#172033] border-[#DCD3C2] dark:border-[#2D3B56] text-[#0B6E75] dark:text-[#2DD4BF] group-hover:border-[#0B6E75]"
                        }`}
                        aria-hidden="true"
                      >
                        <Info className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && activeInfo && (
                        <motion.div
                          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2.5 pb-1 space-y-2 text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                            <p>{activeInfo.explanation}</p>
                            <p className="text-[#162033] dark:text-slate-200 font-medium">
                              {activeInfo.neuroInsight}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                openDossierAt(
                                  item.id === "rigor-e-limites"
                                    ? "ciencia"
                                    : item.id === "autonomia-sem-ranking"
                                      ? "governanca"
                                      : "visao",
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer pt-0.5"
                            >
                              <span>Aprofundar no protocolo completo</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Interactive Stage: 4 Destinations of Vitrine do Bem Comum + 4-Step Method Rail */}
        <div className="rounded-[22px] bg-[#FAF9F5] dark:bg-[#161E2F] border border-[#E6DFD0] dark:border-[#263248] overflow-hidden shadow-[0_20px_50px_-30px_rgba(22,32,51,0.18)]">
          {/* Top Bar: Vitrine Title + 4 Horizontal Destination Switcher (Non-Hierarchical) */}
          <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#EAE3D5] dark:border-[#243044] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <p className="font-editorial text-base sm:text-lg font-semibold text-[#162033] dark:text-white">
                  Vitrine do Bem Comum · Quatro Destinos
                </p>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowHierarchyInfo((prev) => !prev)}
                  aria-expanded={showHierarchyInfo}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Liberdade de escolha · Sem hierarquia moral</span>
                </button>
              </div>
            </div>

            {/* Inline Disclosure for Non-Hierarchy Rule */}
            <AnimatePresence initial={false}>
              {showHierarchyInfo && (
                <motion.p
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.18 }}
                  className="overflow-hidden text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed pb-1"
                >
                  Nenhum destino vale moralmente mais do que o outro. Cuidar de si, oferecer a
                  alguém, construir com o grupo ou apoiar a sociedade são escolhas igualmente
                  legítimas — sem descontos automáticos, culpa ou exposição pública.
                </motion.p>
              )}
            </AnimatePresence>

            {/* 4 Interactive Destination Tabs */}
            <div
              role="tablist"
              aria-label="Explorar os quatro destinos da Vitrine do Bem Comum"
              className="grid grid-cols-2 lg:grid-cols-4 gap-2"
            >
              {FT_VITRINE_DESTINATIONS.map((dest) => {
                const isSelected = dest.id === activeDestination.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-testid={`ft-destination-tab-${dest.id}`}
                    onClick={() => setActiveDestinationId(dest.id)}
                    className={`relative text-left rounded-xl px-3.5 py-3 border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] ${
                      isSelected
                        ? "bg-white dark:bg-[#1E283D] border-[#162033] dark:border-slate-400 shadow-xs"
                        : "bg-[#FFFDF9] dark:bg-[#131A29] border-[#E6DFD0] dark:border-[#243044] hover:border-[#C9BFA9] dark:hover:border-slate-600"
                    }`}
                  >
                    <span
                      className="block h-[3px] w-7 rounded-full mb-2 transition-all"
                      style={{
                        backgroundColor: dest.petal.hex,
                        width: isSelected ? "2.5rem" : "1.5rem",
                      }}
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-2">
                      <span style={{ color: dest.petal.inkHex }} className="dark:text-slate-200">
                        {renderDestinationIcon(dest.id, "w-4 h-4")}
                      </span>
                      <span className="font-editorial text-sm sm:text-[15px] font-semibold text-[#162033] dark:text-white leading-tight">
                        {dest.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Destination Learning Panel (Compact 2-Col Reading View) */}
          <div className="px-5 sm:px-7 py-5 bg-white dark:bg-[#141C2B]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDestination.id}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-7 space-y-2.5">
                  <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                    <span className="font-mono tabular-nums">{activeDestination.index}.</span>{" "}
                    {activeDestination.subtitle}
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-[#162033] dark:text-slate-100 leading-relaxed">
                    {activeDestination.summary}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    <strong className="text-[#0B6E75] dark:text-[#2DD4BF]">
                      Por que funciona na neuroaprendizagem:
                    </strong>{" "}
                    {activeDestination.neurolearningWhy}
                  </p>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#EFEAE0] dark:lg:border-[#243044] lg:pl-6 space-y-2.5">
                  <ul className="space-y-1.5 text-xs text-[#162033] dark:text-slate-200">
                    {activeDestination.exampleActions.map((example) => (
                      <li key={example} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: activeDestination.petal.inkHex }}
                          aria-hidden="true"
                        />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-2 border-t border-[#EFEAE0] dark:border-[#243044] text-[11.5px] text-[#64748B] dark:text-slate-400 leading-relaxed flex items-start gap-1.5">
                    <ShieldCheck
                      className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0B6E75] dark:text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    <span>{activeDestination.ethicalRule}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Integrated 4-Step Method Strip: Mensurar → Educar → Transformar → Evoluir */}
          <div className="px-5 sm:px-7 py-4 bg-[#FAF9F5] dark:bg-[#161E2F] border-t border-[#EAE3D5] dark:border-[#243044] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#162033] dark:text-slate-200">
                Conexão com o método científico aplicado:
              </p>
              <div
                role="tablist"
                aria-label="Etapas do método Mensurar, Educar, Transformar e Evoluir"
                className="flex flex-wrap items-center gap-1.5"
              >
                {FT_METHOD_STAGES.map((stage, idx) => {
                  const isActive = stage.id === activeMethod.id;
                  return (
                    <div key={stage.id} className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        data-testid={`ft-method-step-${stage.id}`}
                        onClick={() => setActiveMethodId(stage.id)}
                        className={`min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? "bg-[#162033] text-white dark:bg-white dark:text-[#162033]"
                            : "bg-white dark:bg-[#1D273B] text-[#4A5568] dark:text-slate-300 border border-[#E4DDD0] dark:border-[#2A3750] hover:text-[#162033] dark:hover:text-white"
                        }`}
                      >
                        <span className="font-mono text-[10px] opacity-75 mr-1">
                          {stage.stepNumber}
                        </span>
                        {stage.title}
                      </button>
                      {idx < FT_METHOD_STAGES.length - 1 && (
                        <ArrowRight
                          className="w-3 h-3 text-[#94A3B8] hidden sm:inline"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs text-[#4A5568] dark:text-slate-300 pt-2 border-t border-[#ECE6DA] dark:border-[#232F44]">
              <p className="leading-relaxed">
                <strong className="text-[#162033] dark:text-white">{activeMethod.title}:</strong>{" "}
                {activeMethod.ftConnection}
              </p>
              <p className="text-[#0B6E75] dark:text-[#2DD4BF] font-medium shrink-0 md:text-right">
                Salvaguarda: {activeMethod.guardrail}
              </p>
            </div>
          </div>
        </div>

        {/* Action & Public Registry Footer Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-testid="open-ft-protocol-modal"
              onClick={() => openDossierAt("visao")}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shadow-sm cursor-pointer"
            >
              <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
              <span>Abrir Protocolo Metodológico Completo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                openGlobalAlegriaChat({
                  studioTab: "mentoria",
                  prompt:
                    "Explique de forma prática e científica como funciona o protocolo de FTs (Felicidade para Todos) e os quatro destinos da Vitrine do Bem Comum.",
                })
              }
              className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#172033] border border-[#E2DACB] dark:border-[#2A3750] hover:border-[#0B6E75] text-xs sm:text-sm font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>Perguntar à Sra. AlegrIA</span>
            </button>
          </div>

          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Registro aberto · Evidência, interpretação, piloto e operação claramente separados
          </p>
        </div>
      </div>

      {/* Spacious 5-Chapter Instructional Design Protocol Modal */}
      <FtProtocolModal
        isOpen={modalOpen}
        initialTab={modalInitialTab}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
