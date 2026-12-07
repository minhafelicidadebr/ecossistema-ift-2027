import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  BookOpen,
  Video,
  Brain,
  Sparkles,
  ArrowRight,
  Zap,
  Theater,
  Bug,
  Rocket,
  Lock,
  LockOpen,
} from "lucide-react";
import { useResearchUnlock } from "@/lib/research/researchUnlockService";
import ResearchUnlockModal from "@/components/research/ResearchUnlockModal";
import CinemaMotionReelV2 from "@/components/wellbeing-science/CinemaMotionReelV2";

const modules = [
  {
    n: 1, moduleId: "mentiras", icon: Theater, tile: "from-[#E11D48] to-[#F97316]", bottomAccent: "border-b-[#E11D48]", accentBorder: "hover:border-rose-300 dark:hover:border-rose-400/50", title: "As Grandes Mentiras Sobre Ser Feliz",
    desc: "Misconceptions, Miswanting, Falácia de G.I. Joe",
    tag: "Diagnóstico",
    detail: "Neste módulo inaugural, você vai descobrir que quase tudo que acredita sobre felicidade está errado. Dinheiro não compra felicidade (acima de um limiar), notas perfeitas não garantem satisfação, e o corpo ideal não traz paz interior.",
    videos: 8,
    concepts: ["Miswanting", "Falácia de G.I. Joe", "Impacto hedônico", "Misconceptions sobre dinheiro"],
    practice: "Diário de 'Eu achava que...' — registre suas crenças sobre felicidade e confronte com evidências científicas.",
  },
  {
    n: 2, moduleId: "expectativas", icon: Bug, tile: "from-[#0891B2] to-[#2563EB]", bottomAccent: "border-b-[#0891B2]", accentBorder: "hover:border-cyan-300 dark:hover:border-cyan-400/50", title: "O Bug das Expectativas",
    desc: "Adaptação Hedônica, Pontos de Referência, Impact Bias",
    tag: "Diagnóstico",
    detail: "Seu cérebro tem bugs de fábrica. A adaptação hedônica faz você se acostumar com coisas boas, os pontos de referência distorcem comparações, e o impact bias faz você superestimar o impacto de eventos futuros.",
    videos: 5,
    concepts: ["Adaptação Hedônica", "Pontos de Referência", "Impact Bias", "Comparação Social"],
    practice: "Exercício de Visualização Negativa — imagine perder algo que valoriza para reativar a gratidão.",
  },
  {
    n: 3, moduleId: "rewirements", icon: Zap, tile: "from-[#F59E0B] to-[#D97706]", bottomAccent: "border-b-[#F59E0B]", accentBorder: "hover:border-amber-300 dark:hover:border-amber-400/50", title: "O Que Realmente Funciona",
    desc: "6 Rewirements: Conexão, Bondade, Gratidão, Flow, Sono, Tempo",
    tag: "Intervenção",
    detail: "Agora que sabemos os bugs, é hora dos patches! Seis estratégias cientificamente validadas para reprogramar seu cérebro: investir em conexões sociais, praticar bondade, cultivar gratidão, buscar flow, priorizar sono e usar bem o tempo.",
    videos: 8,
    concepts: ["Conexões Sociais", "Atos de Bondade", "Gratidão", "Flow", "Sono", "Affluência de Tempo"],
    practice: "Desafio dos 7 dias de Gratidão — escreva 3 coisas boas por dia e observe a mudança.",
  },
  {
    n: 4, moduleId: "hacks", icon: Brain, tile: "from-[#EC4899] to-[#8B5CF6]", bottomAccent: "border-b-[#0369A1]", accentBorder: "hover:border-pink-300 dark:hover:border-pink-400/50", title: "Hackeando o Cérebro para Sentir-se Melhor",
    desc: "Savoring, Visualização Negativa, Mindfulness, Experiências",
    tag: "Intervenção",
    detail: "Técnicas avançadas de neurociência afetiva para hackear seu sistema de recompensa. Aprenda savoring (saborear o momento), visualização negativa, mindfulness e por que experiências superam posses.",
    videos: 5,
    concepts: ["Savoring", "Visualização Negativa", "Mindfulness", "Experiências vs Posses"],
    practice: "Meditação de 5 minutos de Savoring — escolha uma experiência positiva e expanda cada sensação.",
  },
  {
    n: 5, moduleId: "habitos", icon: Rocket, tile: "from-[#059669] to-[#0D9488]", bottomAccent: "border-b-[#059669]", accentBorder: "hover:border-emerald-300 dark:hover:border-emerald-400/50", title: "Virando o Jogo da Vida Real",
    desc: "WOOP, Implementation Intentions, Growth Mindset, Hábitos",
    tag: "Sustentação",
    detail: "O módulo final transforma conhecimento em ação duradoura. Use o framework WOOP para definir objetivos, Implementation Intentions para automatizar comportamentos, Growth Mindset para abraçar desafios e a ciência dos hábitos.",
    videos: 6,
    concepts: ["WOOP", "Implementation Intentions", "Growth Mindset", "Formação de Hábitos"],
    practice: "Plano WOOP pessoal — defina um Wish, Outcome, Obstacle e Plan para as próximas 2 semanas.",
  },
];

