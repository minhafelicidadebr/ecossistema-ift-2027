import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Compass,
  Flame,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import { useLabProgress } from "@/curso/hooks/useLabProgress";

interface ChallengeDay {
  readonly day: number;
  readonly week: 1 | 2 | 3;
  readonly action: string;
  readonly category: string;
  readonly woopCue: string;
}

const CHALLENGES: readonly ChallengeDay[] = [
  // Semana 1 · Base (Ignição)
  { day: 1, week: 1, action: "Registre 3 coisas boas com o porquê causal antes de dormir", category: "Gratidão", woopCue: "Se estiver cansado à noite, então escreverei apenas 1 frase curta por item." },
  { day: 2, week: 1, action: "Faça um reconhecimento específico a alguém pelo esforço que você notou", category: "Vínculos", woopCue: "Se hesitar por timidez, então enviarei uma mensagem direta de 2 linhas." },
  { day: 3, week: 1, action: "Pratique 5 ciclos de Suspiro Fisiológico ou atenção à respiração", category: "Vitalidade", woopCue: "Se o dia estiver corrido, então farei 3 ciclos logo antes do almoço." },
  { day: 4, week: 1, action: "Caminhe 20 minutos ao ar livre ou em área arborizada sem celular", category: "Natureza", woopCue: "Se chover, então farei 10 min de alongamento perto de uma janela com luz natural." },
  { day: 5, week: 1, action: "Escreva uma carta ou áudio sincero de gratidão para alguém marcante", category: "Gratidão", woopCue: "Se buscar perfeição, então definirei um timer de 7 minutos para concluir." },
  { day: 6, week: 1, action: "Proteja 30 minutos sem notificações para uma atividade em estado de Flow", category: "Flow", woopCue: "Se surgirem notificações, então deixarei o celular em outro cômodo." },
  { day: 7, week: 1, action: "Converse por 10 minutos com presença total com alguém da sua rede", category: "Conexão", woopCue: "Se faltar assunto, então farei uma pergunta aberta sobre a semana da pessoa." },
  // Semana 2 · Expansão
  { day: 8, week: 2, action: "Separe algo útil em bom estado para doar ou compartilhar", category: "Prosocialidade", woopCue: "Se adiar a entrega, então já colocarei o item próximo à porta de saída." },
  { day: 9, week: 2, action: "Descreva em 3 linhas como seria um dia alinhado aos seus valores essenciais", category: "Significado", woopCue: "Se travar diante da folha em branco, então começarei por 'O que me dá energia é...'." },
  { day: 10, week: 2, action: "Saboreie uma refeição ou café com atenção plena aos sabores (Savoring)", category: "Savoring", woopCue: "Se pegar o celular por reflexo, então pousarei o aparelho virado para baixo." },
  { day: 11, week: 2, action: "Inicie sua rotina de desaceleração 30 minutos mais cedo para dormir melhor", category: "Sono", woopCue: "Se quiser ver mais um episódio/vídeo, então ativarei um alarme suave de pausa." },
  { day: 12, week: 2, action: "Anote 5 recursos ou condições cotidianas que você costuma dar como certas", category: "Perspectiva", woopCue: "Se parecer óbvio, então incluirei água limpa, saúde ou uma habilidade básica." },
  { day: 13, week: 2, action: "Realize um gesto discreto de gentileza sem esperar retorno", category: "Bondade", woopCue: "Se não encontrar uma grande ação, então facilitarei a rotina de um colega ou vizinho." },
  { day: 14, week: 2, action: "Reserve 1 hora livre de redes sociais e observe como sua atenção reage", category: "Presença", woopCue: "Se sentir tédio nos primeiros 5 min, então beberei água e farei uma pausa breve." },
  // Semana 3 · Consolidação
  { day: 15, week: 3, action: "Aplique intencionalmente sua principal força de caráter em uma tarefa hoje", category: "Forças VIA", woopCue: "Se a tarefa for rotineira, então usarei curiosidade ou criatividade para redesenhá-la." },
  { day: 16, week: 3, action: "Escreva um plano Se-Então para proteger seu hábito mais valioso após o dia 21", category: "Hábitos", woopCue: "Se o gatilho falhar amanhã, então retomarei no dia seguinte sem culpa." },
  { day: 17, week: 3, action: "Priorize uma experiência compartilhada em vez de um consumo impulsivo", category: "Economia", woopCue: "Se surgir vontade de compra rápida, então esperarei 24 horas antes de decidir." },
  { day: 18, week: 3, action: "Contraste positivo: imagine por 1 min como seria não ter algo que você valoriza", category: "Apreciação", woopCue: "Se gerar apreensão, então encerrarei listando 2 formas de cuidar disso hoje." },
  { day: 19, week: 3, action: "Ajude alguém a resolver um obstáculo prático com algo que você domina", category: "Serviço", woopCue: "Se estiver com agenda cheia, então oferecerei uma orientação objetiva de 10 min." },
  { day: 20, week: 3, action: "Aplique o método WOOP completo a uma meta importante dos próximos 30 dias", category: "Realização", woopCue: "Se o obstáculo parecer externo, então identificarei qual parte está sob meu controle." },
  { day: 21, week: 3, action: "Revisão de ciclo: escreva 3 aprendizagens que levará para os próximos 45 dias", category: "Consolidação", woopCue: "Se achar que mudou pouco, então relerei os dias que já conseguiu sustentar." },
];

