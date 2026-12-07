import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wand2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { activities } from "@/curso/data/courseData";
import { PEDAGOGICAL_DYNAMICS } from "@/curso/data/axisEditorialConfig";

interface ToolBlueprintEntry {
  pillar: string;
  science: string;
  innovation: string;
  outcome: string;
  cta: string;
  uxSignals: string[];
}

const toolBlueprint: Record<string, ToolBlueprintEntry> = {
  chatbot_ia: {
    pillar: "Mentoria contextual e feedback socrático",
    science: "Dialogic learning, elaborative interrogation e scaffolding adaptativo.",
    innovation:
      "Comandos rápidos, respostas estruturadas, grounding por eixo e protocolo anti-alucinação.",
    outcome: "Aumenta clareza conceitual, autorregulação emocional e retenção imediata.",
    cta: "Conversar com AlegrIA",
    uxSignals: ["Mentora por eixo", "Diálogo socrático", "Protocolo científico"],
  },
  adaptive_quiz: {
    pillar: "Avaliação formativa com adaptação de dificuldade",
    science: "Testing effect, retrieval practice e feedback explicativo imediato.",
    innovation: "Perguntas calibradas por desempenho e progressão IFT transparente.",
    outcome: "Consolida memória de longo prazo e reduz a ilusão de competência.",
    cta: "Iniciar Quiz Adaptativo",
    uxSignals: ["Dificuldade dinâmica", "Feedback imediato", "Recuperação ativa"],
  },
  flashcards: {
    pillar: "Memória ativa com repetição espaçada",
    science: "Spacing effect, active recall e desired difficulties.",
    innovation: "Sessões curtas com virada tátil e revisão priorizada pelo acerto.",
    outcome: "Amplia a retenção conceitual com baixa fricção cognitiva diária.",
    cta: "Praticar Flashcards",
    uxSignals: ["Sessões de 3 min", "Ritmo fluido", "Revisão inteligente"],
  },
  videolab: {
    pillar: "Aprendizagem multimodal e codificação dual",
    science: "Dual coding, multimedia learning e ancoragem narrativa visual.",
    innovation: "Clipes curados com roteiros reflexivos ligados diretamente à prática.",
    outcome: "Facilita a compreensão profunda de conceitos abstratos de Psicologia Positiva.",
    cta: "Abrir VideoLab",
    uxSignals: ["Curadoria audiovisual", "Reflexão guiada", "Contexto aplicado"],
  },
  evidence_explorer: {
    pillar: "Leitura crítica e rastreabilidade científica",
    science: "Evidence-based learning, avaliação de fontes e transferência analítica.",
    innovation: "Curadoria de artigos clássicos e síntese visual auditável por módulo.",
    outcome: "Fortalece pensamento crítico e literacia científica aplicada ao bem-estar.",
    cta: "Explorar Evidências",
    uxSignals: ["Fontes auditáveis", "Síntese de papers", "Rigor acadêmico"],
  },
  implementation_trail: {
    pillar: "Transferência intencional para a vida real",
    science: "Learning by doing, implementation intentions e formação de hábitos.",
    innovation: "Passos acionáveis, marcos de execução e registro de evolução prática.",
    outcome: "Converte conhecimento científico em rotinas mensuráveis no cotidiano.",
    cta: "Abrir Trilha Prática",
    uxSignals: ["Checkpoints claros", "Plano acionável", "Transferência real"],
  },
  pedagogical_poetry: {
    pillar: "Memória afetiva e síntese estética",
    science: "Narrative learning, codificação emocional e elaboração significativa.",
    innovation: "Versos autorais acompanhados de reflexão metacognitiva estruturada.",
    outcome: "Eleva lembrança espontânea e conexão subjetiva com cada pilar.",
    cta: "Vivenciar Poesia",
    uxSignals: ["Estímulo afetivo", "Síntese criativa", "Metacognição"],
  },
  decision_simulator: {
    pillar: "Tomada de decisão em dilemas reais",
    science: "Scenario-based learning, transferência situada e previsão de consequências.",
    innovation: "Escolhas ramificadas com impacto visível nas dimensões PERMA+V.",
    outcome: "Treina discernimento prático sob complexidade sem risco real.",
    cta: "Simular Decisões",
    uxSignals: ["Cenários ramificados", "Impacto PERMA+V", "Decisão ética"],
  },
  codesign_studio: {
    pillar: "Criação colaborativa e autoria aplicada",
    science: "Construcionismo, co-design pedagógico e inteligência coletiva.",
    innovation: "Canvas de intervenção pronto para escola, equipe ou projeto de vida.",
    outcome: "Eleva autoria, colaboração e capacidade de desenhar ambientes saudáveis.",
    cta: "Entrar no Estúdio",
    uxSignals: ["Canvas estratégico", "Cocriação", "Plano aplicável"],
  },
  debate_arena: {
    pillar: "Argumentação estruturada e pensamento crítico",
    science: "Método socrático, argumentação baseada em evidências e tomada de perspectiva.",
    innovation: "Fluxo guiado de tese, antítese, evidência e síntese reflexiva.",
    outcome: "Aprofunda compreensão e substitui opiniões rasas por análise fundamentada.",
    cta: "Participar da Arena",
    uxSignals: ["Debate socrático", "Evidência obrigatória", "Síntese crítica"],
  },
};

