import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { modules, videoLessons } from "@/data/courseData";
import { parseProfileRoles, type AppRole, type ProfileRolesPayload } from "@/lib/auth-profile";
import RoleAwareAppShell from "@/components/dashboard/RoleAwareAppShell";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import {
  Play,
  Trophy,
  ArrowRight,
  Download,
  Star,
  BarChart3,
  Target,
  Crown,
  Sparkles,
  Flame,
  GraduationCap,
  Compass,
  CheckCircle2,
  FlaskConical,
  Film,
  Wrench,
  Gamepad2,
  Swords,
  Drama,
  Blocks,
  Layers,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSubscription } from "@/hooks/useSubscription";
import { AlegriaHeroCard, AlegriaTag } from "@/components/AlegriaCTA";
import { ALEGRIA_AVATAR_URL } from "@/components/AlegriaAvatar";
import { useNpsTrigger } from "@/hooks/useNpsTrigger";
import NpsSurvey from "@/components/NpsSurvey";
import StreakCalendar from "@/components/StreakCalendar";
import DailyChallenge from "@/components/DailyChallenge";
import { trackEngagement } from "@/lib/engagement";
import Certificate from "@/components/Certificate";
import { useStudentClassEncounters } from "@/hooks/usePedagogicalCycle";
import StudentClassEncounterBanner from "@/components/pedagogical/StudentClassEncounterBanner";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import YouthGamificationSuite from "@/components/youth-academy/YouthGamificationSuite";
import { ClassKudosMuralPanel } from "@/components/kudos/ClassKudosMuralPanel";

type ProgressRecord = Tables<"user_progress">;
type ProfileRecord = Tables<"profiles">;
type DashboardProfilePayload = ProfileRolesPayload & {
  profile?: ProfileRecord | null;
};
type ProgressReport = {
  generatedAt: string;
  student: { name: string };
  summary: {
    totalXp: number;
    completedActivities: number;
    videosWatched: number;
    currentStreak: number;
  };
  modules: { icon: string; number: number; title: string; completed: number; xp: number }[];
};

type StudentTab = "hoje" | "modulos" | "ferramentas" | "gentilezas";

const ACHIEVEMENTS = [
  { id: "first_video", icon: "🎬", title: "Primeira Aula", desc: "Assistiu seu primeiro vídeo", check: (p: ProgressRecord[]) => p.some((x) => x.activity_type === "video" && x.completed) },
  { id: "quiz_master", icon: "🎯", title: "Quiz Master", desc: "Completou 5 quizzes", check: (p: ProgressRecord[]) => p.filter((x) => x.activity_type === "quiz" && x.completed).length >= 5 },
  { id: "xp_100", icon: "⚡", title: "Centelha", desc: "Acumulou 100 XP", check: (p: ProgressRecord[]) => p.reduce((s, x) => s + (x.xp_earned || 0), 0) >= 100 },
  { id: "xp_500", icon: "🔥", title: "Em Chamas", desc: "Acumulou 500 XP", check: (p: ProgressRecord[]) => p.reduce((s, x) => s + (x.xp_earned || 0), 0) >= 500 },
  { id: "all_modules", icon: "🏆", title: "Explorador", desc: "Atividade em todos os módulos", check: (p: ProgressRecord[]) => new Set(p.map((x) => x.module_id)).size >= 5 },
  { id: "poet", icon: "🎭", title: "Poeta", desc: "Completou uma poesia", check: (p: ProgressRecord[]) => p.some((x) => x.activity_type === "poetry" && x.completed) },
  { id: "debater", icon: "⚔️", title: "Debatedor", desc: "Participou de um debate", check: (p: ProgressRecord[]) => p.some((x) => x.activity_type === "debate" && x.completed) },
  {
    id: "streak_3",
    icon: "📅",
    title: "Consistente",
    desc: "3 dias seguidos",
    check: (p: ProgressRecord[]) => {
      const days = [...new Set(p.map((x) => x.created_at?.split("T")[0]))].sort().reverse();
      let s = 0;
      for (let i = 0; i < days.length; i++) {
        const exp = new Date(Date.now() - i * 86400000).toISOString().split("T")[0];
        if (days[i] === exp) s++;
        else break;
      }
      return s >= 3;
    },
  },
];

function getTimeGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Bom dia";
  if (h < 18) return "Boa tarde";
  return "Boa noite";
}

function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    days.push({
      key: d.toISOString().split("T")[0],
      label: d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""),
    });
  }
  return days;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [progress, setProgress] = useState<ProgressRecord[]>([]);
  const [, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showPremiumTour, setShowPremiumTour] = useState(false);
  const [activeTab, setActiveTab] = useState<StudentTab>(() =>
    searchParams.get("tab") === "gentilezas" ? "gentilezas" : "hoje",
  );
  const { toast } = useToast();
  const { plan, isPremium } = useSubscription();
  const { shouldShow: showNps, dismiss: dismissNps } = useNpsTrigger();
  const { encounters: studentEncounters } = useStudentClassEncounters(
    user?.id ?? null,
    Boolean(user?.id),
  );
  const youthAcademy = useYouthAcademy();

  useEffect(() => {
    if (isPremium && !localStorage.getItem("felicidade_premium_tour_seen")) {
      setShowPremiumTour(true);
    }
  }, [isPremium]);

  const dismissPremiumTour = () => {
    localStorage.setItem("felicidade_premium_tour_seen", "1");
    setShowPremiumTour(false);
  };

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!session) {
        navigate("/auth");
        return;
      }
      setUser(session.user);
      const [{ data: profilePayload }, { data: prog }] = await Promise.all([
        supabase.rpc("get_my_profile"),
        supabase.from("user_progress").select("*").eq("user_id", session.user.id),
      ]);
      const profileResult = profilePayload as DashboardProfilePayload | null;
      setProfile(profileResult?.profile ?? null);
      setRoles(parseProfileRoles(profileResult));
      setProgress(prog || []);
      if (!prog || prog.length === 0) {
        const shown = localStorage.getItem("felicidade_welcome_shown");
        if (!shown) {
          setShowWelcome(true);
          localStorage.setItem("felicidade_welcome_shown", "1");
        }
      }
      setLoading(false);
      void trackEngagement("session_start");
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate("/auth");
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const totalXp = progress.reduce((sum, p) => sum + (p.xp_earned || 0), 0);
  const completedActivities = progress.filter((p) => p.completed).length;
  const totalVideos = videoLessons.length;
  const watchedVideos = progress.filter((p) => p.activity_type === "video" && p.completed).length;

  const streak = useMemo(() => {
    const days = [...new Set(progress.map((p) => p.created_at?.split("T")[0]))].sort().reverse();
    let s = 0;
    for (let i = 0; i < days.length; i++) {
      const exp = new Date(Date.now() - i * 86400000).toISOString().split("T")[0];
      if (days[i] === exp) s++;
      else break;
    }
    return s;
  }, [progress]);

  const level = Math.floor(totalXp / 100) + 1;
  const levelProgress = totalXp % 100;
  const earned = ACHIEVEMENTS.filter((a) => a.check(progress));
  const getModuleProgress = (moduleId: string) =>
    progress.filter((p) => p.module_id === moduleId && p.completed).length;

  const nextRecommendedModule = useMemo(() => {
    const found = modules.find((mod) => {
      const modVideos = videoLessons.filter((v) => v.module === mod.id).length;
      const done = progress.filter((p) => p.module_id === mod.id && p.completed).length;
      return done < Math.max(modVideos + 2, 1);
    });
    return found ?? modules[0];
  }, [progress]);

  const weekData = useMemo(() => {
    const days = getLast7Days();
    return days.map((d) => {
      const dayProgress = progress.filter((p) => p.created_at?.split("T")[0] === d.key);
      return {
        ...d,
        xp: dayProgress.reduce((s, p) => s + (p.xp_earned || 0), 0),
        count: dayProgress.length,
      };
    });
  }, [progress]);
  const maxXp = Math.max(...weekData.map((d) => d.xp), 10);

  const handleDownloadReport = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) return;
    try {
      const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-report`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });
      if (!resp.ok) throw new Error("Erro");
      const report = (await resp.json()) as ProgressReport;
      const lines = [
        "═══════════════════════════════════════",
        "  RELATÓRIO DE PROGRESSO — CIÊNCIA DO BEM-ESTAR",
        "  Instituto Felicidade Para Todos",
        "═══════════════════════════════════════",
        "",
        `Olá, ${report.student.name}!`,
        "",
        `Gerado em: ${new Date(report.generatedAt).toLocaleDateString("pt-BR")}`,
        "",
        "─── SEU RESUMO ───",
        `XP Total: ${report.summary.totalXp}`,
        `Atividades: ${report.summary.completedActivities}`,
        `Vídeos: ${report.summary.videosWatched}`,
        `Sequência: ${report.summary.currentStreak} dias`,
        `Nível: ${Math.floor(report.summary.totalXp / 100) + 1}`,
        "",
        "─── MÓDULOS ───",
        ...report.modules.map(
          (m) => `M${m.number} — ${m.title}: ${m.completed} atividades, ${m.xp} XP`,
        ),
        "",
        "─── CONQUISTAS ───",
        ...earned.map((a) => `${a.title} — ${a.desc}`),
        "",
        "═══════════════════════════════════════",
        "Continue sua jornada!",
        "Instituto Felicidade Para Todos",
      ];
      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `relatorio_${profile?.full_name?.replace(/\s+/g, "_") || "aluno"}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      toast({ title: "Relatório baixado!" });
    } catch {
      toast({ title: "Erro ao gerar relatório", variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <RoleAwareAppShell title="Minha jornada" subtitle="Carregando…">
        <DashboardSkeleton variant="page" label="Carregando sua jornada de bem-estar" />
      </RoleAwareAppShell>
    );
  }

  const displayName = profile?.full_name || user?.user_metadata?.full_name || "Estudante";
  const firstName = displayName.split(" ")[0];

  const headerAction = (
    <button
      type="button"
      onClick={handleDownloadReport}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      title="Baixar relatório de progresso"
    >
      <Download className="w-4 h-4 text-primary" aria-hidden="true" />
      <span className="hidden sm:inline">Relatório</span>
    </button>
  );

  return (
    <RoleAwareAppShell
      title="Minha jornada"
      subtitle={`Ciência do Bem-Estar Educacional · ${getTimeGreeting()}, ${firstName}`}
      action={headerAction}
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-6 pb-8"
      >
        {showNps && <NpsSurvey context="general" onDismiss={dismissNps} />}

        {/* Welcome Card for Brand-New Users (P0.0 compliant) */}
        {showWelcome && (
          <div className="rounded-2xl border border-primary/30 bg-card p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
                Bem-vindo(a) ao Minha Felicidade
              </p>
              <h2 className="font-editorial text-2xl font-semibold text-foreground">
                Comece com 5 minutos hoje, no seu ritmo.
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Explore os 5 módulos de Ciência do Bem-Estar Educacional (inspirados no curso mais
                concorrido da história de Yale, em solução brasileira independente) e alterne a
                qualquer momento com os 7 Eixos do Curso Ciência da Felicidade.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setShowWelcome(false);
                  navigate("/module/mentiras");
                }}
                className="min-h-[44px] px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Começar pelo Módulo 1
              </button>
              <button
                type="button"
                onClick={() => setShowWelcome(false)}
                className="min-h-[44px] px-4 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                Explorar painel
              </button>
            </div>
          </div>
        )}

        {/* Single-Focus Solar Hero: "Sua Prática de Hoje (5 min)" + Cross-Program Bridge */}
        <section
          aria-label="Próximo passo recomendado"
          className="rounded-2xl border border-border bg-card p-6 sm:p-7"
        >
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="font-mono font-semibold uppercase tracking-[0.14em] text-accent">
                  Sua prática de hoje · 5 min
                </span>
                <span className="text-border" aria-hidden>
                  ·
                </span>
                <span className="font-mono tabular-nums text-muted-foreground">
                  Nível {level} ({levelProgress}/100 XP)
                </span>
                <span className="text-border" aria-hidden>
                  ·
                </span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums font-semibold text-primary">
                  <Flame className="w-3.5 h-3.5" aria-hidden />
                  {streak} {streak === 1 ? "dia" : "dias"} seguidos
                </span>
              </div>

              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-foreground [text-wrap:balance]">
                {getTimeGreeting()}, {firstName}. Continue o Módulo {nextRecommendedModule.number}:{" "}
                {nextRecommendedModule.title}
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {nextRecommendedModule.subtitle}
              </p>

              {/* Level progress bar */}
              <div className="max-w-md pt-1">
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-primary origin-left transition-transform duration-500"
                    style={{ transform: `scaleX(${Math.max(levelProgress / 100, 0.04)})` }}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => navigate(`/module/${nextRecommendedModule.id}`)}
                className="w-full min-h-[48px] px-5 rounded-xl bg-primary hover:opacity-95 text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity"
              >
                Continuar Módulo {nextRecommendedModule.number}
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/ciencia-da-felicidade/painel"
                className="w-full min-h-[44px] px-4 rounded-xl border border-border bg-muted/40 hover:bg-muted text-foreground text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <GraduationCap className="w-4 h-4 text-[#3730A3] dark:text-[#818CF8]" />
                Ir para meu Painel 7 Eixos
              </Link>
            </div>
          </div>
        </section>

        {/* Single-Elevation KPI Strip (tabular-nums, zero glow blobs) */}
        <section aria-label="Resumo do progresso" className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: Trophy, tone: "text-primary", value: totalXp.toLocaleString("pt-BR"), label: "XP Acumulado" },
            { icon: Target, tone: "text-accent", value: completedActivities.toLocaleString("pt-BR"), label: "Atividades" },
            { icon: Play, tone: "text-[#3730A3] dark:text-[#818CF8]", value: `${watchedVideos}/${totalVideos}`, label: "Aulas Assistidas" },
            { icon: Star, tone: "text-amber-600 dark:text-amber-400", value: `${earned.length}/${ACHIEVEMENTS.length}`, label: "Conquistas" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-4 sm:p-5 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
                <stat.icon className={`w-4 h-4 ${stat.tone} shrink-0`} aria-hidden="true" />
              </div>
              <p className="font-mono text-2xl sm:text-[1.7rem] font-bold tabular-nums tracking-tight text-foreground">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Feature discovery banner for new premium subscribers */}
        {showPremiumTour && (
          <div className="rounded-2xl border border-primary/30 bg-card p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
            <div>
              <p className="font-editorial text-lg font-semibold text-foreground">
                Plano {plan.plan_name} ativo na sua conta
              </p>
              <p className="text-sm text-muted-foreground mt-0.5">
                AlegrIA ampliada, simulador de decisões, arena de debate e certificado digital já
                estão liberados.
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  dismissPremiumTour();
                  navigate("/alegria");
                }}
                className="min-h-[44px] px-4 rounded-xl bg-primary text-primary-foreground text-xs font-semibold"
              >
                Explorar AlegrIA
              </button>
              <button
                type="button"
                onClick={dismissPremiumTour}
                className="min-h-[44px] px-4 rounded-xl border border-border text-xs font-semibold text-foreground hover:bg-muted"
              >
                Depois
              </button>
            </div>
          </div>
        )}

        {/* Encontro pedagógico aberto da turma (Onda 2) */}
        <StudentClassEncounterBanner encounters={studentEncounters} variant="dashboard" />

        {/* Clean 4-Tab Cognitive Switcher */}
        <div
          role="tablist"
          aria-label="Seções do painel do estudante"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl border border-border bg-muted/60"
        >
          {(
            [
              { id: "hoje", label: "Hoje & Ritmo" },
              { id: "modulos", label: "5 Módulos" },
              { id: "gentilezas", label: "Mural de Gentilezas" },
              { id: "ferramentas", label: "Academia & Conquistas" },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-card text-foreground shadow-sm border border-border/80"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: HOJE & RITMO */}
        {activeTab === "hoje" && (
          <div className="space-y-6">
            <DailyChallenge />
            <AlegriaHeroCard />

            <div className="grid lg:grid-cols-2 gap-6 items-start">
              {/* Weekly XP Rhythm */}
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-editorial text-lg font-semibold flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary" /> Ritmo dos últimos 7 dias
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    XP diário
                  </span>
                </div>
                <div className="flex items-end gap-2.5 h-28 pt-2">
                  {weekData.map((d) => (
                    <div key={d.key} className="flex-1 flex flex-col items-center gap-1.5">
                      <span className="font-mono text-[10px] font-semibold tabular-nums text-primary min-h-[14px]">
                        {d.xp > 0 ? `+${d.xp}` : ""}
                      </span>
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-accent to-primary transition-all duration-500"
                        style={{
                          height: `${d.xp > 0 ? Math.max((d.xp / maxXp) * 76, 10) : 6}px`,
                          opacity: d.xp > 0 ? 1 : 0.18,
                        }}
                      />
                      <span className="text-[11px] text-muted-foreground capitalize">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Streak Calendar */}
              <StreakCalendar
                activityDates={progress.map((p) => p.created_at || "")}
                currentStreak={streak}
              />
            </div>

            {/* Quiet Plan Summary Strip */}
            <div className="rounded-2xl border border-border bg-card p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                  {isPremium ? (
                    <Crown className="w-5 h-5 text-primary" />
                  ) : (
                    <Sparkles className="w-5 h-5 text-primary" />
                  )}
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {isPremium ? "Assinatura ativa" : "Conta Gratuita Unificada"}
                  </p>
                  <p className="font-editorial font-semibold text-base text-foreground">
                    {isPremium ? `Plano ${plan.plan_name}` : "Desbloqueie recursos avançados quando quiser"}
                  </p>
                  {isPremium && plan.current_period_end ? (
                    <p className="text-xs text-muted-foreground tabular-nums">
                      Renova em {new Date(plan.current_period_end).toLocaleDateString("pt-BR")}
                      {plan.source === "organization" && plan.org_name ? ` · via ${plan.org_name}` : ""}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      AlegrIA ampliada, simulador, arena de debate e certificado digital.
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate("/subscription")}
                className="min-h-[44px] px-4 rounded-xl border border-border bg-muted/50 hover:bg-muted text-xs font-semibold text-foreground transition-colors whitespace-nowrap"
              >
                {isPremium ? "Gerenciar assinatura" : "Ver planos"}
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: 5 MÓDULOS */}
        {activeTab === "modulos" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-foreground">
                  Trilha dos 5 Módulos · Ciência do Bem-Estar
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Avance no seu ritmo com aulas, quizzes, simuladores e apoio da AlegrIA.
                </p>
              </div>
              <Link
                to="/ciencia-da-felicidade/curso"
                className="text-xs font-semibold text-[#3730A3] dark:text-[#818CF8] hover:underline inline-flex items-center gap-1"
              >
                <Compass className="w-3.5 h-3.5" /> Conhecer também os 7 Eixos
              </Link>
            </div>

            <div className="space-y-3">
              {modules.map((mod) => {
                const modProgress = getModuleProgress(mod.id);
                const modVideos = videoLessons.filter((v) => v.module === mod.id).length;
                const pct = Math.min(Math.round((modProgress / Math.max(modVideos + 4, 1)) * 100), 100);
                return (
                  <div
                    key={mod.id}
                    onClick={() => navigate(`/module/${mod.id}`)}
                    className="group rounded-2xl border border-border bg-card hover:border-primary/50 p-5 transition-colors cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Abrir Módulo ${mod.number}: ${mod.title}`}
                    onKeyDown={(e) => e.key === "Enter" && navigate(`/module/${mod.id}`)}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-2xl mt-0.5 shrink-0" aria-hidden="true">
                        {mod.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-1">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                            Semana {mod.week} · Módulo {mod.number}
                          </span>
                          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                            {mod.duration}
                          </span>
                        </div>
                        <h3 className="font-editorial text-lg font-semibold text-foreground truncate">
                          {mod.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">{mod.subtitle}</p>
                        <div className="mt-3 flex items-center gap-3">
                          <div
                            className="flex-1 h-2 rounded-full bg-muted overflow-hidden"
                            role="progressbar"
                            aria-valuenow={modProgress}
                            aria-valuemax={modVideos + 4}
                          >
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-accent to-primary origin-left transition-transform duration-500"
                              style={{ transform: `scaleX(${Math.max(pct / 100, pct > 0 ? 0.04 : 0)})` }}
                            />
                          </div>
                          <span className="font-mono text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                            {modProgress} atividades · {pct}%
                          </span>
                        </div>
                        <div className="mt-2.5">
                          <AlegriaTag
                            moduleId={mod.id}
                            prompt={`Me explique o módulo "${mod.title}" começando por uma pergunta socrática.`}
                          />
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: FERRAMENTAS & CONQUISTAS */}
        {activeTab === "ferramentas" && (
          <div className="space-y-8">
            {new Set(progress.filter((p) => p.completed).map((p) => p.module_id)).size >= 5 && (
              <Certificate
                studentName={displayName}
                completionDate={new Date().toLocaleDateString("pt-BR")}
                totalXp={totalXp}
                modulesCompleted={5}
              />
            )}

            {/* Unified Academia da Felicidade Mastery Banner */}
            <section className="rounded-2xl bg-card border border-border overflow-hidden">
              <div
                aria-hidden="true"
                className="h-[3px] w-full"
                style={{ background: "linear-gradient(90deg, #D96B16, #F59E0B, #0F766E)" }}
              />
              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4]">
                      Academia da Felicidade · Estatísticas Integradas
                    </p>
                    <h2 className="font-editorial text-2xl font-semibold text-foreground">
                      Seu Ecossistema de Práticas ({youthAcademy.analytics.overallCoveragePercent}% de cobertura)
                    </h2>
                    <p className="text-sm text-muted-foreground max-w-2xl">
                      {youthAcademy.nextBestAction.title} — {youthAcademy.nextBestAction.reason}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <Link
                      to="/academia-felicidade?tab=ferramentas"
                      className="min-h-[44px] px-4 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Wrench className="w-4 h-4" aria-hidden="true" />
                      <span>Abrir 13 Ferramentas</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/academia-felicidade"
                      className="min-h-[44px] px-4 rounded-xl border border-border bg-muted/40 hover:bg-muted text-foreground text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                      <span>Hub Completo</span>
                    </Link>
                  </div>
                </div>

                {/* 4-Station Progress Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {(
                    [
                      { label: "Ferramentas Práticas", icon: Wrench, stat: youthAcademy.analytics.stations.tools, route: "/academia-felicidade?tab=ferramentas" },
                      { label: "GameLabs Científicos", icon: FlaskConical, stat: youthAcademy.analytics.stations.labs, route: "/academia-felicidade?tab=labs" },
                      { label: "Arena PERMA+V", icon: Compass, stat: youthAcademy.analytics.stations.perma, route: "/perma" },
                      { label: "Cinema TED (PT-BR)", icon: Film, stat: youthAcademy.analytics.stations.ted, route: "/perma?view=ted" },
                    ]
                  ).map((st) => {
                    const Icon = st.icon;
                    return (
                      <Link
                        key={st.label}
                        to={st.route}
                        className="rounded-xl bg-muted/40 border border-border hover:border-[#0F766E] p-3.5 space-y-2 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                            <Icon className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                            <span>{st.label}</span>
                          </span>
                          <span className="font-mono text-xs font-bold tabular-nums text-foreground">
                            {st.stat.completed}/{st.stat.total}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#D96B16] to-[#0F766E]"
                            style={{ width: st.stat.completed > 0 ? `${Math.max(st.stat.percent, 8)}%` : "0%" }}
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-foreground">
                    Atalhos Diretos da Academia & Dinâmicas
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Ferramentas práticas, GameLabs, Arena PERMA+V e dinâmicas ativas integradas ao seu XP.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {youthAcademy.state.completedPracticalToolIds.length} ferramentas praticadas
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {[
                  { Icon: Sparkles, title: "Academia da Felicidade", path: "/academia-felicidade", desc: "Hub central unificado", toolId: null },
                  { Icon: Compass, title: "Arena PERMA+V & TEDs", path: "/perma", desc: "6 pilares + 45 TEDs", toolId: null },
                  { Icon: FlaskConical, title: "GameLabs Animados", path: "/artigos-interativos", desc: "8 laboratórios científicos", toolId: null },
                  { Icon: null, title: "AlegrIA", path: "/alegria", desc: "Tutora de bem-estar", toolId: null },
                  { Icon: Target, title: "Quiz Adaptativo", path: "/quiz", desc: "Recuperação ativa", toolId: null },
                  { Icon: Layers, title: "Flashcards", path: "/flashcards", desc: "Repetição espaçada", toolId: null },
                  { Icon: BarChart3, title: "Evidências", path: "/evidence", desc: "Estudos revisados", toolId: null },
                  { Icon: Gamepad2, title: "Simulador", path: "/simulator", desc: "Decisões cotidianas", toolId: null },
                  { Icon: Swords, title: "Arena de Debate", path: "/debate", desc: "Argumentação crítica", toolId: null },
                  { Icon: Drama, title: "Poesia", path: "/poetry", desc: "Expressão criativa", toolId: null },
                  { Icon: Blocks, title: "Co-design", path: "/codesign", desc: "Projetos escolares", toolId: null },
                  { Icon: Crown, title: "Forças VIA", path: "/strengths", desc: "Forças assinatura", toolId: "strengths" },
                ].map((d) => {
                  const done = Boolean(
                    d.toolId && youthAcademy.state.completedPracticalToolIds.includes(d.toolId),
                  );
                  const Icon = d.Icon;
                  return (
                    <button
                      key={d.title}
                      type="button"
                      onClick={() => navigate(d.path)}
                      className="relative min-h-[88px] p-4 rounded-2xl border border-border bg-card hover:border-[#0F766E]/60 transition-colors text-left flex flex-col justify-between"
                      aria-label={`Abrir ${d.title}`}
                    >
                      {done && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 dark:text-emerald-400 absolute top-3 right-3"
                          aria-label="Concluída"
                        />
                      )}
                      {d.title === "AlegrIA" ? (
                        <img
                          src={ALEGRIA_AVATAR_URL}
                          alt=""
                          aria-hidden="true"
                          className="w-8 h-8 rounded-lg object-cover ring-1 ring-primary/30"
                        />
                      ) : Icon ? (
                        <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-[#0F766E] dark:text-[#5EEAD4]">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                      ) : null}
                      <div className="mt-2">
                        <span className="font-ui font-semibold text-sm text-foreground block leading-tight">
                          {d.title}
                        </span>
                        <span className="text-[11px] text-muted-foreground">{d.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-foreground">Conquistas</h2>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {earned.length}/{ACHIEVEMENTS.length} desbloqueadas
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ACHIEVEMENTS.map((a) => {
                  const unlocked = earned.some((e) => e.id === a.id);
                  return (
                    <div
                      key={a.id}
                      className={`p-4 rounded-2xl border text-center transition-colors ${
                        unlocked
                          ? "bg-card border-primary/40"
                          : "bg-muted/40 border-border opacity-55"
                      }`}
                    >
                      <span className="text-2xl block mb-2" aria-hidden="true">
                        {a.icon}
                      </span>
                      <h4 className="font-ui font-semibold text-xs text-foreground">{a.title}</h4>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{a.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Full Ethical Gamification Suite (Levels, Streak Shield, Quests, Badges, PERMA Constellation & FIB/ODS/BNCC Matrix) */}
            <YouthGamificationSuite
              variant="full"
              state={youthAcademy.state}
              levelInfo={youthAcademy.levelInfo}
              unlockedBadges={youthAcademy.unlockedBadges}
              comboMultiplier={youthAcademy.comboMultiplier}
              nextBestAction={youthAcademy.nextBestAction}
              recentLevelUp={youthAcademy.recentLevelUp}
              onDismissLevelUp={youthAcademy.dismissLevelUp}
              onActivateStreakShield={youthAcademy.activateStreakShield}
              onCompleteQuest={youthAcademy.completeQuest}
            />
          </div>
        )}

        {/* TAB 4: MURAL DE GENTILEZAS & RECONHECIMENTOS (KUDOS DA TURMA · LGPD ART. 14) */}
        {activeTab === "gentilezas" && <ClassKudosMuralPanel />}
      </motion.div>
    </RoleAwareAppShell>
  );
}
