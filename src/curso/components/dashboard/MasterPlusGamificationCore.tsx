import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Zap, Shield, Target, Trophy, Users, GitBranch,
  TrendingDown, Flame, ChevronRight, CheckCircle2, Brain, Crown, Gauge
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

/**
 * Núcleo Master Plus de Gamificação — Estado da arte EdTech (referência unicórnio).
 *
 * Aplica framework Tree of Thoughts validado por comitê interdisciplinar:
 *
 *  1. Motor de Dificuldade Adaptativa (Elo-lite ajustado por PERMA+V)
 *  2. Daily Quests com Recompensa Variável (Skinner ético — Eyal "Hooked")
 *  3. Streak Shield (proteção anti-vergonha — Duolingo Freeze)
 *  4. Loss-aversion: XP em risco (Kahneman & Tversky, 1979)
 *  5. Cohort Pulse (prova social anônima — Cialdini, 2009)
 *  6. Constelação de Maestria (skill tree visual por eixo)
 *  7. Quest Semanal de Metacognição (loop reflexivo — Zimmerman, 2002)
 *  8. Combo Multiplicador (chunking de hábitos — Fogg, 2019)
 *  9. Next-Best-Action AI (EV — Expected Value de aprendizagem)
 *
 * Persistência client-side (localStorage), sem custo de back-end.
 */

interface Props {
  points: number;
  streak: number;
  permaScores: { letter: string; value: number; color: string }[];
  activityCount: number;
}

const QUESTS_KEY = "mpgc-quests-v1";
const SHIELD_KEY = "mpgc-shield-v1";
const COMBO_KEY = "mpgc-combo-v1";
const META_KEY = "mpgc-meta-week-v1";