const WEEKS = [
  { id: 0 as const, label: "Todos (21)" },
  { id: 1 as const, label: "Semana 1 · Base" },
  { id: 2 as const, label: "Semana 2 · Expansão" },
  { id: 3 as const, label: "Semana 3 · Consolidação" },
];

const KEY = "lab-c21";
const NOTES_KEY = "lab-c21-notes-v2";

function readCompleted(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? (parsed as number[]) : [];
  } catch {
    return [];
  }
}

function readNotes(): Record<number, string> {
  if (typeof window === "undefined") return {};
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(NOTES_KEY) || "{}");
    return parsed && typeof parsed === "object" ? (parsed as Record<number, string>) : {};
  } catch {
    return {};
  }
}

const Challenge21ToolPage = () => {
  const tool = getTool("challenge21")!;
  const { award } = useLabProgress();

  const [completed, setCompleted] = useState<number[]>(() => readCompleted());
  const [notes, setNotes] = useState<Record<number, string>>(() => readNotes());
  const [weekFilter, setWeekFilter] = useState<0 | 1 | 2 | 3>(0);
  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage errors
    }
  }, [completed]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage errors
    }
  }, [notes]);

  const toggleDay = (day: number) => {
    if (completed.includes(day)) {
      setCompleted((prev) => prev.filter((d) => d !== day));
    } else {
      const nextCompleted = [...completed, day];
      setCompleted(nextCompleted);
      // Idempotent claimKey: each day 1..21 grants XP exactly ONCE!
      award("challenge21", tool.baseXp, {
        reason: `Desafio 21 Dias · Dia ${day}`,
        claimKey: `c21:day-${day}`,
      });
    }
  };

  const progress = Math.round((completed.length / 21) * 100);
  const currentDayNum = useMemo(() => {
    const firstPending = CHALLENGES.find((c) => !completed.includes(c.day));
    return firstPending ? firstPending.day : 21;
  }, [completed]);

  const currentChallenge = CHALLENGES.find((c) => c.day === currentDayNum) ?? CHALLENGES[0];
  const visibleDays =
    weekFilter === 0 ? CHALLENGES : CHALLENGES.filter((c) => c.week === weekFilter);

  return (
    <LabShell
      toolId="challenge21"
      title={tool.name}
      subtitle={tool.description}
      badge="Hábitos"
      sessionInsight={`${completed.length}/21 dias concluídos (${progress}%) · Próximo foco: Dia ${currentDayNum} (${currentChallenge.category}).`}
      alegriaPrompt={`AlegrIA, estou no Dia ${currentDayNum} do Desafio 21 Dias ("${currentChallenge.action}"). Me ajude a adaptar o gatilho WOOP/Se-Então para cumprir hoje sem perfeccionismo.`}
    >
      {/* Progress & Anti-Relapse Resilience Card */}
      <div className="grid lg:grid-cols-12 gap-5 mb-7">
        <div className="lg:col-span-7 rounded-2xl p-6 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#D97706]" aria-hidden="true" />
              <span className="font-mono text-lg font-bold tabular-nums text-[#162033] dark:text-white">
                {completed.length}/21
              </span>
              <span className="text-xs text-[#64748B] dark:text-slate-400">
                dias completados ({progress}%)
              </span>
            </div>
            <span className="font-mono text-xs font-bold tabular-nums text-[#B45309] dark:text-[#FDE047] inline-flex items-center gap-1">
              <Flame className="w-4 h-4" aria-hidden="true" />+{completed.length * tool.baseXp} IFT
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-[#ECE6DA] dark:bg-[#252E42] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #0F766E 0%, #D97706 100%)",
              }}
            />
          </div>

          {/* 21-Day Visual Track */}
          <div className="grid grid-cols-7 gap-1.5 pt-1">
            {CHALLENGES.map((c) => {
              const done = completed.includes(c.day);
              const isNext = c.day === currentDayNum && !done;
              return (
                <div
                  key={c.day}
                  title={`Dia ${c.day}: ${c.category}`}
                  className={`h-2 rounded-full transition-colors ${
                    done
                      ? "bg-[#0F766E] dark:bg-[#2DD4BF]"
                      : isNext
                        ? "bg-[#F59E0B]"
                        : "bg-[#E6E0D3] dark:bg-[#252E42]"
                  }`}
                />
              );
            })}
          </div>

          <AnimatePresence>
            {completed.length === 21 && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl p-4 bg-[#0F766E]/10 border border-[#0F766E]/30 flex items-center gap-3"
              >
                <Trophy className="w-7 h-7 text-[#D97706] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-editorial text-lg font-semibold text-[#162033] dark:text-white">
                    Ciclo de 21 Dias concluído!
                  </p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300">
                    Você concluiu a fase de ignição. Escolha 2 hábitos favoritos para manter nos
                    próximos 45 dias (curva de automatização de Lally et al., 2010).
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Autonomous Upgrade: Anti-Relapse Rule + Today's WOOP Card */}
        <div className="lg:col-span-5 rounded-2xl p-5 bg-[#08151E] text-white border border-white/15 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5EEAD4] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              Foco Atual · Dia {currentChallenge.day} ({currentChallenge.category})
            </p>
            <p className="font-editorial text-lg font-semibold text-white leading-snug">
              {currentChallenge.action}
            </p>
            <p className="text-xs text-white/80 leading-relaxed">
              <strong className="text-[#FDE047]">Plano WOOP / Se-Então:</strong>{" "}
              {currentChallenge.woopCue}
            </p>
          </div>

          <div className="pt-3 border-t border-white/15 flex items-start gap-2 text-[11px] text-white/75 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#5EEAD4] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Regra Anti-Recaída (Lally et al., 2010):</strong> falhar 1 dia isolado não
              zera a curva do hábito — evite apenas falhar dois dias seguidos.
            </span>
          </div>
        </div>
      </div>

      {/* 3-Week Phase Filter */}
      <div className="mb-5 inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
        {WEEKS.map((w) => {
          const active = weekFilter === w.id;
          return (
            <button
              key={w.id}
              type="button"
              aria-pressed={active}
              onClick={() => setWeekFilter(w.id)}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                  : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
              }`}
            >
              {w.label}
            </button>
          );
        })}
      </div>

      {/* Day Cards with Optional Micro-Reflection */}
      <div className="space-y-3">
        {visibleDays.map((c) => {
          const done = completed.includes(c.day);
          const isCurrent = c.day === currentDayNum && !done;
          const isExpanded = expandedDay === c.day;
          return (
            <div
              key={c.day}
              className={`rounded-2xl bg-white dark:bg-[#161C29] border transition-colors ${
                done
                  ? "border-[#0F766E]/50 dark:border-[#2DD4BF]/50 bg-[#0F766E]/[0.03]"
                  : isCurrent
                    ? "border-[#D97706]"
                    : "border-[#E6E0D3] dark:border-[#252E42]"
              }`}
            >
              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <button
                  type="button"
                  onClick={() => toggleDay(c.day)}
                  aria-label={
                    done ? `Desmarcar dia ${c.day}` : `Concluir dia ${c.day}`
                  }
                  className="mt-0.5 shrink-0 cursor-pointer"
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF]" />
                  ) : (
                    <Circle
                      className={`w-5 h-5 ${
                        isCurrent
                          ? "text-[#D97706]"
                          : "text-[#94A3B8] hover:text-[#0F766E]"
                      }`}
                    />
                  )}
                </button>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                    <span
                      className={`font-semibold ${
                        done
                          ? "text-[#0F766E] dark:text-[#2DD4BF]"
                          : isCurrent
                            ? "text-[#B45309] dark:text-[#FDE047]"
                            : ""
                      }`}
                    >
                      Dia {String(c.day).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Semana {c.week}</span>
                    <span aria-hidden="true">·</span>
                    <span>{c.category}</span>
                    {isCurrent && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#B45309] dark:text-[#FDE047]">
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          Próximo passo
                        </span>
                      </>
                    )}
                  </div>

                  <p
                    className={`text-sm leading-relaxed ${
                      done
                        ? "line-through text-[#64748B] dark:text-slate-400"
                        : "text-[#162033] dark:text-white font-medium"
                    }`}
                  >
                    {c.action}
                  </p>

                  {notes[c.day] && !isExpanded && (
                    <p className="text-xs text-[#64748B] dark:text-slate-400 italic">
                      Nota: {notes[c.day]}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedDay(isExpanded ? null : c.day)}
                  className="min-h-[36px] px-3 rounded-lg border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isExpanded ? "Ocultar" : "WOOP & Nota"}
                </button>
              </div>

              {isExpanded && (
                <div className="px-5 pb-5 pt-2 border-t border-[#ECE6DA] dark:border-[#252E42] space-y-3">
                  <p className="text-xs text-[#4A5568] dark:text-slate-300">
                    <strong className="text-[#162033] dark:text-white">
                      Gatilho Se-Então sugerido:
                    </strong>{" "}
                    {c.woopCue}
                  </p>
                  <input
                    value={notes[c.day] ?? ""}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, [c.day]: e.target.value }))
                    }
                    placeholder="Micro-reflexão opcional: como foi executar esta ação?"
                    className="w-full min-h-[40px] px-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-xs outline-none focus:ring-2 focus:ring-[#0F766E]/30"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </LabShell>
  );
};

export default Challenge21ToolPage;
