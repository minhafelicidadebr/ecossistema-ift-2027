import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "@nr1/lib/router/compat";
import {
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Eye,
  EyeOff,
  FlaskConical,
  Gauge,
  GraduationCap,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import {
  DRIVER_PERSONA_LENSES,
  type DriverPersonaLensId,
  type DriverWelcomeReelConfig,
} from "@nr1/data/driverWelcomeReelsData";
import { PLAYBOOK_2_CANONICAL_META } from "@nr1/lib/governance/playbook2RagEngine";

export type DriverMasteryPhaseKey =
  | "explorar"
  | "dialogar"
  | "consolidar"
  | "aplicar";

export interface DriverLearningState {
  phases: Record<DriverMasteryPhaseKey, boolean>;
  preConfidence: number | null; // 1..5
  postConfidence: number | null; // 1..5
  persona: DriverPersonaLensId;
  lastDynamic: string;
  woopTrigger: string;
  woopAction: string;
  insightNote: string;
  recallCompleted: boolean;
  reelWatched: boolean;
  updatedAt: string | null;
}

const DEFAULT_LEARNING_STATE: DriverLearningState = {
  phases: {
    explorar: false,
    dialogar: false,
    consolidar: false,
    aplicar: false,
  },
  preConfidence: null,
  postConfidence: null,
  persona: "geral",
  lastDynamic: "PB2-RAG",
  woopTrigger: "",
  woopAction: "",
  insightNote: "",
  recallCompleted: false,
  reelWatched: false,
  updatedAt: null,
};

function storageKeyFor(slug: string): string {
  return `nr1_driver_learning_v2_${slug}`;
}

function readStoredLearningState(slug: string): DriverLearningState {
  if (typeof window === "undefined" || !slug) return DEFAULT_LEARNING_STATE;
  try {
    const raw = window.localStorage.getItem(storageKeyFor(slug));
    if (!raw) return DEFAULT_LEARNING_STATE;
    const parsed = JSON.parse(raw) as Partial<DriverLearningState>;
    return {
      ...DEFAULT_LEARNING_STATE,
      ...parsed,
      phases: {
        ...DEFAULT_LEARNING_STATE.phases,
        ...(parsed.phases ?? {}),
      },
    };
  } catch {
    return DEFAULT_LEARNING_STATE;
  }
}

export function useDriverLearningState(slug: string) {
  const [state, setState] = useState<DriverLearningState>(() =>
    readStoredLearningState(slug),
  );

  // Sync when navigating between different drivers
  useEffect(() => {
    setState(readStoredLearningState(slug));
  }, [slug]);

  const updateState = useCallback(
    (updater: (prev: DriverLearningState) => DriverLearningState) => {
      setState((prev) => {
        const next: DriverLearningState = {
          ...updater(prev),
          updatedAt: new Date().toISOString(),
        };
        if (typeof window !== "undefined" && slug) {
          try {
            window.localStorage.setItem(storageKeyFor(slug), JSON.stringify(next));
          } catch {
            // Ignore quota/private-mode storage errors
          }
        }
        return next;
      });
    },
    [slug],
  );

  const markPhase = useCallback(
    (phase: DriverMasteryPhaseKey) => {
      updateState((prev) => {
        if (prev.phases[phase]) return prev;
        return {
          ...prev,
          phases: { ...prev.phases, [phase]: true },
        };
      });
    },
    [updateState],
  );

  const setPersona = useCallback(
    (persona: DriverPersonaLensId) => {
      updateState((prev) => ({ ...prev, persona }));
    },
    [updateState],
  );

  const setPreConfidence = useCallback(
    (score: number) => {
      updateState((prev) => ({ ...prev, preConfidence: score }));
    },
    [updateState],
  );

  const setPostConfidence = useCallback(
    (score: number) => {
      updateState((prev) => ({ ...prev, postConfidence: score }));
    },
    [updateState],
  );

  const recordDynamicVisit = useCallback(
    (dynamicId: string) => {
      updateState((prev) => {
        const nextPhases = { ...prev.phases };
        if (dynamicId === "PB2-RAG" || dynamicId === "D3-VIDEOLAB" || dynamicId === "D4-EVIDENCE") {
          nextPhases.explorar = true;
        }
        if (dynamicId === "CHAT" || dynamicId === "X3-DEBATE" || dynamicId === "D8-ROLEPLAY") {
          nextPhases.dialogar = true;
        }
        if (dynamicId === "D1-QUIZ" || dynamicId === "D2-FLASH" || dynamicId === "D9-MICRO") {
          nextPhases.consolidar = true;
        }
        if (
          dynamicId === "D5-PDF-PLAN" ||
          dynamicId === "D6-PDF-POEM" ||
          dynamicId === "X1-SCENARIO" ||
          dynamicId === "X2-BUILDER" ||
          dynamicId === "D7-MINDMAP" ||
          dynamicId === "D10-TWIN"
        ) {
          nextPhases.aplicar = true;
        }
        return {
          ...prev,
          lastDynamic: dynamicId,
          phases: nextPhases,
        };
      });
    },
    [updateState],
  );

  const markReelWatched = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      reelWatched: true,
      phases: { ...prev.phases, explorar: true },
    }));
  }, [updateState]);

  const markRecallCompleted = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      recallCompleted: true,
      phases: { ...prev.phases, consolidar: true },
    }));
  }, [updateState]);

  const saveCommitment = useCallback(
    (payload: { woopTrigger: string; woopAction: string; insightNote: string }) => {
      updateState((prev) => ({
        ...prev,
        ...payload,
        phases: {
          ...prev.phases,
          aplicar:
            Boolean(payload.woopAction.trim() || payload.insightNote.trim()) ||
            prev.phases.aplicar,
        },
      }));
    },
    [updateState],
  );

  const completedCount = useMemo(
    () => Object.values(state.phases).filter(Boolean).length,
    [state.phases],
  );

  return {
    state,
    completedCount,
    markPhase,
    setPersona,
    setPreConfidence,
    setPostConfidence,
    recordDynamicVisit,
    markReelWatched,
    markRecallCompleted,
    saveCommitment,
  };
}

