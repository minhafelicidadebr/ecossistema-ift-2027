import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  ALargeSmall,
  Contrast,
  Eye,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

import {
  A11Y_CHANGE_EVENT,
  DEFAULT_A11Y_PREFS,
  applyA11yPreferencesToDom,
  loadA11yPreferences,
  persistA11yPreferences,
  type A11yPreferences,
} from "@/curso/lib/a11yPreferences";

interface AccessibilityMenuButtonProps {
  compact?: boolean;
}

const AccessibilityMenuButton = ({ compact = false }: AccessibilityMenuButtonProps) => {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPreferences>(loadA11yPreferences);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Apply persisted preferences on initial mount and sync across instances
  useEffect(() => {
    applyA11yPreferencesToDom(loadA11yPreferences());
    const onExternalChange = (e: Event) => {
      const detail = (e as CustomEvent<A11yPreferences>).detail;
      if (detail) setPrefs(detail);
    };
    window.addEventListener(A11Y_CHANGE_EVENT, onExternalChange);
    return () => window.removeEventListener(A11Y_CHANGE_EVENT, onExternalChange);
  }, []);

  // Close on Escape or outside click
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const updatePrefs = (patch: Partial<A11yPreferences>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      persistA11yPreferences(next);
      return next;
    });
  };

  const handleReset = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    setPrefs(DEFAULT_A11Y_PREFS);
    persistA11yPreferences(DEFAULT_A11Y_PREFS);
  };

  const handleToggleReadPage = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const articleEl =
      document.querySelector("[data-module-card]") || document.querySelector("main");
    const rawText = (articleEl?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 3800);
    if (!rawText) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(rawText);
    utter.lang = "pt-BR";
    utter.rate = prefs.speechRate;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const activeCount = [
    prefs.textScale !== 100,
    prefs.wideSpacing,
    prefs.highContrast,
    prefs.reducedMotion,
    prefs.focusReading,
  ].filter(Boolean).length;

  const speechAvailable = typeof window !== "undefined" && "speechSynthesis" in window;

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={
          activeCount > 0
            ? `Recursos de acessibilidade (${activeCount} ajustes ativos)`
            : "Recursos de acessibilidade e leitura"
        }
        title="Acessibilidade e leitura (tamanho do texto, contraste, foco e voz)"
        className={`relative inline-flex items-center justify-center rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
          compact ? "h-[38px] w-[38px] p-0" : "min-h-[38px] px-3 gap-1.5"
        } ${
          open || activeCount > 0
            ? "bg-[#0F766E] text-white border-[#0F766E] dark:bg-[#2DD4BF] dark:text-[#08151E] dark:border-[#2DD4BF]"
            : "bg-white dark:bg-[#161C29] text-[#162033] dark:text-slate-200 border-[#E6DFD0] dark:border-[#2A3347] hover:bg-[#F3EFE6] dark:hover:bg-slate-800"
        }`}
      >
        <Accessibility className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
        {!compact && <span className="hidden sm:inline">Acessibilidade</span>}
        {activeCount > 0 && (
          <span
            className={
              compact
                ? "absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-[#FEA917] text-[#111827] font-mono text-[10px] font-bold tabular-nums flex items-center justify-center shadow-xs"
                : "font-mono text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded-md bg-white/20 dark:bg-slate-950/20"
            }
            aria-hidden="true"
          >
            {activeCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Painel de acessibilidade"
          className="absolute right-0 mt-2 w-[min(340px,calc(100vw-24px))] rounded-2xl bg-card text-foreground border border-border shadow-[0_20px_50px_rgba(15,23,42,0.22)] z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-2 bg-muted/40">
            <div className="flex items-center gap-2 min-w-0">
              <Accessibility className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground leading-tight">
                  Acessibilidade &amp; Leitura
                </p>
                <p className="text-[11px] text-muted-foreground leading-tight">
                  Ajuste o painel ao seu conforto visual
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar painel de acessibilidade"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            {/* 1. Text Size */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground inline-flex items-center gap-1.5">
                  <ALargeSmall className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  Tamanho do texto
                </span>
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                  {prefs.textScale}%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { value: 100, label: "Padrão" },
                    { value: 112, label: "Grande (A+)" },
                    { value: 125, label: "Ampliado (A++)" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={prefs.textScale === opt.value}
                    onClick={() => updatePrefs({ textScale: opt.value })}
                    className={`min-h-[34px] px-2 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                      prefs.textScale === opt.value
                        ? "bg-slate-900 text-white border-slate-900 dark:bg-primary dark:text-primary-foreground dark:border-primary"
                        : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Quick Toggles */}
            <div className="space-y-2">
              {(
                [
                  {
                    key: "wideSpacing",
                    label: "Espaçamento ampliado",
                    desc: "Mais respiro entre linhas e parágrafos",
                    icon: ALargeSmall,
                    active: prefs.wideSpacing,
                  },
                  {
                    key: "highContrast",
                    label: "Alto contraste",
                    desc: "Bordas mais nítidas e texto reforçado",
                    icon: Contrast,
                    active: prefs.highContrast,
                  },
                  {
                    key: "focusReading",
                    label: "Modo foco na aula",
                    desc: "Oculta o menu lateral durante a leitura",
                    icon: Eye,
                    active: prefs.focusReading,
                  },
                  {
                    key: "reducedMotion",
                    label: "Reduzir animações",
                    desc: "Transições imediatas sem movimento",
                    icon: Sparkles,
                    active: prefs.reducedMotion,
                  },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="switch"
                    aria-checked={item.active}
                    onClick={() => updatePrefs({ [item.key]: !item.active })}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      item.active
                        ? "border-teal-600/50 bg-teal-50/70 dark:bg-teal-950/35 dark:border-teal-500/50"
                        : "border-border bg-background hover:bg-muted/40"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Icon
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          item.active
                            ? "text-teal-700 dark:text-teal-300"
                            : "text-muted-foreground"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-foreground leading-tight">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-muted-foreground leading-snug mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-5 w-9 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                        item.active
                          ? "bg-teal-700 dark:bg-teal-400 justify-end"
                          : "bg-muted-foreground/30 justify-start"
                      }`}
                    >
                      <span className="h-4 w-4 rounded-full bg-white dark:bg-slate-950 shadow-xs" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3. Audio Narration */}
            {speechAvailable && (
              <div className="rounded-xl border border-border bg-muted/35 p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-foreground inline-flex items-center gap-1.5">
                    <Volume2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Leitura em voz alta (PT-BR)
                  </span>
                  <div className="inline-flex items-center gap-1">
                    {([0.9, 1, 1.2] as const).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => updatePrefs({ speechRate: rate })}
                        className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-semibold tabular-nums cursor-pointer ${
                          prefs.speechRate === rate
                            ? "bg-slate-900 text-white dark:bg-primary dark:text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleToggleReadPage}
                  className={`w-full min-h-[36px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isSpeaking
                      ? "bg-rose-700 text-white hover:bg-rose-800"
                      : "bg-slate-900 text-white dark:bg-primary dark:text-primary-foreground hover:opacity-95"
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                      Parar leitura em voz alta
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Ouvir conteúdo da aula
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Reset Footer */}
            <div className="pt-1 border-t border-border flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground">
                Salvo automaticamente
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Restaurar padrão
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessibilityMenuButton;
