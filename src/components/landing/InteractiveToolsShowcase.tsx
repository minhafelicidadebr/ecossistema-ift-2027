import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight, Sparkles, Brain, Heart, Gamepad2, Wind, Target, NotebookPen,
  Puzzle, Network, Activity, CalendarCheck, FlaskConical, HandHeart, CalendarDays, Stethoscope,
} from "lucide-react";
import { NeuralBackground, BrainPulse } from "@/components/learning/LearningFX";
import ToolMicroPractice from "@/components/landing/ToolMicroPractice";
import { STATE_META, type StateKey, readLab, writeLab, buildRitual } from "@/lib/tools-lab";

const tools = [
  {
    id: "breathing", Icon: Wind, name: "Respiração Consciente", route: "/breathing",
    desc: "3 técnicas com pacer visual de respiração",
    science: "Ma et al. (2017) — respiração e regulação do estresse",
    xp: "+5/ciclo", tile: "from-[#0284C7] to-[#2563EB]", category: "corpo",
  },
  {
    id: "lifewheel", Icon: Target, name: "Roda da Vida", route: "/lifewheel",
    desc: "8 dimensões de bem-estar com radar interativo",
    science: "8 drivers científicos de felicidade",
    xp: "+15 XP", tile: "from-[#F59E0B] to-[#EA580C]", category: "avaliacao",
  },
  {
    id: "gratitude", Icon: NotebookPen, name: "Diário de Gratidão", route: "/gratitude",
    desc: "Journaling com prompts, humor e streaks",
    science: "Emmons & McCullough (2003) — gratidão e bem-estar",
    xp: "+10 XP", tile: "from-[#EC4899] to-[#E11D48]", category: "reflexao",
  },
  {
    id: "memory", Icon: Puzzle, name: "Jogo da Memória", route: "/memory",
    desc: "Conceitos vs definições por módulo",
    science: "Karpicke & Roediger (2008) — recuperação ativa",
    xp: "+10-30 XP", tile: "from-[#059669] to-[#0D9488]", category: "cognitivo",
  },
  {
    id: "mindmap", Icon: Network, name: "Mapa Mental", route: "/mindmap",
    desc: "Mapa conceitual expansível por módulo",
    science: "Novak & Cañas (2008) — mapas conceituais",
    xp: "Exploração", tile: "from-[#7C3AED] to-[#EC4899]", category: "cognitivo",
  },
  {
    id: "emotions", Icon: Activity, name: "Termômetro Emocional", route: "/emotions",
    desc: "Tracker com gráfico de 7 dias",
    science: "Lieberman et al. (2007) — nomear para regular",
    xp: "+5 XP", tile: "from-[#0891B2] to-[#06B6D4]", category: "reflexao",
  },
  {
    id: "challenge21", Icon: CalendarCheck, name: "Desafio 21 Dias", route: "/challenge21",
    desc: "21 micro-ações com tracking de constância",
    science: "Lally et al. (2010) — formação de hábitos",
    xp: "+10/dia", tile: "from-[#D97706] to-[#F59E0B]", category: "habito",
  },
  {
    id: "hypothesis", Icon: FlaskConical, name: "Lab de Hipóteses", route: "/hypothesis",
    desc: "Formule e teste hipóteses se-então",
    science: "Método científico pessoal (Popper)",
    xp: "+15 XP", tile: "from-[#16A34A] to-[#10B981]", category: "cognitivo",
  },
  {
    id: "missions", Icon: HandHeart, name: "Missões Sociais", route: "/missions",
    desc: "9 desafios colaborativos com evidências",
    science: "Lyubomirsky (2005) — atos pró-sociais",
    xp: "+15-50 XP", tile: "from-[#F43F5E] to-[#F97316]", category: "social",
  },
];

const categories = [
  { id: "all", label: "Todos", icon: Sparkles },
  { id: "corpo", label: "Corpo & Mente", icon: Heart },
  { id: "cognitivo", label: "Cognitivo", icon: Brain },
  { id: "reflexao", label: "Reflexão", icon: Heart },
  { id: "habito", label: "Hábitos", icon: Gamepad2 },
  { id: "social", label: "Social", icon: Heart },
];

const STATES = Object.keys(STATE_META) as StateKey[];

