import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  FileDown,
  GraduationCap,
  Loader2,
  Mail,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  User,
  ZapOff,
} from "lucide-react";
import studioTesteFelicidadeImg from "@/assets/images/studio_teste_felicidade_1795302729164.jpg";
import alegriaAvatarImg from "@/assets/aledria-avatar.png";
import PermaResultsModal from "@/components/unified-home/PermaResultsModal";
import { getVerifiedFirebaseUid, saveCloudPermaLead } from "@/lib/firebase/cloudRepository";
import {
  INSTITUTE_BRAND,
  MICRO_ENCOURAGEMENTS,
  PERMA_DIMENSIONS,
  PERMA_METHODOLOGICAL_CREDIT,
  PERMA_ORDER,
  SCALE_OPTIONS,
  ZONE_LABELS,
  computePermaResult,
  extractFirstName,
  getPermaQuestions,
  type PermaAssessmentMode,
  type PermaAssessmentResult,
  type PermaDimensionKey,
} from "@/lib/perma-assessment";
import { downloadPermaPdfReport } from "@/lib/perma-pdf-report";

type JourneyAudience = "pessoal" | "escola" | "empresa";
type AssessmentStage = "intro" | "questions" | "completed";

interface AudienceRoadmap {
  id: JourneyAudience;
  label: string;
  eyebrow: string;
  headline: string;
  pain: string;
  steps: { tag: string; title: string; detail: string }[];
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel: string;
  secondaryTo: string;
}

const AUDIENCE_ROADMAPS: Record<JourneyAudience, AudienceRoadmap> = {
  pessoal: {
    id: "pessoal",
    label: "Para Mim / Família",
    eyebrow: "Jornada Individual & Familiar",
    headline: "Troque o piloto automático por 5 minutos de Ciência da Felicidade por dia",
    pain: "Rotinas aceleradas, excesso de telas e ansiedade silenciosa drenam energia antes que você perceba.",
    steps: [
      {
        tag: "Dia 1",
        title: "Pesquisa de Bem-Estar Estudantil",
        detail:
          "Versão simplificada inspirada no modelo teórico PERMA (Martin Seligman, 2011) com mapa visual em PDF.",
      },
      {
        tag: "Semana 1",
        title: "Eixo 1 — Autoconhecimento",
        detail: "Identifique suas forças pessoais no Curso Ciência da Felicidade (7 Eixos).",
      },
      {
        tag: "Contínuo",
        title: "Micro-hábitos com a AlegrIA",
        detail: "Quizzes, respiração guiada e desafios leves no celular ou computador.",
      },
    ],
    ctaLabel: "Criar minha conta gratuita",
    ctaTo: "/auth?redirect=/inicio",
    secondaryLabel: "Começar pelo Eixo 1",
    secondaryTo: "/ciencia-da-felicidade/eixo-1",
  },
  escola: {
    id: "escola",
    label: "Para Minha Escola",
    eyebrow: "Escolas, Docentes & Redes de Ensino",
    headline: "Bem-Estar Educacional auditável sem expor dados sensíveis de estudantes",
    pain: "Escolas enfrentam sobrecarga docente e ansiedade estudantil, mas precisam de método contínuo aderente à BNCC e à LGPD.",
    steps: [
      {
        tag: "Etapa 1",
        title: "Formação Docente (7 Eixos)",
        detail: "Professores vivenciam a Ciência da Felicidade antes de aplicar com a turma.",
      },
      {
        tag: "Etapa 2",
        title: "Trilhas lúdicas em sala",
        detail: "Estudantes praticam 10 min/semana em Bem-Estar Educacional sob LGPD Art. 14.",
      },
      {
        tag: "Etapa 3",
        title: "Painel agregado seguro",
        detail: "Gestores acompanham clima e adesão com supressão automática de privacidade.",
      },
    ],
    ctaLabel: "Conhecer Portal para Escolas",
    ctaTo: "/escolas",
    secondaryLabel: "Solicitar piloto escolar",
    secondaryTo: "#captacao-leads",
  },
  empresa: {
    id: "empresa",
    label: "Para Minha Empresa",
    eyebrow: "Organizações, RH & Lideranças",
    headline: "Cultura de saúde emocional e prevenção de esgotamento com Psicologia Positiva",
    pain: "Burnout (OMS CID-11) e baixa segurança psicológica corroem retenção, foco e colaboração das equipes.",
    steps: [
      {
        tag: "Etapa 1",
        title: "Trilha dos 7 Eixos para times",
        detail: "Linguagem comum sobre estresse, vínculos, propósito e foco (Flow).",
      },
      {
        tag: "Etapa 2",
        title: "Micro-práticas no expediente",
        detail: "Pausas práticas de 5 minutos aplicáveis entre reuniões e entregas.",
      },
      {
        tag: "Etapa 3",
        title: "Acompanhamento voluntário ético",
        detail: "Indicadores coletivos de bem-estar respeitando a privacidade individual.",
      },
    ],
    ctaLabel: "Falar sobre plano organizacional",
    ctaTo: "#captacao-leads",
    secondaryLabel: "Explorar os 7 Eixos",
    secondaryTo: "/ciencia-da-felicidade",
  },
};

