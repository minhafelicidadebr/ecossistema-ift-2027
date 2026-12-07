import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Play, Target, Sparkles, ArrowRight, Star, Bot, Layers, BarChart3,
  Gamepad2, Swords, Feather, Blocks, Check, RotateCcw, Compass, Lock, Trophy,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import AlegriaAvatar from "@/components/AlegriaAvatar";
import {
  PHASE_META, readJourney, writeJourney, masteryFor,
  type Phase, type JourneyState,
} from "@/lib/dynamics-journey";

type Preview =
  | { kind: "quiz"; question: string; options: string[]; answer: number; why: string }
  | { kind: "flip"; front: string; back: string }
  | { kind: "choice"; scenario: string; options: { label: string; outcome: string }[] }
  | { kind: "prompt"; lines: string[] };

type Dynamic = {
  id: string;
  Icon: typeof Bot;
  name: string;
  desc: string;
  color: "coral" | "gold" | "navy";
  xp: string;
  phase: Phase;
  detail: string;
  features: string[];
  path: string;
  preview: Preview;
};

const dynamics: Dynamic[] = [
  {
    id: "chatbot", Icon: Bot, name: "AlegrIA", desc: "Sua tutora do bem-estar, com respostas baseadas em ciência",
    color: "coral", xp: "+variável", phase: "ensinar", path: "/alegria",
    detail: "Uma inteligência artificial que aprende com você: faça perguntas, explore os conceitos do curso e receba orientação personalizada — sempre mostrando de onde veio cada resposta.",
    features: ["Respostas baseadas em ciência", "Faz perguntas que te fazem pensar", "Mostra as fontes de cada resposta", "Se adapta ao seu progresso"],
    preview: { kind: "prompt", lines: ["Por que conquistar coisas não me deixa feliz por muito tempo?", "Comparação nas redes mexe comigo — o que a ciência diz?", "Como criar um hábito que eu não abandone em 3 dias?"] },
  },
  {
    id: "quiz", Icon: Target, name: "Quiz Adaptativo", desc: "3 níveis de dificuldade com feedback",
    color: "gold", xp: "+15 XP", phase: "treinar", path: "/quiz",
    detail: "Sistema de avaliação inteligente que se adapta ao seu nível. Comece no básico e avance até o expert com feedback detalhado e explicações.",
    features: ["3 níveis: Básico, Intermediário, Expert", "Feedback imediato com explicações", "Tracking de progresso por módulo", "+15 XP por resposta correta"],
    preview: {
      kind: "quiz",
      question: "O que a pesquisa chama de “miswanting”?",
      options: ["Querer o que os outros têm", "Errar ao prever o que vai te fazer feliz", "Não saber o que quer"],
      answer: 1,
      why: "Wilson & Gilbert (2003): erramos sistematicamente ao prever intensidade e duração do que sentiremos.",
    },
  },
  {
    id: "flashcards", Icon: Layers, name: "Flashcards", desc: "Repetição espaçada para consolidação",
    color: "navy", xp: "+5 XP", phase: "treinar", path: "/flashcards",
    detail: "Baseado no algoritmo de repetição espaçada de Leitner, os flashcards consolidam conceitos-chave na memória de longo prazo.",
    features: ["Algoritmo de repetição espaçada", "Categorias por módulo", "Flip interativo com animação", "+5 XP por card aprendido"],
    preview: { kind: "flip", front: "Adaptação hedônica", back: "A tendência de voltar ao nível-base de felicidade depois de qualquer ganho ou perda (Brickman & Campbell, 1971)." },
  },
  {
    id: "evidence", Icon: BarChart3, name: "Evidence Explorer", desc: "Biblioteca científica curada por driver",
    color: "coral", xp: "+10 XP", phase: "ensinar", path: "/evidence",
    detail: "Explore a base científica por trás de cada conceito. Artigos, estudos e meta-análises organizados por driver de felicidade.",
    features: ["Estudos peer-reviewed", "Organizado por driver", "Links para fontes originais", "Filtros por módulo e tema"],
    preview: { kind: "prompt", lines: ["Gratidão — Davis et al. (2016), meta-análise", "Conexão social — Diener & Seligman (2002)", "Gentileza e gasto pró-social — Dunn et al. (2008), Science"] },
  },
  {
    id: "simulator", Icon: Gamepad2, name: "Simulador", desc: "Cenários com consequências reais",
    color: "gold", xp: "+25 XP", phase: "transferir", path: "/simulator",
    detail: "Cenários interativos onde suas decisões têm consequências. Explore dilemas reais da vida adolescente com ciência.",
    features: ["Cenários realistas", "Múltiplos desfechos", "Feedback baseado em ciência", "+25 XP por cenário"],
    preview: {
      kind: "choice",
      scenario: "São 23h. Você prometeu dormir cedo, mas o feed está bom.",
      options: [
        { label: "Mais 20 minutos", outcome: "Custo real no dia seguinte: atenção e humor caem (Walker, 2017)." },
        { label: "Celular fora do quarto", outcome: "Design de ambiente vence força de vontade (Thaler & Sunstein, 2008)." },
      ],
    },
  },
  {
    id: "debate", Icon: Swords, name: "Arena de Debate", desc: "Debate socrático + argumentação",
    color: "navy", xp: "+20 XP", phase: "transferir", path: "/debate",
    detail: "Desenvolva pensamento crítico debatendo temas controversos da felicidade. Construa argumentos e explore perspectivas.",
    features: ["Temas provocativos", "Mapa de argumentos", "Pensamento crítico", "+20 XP por debate"],
    preview: { kind: "prompt", lines: ["“Dinheiro compra felicidade” — defenda e ataque", "“Rede social deveria ter idade mínima”", "“Sucesso escolar importa mais que amizade”"] },
  },
  {
    id: "poetry", Icon: Feather, name: "Poesia Pedagógica", desc: "Poema + prática reflexiva",
    color: "coral", xp: "+15 XP", phase: "ensinar", path: "/poetry",
    detail: "A arte como ferramenta de aprendizagem. Gere poesias personalizadas sobre os conceitos e use como gatilho reflexivo.",
    features: ["Geração com IA criativa", "Múltiplos estilos", "Prática reflexiva guiada", "Expressão artística"],
    preview: { kind: "prompt", lines: ["Um poema sobre recomeçar na segunda-feira", "Versos sobre gratidão que não soem clichê", "Cordel sobre ansiedade antes da prova"] },
  },
  {
    id: "codesign", Icon: Blocks, name: "Co-design", desc: "Plano de intervenção com métricas",
    color: "gold", xp: "+30 XP", phase: "transferir", path: "/codesign",
    detail: "Crie seu plano de intervenção em bem-estar usando frameworks como WOOP e Implementation Intentions.",
    features: ["Framework WOOP integrado", "Métricas personalizadas", "Plano de ação estruturado", "Transferência para vida real"],
    preview: { kind: "prompt", lines: ["Wish: o que eu quero mudar em 21 dias", "Obstacle: o que sempre me trava", "Plan: se ___ acontecer, então eu ___"] },
  },
];

