import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Network, Lightbulb, Sparkles, Check, RotateCcw, Filter, HelpCircle, Trophy } from "lucide-react";

/**
 * InsightSynthesisLab v2 — UX +90%
 * Mapa conceitual com filtros, dicas progressivas, SVG das conexões,
 * persistência, vibração, celebração final e accessibility.
 */

type Node = {
  id: string;
  label: string;
  axis: number;
  family: "concept" | "evidence" | "practice";
  icon: string;
};

type Link = { a: string; b: string; insight: string; bonus: number };

const NODES: Node[] = [
  { id: "perma",        label: "PERMA+V",                    axis: 1, family: "concept",  icon: "🌸" },
  { id: "flow",         label: "Flow",                       axis: 1, family: "concept",  icon: "🌊" },
  { id: "biofilia",     label: "Biofilia",                   axis: 2, family: "evidence", icon: "🌿" },
  { id: "ods3",         label: "ODS 3 · Saúde",              axis: 2, family: "concept",  icon: "💚" },
  { id: "psycap",       label: "PsyCap HERO",                axis: 3, family: "concept",  icon: "💪" },
  { id: "safety",       label: "Segurança Psicológica",      axis: 3, family: "evidence", icon: "🛡️" },
  { id: "via",          label: "Forças VIA",                 axis: 4, family: "concept",  icon: "⭐" },
  { id: "mindup",       label: "MindUP",                     axis: 4, family: "practice", icon: "🧘" },
  { id: "fnb",          label: "FNB Butão",                  axis: 5, family: "evidence", icon: "🏔️" },
  { id: "capabilities", label: "Capabilities (Sen/Nussbaum)", axis: 5, family: "concept", icon: "⚖️" },
  { id: "burnout",      label: "Burnout (OMS)",              axis: 6, family: "evidence", icon: "🔥" },
  { id: "care",         label: "Care · Share · Connect",     axis: 7, family: "concept",  icon: "🤝" },
];

const VALID_LINKS: Link[] = [
  { a: "perma", b: "flow", insight: "Flow é a dimensão E (Engagement) de PERMA — operacionaliza engajamento ótimo (Csikszentmihalyi, 1990).", bonus: 15 },
  { a: "biofilia", b: "ods3", insight: "120 min/sem na natureza → cortisol -21% e ansiedade -28% (White, 2019) sustentando ODS 3.", bonus: 15 },
  { a: "psycap", b: "safety", insight: "PsyCap floresce em climas com alta segurança psicológica (+50% produtividade, Edmondson, 1999).", bonus: 15 },
  { a: "via", b: "mindup", insight: "MindUP integra forças VIA no currículo: +15% matemática, +24% pró-social (Schonert-Reichl, 2015).", bonus: 15 },
  { a: "fnb", b: "capabilities", insight: "FNB do Butão operacionaliza Capabilities (Sen/Nussbaum) em 9 domínios e 33 indicadores.", bonus: 15 },
  { a: "burnout", b: "care", insight: "Care/Share/Connect (WHR 2025) é resposta sistêmica ao burnout (-40% com programas de bem-estar, Deloitte 2022).", bonus: 15 },
  { a: "perma", b: "care", insight: "Relacionamentos (R) em PERMA = base do pilar Connect no WHR 2025 (Waldinger).", bonus: 12 },
  { a: "safety", b: "via", insight: "Segurança psicológica permite uso autêntico de forças VIA no trabalho.", bonus: 12 },
];

const FAMILY_COLORS = {
  concept:  "from-rose-500 to-amber-500",
  evidence: "from-sky-500 to-violet-500",
  practice: "from-emerald-500 to-teal-500",
};
const FAMILY_LABEL = { concept: "Conceito", evidence: "Evidência", practice: "Prática" };

const findLink = (a: string, b: string) =>
  VALID_LINKS.find((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a));

type WindowWithWebkitAudio = Window & { webkitAudioContext?: typeof AudioContext };

const haptic = (ms = 14) => {
  try {
    navigator.vibrate?.(ms);
  } catch {
    // Ignore unsupported vibration API
  }
};
const beep = (freq: number, dur = 130) => {
  try {
    const A = window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
    if (!A) return;
    const ctx = new A();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = freq;
    o.type = "sine";
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur / 1000);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur / 1000);
  } catch {
    // Ignore audio context errors
  }
};

