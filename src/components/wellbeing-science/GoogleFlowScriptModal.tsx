import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Clapperboard, Copy, Film, Mic, Sparkles, X } from "lucide-react";
import {
  WELLBEING_REEL_DURATION_LABEL,
  WELLBEING_REEL_SCENES,
  serializeGoogleFlowScript,
} from "@/lib/wellbeing-science/wellbeingReelStoryboard";

interface GoogleFlowScriptModalProps {
  open: boolean;
  onClose: () => void;
}

function formatSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function GoogleFlowScriptModal({ open, onClose }: GoogleFlowScriptModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === key ? null : curr));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted iframe contexts
    }
  };

  const modalNode = (
    <div
      className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-6 bg-[#0B1220]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="google-flow-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] rounded-3xl bg-[#FAF9F5] dark:bg-[#141B2B] text-[#162033] dark:text-[#F6F2EB] border border-[#E4DDD0] dark:border-[#29354E] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Institute Rainbow Top Hairline */}
        <div
          className="h-1.5 w-full shrink-0"
          style={{
            background:
              "linear-gradient(90deg, #D71765 0%, #FEA917 25%, #FFBD0C 50%, #4EAD2B 75%, #00C2CB 100%)",
          }}
          aria-hidden="true"
        />

        {/* Header */}
        <div className="px-5 sm:px-7 py-5 border-b border-[#E6DFD2] dark:border-[#243047] bg-white dark:bg-[#171F30] flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B6E75] dark:text-[#2DD4BF]">
              <Clapperboard className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Storyboard Cinematográfico · Pronto para Google Flow (Veo)</span>
            </p>
            <h3
              id="google-flow-modal-title"
              className="font-display font-bold text-xl sm:text-2xl text-[#162033] dark:text-white mt-0.5"
            >
              Roteiro Mestre das 6 Cenas ({WELLBEING_REEL_DURATION_LABEL})
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 mt-1">
              Copie os prompts cena a cena para gerar o vídeo definitivo no Google Flow quando
              quiser — o player já está pronto para receber o `.mp4` final.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar roteiro Google Flow"
            className="w-10 h-10 rounded-xl border border-[#E4DDD0] dark:border-[#2B3750] flex items-center justify-center text-[#4A5568] dark:text-slate-300 hover:bg-[#EFEAE0] dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable 6-Scene Storyboard */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
          {WELLBEING_REEL_SCENES.map((scene) => (
            <div
              key={scene.id}
              className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="px-2.5 py-1 rounded-lg text-xs font-bold text-white tabular-nums"
                    style={{ backgroundColor: scene.accentHex }}
                  >
                    Cena {scene.sceneNumber}
                  </span>
                  <h4 className="font-display font-bold text-base text-[#162033] dark:text-white">
                    {scene.title}
                  </h4>
                </div>
                <span className="font-mono text-xs font-semibold text-[#5B6475] dark:text-slate-400">
                  {formatSec(scene.startSec)} – {formatSec(scene.endSec)} ({scene.durationSec}s)
                </span>
              </div>

              {/* PT-BR Narration */}
              <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#111726] border border-[#EAE3D7] dark:border-[#242D3F] p-3.5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B6E75] dark:text-[#2DD4BF] mb-1">
                  <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Locução PT-BR</span>
                </p>
                <p className="text-sm text-[#162033] dark:text-slate-100 leading-relaxed italic">
                  “{scene.narrationPtBr}”
                </p>
              </div>

              {/* Technical Direction */}
              <div className="grid sm:grid-cols-2 gap-3 text-xs text-[#4A5568] dark:text-slate-300">
                <p>
                  <strong className="text-[#162033] dark:text-white">Câmera:</strong>{" "}
                  {scene.googleFlowSpec.cameraDirection}
                </p>
                <p>
                  <strong className="text-[#162033] dark:text-white">Iluminação:</strong>{" "}
                  {scene.googleFlowSpec.lightingSpec}
                </p>
                <p>
                  <strong className="text-[#162033] dark:text-white">Motion Graphic:</strong>{" "}
                  {scene.motionOverlay.bigStat} — {scene.motionOverlay.statCaption}
                </p>
                <p>
                  <strong className="text-[#162033] dark:text-white">Trilha / Áudio:</strong>{" "}
                  {scene.googleFlowSpec.audioMood}
                </p>
              </div>

              {/* Ready-to-Paste Google Flow / Veo Prompt */}
              <div className="rounded-xl bg-[#F5F1E8] dark:bg-[#101624] border border-[#E4DDD0] dark:border-[#242D3F] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A5A00] dark:text-[#FFBD0C]">
                    <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Prompt Google Flow / Veo (EN)</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(scene.id, scene.googleFlowSpec.veoPromptEn)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#192338] border border-[#DFD7C8] dark:border-[#2C364D] text-[11px] font-bold text-[#162033] dark:text-white hover:border-[#0B6E75] transition-colors cursor-pointer"
                  >
                    {copiedId === scene.id ? (
                      <>
                        <Check className="w-3 h-3 text-[#4EAD2B]" aria-hidden="true" />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Copiar prompt</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="font-mono text-[11px] leading-relaxed text-[#334155] dark:text-slate-300">
                  {scene.googleFlowSpec.veoPromptEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer with Full Script Copy */}
        <div className="px-5 sm:px-7 py-4 border-t border-[#E6DFD2] dark:border-[#243047] bg-white dark:bg-[#171F30] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="inline-flex items-center gap-1.5 text-xs text-[#5B6475] dark:text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Compatível com Google Flow (Veo 3 / 3.1) · 6 cenas de 10–12s</span>
          </p>
          <button
            type="button"
            onClick={() => copyText("full-script", serializeGoogleFlowScript())}
            className="min-h-[40px] px-4 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#FFBD0C] dark:text-[#162033] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            {copiedId === "full-script" ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Roteiro completo copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copiar roteiro completo (6 cenas)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalNode, document.body);
}
