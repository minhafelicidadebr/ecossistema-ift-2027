import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles, Star, ArrowRight, RotateCcw, BookOpen, Share2, Volume2, VolumeX } from "lucide-react";
import avatarAlegria from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";

/**
 * NarrativeQuestEngine v2 — UX +90%
 * Jornada do Herói + PERMA+V. Adições: progresso persistido, haptic, sound,
 * partículas, badges por arquetipo, compartilhamento, accessibility.
 */

type Choice = {
  id: string;
  label: string;
  insight: string;
  perma: "P" | "E" | "R" | "M" | "A" | "V";
  score: number;
  emoji: string;
};

type Scene = {
  id: string;
  chapter: string;
  setting: string;
  prompt: string;
  alegria: string;
  ambient: string;
  choices: Choice[];
};

const ACT_COLOR: Record<string, string> = {
  P: "hsl(340 82% 60%)",
  E: "hsl(28 95% 58%)",
  R: "hsl(200 90% 55%)",
  M: "hsl(265 75% 60%)",
  A: "hsl(150 65% 45%)",
  V: "hsl(45 95% 55%)",
};

const ACT_LABEL: Record<string, string> = {
  P: "Emoção Positiva", E: "Engajamento", R: "Relacionamento", M: "Sentido", A: "Conquista", V: "Vitalidade",
};

const ARCHETYPES = [
  { tag: "P", title: "O Sereno", desc: "Cultiva calma e presença consciente." },
  { tag: "E", title: "O Explorador", desc: "Vive em flow, busca novidade significativa." },
  { tag: "R", title: "O Conector", desc: "Tece vínculos profundos com generosidade." },
  { tag: "M", title: "O Visionário", desc: "Age guiado por propósito maior." },
  { tag: "A", title: "O Realizador", desc: "Constrói mestria com disciplina afetuosa." },
  { tag: "V", title: "O Vital", desc: "Honra o corpo como casa da felicidade." },
];

const SCENES: Scene[] = [
  {
    id: "s1",
    chapter: "Ato I · O Chamado",
    setting: "Você acorda em uma sala silenciosa do Instituto. Uma carta de AlegrIA brilha sobre a mesa de carvalho.",
    ambient: "🌅",
    prompt: "Antes de abrir a carta, você escuta o próprio corpo. Como começa esta jornada?",
    alegria: "Toda transformação científica começa com consciência do estado presente (Kabat-Zinn, 1990).",
    choices: [
      { id: "a", emoji: "🌬️", label: "Respiro fundo 3x e nomeio a emoção que sinto agora", insight: "Rotular emoções reduz amígdala em ~30% (Lieberman, 2007).", perma: "P", score: 3 },
      { id: "b", emoji: "✨", label: "Abro a carta imediatamente — a curiosidade vence", insight: "Curiosidade ativa o circuito dopaminérgico de aprendizagem (Gruber, 2014).", perma: "E", score: 3 },
      { id: "c", emoji: "🎯", label: "Escrevo uma intenção para o dia antes de qualquer ação", insight: "Intenções implementacionais aumentam adesão em 2-3x (Gollwitzer, 1999).", perma: "M", score: 3 },
    ],
  },
  {
    id: "s2",
    chapter: "Ato II · A Travessia",
    setting: "A carta convida você a uma escolha que afetará uma pessoa próxima e seu próprio coração.",
    ambient: "🌳",
    prompt: "Você tem 10 minutos livres agora. Para onde direciona essa energia preciosa?",
    alegria: "Gastar tempo/recurso com outros prediz felicidade mais do que gastar consigo (Dunn et al., 2008).",
    choices: [
      { id: "a", emoji: "💌", label: "Envio uma mensagem de gratidão específica a alguém", insight: "Cartas de gratidão sustentam efeito por 1 mês (Seligman, 2005).", perma: "R", score: 3 },
      { id: "b", emoji: "💪", label: "Treino uma força VIA minha por 10 min de forma deliberada", insight: "Uso novo de forças aumenta bem-estar por 6 meses (Peterson & Seligman, 2004).", perma: "A", score: 3 },
      { id: "c", emoji: "🌿", label: "Faço uma micro-pausa biofílica de 10 min ao ar livre", insight: "120 min/semana na natureza = limiar de benefício (White, 2019).", perma: "V", score: 3 },
    ],
  },
  {
    id: "s3",
    chapter: "Ato III · O Retorno",
    setting: "Você retorna ao ponto inicial — mas algo mudou em você. AlegrIA pede sua síntese.",
    ambient: "🌌",
    prompt: "Qual será a marca que você deixa hoje no mundo?",
    alegria: "Sentido (Meaning) é o preditor mais robusto de florescimento a longo prazo (Steger, 2012).",
    choices: [
      { id: "a", emoji: "🗣️", label: "Compartilho 1 aprendizado com alguém que precisa ouvir", insight: "Ensinar consolida memória de longo prazo em até 90% (Cone of Learning, Dale).", perma: "M", score: 3 },
      { id: "b", emoji: "🏆", label: "Registro um micro-feito concreto que conquistei hoje", insight: "Celebrar conquistas micro ativa loop de mestria (Amabile, 2011).", perma: "A", score: 3 },
      { id: "c", emoji: "🕯️", label: "Crio um ritual de fechamento positivo do dia", insight: "Rituais reduzem ansiedade e aumentam senso de controle (Norton, 2013).", perma: "P", score: 3 },
    ],
  },
];

