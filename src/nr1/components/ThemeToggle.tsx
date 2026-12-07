import { Moon, Sun } from "lucide-react";
import { useTheme } from "@nr1/hooks/useTheme";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

/**
 * Dual segmented Sol (Claro) / Lua (Escuro) switch synced with Portal Minha Felicidade.
 * Engineered for instant visual recognition and comfortable touch ergonomics on mobile, tablet & desktop.
 */
export default function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
  const { isDark, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Alternar modo claro (Sol) ou escuro (Lua)"
      data-testid="nr1-theme-toggle"
      className={`inline-flex items-center rounded-full border border-border/90 bg-muted/75 p-0.5 shadow-xs backdrop-blur-sm transition-colors dark:border-white/15 dark:bg-slate-900/90 ${className}`}
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={!isDark}
        aria-label="Ativar modo claro (Sol)"
        title="Modo Claro (Sol)"
        data-testid="nr1-theme-sol"
        className={`inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          showLabel ? "flex-1 min-h-[40px] px-3.5 text-xs" : "h-8 w-8 sm:h-8 sm:w-8"
        } ${
          !isDark
            ? "bg-white text-amber-600 shadow-sm ring-1 ring-amber-400/45"
            : "text-slate-400 hover:text-amber-300"
        }`}
      >
        <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
        {showLabel && <span>Modo Claro</span>}
      </button>

      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={isDark}
        aria-label="Ativar modo escuro (Lua)"
        title="Modo Escuro (Lua)"
        data-testid="nr1-theme-lua"
        className={`inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          showLabel ? "flex-1 min-h-[40px] px-3.5 text-xs" : "h-8 w-8 sm:h-8 sm:w-8"
        } ${
          isDark
            ? "bg-slate-800 text-sky-300 shadow-sm ring-1 ring-sky-400/40"
            : "text-slate-500 hover:text-slate-800"
        }`}
      >
        <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
        {showLabel && <span>Modo Escuro</span>}
      </button>
    </div>
  );
}
