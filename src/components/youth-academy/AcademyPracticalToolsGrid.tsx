import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Brain,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Compass,
  Crown,
  Film,
  FlaskConical,
  HandHeart,
  Heart,
  Hourglass,
  Network,
  NotebookPen,
  Puzzle,
  Search,
  Sparkles,
  Stethoscope,
  Target,
  Wind,
  type LucideIcon,
} from "lucide-react";
import {
  ACADEMY_PRACTICAL_TOOLS,
  CORE_9_PRACTICAL_TOOL_IDS,
  getAdaptiveEcosystemPath,
  type AcademyPracticalTool,
  type PracticalToolCategory,
} from "@/lib/youth-academy/academyEcosystemEngine";
import { STATE_META, buildRitual, readLab, type StateKey } from "@/lib/tools-lab";
import ToolMicroPractice from "@/components/landing/ToolMicroPractice";
import { triggerAcademyCelebration } from "@/lib/youth-academy/celebrationEngine";
import type { PermaDimension } from "@/lib/perma-assessment";

const TOOL_ICONS: Record<string, LucideIcon> = {
  breathing: Wind,
  lifewheel: Target,
  gratitude: NotebookPen,
  memory: Puzzle,
  mindmap: Network,
  emotions: Activity,
  challenge21: CalendarCheck,
  hypothesis: FlaskConical,
  missions: HandHeart,
  constellation: Sparkles,
  mirror: Brain,
  "future-self": Hourglass,
  strengths: Crown,
};

const CATEGORIES: { id: "all" | PracticalToolCategory; label: string }[] = [
  { id: "all", label: "Todas (13)" },
  { id: "corpo", label: "Corpo & Energia" },
  { id: "reflexao", label: "Emoções & Gratidão" },
  { id: "cognitivo", label: "Foco & Mente" },
  { id: "habito", label: "Hábitos & Futuro" },
  { id: "social", label: "Vínculos & Social" },
  { id: "avaliacao", label: "Diagnóstico & Forças" },
];

const STATES = Object.keys(STATE_META) as StateKey[];

interface AcademyPracticalToolsGridProps {
  completedToolIds: string[];
  activeEmotionalState: StateKey | null;
  onSelectEmotionalState: (stateKey: StateKey | null) => void;
  onCompleteTool: (toolId: string, moduleId: string, baseXp: number) => void;
  /** Compact mode for landing page showcase (shows 6 initially with expand button). */
  compact?: boolean;
}