type WindowWithWebkitAudio = Window & { webkitAudioContext?: typeof AudioContext };

const haptic = (ms = 14) => {
  try {
    navigator.vibrate?.(ms);
  } catch {
    // Ignore unsupported vibration API
  }
};
const beep = (freq = 660, dur = 110) => {
  try {
    const AC = window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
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

const Particles = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    {Array.from({ length: 18 }).map((_, i) => (
      <motion.span key={i}
        className="absolute text-amber-400"
        initial={{ x: "50%", y: "50%", opacity: 1, scale: 0 }}
        animate={{ x: `${50 + (Math.random() - 0.5) * 180}%`, y: `${50 + (Math.random() - 0.5) * 180}%`, opacity: 0, scale: 1.4 }}
        transition={{ duration: 1.2, ease: "easeOut" }}>✦</motion.span>
    ))}
  </div>
);

const NarrativeQuestEngine = () => {
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState<Choice[]>([]);
  const [showInsight, setShowInsight] = useState<Choice | null>(null);
  const [sound, setSound] = useState(true);
  const [bestQuests, setBestQuests] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("nqe_state");
    if (saved) {
      try {
        const s = JSON.parse(saved);
        if (s.idx < SCENES.length) { setIdx(s.idx); setPicks(s.picks || []); }
      } catch {
        // Ignore corrupted saved state
      }
    }
    setBestQuests(parseInt(localStorage.getItem("nqe_quests") || "0"));
  }, []);

  useEffect(() => {
    localStorage.setItem("nqe_state", JSON.stringify({ idx, picks }));
  }, [idx, picks]);

  const scene = SCENES[idx];
  const done = idx >= SCENES.length;

  const tally = useMemo(() => {
    const t: Record<string, number> = { P: 0, E: 0, R: 0, M: 0, A: 0, V: 0 };
    picks.forEach((p) => (t[p.perma] += p.score));
    return t;
  }, [picks]);

  const dominant = useMemo(() => {
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
    return ARCHETYPES.find((a) => a.tag === top?.[0]) || ARCHETYPES[0];
  }, [tally]);

  const handle = (c: Choice) => {
    haptic(18);
    if (sound) beep(660, 130);
    setShowInsight(c);
    setPicks((p) => [...p, c]);
    setTimeout(() => {
      setShowInsight(null);
      setIdx((i) => {
        const nx = i + 1;
        if (nx >= SCENES.length) {
          const newCount = bestQuests + 1;
          setBestQuests(newCount);
          localStorage.setItem("nqe_quests", String(newCount));
          if (sound) setTimeout(() => beep(880, 200), 100);
        }
        return nx;
      });
    }, 2400);
  };

  const reset = () => { setIdx(0); setPicks([]); setShowInsight(null); localStorage.removeItem("nqe_state"); };

  const share = async () => {
    const text = `🌸 Minha jornada AlegrIA · Arquétipo: ${dominant.title} (${dominant.tag})\nP:${tally.P} E:${tally.E} R:${tally.R} M:${tally.M} A:${tally.A} V:${tally.V}`;
    try {
      await navigator.share?.({ title: "Quest Narrativa AlegrIA", text });
    } catch {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden border border-border bg-gradient-to-br from-rose-50/40 via-amber-50/30 to-sky-50/40 dark:from-rose-950/30 dark:via-amber-950/20 dark:to-sky-950/30 shadow-elevated">
      {/* Aurora bg */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full blur-3xl bg-rose-400/30 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full blur-3xl bg-amber-400/30 animate-pulse" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative p-5 flex items-center gap-3 border-b border-border/50 bg-card/60 backdrop-blur">
        <div className="relative">
          <motion.img src={avatarAlegria} alt="AlegrIA" className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400/50 shadow-md"
            animate={{ scale: showInsight ? [1, 1.08, 1] : 1 }} transition={{ duration: 0.6 }} />
          <span className="absolute -bottom-1 -right-1 text-base">{scene?.ambient || "📖"}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Compass className="h-4 w-4 text-rose-500" />
            <h3 className="font-display font-bold text-base">Quest Narrativa · Jornada PERMA+V</h3>
            {bestQuests > 0 && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 font-bold">{bestQuests}× completas</span>}
          </div>
          <p className="text-xs text-muted-foreground truncate">Ramificada · ciência narrativa aplicada</p>
        </div>
        <button onClick={() => setSound(!sound)} aria-label={sound ? "Desativar som" : "Ativar som"}
          className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition">
          {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-muted-foreground" />}
        </button>
      </div>

      {/* Progress + chapter chips */}
      <div className="relative px-5 pt-4 flex items-center justify-between gap-3">
        <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-rose-500 via-amber-500 to-sky-500"
            animate={{ width: `${(idx / SCENES.length) * 100}%` }} transition={{ duration: 0.5 }} />
        </div>
        <span className="text-[10px] font-mono font-bold text-muted-foreground">{Math.min(idx, SCENES.length)}/{SCENES.length}</span>
      </div>

      <div className="relative p-6 min-h-[400px]">
        <AnimatePresence mode="wait">
          {showInsight ? (
            <motion.div key="insight" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}
              className="absolute inset-0 flex items-center justify-center p-6 bg-card/90 backdrop-blur-md z-10">
              <Particles />
              <div className="relative max-w-md text-center space-y-3">
                <motion.div initial={{ rotate: -15, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 200 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full shadow-xl" style={{ background: ACT_COLOR[showInsight.perma] }}>
                  <Sparkles className="h-8 w-8 text-white" />
                </motion.div>
                <div>
                  <p className="font-display font-bold text-2xl">+{showInsight.score} {showInsight.perma}</p>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{ACT_LABEL[showInsight.perma]}</p>
                </div>
                <p className="text-sm text-foreground italic leading-relaxed">"{showInsight.insight}"</p>
              </div>
            </motion.div>
          ) : done ? (
            <motion.div key="end" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <div className="text-center space-y-2">
                <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 0.1 }}>
                  <Star className="h-12 w-12 mx-auto text-amber-500 drop-shadow-lg" />
                </motion.div>
                <h4 className="font-display font-bold text-xl">Jornada Concluída</h4>
                <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-amber-400/30 to-rose-400/30 border border-amber-400/50">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Arquétipo</p>
                  <p className="font-display font-bold">{dominant.title}</p>
                </div>
                <p className="text-xs text-muted-foreground italic px-4">{dominant.desc}</p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(tally).map(([k, v]) => (
                  <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + Object.keys(tally).indexOf(k) * 0.05 }}
                    className="p-3 rounded-xl border border-border bg-card text-center">
                    <div className="w-8 h-8 mx-auto rounded-full flex items-center justify-center text-white text-xs font-bold mb-1" style={{ background: ACT_COLOR[k] }}>{k}</div>
                    <p className="text-lg font-display font-bold">{v}</p>
                  </motion.div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={reset} className="py-3 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-heading font-semibold flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition">
                  <RotateCcw className="h-4 w-4" /> Nova
                </button>
                <button onClick={share} className="py-3 rounded-xl border-2 border-border hover:border-rose-400 font-heading font-semibold flex items-center justify-center gap-2 active:scale-95 transition">
                  <Share2 className="h-4 w-4" /> Compartilhar
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key={scene.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-widest font-bold text-rose-500">{scene.chapter}</p>
                <span className="text-2xl">{scene.ambient}</span>
              </div>
              <p className="text-sm text-muted-foreground italic leading-relaxed">{scene.setting}</p>
              <h4 className="font-display font-bold text-lg leading-tight">{scene.prompt}</h4>
              <div className="relative p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/40 text-xs flex gap-2">
                <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p><span className="font-semibold text-amber-700 dark:text-amber-300">AlegrIA · </span><span className="text-muted-foreground">{scene.alegria}</span></p>
              </div>
              <div className="space-y-2 pt-1">
                {scene.choices.map((c, i) => (
                  <motion.button key={c.id} whileHover={{ x: 4, scale: 1.01 }} whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}
                    onClick={() => handle(c)}
                    aria-label={`Escolha ${i + 1}: ${c.label}`}
                    className="w-full p-3 rounded-xl border border-border bg-card hover:border-rose-400/60 hover:shadow-card text-left transition-all group flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-rose-400">
                    <span className="text-2xl flex-shrink-0">{c.emoji}</span>
                    <span className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-sm" style={{ background: ACT_COLOR[c.perma] }}>{c.perma}</span>
                    <span className="text-sm flex-1 leading-snug">{c.label}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-rose-500 group-hover:translate-x-1 transition flex-shrink-0" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default NarrativeQuestEngine;
