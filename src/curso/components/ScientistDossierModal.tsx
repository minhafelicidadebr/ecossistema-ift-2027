import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  Quote,
  Sparkles,
  X,
} from "lucide-react";
import {
  SCIENTISTS_DOSSIER,
  type PetalTone,
  type ScientistDossier,
} from "@/curso/data/scientistsDossier";

const PETAL_META: Record<
  PetalTone,
  {
    hex: string;
    label: string;
    softBg: string;
    textAccent: string;
    borderAccent: string;
  }
> = {
  magenta: {
    hex: "#D71765",
    label: "Emoções & Conexão",
    softBg: "bg-[#D71765]/10 dark:bg-[#D71765]/18",
    textAccent: "text-[#B81256] dark:text-[#FF7EB3]",
    borderAccent: "border-[#D71765]/30",
  },
  cyan: {
    hex: "#00C2CB",
    label: "Fluxo & Decisão",
    softBg: "bg-[#00C2CB]/10 dark:bg-[#00C2CB]/16",
    textAccent: "text-[#007B82] dark:text-[#4AEBF2]",
    borderAccent: "border-[#00C2CB]/35",
  },
  sun: {
    hex: "#FFBD0C",
    label: "Florescimento & Propósito",
    softBg: "bg-[#FFBD0C]/14 dark:bg-[#FFBD0C]/16",
    textAccent: "text-[#9A6500] dark:text-[#FFD65C]",
    borderAccent: "border-[#FEA917]/40",
  },
  green: {
    hex: "#4EAD2B",
    label: "Neuroplasticidade & Hábito",
    softBg: "bg-[#4EAD2B]/12 dark:bg-[#4EAD2B]/18",
    textAccent: "text-[#2F7A16] dark:text-[#7CE356]",
    borderAccent: "border-[#4EAD2B]/35",
  },
};

interface ScientistDossierModalProps {
  scientist: ScientistDossier | null;
  onClose: () => void;
  onSelectScientist: (next: ScientistDossier) => void;
}