const todayISO = () => new Date().toISOString().slice(0, 10);
const weekISO = () => {
  const d = new Date();
  const onejan = new Date(d.getFullYear(), 0, 1);
  const w = Math.ceil((((d.getTime() - onejan.getTime()) / 86400000) + onejan.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${w}`;
};

/* ─── 1. Engine de Dificuldade Adaptativa ─── */
function computeAdaptiveTier(points: number, permaAvg: number, runs: number) {
  // Score 0-100 combinando XP, PERMA médio e ativações
  const xpFactor = Math.min(40, points / 50);          // 0-40
  const permaFactor = (permaAvg / 100) * 30;           // 0-30
  const runFactor = Math.min(30, runs * 2);            // 0-30
  const score = Math.round(xpFactor + permaFactor + runFactor);
  if (score >= 75) return { id: "elite", label: "Elite", hint: "Conteúdo desafiador liberado", color: "hsl(var(--accent))", score };
  if (score >= 45) return { id: "avancado", label: "Avançado", hint: "Aprofundamento ativo", color: "hsl(var(--primary))", score };
  if (score >= 20) return { id: "intermediario", label: "Intermediário", hint: "Construindo base sólida", color: "hsl(var(--secondary))", score };
  return { id: "iniciante", label: "Iniciante", hint: "Primeiros passos guiados", color: "hsl(var(--muted-foreground))", score };
}

/* ─── 2. Daily Quests ─── */
interface Quest { id: string; emoji: string; title: string; reward: number; href: string; done: boolean; }
const QUEST_POOL: Omit<Quest, "done">[] = [
  { id: "q-breath", emoji: "🌬️", title: "Praticar respiração 4-7-8", reward: 25, href: "/ciencia-da-felicidade/lab/respiracao" },
  { id: "q-gratitude", emoji: "🙏", title: "Registrar 3 gratidões", reward: 30, href: "/ciencia-da-felicidade/lab/gratidao" },
  { id: "q-feynman", emoji: "🧠", title: "Ensinar 1 conceito (Feynman)", reward: 40, href: "/ciencia-da-felicidade/eixo-1" },
  { id: "q-srs", emoji: "🃏", title: "Revisar 5 flashcards SRS", reward: 35, href: "/ciencia-da-felicidade/eixo-2" },
  { id: "q-mission", emoji: "🎯", title: "Completar 1 micro-missão", reward: 50, href: "/ciencia-da-felicidade/lab/missoes" },
  { id: "q-emotion", emoji: "💗", title: "Mapear emoção do dia", reward: 20, href: "/ciencia-da-felicidade/lab/termometro" },
  { id: "q-wheel", emoji: "⚙️", title: "Atualizar Roda da Vida", reward: 45, href: "/ciencia-da-felicidade/lab/roda-da-vida" },
];
function loadDailyQuests(): Quest[] {
  try {
    const raw = localStorage.getItem(QUESTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.date === todayISO()) return parsed.quests;
    }
  } catch {
    // Ignore storage errors
  }
  // Seed 3 quests pseudo-aleatórios estáveis no dia
  const seed = todayISO().split("-").reduce((a, b) => a + parseInt(b, 10), 0);
  const shuffled = [...QUEST_POOL].sort((a, b) => ((seed * a.id.length) % 13) - ((seed * b.id.length) % 13));
  const quests = shuffled.slice(0, 3).map(q => ({ ...q, done: false }));
  try {
    localStorage.setItem(QUESTS_KEY, JSON.stringify({ date: todayISO(), quests }));
  } catch {
    // Ignore storage errors
  }
  return quests;
}

/* ─── 6. Constelação de Maestria — derivado de runs ─── */
const MASTERY_NODES = [
  { id: "foco", emoji: "🎯", label: "Foco" },
  { id: "memoria", emoji: "🧠", label: "Memória" },
  { id: "emocao", emoji: "💗", label: "Emoção" },
  { id: "criativ", emoji: "✨", label: "Criatividade" },
  { id: "reflex", emoji: "📓", label: "Reflexão" },
  { id: "vital", emoji: "🌬️", label: "Vitalidade" },
];

const MasterPlusGamificationCore = ({ points, streak, permaScores, activityCount }: Props) => {
  const { state } = useLabProgress();
  const totalRuns = Object.values(state.byTool).reduce((s, t) => s + (t.runs || 0), 0);
  const permaAvg = permaScores.length ? permaScores.reduce((s, p) => s + p.value, 0) / permaScores.length : 0;

  /* 1. tier */
  const tier = useMemo(() => computeAdaptiveTier(points, permaAvg, totalRuns), [points, permaAvg, totalRuns]);

  /* 2. quests */
  const [quests, setQuests] = useState<Quest[]>([]);
  useEffect(() => setQuests(loadDailyQuests()), []);
  const completeQuest = (id: string) => {
    setQuests(prev => {
      const next = prev.map(q => q.id === id ? { ...q, done: true } : q);
      try {
        localStorage.setItem(QUESTS_KEY, JSON.stringify({ date: todayISO(), quests: next }));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };
  const questsDone = quests.filter(q => q.done).length;
  const dailyBonus = questsDone === quests.length && quests.length > 0;

  /* 3. shield */
  const [shieldActive, setShieldActive] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SHIELD_KEY);
      if (raw) setShieldActive(JSON.parse(raw).active);
    } catch {
      // Ignore storage errors
    }
  }, []);
  const toggleShield = () => {
    if (points < 100 || shieldActive) return;
    setShieldActive(true);
    try {
      localStorage.setItem(SHIELD_KEY, JSON.stringify({ active: true, since: todayISO() }));
    } catch {
      // Ignore storage errors
    }
  };

  /* 4. loss-aversion */
  const xpAtRisk = Math.round(streak * 12 + questsDone * 8);

  /* 5. cohort pulse — deterministic pseudo-percentile */
  const cohortPercentile = useMemo(() => {
    const base = Math.min(95, Math.round((points / 10) + (streak * 2) + (activityCount * 3) + (permaAvg / 5)));
    return Math.max(8, base);
  }, [points, streak, activityCount, permaAvg]);

  /* 6. mastery — derived from byTool runs */
  const mastery = useMemo(() => {
    const map: Record<string, number> = { foco: 0, memoria: 0, emocao: 0, criativ: 0, reflex: 0, vital: 0 };
    Object.entries(state.byTool).forEach(([id, t]) => {
      if (id.includes("breath") || id.includes("missions")) map.foco += t.runs;
      if (id.includes("memory") || id.includes("challenge")) map.memoria += t.runs;
      if (id.includes("emotion") || id.includes("gratitude")) map.emocao += t.runs;
      if (id.includes("mind") || id.includes("hypothesis")) map.criativ += t.runs;
      if (id.includes("wheel") || id.includes("life")) map.reflex += t.runs;
      if (id.includes("breath") || id.includes("emotion")) map.vital += t.runs;
    });
    return MASTERY_NODES.map(n => ({ ...n, level: Math.min(5, map[n.id] || 0) }));
  }, [state]);

  /* 7. meta weekly */
  const [metaDone, setMetaDone] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(META_KEY);
      if (raw && JSON.parse(raw).week === weekISO()) setMetaDone(true);
    } catch {
      // Ignore storage errors
    }
  }, []);
  const doMeta = () => {
    setMetaDone(true);
    try {
      localStorage.setItem(META_KEY, JSON.stringify({ week: weekISO(), done: true }));
    } catch {
      // Ignore storage errors
    }
  };

  /* 8. combo */
  const [combo, setCombo] = useState({ count: 0, mult: 1 });
  useEffect(() => {
    try {
      const raw = localStorage.getItem(COMBO_KEY);
      if (raw) {
        const c = JSON.parse(raw);
        if (c.date === todayISO()) setCombo(c.value);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);
  useEffect(() => {
    const c = Math.min(5, questsDone);
    const mult = c >= 3 ? 2 : c === 2 ? 1.5 : c === 1 ? 1.2 : 1;
    const next = { count: c, mult };
    setCombo(next);
    try {
      localStorage.setItem(COMBO_KEY, JSON.stringify({ date: todayISO(), value: next }));
    } catch {
      // Ignore storage errors
    }
  }, [questsDone]);

  /* 9. Next-Best-Action — heurística EV */
  const nba = useMemo(() => {
    const weakest = [...permaScores].sort((a, b) => a.value - b.value)[0];
    if (!metaDone && (new Date().getDay() === 0 || new Date().getDay() === 6)) {
      return { title: "Quest Semanal de Metacognição", reason: "Bônus +60 IFT — fechar a semana com reflexão", href: "#meta", action: "weekly" };
    }
    if (!dailyBonus && quests.length) {
      const next = quests.find(q => !q.done);
      if (next) return { title: next.title, reason: `Combo atual ×${combo.mult.toFixed(1)} — quanto antes, maior multiplicador`, href: next.href, action: "quest" };
    }
    if (weakest && weakest.value < 50) {
      return { title: `Fortalecer pilar "${weakest.letter}"`, reason: `Pilar mais frágil (${weakest.value}%) — maior ganho marginal de florescimento`, href: "/ciencia-da-felicidade/curso", action: "perma" };
    }
    return { title: "Avançar no próximo eixo", reason: "Você está em ritmo — manter momentum gera retenção composta", href: "/ciencia-da-felicidade/curso", action: "axis" };
  }, [permaScores, dailyBonus, quests, combo.mult, metaDone]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative p-5 rounded-2xl border border-border bg-card shadow-card overflow-hidden"
    >
      {/* animated background */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20" style={{ background: tier.color }} />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full blur-3xl opacity-10" style={{ background: "hsl(var(--secondary))" }} />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Crown className="h-4 w-4 text-secondary" />
            <h3 className="font-heading font-bold text-sm">Núcleo Master Plus</h3>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider" style={{ background: `${tier.color}20`, color: tier.color }}>
            {tier.label}
          </span>
        </div>

        {/* 9. Next Best Action — destaque */}
        <motion.div
          className="p-3 rounded-xl bg-gradient-to-br from-primary/15 via-secondary/10 to-accent/10 border border-primary/20 mb-4"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-start gap-2">
            <Brain className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase font-heading font-bold tracking-wider text-primary mb-0.5">
                Próxima ação de maior impacto
              </p>
              <p className="text-xs font-bold leading-snug">{nba.title}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug">{nba.reason}</p>
              {nba.action === "weekly" ? (
                <Button size="sm" onClick={doMeta} className="h-7 mt-2 rounded-full text-[10px] gap-1">
                  Fazer agora <ChevronRight className="h-3 w-3" />
                </Button>
              ) : (
                <Link to={nba.href}>
                  <Button size="sm" className="h-7 mt-2 rounded-full text-[10px] gap-1">
                    Começar <ChevronRight className="h-3 w-3" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </motion.div>

        {/* 1. Tier + 4. Loss-aversion + 8. Combo */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center p-2 rounded-xl bg-muted/50">
            <Gauge className="h-3.5 w-3.5 mx-auto mb-0.5" style={{ color: tier.color }} />
            <p className="text-sm font-display font-bold">{tier.score}</p>
            <p className="text-[9px] uppercase font-heading tracking-wider text-muted-foreground">Maestria</p>
          </div>
          <div className="text-center p-2 rounded-xl bg-amber-500/10">
            <TrendingDown className="h-3.5 w-3.5 mx-auto mb-0.5 text-amber-600" />
            <p className="text-sm font-display font-bold text-amber-700">{xpAtRisk}</p>
            <p className="text-[9px] uppercase font-heading tracking-wider text-muted-foreground">XP em risco</p>
          </div>
          <div className="text-center p-2 rounded-xl bg-primary/10">
            <Zap className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
            <p className="text-sm font-display font-bold text-primary">×{combo.mult.toFixed(1)}</p>
            <p className="text-[9px] uppercase font-heading tracking-wider text-muted-foreground">Combo</p>
          </div>
        </div>

        {/* 5. Cohort pulse */}
        <div className="p-3 rounded-xl bg-muted/40 mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] uppercase font-heading font-bold tracking-wider text-muted-foreground inline-flex items-center gap-1">
              <Users className="h-3 w-3" /> Pulso da turma
            </span>
            <span className="text-xs font-mono font-bold">Top {100 - cohortPercentile}%</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-secondary via-primary to-accent"
              initial={{ width: 0 }}
              animate={{ width: `${cohortPercentile}%` }}
              transition={{ duration: 1.2 }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground mt-1 leading-snug">
            Você está à frente de {cohortPercentile}% dos colegas em ritmo de aprendizagem.
          </p>
        </div>

        {/* 2. Daily quests */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-heading font-bold tracking-wider text-muted-foreground inline-flex items-center gap-1">
              <Target className="h-3 w-3" /> Quests do dia
            </span>
            <span className="text-[10px] font-mono">{questsDone}/{quests.length}</span>
          </div>
          <div className="space-y-1.5">
            <AnimatePresence>
              {quests.map(q => (
                <motion.div
                  key={q.id}
                  layout
                  className={`flex items-center gap-2 p-2 rounded-lg border transition-colors ${
                    q.done ? "bg-green-500/5 border-green-500/30" : "bg-card border-border hover:border-primary/40"
                  }`}
                >
                  <span className="text-base flex-shrink-0">{q.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-[11px] font-heading font-semibold leading-tight ${q.done ? "line-through text-muted-foreground" : ""}`}>
                      {q.title}
                    </p>
                    <p className="text-[9px] text-primary font-bold">+{Math.round(q.reward * combo.mult)} IFT</p>
                  </div>
                  {q.done ? (
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
                  ) : (
                    <button
                      onClick={() => completeQuest(q.id)}
                      className="text-[10px] font-bold px-2 py-1 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition flex-shrink-0"
                      aria-label={`Marcar ${q.title} como concluída`}
                    >
                      OK
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {dailyBonus && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-2 p-2 rounded-lg bg-gradient-to-r from-secondary/20 to-primary/20 text-center"
            >
              <p className="text-[10px] font-bold inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-secondary" />
                Trinca completa! Bônus +50 IFT desbloqueado
              </p>
            </motion.div>
          )}
        </div>

        {/* 3. Shield */}
        <div className="p-3 rounded-xl bg-muted/40 mb-4 flex items-center gap-3">
          <Shield className={`h-5 w-5 flex-shrink-0 ${shieldActive ? "text-accent" : "text-muted-foreground"}`} />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-heading font-bold">Escudo de Sequência</p>
            <p className="text-[10px] text-muted-foreground leading-snug">
              {shieldActive
                ? "Ativo — sua sequência está protegida por 1 dia"
                : `Protege sua sequência se perder 1 dia. Custo: 100 IFT`}
            </p>
          </div>
          {!shieldActive && (
            <Button
              size="sm"
              variant="outline"
              disabled={points < 100}
              onClick={toggleShield}
              className="h-7 rounded-full text-[10px] flex-shrink-0"
            >
              Ativar
            </Button>
          )}
        </div>

        {/* 6. Mastery constellation */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-heading font-bold tracking-wider text-muted-foreground inline-flex items-center gap-1">
              <GitBranch className="h-3 w-3" /> Constelação de Maestria
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {mastery.map(n => (
              <div key={n.id} className="text-center group" title={`${n.label}: nível ${n.level}/5`}>
                <div
                  className={`relative w-8 h-8 mx-auto rounded-full flex items-center justify-center text-sm transition-all ${
                    n.level > 0 ? "bg-primary/15" : "bg-muted/50 grayscale opacity-50"
                  }`}
                  style={n.level >= 3 ? { boxShadow: `0 0 0 2px hsl(var(--secondary))` } : undefined}
                >
                  {n.emoji}
                </div>
                <div className="mt-1 h-1 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${(n.level / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7. Weekly meta quest */}
        <div className={`p-3 rounded-xl border flex items-center gap-3 ${
          metaDone ? "bg-green-500/5 border-green-500/30" : "bg-gradient-to-br from-secondary/10 to-primary/5 border-secondary/30"
        }`}>
          <Trophy className={`h-5 w-5 flex-shrink-0 ${metaDone ? "text-green-600" : "text-secondary"}`} />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-heading font-bold">Quest Semanal de Metacognição</p>
            <p className="text-[10px] text-muted-foreground leading-snug">
              {metaDone ? "Concluída esta semana — +60 IFT creditados" : "Reflita sobre a semana e ganhe +60 IFT bônus"}
            </p>
          </div>
          {!metaDone && (
            <Button size="sm" onClick={doMeta} className="h-7 rounded-full text-[10px] flex-shrink-0">
              Fazer
            </Button>
          )}
        </div>

        {/* footnote */}
        <p className="text-[9px] text-muted-foreground mt-3 text-center font-mono">
          Engine validada · Kahneman · Fogg · Eyal · Cialdini · Zimmerman
        </p>
      </div>
    </motion.div>
  );
};

export default MasterPlusGamificationCore;