const colorClasses: Record<
  "coral" | "gold" | "navy",
  {
    topBar: string;
    cardHover: string;
    badge: string;
    ring: string;
    tile: string;
    accentText: string;
    modalHeader: string;
  }
> = {
  coral: {
    topBar: "from-[#E11D48] via-[#F43F5E] to-[#F97316]",
    cardHover: "hover:border-rose-300 dark:hover:border-rose-400/50",
    badge:
      "bg-rose-50 dark:bg-rose-950/70 text-[#BE123C] dark:text-[#FDA4AF] border border-rose-200 dark:border-rose-500/30",
    ring: "ring-[#E11D48]/50",
    tile: "from-[#E11D48] to-[#F97316] text-white shadow-md",
    accentText: "text-[#BE123C] dark:text-[#FDA4AF]",
    modalHeader: "bg-gradient-to-br from-[#FFF1F2] via-[#FFF7ED] to-white dark:from-[#2A1520] dark:via-[#231922] dark:to-[#151D30]",
  },
  gold: {
    topBar: "from-[#F59E0B] via-[#F97316] to-[#EA580C]",
    cardHover: "hover:border-amber-300 dark:hover:border-amber-400/50",
    badge:
      "bg-amber-50 dark:bg-amber-950/70 text-[#B45309] dark:text-[#FCD34D] border border-amber-200 dark:border-amber-500/30",
    ring: "ring-[#F59E0B]/50",
    tile: "from-[#F59E0B] to-[#D97706] text-white shadow-md",
    accentText: "text-[#B45309] dark:text-[#FCD34D]",
    modalHeader: "bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7]/60 to-white dark:from-[#292014] dark:via-[#1F1D26] dark:to-[#151D30]",
  },
  navy: {
    topBar: "from-[#059669] via-[#0D9488] to-[#06B6D4]",
    cardHover: "hover:border-emerald-300 dark:hover:border-teal-400/50",
    badge:
      "bg-emerald-50 dark:bg-emerald-950/70 text-[#0F766E] dark:text-[#5EEAD4] border border-emerald-200 dark:border-emerald-500/30",
    ring: "ring-[#059669]/50",
    tile: "from-[#059669] to-[#0891B2] text-white shadow-md",
    accentText: "text-[#0F766E] dark:text-[#5EEAD4]",
    modalHeader: "bg-gradient-to-br from-[#ECFDF5] via-[#ECFEFF] to-white dark:from-[#122629] dark:via-[#14202D] dark:to-[#151D30]",
  },
};