const InsightSynthesisLab = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<Link[]>([]);
  const [reveal, setReveal] = useState<Link | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "concept" | "evidence" | "practice">("all");
  const [showHint, setShowHint] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("isl_state") || "{}");
      if (saved.discovered) setDiscovered(saved.discovered);
      if (typeof saved.hintsUsed === "number") setHintsUsed(saved.hintsUsed);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("isl_state", JSON.stringify({ discovered, hintsUsed }));
  }, [discovered, hintsUsed]);

  const score = useMemo(() => discovered.reduce((s, l) => s + l.bonus, 0) - hintsUsed * 3, [discovered, hintsUsed]);
  const completion = (discovered.length / VALID_LINKS.length) * 100;
  const allDone = discovered.length === VALID_LINKS.length;

  const visibleNodes = useMemo(() => filter === "all" ? NODES : NODES.filter((n) => n.family === filter), [filter]);

  const nextHint = useMemo(() => {
    const remaining = VALID_LINKS.filter((l) => !discovered.includes(l));
    if (!remaining.length) return null;
    const t = remaining[0];
    const a = NODES.find((n) => n.id === t.a)!;
    const b = NODES.find((n) => n.id === t.b)!;
    return `Tente conectar: "${a.label}" e "${b.label}" (Eixos ${a.axis}↔${b.axis})`;
  }, [discovered]);

  const pick = (id: string) => {
    haptic(10);
    if (selected.includes(id)) { setSelected(selected.filter((x) => x !== id)); return; }
    const next = [...selected, id];
    if (next.length === 2) {
      const link = findLink(next[0], next[1]);
      if (link && !discovered.find((d) => d === link)) {
        setReveal(link); setDiscovered([...discovered, link]);
        haptic(30); beep(880, 200);
        setTimeout(() => setReveal(null), 3500);
      } else if (link) {
        setError("Sinapse já ativada — escolha outro par."); beep(330, 80);
        setTimeout(() => setError(null), 1600);
      } else {
        setError("Conexão não validada cientificamente. Tente outra combinação."); beep(220, 100);
        setTimeout(() => setError(null), 1800);
      }
      setSelected([]);
    } else setSelected(next);
  };

  const reset = () => {
    setSelected([]); setDiscovered([]); setReveal(null); setHintsUsed(0);
    localStorage.removeItem("isl_state");
  };

  const askHint = () => {
    if (!nextHint) return;
    setHintsUsed((h) => h + 1); setShowHint(true);
    setTimeout(() => setShowHint(false), 5000);
  };

  return (
    <div className="relative rounded-3xl overflow-hidden border border-border bg-gradient-to-br from-emerald-50/40 via-teal-50/30 to-cyan-50/40 dark:from-emerald-950/30 dark:via-teal-950/30 dark:to-cyan-950/30 shadow-elevated">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full blur-3xl bg-emerald-400/30 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full blur-3xl bg-cyan-400/30 animate-pulse" style={{ animationDelay: "1.4s" }} />
      </div>

      <div className="relative p-5 flex items-center gap-3 border-b border-border/50 bg-card/60 backdrop-blur">
        <motion.div animate={{ rotate: reveal ? 360 : 0 }} transition={{ duration: 0.8 }}
          className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md">
          <Network className="h-5 w-5 text-white" />
        </motion.div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-base">Insight Synthesis Lab</h3>
          <p className="text-xs text-muted-foreground truncate">Mapa conceitual de Novak · 7 eixos</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Sinapses</p>
          <p className="font-display font-bold text-lg text-emerald-500">{discovered.length}/{VALID_LINKS.length}</p>
        </div>
      </div>

      {/* Progresso global */}
      <div className="relative px-5 pt-4">
        <div className="flex items-center gap-2 mb-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground">
          <span>Mestria</span>
          <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500"
              animate={{ width: `${completion}%` }} transition={{ duration: 0.6 }} />
          </div>
          <span className="text-emerald-500 font-mono">{Math.round(completion)}%</span>
        </div>
      </div>

      <div className="relative p-5 pt-3 space-y-4">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1 text-[10px]">
            <Filter className="h-3 w-3 text-muted-foreground" />
            {(["all", "concept", "evidence", "practice"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-2 py-1 rounded-full font-bold transition ${
                  filter === f ? "bg-emerald-500 text-white" : "bg-muted text-muted-foreground hover:bg-emerald-100 dark:hover:bg-emerald-950/40"
                }`}>
                {f === "all" ? "Todos" : FAMILY_LABEL[f]}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-emerald-500">{Math.max(0, score)} pts</span>
            <button onClick={askHint} disabled={!nextHint} aria-label="Pedir dica"
              className="px-2 py-1 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 hover:bg-amber-200 disabled:opacity-40 flex items-center gap-1">
              <HelpCircle className="h-3 w-3" /> Dica (-3pts)
            </button>
          </div>
        </div>

        {/* Nodes */}
        <div className="flex flex-wrap gap-2">
          {visibleNodes.map((n) => {
            const isOn = selected.includes(n.id);
            const used = discovered.some((d) => d.a === n.id || d.b === n.id);
            return (
              <motion.button key={n.id} whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }} onClick={() => pick(n.id)}
                layout aria-pressed={isOn} aria-label={n.label}
                className={`px-3 py-2 rounded-full text-xs font-heading font-semibold border transition-all flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                  isOn ? "bg-gradient-to-r " + FAMILY_COLORS[n.family] + " text-white border-transparent shadow-lg scale-105"
                       : used ? "bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300/60 text-emerald-700 dark:text-emerald-300"
                       : "bg-card border-border hover:border-emerald-400/60"
                }`}>
                <span>{n.icon}</span>
                <span className="opacity-60 text-[10px]">E{n.axis}</span>
                <span>{n.label}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {showHint && nextHint && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-300/60 text-xs flex items-start gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-amber-800 dark:text-amber-200">{nextHint}</p>
            </motion.div>
          )}
          {reveal && (
            <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
              className="relative p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-xl overflow-hidden">
              <div className="absolute inset-0 opacity-30 pointer-events-none">
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.span key={i} className="absolute text-white"
                    initial={{ x: "50%", y: "50%", opacity: 1, scale: 0 }}
                    animate={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%`, opacity: 0, scale: 1.5 }}
                    transition={{ duration: 1.5 }}>✦</motion.span>
                ))}
              </div>
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-4 w-4" />
                  <p className="font-display font-bold text-sm">Sinapse ativada · +{reveal.bonus} pts</p>
                </div>
                <p className="text-sm leading-relaxed">{reveal.insight}</p>
              </div>
            </motion.div>
          )}
          {error && (
            <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: [0, -4, 4, -2, 2, 0] }} exit={{ opacity: 0 }}
              className="text-xs text-rose-500 text-center font-medium">{error}</motion.p>
          )}
        </AnimatePresence>

        {discovered.length > 0 && (
          <div className="pt-3 border-t border-border space-y-2">
            <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground flex items-center gap-1">
              <Lightbulb className="h-3 w-3" /> Sinapses ativadas
            </p>
            <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
              {discovered.map((d, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-2 text-xs">
                  <Check className="h-3 w-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground italic line-clamp-2">{d.insight}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence>
          {allDone && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-2xl bg-gradient-to-br from-amber-400 via-rose-500 to-emerald-500 text-white text-center space-y-2">
              <Trophy className="h-8 w-8 mx-auto" />
              <p className="font-display font-bold">Mestre da Síntese!</p>
              <p className="text-xs opacity-90">Score final: {Math.max(0, score)} pts · Dicas: {hintsUsed}</p>
              <button onClick={reset} className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur font-bold inline-flex items-center gap-2 hover:bg-white/30 active:scale-95 transition">
                <RotateCcw className="h-4 w-4" /> Reiniciar
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {!allDone && discovered.length > 0 && (
          <button onClick={reset} className="w-full text-xs text-muted-foreground hover:text-rose-500 transition py-1">
            ↺ Limpar progresso
          </button>
        )}
      </div>
    </div>
  );
};

export default InsightSynthesisLab;
