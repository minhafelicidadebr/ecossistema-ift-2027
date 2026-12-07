import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import type { EcosystemPhoneItem } from "@/lib/escolas/ecosystemPhoneDeckEngine";
import { ECOSYSTEM_PHONE_IMAGES } from "./ecosystemPhoneImages";

interface EcosystemPhoneDeepDiveModalProps {
  item: EcosystemPhoneItem | null;
  onClose: () => void;
  onApplyPilot: (context: string) => void;
}

export default function EcosystemPhoneDeepDiveModal({
  item,
  onClose,
  onApplyPilot,
}: EcosystemPhoneDeepDiveModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    closeBtnRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#0D1422]/75 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Prestige Daylight Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ecosystem-deepdive-title"
            aria-describedby="ecosystem-deepdive-subtitle"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FAF9F5] dark:bg-[#141B2D] border border-[#E4DDD0] dark:border-[#273043] shadow-2xl text-[#162033] dark:text-[#F6F2EB]"
          >
            {/* Solar Prism Top Hairline */}
            <div
              className="h-1.5 w-full"
              style={{
                background:
                  "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
              }}
              aria-hidden="true"
            />

            {/* Editorial Studio Header */}
            <div className="relative h-52 sm:h-60 overflow-hidden bg-[#101827]">
              <img
                src={ECOSYSTEM_PHONE_IMAGES[item.imageKey]}
                alt={item.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(16,24,39,0.95) 0%, rgba(16,24,39,0.55) 55%, rgba(16,24,39,0.22) 100%)",
                }}
              />

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={`Fechar detalhes de ${item.title}`}
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-xl bg-[#101827]/70 hover:bg-[#101827]/90 border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FFBD0C] mb-1.5">
                  {item.orderLabel} · {item.kicker}
                </p>
                <h2
                  id="ecosystem-deepdive-title"
                  className="text-2xl sm:text-3xl font-display font-bold leading-tight [text-wrap:balance]"
                >
                  {item.title}
                </h2>
                <p
                  id="ecosystem-deepdive-subtitle"
                  className="mt-1.5 text-sm text-white/90 max-w-2xl leading-relaxed"
                >
                  {item.hook}
                </p>
              </div>
            </div>

            {/* Body: Neuromarketing Ético + Neuroaprendizagem + Prova Científica + Conversão */}
            <div className="p-5 sm:p-7 space-y-6">
              {/* Bloco 1: Contraste Dor -> Transformação */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white dark:bg-[#1A2235] border border-[#E8E2D5] dark:border-[#273043] p-5 space-y-2">
                  <p className="text-xs font-semibold text-[#D71765] dark:text-[#F472B6]">
                    O cenário que trava sua escola hoje
                  </p>
                  <h3 className="font-display font-bold text-base text-[#162033] dark:text-white leading-snug">
                    {item.deepDive.painTitle}
                  </h3>
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {item.deepDive.painDescription}
                  </p>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#1A2235] border border-[#D4E6E2] dark:border-[#244147] p-5 space-y-2">
                  <p
                    className="text-xs font-semibold flex items-center gap-1.5"
                    style={{ color: item.accentHex }}
                  >
                    <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                    A transformação observável na comunidade escolar
                  </p>
                  <h3 className="font-display font-bold text-base text-[#162033] dark:text-white leading-snug">
                    {item.deepDive.shiftTitle}
                  </h3>
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {item.deepDive.shiftDescription}
                  </p>
                </div>
              </div>

              {/* Bloco 2: Arquitetura de Neuroaprendizagem */}
              <div className="rounded-2xl bg-white dark:bg-[#1A2235] border border-[#E4DDD0] dark:border-[#273043] p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: item.accentSoftBg,
                      color: item.accentHex,
                    }}
                  >
                    <Brain className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5B6475] dark:text-slate-400">
                      Arquitetura de Neuroaprendizagem
                    </p>
                    <h3 className="font-display font-bold text-lg text-[#162033] dark:text-white leading-snug">
                      {item.deepDive.neuroMechanismTitle}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                  {item.deepDive.neuroMechanismBody}
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-[#EFEAE0] dark:border-[#273043]">
                  <div>
                    <p className="text-xs font-semibold text-[#5B6475] dark:text-slate-400 mb-1">
                      Circuitos cerebrais envolvidos
                    </p>
                    <p className="text-sm font-medium text-[#162033] dark:text-slate-100 leading-relaxed">
                      {item.deepDive.brainFocus}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5B6475] dark:text-slate-400 mb-1">
                      Transferência prática na sala de aula
                    </p>
                    <p className="text-sm font-medium text-[#162033] dark:text-slate-100 leading-relaxed">
                      {item.deepDive.classroomTransfer}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bloco 3: Evidência Científica Auditável & Entregáveis */}
              <div className="grid sm:grid-cols-12 gap-4 items-stretch">
                <div className="sm:col-span-5 rounded-2xl bg-[#162033] text-white p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#FFBD0C] mb-2">
                      Indicador Científico de Referência
                    </p>
                    <p className="text-4xl font-display font-bold tabular-nums text-white leading-none mb-2">
                      {item.deepDive.metricHighlight}
                    </p>
                    <p className="text-xs text-white/85 leading-relaxed">
                      {item.deepDive.metricLabel}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/15 space-y-1.5">
                    <p className="text-[11px] font-semibold text-white/70 flex items-center gap-1.5">
                      <BookOpenCheck className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
                      Referências auditáveis
                    </p>
                    <ul className="space-y-1">
                      {item.deepDive.citations.map((citation) => (
                        <li
                          key={citation}
                          className="text-[11px] text-white/80 leading-snug"
                        >
                          · {citation}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="sm:col-span-7 rounded-2xl bg-white dark:bg-[#1A2235] border border-[#E4DDD0] dark:border-[#273043] p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#5B6475] dark:text-slate-400 mb-3">
                      O que sua escola recebe na prática no Piloto 2027
                    </p>
                    <ul className="space-y-3">
                      {item.deepDive.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm text-[#162033] dark:text-slate-100"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: item.accentHex }}
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#EFEAE0] dark:border-[#273043] text-xs text-[#5B6475] dark:text-slate-400 leading-relaxed">
                    Alinhado à BNCC · Privacidade LGPD Art. 14 · Acompanhamento direto pelo
                    Instituto Felicidade para Todos.
                  </div>
                </div>
              </div>

              {/* Bloco 4: Duplo CTA de Conversão Sem Atrito */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const ctx = item.deepDive.pilotContext;
                    onClose();
                    onApplyPilot(ctx);
                  }}
                  className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-[#0B6E75] hover:bg-[#08585E] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 shrink-0 text-[#FFBD0C]" aria-hidden="true" />
                  <span>Candidatar minha escola ao Piloto 2027</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <Link
                  to={item.deepDive.exploreRoute.to}
                  onClick={onClose}
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-white dark:bg-[#1A2235] hover:bg-[#F3EFE6] dark:hover:bg-[#222C42] border border-[#D8CFC0] dark:border-[#334155] text-[#162033] dark:text-white font-semibold text-sm inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>{item.deepDive.exploreRoute.label}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
