import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { INSTITUTE_BRAND } from "@/lib/perma-assessment";
import type { InstitutionalServiceItem } from "@/lib/warm-prism-home/institutionalServicesData";

interface InstitutionalServiceModalProps {
  service: InstitutionalServiceItem | null;
  onClose: () => void;
}

export default function InstitutionalServiceModal({
  service,
  onClose,
}: InstitutionalServiceModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!service) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [service, onClose]);

  const buildWhatsappHref = (topic: string) =>
    `https://wa.me/${INSTITUTE_BRAND.whatsappNumber}?text=${encodeURIComponent(
      `Olá equipe do Instituto Felicidade para Todos! Gostaria de saber mais sobre: ${topic}.`,
    )}`;

  return (
    <AnimatePresence>
      {service && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="institutional-service-modal-title"
          data-testid={`institutional-service-modal-${service.id}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Scrim backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal panel */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col rounded-[24px] overflow-hidden bg-[#FFFDF9] dark:bg-[#141B29] border border-[#E5DEC9] dark:border-[#2A3447] shadow-[0_32px_80px_-20px_rgba(15,23,42,0.38)]"
          >
            {/* Signature FPT Petal Top Line */}
            <div
              className="h-1.5 w-full shrink-0"
              style={{
                background: `linear-gradient(90deg, ${service.petal.hex} 0%, #FFBD0C 52%, #00C2CB 100%)`,
              }}
              aria-hidden="true"
            />

            {/* Header */}
            <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-[#EFEAE0] dark:border-[#242D3F] flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1.5 min-w-0">
                <p className="text-xs font-medium text-[#64748B] dark:text-slate-400 flex flex-wrap items-center gap-x-2">
                  <span className="font-mono tabular-nums font-semibold text-[#162033] dark:text-slate-200">
                    {service.index}.
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    style={{ color: service.petal.inkHex }}
                    className="font-semibold dark:text-[#FFBD0C]"
                  >
                    {service.title}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{service.modalSubtitle}</span>
                </p>

                <h3
                  id="institutional-service-modal-title"
                  className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-tight text-[#162033] dark:text-white leading-tight [text-wrap:balance]"
                >
                  {service.modalHeadline}
                </h3>

                <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl">
                  {service.modalSubheadline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes do serviço"
                data-testid="institutional-service-modal-close"
                className="min-w-[40px] min-h-[40px] rounded-xl bg-[#FAF9F5] dark:bg-[#1E273B] border border-[#E5DEC9] dark:border-[#32405C] text-[#4A5568] dark:text-slate-300 hover:bg-[#162033] hover:text-white dark:hover:bg-white dark:hover:text-[#162033] inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Editorial Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 sm:px-8 py-6 space-y-6">
              {/* Narrative Overview */}
              <p className="text-sm sm:text-[15px] text-[#334155] dark:text-slate-200 leading-relaxed">
                {service.longDescription}
              </p>

              {/* Verified Proof Points (for P&D) */}
              {service.proofPoints && service.proofPoints.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#EFEAE0] dark:border-[#242D3F]">
                  {service.proofPoints.map((point) => (
                    <div key={point.label} className="space-y-0.5">
                      <p
                        className="font-editorial text-xl sm:text-2xl font-semibold tabular-nums"
                        style={{ color: service.petal.inkHex }}
                      >
                        <span className="dark:text-[#FFBD0C]">{point.metric}</span>
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 leading-snug">
                        {point.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* 4 Core Deliverables (Hairline 2x2 Grid — Zero Nested Card Clutter) */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-[#162033] dark:text-slate-200 tracking-tight">
                  Frentes de atuação e entregas estruturadas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-2 border-t border-[#EFEAE0] dark:border-[#242D3F]">
                  {service.features.map((feat, idx) => (
                    <div key={feat.title} className="space-y-1">
                      <p className="text-sm font-semibold text-[#162033] dark:text-white flex items-baseline gap-2">
                        <span
                          className="font-mono text-[11px] tabular-nums"
                          style={{ color: service.petal.inkHex }}
                        >
                          <span className="dark:text-[#FFBD0C]">0{idx + 1}.</span>
                        </span>
                        <span>{feat.title}</span>
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#4A5568] dark:text-slate-300 leading-relaxed pl-6">
                        {feat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Concrete Institutional Benefits */}
              <div className="space-y-2.5 pt-4 border-t border-[#EFEAE0] dark:border-[#242D3F]">
                <h4 className="text-xs font-semibold text-[#162033] dark:text-slate-200 tracking-tight">
                  Resultados e diferenciais institucionais
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#334155] dark:text-slate-200 leading-relaxed"
                    >
                      <span
                        className="mt-0.5 w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: service.petal.softBg,
                          color: service.petal.inkHex,
                        }}
                        aria-hidden="true"
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="px-6 sm:px-8 py-4 border-t border-[#EFEAE0] dark:border-[#242D3F] bg-[#FAF9F5] dark:bg-[#111724] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsappHref(service.ctaPrimaryTopic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] dark:hover:bg-slate-100 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{service.ctaPrimaryLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsappHref(service.ctaSecondaryTopic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-white dark:bg-[#1C2538] border border-[#D8D0C0] dark:border-[#32405C] hover:border-[#162033] dark:hover:border-white text-[#162033] dark:text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{service.ctaSecondaryLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {service.internalRoute && (
                  <Link
                    to={service.internalRoute.to}
                    onClick={onClose}
                    className="min-h-[40px] px-2.5 py-2 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>{service.internalRoute.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              <a
                href="https://felicidadeparatodos.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Portal oficial FPT ↗
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
