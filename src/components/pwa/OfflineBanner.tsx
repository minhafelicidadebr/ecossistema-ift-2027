import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

/**
 * Aviso discreto de conectividade offline — sem animações pulsantes decorativas
 * e com contraste AA, respeitando a área segura inferior.
 */
export default function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="offline-banner"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-md items-center gap-2.5 rounded-md border border-amber-500/40 bg-card px-4 py-2.5 text-xs font-medium text-foreground shadow-md safe-bottom"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
      <span>
        Sem conexão com a internet. Recursos visuais estão disponíveis; sincronize ao reconectar.
      </span>
    </div>
  );
}