const POSITIVE_PSYCHOLOGY_PILLARS = [
  {
    letter: "P",
    title: "Emoções Positivas",
    plain: "Cultivar serenidade, alegria e gratidão intencional — mesmo em semanas corridas.",
  },
  {
    letter: "E",
    title: "Engajamento (Flow)",
    plain: "Entrar em foco pleno em atividades que usam seus talentos sem distração constante.",
  },
  {
    letter: "R",
    title: "Relações Saudáveis",
    plain: "Construir vínculos de apoio e escuta genuína, o maior protetor de saúde segundo Harvard.",
  },
  {
    letter: "M",
    title: "Propósito e Sentido",
    plain: "Conectar escolhas diárias a algo que importa para você, sua família ou sua comunidade.",
  },
  {
    letter: "A",
    title: "Realização",
    plain: "Sentir progresso real em metas concretas por meio de micro-passos sustentáveis.",
  },
  {
    letter: "+V",
    title: "Vitalidade Física",
    plain: "Cuidar do sono, movimento e contato com a natureza — base biológica do equilíbrio mental.",
  },
];

interface PermaExpressPreviewProps {
  onOpenConcierge: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function PermaExpressPreview({ onOpenConcierge }: PermaExpressPreviewProps) {
  const [audience, setAudience] = useState<JourneyAudience>("pessoal");
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);

  // AlegrIA PERMA+V Guided Assessment State (zero pre-selected answers)
  const [assessmentMode, setAssessmentMode] = useState<PermaAssessmentMode>("completo");
  const [stage, setStage] = useState<AssessmentStage>("intro");
  const [participantName, setParticipantName] = useState("");
  const [participantEmail, setParticipantEmail] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [leadId, setLeadId] = useState<string | null>(null);

