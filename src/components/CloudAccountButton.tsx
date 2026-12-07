import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Cloud, Flame, Loader2, LogIn, LogOut, Star } from "lucide-react";
import { toast } from "sonner";
import { useFirebase } from "@/contexts/FirebaseContext";

interface CloudAccountButtonProps {
  compact?: boolean;
}

const CloudAccountButton = ({ compact = false }: CloudAccountButtonProps) => {
  const { authReady, user, profile, syncStatus, signInWithGoogle, signOutCloud } = useFirebase();
  const [menuOpen, setMenuOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [menuOpen]);

  const handleSignIn = async () => {
    setBusy(true);
    try {
      const signedUser = await signInWithGoogle();
      if (signedUser) {
        toast.success("Conta conectada com sucesso!", {
          description: "Seu progresso nos 3 aplicativos está salvo na nuvem.",
        });
      }
    } catch {
      toast.error("Não foi possível entrar com o Google agora. Tente novamente.");
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await signOutCloud();
      setMenuOpen(false);
      toast.info("Você saiu da conta. Seu histórico permanece seguro na nuvem.");
    } finally {
      setBusy(false);
    }
  };

  if (!authReady) {
    return (
      <div
        className="h-[38px] w-[38px] rounded-xl border border-border bg-card flex items-center justify-center shrink-0"
        aria-hidden="true"
      >
        <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => void handleSignIn()}
        disabled={busy}
        title="Entrar com Google para salvar seu progresso na nuvem entre dispositivos"
        className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] rounded-xl border border-[#0F766E]/35 bg-[#0F766E] text-white hover:bg-[#115E59] dark:bg-[#2DD4BF] dark:text-[#0B1220] dark:border-[#2DD4BF] dark:hover:opacity-95 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60 ${
          compact ? "px-2.5" : "px-3"
        }`}
      >
        {busy ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />
        ) : (
          <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span className={compact ? "hidden xl:inline" : "hidden sm:inline"}>Salvar na nuvem</span>
      </button>
    );
  }

  const firstName = (profile?.displayName || user.displayName || user.email || "Conta")
    .split(" ")[0]
    .slice(0, 18);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label="Conta conectada e progresso na nuvem"
        className="inline-flex items-center gap-2 min-h-[38px] px-2.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={firstName}
            className="h-6 w-6 rounded-full object-cover border border-border shrink-0"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className="h-6 w-6 rounded-full bg-teal-700 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
            {firstName.slice(0, 1).toUpperCase()}
          </span>
        )}
        <span className="hidden xl:inline max-w-[96px] truncate">{firstName}</span>
        {syncStatus === "syncing" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-teal-600 shrink-0" aria-hidden="true" />
        ) : (
          <Cloud className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0" aria-hidden="true" />
        )}
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-72 rounded-2xl bg-card text-foreground border border-border shadow-[0_20px_50px_rgba(15,23,42,0.22)] z-50 overflow-hidden"
        >
          <div className="p-4 border-b border-border bg-muted/40 space-y-1">
            <p className="text-sm font-semibold text-foreground truncate">
              {profile?.displayName || user.displayName || "Estudante"}
            </p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            <div className="pt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-teal-700 dark:text-teal-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {syncStatus === "syncing"
                  ? "Sincronizando progresso..."
                  : "Progresso salvo na nuvem (3 apps)"}
              </span>
            </div>
          </div>

          <div className="p-3 grid grid-cols-2 gap-2 border-b border-border">
            <div className="rounded-xl border border-border bg-background px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                Pontos IFT
              </p>
              <p className="mt-0.5 text-sm font-bold text-foreground inline-flex items-center gap-1 tabular-nums">
                <Star className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                {profile?.totalPoints ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                Sequência
              </p>
              <p className="mt-0.5 text-sm font-bold text-foreground inline-flex items-center gap-1 tabular-nums">
                <Flame className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
                {profile?.streakDays ?? 0}d
              </p>
            </div>
          </div>

          <div className="p-2">
            <button
              type="button"
              onClick={() => void handleSignOut()}
              disabled={busy}
              className="w-full min-h-[38px] px-3 rounded-xl text-xs font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-between transition-colors cursor-pointer"
            >
              <span>Sair da conta</span>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CloudAccountButton;
