import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import piloto2027HeroImg from "@/assets/images/piloto_2027_popout_hollywood_1796563554278.jpg";

const STORAGE_KEY = "mf_pilot_school_popout_2027_v1";
const WHATSAPP_URL =
  "https://wa.me/5561995648158?text=Ol%C3%A1!%20Gostaria%20de%20inscrever%20minha%20escola%20na%20Sele%C3%A7%C3%A3o%202027%20das%205%20Escolas%20Piloto%20Minha%20Felicidade.";

interface PilotSchoolPopoutModalProps {
  /** Delay em milissegundos antes de abrir automaticamente (padrão: 14s). */
  delayMs?: number;
}

const PILOT_2027_HIGHLIGHTS = [
  {
    icon: Award,
    title: "Alinhado às 10 Competências da BNCC",
    desc: "Trilha completa para estudantes, formação de 7 módulos para docentes e Estúdio IA pedagógico.",
  },
  {
    icon: ShieldCheck,
    title: "LGPD Art. 14 + Apoio à NR-1",
    desc: "Consentimento parental digital, privacidade total e suporte técnico para riscos psicossociais docentes.",
  },
  {
    icon: BarChart3,
    title: "Indicadores científicos + 5 semanas",
    desc: "Diagnóstico PERMA+V agregado por turma, tutora AlegrIA e relatório executivo para a gestão escolar.",
  },
];

export default function PilotSchoolPopoutModal({
  delayMs = 14_000,
}: PilotSchoolPopoutModalProps) {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("popout") === "piloto2027") {
      setOpen(true);
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    const timer = window.setTimeout(() => {
      if (document.querySelector('[role="dialog"]')) return;
      setOpen(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignora bloqueio de storage em navegação privada
      }
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [delayMs]);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/75"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* Modal Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pilot-school-modal-title"
            aria-describedby="pilot-school-modal-desc"
            data-testid="pilot-school-2027-popout"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#141B2D] border border-[#E6D5A9] dark:border-slate-700 shadow-2xl text-[#162033] dark:text-[#F6F2EB]"
          >
            {/* Editorial Hollywood Banner */}
            <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-900">
              <img
                src={piloto2027HeroImg}
                alt="Diretora, professores e estudantes brasileiros sorrindo em escola luminosa selecionada para o Programa 5 Escolas Piloto 2027"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-slate-950/25"
              />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar convite da Seleção 2027 — 5 Escolas Piloto"
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-xl bg-slate-950/65 hover:bg-slate-950/85 border border-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 sm:left-7 sm:right-7">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FCD34D] flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Seleção Oficial 2027 · 5 Escolas Piloto no Brasil
                </p>
                <h2
                  id="pilot-school-modal-title"
                  className="mt-1.5 font-editorial text-2xl sm:text-[1.8rem] font-bold leading-tight text-white [text-wrap:balance]"
                >
                  Ciência da Felicidade na prática. Leve sua escola para a turma de 5 Escolas Piloto 2027.
                </h2>
              </div>
            </div>

            {/* Narrative Body aligned with /escolas#cenarios */}
            <div className="p-5 sm:p-7 space-y-5">
              <p
                id="pilot-school-modal-desc"
                className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                Estamos selecionando{" "}
                <strong className="font-semibold text-[#162033] dark:text-white">
                  5 escolas visionárias para o ciclo 2027
                </strong>{" "}
                com implantação assistida de ponta a ponta: ecossistema integrado para adolescentes,
                formação de 7 módulos para educadores, acompanhamento da tutora{" "}
                <strong className="font-semibold text-[#162033] dark:text-white">AlegrIA</strong> e
                Provinha da Alegria com premiação positiva para famílias.
              </p>

              {/* 3 Value Anchors */}
              <div className="grid sm:grid-cols-3 gap-3">
                {PILOT_2027_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl bg-[#FAF8F2] dark:bg-slate-900/70 border border-[#EAE2D1] dark:border-slate-800 p-3.5 space-y-1.5"
                    >
                      <Icon
                        className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]"
                        aria-hidden="true"
                      />
                      <h3 className="text-xs font-bold text-[#162033] dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Institutional Note */}
              <div className="flex items-start gap-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-4 py-3 text-xs text-emerald-950 dark:text-emerald-100">
                <CheckCircle2
                  className="w-4 h-4 text-[#0F766E] dark:text-[#34D399] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  <strong className="font-semibold">Aberto para escolas públicas, privadas e ONGs:</strong>{" "}
                  funciona em celular, tablet e computador, com mentoria presencial ou online do
                  Instituto Felicidade para Todos.
                </p>
              </div>

              {/* Action Row — Primary CTA direto para /escolas#cenarios */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Link
                  to="/escolas#cenarios"
                  onClick={() => setOpen(false)}
                  data-testid="pilot-2027-cta-escolas"
                  className="flex-1 min-h-[48px] px-5 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#0B5D57] hover:opacity-95 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-opacity whitespace-nowrap"
                >
                  <span>Conhecer o Programa 5 Escolas Piloto 2027</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/escolas#formulario"
                  onClick={() => setOpen(false)}
                  className="min-h-[48px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap"
                >
                  Inscrever minha escola
                </Link>
              </div>

              {/* Support & Dismiss Row */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  Falar com consultor no WhatsApp (+55 61 9 9564-8158)
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Continuar explorando a página
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