const PHASES: Phase[] = ["ensinar", "treinar", "transferir"];

/** Regra de roteamento adaptativo (Coach de Próximo Passo). */
function recommend(state: JourneyState): { d: Dynamic; reason: string; source: string } {
  const touched = (id: string) => Boolean(state[id]?.touched);
  const byId = (id: string) => dynamics.find((d) => d.id === id)!;

  if (state.quiz?.touched && state.quiz.correct === false) {
    return { d: byId("evidence"), reason: "Você errou o conceito no preview do Quiz — antes de treinar de novo, vale ver a evidência original.", source: "Bjork & Bjork (2011), dificuldade desejável" };
  }
  if (!touched("chatbot") && !touched("quiz")) {
    return { d: byId("chatbot"), reason: "Comece construindo o conceito com alguém que te faz perguntas — depois a prática rende muito mais.", source: "Chi & Wylie (2014), aprendizagem interativa" };
  }
  if (touched("chatbot") && !touched("quiz")) {
    return { d: byId("quiz"), reason: "Você já explorou o conceito. Recuperar da memória agora consolida mais que reler.", source: "Roediger & Karpicke (2006), testing effect" };
  }
  if (touched("quiz") && !touched("flashcards")) {
    return { d: byId("flashcards"), reason: "Sem revisão espaçada, boa parte disso some em 48h. 5 minutos hoje valem por 30 depois.", source: "Cepeda et al. (2006), spacing effect" };
  }
  if (!touched("simulator")) {
    return { d: byId("simulator"), reason: "Teoria consolidada pede decisão sob pressão: é onde o conhecimento vira comportamento.", source: "Santos & Gendler (2014), falácia de G.I. Joe" };
  }
  if (!touched("codesign")) {
    return { d: byId("codesign"), reason: "Hora de transformar tudo num plano com gatilho: “se X, então Y”.", source: "Gollwitzer (1999), implementation intentions" };
  }
  return { d: byId("debate"), reason: "Você percorreu a trilha. Defender e atacar a mesma tese é o teste final de compreensão.", source: "Kuhn (1991), argumentação e pensamento crítico" };
}

