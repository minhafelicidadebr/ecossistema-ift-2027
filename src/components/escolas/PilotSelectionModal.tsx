import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Mic,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import CinemaMotionReelV2 from "@/components/wellbeing-science/CinemaMotionReelV2";

interface PilotSelectionModalProps {
  open: boolean;
  onClose: () => void;
  onApplyForPilot: () => void;
}

const PILOT_WHATSAPP_URL =
  "https://wa.me/5561995648158?text=Ol%C3%A1!%20Vi%20o%20convite%20da%20Sele%C3%A7%C3%A3o%20de%205%20Escolas%20Piloto%20do%20Ecossistema%20Felicidade%20para%20Todos%20Educacional%20(incluindo%20NR-1%2C%20mentorias%20e%20palestras)%20e%20quero%20saber%20como%20candidatar%20nossa%20escola.";

const PILOT_PACKAGE_PILLARS = [
  {
    id: "jovens",
    icon: GraduationCap,
    accentHex: "#0B6E75",
    softBg: "#EFFCFC",
    kicker: "Pilar 01 · Estudantes",
    title: "Jornada Ciência do Bem-Estar + PERMA Lab",
    items: [
      "5 módulos gamificados inspirados em evidências internacionais, sem placar punitivo",
      "Diagnóstico Mini PERMA+V + Tutora AlegrIA + consentimento parental LGPD Art. 14",
    ],
  },
  {
    id: "professores",
    icon: Users,
    accentHex: "#D71765",
    softBg: "#FDF2F7",
    kicker: "Pilar 02 · Professores & Equipe",
    title: "Curso Completo Ciência da Felicidade (7 Eixos)",
    items: [
      "Formação aplicada à vida e ao trabalho para docentes, coordenação e equipe",
      "Estúdio Educador com IA + certificação emitida pelo Instituto Felicidade para Todos",
    ],
  },
  {
    id: "nr1",
    icon: BookOpen,
    accentHex: "#4EAD2B",
    softBg: "#F2FBF0",
    kicker: "Pilar 03 · Conformidade NR-1 (GRO/PGR)",
    title: "Base Científica com +3.000 Artigos em Drivers de Bem-Estar",
    items: [
      "Mais de 3.000 estudos científicos organizados por drivers de bem-estar no trabalho",
      "Mapeamento de riscos psicossociais com sigilo mínimo k ≥ 5 e plano preventivo auditável",
    ],
  },
  {
    id: "instituto",
    icon: Mic,
    accentHex: "#0B6E75",
    softBg: "#EFFCFC",
    kicker: "Pacote Exclusivo das 5 Escolas Piloto",
    title: "Mentorias do Instituto, Palestras & Selo Pioneiro",
    items: [
      "Mentorias estratégicas ao vivo com especialistas do Instituto durante todo o ciclo",
      "Palestras inspiradoras para educadores, jovens e famílias + Relatório Executivo de Impacto",
    ],
  },
] as const;

/**
 * Pop-out luminoso de alta conversão ("Estúdio Solar Prismático") convidando gestores
 * escolares a candidatarem sua instituição à Seleção de 5 Escolas Piloto 2026.
 * Sem exibição de valores — focado em escassez genuína, benefícios do ecossistema
 * completo + conformidade NR-1 + mentorias e palestras do Instituto.
 */
