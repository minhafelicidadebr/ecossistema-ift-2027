import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Volume2,
  VolumeX,
  Wind,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

type Phase = "inhale" | "inhale2" | "hold" | "exhale" | "holdOut" | "idle";

interface BreathingTechnique {
  readonly id: string;
  readonly name: string;
  readonly shortSpec: string;
  readonly benefit: string;
  readonly color: string;
  readonly evidenceNote: string;
  readonly phases: readonly { readonly phase: Phase; readonly duration: number }[];
}

const TECHNIQUES: readonly BreathingTechnique[] = [
  {
    id: "sigh",
    name: "Suspiro Fisiológico",
    shortSpec: "2+1s · 6s",
    benefit: "Alívio rápido em picos de tensão",
    color: "#0F766E",
    evidenceNote:
      "Balban, Huberman & Spiegel (2023, Cell Reports Medicine · N1): dupla inspiração nasal + expiração longa reduziu ansiedade de forma mais rápida em ensaio randomizado.",
    phases: [
      { phase: "inhale", duration: 2 },
      { phase: "inhale2", duration: 1 },
      { phase: "exhale", duration: 6 },
    ],
  },
  {
    id: "478",
    name: "4–7–8 Relaxante",
    shortSpec: "4s · 7s · 8s",
    benefit: "Desaceleração e preparo para sono",
    color: "#0284C7",
    evidenceNote:
      "Ma et al. (2017) & Zaccaro et al. (2018): expiração prolongada favorece o freio vagal parassimpático e reduz hiperativação.",
    phases: [
      { phase: "inhale", duration: 4 },
      { phase: "hold", duration: 7 },
      { phase: "exhale", duration: 8 },
    ],
  },
  {
    id: "box",
    name: "Box Breathing",
    shortSpec: "4s · 4s · 4s · 4s",
    benefit: "Clareza e foco sob pressão",
    color: "#D97706",
    evidenceNote:
      "Zaccaro et al. (2018): cadência simétrica estabiliza variabilidade da frequência cardíaca (VFC) e foco sustentado.",
    phases: [
      { phase: "inhale", duration: 4 },
      { phase: "hold", duration: 4 },
      { phase: "exhale", duration: 4 },
      { phase: "holdOut", duration: 4 },
    ],
  },
  {
    id: "coherent",
    name: "Coerente 4–2–8",
    shortSpec: "4s · 2s · 8s",
    benefit: "Iniciantes e regulação cotidiana",
    color: "#7C3AED",
    evidenceNote:
      "Gerritsen & Band (2018): ritmo respiratório lento (~4–6 ciclos/min) estimula aferentes vagais sem desconforto de apneia longa.",
    phases: [
      { phase: "inhale", duration: 4 },
      { phase: "hold", duration: 2 },
      { phase: "exhale", duration: 8 },
    ],
  },
];

const PHASE_META: Record<Phase, { label: string; cue: string; freq: number }> = {
  inhale: { label: "Inspire", cue: "Pelo nariz, expandindo o abdômen", freq: 396 },
  inhale2: { label: "Complete", cue: "Segunda inspiração curta nasal", freq: 440 },
  hold: { label: "Sustente", cue: "Ombros soltos, sem rigidez", freq: 417 },
  exhale: { label: "Expire", cue: "Devagar pela boca, soltando a tensão", freq: 288 },
  holdOut: { label: "Pausa", cue: "Aguarde suavemente o próximo ciclo", freq: 320 },
  idle: { label: "Pronto", cue: "Ajuste sua postura e inicie", freq: 396 },
};

const GOAL_OPTIONS = [3, 5, 8] as const;

function playGentleTone(freq: number) {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
    setTimeout(() => {
      void ctx.close();
    }, 520);
  } catch {
    // Ignore autoplay/WebAudio restrictions
  }
}

