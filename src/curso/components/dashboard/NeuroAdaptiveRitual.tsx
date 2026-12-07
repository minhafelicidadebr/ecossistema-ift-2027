import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sunrise, Sun, Moon, Sparkles, CheckCircle2, SkipForward, Activity, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { permaFramework } from "@/curso/data/courseData";

/**
 * NeuroAdaptiveRitual — "Pulso do Florescimento"
 *
 * Inovação master-plus: motor preditivo circadiano que recomenda 1 micro-prática
 * de 5 min por janela do dia, calibrada por:
 *  • Cronobiologia (Walker, 2017): manhã = ativação, tarde = foco/conexão, noite = reflexão
 *  • Pilar PERMA+V mais frágil do usuário
 *  • Risco de quebra de streak (Lally et al., 2010)
 *  • Princípio do progresso (Amabile, 2011): pequenas vitórias diárias
 *
 * Visual: aura SVG viva que respira em ritmo de coerência cardíaca (5,5 rpm)
 * e pulsa em hue baseado no pilar do dia.
 */

interface Props {
  userName: string;
  permaScores: { letter: string; value: number; color: string }[];
  streak: number;
}

interface RitualLog { date: string; ritualId: string; status: "done" | "skipped"; }

const RITUAL_KEY = "ift-rituals-v1";

type Window = "amanhecer" | "meio-dia" | "entardecer" | "noite";

const getWindow = (): Window => {
  const h = new Date().getHours();
  if (h < 11) return "amanhecer";
  if (h < 15) return "meio-dia";
  if (h < 19) return "entardecer";
  return "noite";
};

const WINDOW_META: Record<Window, { label: string; icon: LucideIcon; gradient: string; circadian: string }> = {
  amanhecer:    { label: "Amanhecer",  icon: Sunrise, gradient: "from-amber-400 via-orange-400 to-rose-400",   circadian: "Pico de cortisol — ative o corpo" },
  "meio-dia":   { label: "Meio-dia",   icon: Sun,     gradient: "from-yellow-400 via-orange-500 to-pink-500",  circadian: "Foco máximo — engaje em flow" },
  entardecer:   { label: "Entardecer", icon: Sun,     gradient: "from-orange-500 via-pink-500 to-purple-500",  circadian: "Conexão social — fortaleça vínculos" },
  noite:        { label: "Noite",      icon: Moon,    gradient: "from-indigo-500 via-purple-600 to-blue-700",  circadian: "Consolidação mnemônica — reflita" },
};

interface Ritual { id: string; title: string; duration: string; how: string; pillar: "P"|"E"|"R"|"M"|"A"|"V"; href: string; }