const PedagogicalToolsShowcase = () => {
  const [selectedId, setSelectedId] = useState(activities[0]?.id ?? "chatbot_ia");

  const selectedTool = useMemo(() => {
    const base = activities.find((activity) => activity.id === selectedId) ?? activities[0];
    const dynamicMeta =
      PEDAGOGICAL_DYNAMICS.find((d) => d.id === base.id) ?? PEDAGOGICAL_DYNAMICS[0];
    const blueprint = toolBlueprint[base.id] ?? toolBlueprint.chatbot_ia;
    return {
      ...base,
      ...blueprint,
      iconComponent: dynamicMeta.icon,
      duration: dynamicMeta.duration,
      route: `/ciencia-da-felicidade/eixo-1/aprender?atividade=${base.id}`,
    };
  }, [selectedId]);

  const SelectedIcon = selectedTool.iconComponent;

  const handleSelectTool = (id: string) => {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.innerWidth < 1280) {
      document
        .getElementById("pedagogical-dossier-panel")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <section
      id="dinamicas-pedagogicas"
      aria-labelledby="pedagogical-tools-heading"
      className="py-20 md:py-24 bg-white dark:bg-[#121723]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
            10 Dinâmicas Pedagógicas por Módulo · Ciência Cognitiva
          </p>
          <h2
            id="pedagogical-tools-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.12] text-[#162033] dark:text-white [text-wrap:balance]"
          >
            Arquitetura Interativa de Aprendizagem Ativa.
          </h2>
          <p className="font-ui text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
            Em cada módulo dos 7 pilares, você alterna entre diálogo socrático, recuperação ativa,
            evidências científicas e simulação prática. Selecione uma dinâmica para inspecionar sua
            fundamentação e testá-la agora.
          </p>
        </div>

        {/* Master-Detail Split Layout */}
        <div className="grid xl:grid-cols-[1.12fr_0.88fr] gap-6 lg:gap-8 items-start">
          {/* Left: Clean Numbered 2-Column Selector */}
          <div className="grid sm:grid-cols-2 gap-3.5" role="listbox" aria-label="10 dinâmicas pedagógicas">
            {activities.map((activity, index) => {
              const tool = toolBlueprint[activity.id] ?? toolBlueprint.chatbot_ia;
              const dynamicMeta =
                PEDAGOGICAL_DYNAMICS.find((d) => d.id === activity.id) ?? PEDAGOGICAL_DYNAMICS[0];
              const DynIcon = dynamicMeta.icon;
              const isActive = selectedId === activity.id;
              const numLabel = String(index + 1).padStart(2, "0");

              return (
                <button
                  key={activity.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => handleSelectTool(activity.id)}
                  className={`text-left rounded-2xl border p-5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    isActive
                      ? "bg-[#FAF7F2] dark:bg-[#182133] border-[#0F766E] dark:border-[#2DD4BF] shadow-sm"
                      : "bg-white dark:bg-[#161C29] border-[#E4DDD0] dark:border-[#2A3347] hover:border-[#0F766E]/45 dark:hover:border-[#2DD4BF]/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? "bg-[#0F766E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                            : "bg-[#F4EFE6] dark:bg-[#1E2738] text-[#0F766E] dark:text-[#2DD4BF]"
                        }`}
                      >
                        <DynIcon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#64748B] dark:text-slate-400">
                        {numLabel}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#B45309] dark:text-[#FDE047] whitespace-nowrap">
                      +{activity.points} IFT
                    </span>
                  </div>

                  <h3 className="font-editorial text-lg font-semibold leading-snug text-[#162033] dark:text-white">
                    {activity.name}
                  </h3>
                  <p className="font-ui text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 mt-1.5 leading-relaxed">
                    {tool.pillar}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Deep Petrol Obsidian Scientific Dossier (harmonized with Hollywood Hero) */}
          <motion.aside
            id="pedagogical-dossier-panel"
            key={selectedTool.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="relative overflow-hidden rounded-2xl bg-[#08151E] text-white border border-white/12 p-6 sm:p-8 xl:sticky xl:top-20 shadow-[0_20px_50px_rgba(8,21,30,0.18)]"
          >
            <div className="ift-prism-bar absolute top-0 inset-x-0 h-[3px]" aria-hidden="true" />
            {/* Dossier Header */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/12">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[#FDE047] flex items-center justify-center shrink-0">
                  <SelectedIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5EEAD4]">
                    Dossiê Pedagógico · {selectedTool.duration}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white mt-1 leading-tight">
                    {selectedTool.name}
                  </h3>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                  Recompensa
                </p>
                <p className="font-mono text-xl font-bold tabular-nums text-[#FDE047]">
                  +{selectedTool.points} IFT
                </p>
              </div>
            </div>

            {/* Clean unboxed signals */}
            <div className="py-4 border-b border-white/12 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-white/80">
              {selectedTool.uxSignals.map((signal, i) => (
                <span key={signal} className="inline-flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                  )}
                  <span>{signal}</span>
                </span>
              ))}
            </div>

            {/* Clean Hairline-Separated Pedagogical Pillars (no nested cards-within-cards) */}
            <div className="divide-y divide-white/10">
              <div className="py-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#5EEAD4] mb-1.5">
                  <Brain className="h-3.5 w-3.5" aria-hidden="true" /> Ciência da Aprendizagem
                </div>
                <p className="font-ui text-sm text-white/85 leading-relaxed">
                  {selectedTool.science}
                </p>
              </div>

              <div className="py-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#FDE047] mb-1.5">
                  <Wand2 className="h-3.5 w-3.5" aria-hidden="true" /> Inovação Aplicada
                </div>
                <p className="font-ui text-sm text-white/85 leading-relaxed">
                  {selectedTool.innovation}
                </p>
              </div>

              <div className="py-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#5EEAD4] mb-1.5">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" /> Resultado Esperado
                </div>
                <p className="font-ui text-sm text-white/85 leading-relaxed">
                  {selectedTool.outcome}
                </p>
              </div>

              <div className="py-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-white/70 mb-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" /> Garantia
                  Científica
                </div>
                <p className="font-ui text-xs sm:text-sm text-white/75 leading-relaxed">
                  Conteúdo contextualizado por módulo, evidências rastreáveis e interação desenhada
                  para reduzir fricção cognitiva e ampliar a prática real.
                </p>
              </div>
            </div>

            {/* Action Row — Deep-links directly to this exact interactive dynamic */}
            <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-white/12">
              <Link
                to={selectedTool.route}
                className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#111827] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                {selectedTool.cta}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                to="/ciencia-da-felicidade/painel"
                className="min-h-[48px] px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <LayoutDashboard className="h-4 w-4 text-[#5EEAD4] shrink-0" />
                Meu Painel
              </Link>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default PedagogicalToolsShowcase;
