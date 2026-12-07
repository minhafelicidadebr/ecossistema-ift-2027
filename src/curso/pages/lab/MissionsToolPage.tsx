import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  HeartHandshake,
  Sparkles,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

type Difficulty = "Fácil" | "Médio" | "Difícil" | "Épico";

interface SocialMission {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly xp: number;
  readonly category: string;
  readonly difficulty: Difficulty;
  readonly estimatedReach: number;
  readonly science: string;
  readonly inviteText: string;
}

const MISSIONS: readonly SocialMission[] = [
  {
    id: "m1",
    title: "Conexão Genuína sem Telas",
    description: "Converse por 10 minutos com alguém com atenção plena — sem olhar o celular.",
    xp: 15,
    category: "Conexão",
    difficulty: "Fácil",
    estimatedReach: 1,
    science: "Epley & Schroeder (2014): interações genuínas elevam consistentemente o bem-estar.",
    inviteText: "Topo fazermos uma pausa de 10 minutos de café/conversa sem celular esta semana? É parte de uma prática de Ciência da Felicidade!",
  },
  {
    id: "m2",
    title: "Corrente de Bondade Concentrada",
    description: "Realize 3 atos concretos de bondade em um único dia e observe o efeito na rede.",
    xp: 25,
    category: "Prosocialidade",
    difficulty: "Médio",
    estimatedReach: 3,
    science: "Lyubomirsky (2005); Curry et al. (2018): concentrar atos prosociais potencializa a percepção de impacto.",
    inviteText: "Estou testando um desafio científico de 3 pequenos gestos de bondade hoje — quer experimentar também?",
  },
  {
    id: "m3",
    title: "Mentor de Ciência da Felicidade",
    description: "Ensine um conceito auditado da formação para 2 pessoas usando suas próprias palavras.",
    xp: 30,
    category: "Efeito Protégé",
    difficulty: "Médio",
    estimatedReach: 2,
    science: "Nestojko et al. (2014): ensinar fortalece a própria retenção e organização mental.",
    inviteText: "Posso compartilhar em 3 minutos uma descoberta muito legal que aprendi na Formação em Ciência da Felicidade?",
  },
  {
    id: "m4",
    title: "Círculo de Gratidão (7 Dias)",
    description: "Convide 3+ pessoas para trocarem 1 fato positivo + porquê por 7 dias.",
    xp: 40,
    category: "Gratidão Coletiva",
    difficulty: "Difícil",
    estimatedReach: 4,
    science: "Emmons & McCullough (2003); WHR (2025): práticas compartilhadas ampliam pertencimento.",
    inviteText: "Vamos criar um mini-grupo de 7 dias para compartilhar 1 coisa boa real do dia (e por que aconteceu)? Leva 1 minuto por noite!",
  },
  {
    id: "m5",
    title: "Refeição ou Experiência Compartilhada",
    description: "Organize um encontro simples e acessível (café, caminhada ou refeição) com amigos ou família.",
    xp: 25,
    category: "Caring & Sharing",
    difficulty: "Médio",
    estimatedReach: 3,
    science: "World Happiness Report (2025); Van Boven (2005): compartilhar refeições é marcador forte de satisfação de vida.",
    inviteText: "Vamos marcar uma refeição ou caminhada sem pressa esta semana? Pesquisas globais mostram que isso faz um bem enorme!",
  },
  {
    id: "m6",
    title: "Visita ou Carta de Impacto",
    description: "Escreva e entregue pessoalmente (ou leia em voz alta) uma carta específica de gratidão.",
    xp: 35,
    category: "Gratidão Profunda",
    difficulty: "Difícil",
    estimatedReach: 1,
    science: "Seligman et al. (2005): a visita de gratidão é uma das intervenções positivas de maior impacto emocional imediato.",
    inviteText: "Quero separar 5 minutos para te agradecer pessoalmente por algo importante que você fez por mim.",
  },
  {
    id: "m7",
    title: "Pacto de Silêncio Digital",
    description: "Combine um bloco livre de redes sociais (ex.: domingo) com 2 amigos e troquem percepções.",
    xp: 30,
    category: "Presença",
    difficulty: "Difícil",
    estimatedReach: 2,
    science: "Hunt et al. (2018): limitar o uso passivo de redes sociais reduz solidão e comparação social.",
    inviteText: "Topa um pacto leve de 1 dia sem redes sociais no fim de semana para descansar a mente?",
  },
  {
    id: "m8",
    title: "Voluntariado Comunitário",
    description: "Dedique 2 horas voluntárias a uma iniciativa comunitária, escolar ou socioambiental.",
    xp: 50,
    category: "Propósito",
    difficulty: "Épico",
    estimatedReach: 8,
    science: "Thoits & Hewitt (2001); WHR (2025): voluntariado conecta propósito, capital social e saúde.",
    inviteText: "Vou dedicar 2 horas a uma ação voluntária comunitária esta semana — quer somar comigo?",
  },
  {
    id: "m9",
    title: "Embaixador de Forças de Caráter",
    description: "Ajude 2 colegas ou familiares a reconhecerem forças que você observa neles em ação.",
    xp: 30,
    category: "Forças VIA",
    difficulty: "Médio",
    estimatedReach: 2,
    science: "Peterson & Seligman (2004): reconhecer forças observáveis fortalece autoeficácia e engajamento.",
    inviteText: "Queria te contar duas forças de caráter que admiro muito em você e onde já vi elas brilharem!",
  },
];

