import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Film,
  Flame,
  FlaskConical,
  GraduationCap,
  Lock,
  LogOut,
  MessageCircle,
  Printer,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import DarkModeToggle from "@/components/DarkModeToggle";
import alegriaStudioAvatar from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";
import { useAuth } from "@/curso/hooks/useAuth";
import {
  CURSO_STORAGE_EVENT,
  getLatestPermaAssessment,
  loadCursoProgress,
} from "@/curso/lib/cursoStorage";
import {
  FPT_DIPLOMA_EVENT,
  formatDiplomaDatePtBr,
  loadEarnedDiplomas,
  type EarnedDiploma,
} from "@/curso/lib/diplomaStorage";
import { axes, permaFramework, levels, badges } from "@/curso/data/courseData";
import { getAxisIcon, PEDAGOGICAL_DYNAMICS } from "@/curso/data/axisEditorialConfig";
import { getModulePetal } from "@/curso/data/axisModulePetals";
import logoInstituto from "@/curso/assets/logo-instituto.png";
import FptDiplomaModal from "@/curso/components/FptDiplomaModal";
import QuestsPanel from "@/curso/components/QuestsPanel";
import SmartResumeCard from "@/curso/components/SmartResumeCard";
import FocusSessionPanel from "@/curso/components/FocusSessionPanel";
import AdaptiveInsightsCard from "@/curso/components/AdaptiveInsightsCard";
import DailyMomentumBar from "@/curso/components/DailyMomentumBar";
import RoleGovernanceBar from "@/curso/components/dashboard/RoleGovernanceBar";
import LearningMemoryPanel from "@/curso/components/dashboard/LearningMemoryPanel";
import { AICoachPanel, PDFReportLibrary } from "@/curso/components/dashboard/CoachAndLibrary";
import NeuroAdaptiveRitual from "@/curso/components/dashboard/NeuroAdaptiveRitual";
import NarrativeQuestEngine from "@/curso/components/learning/NarrativeQuestEngine";
import NeuroFlashSprint from "@/curso/components/learning/NeuroFlashSprint";
import InsightSynthesisLab from "@/curso/components/learning/InsightSynthesisLab";

type CursoDashTab = "hoje" | "eixos" | "perma" | "laboratorio";

const readSavedTab = (): CursoDashTab => {
  try {
    const val = localStorage.getItem("curso-dash-tab-v2");
    if (val === "hoje" || val === "eixos" || val === "perma" || val === "laboratorio") return val;
  } catch {
    // ignore storage errors
  }
  return "hoje";
};

const formationRoutes: Record<number, string> = {
  1: "/ciencia-da-felicidade/eixo-1",
  2: "/ciencia-da-felicidade/eixo-2",
  3: "/ciencia-da-felicidade/eixo-3",
  4: "/ciencia-da-felicidade/eixo-4",
  5: "/ciencia-da-felicidade/eixo-5",
  6: "/ciencia-da-felicidade/eixo-6",
  7: "/ciencia-da-felicidade/eixo-7",
};

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Bom dia";
  if (h < 18) return "Boa tarde";
  return "Boa noite";
};

/* ─── Warm Prism Single-Elevation Tabular KPI Card ─── */
const StatMini = ({
  icon: Icon,
  label,
  value,
  petalHex,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  petalHex: string;
}) => (
  <div className="relative overflow-hidden rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] p-4 sm:p-5 flex flex-col justify-between gap-2.5">
    <span
      aria-hidden="true"
      className="absolute top-0 inset-x-0 h-[3px]"
      style={{ background: `linear-gradient(90deg, ${petalHex} 0%, transparent 100%)` }}
    />
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs font-medium text-[#64748B] dark:text-slate-400">{label}</span>
      <Icon className="h-4 w-4 shrink-0" style={{ color: petalHex }} aria-hidden="true" />
    </div>
    <p className="font-mono text-2xl sm:text-[1.75rem] font-bold tabular-nums tracking-tight text-[#162033] dark:text-white">
      {value}
    </p>
  </div>
);

/* ─── PERMA+V Profile Card ─── */
const PERMARadar = ({ scores }: { scores: { letter: string; value: number; color: string }[] }) => (
  <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043]">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-editorial font-semibold text-lg flex items-center gap-2 text-[#162033] dark:text-white">
        <Target className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" /> Perfil PERMA+V
      </h3>
      <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-slate-400">
        6 dimensões
      </span>
    </div>
    <div className="space-y-3">
      {scores.map((s) => (
        <div key={s.letter} className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 text-white"
            style={{ background: s.color }}
          >
            {s.letter}
          </div>
          <div className="flex-1">
            <div className="h-2 rounded-full bg-[#EFEAE0] dark:bg-[#232B3D] overflow-hidden">
              <div
                className="h-full rounded-full origin-left transition-transform duration-700"
                style={{
                  background: s.color,
                  transform: `scaleX(${Math.max(s.value / 100, s.value > 0 ? 0.04 : 0)})`,
                }}
              />
            </div>
          </div>
          <span className="text-xs font-mono font-bold tabular-nums w-10 text-right text-[#162033] dark:text-white">
            {s.value}%
          </span>
        </div>
      ))}
    </div>
    <p className="mt-4 text-xs text-[#64748B] dark:text-slate-400">
      Complete práticas nas 7 Formações para acompanhar a evolução do seu florescimento.
    </p>
  </div>
);