export default function CourseStructure() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<(typeof modules)[0] | null>(null);
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);
  const [unlockTarget, setUnlockTarget] = useState<{ label?: string; route?: string }>({});

  const { isFullTrackUnlocked, unlockInfo, checkModuleUnlocked } =
    useResearchUnlock("jovens_5_modulos");

  const openUnlockForModule = (mod: (typeof modules)[0]) => {
    setSelected(null);
    setUnlockTarget({
      label: `Entrar na Semana ${mod.n} · ${mod.title}`,
      route: `/module/${mod.moduleId}`,
    });
    setUnlockModalOpen(true);
  };

  return (
    <section
      className="py-24 relative bg-joy-emerald-pool border-t border-slate-200/80 dark:border-[#273043]"
      id="modulos"
    >
      <div className="container max-w-5xl relative">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#5EEAD4] mb-3">
            Plano Pedagógico · Inspirado no curso mais concorrido de Yale
          </p>
          <h2 className="text-3xl md:text-5xl font-editorial font-bold text-[#162033] dark:text-white mb-4 tracking-tight [text-wrap:balance]">
            Estrutura do Curso —{" "}
            <span className="bg-gradient-to-r from-[#D96B16] via-[#F59E0B] to-[#059669] bg-clip-text text-transparent">
              5 Semanas
            </span>
          </h2>
          <p className="text-base md:text-lg text-[#475569] dark:text-slate-300 max-w-2xl mx-auto">
            Conheça todos os módulos antes de começar: a Semana 1 é totalmente aberta e você
            desbloqueia as Semanas 2 a 5 gratuitamente participando da pesquisa científica de
            bem-estar.
          </p>
        </motion.div>

        {/* Reciprocal Free-Access Research Unlock Banner */}
        <div
          data-testid="youth-research-unlock-banner"
          className={`mb-8 rounded-2xl border border-b-[3px] p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            isFullTrackUnlocked
              ? "bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-500/35 border-b-emerald-500"
              : "bg-white dark:bg-[#151D30] border-slate-200 dark:border-slate-700/80 border-b-[#0369A1]"
          }`}
        >
          <div className="space-y-1">
            <p
              className={`text-xs font-semibold inline-flex items-center gap-1.5 ${
                isFullTrackUnlocked
                  ? "text-emerald-800 dark:text-emerald-300"
                  : "text-[#0369A1] dark:text-amber-300"
              }`}
            >
              {isFullTrackUnlocked ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Todas as 5 semanas liberadas gratuitamente · Pesquisa registrada</span>
                </>
              ) : (
                <>
                  <LockOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Semana 1 livre agora · Semanas 2 a 5 gratuitas com a pesquisa (2–3 min)</span>
                </>
              )}
            </p>
            <p className="text-sm text-[#334155] dark:text-slate-200 leading-relaxed">
              {isFullTrackUnlocked
                ? `Parabéns! Seu retrato inicial (${unlockInfo?.overallScore ?? 70}/100) já alimentou seu painel pessoal e sua resposta anônima fortalece o mapa de bem-estar jovem.`
                : "Ao responder à pesquisa anônima (com TCLE e proteção LGPD Art. 14), você já gera seu retrato pessoal no painel e desbloqueia imediatamente todas as semanas sem pagar nada."}
            </p>
          </div>

          {!isFullTrackUnlocked && (
            <button
              type="button"
              data-testid="youth-open-unlock-modal-btn"
              onClick={() => {
                setUnlockTarget({});
                setUnlockModalOpen(true);
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Desbloquear Semanas 2–5 Grátis</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#E11D48]/35 via-[#F59E0B]/35 to-[#059669]/35 hidden sm:block" />

          <div className="space-y-4">
            {modules.map((m, i) => {
              const unlocked = checkModuleUnlocked(m.n);
              return (
                <motion.button
                  key={m.n}
                  type="button"
                  data-testid={`youth-module-card-${m.n}`}
                  className={`w-full flex items-start gap-5 p-6 rounded-2xl bg-white dark:bg-[#151D30] border border-slate-200/90 dark:border-slate-700/80 border-b-[3px] ${m.bottomAccent} ${m.accentBorder} shadow-[0_4px_18px_-6px_rgba(15,23,42,0.10)] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.5)] hover:shadow-lg transition-all duration-200 text-left group relative overflow-hidden hover:-translate-y-0.5 cursor-pointer`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setSelected(m)}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${m.tile} text-white shadow-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform relative z-10`}
                  >
                    <m.icon className="w-7 h-7" strokeWidth={1.8} />
                  </div>
                  <div className="flex-1 relative z-10 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap text-xs">
                      <span className="font-mono font-bold text-[#D96B16] dark:text-[#FBBF24] uppercase tracking-wider">
                        Semana {m.n}
                      </span>
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                      <span className="font-medium text-slate-600 dark:text-slate-300">
                        {m.tag}
                      </span>
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                      {m.n === 1 ? (
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                          Aberto gratuitamente · Trailer interativo
                        </span>
                      ) : unlocked ? (
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                          Desbloqueado pela pesquisa
                        </span>
                      ) : (
                        <span className="font-semibold text-[#0369A1] dark:text-amber-300 inline-flex items-center gap-1">
                          <Lock className="w-3 h-3" aria-hidden="true" />
                          <span>Desbloqueio gratuito via pesquisa</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-editorial font-bold text-lg sm:text-xl text-[#162033] dark:text-white mb-1 group-hover:text-[#0F766E] dark:group-hover:text-[#5EEAD4] transition-colors">
                      {m.title}
                    </h3>
                    <p className="text-sm text-[#475569] dark:text-slate-300">{m.desc}</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2.5 text-xs font-semibold text-[#475569] dark:text-slate-300 shrink-0 mt-2">
                    <span className="inline-flex items-center gap-1.5 tabular-nums text-slate-600 dark:text-slate-300">
                      <Video className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" />
                      {m.videos} vídeos
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-[#D96B16] dark:text-[#FBBF24]" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pedagogical Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-foreground/60 backdrop-blur-md"
              onClick={() => setSelected(null)}
            />
            <motion.div
              className="relative w-full max-w-2xl rounded-3xl bg-[#FAF9F5] dark:bg-[#141C2E] border border-[#E4DDD0] dark:border-[#273043] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
              initial={{ scale: 0.95, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 18 }}
            >
              {/* Continuous 5-Petal Institute Solar Prism Top Hairline */}
              <div
                className="h-1.5 w-full"
                style={{
                  background:
                    "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
                }}
                aria-hidden="true"
              />

              {/* Luminous Solar Prism Modal Header */}
              <div className="px-6 sm:px-7 pt-5 pb-4 bg-gradient-to-br from-white via-[#FFFDF7] to-[#FFF4E8] dark:from-[#172136] dark:via-[#162033] dark:to-[#13262E] border-b border-[#EAE2D3] dark:border-[#242D3F] flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${selected.tile} text-white shadow-sm flex items-center justify-center shrink-0`}
                  >
                    <selected.icon className="w-5 h-5" strokeWidth={1.9} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] dark:text-[#FFBD0C]">
                      Semana {selected.n} · {selected.tag}
                    </p>
                    <h3 className="font-editorial font-bold text-xl sm:text-2xl text-[#162033] dark:text-white leading-tight mt-0.5">
                      {selected.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="w-9 h-9 rounded-xl bg-white dark:bg-white/10 border border-[#E4DDD0] dark:border-white/15 flex items-center justify-center text-[#475569] dark:text-slate-200 hover:bg-[#F3EEE5] dark:hover:bg-white/20 transition-colors shrink-0 cursor-pointer"
                  aria-label="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                {/* Interactive Cinema Motion-Reel Trailer V2.0 for Module 01 */}
                {selected.moduleId === "mentiras" && (
                  <CinemaMotionReelV2
                    deckId="mod1-trailer"
                    compact
                    onPrimaryAction={() => {
                      setSelected(null);
                      navigate("/module/mentiras");
                    }}
                  />
                )}

                <p className="text-sm text-[#334155] dark:text-slate-200 leading-relaxed">
                  {selected.detail}
                </p>

                <div>
                  <h4 className="font-bold text-sm mb-2.5 flex items-center gap-2">
                    <Brain className="w-4 h-4 text-primary" /> Conceitos-Chave
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {selected.concepts.join(" · ")}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-sm mb-2.5 flex items-center gap-2">
                    <Video className="w-4 h-4 text-accent" /> Conteúdo
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Video className="w-4 h-4" /> {selected.videos} vídeos
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" /> Quiz + Flashcards
                    </span>
                    <span className="flex items-center gap-1">
                      <Zap className="w-4 h-4" /> +XP
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl glass-card">
                  <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-secondary" /> Prática da Semana
                  </h4>
                  <p className="text-sm text-muted-foreground">{selected.practice}</p>
                </div>

                {checkModuleUnlocked(selected.n) ? (
                  <Link
                    to={`/module/${selected.moduleId}`}
                    onClick={() => setSelected(null)}
                    className="w-full py-3.5 rounded-2xl gradient-institute text-primary-foreground text-center font-bold text-sm shadow-warm hover:shadow-glow transition-all flex items-center justify-center gap-2"
                  >
                    <span>
                      {selected.n === 1
                        ? "Começar Semana 1 Gratuitamente"
                        : `Abrir Semana ${selected.n} Desbloqueada`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    data-testid="youth-module-unlock-cta"
                    onClick={() => openUnlockForModule(selected)}
                    className="w-full py-3.5 px-4 rounded-2xl bg-[#0369A1] hover:bg-[#075985] text-white text-center font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LockOpen className="w-4 h-4 shrink-0" />
                    <span>
                      Responder pesquisa rápida (2–3 min) e liberar Semana {selected.n} grátis
                    </span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ResearchUnlockModal
        open={unlockModalOpen}
        onClose={() => setUnlockModalOpen(false)}
        trackId="jovens_5_modulos"
        defaultSectorId="cidadao"
        defaultAgeTrack="jovem"
        targetLabel={unlockTarget.label}
        targetRoute={unlockTarget.route}
      />
    </section>
  );
}
