import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Compass,
  Copy,
  ExternalLink,
  Globe2,
  HeartHandshake,
  PlayCircle,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import {
  FAMILY_TED_GALLERY,
  FIB_9_DIMENSIONS_MATRIX,
  PERMA_OPPORTUNITIES_MATRIX,
  PERMA_PILLAR_META,
  getOpportunitiesSummaryStats,
  type DimensionOpportunityRow,
  type PermaPillarCode,
} from "@/lib/provinha-da-alegria/adaptiveRewardEngine";

type MatrixTab = "perma" | "fib" | "teds";

interface PermaFibOpportunitiesModalProps {
  open: boolean;
  onClose: () => void;
  initialTab?: MatrixTab;
  highlightedPillar?: PermaPillarCode;
}

export function PermaFibOpportunitiesModal({
  open,
  onClose,
  initialTab = "perma",
  highlightedPillar,
}: PermaFibOpportunitiesModalProps) {
  const [activeTab, setActiveTab] = useState<MatrixTab>(initialTab);
  const [copiedTedId, setCopiedTedId] = useState<string | null>(null);
  const stats = getOpportunitiesSummaryStats();

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
    }
  }, [initialTab, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, open]);

  const handleCopyTedShare = (ted: (typeof FAMILY_TED_GALLERY)[number]) => {
    const shareText = [
      `Sugestão TED da Provinha da Alegria (${ted.catalogCode}): "${ted.titlePt}" — ${ted.speaker}`,
      `Por que vale assistir em família: ${ted.whyItMattersSummary}`,
      `O que traz para casa: ${ted.whatItBringsToFamily}`,
      `Pergunta para conversar juntos: ${ted.familyTableQuestion}`,
      `Assistir: ${ted.directUrl}`,
    ].join("\n");

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(shareText).catch(() => undefined);
    }
    setCopiedTedId(ted.id);
    window.setTimeout(() => setCopiedTedId(null), 2400);
  };

  const renderMatrixRows = (rows: readonly DimensionOpportunityRow[]) => (
    <div className="space-y-2.5">
      {rows.map((row) => {
        const isHighlighted = highlightedPillar && row.code === highlightedPillar;
        return (
          <div
            key={row.id}
            className={`rounded-2xl border p-4 transition-colors ${
              isHighlighted
                ? "bg-[#FFF9F3] dark:bg-amber-950/20 border-[#D71765] shadow-xs"
                : "bg-white dark:bg-[#131C2E] border-[#EAE2D1] dark:border-slate-800"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex items-center justify-center min-w-[36px] h-8 px-2 rounded-lg text-white font-mono text-xs font-extrabold shadow-xs"
                  style={{ backgroundColor: row.accentHex }}
                >
                  {row.code}
                </span>
                <div>
                  <h4 className="font-editorial text-base font-bold text-[#162033] dark:text-white leading-snug">
                    {row.dimensionName}
                  </h4>
                  {isHighlighted && (
                    <p className="text-[11px] font-bold text-[#D71765] dark:text-pink-300">
                      Dimensão priorizada no seu perfil adaptativo atual
                    </p>
                  )}
                </div>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#5B6475] dark:text-slate-400">
                {row.modalityCount} modalidades
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-[#FAF8F2] dark:bg-slate-900/70 border border-[#EFE8DA] dark:border-slate-800 p-3 space-y-1">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                  Premiações Digitais
                </p>
                <p className="text-[#334155] dark:text-slate-200 leading-relaxed">
                  {row.digitalPrizes}
                </p>
              </div>

              <div className="rounded-xl bg-[#FAF8F2] dark:bg-slate-900/70 border border-[#EFE8DA] dark:border-slate-800 p-3 space-y-1">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-300">
                  Descontos &amp; Parceiros
                </p>
                <p className="text-[#334155] dark:text-slate-200 leading-relaxed">
                  {row.courseOrVoucherBenefit}
                </p>
              </div>

              <div className="rounded-xl bg-[#F4FBF6] dark:bg-emerald-950/20 border border-[#CFEAD7] dark:border-emerald-800/40 p-3 space-y-1">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-300">
                  Ação Real, Física &amp; Coletiva
                </p>
                <p className="text-[#1E293B] dark:text-emerald-100 leading-relaxed font-medium">
                  {row.realPhysicalCollectiveAction}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="perma-fib-opportunities-title"
          data-testid="perma-fib-opportunities-modal"
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-5 bg-slate-950/75"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-5xl max-h-[90vh] rounded-[24px] bg-[#FFFDF8] dark:bg-[#0D1524] border border-[#E6D5A9] dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header Didático */}
            <header className="px-5 sm:px-7 py-5 border-b border-[#EDE4D2] dark:border-slate-800 bg-gradient-to-r from-[#FFFDF8] via-[#FEF9EC] to-[#EFFCFC] dark:from-[#0E1728] dark:via-[#121D32] dark:to-[#0E2126] shrink-0 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
                    Janela de Oportunidades · {stats.totalAwardModalities} Modalidades de Premiação
                  </p>
                  <h3
                    id="perma-fib-opportunities-title"
                    className="font-editorial text-xl sm:text-2xl font-bold text-[#162033] dark:text-white leading-tight"
                  >
                    Premiações Digitais, Descontos e Ações Reais em PERMA+V &amp; 9 Dimensões da FIB
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 max-w-3xl">
                    A Roleta conecta recompensas digitais imediatas a descontos em cursos de
                    bem-estar e ações físicas, coletivas e sociais na escola, na família e na
                    comunidade.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar janela de oportunidades PERMA+V e FIB"
                  className="w-10 h-10 rounded-xl border border-[#E4DAC6] dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#F5EFE2] dark:hover:bg-slate-800 text-[#162033] dark:text-slate-200 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* 3 Abas Limpas */}
              <div
                role="tablist"
                aria-label="Dimensões da Janela de Oportunidades"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F2ECE0] dark:bg-slate-900 border border-[#E5DAC5] dark:border-slate-800"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "perma"}
                  onClick={() => setActiveTab("perma")}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "perma"
                      ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                      : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                  <span>6 Dimensões PERMA+V ({stats.permaAwardModalities})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "fib"}
                  onClick={() => setActiveTab("fib")}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "fib"
                      ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                      : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  <Globe2 className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
                  <span>9 Dimensões da FIB ({stats.fibAwardModalities})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "teds"}
                  onClick={() => setActiveTab("teds")}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "teds"
                      ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                      : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  <PlayCircle className="w-3.5 h-3.5 text-[#D71765]" aria-hidden="true" />
                  <span>Galeria TED em Família ({stats.familyTedCount})</span>
                </button>
              </div>
            </header>

            {/* Corpo Rolável */}
            <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-4">
              {activeTab === "perma" && renderMatrixRows(PERMA_OPPORTUNITIES_MATRIX)}
              {activeTab === "fib" && renderMatrixRows(FIB_9_DIMENSIONS_MATRIX)}

              {activeTab === "teds" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {FAMILY_TED_GALLERY.map((ted) => {
                    const pillar = PERMA_PILLAR_META[ted.permaPillar];
                    const copied = copiedTedId === ted.id;
                    return (
                      <article
                        key={ted.id}
                        className="rounded-2xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-[#131C2E] p-4 space-y-3 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="font-mono text-[10px] font-extrabold uppercase tracking-wider"
                              style={{ color: pillar.colorHex }}
                            >
                              {ted.catalogCode} · {pillar.shortLabel}
                            </span>
                            <span className="font-mono text-[10px] text-[#5B6475] dark:text-slate-400">
                              {ted.durationLabel} · {ted.year}
                            </span>
                          </div>
                          <h4 className="font-editorial text-base font-bold text-[#162033] dark:text-white leading-snug">
                            {ted.titlePt}
                          </h4>
                          <p className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                            Palestrante: {ted.speaker}
                          </p>
                          <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                            <strong className="text-[#162033] dark:text-white">Por que importa:</strong>{" "}
                            {ted.whyItMattersSummary}
                          </p>
                          <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                            <strong className="text-[#162033] dark:text-white">
                              O que traz para a família:
                            </strong>{" "}
                            {ted.whatItBringsToFamily}
                          </p>
                          <div className="rounded-xl bg-[#FAF6EC] dark:bg-amber-950/20 border border-[#E6D5A9] dark:border-amber-800/40 p-2.5 text-[11px] text-[#2C2418] dark:text-amber-100">
                            <span className="font-bold">Pergunta para a mesa:</span> “
                            {ted.familyTableQuestion}”
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EFE8DA] dark:border-slate-800">
                          <a
                            href={ted.directUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-[#0B6E75] hover:bg-[#095A60] text-white text-xs font-bold transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Assistir TED</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopyTedShare(ted)}
                            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-[#D8CEB8] dark:border-slate-700 bg-[#FAF8F2] dark:bg-slate-900 hover:bg-[#EFE8DA] text-[#162033] dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                                <span>Resumo copiado!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copiar p/ Família</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <footer className="px-5 sm:px-7 py-3.5 border-t border-[#EDE4D2] dark:border-slate-800 bg-[#FAF6EC] dark:bg-[#0B1220] flex flex-wrap items-center justify-between gap-3 shrink-0 text-xs">
              <div className="flex flex-wrap items-center gap-3 text-[#5B6475] dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Compass className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />6 PERMA+V
                </span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Globe2 className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />9 Dimensões FIB
                </span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Tag className="w-3.5 h-3.5 text-[#D71765]" aria-hidden="true" />
                  {stats.courseDiscountsCount} Descontos em Cursos
                </span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  <HeartHandshake className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                  Ações Reais &amp; Coletivas
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] px-4 rounded-xl bg-[#162033] hover:bg-[#23324D] text-white text-xs font-bold cursor-pointer"
              >
                Voltar à Roleta
              </button>
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
