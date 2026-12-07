import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const THEME_STORAGE_KEY = "mf_theme_v2";
const THEME_EVENT_NAME = "mf-theme-change";

function readInitialDarkState(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.classList.contains("dark")) return true;
  return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
}

export default function DarkModeToggle() {
  const [dark, setDark] = useState<boolean>(readInitialDarkState);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const onThemeChange = (event: Event) => {
      const custom = event as CustomEvent<{ dark: boolean }>;
      if (typeof custom.detail?.dark === "boolean") {
        setDark(custom.detail.dark);
      }
    };
    window.addEventListener(THEME_EVENT_NAME, onThemeChange);
    return () => window.removeEventListener(THEME_EVENT_NAME, onThemeChange);
  }, []);

  const applyTheme = (nextDark: boolean) => {
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    window.dispatchEvent(new CustomEvent(THEME_EVENT_NAME, { detail: { dark: nextDark } }));
  };

  return (
    <div
      role="group"
      aria-label="Alternar tema claro e escuro"
      className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-[#1A2233] border border-slate-200 dark:border-[#2C364D]"
    >
      <button
        type="button"
        onClick={() => applyTheme(false)}
        aria-pressed={!dark}
        aria-label="Ativar modo claro luminoso"
        title="Modo Claro Luminoso"
        className={`min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
          !dark
            ? "bg-white text-[#D97706] shadow-sm"
            : "text-slate-400 hover:text-amber-300"
        }`}
      >
        <Sun className="w-4 h-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => applyTheme(true)}
        aria-pressed={dark}
        aria-label="Ativar modo escuro"
        title="Modo Escuro"
        className={`min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
          dark
            ? "bg-[#263147] text-[#38BDF8] shadow-sm"
            : "text-slate-500 hover:text-slate-900"
        }`}
      >
        <Moon className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
