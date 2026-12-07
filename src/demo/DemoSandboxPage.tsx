import { FormEvent, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  Flame,
  GraduationCap,
  KeyRound,
  LayoutGrid,
  Lock,
  LogOut,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import alegriaAvatar from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";
import logoIcon from "@/assets/logo-mf-icon.png";
import DarkModeToggle from "@/components/DarkModeToggle";
import { useDemoSandbox } from "./demo-sandbox-core";
import DemoCourseModulesStudio from "./DemoCourseModulesStudio";
import {
  DEMO_PROFILES,
  DEMO_SCHOOL_DATA,
  DEMO_STUDENT_CURSO_DATA,
  DEMO_STUDENT_MF_DATA,
  DEMO_TEACHER_CURSO_DATA,
  DEMO_TEACHER_MF_DATA,
  type DemoProfileId,
} from "./demo-sandbox-data";

function isDemoProfileId(value: string | undefined): value is DemoProfileId {
  return DEMO_PROFILES.some((p) => p.id === value);
}

/* ─── Inline Gate if user opens /demonstracao directly while locked ─── */
function DemoInlineUnlock() {
  const { unlockWithKey } = useDemoSandbox();
  const [keyInput, setKeyInput] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setVerifying(true);
    try {
      const ok = await unlockWithKey(keyInput);
      if (!ok) {
        setErrorMsg("Chave de demonstração não reconhecida. Tente novamente.");
      }
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-knowledge-grid text-[#162033] dark:text-[#F6F2EB] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Voltar ao Portal
          </Link>
          <DarkModeToggle />
        </div>

        <div className="space-y-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" /> Ambiente de Demonstração Fictícia
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight">
            Desbloquear Central dos 5 Perfis
          </h1>
          <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
            Digite a chave de demonstração para experimentar todos os painéis (Estudante, Docente e
            Gestor Escolar) com dados sintéticos seguros.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="inline-demo-key" className="text-xs font-semibold flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[#D96B16]" /> Chave de demonstração
            </label>
            <input
              id="inline-demo-key"
              type="password"
              required
              autoComplete="off"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Digite a chave de acesso"
              className="w-full min-h-[48px] rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#D9D0C1] dark:border-[#2A3347] px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-rose-700 dark:text-rose-400">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={verifying}
            className="w-full min-h-[48px] rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Lock className="w-4 h-4" />
            {verifying ? "Validando..." : "Acessar Central de Demonstração"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ─── Profile 1: Estudante — Ciência do Bem-Estar Educacional + Curso 5 Módulos ─── */
function DemoStudentMfView({ initialTab }: { initialTab?: "hoje" | "modulos" | "ferramentas" }) {
  const [tab, setTab] = useState<"hoje" | "modulos" | "ferramentas">(initialTab ?? "modulos");
  const [practiceDone, setPracticeDone] = useState(false);

  return (
    <div className="space-y-6">
      {/* Single-Focus Top Card */}
      <section className="rounded-2xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-[#2A3347] p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center shadow-xs">
        <div className="lg:col-span-8 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399]">
            Sua prática de hoje · {DEMO_STUDENT_MF_DATA.dailyPractice.duration}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight">
            Módulo {DEMO_STUDENT_MF_DATA.dailyPractice.moduleNumber}:{" "}
            {DEMO_STUDENT_MF_DATA.dailyPractice.title}
          </h2>
          <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl">
            {DEMO_STUDENT_MF_DATA.dailyPractice.action}{" "}
            <span className="text-[#0891B2] dark:text-[#22D3EE] font-medium">
              {DEMO_STUDENT_MF_DATA.dailyPractice.whyItWorks}
            </span>
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => setTab("modulos")}
              className="min-h-[46px] px-5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Abrir Curso & 5 Módulos
            </button>
            <button
              type="button"
              onClick={() => setPracticeDone((v) => !v)}
              className={`min-h-[46px] px-5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                practiceDone
                  ? "bg-[#0891B2] text-white"
                  : "bg-[#F59E0B] hover:bg-[#D97706] text-[#111827]"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {practiceDone ? "Prática registrada hoje (+40 XP)" : "Concluir prática de hoje"}
            </button>
            <Link
              to="/demonstracao/estudante-curso-7-eixos"
              className="min-h-[46px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Ir para o Curso 7 Eixos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E8E1D5] dark:border-[#273043] p-4 flex items-center gap-4">
          <img
            src={alegriaAvatar}
            alt="Mentora AlegrIA"
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#E4DDD0] dark:border-slate-700"
          />
          <div className="space-y-1 min-w-0">
            <p className="font-editorial font-semibold text-base">Guia AlegrIA</p>
            <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
              &ldquo;Clara, você já completou 12 dias seguidos! Quer explorar um exercício de
              atenção plena agora?&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Tabular KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Sequência ativa", value: `${DEMO_STUDENT_MF_DATA.streakDays + (practiceDone ? 1 : 0)} dias`, icon: Flame, tone: "text-[#D96B16]" },
          { label: "Módulos concluídos", value: `${DEMO_STUDENT_MF_DATA.completedModules} / ${DEMO_STUDENT_MF_DATA.totalModules}`, icon: BookOpen, tone: "text-[#0F766E]" },
          { label: "Experiência acumulada", value: `${DEMO_STUDENT_MF_DATA.totalXp + (practiceDone ? 40 : 0)} XP`, icon: Sparkles, tone: "text-[#3730A3]" },
          { label: "Conquistas", value: `${DEMO_STUDENT_MF_DATA.achievements.length} selos`, icon: Award, tone: "text-[#0F766E]" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-4 sm:p-5 space-y-2"
          >
            <div className="flex items-center justify-between text-xs text-[#4A5568] dark:text-slate-400">
              <span>{kpi.label}</span>
              <kpi.icon className={`w-4 h-4 ${kpi.tone}`} />
            </div>
            <p className="font-mono text-2xl font-bold tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* 3 Cognitive Tabs */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="Abas do painel estudante Bem-Estar"
          className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F4EFE6] dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347]"
        >
          {(
            [
              { id: "modulos", label: "Curso & 5 Módulos Interativos" },
              { id: "hoje", label: "Hoje & Ritmo" },
              { id: "ferramentas", label: "Ferramentas & Conquistas" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === item.id
                  ? "bg-[#059669] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "hoje" && (
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-4">
              <h3 className="font-editorial text-xl font-semibold">Ritmo da Semana</h3>
              <div className="grid grid-cols-7 gap-2 text-center">
                {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Hoje"].map((day, idx) => {
                  const done = idx < 6 || practiceDone;
                  return (
                    <div
                      key={day}
                      className={`rounded-xl py-3 border text-xs font-semibold ${
                        done
                          ? "bg-[#0F766E]/10 border-[#0F766E]/35 text-[#0F766E] dark:text-[#2DD4BF]"
                          : "bg-[#FAF7F2] dark:bg-[#121620] border-[#E4DDD0] dark:border-slate-700 text-[#4A5568]"
                      }`}
                    >
                      <span className="block text-[11px]">{day}</span>
                      <span className="font-mono text-sm block mt-1">{done ? "✓" : "·"}</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-[#4A5568] dark:text-slate-400">
                Meta recomendada: 5 minutos por dia, sem pressão, construindo consistência real.
              </p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-3">
              <h3 className="font-editorial text-xl font-semibold">Próximas Dinâmicas Ativas</h3>
              <ul className="divide-y divide-[#EFE7DA] dark:divide-slate-800 text-sm">
                {[
                  { name: "Quiz Adaptativo · Módulo 4", detail: "5 questões rápidas" },
                  { name: "Flashcards de Neuroplasticidade", detail: "Revisão em 3 minutos" },
                  { name: "Simulador de Escolhas", detail: "Cenário: rotina pré-prova" },
                ].map((act) => (
                  <li key={act.name} className="py-3 flex items-center justify-between gap-2">
                    <span className="font-medium">{act.name}</span>
                    <span className="font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF]">{act.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === "modulos" && <DemoCourseModulesStudio />}

        {tab === "ferramentas" && (
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-3">
              <h3 className="font-editorial text-xl font-semibold">Ferramentas Práticas</h3>
              <div className="space-y-2.5">
                {DEMO_STUDENT_MF_DATA.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E8E1D5] dark:border-slate-800 p-3.5 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-semibold">{tool.name}</p>
                      <p className="text-xs text-[#4A5568] dark:text-slate-400">{tool.category}</p>
                    </div>
                    <span className="font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF]">{tool.usage}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-3">
              <h3 className="font-editorial text-xl font-semibold">Conquistas Desbloqueadas</h3>
              <div className="space-y-2.5">
                {DEMO_STUDENT_MF_DATA.achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E8E1D5] dark:border-slate-800 p-3.5 space-y-1"
                  >
                    <p className="text-sm font-semibold flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#D96B16]" /> {ach.title}
                    </p>
                    <p className="text-xs text-[#4A5568] dark:text-slate-400">{ach.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Profile 2: Estudante — Curso Ciência da Felicidade (7 Eixos) ─── */
function DemoStudentCursoView() {
  const [tab, setTab] = useState<"hoje" | "eixos" | "mapa" | "lab">("hoje");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Eixos concluídos", value: `${DEMO_STUDENT_CURSO_DATA.completedAxes} / ${DEMO_STUDENT_CURSO_DATA.totalAxes}` },
          { label: "Índice da Felicidade", value: `${DEMO_STUDENT_CURSO_DATA.happinessIndex}%` },
          { label: "Horas de prática", value: `${DEMO_STUDENT_CURSO_DATA.totalHours}h` },
          { label: "Meta semanal", value: `${DEMO_STUDENT_CURSO_DATA.weeklyGoalPct}%` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-4 sm:p-5 space-y-1.5"
          >
            <p className="text-xs text-[#4A5568] dark:text-slate-400">{kpi.label}</p>
            <p className="font-mono text-2xl font-bold tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div
        role="tablist"
        aria-label="Abas do Curso 7 Eixos"
        className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F4EFE6] dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347]"
      >
        {(
          [
            { id: "hoje", label: "Hoje" },
            { id: "eixos", label: "7 Eixos" },
            { id: "mapa", label: "Mapa da Felicidade (PERMA+V)" },
            { id: "lab", label: "Laboratório" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === item.id
                ? "bg-white dark:bg-[#1F273A] text-[#162033] dark:text-white shadow-sm"
                : "text-[#4A5568] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "hoje" && (
        <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#3730A3] dark:text-[#818CF8]">
              Em andamento · Eixo 04
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
              Natureza, Saúde Integral e Pausas Restauradoras
            </h2>
            <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Você completou 70% deste eixo. Falta apenas registrar sua caminhada de 25 minutos ao
              ar livre para bater a meta científica semanal de 120 minutos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setTab("eixos")}
            className="min-h-[48px] px-6 rounded-xl bg-[#3730A3] hover:bg-[#2E278B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0"
          >
            Ver trilha dos 7 Eixos <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {tab === "eixos" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DEMO_STUDENT_CURSO_DATA.axes.map((axis) => (
            <div
              key={axis.num}
              className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-[#3730A3] dark:text-[#818CF8]">EIXO {axis.num}</span>
                  <span className="text-[#4A5568] dark:text-slate-400">{axis.state}</span>
                </div>
                <h3 className="font-editorial text-lg font-semibold">{axis.title}</h3>
                <p className="text-xs text-[#4A5568] dark:text-slate-400">{axis.focus}</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs tabular-nums">
                  <span>Progresso</span>
                  <span className="font-bold">{axis.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#EFE7DA] dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0F766E] dark:bg-[#2DD4BF]"
                    style={{ width: `${axis.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "mapa" && (
        <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <h3 className="font-editorial text-2xl font-semibold">
              Mapa Científico da Felicidade (6 Pilares da Psicologia Positiva)
            </h3>
            <p className="text-sm text-[#4A5568] dark:text-slate-300">
              Cada barra representa um pilar do modelo PERMA+V traduzido para o cotidiano.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {DEMO_STUDENT_CURSO_DATA.pillars.map((p) => (
              <div
                key={p.letter}
                className="rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E8E1D5] dark:border-slate-800 p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">
                    <span className="font-mono text-[#0F766E] dark:text-[#2DD4BF] mr-1.5">{p.letter} ·</span>
                    {p.name}
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums">{p.score}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#E8E1D5] dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#10B981]"
                    style={{ width: `${p.score}%` }}
                  />
                </div>
                <p className="text-xs text-[#4A5568] dark:text-slate-400">{p.tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "lab" && (
        <div className="grid md:grid-cols-3 gap-4">
          {DEMO_STUDENT_CURSO_DATA.labPractices.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-5 space-y-2"
            >
              <p className="font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF]">{item.axis}</p>
              <h3 className="font-editorial text-lg font-semibold">{item.title}</h3>
              <p className="text-xs text-[#4A5568] dark:text-slate-400">{item.progress}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Profile 3: Professor / Docente — Bem-Estar Educacional ─── */
function DemoTeacherMfView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Estudantes ativos (agregado)", value: `${DEMO_TEACHER_MF_DATA.activeStudentsCount}` },
          { label: "Engajamento médio", value: `${DEMO_TEACHER_MF_DATA.avgEngagementPct}%` },
          { label: "Práticas concluídas", value: `${DEMO_TEACHER_MF_DATA.completedActivities}` },
          { label: "Turmas com proteção LGPD", value: `${DEMO_TEACHER_MF_DATA.suppressedClassesCount} suprimida` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-4 sm:p-5 space-y-1.5"
          >
            <p className="text-xs text-[#4A5568] dark:text-slate-400">{kpi.label}</p>
            <p className="font-mono text-2xl font-bold tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold">Engajamento por Módulo</h2>
          <div className="space-y-4">
            {DEMO_TEACHER_MF_DATA.modulesEngagement.map((m) => (
              <div key={m.module} className="space-y-1.5">
                <div className="flex justify-between text-xs gap-2">
                  <span className="font-semibold">{m.module}</span>
                  <span className="font-mono tabular-nums text-[#4A5568] dark:text-slate-400">
                    {m.activeStudents} alunos · {m.completionPct}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#EFE7DA] dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0F766E] dark:bg-[#2DD4BF]"
                    style={{ width: `${m.completionPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-editorial text-xl font-semibold">Turmas (Privacidade LGPD)</h2>
            <ShieldCheck className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF]" />
          </div>
          <div className="divide-y divide-[#EFE7DA] dark:divide-slate-800">
            {DEMO_TEACHER_MF_DATA.cohorts.map((cohort) => (
              <div key={cohort.name} className="py-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{cohort.name}</p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-400 font-mono tabular-nums">
                    {cohort.participants} estudantes
                  </p>
                </div>
                {cohort.suppressed ? (
                  <span className="font-mono text-xs text-[#D96B16] dark:text-amber-300 font-semibold">
                    Protegido (&lt; limiar)
                  </span>
                ) : (
                  <span className="font-mono text-sm font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    {cohort.completionPct}%
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-[#4A5568] dark:text-slate-400 leading-relaxed pt-1">
            Nenhum dado emocional individual é exibido. Grupos pequenos têm métricas automaticamente
            suprimidas para impedir reidentificação.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Profile 4: Docente — Curso 7 Eixos ─── */
function DemoTeacherCursoView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Turmas no curso", value: `${DEMO_TEACHER_CURSO_DATA.classesCount}` },
          { label: "Participantes", value: `${DEMO_TEACHER_CURSO_DATA.participantsCount}` },
          { label: "Média de eixos", value: `${DEMO_TEACHER_CURSO_DATA.avgAxesCompleted} / 7` },
          { label: "Aprovação das aulas", value: `${DEMO_TEACHER_CURSO_DATA.satisfactionIndex}%` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-4 sm:p-5 space-y-1.5"
          >
            <p className="text-xs text-[#4A5568] dark:text-slate-400">{kpi.label}</p>
            <p className="font-mono text-2xl font-bold tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold">Avanço Médio nos 7 Eixos</h2>
          <div className="space-y-3.5">
            {DEMO_TEACHER_CURSO_DATA.axesAverage.map((item) => (
              <div key={item.axis} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium">{item.axis}</span>
                  <span className="font-mono font-bold tabular-nums">{item.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#EFE7DA] dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#3730A3] dark:bg-[#818CF8]"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold">Roteiros Rápidos de Mediação</h2>
          <div className="space-y-3">
            {DEMO_TEACHER_CURSO_DATA.classroomPrompts.map((prompt) => (
              <div
                key={prompt.title}
                className="rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E8E1D5] dark:border-slate-800 p-4 space-y-1"
              >
                <p className="font-mono text-[11px] font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                  {prompt.axis}
                </p>
                <p className="text-sm font-semibold">{prompt.title}</p>
                <p className="text-xs text-[#4A5568] dark:text-slate-400">{prompt.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Profile 5: Gestor Escolar / Rede ─── */
function DemoSchoolView() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
            {DEMO_SCHOOL_DATA.cycleLabel} · {DEMO_SCHOOL_DATA.city}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
            {DEMO_SCHOOL_DATA.schoolName}
          </h2>
        </div>
        <div className="font-mono text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-[#0F766E]/10 px-3.5 py-2 rounded-xl">
          Clima escolar: {DEMO_SCHOOL_DATA.schoolClimateTrend}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Docentes ativos", value: `${DEMO_SCHOOL_DATA.activeEducators}` },
          { label: "Turmas integradas", value: `${DEMO_SCHOOL_DATA.activeClasses}` },
          { label: "Consentimento LGPD Art. 14", value: `${DEMO_SCHOOL_DATA.guardianConsentRatePct}%` },
          { label: "Adesão semanal", value: `${DEMO_SCHOOL_DATA.weeklyPracticeAdherencePct}%` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-4 sm:p-5 space-y-1.5"
          >
            <p className="text-xs text-[#4A5568] dark:text-slate-400">{kpi.label}</p>
            <p className="font-mono text-2xl font-bold tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#EFE7DA] dark:border-slate-800">
            <h3 className="font-editorial text-xl font-semibold">Panorama Agregado por Turma</h3>
          </div>
          <div className="divide-y divide-[#EFE7DA] dark:divide-slate-800">
            {DEMO_SCHOOL_DATA.classesOverview.map((cls) => (
              <div key={cls.name} className="px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">{cls.name}</p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-400">
                    {cls.educators} docente(s) · {cls.climateLabel}
                  </p>
                </div>
                {cls.suppressed ? (
                  <span className="font-mono text-xs font-semibold text-[#D96B16] dark:text-amber-300">
                    Suprimido (LGPD)
                  </span>
                ) : (
                  <span className="font-mono text-sm font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    {cls.activePct}%
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 space-y-4">
          <h3 className="font-editorial text-xl font-semibold">Governança & Proteção</h3>
          <div className="space-y-3">
            {DEMO_SCHOOL_DATA.governanceChecks.map((check) => (
              <div
                key={check.title}
                className="rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E8E1D5] dark:border-slate-800 p-4 space-y-1"
              >
                <p className="text-sm font-semibold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" />
                  {check.title}
                </p>
                <p className="font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF] pl-6">
                  {check.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page: Central Hub (/demonstracao) + 5 Views (/demonstracao/:perfil) + Floating Switcher ─── */
export default function DemoSandboxPage() {
  const { unlocked, lockSandbox } = useDemoSandbox();
  const { perfil } = useParams<{ perfil?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  if (!unlocked) {
    return <DemoInlineUnlock />;
  }

  const activeProfile = isDemoProfileId(perfil)
    ? DEMO_PROFILES.find((p) => p.id === perfil) ?? null
    : null;

  const abaParam = searchParams.get("aba");
  const studentInitialTab =
    abaParam === "hoje" || abaParam === "modulos" || abaParam === "ferramentas"
      ? abaParam
      : "modulos";

  const handleExit = () => {
    lockSandbox();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white-knowledge-grid text-[#162033] dark:text-[#F6F2EB] font-ui pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-[#111622]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#273043]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/demonstracao"
              className="flex items-center gap-2.5 shrink-0"
            >
              <img src={logoIcon} alt="Minha Felicidade" className="w-7 h-7 object-contain" />
              <span className="font-editorial font-semibold text-base sm:text-lg truncate">
                Central de Demonstração
              </span>
            </Link>
            <span className="hidden md:inline text-xs font-mono text-[#0F766E] dark:text-[#2DD4BF]">
              · Dados 100% Fictícios
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeProfile && (
              <Link
                to="/demonstracao"
                className="min-h-[40px] px-3 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#EFE7DA] dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Todos os 5 Perfis</span>
              </Link>
            )}
            <DarkModeToggle />
            <button
              type="button"
              onClick={handleExit}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#162033] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#121620] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {!activeProfile ? (
          /* CENTRAL DE DEMONSTRAÇÃO (5 PERFIS) */
          <div className="space-y-10">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#059669] dark:text-[#34D399]">
                Modo Demonstração Ativo · 5 Perfis + Módulos Interativos
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight [text-wrap:balance]">
                Escolha um painel ou acesse o Curso Ciência do Bem-Estar para Estudantes.
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Alterne entre o modo claro luminoso e escuro no topo (ícones Sol e Lua) e explore
                tanto os 5 dashboards quanto os 5 módulos completos de aprendizagem com vídeo-aulas,
                quiz e flashcards.
              </p>
            </div>

            {/* Direct Quick-Access Banner to Ciência do Bem-Estar para Estudantes + 5 Learning Modules */}
            <section className="rounded-2xl bg-joy-emerald-pool border border-[#0891B2]/30 dark:border-[#2A3347] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#BE185D] dark:text-[#F472B6]">
                  Acesso Direto · Curso Ciência do Bem-Estar para Estudantes
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white leading-tight">
                  5 Módulos de Aprendizagem Ativa (Aulas, Quiz e Flashcards)
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Experimente todos os módulos reais do curso — de <em>Miswanting</em> e{" "}
                  <em>Adaptação Hedônica</em> aos <em>6 Rewirements</em>, <em>Savoring</em> e{" "}
                  <em>Método WOOP</em> — diretamente no ambiente de demonstração.
                </p>
              </div>
              <Link
                to="/demonstracao/estudante-bem-estar?aba=modulos"
                className="min-h-[50px] px-6 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 shadow-sm transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Abrir Curso & 5 Módulos <ArrowRight className="w-4 h-4" />
              </Link>
            </section>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {DEMO_PROFILES.map((profile, index) => {
                const Icon =
                  profile.id === "gestor-escolar"
                    ? Building2
                    : profile.id.startsWith("docente")
                      ? Users
                      : profile.id === "estudante-curso-7-eixos"
                        ? GraduationCap
                        : Compass;
                return (
                  <article
                    key={profile.id}
                    className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                          0{index + 1}. {profile.program}
                        </span>
                        <Icon className="w-5 h-5 text-[#D96B16] shrink-0" />
                      </div>
                      <div className="space-y-1.5">
                        <h2 className="font-editorial text-xl font-semibold leading-snug">
                          {profile.title}
                        </h2>
                        <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                          {profile.personaName} · {profile.personaRole}
                        </p>
                      </div>
                      <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {profile.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4A5568] dark:text-slate-400 pt-1 border-t border-[#EFE7DA] dark:border-slate-800">
                        {profile.highlights.map((h, i) => (
                          <span key={h}>
                            {h}
                            {i < profile.highlights.length - 1 ? " ·" : ""}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/demonstracao/${profile.id}`}
                      className="w-full min-h-[46px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      Abrir este Dashboard <ArrowRight className="w-4 h-4" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          /* ACTIVE PROFILE VIEW */
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#273043]">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                  {activeProfile.program} · Demonstração Fictícia
                </p>
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight">
                  {activeProfile.title}
                </h1>
                <p className="text-xs text-[#4A5568] dark:text-slate-400">
                  Visualizando como: <strong>{activeProfile.personaName}</strong> ({activeProfile.personaRole})
                </p>
              </div>
              <Link
                to="/"
                className="text-xs font-semibold text-[#D96B16] hover:underline inline-flex items-center gap-1"
              >
                Ver Portal Principal <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {activeProfile.id === "estudante-bem-estar" && (
              <DemoStudentMfView initialTab={studentInitialTab} />
            )}
            {activeProfile.id === "estudante-curso-7-eixos" && <DemoStudentCursoView />}
            {activeProfile.id === "docente-bem-estar" && <DemoTeacherMfView />}
            {activeProfile.id === "docente-curso-7-eixos" && <DemoTeacherCursoView />}
            {activeProfile.id === "gestor-escolar" && <DemoSchoolView />}
          </div>
        )}
      </main>

      {/* Compact Floating Profile Switcher Bar (<= 15% mobile height budget) */}
      <nav
        aria-label="Trocar perfil de demonstração em 1 clique"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl rounded-2xl bg-white/95 dark:bg-[#161C29]/95 backdrop-blur-md border border-[#D9D0C1] dark:border-[#2A3347] shadow-xl p-1.5 safe-bottom"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-thin">
          <Link
            to="/demonstracao"
            className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors ${
              !activeProfile
                ? "bg-[#162033] text-white dark:bg-[#FAF7F2] dark:text-[#121620]"
                : "text-[#4A5568] dark:text-slate-300 hover:bg-[#F4EFE6] dark:hover:bg-slate-800"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Central
          </Link>
          {DEMO_PROFILES.map((p) => {
            const isCurrent = activeProfile?.id === p.id;
            return (
              <Link
                key={p.id}
                to={`/demonstracao/${p.id}`}
                className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold inline-flex items-center shrink-0 whitespace-nowrap transition-colors ${
                  isCurrent
                    ? "bg-[#0F766E] text-white"
                    : "text-[#4A5568] dark:text-slate-300 hover:bg-[#F4EFE6] dark:hover:bg-slate-800"
                }`}
              >
                {p.shortLabel}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
