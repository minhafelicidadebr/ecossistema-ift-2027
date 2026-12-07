import { useCallback, useEffect, useState } from "react";

export type AppThemeMode = "light" | "dark";

const PORTAL_THEME_STORAGE_KEY = "mf_theme_v2";
const PORTAL_THEME_EVENT = "mf-theme-change";
const NR1_THEME_EVENT = "ift-theme-change";

export function readStoredTheme(): AppThemeMode {
  try {
    const raw = localStorage.getItem(PORTAL_THEME_STORAGE_KEY);
    if (raw === "light" || raw === "dark") {
      return raw;
    }
  } catch {
    // Storage may be unavailable in restricted contexts
  }
  if (typeof document !== "undefined") {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }
  return "light";
}

export function applyThemeToDom(theme: AppThemeMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
    root.style.colorScheme = "light";
  }
  try {
    localStorage.setItem(PORTAL_THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

function parseThemeEventDetail(detail: unknown): AppThemeMode | null {
  if (detail === "light" || detail === "dark") {
    return detail;
  }
  if (detail && typeof detail === "object" && "dark" in detail) {
    return (detail as { dark?: boolean }).dark ? "dark" : "light";
  }
  return null;
}

export function useTheme() {
  const [theme, setThemeState] = useState<AppThemeMode>(() => readStoredTheme());

  useEffect(() => {
    const handleExternalChange = (event: Event) => {
      const custom = event as CustomEvent<unknown>;
      const parsed = parseThemeEventDetail(custom.detail);
      if (parsed) {
        setThemeState(parsed);
      } else {
        setThemeState(readStoredTheme());
      }
    };
    window.addEventListener(PORTAL_THEME_EVENT, handleExternalChange);
    window.addEventListener(NR1_THEME_EVENT, handleExternalChange);
    window.addEventListener("storage", handleExternalChange);
    return () => {
      window.removeEventListener(PORTAL_THEME_EVENT, handleExternalChange);
      window.removeEventListener(NR1_THEME_EVENT, handleExternalChange);
      window.removeEventListener("storage", handleExternalChange);
    };
  }, []);

  const setTheme = useCallback((next: AppThemeMode) => {
    applyThemeToDom(next);
    setThemeState(next);
    window.dispatchEvent(
      new CustomEvent<{ dark: boolean }>(PORTAL_THEME_EVENT, {
        detail: { dark: next === "dark" },
      }),
    );
    window.dispatchEvent(new CustomEvent<AppThemeMode>(NR1_THEME_EVENT, { detail: next }));
  }, []);

  const toggleTheme = useCallback(() => {
    const next: AppThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
  }, [theme, setTheme]);

  return {
    theme,
    isDark: theme === "dark",
    isLight: theme === "light",
    setTheme,
    toggleTheme,
  };
}