export default function InteractiveToolsShowcase() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [lab, setLab] = useState(() => readLab());

  const update = (next: typeof lab) => { setLab(next); writeLab(next); };
  // Memoizado em `lab.state` porque o ramo `: []` criava um array novo a cada
  // render, invalidando o `useMemo` de `filtered` sempre — inclusive quando nada
  // havia mudado. A prescrição só muda quando o estado declarado muda.
  const prescribed = useMemo(
    () => (lab.state ? STATE_META[lab.state].tools : []),
    [lab.state],
  );

  const filtered = useMemo(() => {
    const base = filter === "all" ? tools : tools.filter((t) => t.category === filter);
    if (!prescribed.length) return base;
    return [...base].sort(
      (a, b) => (prescribed.indexOf(a.id) + 1 || 99) - (prescribed.indexOf(b.id) + 1 || 99)
    );
  }, [filter, prescribed]);

  const triedCount = Object.keys(lab.tried).length;
  const ritual = useMemo(() => buildRitual(tools.map((t) => t.id), lab), [lab]);

  return (
    <section className="py-24 relative overflow-hidden bg-joy-gold-rose" id="ferramentas">
      <NeuralBackground />
      <div className="container max-w-6xl relative">
        <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex justify-center mb-4"><BrainPulse /></div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center gap-2 mb-3">
            <FlaskConical className="w-3.5 h-3.5" aria-hidden /> Laboratório de Aprendizagem Interativa
          </p>
          <h2 className="text-3xl md:text-5xl font-editorial font-bold text-[#162033] dark:text-white mb-4 tracking-tight">
            9 Ferramentas{" "}
            <span className="bg-gradient-to-r from-[#E11D48] via-[#F59E0B] to-[#059669] bg-clip-text text-transparent">
              Científicas
            </span>
          </h2>
          <p className="text-base md:text-lg text-[#475569] dark:text-slate-300 max-w-2xl mx-auto">
            Não escolha no escuro: diga como você está agora e o laboratório prescreve a prática certa — e você já faz um pedaço dela aqui mesmo.
          </p>
        </motion.div>

        {/* 1 — Prescrição adaptativa */}
        <div className="bg-white dark:bg-[#151D30] rounded-3xl p-5 md:p-6 mb-8 border border-slate-200/90 dark:border-slate-700/80 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.1)]">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#D96B16] dark:text-[#FBBF24] mb-3 flex items-center gap-1.5">
            <Stethoscope className="w-3.5 h-3.5" /> Como você está agora?
          </p>
          <div className="flex flex-wrap gap-2">
            {STATES.map((s) => (
              <button
                key={s}
                onClick={() => update({ ...lab, state: lab.state === s ? undefined : s })}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${lab.state === s
                  ? "bg-gradient-to-r from-[#F59E0B] to-[#D96B16] text-white shadow-sm"
                  : "bg-slate-50 dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 text-[#334155] dark:text-slate-200 hover:border-[#D96B16]"}`}
              >
                {STATE_META[s].label}
                <span className="block text-[10px] font-normal opacity-70">{STATE_META[s].caption}</span>
              </button>
            ))}
          </div>
          <AnimatePresence>
            {lab.state && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <div className="mt-4 p-4 rounded-2xl bg-primary/5 border border-primary/15">
                  <p className="text-xs leading-relaxed text-muted-foreground mb-3">
                    <strong className="text-foreground">Por que essa ordem: </strong>{STATE_META[lab.state].rationale}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {STATE_META[lab.state].tools.map((id, i) => {
                      const t = tools.find((x) => x.id === id);
                      return t ? (
                        <button key={id} onClick={() => { setFilter("all"); setOpenId(id); }} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-card border border-border/60 hover:border-primary/50 transition-colors">
                          <span className="text-primary">{i + 1}.</span> <t.Icon className="w-3.5 h-3.5 text-primary" /> {t.name}
                        </button>
                      ) : null;
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${filter === cat.id
                ? "gradient-institute text-primary-foreground shadow-warm"
                : "glass-card hover:shadow-warm text-muted-foreground hover:text-foreground"}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 2 — Grid com micro-prática dentro do card */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          <AnimatePresence mode="popLayout">
            {filtered.map((tool, i) => {
              const isPrescribed = prescribed.includes(tool.id);
              const isOpen = openId === tool.id;
              return (
                <motion.div
                  key={tool.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: i * 0.04 }}
                  className={`group relative p-6 rounded-3xl bg-white dark:bg-[#151D30] border overflow-hidden shadow-[0_10px_28px_-14px_rgba(15,23,42,0.12)] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 ${
                    isPrescribed
                      ? "border-[#D96B16] dark:border-[#FBBF24] ring-1 ring-[#D96B16]/25"
                      : "border-slate-200/90 dark:border-slate-700/80"
                  }`}
                >
                  {isPrescribed && (
                    <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-lg font-mono text-[10px] font-bold bg-amber-50 dark:bg-amber-950/70 text-[#B45309] dark:text-[#FCD34D] border border-amber-200 dark:border-amber-500/30">
                      Recomendado
                    </span>
                  )}

                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.tile} text-white shadow-md flex items-center justify-center mb-4`}>
                    <tool.Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-editorial font-bold text-lg text-[#162033] dark:text-white mb-1">{tool.name}</h4>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed mb-3">{tool.desc}</p>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-lg font-mono text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/70 text-[#0F766E] dark:text-[#5EEAD4] border border-emerald-200 dark:border-emerald-500/30 tabular-nums">
                      {tool.xp}
                    </span>
                    {lab.tried[tool.id] && (
                      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-600 text-white">
                        Já praticado
                      </span>
                    )}
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0E1525] border border-slate-200/80 dark:border-slate-700/70">
                    <p className="font-mono text-[11px] text-[#475569] dark:text-slate-300 leading-snug">{tool.science}</p>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                        <ToolMicroPractice
                          toolId={tool.id}
                          onDone={() => update({ ...lab, tried: { ...lab.tried, [tool.id]: Date.now() } })}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      onClick={() => setOpenId(isOpen ? null : tool.id)}
                      className="flex-1 min-h-[40px] py-2 px-3 rounded-xl text-xs font-bold bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-300/90 dark:border-slate-600 text-[#162033] dark:text-white hover:border-[#D96B16] hover:bg-[#FFF7ED] dark:hover:bg-[#26334D] transition-colors"
                    >
                      {isOpen ? "Fechar prática" : "Praticar 60s aqui"}
                    </button>
                    <button
                      onClick={() => navigate(tool.route)}
                      className="min-w-[40px] min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold bg-gradient-to-br from-[#F59E0B] to-[#D96B16] hover:from-[#D97706] hover:to-[#B8570F] text-white shadow-sm transition-all flex items-center justify-center"
                      aria-label={`Abrir ${tool.name}`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* 3 — Ritual de 7 dias */}
        <AnimatePresence>
          {triedCount > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-12 glass-card rounded-3xl p-6 border border-border/60">
              <div className="flex items-center gap-2 mb-1">
                <CalendarDays className="w-4 h-4 text-primary" />
                <h3 className="font-display font-bold text-lg">Seu ritual de 7 dias</h3>
              </div>
              <p className="text-xs text-muted-foreground mb-5">
                Montado a partir do que você acabou de praticar {lab.state ? `e do seu estado atual (${STATE_META[lab.state].label.toLowerCase()})` : ""} — prática curta, todo dia, na ordem que sustenta o hábito.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-5">
                {ritual.map(({ day, toolId }) => {
                  const t = tools.find((x) => x.id === toolId)!;
                  return (
                    <button key={day} onClick={() => navigate(t.route)} className="p-3 rounded-2xl bg-card border border-border/60 hover:border-primary/50 transition-colors text-left">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">{day}</p>
                      <t.Icon className="w-4 h-4 text-primary mb-1.5" />
                      <p className="text-[11px] font-semibold leading-tight">{t.name}</p>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button onClick={() => navigate("/auth")} className="px-6 py-3 rounded-2xl gradient-institute text-primary-foreground font-bold shadow-warm hover:shadow-glow transition-all inline-flex items-center gap-2">
                  Salvar meu ritual <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-[11px] text-muted-foreground">{triedCount} de 9 ferramentas experimentadas</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {triedCount === 0 && (
          <motion.div className="text-center mt-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <button
              onClick={() => navigate("/auth")}
              className="group px-8 py-4 rounded-2xl gradient-institute text-primary-foreground font-bold shadow-warm hover:shadow-glow transition-all hover:scale-[1.02] inline-flex items-center gap-2"
            >
              Acessar Todas as Ferramentas <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