  const [lowAnxiety, setLowAnxiety] = useState<boolean>(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [justRecordedHint, setJustRecordedHint] = useState<string | null>(null);
  const [result, setResult] = useState<PermaAssessmentResult | null>(null);
  const [resultsModalOpen, setResultsModalOpen] = useState<boolean>(false);
  const [downloadingPdf, setDownloadingPdf] = useState<boolean>(false);

  const advanceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    };
  }, []);

  const roadmap = AUDIENCE_ROADMAPS[audience];
  const activePillar = POSITIVE_PSYCHOLOGY_PILLARS[activePillarIdx];
  const activeQuestions = getPermaQuestions(assessmentMode);
  const itemsPerChapter = activeQuestions.length / 6;
  const midpointIndex = Math.floor(activeQuestions.length / 2);
  const currentQuestion = activeQuestions[currentIndex];
  const currentDimMeta = currentQuestion ? PERMA_DIMENSIONS[currentQuestion.dimension] : PERMA_DIMENSIONS.P;
  const firstName = extractFirstName(participantName);
  const answeredCount = Object.keys(answers).length;
  const remainingQuestions = Math.max(0, activeQuestions.length - currentIndex);
  const remainingMinutesLabel =
    remainingQuestions <= 4
      ? "menos de 40 segundos"
      : remainingQuestions <= 10
        ? "cerca de 1 minuto"
        : "cerca de 2–3 minutos";

  async function handleStartAssessment(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = participantName.trim();
    const cleanEmail = participantEmail.trim().toLowerCase();

    if (cleanName.length < 2) {
      setFormError("Informe seu nome para personalizarmos seu mapa PERMA+V.");
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setFormError("Informe um e-mail válido para liberar seu dashboard e PDF.");
      return;
    }

    setFormError(null);
    setStarting(true);
    try {
      const res = await fetch("/api/leads/perma-v", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          audience,
          status: "iniciado",
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { leadId?: string };
        if (data.leadId) setLeadId(data.leadId);
      }
      const cloudUid = getVerifiedFirebaseUid();
      if (cloudUid) {
        void saveCloudPermaLead(cloudUid, {
          name: cleanName,
          email: cleanEmail,
          audience,
          status: "iniciado",
        }).catch(() => {});
      }
    } catch {
      // Não bloqueia a experiência educacional se houver oscilação momentânea de rede.
    } finally {
      setStarting(false);
      setAnswers({});
      setCurrentIndex(0);
      setResult(null);
      setJustRecordedHint(null);
      setStage("questions");
    }
  }

  async function persistCompletedLead(computed: PermaAssessmentResult) {
    const scoreMap = computed.dimensions.reduce<Record<PermaDimensionKey, number>>(
      (acc, dim) => {
        acc[dim.key] = dim.score;
        return acc;
      },
      { P: 0, E: 0, R: 0, M: 0, A: 0, V: 0 },
    );

    try {
      const res = await fetch("/api/leads/perma-v", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: leadId ?? undefined,
          name: computed.participantName,
          email: computed.participantEmail,
          audience,
          status: "concluido",
          overallScore: computed.overallScore,
          overallZone: computed.overallZone,
          scores: scoreMap,
          topFocusPillar: computed.priorities[0]?.meta.label ?? null,
          recommendedModule: computed.recommendedModules[0]?.title ?? null,
          recommendedAxis: computed.recommendedAxes[0]?.title ?? null,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { leadId?: string };
        if (data.leadId) setLeadId(data.leadId);
      }
      const cloudUid = getVerifiedFirebaseUid();
      if (cloudUid) {
        void saveCloudPermaLead(cloudUid, {
          leadId: leadId ?? undefined,
          name: computed.participantName,
          email: computed.participantEmail,
          audience,
          status: "concluido",
          overallScore: computed.overallScore,
          topFocusPillar: computed.priorities[0]?.meta.label ?? undefined,
        }).catch(() => {});
      }
    } catch {
      // Resultado segue disponível no navegador e no download em PDF mesmo offline.
    }
  }

  function handleSelectAnswer(value: number) {
    if (!currentQuestion) return;
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    const updatedAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(updatedAnswers);
    setJustRecordedHint(
      MICRO_ENCOURAGEMENTS[(currentIndex + value) % MICRO_ENCOURAGEMENTS.length],
    );

    const isLast = currentIndex >= activeQuestions.length - 1;
    const delayMs = lowAnxiety ? 80 : 260;

    advanceTimerRef.current = window.setTimeout(() => {
      if (!isLast) {
        setCurrentIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1));
        setJustRecordedHint(null);
      } else {
        const computed = computePermaResult(
          updatedAnswers,
          participantName,
          participantEmail,
          assessmentMode,
        );
        setResult(computed);
        setStage("completed");
        setResultsModalOpen(true);
        setJustRecordedHint(null);
        void persistCompletedLead(computed);

        if (!lowAnxiety) {
          try {
            confetti({
              particleCount: 48,
              spread: 62,
              origin: { y: 0.65 },
              colors: ["#0F766E", "#10B981", "#F59E0B", "#0891B2", "#E11D74"],
            });
          } catch {
            // Ignora silenciosamente se canvas-confetti não puder renderizar.
          }
        }
      }
    }, delayMs);
  }

  function handleRetake() {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setResultsModalOpen(false);
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setJustRecordedHint(null);
    setStage(participantName.trim().length >= 2 && EMAIL_PATTERN.test(participantEmail.trim()) ? "questions" : "intro");
  }

  async function handleQuickPdfDownload() {
    if (!result) return;
    setDownloadingPdf(true);
    try {
      await downloadPermaPdfReport(result);
    } finally {
      setDownloadingPdf(false);
    }
  }

  // AlegrIA companion expression state based on progress
  const alegriaMood =
    stage === "completed" || currentIndex === midpointIndex
      ? {
          badge: "Celebrando",
          message:
            stage === "completed"
              ? `Pronto, ${firstName}! Seu mapa PERMA+V e seu Protocolo de Ativação de 7 Dias estão prontos para baixar em PDF.`
              : `Metade do caminho, ${firstName}! Faltam só ${activeQuestions.length - midpointIndex} respostas (${remainingMinutesLabel}).`,
        }
      : stage === "questions"
        ? {
            badge: "Guiando",
            message: `${firstName}, responda pensando nas suas últimas 2 semanas. Não existe nota certa ou errada — só clareza real.`,
          }
        : {
            badge: "Boas-vindas",
            message:
              "Oi! Eu sou a AlegrIA. Em 6 capítulos curtinhos vamos montar seu dashboard PERMA+V, prescrever seu Protocolo de 7 Dias e liberar o PDF completo.",
          };

  return (
    <section
      id="diagnostico-perma"
      aria-labelledby="jornada-perma-heading"
      className="py-20 sm:py-28 bg-white-knowledge-grid border-y border-slate-200/80 dark:border-[#273043]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* BAND 4: Interactive Audience Journey Router */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
                Jornada Sob Medida · Escolha Seu Contexto
              </p>
              <h2
                id="jornada-perma-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.15] [text-wrap:balance]"
              >
                Qual caminho faz mais sentido para você hoje?
              </h2>
            </div>

            {/* Segmented Selector — Emerald Active State */}
            <div
              role="tablist"
              aria-label="Selecionar contexto de uso"
              className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-slate-800 w-full lg:w-auto"
            >
              {(
                [
                  { id: "pessoal", label: "Pessoal / Família", icon: User },
                  { id: "escola", label: "Escola / Rede", icon: GraduationCap },
                  { id: "empresa", label: "Empresa / RH", icon: Building2 },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = audience === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setAudience(id)}
                    className={`min-h-[44px] px-3 sm:px-4 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      active
                        ? "bg-[#0F766E] text-white shadow-sm"
                        : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:block" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 sm:p-8 lg:p-10 space-y-8">
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#D96B16] dark:text-[#F59E0B]">
                  {roadmap.eyebrow}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white leading-snug">
                  {roadmap.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  {roadmap.pain}
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end justify-end">
                {roadmap.ctaTo.startsWith("#") ? (
                  <a
                    href={roadmap.ctaTo}
                    className="w-full lg:w-auto min-h-[48px] px-6 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {roadmap.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to={roadmap.ctaTo}
                    className="w-full lg:w-auto min-h-[48px] px-6 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {roadmap.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}

                {roadmap.secondaryTo.startsWith("#") ? (
                  <a
                    href={roadmap.secondaryTo}
                    className="w-full lg:w-auto min-h-[46px] px-5 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:bg-[#F4EFE6] dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center justify-center transition-colors"
                  >
                    {roadmap.secondaryLabel}
                  </a>
                ) : (
                  <Link
                    to={roadmap.secondaryTo}
                    className="w-full lg:w-auto min-h-[46px] px-5 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:bg-[#F4EFE6] dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center justify-center transition-colors"
                  >
                    {roadmap.secondaryLabel}
                  </Link>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 pt-2 border-t border-[#EFE7DA] dark:border-slate-800">
              {roadmap.steps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E8E1D5] dark:border-slate-800 p-4 space-y-1.5"
                >
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
                    {step.tag}
                  </span>
                  <h4 className="font-ui text-sm font-bold text-[#162033] dark:text-white">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#4A5568] dark:text-slate-400 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BAND 5: Teste Científico da Felicidade (Método AlegrIA PERMA+V) + Mini-Glossário Humano */}
        <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] overflow-hidden shadow-sm">
          {/* Interactive 1-Click Plain-Language Translator of Positive Psychology (PERMA+V) */}
          <div className="px-6 sm:px-8 lg:px-10 py-6 bg-[#FAF7F2] dark:bg-[#121620] border-b border-[#E4DDD0] dark:border-[#273043] space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Crédito Metodológico · Inspiração Científica
                </p>
                <p className="text-sm text-[#4A5568] dark:text-slate-300 mt-0.5 leading-relaxed">
                  Esta pesquisa científica de bem-estar educacional é uma versão simplificada inspirada no{" "}
                  <strong className="text-[#162033] dark:text-white">
                    Modelo teórico PERMA — Martin Seligman (2011)
                  </strong>
                  , estrutura da Psicologia Positiva sobre florescimento humano e bem-estar. Toque em cada pilar para entender em 1 frase:
                </p>
              </div>
              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Explicação dos 6 pilares da Psicologia Positiva"
              >
                {POSITIVE_PSYCHOLOGY_PILLARS.map((item, idx) => {
                  const selected = activePillarIdx === idx;
                  const activeStyle =
                    idx === 0
                      ? "bg-[#D97706] border-[#D97706] text-white"
                      : idx === 1
                        ? "bg-[#0891B2] border-[#0891B2] text-white"
                        : idx === 2
                          ? "bg-[#BE185D] border-[#BE185D] text-white"
                          : idx === 3
                            ? "bg-[#6D28D9] border-[#6D28D9] text-white"
                            : idx === 4
                              ? "bg-[#1D4ED8] border-[#1D4ED8] text-white"
                              : "bg-[#047857] border-[#047857] text-white";
                  return (
                    <button
                      key={item.letter}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePillarIdx(idx)}
                      className={`min-w-[42px] min-h-[38px] px-2.5 rounded-lg font-mono text-xs font-bold border transition-colors ${
                        selected
                          ? activeStyle
                          : "bg-white dark:bg-[#161C29] border-slate-200 dark:border-slate-700 text-[#162033] dark:text-slate-200 hover:border-[#059669]"
                      }`}
                    >
                      {item.letter}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-slate-800 px-4 py-3 text-sm text-[#162033] dark:text-slate-100">
              <strong className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                {activePillar.letter} — {activePillar.title}:
              </strong>{" "}
              <span className="text-[#4A5568] dark:text-slate-300">{activePillar.plain}</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* LEFT COLUMN: Lead Capture → 12-Item Guided PERMA+V Flow → Completed Summary */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#E4DDD0] dark:border-slate-800 flex flex-col justify-between gap-6">
              {stage === "intro" && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#D96B16] dark:text-[#F59E0B]">
                      Versão Simplificada · Inspirada no Modelo PERMA (Seligman, 2011)
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white leading-tight">
                      {PERMA_METHODOLOGICAL_CREDIT.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                      {PERMA_METHODOLOGICAL_CREDIT.subtitle} — {PERMA_METHODOLOGICAL_CREDIT.citationTitle}
                    </p>
                    <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      Responda {activeQuestions.length} afirmações curtas sobre suas últimas 2 semanas — 1 por tela, com
                      1 toque — e abra um{" "}
                      <strong className="text-[#162033] dark:text-white">
                        Dashboard Interativo + Protocolo de Ativação de 7 Dias
                      </strong>{" "}
                      + <strong className="text-[#162033] dark:text-white">Relatório em PDF (3 páginas)</strong>{" "}
                      do {INSTITUTE_BRAND.name}.
                    </p>

                    {/* Clean Segmented Mode Switcher: 24-item Complete vs 12-item Express */}
                    <div
                      role="group"
                      aria-label="Selecionar profundidade do diagnóstico PERMA+V"
                      className="inline-grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E4DDD0] dark:border-slate-700 w-full sm:w-auto"
                    >
                      <button
                        type="button"
                        aria-pressed={assessmentMode === "completo"}
                        onClick={() => setAssessmentMode("completo")}
                        className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                          assessmentMode === "completo"
                            ? "bg-[#0F766E] text-white shadow-sm"
                            : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                        }`}
                      >
                        Completo · 24 itens (~3 min)
                      </button>
                      <button
                        type="button"
                        aria-pressed={assessmentMode === "express"}
                        onClick={() => setAssessmentMode("express")}
                        className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                          assessmentMode === "express"
                            ? "bg-[#0F766E] text-white shadow-sm"
                            : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                        }`}
                      >
                        Express · 12 itens (~90s)
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleStartAssessment} noValidate className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="perma-lead-name"
                          className="text-xs font-semibold text-[#162033] dark:text-slate-200 flex items-center gap-1.5"
                        >
                          <User className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                          Seu nome
                        </label>
                        <input
                          id="perma-lead-name"
                          type="text"
                          autoComplete="name"
                          required
                          maxLength={120}
                          value={participantName}
                          onChange={(e) => {
                            setParticipantName(e.target.value);
                            if (formError) setFormError(null);
                          }}
                          placeholder="Como prefere ser chamado(a)?"
                          className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#D9D0C1] dark:border-slate-700 text-sm text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="perma-lead-email"
                          className="text-xs font-semibold text-[#162033] dark:text-slate-200 flex items-center gap-1.5"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                          Seu melhor e-mail
                        </label>
                        <input
                          id="perma-lead-email"
                          type="email"
                          autoComplete="email"
                          required
                          maxLength={180}
                          value={participantEmail}
                          onChange={(e) => {
                            setParticipantEmail(e.target.value);
                            if (formError) setFormError(null);
                          }}
                          placeholder="voce@exemplo.com"
                          className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#D9D0C1] dark:border-slate-700 text-sm text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                        />
                      </div>
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300"
                      >
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={starting}
                        className="min-h-[50px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-70"
                      >
                        {starting ? (
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Sparkles className="w-4 h-4 text-[#FDE047]" aria-hidden="true" />
                        )}
                        <span>Sim, quero montar meu mapa PERMA+V</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={lowAnxiety}
                        onClick={() => setLowAnxiety((v) => !v)}
                        className={`min-h-[40px] px-3 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors ${
                          lowAnxiety
                            ? "bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900"
                            : "bg-white dark:bg-[#121620] border-[#D9D0C1] dark:border-slate-700 text-[#4A5568] dark:text-slate-300 hover:border-[#0F766E]"
                        }`}
                      >
                        <ZapOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Fazer sem animações</span>
                      </button>
                    </div>

                    <p className="text-[11px] text-[#64748B] dark:text-slate-400 flex items-start gap-1.5 leading-relaxed">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        {PERMA_METHODOLOGICAL_CREDIT.fullCredit} Experiência educacional gratuita
                        (não é avaliação clínica).
                      </span>
                    </p>
                  </form>
                </div>
              )}

              {stage === "questions" && currentQuestion && (
                <div className="space-y-6">
                  {/* Top Bar: Chapter indicator + Counter + Low-Anxiety + Reset */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-7 px-2.5 rounded-lg text-white font-mono text-xs font-bold inline-flex items-center justify-center"
                        style={{ backgroundColor: currentDimMeta.colorHex }}
                      >
                        Cap. {currentQuestion.chapterIndex + 1}/6 · {currentDimMeta.key}
                      </span>
                      <span className="text-xs font-semibold text-[#162033] dark:text-white">
                        {currentDimMeta.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#4A5568] dark:text-slate-300">
                        {currentIndex + 1}/{activeQuestions.length}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={lowAnxiety}
                        onClick={() => setLowAnxiety((v) => !v)}
                        title="Alternar modo sem animações"
                        className={`min-h-[34px] px-2.5 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1 transition-colors ${
                          lowAnxiety
                            ? "bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900"
                            : "bg-white dark:bg-[#121620] border-[#D9D0C1] dark:border-slate-700 text-[#4A5568] dark:text-slate-300"
                        }`}
                      >
                        <ZapOff className="w-3 h-3" aria-hidden="true" />
                        <span className="hidden sm:inline">Sem animações</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAnswers({});
                          setCurrentIndex(0);
                          setStage("intro");
                        }}
                        aria-label="Reiniciar teste"
                        className="min-w-[34px] min-h-[34px] rounded-lg border border-[#D9D0C1] dark:border-slate-700 text-[#4A5568] hover:text-[#162033] dark:hover:text-white flex items-center justify-center"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* 6-Chapter Segmented Progress Bar */}
                  <div className="grid grid-cols-6 gap-1.5" aria-label="Progresso por capítulo PERMA+V">
                    {PERMA_ORDER.map((dimKey, capIdx) => {
                      const dimQuestions = activeQuestions.filter((q) => q.dimension === dimKey);
                      const answeredInCap = dimQuestions.filter((q) => answers[q.id] !== undefined).length;
                      const pctCap = Math.round((answeredInCap / dimQuestions.length) * 100);
                      const isActiveCap = currentQuestion.chapterIndex === capIdx;
                      return (
                        <div key={dimKey} className="space-y-1">
                          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${pctCap > 0 ? pctCap : isActiveCap ? 25 : 0}%`,
                                backgroundColor: PERMA_DIMENSIONS[dimKey].colorHex,
                                opacity: pctCap > 0 ? 1 : isActiveCap ? 0.45 : 0.15,
                              }}
                            />
                          </div>
                          <p
                            className={`font-mono text-[10px] text-center font-bold ${
                              isActiveCap
                                ? "text-[#162033] dark:text-white"
                                : "text-slate-400 dark:text-slate-500"
                            }`}
                          >
                            {dimKey}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Midpoint Check-in Banner */}
                  {currentIndex === midpointIndex && (
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-4 py-2.5 flex items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-200">
                      <span className="font-semibold">
                        Metade concluída, {firstName}! Faltam {activeQuestions.length - midpointIndex} respostas ({remainingMinutesLabel}).
                      </span>
                      <span className="font-mono font-bold tabular-nums shrink-0">50%</span>
                    </div>
                  )}

                  {/* Chapter Opener Quote on first question of each chapter */}
                  {currentIndex % itemsPerChapter === 0 && (
                    <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF] bg-[#FAF7F2] dark:bg-[#121620] border border-[#E8E1D5] dark:border-slate-800 rounded-xl px-3.5 py-2">
                      {currentDimMeta.chapterOpener}
                    </p>
                  )}

                  {/* Single Question Stage (1-tap selection, zero pre-selected state) */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentQuestion.id}
                      initial={lowAnxiety ? { opacity: 1 } : { opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={lowAnxiety ? { opacity: 1 } : { opacity: 0, x: -14 }}
                      transition={{ duration: lowAnxiety ? 0 : 0.18 }}
                      className="space-y-4"
                    >
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                          Pensando nas últimas 2 semanas · pergunta {currentIndex + 1} de{" "}
                          {activeQuestions.length}
                        </p>
                        <h4 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
                          {currentQuestion.text}
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                        {SCALE_OPTIONS.map((opt) => {
                          const selected = answers[currentQuestion.id] === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => handleSelectAnswer(opt.value)}
                              className={`min-h-[54px] sm:min-h-[78px] px-3.5 sm:px-2 py-2.5 rounded-xl border text-left sm:text-center flex sm:flex-col items-center justify-between sm:justify-center gap-1 transition-all ${
                                selected
                                  ? "bg-[#0F766E] border-[#0F766E] text-white shadow-sm scale-[1.01]"
                                  : "bg-[#FAF7F2] dark:bg-[#121620] border-[#E4DDD0] dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:border-[#0F766E] hover:bg-white dark:hover:bg-slate-800"
                              }`}
                            >
                              <span className="font-mono text-base font-bold tabular-nums">
                                {opt.short}
                              </span>
                              <span
                                className={`text-xs sm:text-[11px] font-medium leading-tight ${
                                  selected
                                    ? "text-emerald-100"
                                    : "text-[#4A5568] dark:text-slate-300"
                                }`}
                              >
                                {opt.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="min-h-[20px] flex items-center justify-between text-xs">
                        {justRecordedHint ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            {justRecordedHint}
                          </span>
                        ) : (
                          <span className="text-[#64748B] dark:text-slate-400">
                            1 toque registra sua resposta e avança automaticamente.
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Footer Controls */}
                  <div className="pt-3 border-t border-[#EFE7DA] dark:border-slate-800 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (advanceTimerRef.current) {
                          window.clearTimeout(advanceTimerRef.current);
                          advanceTimerRef.current = null;
                        }
                        if (currentIndex === 0) {
                          setStage("intro");
                        } else {
                          setCurrentIndex((prev) => Math.max(0, prev - 1));
                        }
                      }}
                      className="min-h-[40px] px-3.5 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white inline-flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{currentIndex === 0 ? "Voltar ao início" : "Pergunta anterior"}</span>
                    </button>

                    {answers[currentQuestion.id] !== undefined && (
                      <button
                        type="button"
                        onClick={() => {
                          if (currentIndex < activeQuestions.length - 1) {
                            setCurrentIndex((prev) => prev + 1);
                          } else {
                            const computed = computePermaResult(
                              answers,
                              participantName,
                              participantEmail,
                              assessmentMode,
                            );
                            setResult(computed);
                            setStage("completed");
                            setResultsModalOpen(true);
                            void persistCompletedLead(computed);
                          }
                        }}
                        className="min-h-[40px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>
                          {currentIndex === activeQuestions.length - 1
                            ? "Ver meu Dashboard"
                            : "Próxima"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {stage === "completed" && result && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] font-bold">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        Mapa PERMA+V Concluído
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${ZONE_LABELS[result.overallZone].badgeClass}`}
                      >
                        {ZONE_LABELS[result.overallZone].label}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white leading-tight">
                      {result.intimateHeadline}
                    </h3>
                    <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {result.intimateNarrative}
                    </p>
                  </div>

                  {/* Quick 6-pillar readout strip */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {result.dimensions.map((d) => (
                      <div
                        key={d.key}
                        className="rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E4DDD0] dark:border-slate-800 p-2.5 text-center"
                      >
                        <span
                          className="font-mono text-[11px] font-bold block"
                          style={{ color: d.meta.colorHex }}
                        >
                          {d.key}
                        </span>
                        <span className="font-mono text-base font-bold tabular-nums text-[#162033] dark:text-white">
                          {d.score}%
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => setResultsModalOpen(true)}
                      className="min-h-[48px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <BarChart3 className="w-4 h-4" aria-hidden="true" />
                      <span>Abrir Dashboard Interativo</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleQuickPdfDownload}
                      disabled={downloadingPdf}
                      className="min-h-[48px] px-5 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
                    >
                      {downloadingPdf ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <FileDown className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>Baixar PDF Oficial</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleRetake}
                      className="min-h-[48px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Refazer</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: AlegrIA Studio Companion + Live Progress / Deliverables Preview */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#FAF7F2] dark:bg-[#121620] flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Editorial Visual Banner */}
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#E4DDD0] dark:border-slate-800">
                  <img
                    src={studioTesteFelicidadeImg}
                    alt="Jovem sorrindo com serenidade e clareza mental com caderno em ambiente ensolarado"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#162033]/80 via-[#162033]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#A7F3D0]">
                      {stage === "completed" && result
                        ? `Índice de ${result.firstName}`
                        : stage === "questions"
                          ? "Progresso no Mapa"
                          : "Pesquisa de Bem-Estar"}
                    </span>
                    <span className="font-mono text-2xl font-bold tabular-nums">
                      {stage === "completed" && result
                        ? `${result.overallScore}%`
                        : stage === "questions"
                          ? `${Math.round((answeredCount / activeQuestions.length) * 100)}%`
                          : `${activeQuestions.length} itens`}
                    </span>
                  </div>
                </div>

                {/* AlegrIA Companion Card */}
                <div className="rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-slate-800 p-4 flex items-start gap-3.5">
                  <img
                    src={alegriaAvatarImg}
                    alt="AlegrIA — Tutora de Ciência da Felicidade"
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#0F766E]/30 shrink-0"
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-ui text-xs font-bold text-[#162033] dark:text-white">
                        AlegrIA
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
                        · {alegriaMood.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {alegriaMood.message}
                    </p>
                  </div>
                </div>

                {/* Contextual Right-Side Content: Preview before start vs Chapter checklist during questions */}
                {stage === "questions" ? (
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-slate-800 p-4 space-y-2.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                      Capítulos do seu Mapa PERMA+V ({activeQuestions.length} itens)
                    </p>
                    <ul className="space-y-1.5">
                      {PERMA_ORDER.map((dimKey, idx) => {
                        const meta = PERMA_DIMENSIONS[dimKey];
                        const dimQs = activeQuestions.filter((q) => q.dimension === dimKey);
                        const doneCount = dimQs.filter((q) => answers[q.id] !== undefined).length;
                        const isDone = doneCount === dimQs.length;
                        const isCurrent = currentQuestion?.chapterIndex === idx;
                        return (
                          <li
                            key={dimKey}
                            className={`flex items-center justify-between text-xs px-2.5 py-1.5 rounded-lg ${
                              isCurrent
                                ? "bg-[#FAF7F2] dark:bg-slate-800/80 font-semibold text-[#162033] dark:text-white"
                                : "text-[#4A5568] dark:text-slate-400"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: meta.colorHex }}
                              />
                              <span>
                                {meta.key} · {meta.label}
                              </span>
                            </span>
                            <span className="font-mono text-[11px] tabular-nums">
                              {isDone
                                ? `✓ ${dimQs.length}/${dimQs.length}`
                                : `${doneCount}/${dimQs.length}`}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
                      O que você desbloqueia ao concluir
                    </p>
                    <ul className="space-y-2 text-xs text-[#4A5568] dark:text-slate-300">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong className="text-[#162033] dark:text-white">
                            Dashboard animado PERMA+V
                          </strong>{" "}
                          com radar dos 6 pilares, barras por dimensão e leitura pelo seu nome.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong className="text-[#162033] dark:text-white">
                            Trilha correlacionada aos Módulos e 7 Eixos
                          </strong>{" "}
                          + microplano de 24–48h para aplicar hoje mesmo.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong className="text-[#162033] dark:text-white">
                            Relatório Oficial em PDF
                          </strong>{" "}
                          com a identidade do {INSTITUTE_BRAND.name}.
                        </span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={onOpenConcierge}
                  className="w-full min-h-[44px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Tirar dúvidas agora com a AlegrIA</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Results Dashboard Modal */}
      <PermaResultsModal
        open={resultsModalOpen}
        result={result}
        reducedMotion={lowAnxiety}
        onClose={() => setResultsModalOpen(false)}
        onRetake={handleRetake}
      />
    </section>
  );
}
