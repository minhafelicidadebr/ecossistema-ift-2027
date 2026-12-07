import { Link, Outlet, useLocation } from "react-router-dom";
import { ArrowLeft, BookOpen, Compass, Film, FlaskConical, GraduationCap, LayoutDashboard, Microscope, Sparkles } from "lucide-react";
import { AuthProvider, useAuth } from "@/curso/hooks/useAuth";
import ComboMeter from "@/curso/components/ComboMeter";
import ReadingProgressBar from "@/curso/components/ReadingProgressBar";
import CommandPalette from "@/curso/components/CommandPalette";
import DarkModeToggle from "@/components/DarkModeToggle";
import InstituteLogo from "@/components/InstituteLogo";
import AccessibilityMenuButton from "@/curso/components/AccessibilityMenuButton";
import CloudAccountButton from "@/components/CloudAccountButton";

const AREA_LINKS = [
  { to: "/ciencia-da-felicidade", label: "Início", icon: Sparkles, exact: true },
  { to: "/ciencia-da-felicidade#jornada-7-eixos", label: "7 Formações", icon: BookOpen, matchPrefix: "/ciencia-da-felicidade/eixo-" },
  { to: "/ciencia-da-felicidade/artigos", label: "Artigos", icon: Microscope, matchPrefix: "/ciencia-da-felicidade/artigos" },
  { to: "/ciencia-da-felicidade/ted", label: "45 TEDs", icon: Film, matchPrefix: "/ciencia-da-felicidade/ted" },
  { to: "/ciencia-da-felicidade/lab", label: "Lab & PERMA", icon: FlaskConical, matchPrefix: "/ciencia-da-felicidade/lab" },
  { to: "/ciencia-da-felicidade/painel", label: "Painel", icon: LayoutDashboard },
];

function UnifiedAreaBar() {
  const location = useLocation();
  const { user, profile } = useAuth();
  const isEducator = Boolean(
    profile?.roles?.some((r) =>
      ["teacher", "manager", "gestor_educacional", "coordenador_pedagogico", "administrador"].includes(r),
    ),
  );

  return (
    <div
      className="sticky top-0 z-50 border-b border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5]/95 dark:bg-[#0F1420]/95 backdrop-blur-md"
      role="region"
      aria-label="Navegação unificada da área Formação Ciência da Felicidade"
    >
      <div className="ift-prism-bar h-[2.5px] w-full" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 shrink-0">
          <Link
            to={user ? "/inicio" : "/"}
            aria-label="Voltar ao portal Minha Felicidade — Instituto Felicidade para Todos"
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <InstituteLogo size="sm" className="scale-90 origin-left" />
          </Link>
          <span className="h-4 w-px bg-[#D9D0C1] dark:bg-slate-700 hidden xl:block" aria-hidden="true" />
          <span className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
            <Compass className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>7 Formações</span>
          </span>
        </div>

        <nav className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar min-w-0" aria-label="Seções da Formação Ciência da Felicidade">
          {AREA_LINKS.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? location.pathname === item.to
              : location.pathname === item.to ||
                (item.matchPrefix ? location.pathname.startsWith(item.matchPrefix) : false);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? "bg-[#0F766E]/15 dark:bg-[#2DD4BF]/15 text-[#0F766E] dark:text-[#2DD4BF]"
                    : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#EFE9DE] dark:hover:bg-slate-800/70"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="hidden lg:inline">{item.label}</span>
              </Link>
            );
          })}
          {isEducator && (
            <Link
              to="/ciencia-da-felicidade/docente"
              className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                location.pathname === "/ciencia-da-felicidade/docente"
                  ? "bg-[#0F766E]/15 dark:bg-[#2DD4BF]/15 text-[#0F766E] dark:text-[#2DD4BF]"
                  : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#EFE9DE] dark:hover:bg-slate-800/70"
              }`}
              aria-current={location.pathname === "/ciencia-da-felicidade/docente" ? "page" : undefined}
            >
              <GraduationCap className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden lg:inline">Docente</span>
            </Link>
          )}
          <div className="pl-1.5 flex items-center gap-1.5 shrink-0">
            <CloudAccountButton compact />
            <AccessibilityMenuButton compact />
            <DarkModeToggle />
          </div>
        </nav>
      </div>
    </div>
  );
}

export default function CursoAreaLayout() {
  return (
    <AuthProvider>
      <div className="curso-area min-h-screen bg-background text-foreground">
        <ReadingProgressBar />
        <UnifiedAreaBar />
        <ComboMeter />
        <Outlet />
        <CommandPalette />
      </div>
    </AuthProvider>
  );
}