export default function PilotSelectionModal({
  open,
  onClose,
  onApplyForPilot,
}: PilotSelectionModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#0F172A]/75 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Outer Luminous 5-Petal Institute Solar Prism Rim */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pilot-selection-title"
            aria-describedby="pilot-selection-desc"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[93vh] rounded-[28px] p-[2px] shadow-[0_32px_90px_-20px_rgba(15,23,42,0.55)]"
            style={{
              background:
                "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
            }}
          >
            <div className="relative w-full max-h-[calc(93vh-4px)] overflow-y-auto rounded-[26px] bg-gradient-to-b from-[#FFFDF9] via-[#FFFBF3] to-[#F7F3EA] dark:from-[#131B2D] dark:via-[#151F33] dark:to-[#111827] text-[#162033] dark:text-[#F6F2EB]">
              {/* Top Luminous Header */}
              <div className="relative px-5 sm:px-8 pt-6 pb-5 bg-white/90 dark:bg-[#172136]/90 border-b border-[#EAE2D3] dark:border-[#242F46]">
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar convite das 5 Escolas Piloto"
                  className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-[#F5F0E6] hover:bg-[#EAE2D3] dark:bg-white/10 dark:hover:bg-white/20 text-[#162033] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="pr-10 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4E0] dark:bg-amber-500/20 border border-[#F6D365] dark:border-amber-400/35 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A5B00] dark:text-[#FCD34D]">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Seleção 2027 · Apenas 5 Escolas Piloto</span>
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                      Ecossistema Completo + Conformidade NR-1
                    </span>
                  </div>

                  <h2
                    id="pilot-selection-title"
                    className="font-editorial text-2xl sm:text-3xl font-bold text-[#162033] dark:text-white leading-[1.12] [text-wrap:balance]"
                  >
                    Que tal sua escola ser uma das{" "}
                    <span className="text-[#D71765] dark:text-[#FFBD0C]">5 selecionadas</span> para
                    o Ecossistema Completo Felicidade para Todos Educacional?
                  </h2>

                  <p
                    id="pilot-selection-desc"
                    className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-3xl"
                  >
                    Estamos abrindo um grupo restrito de{" "}
                    <strong className="text-[#162033] dark:text-white">
                      cinco escolas pioneiras
                    </strong>{" "}
                    para receber acompanhamento próximo do Instituto — unindo bem-estar dos alunos,
                    formação dos professores, adequação prática à{" "}
                    <strong className="text-[#162033] dark:text-white">NR-1 (GRO/PGR)</strong>,
                    mentorias estratégicas e palestras presenciais ou ao vivo.
                  </p>
                </div>
              </div>

              {/* Body: Embedded Cinema Motion-Reel v2.0 + Full Institute Pilot Package */}
              <div className="p-5 sm:p-8 space-y-6">
                {/* Executive Video Invitation Player (Cinema Motion-Reel v2.0 + Google Flow Script) */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                      <span>Assista ao convite executivo · 01:12 com narração PT-BR</span>
                    </p>
                    <span className="text-[11px] font-medium text-[#5B6475] dark:text-slate-400">
                      Inclui Roteiro Google Flow anti-corte de fala
                    </span>
                  </div>
                  <CinemaMotionReelV2
                    deckId="escolas-piloto-convite"
                    compact
                    onPrimaryAction={onApplyForPilot}
                  />
                </div>

                {/* Package Overview — Zero Prices, High Institutional Value */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#162033] dark:text-white">
                      O que o Instituto entrega às 5 Escolas Piloto selecionadas
                    </h3>
                    <span className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                      Pacote institucional sob medida · Sem compromisso inicial
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {PILOT_PACKAGE_PILLARS.map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div
                          key={pillar.id}
                          className="rounded-2xl bg-white dark:bg-[#172136] border border-[#E6DEC9] dark:border-[#26324A] p-4 sm:p-5 space-y-3 shadow-xs"
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: pillar.softBg,
                                color: pillar.accentHex,
                              }}
                            >
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div>
                              <p
                                className="text-[10px] font-extrabold uppercase tracking-[0.14em]"
                                style={{ color: pillar.accentHex }}
                              >
                                {pillar.kicker}
                              </p>
                              <h4 className="font-display font-bold text-sm sm:text-base text-[#162033] dark:text-white leading-snug mt-0.5">
                                {pillar.title}
                              </h4>
                            </div>
                          </div>

                          <ul className="space-y-1.5 text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                            {pillar.items.map((line) => (
                              <li key={line} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                  style={{ color: pillar.accentHex }}
                                  aria-hidden="true"
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* High-Conversion Action Strip */}
                <div className="rounded-2xl bg-gradient-to-r from-[#FFF7E6] via-white to-[#EFFCFC] dark:from-[#1A243A] dark:via-[#172136] dark:to-[#112A32] border border-[#E6DEC9] dark:border-[#2A3752] p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#162033] dark:text-white">
                        Por que limitamos a apenas 5 escolas neste ciclo?
                      </p>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        Para garantir presença real da nossa equipe de mentorias, palestras e
                        implantação assistida da NR-1 sem sobrecarregar sua coordenação.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={onApplyForPilot}
                      className="flex-1 min-h-[50px] px-6 rounded-xl bg-[#0B6E75] hover:bg-[#08585E] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-[#FFBD0C]" aria-hidden="true" />
                      <span>Quero candidatar minha escola às 5 vagas</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={PILOT_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[50px] px-5 rounded-xl bg-white dark:bg-[#101827] hover:bg-[#F5F0E6] dark:hover:bg-[#1F2C44] border border-[#D8CEBB] dark:border-[#2D3B56] text-[#162033] dark:text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle
                        className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]"
                        aria-hidden="true"
                      />
                      <span>Falar no WhatsApp</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EAE2D3] dark:border-[#253149] text-[11px] text-[#5B6475] dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck
                        className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]"
                        aria-hidden="true"
                      />
                      Conversa diagnóstica gratuita · Condições institucionais apresentadas na
                      reunião
                    </span>
                    <button
                      type="button"
                      onClick={onClose}
                      className="font-semibold hover:text-[#162033] dark:hover:text-white transition-colors cursor-pointer"
                    >
                      Continuar explorando a página
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
