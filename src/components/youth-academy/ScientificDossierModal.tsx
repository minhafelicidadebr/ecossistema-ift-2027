import { useEffect } from "react";
import {
  BookOpen,
  ExternalLink,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { InteractiveScientificArticle } from "@/lib/youth-academy/interactiveArticlesData";
import { getScientificDossier } from "@/lib/youth-academy/scientificDossiersData";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

interface Props {
  article: InteractiveScientificArticle;
  open: boolean;
  onClose: () => void;
}

export default function ScientificDossierModal({ article, open, onClose }: Props) {
  const dossier = getScientificDossier(article.id);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scientific-dossier-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-card text-foreground border border-border shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-5 sm:p-6 bg-card/95 backdrop-blur-md border-b border-border">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
              Dossiê Científico Verificado · {article.evidenceLevel}
            </p>
            <h2
              id="scientific-dossier-title"
              className="font-editorial text-xl sm:text-2xl font-semibold text-foreground leading-snug"
            >
              {article.title}
            </h2>
            <p className="text-xs text-muted-foreground">
              {article.authors} · {article.journal} ({article.year})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Dossiê Científico"
            className="min-h-[40px] min-w-[40px] rounded-xl border border-border bg-muted/40 hover:bg-muted text-foreground inline-flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">
              Resumo Jovem em 30 Segundos
            </p>
            <p className="text-sm text-foreground/95 leading-relaxed">{dossier.summary30s}</p>
          </div>

          <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 border border-border p-4 space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tradução para a Vida Real</span>
            </p>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              {dossier.youthHumorHook}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">
                Amostra & Metodologia
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {dossier.sampleAndMethod}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Rigor PAA v2.0</span>
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {dossier.paaIntegrityNote}
              </p>
            </div>
          </div>

          {/* Clickable Sources */}
          <div className="space-y-2.5 pt-2 border-t border-border">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">
              Fontes Científicas & Referências Originais
            </p>
            <div className="space-y-2">
              {dossier.sources.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-xl border border-border bg-muted/30 hover:bg-muted/70 px-4 py-3 transition-colors group"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-semibold text-foreground group-hover:text-[#0F766E] dark:group-hover:text-[#5EEAD4] transition-colors inline-flex items-center gap-1.5">
                      {src.type === "video" ? (
                        <PlayCircle className="w-3.5 h-3.5 shrink-0 text-[#D96B16]" aria-hidden="true" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5 shrink-0 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                      )}
                      <span>{src.label}</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-snug">{src.citation}</p>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
            <p className="text-[11px] text-muted-foreground max-w-sm">
              Conteúdo educacional baseado em evidências. Não substitui avaliação médica ou psicológica.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                openGlobalAlegriaChat({ prompt: dossier.alegriaDebriefPrompt });
              }}
              className="min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Debriefing com a AlegrIA</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