function PreviewPanel({ d, onDone }: { d: Dynamic; onDone: (correct?: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [flipped, setFlipped] = useState(false);
  const p = d.preview;

  if (p.kind === "quiz") {
    return (
      <div className="space-y-2.5">
        <p className="text-xs font-semibold leading-snug">{p.question}</p>
        <div className="space-y-1.5">
          {p.options.map((o, i) => {
            const isRight = i === p.answer;
            const show = picked !== null;
            return (
              <button
                key={o}
                onClick={(e) => { e.stopPropagation(); if (picked === null) { setPicked(i); onDone(isRight); } }}
                className={`w-full text-left text-[11px] px-3 py-2 rounded-xl border transition-all ${
                  show && isRight ? "border-success/50 bg-success/10" :
                  show && picked === i ? "border-destructive/50 bg-destructive/10" :
                  "border-border/60 bg-background/60 hover:border-primary/40"
                }`}
              >
                {o}
              </button>
            );
          })}
        </div>
        {picked !== null && <p className="text-[11px] text-muted-foreground leading-relaxed">{p.why}</p>}
      </div>
    );
  }

  if (p.kind === "flip") {
    return (
      <button
        onClick={(e) => { e.stopPropagation(); setFlipped((f) => !f); onDone(); }}
        className="w-full min-h-[92px] rounded-2xl border border-border/60 bg-background/60 p-4 text-left transition-all hover:border-primary/40"
      >
        <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
          {flipped ? "Verso" : "Frente — toque para virar"}
        </span>
        <p className={`mt-1.5 leading-snug ${flipped ? "text-[11px] text-muted-foreground" : "text-sm font-semibold"}`}>
          {flipped ? p.back : p.front}
        </p>
        <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-primary">
          <RotateCcw className="w-3 h-3" /> {flipped ? "Voltar" : "Virar card"}
        </span>
      </button>
    );
  }

  if (p.kind === "choice") {
    return (
      <div className="space-y-2.5">
        <p className="text-xs font-semibold leading-snug">{p.scenario}</p>
        <div className="space-y-1.5">
          {p.options.map((o, i) => (
            <button
              key={o.label}
              onClick={(e) => { e.stopPropagation(); setPicked(i); onDone(); }}
              className={`w-full text-left text-[11px] px-3 py-2 rounded-xl border transition-all ${
                picked === i ? "border-primary/50 bg-primary/10" : "border-border/60 bg-background/60 hover:border-primary/40"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        {picked !== null && <p className="text-[11px] text-muted-foreground leading-relaxed">{p.options[picked].outcome}</p>}
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      {p.lines.map((l) => (
        <button
          key={l}
          onClick={(e) => { e.stopPropagation(); onDone(); }}
          className="w-full text-left text-[11px] px-3 py-2 rounded-xl border border-border/60 bg-background/60 hover:border-primary/40 transition-all"
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function DynamicsSection() {
  const [selected, setSelected] = useState<Dynamic | null>(null);
  const [openPreview, setOpenPreview] = useState<string | null>(null);
  const [journey, setJourney] = useState<JourneyState>({});
  const navigate = useNavigate();

  useEffect(() => { setJourney(readJourney()); }, []);

  const mark = (id: string, correct?: boolean) => {
    setJourney((prev) => {
      const next = { ...prev, [id]: { touched: true, correct: correct ?? prev[id]?.correct } };
      writeJourney(next);
      return next;
    });
  };

  const completed = Object.values(journey).filter((v) => v.touched).length;
  const overall = Math.round((completed / dynamics.length) * 100);
  const coach = useMemo(() => recommend(journey), [journey]);

  return (
    <section className="py-24 relative overflow-hidden bg-white-knowledge-grid border-y border-slate-200/80 dark:border-[#273043]" id="dinamicas">
      <div className="container max-w-6xl relative">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center gap-2 mb-3">
            <Compass className="w-3.5 h-3.5" aria-hidden /> Passaporte de Aprendizagem Ativa
          </p>
          <h2 className="text-3xl md:text-5xl font-editorial font-bold text-[#162033] dark:text-white mb-4 tracking-tight">
            8 Dinâmicas{" "}
            <span className="bg-gradient-to-r from-[#D96B16] via-[#F59E0B] to-[#059669] bg-clip-text text-transparent">
              Gamificadas
            </span>
          </h2>
          <p className="text-base md:text-lg text-[#475569] dark:text-slate-300 max-w-2xl mx-auto">
            Uma trilha, não um catálogo:{" "}
            <strong className="text-[#162033] dark:text-white">Ensinar → Treinar → Transferir</strong>.
            Experimente cada dinâmica aqui mesmo antes de entrar.
          </p>
        </motion.div>

        {/* ── Coach de Próximo Passo ─────────────────────────────── */}
        <motion.div
          className="mb-12 rounded-3xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#151D30] p-6 md:p-7 shadow-[0_14px_38px_-14px_rgba(15,23,42,0.12)] dark:shadow-[0_18px_42px_-12px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-5">
            <div className={`w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br ${colorClasses[coach.d.color].tile} flex items-center justify-center`}>
              <coach.d.Icon className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24]">
                Seu próximo passo
              </span>
              <h3 className="font-editorial font-bold text-xl text-[#162033] dark:text-white leading-tight mt-0.5">
                {coach.d.name}
              </h3>
              <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed mt-1">{coach.reason}</p>
              <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400 mt-1.5">Base: {coach.source}</p>
            </div>
            <button
              onClick={() => navigate(coach.d.path)}
              className="shrink-0 min-h-[46px] px-5 py-3 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D96B16] hover:from-[#D97706] hover:to-[#B8570F] text-white font-bold text-sm shadow-sm transition-all inline-flex items-center justify-center gap-2"
            >
              Começar <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-700/80">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-[#162033] dark:text-white inline-flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" /> Passaporte
              </span>
              <span className="font-mono text-[#475569] dark:text-slate-300 tabular-nums">
                {completed} de {dynamics.length} dinâmicas experimentadas
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#059669] via-[#06B6D4] to-[#F59E0B] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${overall}%` }}
                transition={{ type: "spring", stiffness: 60, damping: 18 }}
              />
            </div>
          </div>
        </motion.div>

        {/* ── Trilha por fase ────────────────────────────────────── */}
        <div className="space-y-12">
          {PHASES.map((phase, pi) => {
            const items = dynamics.filter((d) => d.phase === phase);
            const mastery = masteryFor(items.map((d) => d.id), journey);
            const prevItems = PHASES.slice(0, pi).flatMap((ph) => dynamics.filter((d) => d.phase === ph).map((d) => d.id));
            const gated = pi > 0 && masteryFor(prevItems, journey) === 0;
            const phaseBadgeStyle =
              pi === 0
                ? "bg-gradient-to-br from-[#E11D48] to-[#F97316] text-white"
                : pi === 1
                  ? "bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white"
                  : "bg-gradient-to-br from-[#059669] to-[#0891B2] text-white";

            return (
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className={`w-9 h-9 rounded-xl font-editorial font-bold text-sm flex items-center justify-center shadow-sm ${phaseBadgeStyle}`}>
                      {pi + 1}
                    </span>
                    <div>
                      <h3 className="font-editorial font-bold text-xl text-[#162033] dark:text-white leading-none">
                        {PHASE_META[phase].label}
                      </h3>
                      <p className="text-xs font-medium text-[#475569] dark:text-slate-300 mt-1">
                        {PHASE_META[phase].caption}
                      </p>
                    </div>
                  </div>
                  <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700/80" />
                  <span className="font-mono text-xs font-bold text-[#475569] dark:text-slate-300 tabular-nums shrink-0">
                    {mastery}% maestria
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((d, i) => {
                    const colors = colorClasses[d.color];
                    const done = Boolean(journey[d.id]?.touched);
                    const isOpen = openPreview === d.id;
                    return (
                      <motion.div
                        key={d.id}
                        className={`relative flex flex-col rounded-3xl bg-white dark:bg-[#151D30] border overflow-hidden transition-all duration-300 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.5)] ${
                          done
                            ? `border-transparent ring-2 ${colors.ring}`
                            : `border-slate-200/90 dark:border-slate-700/80 ${colors.cardHover}`
                        } ${isOpen ? "shadow-xl" : "hover:-translate-y-1 hover:shadow-xl"}`}
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                      >
                        {/* Vivid 3px top semantic accent stripe */}
                        <div className={`h-1.5 w-full bg-gradient-to-r ${colors.topBar}`} aria-hidden />

                        <div className="p-6 flex-1 flex flex-col">
                          <div className="flex items-start justify-between gap-3 mb-4">
                            {d.id === "chatbot" ? (
                              <AlegriaAvatar size={48} radius="rounded-2xl" />
                            ) : (
                              <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${colors.tile} flex items-center justify-center`}>
                                <d.Icon className="w-5 h-5" />
                              </span>
                            )}
                            {done ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669] dark:text-[#34D399] bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 px-2.5 py-1 rounded-full">
                                <Check className="w-3 h-3" /> Experimentado
                              </span>
                            ) : gated ? (
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                                <Lock className="w-3 h-3" /> Etapa {pi + 1}
                              </span>
                            ) : null}
                          </div>

                          <h4 className="font-editorial font-bold text-lg text-[#162033] dark:text-white mb-1.5">
                            {d.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed mb-4 flex-1">
                            {d.desc}
                          </p>

                          <div className="mb-1">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold tabular-nums ${colors.badge}`}>
                              {d.xp}
                            </span>
                          </div>

                          {/* Preview jogável */}
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700/80">
                                  <PreviewPanel d={d} onDone={(c) => mark(d.id, c)} />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <div className="mt-5 flex items-center gap-2">
                            <button
                              onClick={() => setOpenPreview(isOpen ? null : d.id)}
                              className="flex-1 min-h-[40px] py-2 px-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-300/90 dark:border-slate-600 text-xs font-bold text-[#162033] dark:text-white inline-flex items-center justify-center gap-1.5 hover:border-[#D96B16] hover:bg-[#FFF7ED] dark:hover:bg-[#26334D] transition-all"
                            >
                              <Play className="w-3.5 h-3.5 text-[#D96B16] dark:text-[#FBBF24]" />
                              {isOpen ? "Fechar" : "Experimentar aqui"}
                            </button>
                            <button
                              onClick={() => setSelected(d)}
                              className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all inline-flex items-center gap-1 ${colors.accentText}`}
                            >
                              Detalhes <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-foreground/60 backdrop-blur-md" onClick={() => setSelected(null)} />
            <motion.div
              className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-[#151D30] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
            >
              <div className={`p-8 ${colorClasses[selected.color].modalHeader} border-b border-slate-200/80 dark:border-slate-700/80 relative overflow-hidden`}>
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#162033] dark:text-white flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors z-10"
                  aria-label="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>
                {selected.id === "chatbot" ? (
                  <span className="block mb-4 relative z-10 w-fit"><AlegriaAvatar size={64} radius="rounded-2xl" active /></span>
                ) : (
                  <span className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colorClasses[selected.color].tile} flex items-center justify-center mb-4 relative z-10`}>
                    <selected.Icon className="w-7 h-7" />
                  </span>
                )}
                <span className={`font-mono text-[11px] font-bold uppercase tracking-widest relative z-10 ${colorClasses[selected.color].accentText}`}>
                  Etapa: {PHASE_META[selected.phase].label}
                </span>
                <h3 className="font-editorial font-bold text-2xl text-[#162033] dark:text-white mb-2 relative z-10">{selected.name}</h3>
                <div className="flex items-center flex-wrap gap-2 relative z-10">
                  <span className="text-sm text-[#475569] dark:text-slate-300">{selected.desc}</span>
                  <span className={`px-2.5 py-0.5 rounded-lg font-mono text-xs font-bold tabular-nums ${colorClasses[selected.color].badge}`}>{selected.xp}</span>
                </div>
              </div>
              <div className="p-8">
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{selected.detail}</p>
                <h4 className="font-bold text-sm mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4 text-primary" /> Recursos
                </h4>
                <ul className="space-y-2.5 mb-6">
                  {selected.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-success" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mb-6 rounded-2xl border border-border/60 p-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" /> Prévia jogável
                  </span>
                  <div className="mt-3">
                    <PreviewPanel d={selected} onDone={(c) => mark(selected.id, c)} />
                  </div>
                </div>

                <button
                  onClick={() => { setSelected(null); navigate(selected.path); }}
                  className="w-full py-3.5 rounded-2xl gradient-institute text-primary-foreground font-bold text-sm shadow-warm hover:shadow-glow transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
                >
                  Acessar {selected.name} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
