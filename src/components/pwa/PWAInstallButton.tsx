import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Download, Share, Smartphone, X } from "lucide-react";
import { usePWAInstall } from "@/hooks/usePWAInstall";
import { cn } from "@/lib/utils";

interface PWAInstallButtonProps {
  /** Mostra instruções mesmo em navegadores desktop sem beforeinstallprompt ativo (ex.: página de auditoria). */
  alwaysShowGuide?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Botão in-app de instalação PWA padrão App Store.
 * - Oculta-se automaticamente quando o app já está rodando em modo standalone.
 * - Dispara prompt nativo no Chrome/Edge/Android quando disponível.
 * - Exibe guia passo a passo acessível para iOS Safari (e desktop quando `alwaysShowGuide`).
 */
export default function PWAInstallButton({
  alwaysShowGuide = false,
  compact = false,
  className,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowGuide(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  if (!isInstallable && !isIOS && !alwaysShowGuide) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  const guideModal =
    showGuide && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setShowGuide(false);
              }
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 text-card-foreground shadow-lg">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Experiência Nativa (PWA)
                </p>
                <h2
                  id="pwa-install-guide-title"
                  className="mt-1 font-display text-lg font-bold text-foreground"
                >
                  Instalar Minha Felicidade na Tela Inicial
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Fechar instruções de instalação"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary">01</span>
                  <span>
                    No Safari, toque no botão{" "}
                    <strong className="inline-flex items-center gap-1 text-foreground">
                      Compartilhar <Share className="h-3.5 w-3.5" />
                    </strong>{" "}
                    na barra inferior.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary">02</span>
                  <span>
                    Role o menu e selecione{" "}
                    <strong className="text-foreground">Adicionar à Tela de Início</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary">03</span>
                  <span>
                    Toque em <strong className="text-foreground">Adicionar</strong> para abrir em
                    tela cheia como aplicativo nativo.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary">01</span>
                  <span>
                    No Chrome, Edge ou Android, toque no ícone de{" "}
                    <strong className="text-foreground">Instalar aplicativo</strong> na barra de
                    endereços ou no menu do navegador.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary">02</span>
                  <span>
                    Confirme em <strong className="text-foreground">Instalar</strong> para acessar
                    o Minha Felicidade em modo standalone com abertura instantânea.
                  </span>
                </li>
              </ol>
            )}

            <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
              Privacidade escolar (LGPD): o modo offline armazena apenas recursos visuais estáticos;
              dados de sessão e registros de estudantes nunca ficam em cache compartilhado.
            </p>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Entendi
            </button>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        data-testid="pwa-install-btn"
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted whitespace-nowrap shrink-0",
          compact ? "h-9 px-2.5 text-xs font-semibold" : "min-h-[40px] px-3.5 text-xs font-semibold",
          className,
        )}
        aria-label="Instalar aplicativo Minha Felicidade na tela inicial"
      >
        {isInstallable ? (
          <Download className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
        ) : (
          <Smartphone className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
        )}
        <span>{compact ? "Instalar App" : "Instalar como App"}</span>
      </button>

      {guideModal}
    </>
  );
}