const RITUAL_BANK: Record<Window, Record<string, Ritual>> = {
  amanhecer: {
    P: { id: "am-P", title: "3 Gratidões da Manhã",     duration: "3 min", how: "Liste 3 coisas específicas. Saboreie cada uma por 15s.", pillar: "P", href: "/ciencia-da-felicidade/lab/gratidao" },
    E: { id: "am-E", title: "Respiração Coerente 5,5",  duration: "5 min", how: "Inspire 5,5s · expire 5,5s. Ativa parassimpático.",       pillar: "E", href: "/ciencia-da-felicidade/lab/respiracao" },
    R: { id: "am-R", title: "Mensagem de Apreciação",   duration: "2 min", how: "Envie 1 mensagem genuína a alguém querido.",              pillar: "R", href: "/ciencia-da-felicidade/lab/missoes" },
    M: { id: "am-M", title: "Intenção do Dia",          duration: "3 min", how: "Defina 1 propósito alinhado a um valor pessoal.",         pillar: "M", href: "/ciencia-da-felicidade/lab/mapa-mental" },
    A: { id: "am-A", title: "Micro-vitória Planejada",  duration: "3 min", how: "Escolha 1 tarefa que pode concluir em 25 min.",           pillar: "A", href: "/ciencia-da-felicidade/lab/desafio-21" },
    V: { id: "am-V", title: "Vitalidade em Movimento",  duration: "5 min", how: "5 min de alongamento + 1 caminhada curta.",               pillar: "V", href: "/ciencia-da-felicidade/lab/desafio-21" },
  },
  "meio-dia": {
    P: { id: "md-P", title: "Pausa do Saborear",        duration: "3 min", how: "Coma uma fruta com atenção plena aos 5 sentidos.",       pillar: "P", href: "/ciencia-da-felicidade/lab/termometro" },
    E: { id: "md-E", title: "Sprint de Flow",           duration: "5 min", how: "Bloco focado: 1 tarefa, 0 notificações, timer.",          pillar: "E", href: "/ciencia-da-felicidade/lab/desafio-21" },
    R: { id: "md-R", title: "Café com Escuta Ativa",    duration: "5 min", how: "Pergunte a alguém: 'O que tem te dado vida hoje?'",       pillar: "R", href: "/ciencia-da-felicidade/lab/missoes" },
    M: { id: "md-M", title: "Por quê desta tarefa?",    duration: "2 min", how: "Conecte a próxima tarefa a um valor maior.",              pillar: "M", href: "/ciencia-da-felicidade/lab/hipoteses" },
    A: { id: "md-A", title: "Checkpoint de Realização", duration: "3 min", how: "Marque 1 conquista concreta da manhã.",                   pillar: "A", href: "/ciencia-da-felicidade/lab/desafio-21" },
    V: { id: "md-V", title: "Box Breathing 4-4-4-4",    duration: "4 min", how: "Recalibre energia para a tarde.",                          pillar: "V", href: "/ciencia-da-felicidade/lab/respiracao" },
  },
  entardecer: {
    P: { id: "et-P", title: "3 Bons Momentos",          duration: "3 min", how: "Releia o dia e marque 3 instantes positivos.",            pillar: "P", href: "/ciencia-da-felicidade/lab/gratidao" },
    E: { id: "et-E", title: "Lab de Hipóteses",         duration: "5 min", how: "Teste 1 hipótese se-então sobre seu dia.",                pillar: "E", href: "/ciencia-da-felicidade/lab/hipoteses" },
    R: { id: "et-R", title: "Ato de Gentileza",         duration: "5 min", how: "Pratique 1 gentileza não-recíproca antes do jantar.",     pillar: "R", href: "/ciencia-da-felicidade/lab/missoes" },
    M: { id: "et-M", title: "Diário de Significado",    duration: "5 min", how: "1 frase: como contribuí para algo maior hoje?",           pillar: "M", href: "/ciencia-da-felicidade/lab/mapa-mental" },
    A: { id: "et-A", title: "Roda da Vida — Check",     duration: "5 min", how: "Reavalie 2 dimensões e ajuste micro-ações.",              pillar: "A", href: "/ciencia-da-felicidade/lab/roda-da-vida" },
    V: { id: "et-V", title: "Termômetro Emocional",     duration: "3 min", how: "Nomeie a emoção dominante e sua intensidade.",            pillar: "V", href: "/ciencia-da-felicidade/lab/termometro" },
  },
  noite: {
    P: { id: "nt-P", title: "Saborear Lento",           duration: "5 min", how: "Reviva mentalmente o melhor instante do dia.",            pillar: "P", href: "/ciencia-da-felicidade/lab/gratidao" },
    E: { id: "nt-E", title: "Memória Espaçada",         duration: "5 min", how: "Revisão de 5 cards (curva do esquecimento).",             pillar: "E", href: "/ciencia-da-felicidade/lab/memoria" },
    R: { id: "nt-R", title: "Apreciação Familiar",      duration: "3 min", how: "1 elogio genuíno a quem mora com você.",                  pillar: "R", href: "/ciencia-da-felicidade/lab/missoes" },
    M: { id: "nt-M", title: "3 Coisas que Deram Certo", duration: "5 min", how: "Seligman (2005): consolida bem-estar e sono.",            pillar: "M", href: "/ciencia-da-felicidade/lab/gratidao" },
    A: { id: "nt-A", title: "Diário de Conquistas",     duration: "3 min", how: "Liste o que concluiu — efeito Zeigarnik invertido.",      pillar: "A", href: "/ciencia-da-felicidade/lab/desafio-21" },
    V: { id: "nt-V", title: "Respiração 4-7-8",         duration: "4 min", how: "Indução de sono — Weil. Reduz freq. cardíaca.",           pillar: "V", href: "/ciencia-da-felicidade/lab/respiracao" },
  },
};

