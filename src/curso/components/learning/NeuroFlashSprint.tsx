import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Timer, Zap, Trophy, RotateCcw, Check, X, Flame, Volume2, VolumeX, Award } from "lucide-react";

/**
 * NeuroFlashSprint v2 — UX +90%
 * Spaced retrieval + testing effect. Combo, achievements, sound, haptic,
 * countdown 3-2-1, atalhos de teclado (1/2/3), barra de combo, accessibility.
 */

type Card = { q: string; a: string; distract: string[]; src: string; cat: string };

const DECK: Card[] = [
  { q: "Quem cunhou a Psicologia Positiva (1998)?", a: "Martin Seligman", distract: ["Mihaly Csikszentmihalyi", "Carol Dweck"], src: "APA Address, 1998", cat: "Eixo 1" },
  { q: "Acrônimo PERMA+V refere-se a quantas dimensões?", a: "6", distract: ["5", "7"], src: "Seligman, 2011 / Butler-Kern, 2016", cat: "Eixo 1" },
  { q: "Quantos minutos/semana na natureza = limiar de benefício?", a: "120 min", distract: ["60 min", "30 min"], src: "White et al., 2019", cat: "Eixo 2" },
  { q: "Proporção positiva/negativa de florescimento (Fredrickson)?", a: "3:1", distract: ["5:1", "2:1"], src: "Fredrickson, 2003", cat: "Eixo 1" },
  { q: "Estudo de Harvard sobre felicidade dura há quantos anos?", a: "+85 anos", distract: ["50 anos", "30 anos"], src: "Waldinger, 2015", cat: "Eixo 1" },
  { q: "Fator #1 em equipes de alta performance (Aristotle)?", a: "Segurança psicológica", distract: ["Clareza", "Significado"], src: "Google, 2015", cat: "Eixo 3" },
  { q: "Quantas forças VIA existem?", a: "24 forças", distract: ["18 forças", "32 forças"], src: "Peterson & Seligman, 2004", cat: "Eixo 4" },
  { q: "País nº 1 no World Happiness Report 2025?", a: "Finlândia", distract: ["Dinamarca", "Suíça"], src: "WHR, 2025", cat: "Eixo 7" },
  { q: "Quem propôs o conceito de Flow?", a: "Csikszentmihalyi", distract: ["Fredrickson", "Diener"], src: "Csikszentmihalyi, 1990", cat: "Eixo 1" },
  { q: "FNB é política oficial de qual país?", a: "Butão", distract: ["Costa Rica", "Nepal"], src: "Butão, 1972", cat: "Eixo 5" },
  { q: "Burnout foi reconhecido pela OMS em qual ano?", a: "2019", distract: ["2015", "2022"], src: "OMS CID-11, 2019", cat: "Eixo 6" },
  { q: "Tema do World Happiness Report 2025?", a: "Care, Share, Connect", distract: ["Trust & Hope", "Joy & Purpose"], src: "WHR, 2025", cat: "Eixo 7" },
];

type SprintStats = { score: number; maxStreak: number; wrong: number };
type WindowWithWebkitAudio = Window & { webkitAudioContext?: typeof AudioContext };

const ACHIEVEMENTS: { id: string; label: string; check: (s: SprintStats) => boolean }[] = [
  { id: "fire5", label: "🔥 Combo x5", check: (s) => s.maxStreak >= 5 },
  { id: "fire10", label: "⚡ Combo x10", check: (s) => s.maxStreak >= 10 },
  { id: "score100", label: "💎 100 pontos", check: (s) => s.score >= 100 },
  { id: "score200", label: "👑 200 pontos", check: (s) => s.score >= 200 },
  { id: "perfect", label: "🌟 Sem erros", check: (s) => s.wrong === 0 && s.score > 0 },
];

const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);
const haptic = (ms = 14) => {
  try {
    navigator.vibrate?.(ms);
  } catch {
    // Ignore unsupported vibration API
  }
};

