import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import {
  AI_STUDIO_AGENTS,
  MEASUREMENT_4_INSTRUMENTS,
  MEASUREMENT_4_LENSES,
  type MeasurementLensId,
} from "@/lib/escolas/bnccAndMeasurementEngine";

interface Measurement4x4ModalProps {
  open: boolean;
  initialLensId?: MeasurementLensId;
  onClose: () => void;
  onApplyPilot?: (context: string) => void;
}

const LENS_ICONS: Record<MeasurementLensId, typeof UserCheck> = {
  eu: UserCheck,
  nos: HeartHandshake,
  liderancas: Users,
  organizacao: Building2,
};

export default function Measurement4x4Modal({
  open,
  initialLensId = "eu",
  onClose,
  onApplyPilot,
}: Measurement4x4ModalProps) {
  const [selectedLensId, setSelectedLensId] = useState<MeasurementLensId>(initialLensId);

  useEffect(() => {
    if (open) {
      setSelectedLensId(initialLensId);
    }
  }, [open, initialLensId]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const activeLens =
    MEASUREMENT_4_LENSES.find((lens) => lens.id === selectedLensId) ?? MEASUREMENT_4_LENSES[0];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="measurement-4x4-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B1220]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF9F5] dark:bg-[#131A29] border border-[#E4DDD0] dark:border-[#273043] shadow-2xl"
          >
            {/* Fio Solar Prism FPT */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full"
              style={{
                background:
                  "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 54%, #FEA917 76%, #D71765 100%)",
              }}
            />

            {/* Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-5 sm:px-8 py-5 bg-[#FAF9F5]/95 dark:bg-[#131A29]/95 backdrop-blur-md border-b border-[#E6DFD2] dark:border-[#242D3F]">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
                  Inteligência de Mensuração 4×4 · Modelo VitalOS + Estúdio IA
                </p>
                <h2
                  id="measurement-4x4-title"
                  className="text-xl sm:text-2xl font-display font-bold text-[#162033] dark:text-white mt-1 leading-tight"
                >
                  4 Instrumentos Científicos × 4 Lentes da Escola, analisados por Agentes de IA
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela Matriz 4×4 e Estúdio IA"
                className="w-10 h-10 rounded-full bg-white dark:bg-[#1C2538] border border-[#DDD5C7] dark:border-[#2F3A52] text-[#162033] dark:text-slate-200 flex items-center justify-center shrink-0 hover:bg-[#F1ECE2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-8">
              {/* Bloco 1: Os 4 Instrumentos Científicos */}
              <div>
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3.5">
                  <h3 className="text-sm font-display font-bold uppercase tracking-[0.14em] text-[#162033] dark:text-white">
                    1. Os 4 Instrumentos Científicos (em alinhamento com a Direção)
                  </h3>
                  <span className="text-xs font-medium text-[#4A5568] dark:text-slate-300">
                    Escolha modular conforme o momento e o foco da escola
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {MEASUREMENT_4_INSTRUMENTS.map((inst) => {
                    const isUsedInLens = activeLens.instruments.includes(inst.id);
                    return (
                      <div
                        key={inst.id}
                        className={`rounded-2xl p-4 border transition-all ${
                          isUsedInLens
                            ? "bg-white dark:bg-[#1A2336] border-[#162033]/25 dark:border-white/25 shadow-sm"
                            : "bg-white/60 dark:bg-[#151D2E]/60 border-[#E6DFD2] dark:border-[#242D3F] opacity-70"
                        }`}
                      >
                        <div
                          className="h-1 w-10 rounded-full mb-3"
                          style={{ backgroundColor: inst.accentHex }}
                        />
                        <p className="font-display font-bold text-base text-[#162033] dark:text-white">
                          {inst.shortName}
                        </p>
                        <p
                          className="text-[11px] font-semibold mt-0.5 leading-snug"
                          style={{ color: inst.accentHex }}
                        >
                          {inst.fullName}
                        </p>
                        <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-2 leading-relaxed">
                          {inst.focus}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bloco 2: As 4 Lentes do Modelo VitalOS (Seletor Interativo) */}
              <div className="rounded-2xl bg-white dark:bg-[#182032] border border-[#E4DDD0] dark:border-[#273043] p-5 sm:p-6">
                <p className="text-sm font-display font-bold uppercase tracking-[0.14em] text-[#162033] dark:text-white mb-4">
                  2. Explore as 4 Lentes de Leitura Institucional
                </p>

                <div
                  role="tablist"
                  aria-label="Selecionar lente da Matriz 4×4"
                  className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5"
                >
                  {MEASUREMENT_4_LENSES.map((lens) => {
                    const Icon = LENS_ICONS[lens.id];
                    const isSelected = lens.id === activeLens.id;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedLensId(lens.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#162033] text-white border-[#162033] shadow-md dark:bg-[#F6F2EB] dark:text-[#162033]"
                            : "bg-[#FAF9F5] dark:bg-[#121826] text-[#162033] dark:text-slate-200 border-[#E4DDD0] dark:border-[#263046] hover:border-[#0B6E75]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span
                            className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${
                              isSelected ? "text-[#FFBD0C] dark:text-[#0B6E75]" : "text-[#0B6E75] dark:text-[#2DD4BF]"
                            }`}
                          >
                            Lente {lens.order}
                          </span>
                          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </div>
                        <p className="font-display font-bold text-sm sm:text-base">{lens.title}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Detalhe da Lente Ativa */}
                <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#121826] border border-[#E6DFD2] dark:border-[#263046] p-4 sm:p-5 grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#0B6E75] dark:text-[#2DD4BF] mb-1.5">
                      O que é medido ({activeLens.title})
                    </p>
                    <p className="text-xs sm:text-sm text-[#162033] dark:text-slate-200 leading-relaxed">
                      {activeLens.whatIsMeasured}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#D71765] dark:text-[#F472B6] mb-1.5">
                      Como o Estúdio IA atua
                    </p>
                    <p className="text-xs sm:text-sm text-[#162033] dark:text-slate-200 leading-relaxed">
                      {activeLens.aiStudioAction}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#2D7A18] dark:text-[#4ADE80] mb-1.5">
                      Entrega para a Direção
                    </p>
                    <p className="text-xs sm:text-sm text-[#162033] dark:text-slate-200 leading-relaxed">
                      {activeLens.leadershipOutput}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bloco 3: Os 3 Agentes do Estúdio Educador IA */}
              <div>
                <div className="flex items-center gap-2 mb-3.5">
                  <Bot className="w-4 h-4 text-[#D71765]" aria-hidden="true" />
                  <h3 className="text-sm font-display font-bold uppercase tracking-[0.14em] text-[#162033] dark:text-white">
                    3. Agentes do Estúdio IA treinados em Ciência do Bem-Estar
                  </h3>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {AI_STUDIO_AGENTS.map((agent) => (
                    <div
                      key={agent.id}
                      className="rounded-2xl bg-white dark:bg-[#182032] border border-[#E4DDD0] dark:border-[#273043] p-4 sm:p-5 flex flex-col justify-between"
                    >
                      <div>
                        <p
                          className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                          style={{ color: agent.accentHex }}
                        >
                          {agent.role}
                        </p>
                        <p className="font-display font-bold text-base text-[#162033] dark:text-white mt-1">
                          {agent.name}
                        </p>
                        <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-2 leading-relaxed">
                          {agent.capability}
                        </p>
                      </div>
                      <p className="mt-3 pt-3 border-t border-[#EFEAE0] dark:border-[#252E42] text-[11px] font-medium text-[#162033] dark:text-slate-200 flex items-start gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: agent.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{agent.safeguard}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rodapé Ético + CTA */}
              <div className="rounded-2xl bg-[#162033] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#00C2CB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold">
                      Alinhado à direção escolar · Privacidade LGPD Art. 14 &amp; sigilo k ≥ 5
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      Nenhum dado individual de aluno ou professor é exposto. A direção define quais
                      instrumentos aplicar em cada etapa do Piloto 2027.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    to="/governanca-matriz"
                    onClick={onClose}
                    data-testid="measurement-modal-governance-link"
                    className="min-h-[44px] px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>Matriz para Pesquisadores</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onApplyPilot?.(
                        "Interesse na Matriz de Mensuração 4×4 (FIB, PERMA+V, NR-1, VIA) e Agentes do Estúdio IA — Piloto 2027",
                      );
                    }}
                    className="min-h-[44px] px-5 rounded-xl bg-[#00C2CB] hover:bg-[#00A8B5] text-[#0E1726] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Conversar sobre o Piloto 2027</span>
                    <Compass className="w-4 h-4 hidden sm:inline" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
