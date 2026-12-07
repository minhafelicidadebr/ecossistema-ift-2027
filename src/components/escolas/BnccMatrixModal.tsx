import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  Globe2,
  Heart,
  MessageCircle,
  Microscope,
  Palette,
  Scale,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  filterBnccCompetencies,
  getBnccCoverageSummary,
  type BnccIconKey,
  type BnccTrackFilter,
} from "@/lib/escolas/bnccAndMeasurementEngine";

interface BnccMatrixModalProps {
  open: boolean;
  onClose: () => void;
}

const ICON_MAP: Record<BnccIconKey, typeof BookOpen> = {
  book: BookOpen,
  microscope: Microscope,
  palette: Palette,
  message: MessageCircle,
  cpu: Cpu,
  compass: Compass,
  scale: Scale,
  heart: Heart,
  users: Users,
  globe: Globe2,
};

const TRACK_FILTERS: readonly { id: BnccTrackFilter; label: string }[] = [
  { id: "todas", label: "Todas (10)" },
  { id: "alunos", label: "Trilha Alunos" },
  { id: "educadores", label: "Trilha Educadores" },
  { id: "dinamicas", label: "Dinâmicas, Roleta & IA" },
];

export default function BnccMatrixModal({ open, onClose }: BnccMatrixModalProps) {
  const [activeFilter, setActiveFilter] = useState<BnccTrackFilter>("todas");
  const summary = useMemo(() => getBnccCoverageSummary(), []);
  const items = useMemo(() => filterBnccCompetencies(activeFilter), [activeFilter]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bncc-matrix-modal-title"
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
            className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF9F5] dark:bg-[#131A29] border border-[#E4DDD0] dark:border-[#273043] shadow-2xl"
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
                <div className="flex items-center gap-2 text-[#0B6E75] dark:text-[#2DD4BF]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                    Matriz Pedagógica Oficial · BNCC Integral
                  </p>
                </div>
                <h2
                  id="bncc-matrix-modal-title"
                  className="text-xl sm:text-2xl font-display font-bold text-[#162033] dark:text-white mt-1 leading-tight"
                >
                  Alinhamento Integral às {summary.total} Competências Gerais da BNCC
                </h2>
                <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 mt-1">
                  <strong>{summary.directCount} competências com aderência direta</strong> nos módulos,
                  dinâmicas e IA + <strong>{summary.transversalCount} transversais aplicadas</strong>{" "}
                  na cultura escolar, repertório cultural e argumentação científica.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar matriz das 10 Competências da BNCC"
                className="w-10 h-10 rounded-full bg-white dark:bg-[#1C2538] border border-[#DDD5C7] dark:border-[#2F3A52] text-[#162033] dark:text-slate-200 flex items-center justify-center shrink-0 hover:bg-[#F1ECE2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              {/* Filtros limpos por trilha */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Filtrar Competências da BNCC por frente do ecossistema"
                  className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EAE3D7]/90 dark:bg-[#1B2336] border border-[#DDD5C7] dark:border-[#273043]"
                >
                  {TRACK_FILTERS.map((filter) => {
                    const isSelected = filter.id === activeFilter;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveFilter(filter.id)}
                        className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? "bg-white dark:bg-[#111622] text-[#162033] dark:text-white shadow-sm"
                            : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs font-mono font-semibold text-[#4A5568] dark:text-slate-300 tabular-nums">
                  Exibindo {items.length} de {summary.total} competências
                </p>
              </div>

              {/* Grid Gráfico-Instrucional das 10 Competências */}
              <div className="grid md:grid-cols-2 gap-4">
                {items.map((item) => {
                  const Icon = ICON_MAP[item.iconKey];
                  const isDirect = item.alignment === "direta";
                  return (
                    <article
                      key={item.code}
                      className="rounded-2xl bg-white dark:bg-[#182032] border border-[#E4DDD0] dark:border-[#273043] p-5 flex flex-col justify-between shadow-xs"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white shadow-xs"
                              style={{ backgroundColor: item.accentHex }}
                            >
                              <Icon className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A5568] dark:text-slate-400">
                                {item.code} · BNCC
                              </span>
                              <h3 className="font-display font-bold text-base text-[#162033] dark:text-white leading-snug">
                                {item.title}
                              </h3>
                            </div>
                          </div>

                          <span
                            className={`text-[10px] font-mono font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-md shrink-0 ${
                              isDirect
                                ? "bg-[#EFFCFC] text-[#0B6E75] dark:bg-[#0B6E75]/25 dark:text-[#2DD4BF]"
                                : "bg-[#FFF8E6] text-[#8A5A00] dark:bg-[#FFBD0C]/15 dark:text-[#FFBD0C]"
                            }`}
                          >
                            {isDirect ? "Aderência Direta" : "Transversal"}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed mb-3.5">
                          {item.classroomPractice}
                        </p>

                        <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#121826] border border-[#EAE3D7] dark:border-[#252E42] p-3 space-y-1.5">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                            Como acontece no Ecossistema
                          </p>
                          <ul className="space-y-1">
                            {item.ecosystemTouchpoints.map((tp) => (
                              <li
                                key={tp}
                                className="text-xs text-[#162033] dark:text-slate-200 flex items-start gap-1.5"
                              >
                                <CheckCircle2
                                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                  style={{ color: item.accentHex }}
                                  aria-hidden="true"
                                />
                                <span>{tp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-[#EFEAE0] dark:border-[#252E42] flex items-center gap-2 text-[11px] font-semibold text-[#4A5568] dark:text-slate-300">
                        <Award
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: item.accentHex }}
                          aria-hidden="true"
                        />
                        <span>Evidência: {item.evidenceIndicator}</span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Nota Pedagógica Final */}
              <div className="rounded-2xl bg-[#162033] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#FFBD0C]">
                    Pronto para o Projeto Político-Pedagógico (PPP) da sua escola
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                    Toda a trilha de Ciência do Bem-Estar para Adolescentes, a Formação de Educadores,
                    a Provinha da Alegria e o Estúdio Educador IA podem ser documentados diretamente
                    no PPP e nas evidências da BNCC sem exigir disciplinas extras na grade.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] px-5 rounded-xl bg-white text-[#162033] hover:bg-[#F3EFE6] text-xs font-bold transition-colors shrink-0 cursor-pointer"
                >
                  Entendi, voltar
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
