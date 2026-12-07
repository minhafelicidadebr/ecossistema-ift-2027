import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Clapperboard, Copy, Film, Sparkles, X } from "lucide-react";
import {
  serializeDeckForGoogleFlow,
  type CinemaDeckDefinition,
} from "@/lib/wellbeing-science/moduleCinemaStoryboards";

interface DeckGoogleFlowModalProps {
  deck: CinemaDeckDefinition;
  open: boolean;
  onClose: () => void;
}

export default function DeckGoogleFlowModal({ deck, open, onClose }: DeckGoogleFlowModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#0D1524]/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deck-google-flow-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-[#FAF9F5] dark:bg-[#131A29] border border-[#E4DDD0] dark:border-[#273043] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="h-1.5 w-full shrink-0"
          style={{
            background:
              "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
          }}
        />

        <div className="px-6 py-5 bg-white dark:bg-[#171F30] border-b border-[#E8E2D5] dark:border-[#242D3F] flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
              <Clapperboard className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Roteiro &amp; Prompts Google Flow / Veo · {deck.durationLabel}</span>
            </p>
            <h3
              id="deck-google-flow-title"
              className="font-display font-bold text-xl sm:text-2xl text-[#162033] dark:text-white mt-1"
            >
              {deck.footerTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 mt-1">
              Copie cada cena ou o roteiro completo com direção de câmera ARRI Alexa, iluminação
              Golden Hour e narração PT-BR pronta para renderização no Google Flow.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar roteiro Google Flow"
            className="w-9 h-9 rounded-xl border border-[#E4DDD0] dark:border-[#2C364D] flex items-center justify-center text-[#4A5568] dark:text-slate-300 hover:bg-[#FAF9F5] dark:hover:bg-[#1E293B] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="rounded-2xl bg-gradient-to-r from-[#FFFDF7] via-[#F7F3E8] to-[#EFFCFC] dark:from-[#171F30] dark:to-[#132930] border border-[#E4DDD0] dark:border-[#273043] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Film className="w-5 h-5 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
              <div className="text-xs text-[#334155] dark:text-slate-200 leading-relaxed">
                <strong className="text-[#162033] dark:text-white">
                  {deck.scenes.length} cenas consolidadas · {deck.durationLabel} · Voz {deck.voiceName} · 16:9 High-Key
                </strong>
                <br />
                Duração otimizada (entre 1min e 1min15s) para máxima retenção sem desperdício de
                créditos. Ao renderizar o <code>.mp4</code> final, basta apontar em{" "}
                <code>masterVideoUrl</code>.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => copyText(serializeDeckForGoogleFlow(deck), "all")}
                className="min-h-[40px] px-4 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#FFBD0C] dark:text-[#162033] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer"
              >
                {copiedId === "all" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Roteiro copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar roteiro completo</span>
                  </>
                )}
              </button>
              <a
                href="https://labs.google/fx/tools/flow"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 rounded-xl border border-[#0B6E75]/35 text-[#0B6E75] dark:text-[#2DD4BF] hover:bg-[#EFFCFC] dark:hover:bg-[#0B6E75]/20 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
              >
                <span>Abrir Google Flow</span>
              </a>
            </div>
          </div>

          {/* Anti-cut-off & Credit Economy Editing Protocol */}
          <div className="rounded-2xl bg-[#FFFBEB] dark:bg-amber-950/25 border border-[#F6D365] dark:border-amber-500/35 p-4 space-y-1.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A5B00] dark:text-[#FCD34D] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Protocolo Anti-Corte de Fala &amp; Economia de Créditos (Google Flow)</span>
            </p>
            <p className="text-xs text-[#334155] dark:text-slate-200 leading-relaxed">
              Para o Google Flow <strong>nunca cortar o final da frase</strong> nem gastar créditos
              com takes perdidos: gere cada cena abaixo como{" "}
              <strong>B-roll cinematográfico limpo de 8s (sem lip-sync falado)</strong> — todos os
              prompts já incluem <em>1,5s de quadro estável no final</em> para edição limpa — e
              aplique a <strong>Locução PT-BR</strong> limpa por cima na montagem final (CapCut,
              Premiere ou DaVinci).
            </p>
          </div>

          <div className="space-y-3">
            {deck.scenes.map((scene) => (
              <div
                key={scene.id}
                className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold text-white"
                      style={{ backgroundColor: scene.accentHex }}
                    >
                      {scene.sceneNumber}
                    </span>
                    <div>
                      <h4 className="font-display font-bold text-sm text-[#162033] dark:text-white">
                        {scene.title}
                      </h4>
                      <p className="text-[11px] font-mono text-[#5B6475] dark:text-slate-400">
                        {scene.startSec}s–{scene.startSec + scene.durationSec}s ·{" "}
                        {scene.googleFlowSpec.cameraAndLens}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyText(scene.googleFlowSpec.veoPromptEn, scene.id)}
                    className="px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C364D] hover:border-[#0B6E75] text-[11px] font-bold text-[#162033] dark:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedId === scene.id ? (
                      <>
                        <Check className="w-3 h-3 text-[#4EAD2B]" />
                        <span>Prompt copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copiar Prompt Veo</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-[#334155] dark:text-slate-200 leading-relaxed bg-[#FAF9F5] dark:bg-[#111726] rounded-xl px-3 py-2 border border-[#EFEAE0] dark:border-[#242D3F]">
                  <span className="font-bold text-[#0B6E75] dark:text-[#2DD4BF]">Locução PT-BR: </span>
                  “{scene.narrationPtBr}”
                </p>

                <div className="text-[11px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  <span className="font-bold text-[#162033] dark:text-white inline-flex items-center gap-1 mr-1">
                    <Sparkles className="w-3 h-3 text-[#D97706]" />
                    Prompt Google Flow / Veo (EN):
                  </span>
                  <span className="font-mono text-[11px]">{scene.googleFlowSpec.veoPromptEn}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