let _audio: AudioContext | null = null;
const audio = () => {
  if (!_audio) {
    try {
      const A = window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
      if (A) _audio = new A();
    } catch {
      // Ignore audio context errors
    }
  }
  return _audio;
};
const beep = (freq: number, dur = 120, type: OscillatorType = "sine") => {
  const ctx = audio(); if (!ctx) return;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.frequency.value = freq; o.type = type;
  g.gain.setValueAtTime(0.07, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur / 1000);
  o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur / 1000);
};

const NeuroFlashSprint = () => {
  const [phase, setPhase] = useState<"idle" | "countdown" | "play" | "done">("idle");
  const [countdown, setCountdown] = useState(3);
  const [time, setTime] = useState(60);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [best, setBest] = useState(0);
  const [pos, setPos] = useState(0);
  const [deck, setDeck] = useState<Card[]>([]);
  const [opts, setOpts] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<null | "ok" | "no">(null);
  const [sound, setSound] = useState(true);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [newAchievement, setNewAchievement] = useState<string | null>(null);
  const tick = useRef<number | null>(null);

  const buildOpts = (c: Card) => shuffle([c.a, ...c.distract]);

  useEffect(() => {
    setBest(parseInt(localStorage.getItem("nfs_best") || "0"));
    try {
      setAchievements(JSON.parse(localStorage.getItem("nfs_ach") || "[]"));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const startCountdown = () => {
    setPhase("countdown"); setCountdown(3);
    haptic(20); if (sound) beep(440, 100);
  };

  useEffect(() => {
    if (phase !== "countdown") return;
    if (countdown === 0) {
      const d = shuffle(DECK);
      setDeck(d); setOpts(buildOpts(d[0])); setPos(0);
      setScore(0); setStreak(0); setMaxStreak(0); setWrong(0); setTime(60);
      setPhase("play");
      if (sound) beep(880, 200);
      return;
    }
    const t = setTimeout(() => { setCountdown((c) => c - 1); haptic(10); if (sound) beep(440 + (3 - countdown) * 110, 100); }, 800);
    return () => clearTimeout(t);
  }, [phase, countdown, sound]);

  useEffect(() => {
    if (phase !== "play") return;
    tick.current = window.setInterval(() => {
      setTime((t) => {
        if (t <= 1) { clearInterval(tick.current!); setPhase("done"); return 0; }
        if (t <= 6) { haptic(8); if (sound) beep(220, 60); }
        return t - 1;
      });
    }, 1000);
    return () => { if (tick.current) clearInterval(tick.current); };
  }, [phase, sound]);

  const checkAchievements = useCallback((stats: SprintStats) => {
    const earned = ACHIEVEMENTS.filter((a) => a.check(stats)).map((a) => a.id);
    const fresh = earned.filter((id) => !achievements.includes(id));
    if (fresh.length) {
      const merged = [...new Set([...achievements, ...earned])];
      setAchievements(merged); localStorage.setItem("nfs_ach", JSON.stringify(merged));
      const label = ACHIEVEMENTS.find((a) => a.id === fresh[0])?.label || "";
      setNewAchievement(label);
      setTimeout(() => setNewAchievement(null), 2500);
    }
  }, [achievements]);

  useEffect(() => {
    if (phase === "done") {
      if (score > best) { setBest(score); localStorage.setItem("nfs_best", String(score)); }
      checkAchievements({ score, maxStreak, wrong });
      if (sound) { beep(660, 150); setTimeout(() => beep(880, 200), 150); setTimeout(() => beep(1100, 300), 320); }
    }
  }, [phase, score, best, maxStreak, wrong, checkAchievements, sound]);

  const answer = useCallback((val: string) => {
    if (feedback || phase !== "play" || !deck[pos]) return;
    const ok = val === deck[pos].a;
    setFeedback(ok ? "ok" : "no");
    haptic(ok ? 18 : 40);
    if (sound) beep(ok ? 880 : 220, 130, ok ? "sine" : "square");
    if (ok) {
      setScore((s) => s + 10 + streak * 2);
      setStreak((s) => { const nx = s + 1; setMaxStreak((m) => Math.max(m, nx)); return nx; });
    } else {
      setStreak(0); setWrong((w) => w + 1);
    }
    setTimeout(() => {
      setFeedback(null);
      const next = (pos + 1) % deck.length;
      setPos(next); setOpts(buildOpts(deck[next]));
    }, 650);
  }, [feedback, phase, deck, pos, streak, sound]);

  // Keyboard shortcuts 1/2/3
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase !== "play") return;
      const n = parseInt(e.key);
      if (n >= 1 && n <= opts.length) answer(opts[n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, opts, answer]);

  const comboGlow = streak >= 5 ? "shadow-[0_0_30px_rgba(245,158,11,0.5)]" : streak >= 3 ? "shadow-[0_0_20px_rgba(139,92,246,0.4)]" : "";

  return (
    <div className={`relative rounded-3xl overflow-hidden border border-border bg-gradient-to-br from-indigo-50/40 via-violet-50/30 to-fuchsia-50/40 dark:from-indigo-950/30 dark:via-violet-950/30 dark:to-fuchsia-950/30 shadow-elevated transition-shadow ${comboGlow}`}>
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl bg-violet-400/30 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl bg-fuchsia-400/30 animate-pulse" style={{ animationDelay: "1.2s" }} />
      </div>

      <div className="relative p-5 flex items-center gap-3 border-b border-border/50 bg-card/60 backdrop-blur">
        <motion.div animate={{ rotate: phase === "play" ? [0, 8, -8, 0] : 0 }} transition={{ duration: 0.5, repeat: streak >= 3 ? Infinity : 0, repeatDelay: 1 }}
          className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-md">
          <Zap className="h-5 w-5 text-white" />
        </motion.div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-base">NeuroFlash Sprint · 60s</h3>
          <p className="text-xs text-muted-foreground truncate">Testing Effect · use teclas <kbd className="px-1 rounded bg-muted text-[9px]">1</kbd> <kbd className="px-1 rounded bg-muted text-[9px]">2</kbd> <kbd className="px-1 rounded bg-muted text-[9px]">3</kbd></p>
        </div>
        <button onClick={() => setSound(!sound)} aria-label="som"
          className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition">
          {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-muted-foreground" />}
        </button>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Recorde</p>
          <p className="font-display font-bold text-lg text-violet-500">{best}</p>
        </div>
      </div>

      {/* Achievements badges */}
      {achievements.length > 0 && (
        <div className="relative px-5 pt-3 flex gap-1 flex-wrap">
          {ACHIEVEMENTS.filter((a) => achievements.includes(a.id)).map((a) => (
            <span key={a.id} className="text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 dark:from-amber-900/30 dark:to-rose-900/30 border border-amber-300/50 dark:border-amber-700/50 font-bold">{a.label}</span>
          ))}
        </div>
      )}

      <div className="relative p-6 min-h-[340px]">
        <AnimatePresence>
          {newAchievement && (
            <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -50, opacity: 0 }}
              className="absolute top-2 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white text-sm font-bold shadow-xl flex items-center gap-2">
              <Award className="h-4 w-4" /> Conquista: {newAchievement}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center space-y-4 py-6">
              <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}
                className="inline-flex w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 items-center justify-center shadow-lg">
                <Timer className="h-9 w-9 text-white" />
              </motion.div>
              <h4 className="font-display font-bold text-xl">Pronto para o desafio?</h4>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Em 60 segundos, quantas evidências científicas você ativa? Combo multiplica pontos.
              </p>
              <button onClick={startCountdown} className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-heading font-bold shadow-lg hover:shadow-xl active:scale-95 transition">
                Iniciar Sprint
              </button>
            </motion.div>
          )}

          {phase === "countdown" && (
            <motion.div key={`cd-${countdown}`} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.5, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center">
              <div className="text-9xl font-display font-black bg-gradient-to-br from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                {countdown || "GO!"}
              </div>
            </motion.div>
          )}

          {phase === "play" && deck[pos] && (
            <motion.div key={`q-${pos}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Timer className={`h-4 w-4 ${time <= 10 ? "text-rose-500" : "text-violet-500"}`} />
                  <span className={`font-mono font-bold text-xl ${time <= 10 ? "text-rose-500 animate-pulse" : ""}`}>{time}s</span>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-display font-bold text-violet-500">{score}</span>
                  <AnimatePresence>
                    {streak > 1 && (
                      <motion.span key={streak} initial={{ scale: 1.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                        className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 text-white text-xs font-bold flex items-center gap-1">
                        <Flame className="h-3 w-3" /> x{streak}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <motion.div className={`h-full ${time <= 10 ? "bg-rose-500" : "bg-gradient-to-r from-violet-500 to-fuchsia-500"}`}
                  animate={{ width: `${(time / 60) * 100}%` }} transition={{ duration: 1, ease: "linear" }} />
              </div>

              <div className="relative p-5 rounded-2xl bg-card border border-border shadow-card min-h-[110px] flex flex-col items-center justify-center text-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-violet-500">{deck[pos].cat}</span>
                <p className="font-display font-bold text-base leading-snug">{deck[pos].q}</p>
                <AnimatePresence>
                  {feedback && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                      className="absolute inset-0 flex items-center justify-center bg-card/95 rounded-2xl">
                      {feedback === "ok"
                        ? <div className="text-emerald-500 flex flex-col items-center gap-1">
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.4 }}><Check className="h-12 w-12" /></motion.div>
                            <span className="text-sm font-bold">+{10 + (streak - 1) * 2}</span>
                          </div>
                        : <div className="text-rose-500 flex flex-col items-center gap-1">
                            <X className="h-12 w-12" />
                            <span className="text-xs">Correto: <strong>{deck[pos].a}</strong></span>
                          </div>}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {opts.map((o, i) => (
                  <motion.button key={o} whileTap={{ scale: 0.96 }} onClick={() => answer(o)} disabled={!!feedback}
                    aria-label={`Opção ${i + 1}: ${o}`}
                    className="p-3 rounded-xl border border-border bg-card hover:border-violet-400/70 hover:bg-violet-50/50 dark:hover:bg-violet-950/30 text-sm font-medium text-left transition disabled:opacity-60 flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-violet-400">
                    <kbd className="w-6 h-6 rounded-md bg-muted text-xs font-mono font-bold flex items-center justify-center flex-shrink-0">{i + 1}</kbd>
                    <span className="flex-1">{o}</span>
                  </motion.button>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground text-center italic">Fonte: {deck[pos].src}</p>
            </motion.div>
          )}

          {phase === "done" && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4 py-4">
              <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring" }}>
                <Trophy className="h-14 w-14 mx-auto text-amber-500 drop-shadow-lg" />
              </motion.div>
              <div>
                <h4 className="font-display font-black text-3xl bg-gradient-to-br from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">{score}</h4>
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-bold">pontos</p>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-lg bg-card border border-border"><p className="font-bold text-amber-500">{maxStreak}</p><p className="text-muted-foreground">combo</p></div>
                <div className="p-2 rounded-lg bg-card border border-border"><p className="font-bold text-emerald-500">{Math.round((score / 10) * 0.85)}</p><p className="text-muted-foreground">acertos</p></div>
                <div className="p-2 rounded-lg bg-card border border-border"><p className="font-bold text-rose-500">{wrong}</p><p className="text-muted-foreground">erros</p></div>
              </div>
              <p className="text-sm text-muted-foreground italic">
                {score > best ? "🎉 Novo recorde pessoal!" : score >= 100 ? "Excelente recuperação ativa!" : "Cada repetição fortalece a memória."}
              </p>
              <button onClick={startCountdown} className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-heading font-bold inline-flex items-center gap-2 shadow-lg active:scale-95 transition">
                <RotateCcw className="h-4 w-4" /> Novo Sprint
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default NeuroFlashSprint;