export default function AcademyPracticalToolsGrid({
  completedToolIds,
  activeEmotionalState,
  onSelectEmotionalState,
  onCompleteTool,
  compact = false,
}: AcademyPracticalToolsGridProps) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [category, setCategory] = useState<"all" | PracticalToolCategory>("all");
  const [pillarFilter, setPillarFilter] = useState<"ALL" | PermaDimension>("ALL");
  const [search, setSearch] = useState("");
  const [openToolId, setOpenToolId] = useState<string | null>(null);
  const [showAllCompact, setShowAllCompact] = useState(!compact);

  const prescribedIds = useMemo(
    () => (activeEmotionalState ? STATE_META[activeEmotionalState].tools : []),
    [activeEmotionalState],
  );

  const adaptivePath = useMemo(
    () => (activeEmotionalState ? getAdaptiveEcosystemPath(activeEmotionalState) : null),
    [activeEmotionalState],
  );

  const filteredTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ACADEMY_PRACTICAL_TOOLS.filter((tool) => {
      if (category !== "all" && tool.category !== category) return false;
      if (pillarFilter !== "ALL" && tool.permaPillar !== pillarFilter) return false;
      if (q) {
        const hay = `${tool.name} ${tool.desc} ${tool.science} ${tool.bnccCode} ${tool.odsCode}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!prescribedIds.length) return list;
    return [...list].sort((a, b) => {
      const aRank = prescribedIds.indexOf(a.id);
      const bRank = prescribedIds.indexOf(b.id);
      const aScore = aRank === -1 ? 99 : aRank;
      const bScore = bRank === -1 ? 99 : bRank;
      return aScore - bScore;
    });
  }, [category, pillarFilter, search, prescribedIds]);

  const visibleTools = showAllCompact ? filteredTools : filteredTools.slice(0, 6);

  const ritual = useMemo(() => {
    const labSnapshot = readLab();
    const triedMap: Record<string, number> = { ...labSnapshot.tried };
    for (const id of completedToolIds) {
      if (!triedMap[id]) triedMap[id] = Date.now();
    }
    return buildRitual(CORE_9_PRACTICAL_TOOL_IDS, {
      tried: triedMap,
      state: activeEmotionalState ?? undefined,
    });
  }, [completedToolIds, activeEmotionalState]);

  const handleMicroPracticeDone = (tool: AcademyPracticalTool) => {
    onCompleteTool(tool.id, tool.moduleId, tool.xpReward);
    triggerAcademyCelebration({
      title: `${tool.name} praticada!`,
      subtitle: `Registrado no seu Passaporte da Academia (${tool.bnccCode} · Pilar ${tool.permaPillar}).`,
      xpLabel: tool.xpLabel,
      contextLabel: `Ferramenta Prática · Pilar ${tool.permaPillar}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. BÚSSOLA EMOCIONAL ADAPTATIVA (BRILLIANT + DUOLINGO NEXT-BEST-PATH) */}
      <section
        aria-label="Bússola Emocional Adaptativa da Academia"
        className="rounded-2xl p-[1.5px] shadow-xs"
        style={{
          background: "linear-gradient(120deg, #D96B16 0%, #F59E0B 48%, #0F766E 100%)",
        }}
      >
        <div className="rounded-[14.5px] bg-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] inline-flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bússola Adaptativa · Como você está agora?</span>
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Escolha seu estado real e a Academia monta uma trilha de 3 passos (Prática 60s + GameLab + TED/PERMA+V).
              </p>
            </div>
            {activeEmotionalState && (
              <button
                type="button"
                onClick={() => onSelectEmotionalState(null)}
                className="self-start sm:self-auto text-xs font-semibold text-muted-foreground hover:text-foreground underline"
              >
                Limpar estado
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {STATES.map((s) => {
              const selected = activeEmotionalState === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => onSelectEmotionalState(selected ? null : s)}
                  className={`min-h-[54px] px-3 py-2 rounded-xl text-left transition-all border ${
                    selected
                      ? "bg-[#D96B16] text-white border-[#D96B16] shadow-xs"
                      : "bg-muted/40 hover:bg-muted/80 text-foreground border-border"
                  }`}
                >
                  <span className="block text-xs font-semibold leading-tight">
                    {STATE_META[s].label}
                  </span>
                  <span
                    className={`block text-[10px] leading-snug mt-0.5 ${
                      selected ? "text-amber-100" : "text-muted-foreground"
                    }`}
                  >
                    {STATE_META[s].caption}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {activeEmotionalState && adaptivePath && (
              <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-2 space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed bg-muted/50 border border-border rounded-xl p-3">
                    <strong className="text-foreground">Por que essa sequência funciona: </strong>
                    {STATE_META[activeEmotionalState].rationale}
                  </p>

                  {/* 3-Step Cross-Ecosystem Lightning Trail */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Step 1: 60s Practical Tool inline */}
                    {(() => {
                      const step1Tool = ACADEMY_PRACTICAL_TOOLS.find(
                        (t) => t.id === adaptivePath.step1ToolId,
                      );
                      if (!step1Tool) return null;
                      return (
                        <button
                          type="button"
                          onClick={() => {
                            setCategory("all");
                            setPillarFilter("ALL");
                            setShowAllCompact(true);
                            setOpenToolId(step1Tool.id);
                          }}
                          className="rounded-xl p-3.5 bg-muted/40 hover:bg-muted/80 border border-[#D96B16]/40 text-left transition-colors flex flex-col justify-between gap-2"
                        >
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#D96B16] dark:text-[#FBBF24]">
                            Passo 1 · 60 segundos agora
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                            {step1Tool.name} (inline)
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D96B16] dark:text-[#FBBF24]">
                            <span>Praticar aqui</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </span>
                        </button>
                      );
                    })()}

                    {/* Step 2: GameLab */}
                    <Link
                      to={`/artigos-interativos/${adaptivePath.step2LabId}`}
                      className="rounded-xl p-3.5 bg-muted/40 hover:bg-muted/80 border border-[#0F766E]/40 text-left transition-colors flex flex-col justify-between gap-2"
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4]">
                        Passo 2 · 3 min · GameLab
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                        {adaptivePath.step2LabTitle}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                        <span>Abrir simulação</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </Link>

                    {/* Step 3: Cinema TED / PERMA+V */}
                    <Link
                      to={`/perma?view=ted&talk=${adaptivePath.step3TedId}`}
                      className="rounded-xl p-3.5 bg-muted/40 hover:bg-muted/80 border border-border hover:border-foreground/40 text-left transition-colors flex flex-col justify-between gap-2"
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground inline-flex items-center gap-1">
                        <Film className="w-3 h-3 text-[#D96B16]" aria-hidden="true" />
                        <span>Passo 3 · Pilar {adaptivePath.step3Pillar} · TED PT-BR</span>
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-foreground leading-snug line-clamp-2">
                        {adaptivePath.step3TedLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-foreground">
                        <span>Assistir & fixar</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 2. FILTER BAR (CATEGORY + PERMA+V PILLAR + INSTANT SEARCH) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? "bg-foreground text-background"
                    : "bg-muted/60 text-muted-foreground hover:text-foreground border border-border/60"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-muted/60 border border-border">
            {(["ALL", "P", "E", "R", "M", "A", "V"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPillarFilter(p)}
                className={`min-w-[28px] min-h-[28px] px-1.5 rounded-md font-mono text-[11px] font-bold transition-colors ${
                  pillarFilter === p
                    ? "bg-[#0F766E] text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {p === "ALL" ? "PERMA" : p}
              </button>
            ))}
          </div>

          {!compact && (
            <label className="relative flex-1 sm:w-52">
              <span className="sr-only">Buscar ferramenta prática</span>
              <Search
                className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar prática ou BNCC..."
                className="w-full min-h-[36px] pl-8 pr-3 rounded-lg bg-card border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </label>
          )}
        </div>
      </div>

      {/* 3. UNIFIED 13 PRACTICAL TOOLS GRID WITH INLINE 60s MICRO-PRACTICE */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
        {visibleTools.map((tool) => {
          const Icon = TOOL_ICONS[tool.id] ?? Sparkles;
          const isPrescribed = prescribedIds.includes(tool.id);
          const isDone = completedToolIds.includes(tool.id);
          const isOpen = openToolId === tool.id;

          return (
            <article
              key={tool.id}
              className={`rounded-2xl bg-card border overflow-hidden transition-all flex flex-col justify-between ${
                isPrescribed
                  ? "border-[#D96B16] dark:border-[#FBBF24] shadow-sm"
                  : "border-border hover:border-foreground/30"
              }`}
            >
              {/* Subtle Institute Top Hairline */}
              <div
                aria-hidden="true"
                className="h-[3px] w-full"
                style={{
                  background: isPrescribed
                    ? "linear-gradient(90deg, #D96B16, #F59E0B, #0F766E)"
                    : `linear-gradient(90deg, ${tool.accentHex}, #0F766E)`,
                }}
              />

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.accentGradient} text-white flex items-center justify-center shrink-0 shadow-xs`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    <div className="text-right font-mono text-[10px] uppercase tracking-[0.11em] tabular-nums">
                      <span className="text-muted-foreground block">
                        Pilar {tool.permaPillar} · {tool.durationLabel} · {tool.xpLabel}
                      </span>
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold mt-0.5">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" /> Praticada
                        </span>
                      ) : isPrescribed ? (
                        <span className="text-[#D96B16] dark:text-[#FBBF24] font-bold mt-0.5 block">
                          Recomendada agora
                        </span>
                      ) : (
                        <span className="text-muted-foreground/80 mt-0.5 block">
                          {tool.bnccCode} · {tool.odsCode}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-foreground leading-snug">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                      {tool.desc}
                    </p>
                  </div>

                  <p className="font-mono text-[11px] text-muted-foreground bg-muted/50 border border-border/70 rounded-lg px-3 py-2 leading-snug">
                    {tool.science}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && tool.hasInlineMicroPractice && (
                      <motion.div
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        animate={reducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <ToolMicroPractice
                          toolId={tool.id}
                          onDone={() => handleMicroPracticeDone(tool)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  {tool.hasInlineMicroPractice ? (
                    <button
                      type="button"
                      onClick={() => setOpenToolId(isOpen ? null : tool.id)}
                      className="flex-1 min-h-[40px] px-3 rounded-xl text-xs font-semibold bg-muted/70 hover:bg-muted border border-border text-foreground transition-colors"
                    >
                      {isOpen ? "Fechar prática" : "Praticar 60s aqui"}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onCompleteTool(tool.id, tool.moduleId, tool.xpReward);
                        navigate(tool.route);
                      }}
                      className="flex-1 min-h-[40px] px-3 rounded-xl text-xs font-semibold bg-foreground text-background hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-1.5"
                    >
                      <span>Abrir experiência completa</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}

                  {tool.hasInlineMicroPractice && (
                    <button
                      type="button"
                      onClick={() => navigate(tool.route)}
                      aria-label={`Abrir tela completa de ${tool.name}`}
                      className="min-w-[40px] min-h-[40px] px-3 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white inline-flex items-center justify-center transition-colors shrink-0"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {compact && filteredTools.length > 6 && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllCompact((v) => !v)}
            className="min-h-[42px] px-5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-2 transition-colors"
          >
            <span>
              {showAllCompact
                ? "Mostrar seleção compacta"
                : `Ver todas as ${filteredTools.length} ferramentas da Academia`}
            </span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* 4. RITUAL PERSONALIZADO DE 7 DIAS (INTEGRADO AO PASSAPORTE) */}
      {(completedToolIds.length > 0 || activeEmotionalState) && (
        <section
          aria-label="Seu Ritual Personalizado de 7 Dias"
          className="rounded-2xl bg-card border border-[#0F766E]/35 p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.13em] text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Seu Ritual de 7 Dias · Sincronizado ao Passaporte</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Ordem gerada automaticamente a partir do seu estado atual e práticas concluídas ({completedToolIds.length}/{ACADEMY_PRACTICAL_TOOLS.length}).
              </p>
            </div>
            <Link
              to="/academia-felicidade?tab=passaporte"
              className="text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Heart className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ver Passaporte & Badges</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {ritual.map(({ day, toolId }) => {
              const t = ACADEMY_PRACTICAL_TOOLS.find((x) => x.id === toolId);
              if (!t) return null;
              const Icon = TOOL_ICONS[t.id] ?? Sparkles;
              const done = completedToolIds.includes(t.id);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => navigate(t.route)}
                  className={`p-3 rounded-xl border text-left transition-colors flex flex-col justify-between gap-2 ${
                    done
                      ? "bg-emerald-500/10 border-emerald-600/40"
                      : "bg-muted/40 border-border hover:border-[#0F766E]/60"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-muted-foreground">
                    <span>{day}</span>
                    {done && (
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    )}
                  </div>
                  <Icon className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold text-foreground leading-tight">
                    {t.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