const NeuroAdaptiveRitual = ({ userName, permaScores, streak }: Props) => {
  const [today, setToday] = useState(new Date().toISOString().split("T")[0]);
  const [logs, setLogs] = useState<RitualLog[]>([]);
  const [window] = useState<Window>(getWindow());

  useEffect(() => {
    try {
      setLogs(JSON.parse(localStorage.getItem(RITUAL_KEY) || "[]"));
    } catch {
      // Ignore storage errors
    }
    const i = setInterval(() => setToday(new Date().toISOString().split("T")[0]), 60_000);
    return () => clearInterval(i);
  }, []);

  // Engine: pilar mais frágil > fallback ao pilar do dia (rotativo)
  const ritual = useMemo<Ritual>(() => {
    const valid = permaScores.filter(s => s.value > 0);
    let pillar: Ritual["pillar"];
    if (valid.length === 0) {
      const map: Ritual["pillar"][] = ["P", "E", "R", "M", "A", "V"];
      pillar = map[new Date().getDate() % map.length];
    } else {
      pillar = valid.reduce((a, b) => (a.value < b.value ? a : b)).letter as Ritual["pillar"];
    }
    return RITUAL_BANK[window][pillar];
  }, [permaScores, window]);

  const todaysLog = logs.find(l => l.date === today && l.ritualId === ritual.id);
  const ritualStreak = useMemo(() => {
    let count = 0;
    const dates = new Set(logs.filter(l => l.status === "done").map(l => l.date));
    const d = new Date();
    while (dates.has(d.toISOString().split("T")[0])) {
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  }, [logs]);

  const log = (status: "done" | "skipped") => {
    const next = [...logs.filter(l => !(l.date === today && l.ritualId === ritual.id)), { date: today, ritualId: ritual.id, status }];
    setLogs(next);
    try {
      localStorage.setItem(RITUAL_KEY, JSON.stringify(next.slice(-180)));
    } catch {
      // Ignore storage errors
    }
  };

  const meta = WINDOW_META[window];
  const Icon = meta.icon;
  const dim = permaFramework.find(d => d.letter === ritual.pillar);
  const pillarColor = permaScores.find(s => s.letter === ritual.pillar)?.color || "hsl(var(--primary))";

  // Streak risk — se streak >0 e nada feito hoje, sinaliza
  const atRisk = streak > 0 && !logs.some(l => l.date === today && l.status === "done");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-2xl border border-border overflow-hidden bg-card shadow-card"
    >
      {/* Aura viva — SVG breathing */}
      <div className={`relative h-32 bg-gradient-to-br ${meta.gradient} overflow-hidden`}>
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 10.9, repeat: Infinity, ease: "easeInOut" }} // 5,5 rpm
        >
          <svg viewBox="0 0 200 200" className="w-44 h-44 opacity-50">
            <defs>
              <radialGradient id="aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%"  stopColor={pillarColor} stopOpacity="0.95"/>
                <stop offset="60%" stopColor={pillarColor} stopOpacity="0.25"/>
                <stop offset="100%" stopColor={pillarColor} stopOpacity="0"/>
              </radialGradient>
            </defs>
            {[0, 1, 2].map(i => (
              <motion.circle
                key={i} cx="100" cy="100" r={50 + i * 20}
                fill="url(#aura)"
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.2, 0.6] }}
                transition={{ duration: 5.5, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
              />
            ))}
            <circle cx="100" cy="100" r="6" fill="#fff" />
          </svg>
        </motion.div>

        <div className="absolute inset-0 p-4 flex justify-between items-start text-white z-10">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md">
            <Icon className="h-3.5 w-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{meta.label}</span>
          </div>
          {ritualStreak > 0 && (
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/25 backdrop-blur-md">
              <Activity className="h-3 w-3" />
              <span className="text-[10px] font-bold">{ritualStreak}d ritual</span>
            </div>
          )}
        </div>

        <div className="absolute bottom-2 left-4 right-4 z-10">
          <p className="text-[10px] text-white/85 font-mono leading-tight">{meta.circadian}</p>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Pulso do Florescimento</span>
          <span
            className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
            style={{ background: `${pillarColor}20`, color: pillarColor }}
          >
            {ritual.pillar} · {dim?.pt}
          </span>
        </div>

        <h3 className="font-display font-bold text-base leading-tight mb-1">{ritual.title}</h3>
        <p className="text-[11px] text-muted-foreground mb-1">⏱ {ritual.duration}</p>
        <p className="text-xs text-foreground/80 leading-relaxed mb-4">{ritual.how}</p>

        {atRisk && !todaysLog && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="mb-3 p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center gap-2"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600 flex-shrink-0" />
            <p className="text-[10px] text-amber-700 dark:text-amber-400 font-heading font-semibold">
              Sequência em risco — 5 minutos preservam {streak} dias.
            </p>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {todaysLog?.status === "done" ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="p-3 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center gap-2"
            >
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <p className="text-xs font-bold text-green-700 dark:text-green-400">
                Ritual de hoje concluído. Excelente, {userName}.
              </p>
            </motion.div>
          ) : (
            <motion.div key="actions" className="flex gap-2">
              <Link to={ritual.href} className="flex-1" onClick={() => log("done")}>
                <Button className="w-full rounded-xl gap-1.5 h-9 text-xs">
                  <Sparkles className="h-3.5 w-3.5" /> Praticar agora
                </Button>
              </Link>
              <Button onClick={() => log("skipped")} variant="outline" size="sm" className="rounded-xl h-9 px-3 text-xs gap-1">
                <SkipForward className="h-3.5 w-3.5" /> Depois
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-[9px] text-muted-foreground/70 mt-3 leading-relaxed">
          Engine adaptativo: cronobiologia (Walker, 2017) × pilar PERMA+V mais frágil × princípio do progresso (Amabile, 2011).
        </p>
      </div>
    </motion.div>
  );
};

export default NeuroAdaptiveRitual;