const BreathingToolPage = () => {
  const tool = getTool("breathing")!;
  const { award } = useLabProgress();

  const [techIdx, setTechIdx] = useState(0);
  const [goalCycles, setGoalCycles] = useState<number>(5);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [focusMode, setFocusMode] = useState(false);

  // Biofeedback percebido pré/pós (1 = muito agitado, 10 = muito calmo)
  const [calmBefore, setCalmBefore] = useState<number>(5);
  const [calmAfter, setCalmAfter] = useState<number | null>(null);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const phaseIdxRef = useRef(0);
  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const tech = TECHNIQUES[techIdx];
  const goalCyclesRef = useRef(goalCycles);
  goalCyclesRef.current = goalCycles;

  const handleReset = useCallback(() => {
    setPlaying(false);
    setPhase("idle");
    setSecondsLeft(0);
    setCycles(0);
    setTotalSeconds(0);
    setSessionCompleted(false);
    setCalmAfter(null);
  }, []);

  useEffect(() => {
    if (!playing) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    const phases = tech.phases;
    phaseIdxRef.current = 0;
    setPhase(phases[0].phase);
    setSecondsLeft(phases[0].duration);
    if (soundRef.current) playGentleTone(PHASE_META[phases[0].phase].freq);

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          phaseIdxRef.current += 1;
          if (phaseIdxRef.current >= phases.length) {
            phaseIdxRef.current = 0;
            setCycles((c) => {
              const nextCycles = c + 1;
              award("breathing", tool.baseXp, {
                reason: `Ciclo ${nextCycles} · ${tech.name}`,
                maxPerDay: 16,
              });
              if (nextCycles >= goalCyclesRef.current) {
                setPlaying(false);
                setPhase("idle");
                setSessionCompleted(true);
                setCalmAfter((prevAfter) => prevAfter ?? Math.min(10, calmBefore + 2));
              }
              return nextCycles;
            });
          }
          const nextPhase = phases[phaseIdxRef.current];
          setPhase(nextPhase.phase);
          if (soundRef.current) playGentleTone(PHASE_META[nextPhase.phase].freq);
          return nextPhase.duration;
        }
        return prev - 1;
      });
      setTotalSeconds((t) => t + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, techIdx]);

  const currentPhaseDef = tech.phases[phaseIdxRef.current] ?? tech.phases[0];
  const phaseProgress = playing ? 1 - secondsLeft / currentPhaseDef.duration : 0;
  const circleScale =
    phase === "inhale"
      ? 1.28
      : phase === "inhale2"
        ? 1.42
        : phase === "exhale"
          ? 0.74
          : 1.0;
  const circleDuration =
    phase === "inhale" || phase === "inhale2" || phase === "exhale"
      ? currentPhaseDef.duration
      : 0.45;
  const deltaCalm = calmAfter !== null ? calmAfter - calmBefore : null;
  const goalPct = Math.min(100, Math.round((cycles / goalCycles) * 100));

  const sessionInsight =
    cycles > 0
      ? `Você completou ${cycles} ${cycles === 1 ? "ciclo" : "ciclos"} de ${tech.name} (${Math.floor(totalSeconds / 60)}m${String(totalSeconds % 60).padStart(2, "0")}s)${
          deltaCalm !== null
            ? ` com variação percebida de calma de ${deltaCalm >= 0 ? `+${deltaCalm}` : deltaCalm} pontos.`
            : "."
        }`
      : undefined;

  return (
    <LabShell
      toolId="breathing"
      title={tool.name}
      subtitle={tool.description}
      badge="Corpo & Mente"
      sessionInsight={sessionInsight}
      alegriaPrompt={`AlegrIA, acabei de praticar ${cycles} ciclos da técnica "${tech.name}" (calma inicial ${calmBefore}/10${
        calmAfter !== null ? `, calma final ${calmAfter}/10` : ""
      }). Como integrar essa autorregulação na minha rotina?`}
    >
      {/* Top Bar: Technique Selector + Goal + Controls */}
      {!focusMode && (
        <div className="space-y-5 mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TECHNIQUES.map((t, i) => {
              const active = i === techIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  disabled={playing}
                  aria-pressed={active}
                  onClick={() => {
                    setTechIdx(i);
                    setSessionCompleted(false);
                  }}
                  className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer disabled:opacity-60 ${
                    active
                      ? "border-[#08151E] dark:border-[#2DD4BF] bg-white dark:bg-[#161C29]"
                      : "border-[#E6E0D3] dark:border-[#252E42] bg-white/70 dark:bg-[#161C29]/60 hover:border-[#0F766E]/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className="font-mono text-[11px] font-semibold tabular-nums"
                      style={{ color: t.color }}
                    >
                      {t.shortSpec}
                    </span>
                    {active && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
                        Ativa
                      </span>
                    )}
                  </div>
                  <div className="font-editorial text-base font-semibold text-[#162033] dark:text-white">
                    {t.name}
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-snug">
                    {t.benefit}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Pre-session Biofeedback Check-in & Goal Selector */}
          <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] p-5 grid md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="calm-before-slider"
                  className="text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-1.5"
                >
                  <Activity className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  Check-in pré-sessão · Quão calmo(a) você está agora?
                </label>
                <span className="font-mono text-sm font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                  {calmBefore}/10
                </span>
              </div>
              <input
                id="calm-before-slider"
                type="range"
                min={1}
                max={10}
                value={calmBefore}
                disabled={playing}
                onChange={(e) => setCalmBefore(Number(e.target.value))}
                className="w-full h-2 rounded-full cursor-pointer"
                style={{ accentColor: tech.color }}
              />
              <div className="flex justify-between font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                <span>1 · Muito agitado</span>
                <span>10 · Plenamente sereno</span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3">
              <p className="text-xs font-semibold text-[#162033] dark:text-white">
                Meta de ciclos da sessão
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42]">
                  {GOAL_OPTIONS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      disabled={playing}
                      aria-pressed={goalCycles === g}
                      onClick={() => setGoalCycles(g)}
                      className={`min-h-[38px] px-3.5 rounded-lg font-mono text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        goalCycles === g
                          ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                          : "text-[#4A5568] dark:text-slate-300"
                      }`}
                    >
                      {g} ciclos
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSoundEnabled((s) => !s)}
                  aria-pressed={soundEnabled}
                  className="min-h-[40px] px-3.5 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold inline-flex items-center gap-1.5 text-[#162033] dark:text-white hover:bg-[#FAF7F2] dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  {soundEnabled ? (
                    <>
                      <Volume2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                      Som suave ligado
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                      Som desligado
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Breathing Visualizer Stage */}
      <div className="rounded-3xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] p-6 sm:p-10 mb-6">
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="font-mono text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
            <span className="font-semibold text-[#162033] dark:text-white">{tech.name}</span>
            {" · "}
            Meta {cycles}/{goalCycles} ({goalPct}%)
          </div>
          <button
            type="button"
            onClick={() => setFocusMode((f) => !f)}
            className="min-h-[38px] px-3 rounded-lg border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {focusMode ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                Sair do modo foco
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                Modo foco
              </>
            )}
          </button>
        </div>

        {/* Breathing Circle */}
        <div className="flex flex-col items-center my-6">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            {[0, 1, 2].map((r) => (
              <motion.div
                key={r}
                aria-hidden="true"
                className="absolute rounded-full border"
                style={{
                  borderColor: tech.color,
                  inset: `${r * 18}px`,
                  opacity: 0.22,
                }}
                animate={
                  playing
                    ? { scale: [1, circleScale * (1 - r * 0.05), 1] }
                    : { scale: 1 }
                }
                transition={{
                  duration: Math.max(2, circleDuration * 2),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: r * 0.18,
                }}
              />
            ))}

            <motion.div
              aria-hidden="true"
              className="absolute inset-4 rounded-full blur-3xl"
              style={{ background: `${tech.color}38` }}
              animate={{ scale: circleScale, opacity: playing ? 0.55 : 0.14 }}
              transition={{ duration: circleDuration, ease: "easeInOut" }}
            />

            <motion.div
              className="absolute inset-12 rounded-full bg-white dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] flex flex-col items-center justify-center z-10 text-center px-5"
              animate={{ scale: circleScale * 0.9 }}
              transition={{ duration: circleDuration, ease: "easeInOut" }}
            >
              <svg
                className="absolute inset-0 w-full h-full -rotate-90"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  className="text-[#E6E0D3] dark:text-[#252E42]"
                  strokeWidth="2.5"
                />
                {playing && (
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke={tech.color}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={`${phaseProgress * 289} 289`}
                  />
                )}
              </svg>

              <span className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
                {PHASE_META[phase].label}
              </span>
              {playing ? (
                <span
                  className="font-mono text-5xl font-bold tabular-nums mt-1 leading-none"
                  style={{ color: tech.color }}
                >
                  {secondsLeft}
                </span>
              ) : (
                <span className="font-mono text-xs text-[#64748B] dark:text-slate-400 mt-2">
                  {tech.shortSpec}
                </span>
              )}
              <span className="text-[11px] text-[#64748B] dark:text-slate-400 mt-2 leading-tight">
                {PHASE_META[phase].cue}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Primary Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => {
              if (sessionCompleted) {
                setSessionCompleted(false);
                setCycles(0);
              }
              setPlaying((p) => !p);
            }}
            className="min-h-[48px] px-8 rounded-xl font-semibold text-sm text-white inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-opacity hover:opacity-90"
            style={{ backgroundColor: playing ? "#B91C1C" : tech.color }}
          >
            {playing ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                Pausar sessão
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                {cycles > 0 ? "Continuar sessão" : "Iniciar respiração"}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="min-h-[48px] px-4 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reiniciar
          </button>
        </div>

        {/* Post-session Biofeedback Delta Card */}
        <AnimatePresence>
          {(sessionCompleted || (cycles > 0 && !playing)) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 rounded-2xl border border-[#0F766E]/30 bg-[#0F766E]/6 dark:bg-[#2DD4BF]/10 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#162033] dark:text-white">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  {sessionCompleted
                    ? `Meta atingida (${goalCycles} ciclos)! Como está sua calma agora?`
                    : "Check-in pós-prática · Como está sua calma agora?"}
                </span>
                {deltaCalm !== null && (
                  <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    Variação: {deltaCalm >= 0 ? `+${deltaCalm}` : deltaCalm} pts
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                <input
                  aria-label="Calma pós-sessão de 1 a 10"
                  type="range"
                  min={1}
                  max={10}
                  value={calmAfter ?? calmBefore}
                  onChange={(e) => setCalmAfter(Number(e.target.value))}
                  className="flex-1 h-2 rounded-full cursor-pointer"
                  style={{ accentColor: tech.color }}
                />
                <span className="font-mono text-base font-bold tabular-nums text-[#162033] dark:text-white w-12 text-right">
                  {calmAfter ?? calmBefore}/10
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Session Telemetry & Specific Technique Evidence */}
      <div className="grid sm:grid-cols-3 gap-4 mb-5">
        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] flex items-center gap-3.5">
          <Wind className="w-5 h-5 shrink-0" style={{ color: tech.color }} aria-hidden="true" />
          <div>
            <p className="font-mono text-xl font-bold tabular-nums text-[#162033] dark:text-white">
              {cycles}/{goalCycles}
            </p>
            <p className="text-xs text-[#64748B] dark:text-slate-400">Ciclos concluídos</p>
          </div>
        </div>

        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] flex items-center gap-3.5">
          <Timer className="w-5 h-5 shrink-0" style={{ color: tech.color }} aria-hidden="true" />
          <div>
            <p className="font-mono text-xl font-bold tabular-nums text-[#162033] dark:text-white">
              {Math.floor(totalSeconds / 60)}:{String(totalSeconds % 60).padStart(2, "0")}
            </p>
            <p className="text-xs text-[#64748B] dark:text-slate-400">Tempo em prática</p>
          </div>
        </div>

        <div className="rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] flex items-center gap-3.5">
          <Sparkles className="w-5 h-5 shrink-0" style={{ color: tech.color }} aria-hidden="true" />
          <div>
            <p className="font-mono text-xl font-bold tabular-nums text-[#162033] dark:text-white">
              +{cycles * tool.baseXp} IFT
            </p>
            <p className="text-xs text-[#64748B] dark:text-slate-400">Ganhos nesta sessão</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl p-5 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
        <p
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] mb-1.5"
          style={{ color: tech.color }}
        >
          Nota empírica da técnica selecionada · {tech.name}
        </p>
        <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
          {tech.evidenceNote}
        </p>
      </div>
    </LabShell>
  );
};

export default BreathingToolPage;
