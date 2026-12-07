import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Timer, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { fxMilestone, fxPing } from "@/curso/lib/feedbackFx";

const KEY = "focus-session-v1";
const DEFAULTS = [15, 25, 45] as const;

interface Stored {
  totalMinutes: number;
  sessions: number;
  lastDate: string;
}

const today = () => new Date().toISOString().slice(0, 10);

const read = (): Stored => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { totalMinutes: 0, sessions: 0, lastDate: today() };
    const s = JSON.parse(raw) as Stored;
    if (s.lastDate !== today()) return { totalMinutes: 0, sessions: 0, lastDate: today() };
    return s;
  } catch { return { totalMinutes: 0, sessions: 0, lastDate: today() }; }
};

const persist = (s: Stored) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // Ignore storage errors
  }
};

const fmt = (secs: number) => {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

const FocusSessionPanel = () => {
  const { award } = useLabProgress();
  const [duration, setDuration] = useState<number>(25);
  const [remaining, setRemaining] = useState<number>(25 * 60);
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState<Stored>(() => read());
  const startedAt = useRef<number>(0);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(t);
          setRunning(false);
          // reward
          const bonus = Math.round(duration * 1.4);
          award("focus_session", bonus, { reason: `Foco de ${duration}min concluído`, silent: false });
          fxMilestone();
          const next: Stored = {
            totalMinutes: stats.totalMinutes + duration,
            sessions: stats.sessions + 1,
            lastDate: today(),
          };
          setStats(next);
          persist(next);
          return duration * 60;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, duration, award, stats.totalMinutes, stats.sessions]);

  const pick = (m: number) => {
    if (running) return;
    setDuration(m);
    setRemaining(m * 60);
    fxPing();
  };

  const toggle = () => {
    if (!running) {
      startedAt.current = Date.now();
      fxPing();
    }
    setRunning((r) => !r);
  };

  const reset = () => {
    setRunning(false);
    setRemaining(duration * 60);
  };

  const pct = 1 - remaining / (duration * 60);
  const size = 132;
  const radius = 58;
  const circ = 2 * Math.PI * radius;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated p-5"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-primary/10 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-primary flex items-center justify-center shadow-md">
            <Timer className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">
              Ritual de Foco
            </p>
            <h3 className="font-display font-bold text-base leading-tight mt-0.5">Modo Deep Focus</h3>
          </div>
        </div>

        <div className="flex items-center justify-center mb-4">
          <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="-rotate-90">
              <circle cx={size / 2} cy={size / 2} r={radius} className="fill-none stroke-muted" strokeWidth="8" />
              <motion.circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                className="fill-none stroke-primary"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circ}
                animate={{ strokeDashoffset: circ * (1 - pct) }}
                transition={{ type: "tween", duration: 0.4 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={remaining}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="text-2xl font-display font-bold tabular-nums"
                >
                  {fmt(remaining)}
                </motion.span>
              </AnimatePresence>
              <span className="text-[10px] font-heading font-bold text-muted-foreground uppercase tracking-wider mt-0.5">
                {running ? "focando" : "pronto"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-1.5 mb-3">
          {DEFAULTS.map((m) => (
            <button
              key={m}
              onClick={() => pick(m)}
              disabled={running}
              className={`px-3 py-1 rounded-full text-[11px] font-heading font-bold transition-all ${
                duration === m
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              } disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              {m}min
            </button>
          ))}
        </div>

        <div className="flex gap-2 mb-3">
          <Button size="sm" className="flex-1 gap-1.5" onClick={toggle}>
            {running ? <><Pause className="h-3.5 w-3.5" /> Pausar</> : <><Play className="h-3.5 w-3.5" /> Iniciar</>}
          </Button>
          <Button size="sm" variant="outline" onClick={reset} disabled={remaining === duration * 60}>
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="flex items-center justify-between text-[11px] font-heading">
          <span className="text-muted-foreground">Hoje:</span>
          <span className="font-bold">
            {stats.sessions} sessão{stats.sessions === 1 ? "" : "ões"} · {stats.totalMinutes}min
          </span>
        </div>
        <p className="text-[10px] text-muted-foreground text-center mt-2 flex items-center justify-center gap-1">
          <Zap className="h-3 w-3 text-amber-500" /> Bônus de +40% IFT ao concluir
        </p>
      </div>
    </motion.div>
  );
};

export default FocusSessionPanel;