// ---------------------------------------------------------------------------
// Next Best Learning Action Engine (Feature 9)
// ---------------------------------------------------------------------------

interface NextActionSuggestion {
  title: string;
  reason: string;
  etaMinutes: number;
  ctaLabel: string;
  actionType: "dynamic" | "notebook" | "recall";
  targetDynamic?: string;
}

function computeNextBestAction(state: DriverLearningState): NextActionSuggestion {
  if (!state.phases.explorar) {
    return {
      title: "Explorar Práticas Recomendadas",
      reason: "Comece pela matriz de ações concretas do Playbook 2.0.",
      etaMinutes: 4,
      ctaLabel: "Abrir Práticas",
      actionType: "dynamic",
      targetDynamic: "PB2-RAG",
    };
  }
  if (!state.phases.dialogar) {
    return {
      title: "Adaptar com o Assistente",
      reason: "Traga uma situação real da sua equipe para contextualizar o driver.",
      etaMinutes: 3,
      ctaLabel: "Abrir Assistente",
      actionType: "dynamic",
      targetDynamic: "CHAT",
    };
  }
  if (!state.phases.consolidar) {
    return {
      title: "Consolidar com Revisão 60s ou Quiz",
      reason: "A recuperação ativa fixa o mecanismo antes de aplicar no trabalho.",
      etaMinutes: 2,
      ctaLabel: "Revisão 60s",
      actionType: "recall",
    };
  }
  if (!state.phases.aplicar || !state.woopAction.trim()) {
    return {
      title: "Registrar Compromisso 48h",
      reason: "Transforme o estudo em uma ação concreta para o próximo encontro ou PGR.",
      etaMinutes: 2,
      ctaLabel: "Abrir Caderno 48h",
      actionType: "notebook",
    };
  }
  return {
    title: "Gerar Roteiro Prático em PDF",
    reason: "Todas as 4 fases concluídas — leve um roteiro pronto para sua equipe.",
    etaMinutes: 2,
    ctaLabel: "Roteiro PDF",
    actionType: "dynamic",
    targetDynamic: "D5-PDF-PLAN",
  };
}

// ---------------------------------------------------------------------------
// Compact Learning Control Strip (Features 1, 2, 3, 4, 9 + Triggers for 5, 6, 7)
// ---------------------------------------------------------------------------

interface DriverLearningControlStripProps {
  reel: DriverWelcomeReelConfig;
  state: DriverLearningState;
  completedCount: number;
  zenMode: boolean;
  onToggleZenMode: () => void;
  onSelectPersona: (persona: DriverPersonaLensId) => void;
  onSetPreConfidence: (score: number) => void;
  onSetPostConfidence: (score: number) => void;
  onSelectDynamic: (dynamicId: string) => void;
  onOpenNotebook: () => void;
  onOpenScienceLens: () => void;
  onOpenQuickRecall: () => void;
}

