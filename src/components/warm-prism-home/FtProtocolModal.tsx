import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Compass,
  Globe,
  Heart,
  HeartHandshake,
  Info,
  Layers,
  MessageSquare,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  XCircle,
} from "lucide-react";
import {
  FT_EPISTEMIC_LAYERS,
  FT_GOVERNANCE_RULES,
  FT_IS_VS_IS_NOT,
  FT_METHOD_STAGES,
  FT_VITRINE_DESTINATIONS,
  type FtDestinationId,
  type FtModalTabId,
} from "@/lib/warm-prism-home/ftProtocolData";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

interface FtProtocolModalProps {
  isOpen: boolean;
  initialTab?: FtModalTabId;
  onClose: () => void;
}

const MODAL_TABS: readonly { id: FtModalTabId; label: string }[] = [
  { id: "visao", label: "Visão & Neuroaprendizagem" },
  { id: "destinos", label: "Vitrine: 4 Destinos" },
  { id: "metodo", label: "Método (4 Etapas)" },
  { id: "ciencia", label: "Rigor Científico" },
  { id: "governanca", label: "Governança & Equidade" },
] as const;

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

export default function FtProtocolModal({
  isOpen,
  initialTab = "visao",
  onClose,
}: FtProtocolModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<FtModalTabId>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  const handleAskAlegria = () => {
    onClose();
    openGlobalAlegriaChat({
      studioTab: "mentoria",
      prompt:
        "Explique como funciona o Protocolo de FTs (Felicidade para Todos) e a Vitrine do Bem Comum nos aplicativos do Instituto, e como minha organização ou escola pode aplicar com segurança ética.",
    });
  };

  const handleScheduleMeeting = () => {
    onClose();
    openGlobalAlegriaChat({
      studioTab: "facilitador",
      facilitatorTopic: "Protocolo FTs & Vitrine do Bem Comum",
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ft-protocol-modal-title"
          data-testid="ft-protocol-modal"
        >
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B1220]/65 backdrop-blur-[4px]"
            aria-hidden="true"
          />

          {/* Wide Instructional-Design Dossier Container */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-[24px] overflow-hidden bg-[#FFFDF9] dark:bg-[#131A29] text-[#162033] dark:text-[#F6F2EB] border border-[#E5DEC9] dark:border-[#263248] shadow-[0_34px_96px_-24px_rgba(11,18,32,0.55)]"
          >
            {/* Top 3px FPT 5-Petal Hairline */}
            <div
              aria-hidden="true"
              className="h-[3px] w-full shrink-0"
              style={{
                background:
                  "linear-gradient(90deg, #D71765 0%, #FEA917 26%, #FFBD0C 50%, #4EAD2B 74%, #00C2CB 100%)",
              }}
            />

            {/* Header Band */}
            <div className="px-5 sm:px-8 pt-5 sm:pt-6 pb-4 bg-[#FAF8F2] dark:bg-[#172033] border-b border-[#E8E2D5] dark:border-[#253147] shrink-0">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                    Registro Metodológico Público · Ecossistema Felicidade para Todos &amp; VitalOS
                  </p>
                  <h2
                    id="ft-protocol-modal-title"
                    className="font-editorial text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-tight text-[#162033] dark:text-white leading-tight"
                  >
                    Protocolo dos FTs e da Vitrine do Bem Comum
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 max-w-3xl leading-relaxed">
                    Arquitetura de letramento em Ciência da Felicidade que conecta cuidado pessoal,
                    generosidade, cooperação e contribuição social — com rigor epistêmico, autonomia
                    e governança transparente.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar dossiê metodológico"
                  className="w-10 h-10 rounded-xl bg-white dark:bg-[#1E293E] border border-[#E2DACB] dark:border-[#2C3A54] text-[#162033] dark:text-slate-100 hover:border-[#162033] dark:hover:border-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Instructional Chapter Tabs */}
              <div
                role="tablist"
                aria-label="Capítulos do Protocolo Metodológico FTs"
                className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-0.5"
              >
                {MODAL_TABS.map((tab, idx) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                        isActive
                          ? "bg-[#162033] text-white dark:bg-white dark:text-[#162033]"
                          : "bg-white/80 dark:bg-[#121927] text-[#4A5568] dark:text-slate-300 border border-[#E5DEC9] dark:border-[#263248] hover:text-[#162033] dark:hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-75">0{idx + 1}</span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Instructional Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6">
              <AnimatePresence mode="wait">
                {activeTab === "visao" && (
                  <motion.div
                    key="tab-visao"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-6"
                  >
                    {/* Cultural Context + Neurolearning Rationale */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 border-b border-[#EFEAE0] dark:border-[#243044]">
                      <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                          <span>Por que precisamos de letramento em Ciência da Felicidade?</span>
                        </div>
                        <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
                          Nossa cultura premia urgência e competição individual — raramente ensina a
                          cuidar, cooperar e florescer.
                        </h3>
                        <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          Grande parte dos ambientes escolares, corporativos e urbanos oferece
                          estímulo imediato para pressa, cobrança e comparação, mas quase nenhum
                          feedback positivo para pausas conscientes, aprendizagem contínua, empatia
                          ou contribuição comunitária.
                        </p>
                        <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          Nos aplicativos do Instituto Felicidade para Todos e no ecossistema
                          VitalOS, os <strong className="text-[#162033] dark:text-white">FTs</strong>{" "}
                          funcionam como uma ponte educativa: tornam visível o valor dessas práticas
                          cotidianas e oferecem escolhas reais na{" "}
                          <strong className="text-[#162033] dark:text-white">
                            Vitrine do Bem Comum
                          </strong>{" "}
                          — preservando sempre a liberdade e a autonomia de quem participa.
                        </p>
                      </div>

                      <div className="lg:col-span-5 lg:border-l lg:border-[#EFEAE0] dark:lg:border-[#243044] lg:pl-6 space-y-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#162033] dark:text-slate-200">
                          <Sparkles className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                          <span>Princípio de Neuroaprendizagem Aplicada</span>
                        </div>
                        <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          O cérebro consolida novos repertórios quando combina{" "}
                          <strong className="text-[#162033] dark:text-white">
                            clareza conceitual
                          </strong>
                          ,{" "}
                          <strong className="text-[#162033] dark:text-white">
                            prática acessível
                          </strong>
                          ,{" "}
                          <strong className="text-[#162033] dark:text-white">
                            reconhecimento não punitivo
                          </strong>{" "}
                          e{" "}
                          <strong className="text-[#162033] dark:text-white">
                            escolha autônoma
                          </strong>
                          .
                        </p>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed pt-3 border-t border-[#EFEAE0] dark:border-[#243044]">
                          Proposta de valor institucional: democratizar o bem-estar baseado em
                          evidências com transparência radical — educando cidadãos, escolas,
                          empresas e governos sem jamais transformar saúde emocional em jogo de
                          vaidade ou placar moral.
                        </p>
                      </div>
                    </div>

                    {/* Crisp 2-Column Truth Table: What FTs ARE vs What FTs ARE NOT */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <p className="text-xs font-semibold text-[#15803D] dark:text-[#4ADE80] flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>O que os FTs SÃO</span>
                        </p>
                        <ul className="divide-y divide-[#EFEAE0] dark:divide-[#243044]">
                          {FT_IS_VS_IS_NOT.is.map((item) => (
                            <li
                              key={item}
                              className="py-2.5 text-sm text-[#162033] dark:text-slate-200 leading-relaxed"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 md:border-l md:border-[#EFEAE0] dark:md:border-[#243044] md:pl-6">
                        <p className="text-xs font-semibold text-[#BE123C] dark:text-[#FB7185] flex items-center gap-2">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>O que os FTs NÃO são</span>
                        </p>
                        <ul className="divide-y divide-[#EFEAE0] dark:divide-[#243044]">
                          {FT_IS_VS_IS_NOT.isNot.map((item) => (
                            <li
                              key={item}
                              className="py-2.5 text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "destinos" && (
                  <motion.div
                    key="tab-destinos"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFEAE0] dark:border-[#243044]">
                      <div>
                        <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
                          Os Quatro Destinos da Vitrine do Bem Comum
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 mt-1">
                          Organizados horizontalmente e sem hierarquia de valor moral: a escolha é
                          sempre livre e respeitada.
                        </p>
                      </div>
                      <p className="text-xs font-medium text-[#0B6E75] dark:text-[#2DD4BF] shrink-0">
                        Transparência de custo, financiador e entrega
                      </p>
                    </div>

                    <div className="divide-y divide-[#EFEAE0] dark:divide-[#243044]">
                      {FT_VITRINE_DESTINATIONS.map((dest) => (
                        <div
                          key={dest.id}
                          className="py-5 first:pt-1 last:pb-1 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
                        >
                          <div className="lg:col-span-4 space-y-1.5">
                            <div className="flex items-center gap-2.5">
                              <span
                                className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                                style={{
                                  backgroundColor: `${dest.petal.hex}1A`,
                                  color: dest.petal.inkHex,
                                }}
                              >
                                {renderDestinationIcon(dest.id)}
                              </span>
                              <div>
                                <p className="text-[11px] font-mono tabular-nums text-[#64748B] dark:text-slate-400">
                                  Destino {dest.index}
                                </p>
                                <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-tight">
                                  {dest.title}
                                </h4>
                              </div>
                            </div>
                            <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed pt-1">
                              {dest.subtitle}
                            </p>
                          </div>

                          <div className="lg:col-span-5 space-y-2">
                            <p className="text-sm text-[#162033] dark:text-slate-100 leading-relaxed">
                              {dest.summary}
                            </p>
                            <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                              <strong className="text-[#162033] dark:text-white">
                                Neuroaprendizagem:
                              </strong>{" "}
                              {dest.neurolearningWhy}
                            </p>
                          </div>

                          <div className="lg:col-span-3 space-y-1.5 text-xs text-[#64748B] dark:text-slate-400 lg:border-l lg:border-[#EFEAE0] dark:lg:border-[#243044] lg:pl-4">
                            <p className="font-semibold text-[#162033] dark:text-slate-200">
                              Regra ética &amp; transparência
                            </p>
                            <p className="leading-relaxed">{dest.ethicalRule}</p>
                            <p className="leading-relaxed pt-1">{dest.transparencyNote}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "metodo" && (
                  <motion.div
                    key="tab-metodo"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-6"
                  >
                    <div className="pb-4 border-b border-[#EFEAE0] dark:border-[#243044] space-y-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                        <Compass className="w-4 h-4" aria-hidden="true" />
                        <span>Ciclo Vivo do Ecossistema</span>
                      </div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
                        Mensurar → Educar → Transformar → Evoluir
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300">
                        Cada etapa conecta os FTs a práticas reais de bem-estar com uma salvaguarda
                        ética explícita para evitar distorções.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                      {FT_METHOD_STAGES.map((stage) => (
                        <div
                          key={stage.id}
                          className="pt-4 border-t border-[#E6DFD0] dark:border-[#263248] space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span
                                className="h-2.5 w-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: stage.petal.hex }}
                                aria-hidden="true"
                              />
                              <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white">
                                <span className="font-mono text-xs text-[#64748B] dark:text-slate-400 mr-1.5">
                                  {stage.stepNumber}.
                                </span>
                                {stage.title}
                              </h4>
                            </div>
                            <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
                              {stage.verbTag}
                            </span>
                          </div>

                          <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                            {stage.purpose}
                          </p>
                          <p className="text-xs text-[#162033] dark:text-slate-200 leading-relaxed">
                            <strong>Papel dos FTs:</strong> {stage.ftConnection}
                          </p>
                          <p className="text-xs text-[#0B6E75] dark:text-[#2DD4BF] leading-relaxed">
                            <strong>Salvaguarda ética:</strong> {stage.guardrail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "ciencia" && (
                  <motion.div
                    key="tab-ciencia"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-6"
                  >
                    <div className="pb-4 border-b border-[#EFEAE0] dark:border-[#243044] space-y-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                        <Layers className="w-4 h-4" aria-hidden="true" />
                        <span>Honestidade Epistêmica em 4 Camadas</span>
                      </div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
                        Não transformamos hipóteses metodológicas em afirmações científicas.
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300">
                        Todo participante, gestor ou pesquisador consegue distinguir o que já tem
                        evidência na literatura do que é arquitetura aplicada, hipótese de piloto ou
                        regra configurável.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {FT_EPISTEMIC_LAYERS.map((layer) => (
                        <div
                          key={layer.id}
                          className="pt-4 border-t border-[#E6DFD0] dark:border-[#263248] space-y-3"
                        >
                          <div className="flex items-start gap-2">
                            <span
                              className="inline-block h-[3px] w-7 rounded-full shrink-0 mt-2.5"
                              style={{ backgroundColor: layer.petal.hex }}
                              aria-hidden="true"
                            />
                            <span className="font-mono text-[11px] font-semibold text-[#64748B] dark:text-slate-400 whitespace-nowrap shrink-0 mt-1">
                              {layer.code}
                            </span>
                            <h4 className="font-editorial text-base sm:text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                              {layer.title}
                            </h4>
                          </div>

                          <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                            {layer.summary}
                          </p>

                          <ul className="space-y-2 text-xs text-[#162033] dark:text-slate-200 leading-relaxed">
                            {layer.points.map((point) => (
                              <li key={point} className="flex items-start gap-2">
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                                  style={{ backgroundColor: layer.petal.hex }}
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          <p className="text-[11.5px] text-[#64748B] dark:text-slate-400 leading-relaxed pt-2 border-t border-[#EFEAE0] dark:border-[#243044] flex items-start gap-1.5">
                            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                            <span>{layer.limitationNote}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "governanca" && (
                  <motion.div
                    key="tab-governanca"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-6"
                  >
                    <div className="pb-4 border-b border-[#EFEAE0] dark:border-[#243044] space-y-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                        <Scale className="w-4 h-4" aria-hidden="true" />
                        <span>Governança, Equidade &amp; Proteção contra Efeitos Indesejados</span>
                      </div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
                        Seis salvaguardas obrigatórias em todo o ecossistema
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300">
                        Regras de arquitetura que protegem a dignidade de quem participa, garantem
                        integridade contábil dos saldos e impedem uso punitivo ou performático do
                        bem-estar.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                      {FT_GOVERNANCE_RULES.map((rule) => (
                        <div
                          key={rule.id}
                          className="pt-3.5 border-t border-[#EFEAE0] dark:border-[#243044] space-y-1.5"
                        >
                          <p className="text-sm font-semibold text-[#162033] dark:text-white flex items-baseline gap-2">
                            <span className="font-mono text-xs text-[#0B6E75] dark:text-[#2DD4BF]">
                              {rule.code}.
                            </span>
                            <span>{rule.title}</span>
                          </p>
                          <p className="text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                            {rule.description}
                          </p>
                          <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed flex items-start gap-1.5 pt-0.5">
                            <ShieldCheck
                              className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{rule.safeguard}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Action Bar */}
            <div className="px-5 sm:px-8 py-4 bg-[#FAF8F2] dark:bg-[#172033] border-t border-[#E8E2D5] dark:border-[#253147] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Quer aplicar o protocolo FTs e a Vitrine do Bem Comum em um piloto na sua escola,
                empresa ou cidade?
              </p>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleAskAlegria}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-white dark:bg-[#1E293E] border border-[#DDD5C5] dark:border-[#2D3B56] hover:border-[#0B6E75] text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Tirar dúvidas com a Sra. AlegrIA</span>
                </button>
                <button
                  type="button"
                  onClick={handleScheduleMeeting}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Solicitar apresentação de piloto</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