const DIFF_STARS: Record<Difficulty, number> = {
  Fácil: 1,
  Médio: 2,
  Difícil: 3,
  Épico: 4,
};

const FILTER_OPTIONS: readonly ("Todas" | Difficulty)[] = [
  "Todas",
  "Fácil",
  "Médio",
  "Difícil",
  "Épico",
];

const KEY = "lab-missions";
const REPORTS_KEY = "lab-missions-reports-v2";

function readDone(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

function readReports(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(REPORTS_KEY) || "{}");
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

const MissionsToolPage = () => {
  const tool = getTool("missions")!;
  const { award } = useLabProgress();

  const [done, setDone] = useState<string[]>(() => readDone());
  const [reports, setReports] = useState<Record<string, string>>(() => readReports());
  const [difficultyFilter, setDifficultyFilter] = useState<"Todas" | Difficulty>("Todas");
  const [openId, setOpenId] = useState<string | null>(MISSIONS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(done));
    } catch {
      // Ignore storage errors
    }
  }, [done]);

  useEffect(() => {
    try {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    } catch {
      // Ignore storage errors
    }
  }, [reports]);

  const toggleMission = (m: SocialMission) => {
    if (done.includes(m.id)) {
      setDone((prev) => prev.filter((id) => id !== m.id));
    } else {
      setDone((prev) => [...prev, m.id]);
      // Idempotent claimKey: each mission grants XP exactly ONCE!
      award("missions", m.xp, {
        reason: `Missão Social · ${m.title}`,
        claimKey: `mission:${m.id}`,
      });
    }
  };

  const copyInvite = async (m: SocialMission) => {
    try {
      await navigator.clipboard.writeText(m.inviteText);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  const visibleMissions = useMemo(
    () =>
      difficultyFilter === "Todas"
        ? MISSIONS
        : MISSIONS.filter((m) => m.difficulty === difficultyFilter),
    [difficultyFilter],
  );

  const totalXp = MISSIONS.filter((m) => done.includes(m.id)).reduce(
    (acc, m) => acc + m.xp,
    0,
  );
  // Autonomous Upgrade: Social Contagion Multiplier Radar (estimated people reached)
  const peopleReached = MISSIONS.filter((m) => done.includes(m.id)).reduce(
    (acc, m) => acc + m.estimatedReach,
    0,
  );
  const progress = Math.round((done.length / MISSIONS.length) * 100);

  return (
    <LabShell
      toolId="missions"
      title={tool.name}
      subtitle={tool.description}
      badge="Social"
      sessionInsight={`${done.length}/${MISSIONS.length} missões concluídas · Efeito multiplicador estimado: ~${peopleReached} ${peopleReached === 1 ? "pessoa alcançada" : "pessoas alcançadas"}.`}
      alegriaPrompt={`AlegrIA, já completei ${done.length} de ${MISSIONS.length} Missões Sociais (alcançando cerca de ${peopleReached} pessoas). Qual próxima ação prosocial de alto impacto e baixa fricção você recomenda para esta semana?`}
    >
      {/* Multiplier Radar & Progress */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div className="rounded-2xl p-5 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] space-y-2 sm:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-sm font-bold tabular-nums text-[#162033] dark:text-white">
              <Users className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              {done.length}/{MISSIONS.length} missões ({progress}%)
            </span>
            <span className="font-mono text-xs font-bold tabular-nums text-[#B45309] dark:text-[#FDE047] inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />+{totalXp} IFT
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#ECE6DA] dark:bg-[#252E42] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #DB2777 0%, #F59E0B 100%)",
              }}
            />
          </div>
          {done.length === MISSIONS.length && (
            <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5 pt-1">
              <Trophy className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
              Embaixador Social Completo — todas as 9 missões prosociais concluídas!
            </p>
          )}
        </div>

        {/* Autonomous Upgrade: Social Contagion Radar */}
        <div className="rounded-2xl p-5 bg-[#08151E] text-white border border-white/15 flex flex-col justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5EEAD4] inline-flex items-center gap-1.5">
            <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
            Radar Multiplicador
          </p>
          <p className="font-mono text-3xl font-bold tabular-nums text-[#FDE047] mt-1">
            ~{peopleReached}
          </p>
          <p className="text-[11px] text-white/75">
            pessoas impactadas diretamente (WHR 2025 · Caring & Sharing)
          </p>
        </div>
      </div>

      {/* Difficulty Filter Bar */}
      <div className="mb-5 inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
        {FILTER_OPTIONS.map((opt) => {
          const active = difficultyFilter === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => setDifficultyFilter(opt)}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                  : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Missions Accordion */}
      <div className="space-y-3">
        {visibleMissions.map((m) => {
          const isDone = done.includes(m.id);
          const isOpen = openId === m.id;
          const stars = DIFF_STARS[m.difficulty];
          return (
            <article
              key={m.id}
              className={`rounded-2xl bg-white dark:bg-[#161C29] border transition-colors overflow-hidden ${
                isDone
                  ? "border-[#0F766E]/50 dark:border-[#2DD4BF]/50"
                  : "border-[#E6E0D3] dark:border-[#252E42]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : m.id)}
                className="w-full text-left p-5 flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                    <span>{m.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{m.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#B45309] dark:text-[#FDE047] tabular-nums">
                      +{m.xp} IFT
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">~{m.estimatedReach}p</span>
                  </div>
                  <h3
                    className={`font-editorial text-lg font-semibold ${
                      isDone
                        ? "line-through text-[#64748B] dark:text-slate-400"
                        : "text-[#162033] dark:text-white"
                    }`}
                  >
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {m.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="hidden sm:flex items-center gap-0.5" aria-label={`Dificuldade ${m.difficulty}`}>
                    {Array.from({ length: stars }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {isDone && (
                    <CheckCircle2
                      className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-5 pb-5 pt-2 border-t border-[#ECE6DA] dark:border-[#252E42] space-y-4"
                  >
                    <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      <strong className="font-semibold text-[#162033] dark:text-white">
                        Evidência empírica:
                      </strong>{" "}
                      {m.science}
                    </p>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`mission-report-${m.id}`}
                        className="text-xs font-semibold text-[#162033] dark:text-white block"
                      >
                        Relato breve de impacto (com quem você compartilhou e o que observou?)
                      </label>
                      <input
                        id={`mission-report-${m.id}`}
                        value={reports[m.id] ?? ""}
                        onChange={(e) =>
                          setReports((prev) => ({ ...prev, [m.id]: e.target.value }))
                        }
                        placeholder="Ex.: Conversei com um colega no intervalo e percebi alívio imediato..."
                        className="w-full min-h-[40px] px-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-xs outline-none focus:ring-2 focus:ring-[#0F766E]/30"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleMission(m)}
                        className={`min-h-[42px] px-5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                          isDone
                            ? "border border-[#E6E0D3] dark:border-[#252E42] text-[#4A5568] dark:text-slate-300"
                            : "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                        }`}
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                        {isDone ? "Desmarcar conclusão" : `Concluir missão (+${m.xp} IFT)`}
                      </button>

                      <button
                        type="button"
                        onClick={() => void copyInvite(m)}
                        className="min-h-[42px] px-4 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold text-[#162033] dark:text-white hover:bg-[#FAF7F2] dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        {copiedId === m.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                            Convite copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Copiar convite
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </LabShell>
  );
};

export default MissionsToolPage;