const MASTERY_PHASES: readonly {
  key: DriverMasteryPhaseKey;
  label: string;
  targetDynamic: string;
}[] = [
  { key: "explorar", label: "Explorar", targetDynamic: "PB2-RAG" },
  { key: "dialogar", label: "Dialogar", targetDynamic: "CHAT" },
  { key: "consolidar", label: "Consolidar", targetDynamic: "D1-QUIZ" },
  { key: "aplicar", label: "Aplicar", targetDynamic: "D5-PDF-PLAN" },
];

export function DriverLearningControlStrip({
  reel,
  state,
  completedCount,
  zenMode,
  onToggleZenMode,
  onSelectPersona,
  onSetPreConfidence,
  onSetPostConfidence,
  onSelectDynamic,
  onOpenNotebook,
  onOpenScienceLens,
  onOpenQuickRecall,
}: DriverLearningControlStripProps) {
  const [thermometerExpanded, setThermometerExpanded] = useState(false);
  const nextAction = useMemo(() => computeNextBestAction(state), [state]);
  const confidenceDelta =
    state.preConfidence !== null && state.postConfidence !== null
      ? state.postConfidence - state.preConfidence
      : null;

  const remainingMinutes = useMemo(() => {
    const remainingPhases = 4 - completedCount;
    return Math.max(2, remainingPhases * 3);
  }, [completedCount]);

  const handleRunNextAction = () => {
    if (nextAction.actionType === "notebook") {
      onOpenNotebook();
      return;
    }
    if (nextAction.actionType === "recall") {
      onOpenQuickRecall();
      return;
    }
    if (nextAction.targetDynamic) {
      onSelectDynamic(nextAction.targetDynamic);
    }
  };

  return (
    <section
      aria-label="Painel de acompanhamento e lentes de aprendizagem"
      className="mb-6 rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-4 sm:p-5 space-y-4"
    >
      {/* Row 1: Mastery 4-phase tracker + Utility action buttons (Progressive Disclosure) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 pb-3.5 border-b border-border/70">
        {/* Feature 1: Mapa de Maestria em 4 Fases */}
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <GraduationCap className="h-4 w-4 text-primary shrink-0" />
              <span>Trilha de Maestria</span>
            </span>
            <span className="font-mono text-[11px] font-bold tabular-nums text-primary">
              {completedCount}/4 fases
            </span>
            <span className="text-border" aria-hidden="true">·</span>
            <span className="text-[11px] text-muted-foreground font-mono tabular-nums">
              ~{remainingMinutes} min restantes
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {MASTERY_PHASES.map((phase, index) => {
              const done = state.phases[phase.key];
              return (
                <button
                  key={phase.key}
                  type="button"
                  onClick={() => onSelectDynamic(phase.targetDynamic)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    done
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <span className="font-mono text-[10px] tabular-nums opacity-70">
                      0{index + 1}
                    </span>
                  )}
                  <span className="whitespace-nowrap">{phase.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Progressive Disclosure Action Triggers (Features 4, 5, 6, 7 + Feature 2 trigger) */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenNotebook}
            data-testid="driver-open-notebook"
            className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <NotebookPen className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Caderno 48h</span>
            {state.woopAction.trim() && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenScienceLens}
            data-testid="driver-open-science-lens"
            className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FlaskConical className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Por que funciona?</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuickRecall}
            data-testid="driver-open-quick-recall"
            className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              state.recallCompleted
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-border bg-background text-foreground hover:border-primary/50 hover:text-primary"
            }`}
          >
            <Zap className="h-3.5 w-3.5 shrink-0" />
            <span>{state.recallCompleted ? "Revisão 60s ✓" : "Revisão 60s"}</span>
          </button>

          <button
            type="button"
            onClick={() => setThermometerExpanded((v) => !v)}
            data-testid="driver-toggle-thermometer"
            className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gauge className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>
              Confiança
              {state.preConfidence !== null && (
                <span className="ml-1 font-mono tabular-nums text-primary">
                  {state.preConfidence}
                  {state.postConfidence !== null ? `→${state.postConfidence}` : "/5"}
                </span>
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleZenMode}
            data-testid="driver-toggle-zen-mode"
            title={zenMode ? "Sair do Modo Focado (Esc)" : "Expandir palco sem distrações"}
            className={`hidden lg:inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              zenMode
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:border-primary/50 hover:text-primary"
            }`}
          >
            {zenMode ? (
              <>
                <EyeOff className="h-3.5 w-3.5 shrink-0" />
                <span>Sair do Foco (Esc)</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 shrink-0" />
                <span>Modo Focado</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Persona Role Lens (Feature 3) + Next Best Action (Feature 9) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* Feature 3: Lente de Papel Organizacional */}
        <div className="lg:col-span-7 rounded-xl border border-border/70 bg-background/70 p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <Users className="h-3.5 w-3.5 text-primary shrink-0" />
              Lente do seu papel
            </span>
            <div
              className="flex flex-wrap items-center gap-1"
              role="radiogroup"
              aria-label="Selecionar lente de papel organizacional"
            >
              {DRIVER_PERSONA_LENSES.map((lens) => {
                const active = state.persona === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onSelectPersona(lens.id)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/70 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-xs text-foreground/90 leading-relaxed">
            {reel.personaTips[state.persona]}
          </p>
        </div>

        {/* Feature 9: Retomada Inteligente & Próxima Melhor Ação */}
        <div className="lg:col-span-5 rounded-xl border border-primary/25 bg-primary/[0.04] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 shrink-0" />
              Próxima melhor ação · ~{nextAction.etaMinutes} min
            </p>
            <p className="text-xs font-bold text-foreground truncate">
              {nextAction.title}
            </p>
            <p className="text-[11px] text-muted-foreground leading-snug">
              {nextAction.reason}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRunNextAction}
            data-testid="driver-next-best-action"
            className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{nextAction.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>

      {/* Feature 2: Expandable Pre/Post Metacognitive Thermometer */}
      {thermometerExpanded && (
        <div className="rounded-xl border border-border bg-background p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-foreground">
                Termômetro Metacognitivo — Quão preparado(a) você se sente para atuar em {reel.driverNamePt}?
              </p>
              <p className="text-[11px] text-muted-foreground">
                Autoavaliação privada salva apenas no seu navegador para medir sua evolução antes e depois do estudo.
              </p>
            </div>
            {confidenceDelta !== null && (
              <span
                className={`font-mono text-xs font-bold tabular-nums px-2.5 py-1 rounded-lg ${
                  confidenceDelta > 0
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "bg-muted text-foreground"
                }`}
              >
                Evolução: {confidenceDelta > 0 ? `+${confidenceDelta}` : confidenceDelta} ponto
                {Math.abs(confidenceDelta) === 1 ? "" : "s"}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-muted-foreground">
                Antes do estudo (1 = inicial · 5 = seguro para conduzir)
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => onSetPreConfidence(n)}
                    className={`h-9 w-9 rounded-lg font-mono text-xs font-bold tabular-nums border transition-colors cursor-pointer ${
                      state.preConfidence === n
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-muted-foreground">
                Depois do estudo (reavalie após explorar o palco)
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => onSetPostConfidence(n)}
                    className={`h-9 w-9 rounded-lg font-mono text-xs font-bold tabular-nums border transition-colors cursor-pointer ${
                      state.postConfidence === n
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-border bg-card text-foreground hover:border-emerald-500/50"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Feature 5: Caderno de Insights & Compromisso 48h (WOOP Slide-Over Drawer)
// ---------------------------------------------------------------------------

interface DriverNotebookDrawerProps {
  open: boolean;
  onClose: () => void;
  reel: DriverWelcomeReelConfig;
  state: DriverLearningState;
  onSave: (payload: {
    woopTrigger: string;
    woopAction: string;
    insightNote: string;
  }) => void;
}

export function DriverNotebookDrawer({
  open,
  onClose,
  reel,
  state,
  onSave,
}: DriverNotebookDrawerProps) {
  const [trigger, setTrigger] = useState(state.woopTrigger);
  const [action, setAction] = useState(state.woopAction);
  const [note, setNote] = useState(state.insightNote);
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setTrigger(state.woopTrigger);
      setAction(state.woopAction);
      setNote(state.insightNote);
      setSavedNotice(false);
    }
  }, [open, state.woopTrigger, state.woopAction, state.insightNote]);

  if (!open) return null;

  const handleSave = () => {
    onSave({
      woopTrigger: trigger,
      woopAction: action,
      insightNote: note,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleCopySummary = async () => {
    const summary = [
      `Compromisso Prático 48h — ${reel.driverNamePt} (${reel.pillarLabelPt})`,
      `Quando: ${trigger.trim() || reel.woopPlaceholder.trigger}`,
      `Eu vou: ${action.trim() || reel.woopPlaceholder.action}`,
      note.trim() ? `Notas e observações para PGR/equipe: ${note.trim()}` : "",
      `Referência pedagógica: Work Wellbeing Playbook 2.0 (Regier et al., 2025).`,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Caderno de Insights e Compromisso 48h de ${reel.driverNamePt}`}
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-md bg-card border-l border-border h-full flex flex-col shadow-2xl">
        <div className="flex items-start justify-between gap-3 p-5 border-b border-border">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <NotebookPen className="h-3.5 w-3.5" />
              Intenção de Implementação · 48h
            </p>
            <h3 className="font-display text-lg font-bold text-foreground">
              Caderno de Insights — {reel.driverNamePt}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar caderno"
            className="h-9 w-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <p className="text-xs text-muted-foreground leading-relaxed">
            Estudos de ciência comportamental (Gollwitzer · modelo <em>Se–Então / WOOP</em>) mostram que transformar um aprendizado em um gatilho concreto nas próximas 48 horas multiplica a chance de mudança real no ambiente de trabalho.
          </p>

          <div className="space-y-2">
            <label
              htmlFor="woop-trigger"
              className="block text-xs font-bold text-foreground"
            >
              1. Quando acontecer esta situação (gatilho real):
            </label>
            <textarea
              id="woop-trigger"
              rows={2}
              value={trigger}
              onChange={(e) => setTrigger(e.target.value)}
              placeholder={reel.woopPlaceholder.trigger}
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="woop-action"
              className="block text-xs font-bold text-foreground"
            >
              2. Eu vou aplicar esta ação nas próximas 48 horas:
            </label>
            <textarea
              id="woop-action"
              rows={3}
              value={action}
              onChange={(e) => setAction(e.target.value)}
              placeholder={reel.woopPlaceholder.action}
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="driver-insight-note"
              className="block text-xs font-bold text-foreground"
            >
              3. Notas para levar à reunião de equipe, CIPA ou PGR:
            </label>
            <textarea
              id="driver-insight-note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Anote riscos observados, ideias de melhoria coletiva ou perguntas para o SESMT/RH..."
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <p className="text-[11px] text-muted-foreground">
            Salvo localmente no seu navegador com privacidade total.
          </p>
        </div>

        <div className="p-5 border-t border-border bg-muted/30 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer"
          >
            {savedNotice ? (
              <>
                <Check className="h-4 w-4" />
                Compromisso salvo
              </>
            ) : (
              <span>Salvar compromisso</span>
            )}
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar p/ PGR</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Feature 6: Lente de Rigor Científico ("Por que funciona?") Modal
// ---------------------------------------------------------------------------

interface DriverScienceLensModalProps {
  open: boolean;
  onClose: () => void;
  reel: DriverWelcomeReelConfig;
}

export function DriverScienceLensModal({
  open,
  onClose,
  reel,
}: DriverScienceLensModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Base científica de ${reel.driverNamePt}`}
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-3 p-5 border-b border-border">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <FlaskConical className="h-3.5 w-3.5" />
              Lente de Rigor Científico · {reel.pillarLabelPt}
            </p>
            <h3 className="font-display text-lg font-bold text-foreground">
              Por que {reel.driverNamePt} funciona na prática?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar lente científica"
            className="h-9 w-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <p className="text-xs text-muted-foreground leading-relaxed">
            As práticas desta página são ancoradas na síntese científica do{" "}
            <strong className="text-foreground">Work Wellbeing Playbook 2.0</strong>{" "}
            (Wellbeing Research Centre, Universidade de Oxford &amp; World Wellbeing Movement).
          </p>

          <div className="divide-y divide-border/70 rounded-xl border border-border bg-background/60">
            {reel.scientificAnchors.map((anchor) => (
              <div key={anchor.authors} className="p-3.5 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <BookMarked className="h-3.5 w-3.5 text-primary shrink-0" />
                    {anchor.authors}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Escopo: {anchor.scopeLabel}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {anchor.focusPt}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border/80 bg-muted/40 p-3.5 flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div className="space-y-1 text-[11px] text-muted-foreground leading-relaxed">
              <p className="font-semibold text-foreground">
                Governança Ética NR-1 / GRO
              </p>
              <p>
                Evidência científica apoia decisões organizacionais, mas não substitui a Avaliação Ergonômica Preliminar (AEP), o PGR, a escuta coletiva da CIPA nem a análise técnica qualificada pelo SESMT.
              </p>
              <p className="font-mono text-[10px] opacity-80">
                Fonte: {PLAYBOOK_2_CANONICAL_META.canonicalCitation} ({PLAYBOOK_2_CANONICAL_META.licenseCode})
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Feature 7: Revisão Relâmpago de 60 Segundos (Active Recall Sprint) Modal
// ---------------------------------------------------------------------------

interface DriverQuickRecallModalProps {
  open: boolean;
  onClose: () => void;
  reel: DriverWelcomeReelConfig;
  onComplete: () => void;
}

export function DriverQuickRecallModal({
  open,
  onClose,
  reel,
  onComplete,
}: DriverQuickRecallModalProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedIdx(null);
    }
  }, [open, reel.slug]);

  if (!open) return null;

  const isAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === reel.quickRecall.correctIndex;

  const handleChoose = (idx: number) => {
    setSelectedIdx(idx);
    if (idx === reel.quickRecall.correctIndex) {
      onComplete();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Revisão relâmpago de 60 segundos de ${reel.driverNamePt}`}
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-3 p-5 border-b border-border">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5" />
              Revisão Relâmpago · 60 Segundos
            </p>
            <h3 className="font-display text-lg font-bold text-foreground">
              Fixação Rápida — {reel.driverNamePt}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar revisão relâmpago"
            className="h-9 w-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* 3 Key Synthesis Points */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              3 pontos essenciais para lembrar
            </p>
            <ol className="space-y-2">
              {reel.quickRecall.keyPoints.map((pt, i) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-background/70 p-3 text-xs text-foreground leading-relaxed"
                >
                  <span className="font-mono text-[11px] font-bold text-primary tabular-nums shrink-0 mt-0.5">
                    0{i + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* 1 Active Recall Question */}
          <div className="space-y-2.5 pt-2 border-t border-border/70">
            <p className="text-xs font-bold text-foreground leading-snug">
              Checagem ativa: {reel.quickRecall.question}
            </p>
            <div className="space-y-2">
              {reel.quickRecall.options.map((option, idx) => {
                const chosen = selectedIdx === idx;
                const rightOption = idx === reel.quickRecall.correctIndex;
                let styleClass =
                  "border-border bg-background hover:border-primary/50 text-foreground";
                if (isAnswered) {
                  if (rightOption) {
                    styleClass =
                      "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 font-semibold";
                  } else if (chosen) {
                    styleClass =
                      "border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-200";
                  } else {
                    styleClass = "border-border/60 bg-muted/30 text-muted-foreground";
                  }
                }
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleChoose(idx)}
                    className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-xs transition-colors flex items-start gap-2.5 cursor-pointer ${styleClass}`}
                  >
                    <span className="font-mono text-[11px] font-bold shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="leading-relaxed">{option}</span>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div
                className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                  isCorrect
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100"
                    : "border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-100"
                }`}
              >
                <p className="font-bold mb-1">
                  {isCorrect
                    ? "Excelente — conceito consolidado!"
                    : "Quase lá — observe o mecanismo central:"}
                </p>
                <p>{reel.quickRecall.feedback}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Feature 8: Navegador Sinérgico da Árvore DRIVER (Footer Strip)
// ---------------------------------------------------------------------------

interface DriverSynergyFooterProps {
  reel: DriverWelcomeReelConfig;
}

export function DriverSynergyFooter({ reel }: DriverSynergyFooterProps) {
  return (
    <section
      aria-label={`Drivers sinérgicos relacionados a ${reel.driverNamePt}`}
      className="mt-10 pt-8 border-t border-border/80 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5" />
            Conexões da Árvore DRIVER · Próximos passos sinérgicos
          </p>
          <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
            Drivers que potencializam {reel.driverNamePt} na prática
          </h3>
        </div>
        <Link
          to="/drivers"
          className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
        >
          <span>Explorar todos os 16 Drivers</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reel.synergies.map((syn) => (
          <Link
            key={syn.slug}
            to={`/drivers/${syn.slug}`}
            className="group rounded-2xl border border-border bg-card p-5 hover:border-primary/50 hover:shadow-sm transition-all flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5 min-w-0">
              <p className="text-[11px] font-semibold text-primary">
                Sinergia recomendada
              </p>
              <h4 className="font-display text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors">
                {syn.namePt}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {syn.reasonPt}
              </p>
            </div>
            <span className="h-9 w-9 rounded-xl border border-border bg-background flex items-center justify-center text-muted-foreground group-hover:border-primary/50 group-hover:text-primary shrink-0 transition-colors">
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