export default function ScientistDossierModal({
  scientist,
  onClose,
  onSelectScientist,
}: ScientistDossierModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!scientist) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [scientist, onClose]);

  const currentIdx = scientist
    ? SCIENTISTS_DOSSIER.findIndex((s) => s.id === scientist.id)
    : -1;
  const prevScientist =
    currentIdx >= 0
      ? SCIENTISTS_DOSSIER[(currentIdx - 1 + SCIENTISTS_DOSSIER.length) % SCIENTISTS_DOSSIER.length]
      : null;
  const nextScientist =
    currentIdx >= 0
      ? SCIENTISTS_DOSSIER[(currentIdx + 1) % SCIENTISTS_DOSSIER.length]
      : null;

  const petalStyle = scientist ? PETAL_META[scientist.petal] : PETAL_META.sun;
  const initials = scientist
    ? scientist.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()
    : "";

  return (
    <AnimatePresence>
      {scientist && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scientist-dossier-title"
        >
          {/* Scrim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#08151E]/78 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Sheet */}
          <motion.div
            key={scientist.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90svh] flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#121723] border border-[#E4DDD0] dark:border-[#2A3347] shadow-[0_32px_90px_rgba(8,21,30,0.45)]"
          >
            {/* Instituto Prismatic Top Signature Bar */}
            <div className="ift-prism-bar h-[3.5px] w-full shrink-0" aria-hidden="true" />

            {/* Editorial Petrol Obsidian Hero Header */}
            <header className="relative bg-[#08151E] text-white px-5 sm:px-8 py-6 shrink-0 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full blur-3xl opacity-25"
                style={{ background: petalStyle.hex }}
              />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-editorial text-xl font-bold shrink-0 border border-white/15 shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${petalStyle.hex}33, rgba(8,21,30,0.85))`,
                      color: "#FFFFFF",
                    }}
                    aria-hidden="true"
                  >
                    {initials}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em]">
                      <span style={{ color: petalStyle.hex }} className="font-bold">
                        Referência {scientist.order}
                      </span>
                      <span className="text-white/30">·</span>
                      <span className="text-white/75">{scientist.institution}</span>
                    </div>
                    <h2
                      id="scientist-dossier-title"
                      className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-tight"
                    >
                      {scientist.name}
                    </h2>
                    <p className="font-ui text-xs sm:text-sm text-white/75 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-[#FFBD0C] shrink-0" aria-hidden="true" />
                      <span>{scientist.milestone}</span>
                    </p>
                  </div>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar dossiê do pensador"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Synthesis Quote */}
              <blockquote className="relative mt-5 pt-4 border-t border-white/10 flex items-start gap-3">
                <Quote
                  className="w-4 h-4 shrink-0 mt-0.5 opacity-80"
                  style={{ color: petalStyle.hex }}
                  aria-hidden="true"
                />
                <p className="font-editorial italic text-sm sm:text-[15px] text-white/90 leading-relaxed">
                  “{scientist.quote}”
                </p>
              </blockquote>
            </header>

            {/* Scrollable Instructional Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-6 bg-[#FAF7F2]/60 dark:bg-[#121723]">
              {/* Biography Section */}
              <section aria-label="Resumo biográfico" className="space-y-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#64748B] dark:text-slate-400">
                  Biografia & Contribuição Acadêmica
                </p>
                <p className="font-ui text-sm sm:text-[15px] text-[#273244] dark:text-slate-200 leading-relaxed">
                  {scientist.bio}
                </p>
              </section>

              {/* 2-Column Instructional Grid (Key Concept + Course Application) */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div
                  className={`rounded-2xl p-5 bg-white dark:bg-[#161C29] border ${petalStyle.borderAccent} space-y-2.5`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-9 h-9 rounded-xl ${petalStyle.softBg} ${petalStyle.textAccent} inline-flex items-center justify-center shrink-0`}
                    >
                      <Lightbulb className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${petalStyle.textAccent}`}
                    >
                      Conceito-Chave
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                    {scientist.keyConceptTitle}
                  </h3>
                  <p className="font-ui text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {scientist.keyConceptSummary}
                  </p>
                </div>

                <div className="rounded-2xl p-5 bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-[#00C2CB]/12 dark:bg-[#00C2CB]/18 text-[#007B82] dark:text-[#4AEBF2] inline-flex items-center justify-center shrink-0">
                        <Compass className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#007B82] dark:text-[#4AEBF2]">
                        Aplicação na Formação
                      </span>
                    </div>
                    <p className="font-ui text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {scientist.courseApplication}
                    </p>
                  </div>

                  <Link
                    to={scientist.relatedRoute}
                    onClick={onClose}
                    className="min-h-[40px] px-3.5 rounded-xl bg-[#08151E] hover:bg-[#102534] dark:bg-[#2DD4BF] dark:hover:bg-[#14B8A6] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors self-start whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    {scientist.relatedRouteLabel}
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </div>
              </div>

              {/* Verified Seminal Publications */}
              <section aria-label="Principais artigos científicos" className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#2DD4BF] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Principais Artigos & Obras Verificadas
                  </p>
                  <span className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                    Links diretos DOI / Acadêmico
                  </span>
                </div>

                <div className="divide-y divide-[#E4DDD0] dark:divide-[#252E42] rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] overflow-hidden">
                  {scientist.publications.map((pub) => (
                    <div
                      key={pub.title}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF7F2]/70 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                          <span className="font-bold text-[#162033] dark:text-white tabular-nums">
                            {pub.year}
                          </span>
                          <span>·</span>
                          <span className="truncate">{pub.journal}</span>
                        </div>
                        <h4 className="font-editorial text-base font-semibold text-[#162033] dark:text-white leading-snug">
                          {pub.title}
                        </h4>
                        <p className="font-ui text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          {pub.insight}
                        </p>
                        <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                          {pub.authors}
                          {pub.doi ? ` · DOI: ${pub.doi}` : ""}
                        </p>
                      </div>

                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 bg-[#FAF7F2] dark:bg-[#0F1420] hover:border-[#00C2CB] dark:hover:border-[#00C2CB] text-[#162033] dark:text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        Acessar Artigo
                        <ExternalLink className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Footer Navigation Between Thinkers */}
            <footer className="px-5 sm:px-8 py-3.5 bg-white dark:bg-[#0F1420] border-t border-[#E4DDD0] dark:border-[#273043] flex items-center justify-between gap-3 shrink-0">
              {prevScientist ? (
                <button
                  type="button"
                  onClick={() => onSelectScientist(prevScientist)}
                  className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#FAF7F2] dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate max-w-[120px] sm:max-w-[200px]">
                    {prevScientist.name}
                  </span>
                </button>
              ) : (
                <span />
              )}

              <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-400 whitespace-nowrap shrink-0">
                {scientist.order} / 0{SCIENTISTS_DOSSIER.length}
              </span>

              {nextScientist ? (
                <button
                  type="button"
                  onClick={() => onSelectScientist(nextScientist)}
                  className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#FAF7F2] dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span className="truncate max-w-[120px] sm:max-w-[200px]">
                    {nextScientist.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              ) : (
                <span />
              )}
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