/* ─── Earned Diplomas Gallery Card (1-Click PDF Print) ─── */
const DiplomasGalleryCard = ({
  diplomas,
  onOpenDiploma,
}: {
  diplomas: EarnedDiploma[];
  onOpenDiploma: (d: EarnedDiploma) => void;
}) => (
  <section
    aria-label="Meus Diplomas do Bem-Estar"
    data-testid="panel-diplomas-gallery"
    className="relative overflow-hidden rounded-2xl bg-[#FAF6EE] dark:bg-[#151C2A] border border-[#E4D7BC] dark:border-[#2A3347] p-5 sm:p-6 space-y-4"
  >
    <div
      aria-hidden="true"
      className="absolute top-0 inset-x-0 h-[3px]"
      style={{
        background:
          "linear-gradient(90deg, #FEA917 0%, #FFBD0C 35%, #00C2CB 70%, #4EAD2B 100%)",
      }}
    />

    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="h-9 w-9 rounded-xl bg-[#FEA917]/18 text-[#9A5B00] dark:text-[#FFBD0C] flex items-center justify-center shrink-0">
          <Award className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-editorial text-lg font-semibold text-[#2C241B] dark:text-white">
            Meus Diplomas do Bem-Estar
          </h3>
          <p className="text-xs text-[#6B5E4E] dark:text-slate-400">
            Baixe em PDF ou imprima sempre que quiser
          </p>
        </div>
      </div>

      <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
        {diplomas.length}
      </span>
    </div>

    {diplomas.length === 0 ? (
      <div className="rounded-xl border border-dashed border-[#D6C296] dark:border-[#323D54] bg-[#FFFDF9] dark:bg-[#101622] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
          Conclua seu primeiro TED em 4 passos rápidos (Assistir · Revisar · Desafio) para
          desbloquear seu primeiro{" "}
          <strong className="text-[#162033] dark:text-white">Diploma do Bem-Estar em PDF</strong>.
        </p>
        <Link
          to="/ciencia-da-felicidade/ted"
          className="min-h-[38px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          <Film className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Conquistar 1º Diploma</span>
        </Link>
      </div>
    ) : (
      <div className="space-y-2.5">
        {diplomas.slice(0, 4).map((d) => (
          <div
            key={d.id}
            className="rounded-xl border border-[#E5DAC2] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#101622] p-3.5 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="font-editorial text-sm font-semibold text-[#162033] dark:text-white truncate">
                {d.themeTitle}
              </p>
              <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                {formatDiplomaDatePtBr(d.issuedAtIso)} · +{d.ftsEarned} FTs
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenDiploma(d)}
              className="min-h-[34px] px-3 rounded-lg bg-[#162033] hover:bg-[#23324D] dark:bg-[#2DD4BF] dark:text-[#08151E] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PDF</span>
            </button>
          </div>
        ))}
      </div>
    )}
  </section>
);

/* ─── Formation Roadmap Card (Warm Prism Single Elevation) ─── */
const FormationRoadmapCard = ({
  axis,
  progress,
  isUnlocked,
}: {
  axis: (typeof axes)[0];
  progress: number;
  isUnlocked: boolean;
}) => {
  const route = formationRoutes[axis.number];
  const AxisIcon = getAxisIcon(axis.number);
  const petal = getModulePetal(axis.number - 1);

  return (
    <div
      className={`relative rounded-2xl border overflow-hidden transition-all flex flex-col justify-between ${
        isUnlocked
          ? "bg-[#FFFDF9] dark:bg-[#151C2A] border-[#E6DFD0] dark:border-[#273043] hover:border-[#0F766E]/50 hover:-translate-y-0.5"
          : "bg-muted/30 border-border/60 opacity-65"
      }`}
    >
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{ backgroundColor: petal.hex }}
      />
      <div className="p-5 space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: petal.hex,
                color: petal.buttonTextHex,
              }}
            >
              <AxisIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Formação 0{axis.number}
                {axis.number === 1 ? " · Introdutória" : ""}
              </span>
              <h4 className="font-editorial font-semibold text-base leading-snug text-[#162033] dark:text-white line-clamp-1">
                {axis.title}
              </h4>
            </div>
          </div>
          {isUnlocked ? (
            <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF] shrink-0">
              {progress > 0 ? `${progress}%` : "Iniciar"}
            </span>
          ) : (
            <Lock className="h-4 w-4 text-muted-foreground shrink-0" />
          )}
        </div>

        <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed line-clamp-2">
          {axis.summary}
        </p>

        {isUnlocked && (
          <div className="space-y-3 pt-1">
            <Progress value={progress} className="h-1.5" />
            <div className="flex items-center justify-between gap-2">
              <Link
                to={route}
                className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#0F766E] dark:hover:text-[#2DD4BF] inline-flex items-center gap-1 transition-colors"
              >
                Ver ementa
              </Link>
              <Link
                to={`${route}/aprender`}
                className="min-h-[36px] px-3.5 rounded-xl bg-[#0F766E]/10 hover:bg-[#0F766E] text-[#0F766E] hover:text-white dark:bg-[#2DD4BF]/12 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF] dark:hover:text-[#08151E] text-xs font-semibold inline-flex items-center gap-1 transition-colors"
              >
                Estudar <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── Achievements Panel ─── */
const AchievementsPanel = ({ earnedBadges }: { earnedBadges: string[] }) => (
  <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043]">
    <h3 className="font-editorial font-semibold text-base mb-4 flex items-center gap-2 text-[#162033] dark:text-white">
      <Trophy className="h-4 w-4 text-[#FEA917]" /> Reconhecimentos
    </h3>
    <div className="grid grid-cols-4 gap-2">
      {badges.slice(0, 8).map((b) => {
        const earned = earnedBadges.includes(b.id);
        return (
          <div
            key={b.id}
            className={`text-center p-2.5 rounded-xl border transition-colors ${
              earned
                ? "bg-[#FEA917]/10 border-[#FEA917]/40"
                : "bg-[#FAF9F5] dark:bg-[#101622] border-[#ECE6DA] dark:border-[#242D3F] opacity-50"
            }`}
            title={b.description}
          >
            <span className="text-xl block">{b.icon}</span>
            <p className="text-[10px] font-medium mt-1 truncate text-[#162033] dark:text-white">
              {b.name}
            </p>
          </div>
        );
      })}
    </div>
  </div>
);

/* ─── Activity Quick Access ─── */
const ActivityQuickAccess = () => (
  <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043]">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-editorial font-semibold text-base flex items-center gap-2 text-[#162033] dark:text-white">
        <Zap className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" /> 10 Dinâmicas Ativas
      </h3>
      <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
        915 FTs/módulo
      </span>
    </div>
    <div className="grid grid-cols-2 gap-2">
      {PEDAGOGICAL_DYNAMICS.slice(0, 6).map((a) => {
        const DynIcon = a.icon;
        return (
          <Link
            key={a.id}
            to={`/ciencia-da-felicidade/eixo-1/aprender?modulo=0&atividade=${a.id}`}
            className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#101622] border border-[#ECE6DA] dark:border-[#242D3F] hover:border-[#0F766E]/45 transition-colors"
          >
            <DynIcon className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate text-[#162033] dark:text-white">
                {a.name}
              </p>
              <p className="font-mono text-[10px] tabular-nums text-[#64748B] dark:text-slate-400">
                +{a.points} FTs
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  </div>
);

/* ─── Weekly Streak ─── */
const WeekStreak = ({ streakDays }: { streakDays: number }) => {
  const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const today = new Date().getDay();
  const adjustedToday = today === 0 ? 6 : today - 1;

  return (
    <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-editorial font-semibold text-base flex items-center gap-2 text-[#162033] dark:text-white">
          <Flame className="h-4 w-4 text-[#FEA917]" /> Ritmo semanal
        </h3>
        <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
          {streakDays} {streakDays === 1 ? "dia" : "dias"}
        </span>
      </div>
      <div className="flex justify-between gap-1.5">
        {days.map((d, i) => {
          const isActive =
            i <= adjustedToday && i >= adjustedToday - Math.min(streakDays, adjustedToday);
          return (
            <div key={d} className="flex-1 text-center">
              <div
                className={`w-9 h-9 mx-auto rounded-xl flex items-center justify-center text-xs font-mono font-bold mb-1 transition-colors ${
                  isActive
                    ? "bg-[#0F766E] text-white"
                    : "bg-[#FAF9F5] dark:bg-[#101622] border border-[#ECE6DA] dark:border-[#242D3F] text-[#64748B]"
                } ${i === adjustedToday ? "ring-2 ring-[#FEA917] ring-offset-2 ring-offset-[#FFFDF9] dark:ring-offset-[#151C2A]" : ""}`}
              >
                {isActive ? "✓" : d.charAt(0)}
              </div>
              <span className="text-[10px] text-[#64748B] dark:text-slate-400">{d}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ─── Main Unified 7 Formações Student Dashboard (120% Warm Prism Upgrade) ─── */
const UserDashboard = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [activityCount, setActivityCount] = useState(0);
  const [permaScores, setPermaScores] = useState<
    { letter: string; value: number; color: string }[]
  >([]);
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);
  const [earnedDiplomas, setEarnedDiplomas] = useState<EarnedDiploma[]>(() =>
    loadEarnedDiplomas(),
  );
  const [selectedDiploma, setSelectedDiploma] = useState<EarnedDiploma | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [activeTab, setActiveTab] = useState<CursoDashTab>(readSavedTab);

  const activeUserId = user?.id || "guest";
  const [guestStats, setGuestStats] = useState(() => loadCursoProgress("guest"));

  const points = user ? profile?.total_points || 0 : guestStats.totalPoints;
  const streak = user ? profile?.streak_days || 0 : guestStats.streakDays;
  const level = useMemo(
    () => levels.find((l) => points >= l.min && points <= l.max) || levels[0],
    [points],
  );
  const levelProgress = useMemo(() => {
    const range = level.max === Infinity ? 10000 : level.max - level.min;
    return Math.min(100, Math.round(((points - level.min) / range) * 100));
  }, [points, level]);

  useEffect(() => {
    const loadData = () => {
      const progress = loadCursoProgress(activeUserId);
      if (!user) setGuestStats(progress);
      setActivityCount(progress.completedActivities.length);

      const latestPerma = getLatestPermaAssessment(activeUserId);
      if (latestPerma) {
        setPermaScores(
          permaFramework.map((d) => ({
            letter: d.letter,
            value: Math.round(
              (latestPerma[
                `${d.letter.toLowerCase()}_score` as keyof typeof latestPerma
              ] as number) || 0,
            ),
            color: d.color,
          })),
        );
      } else {
        setPermaScores(
          permaFramework.map((d) => ({ letter: d.letter, value: 0, color: d.color })),
        );
      }

      setEarnedBadges(progress.earnedBadges);
    };

    const syncDiplomas = () => setEarnedDiplomas(loadEarnedDiplomas());

    loadData();
    syncDiplomas();
    window.addEventListener(CURSO_STORAGE_EVENT, loadData);
    window.addEventListener(FPT_DIPLOMA_EVENT, syncDiplomas);
    return () => {
      window.removeEventListener(CURSO_STORAGE_EVENT, loadData);
      window.removeEventListener(FPT_DIPLOMA_EVENT, syncDiplomas);
    };
  }, [activeUserId, user]);

  const handleTabChange = (next: string) => {
    if (next === "hoje" || next === "eixos" || next === "perma" || next === "laboratorio") {
      setActiveTab(next);
      try {
        localStorage.setItem("curso-dash-tab-v2", next);
      } catch {
        // ignore storage errors
      }
    }
  };

  const firstName = (profile?.full_name || "Estudante").split(" ")[0];

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-slate-100 font-ui pb-20">
      {/* Clean Warm Prism Top Bar */}
      <header className="sticky top-[56px] z-30 h-15 border-b border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9]/95 dark:bg-[#141A26]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/ciencia-da-felicidade" className="shrink-0">
              <img src={logoInstituto} alt="Instituto Felicidade para Todos" className="h-7 object-contain" />
            </Link>
            <div className="h-5 w-px bg-[#DFD7C8] dark:bg-slate-700 hidden sm:block" />
            <div className="hidden sm:block min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                7 Formações em Ciência da Felicidade
              </p>
              <p className="font-editorial text-sm font-semibold truncate text-[#162033] dark:text-white">
                Meu Painel do Estudante
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-3 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] px-3 min-h-[38px]">
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums text-[#162033] dark:text-white">
                <Star className="h-3.5 w-3.5 text-[#FEA917]" />
                {points} <span className="font-normal text-[#64748B]">FTs</span>
              </span>
              <span className="h-3.5 w-px bg-[#DFD7C8] dark:bg-slate-700" aria-hidden />
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums text-[#162033] dark:text-white">
                <Award className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                {earnedDiplomas.length}
              </span>
            </div>

            <DarkModeToggle />

            {/* Profile menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowMenu(!showMenu)}
                aria-label="Menu da conta"
                className="min-w-[38px] min-h-[38px] rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420] flex items-center justify-center text-sm font-bold text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                {firstName.charAt(0)}
              </button>
              <AnimatePresence>
                {showMenu && (
                  <motion.div
                    className="absolute right-0 top-12 w-56 p-2 rounded-xl bg-[#FFFDF9] dark:bg-[#161C29] shadow-lg border border-[#E6DFD0] dark:border-[#2A3347] z-50"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    <div className="px-3 py-2 border-b border-[#ECE6DA] dark:border-[#252E42] mb-1">
                      <p className="font-ui font-semibold text-sm text-[#162033] dark:text-white">
                        {profile?.full_name || firstName}
                      </p>
                      <p className="text-xs text-[#64748B] truncate">
                        {user?.email || "Acesso Aberto · Salvo neste dispositivo"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowMenu(false);
                        navigate(user ? "/alunos" : "/ciencia-do-bem-estar");
                      }}
                      className="w-full min-h-[40px] flex items-center gap-2 px-3 rounded-lg text-xs font-medium hover:bg-[#FAF9F5] dark:hover:bg-slate-800 transition-colors text-left cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-[#0F766E]" /> Trilha Jovens &amp; Escolas
                    </button>
                    {profile?.role &&
                      [
                        "teacher",
                        "gestor_educacional",
                        "coordenador_pedagogico",
                        "administrador",
                      ].includes(profile.role) && (
                        <button
                          type="button"
                          onClick={() => {
                            setShowMenu(false);
                            navigate("/ciencia-da-felicidade/docente");
                          }}
                          className="w-full min-h-[40px] flex items-center gap-2 px-3 rounded-lg text-xs font-medium hover:bg-[#FAF9F5] dark:hover:bg-slate-800 transition-colors text-left cursor-pointer"
                        >
                          <BarChart3 className="h-4 w-4 text-[#0F766E]" /> Painel Docente
                        </button>
                      )}
                    {user ? (
                      <button
                        type="button"
                        onClick={() => {
                          setShowMenu(false);
                          signOut();
                        }}
                        className="w-full min-h-[40px] flex items-center gap-2 px-3 rounded-lg text-xs font-medium hover:bg-rose-500/10 text-rose-600 transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" /> Sair
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setShowMenu(false);
                          navigate("/auth?redirect=/ciencia-da-felicidade/painel");
                        }}
                        className="w-full min-h-[40px] flex items-center gap-2 px-3 rounded-lg text-xs font-semibold hover:bg-[#0F766E]/10 text-[#0F766E] dark:text-[#2DD4BF] transition-colors text-left cursor-pointer"
                      >
                        <GraduationCap className="h-4 w-4" /> Salvar progresso na nuvem
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-6">
        {/* 120% Luminous Warm Prism Welcome Hero Card */}
        <section
          data-testid="student-panel-welcome-card"
          className="relative overflow-hidden rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#151C2A] shadow-[0_18px_44px_-28px_rgba(22,32,51,0.2)]"
        >
          <div
            aria-hidden="true"
            className="h-[3px] w-full"
            style={{
              background:
                "linear-gradient(90deg, #FEA917 0%, #00C2CB 25%, #D71765 50%, #4EAD2B 75%, #FFBD0C 100%)",
            }}
          />

          <div className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-[#E6DFD0] dark:border-[#2A3347] shrink-0 bg-[#FAF9F5]">
                <img
                  src={alegriaStudioAvatar}
                  alt="Sra. AlegrIA — Mentora do Instituto Felicidade para Todos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                  {getGreeting()}, {firstName} · {level.name}
                </p>
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#162033] dark:text-white">
                  Sua Jornada nas 7 Formações da Felicidade
                </h1>
                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                  <div className="w-40 h-2 rounded-full bg-[#EFEAE0] dark:bg-[#232B3D] overflow-hidden">
                    <div
                      className="h-full rounded-full origin-left transition-transform duration-500"
                      style={{
                        transform: `scaleX(${Math.max(levelProgress / 100, 0.05)})`,
                        background:
                          "linear-gradient(90deg, #FEA917 0%, #00C2CB 55%, #4EAD2B 100%)",
                      }}
                    />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-slate-400">
                    {points}/{level.max === Infinity ? "∞" : level.max} FTs ({levelProgress}%)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
              <Link
                to="/ciencia-da-felicidade/eixo-1/aprender?modulo=0&atividade=flashcards"
                className="min-h-[46px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Continuar Formação 01</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/ciencia-da-felicidade/lab?aba=perma"
                className="min-h-[46px] px-4 rounded-xl border border-[#DFD7C8] dark:border-[#2A3347] bg-[#FAF9F5] dark:bg-[#0F1420] hover:bg-[#EFEAE0] dark:hover:bg-slate-800 text-[#162033] dark:text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Target className="h-4 w-4 text-[#FEA917]" />
                <span>Avaliar PERMA+V</span>
              </Link>
            </div>
          </div>
        </section>

        <RoleGovernanceBar />

        {/* Clean 4-Metric Strip (Official FPT Petals) */}
        <section aria-label="Indicadores do estudante" className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <StatMini
            icon={Star}
            label="FTs Reconhecidos"
            value={points.toLocaleString("pt-BR")}
            petalHex="#FEA917"
          />
          <StatMini
            icon={Award}
            label="Diplomas Conquistados"
            value={earnedDiplomas.length}
            petalHex="#00C2CB"
          />
          <StatMini
            icon={CheckCircle2}
            label="Práticas Concluídas"
            value={activityCount}
            petalHex="#4EAD2B"
          />
          <StatMini
            icon={TrendingUp}
            label="Ritmo Atual"
            value={`${streak}d`}
            petalHex="#D71765"
          />
        </section>

        {/* Direct Immersive Ecosystem Shortcuts (Artigos · TEDs · Lab PERMA+V) */}
        <section aria-label="Atalhos imersivos do ecossistema" className="grid md:grid-cols-3 gap-3.5">
          {[
            {
              to: "/ciencia-da-felicidade/artigos",
              icon: FlaskConical,
              title: "8 Artigos Interativos",
              desc: "Atlas Somático, Harvard 85 Anos e Contágio Social",
              petal: "#00C2CB",
            },
            {
              to: "/ciencia-da-felicidade/ted",
              icon: Film,
              title: "Estúdio 45 TEDs · Diplomas",
              desc: "4 passos rápidos com Diploma do Bem-Estar em PDF",
              petal: "#FEA917",
            },
            {
              to: "/ciencia-da-felicidade/lab",
              icon: Compass,
              title: "Lab PERMA+V",
              desc: "9 ferramentas científicas + 36 micro-práticas",
              petal: "#D71765",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] hover:border-[#162033]/25 p-4 flex items-center gap-3.5 transition-all hover:-translate-y-0.5"
              >
                <span
                  className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 bg-[#FAF9F5] dark:bg-[#0F1420] border border-[#ECE6DA] dark:border-[#242D3F]"
                  style={{ color: item.petal }}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-editorial text-sm font-semibold text-[#162033] dark:text-white truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">{item.desc}</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#94A3B8] group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </section>

        {/* 4 Clean Cognitive Tabs */}
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto p-1.5 rounded-2xl bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] gap-1">
            <TabsTrigger value="hoje" className="min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold">
              Hoje &amp; Diplomas
            </TabsTrigger>
            <TabsTrigger value="eixos" className="min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold">
              7 Formações
            </TabsTrigger>
            <TabsTrigger value="perma" className="min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold">
              PERMA+V
            </TabsTrigger>
            <TabsTrigger value="laboratorio" className="min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold">
              Práticas Extras
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: HOJE & DIPLOMAS */}
          <TabsContent value="hoje" className="space-y-6 mt-0">
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-5">
                <DiplomasGalleryCard
                  diplomas={earnedDiplomas}
                  onOpenDiploma={(d) => setSelectedDiploma(d)}
                />
                <SmartResumeCard permaScores={permaScores} />
                <DailyMomentumBar />
                <NeuroAdaptiveRitual userName={firstName} permaScores={permaScores} streak={streak} />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <WeekStreak streakDays={streak} />
                <ActivityQuickAccess />
                <QuestsPanel />
                <FocusSessionPanel />
              </div>
            </div>
          </TabsContent>

          {/* TAB 2: 7 FORMAÇÕES */}
          <TabsContent value="eixos" className="space-y-5 mt-0">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[#0F766E] dark:text-[#2DD4BF]" />
                  Jornada das 7 Formações
                </h2>
                <p className="text-sm text-[#4A5568] dark:text-slate-300 mt-0.5">
                  Comece pela Formação 01 (Introdutória) e avance pelas demais formações científicas.
                </p>
              </div>
              <Link
                to="/ciencia-da-felicidade"
                className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1"
              >
                Ver vitrine completa <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible">
              {axes.map((axis, i) => (
                <div key={axis.id} className="snap-start shrink-0 w-[84vw] sm:w-auto">
                  <FormationRoadmapCard
                    axis={axis}
                    progress={i === 0 ? Math.min(100, Math.round((points / 965) * 100)) : 0}
                    isUnlocked={true}
                  />
                </div>
              ))}
            </div>
          </TabsContent>

          {/* TAB 3: PERMA+V */}
          <TabsContent value="perma" className="space-y-6 mt-0">
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 space-y-5">
                <PERMARadar scores={permaScores} />
                <AdaptiveInsightsCard permaScores={permaScores} />
              </div>
              <div className="lg:col-span-6 space-y-5">
                <AICoachPanel
                  userName={firstName}
                  points={points}
                  streak={streak}
                  permaScores={permaScores}
                  activityCount={activityCount}
                />
                <LearningMemoryPanel />
                <PDFReportLibrary
                  userName={profile?.full_name || firstName}
                  points={points}
                  streak={streak}
                  permaScores={permaScores}
                  activityCount={activityCount}
                />
              </div>
            </div>
          </TabsContent>

          {/* TAB 4: PRÁTICAS EXTRAS */}
          <TabsContent value="laboratorio" className="space-y-6 mt-0">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white">
                Práticas de Fixação &amp; Reconhecimentos
              </h2>
              <p className="text-sm text-[#4A5568] dark:text-slate-300">
                Exercícios complementares de recuperação ativa, síntese e selos da sua jornada.
              </p>
            </div>
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-5">
                <NarrativeQuestEngine />
                <NeuroFlashSprint />
                <InsightSynthesisLab />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <AchievementsPanel earnedBadges={earnedBadges} />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <FptDiplomaModal
        open={Boolean(selectedDiploma)}
        onClose={() => setSelectedDiploma(null)}
        themeTitle={selectedDiploma?.themeTitle || ""}
        speaker={selectedDiploma?.speaker}
        sourceId={selectedDiploma?.sourceId || ""}
        sourceType={selectedDiploma?.sourceType || "ted"}
        ftsEarned={selectedDiploma?.ftsEarned || 25}
        defaultRecipientName={selectedDiploma?.recipientName || profile?.full_name || ""}
        initialEdition={selectedDiploma?.edition || "padrao"}
        issuedAtIso={selectedDiploma?.issuedAtIso}
      />
    </div>
  );
};

export default UserDashboard;
