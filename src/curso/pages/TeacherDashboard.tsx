import { useState, useEffect } from "react";
import {
  Users,
  BarChart3,
  GraduationCap,
  ArrowLeft,
  TrendingUp,
  Award,
  ShieldCheck,
  BookOpen,
  Building2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import DarkModeToggle from "@/components/DarkModeToggle";
import { useAuth } from "@/curso/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { axes, permaFramework } from "@/curso/data/courseData";
import logoInstituto from "@/curso/assets/logo-instituto.png";

interface AggregatedOverview {
  total_students: number;
  active_students: number;
  avg_completion_pct: number;
  total_xp_earned: number;
}

const TeacherDashboard = () => {
  const { profile } = useAuth();
  const [overview, setOverview] = useState<AggregatedOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const loadAggregated = async () => {
      setLoading(true);
      try {
        const { data } = await supabase.rpc("get_learning_progress_overview");
        if (!mounted) return;
        const row = Array.isArray(data) ? data[0] : data;
        if (row && typeof row === "object") {
          const rec = row as Record<string, unknown>;
          setOverview({
            total_students: Number(rec.total_students ?? rec.total_users ?? 0),
            active_students: Number(rec.active_students ?? rec.active_users ?? 0),
            avg_completion_pct: Math.round(Number(rec.avg_completion_pct ?? rec.completion_rate ?? 0)),
            total_xp_earned: Number(rec.total_xp_earned ?? rec.total_xp ?? 0),
          });
        }
      } catch {
        // Exibe apenas a trilha pedagógica caso a RPC não retorne agregados ainda
      } finally {
        if (mounted) setLoading(false);
      }
    };
    void loadAggregated();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-ui pb-20">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/ciencia-da-felicidade" className="shrink-0">
              <img src={logoInstituto} alt="Instituto Felicidade Para Todos" className="h-8 object-contain" />
            </Link>
            <div className="h-5 w-px bg-border hidden sm:block" />
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3730A3] dark:text-[#818CF8]">
                Painel Docente · 7 Eixos
              </p>
              <h1 className="font-editorial text-base sm:text-lg font-semibold leading-tight truncate">
                Ciência da Felicidade na Escola
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link to="/professores">
              <Button variant="outline" size="sm" className="min-h-[40px] rounded-xl gap-1.5 text-xs font-semibold">
                <BarChart3 className="h-3.5 w-3.5 text-primary" /> Painel Pedagógico
              </Button>
            </Link>
            <Link to="/org">
              <Button variant="outline" size="sm" className="min-h-[40px] rounded-xl gap-1.5 text-xs font-semibold">
                <Building2 className="h-3.5 w-3.5 text-accent" /> Visão da Rede
              </Button>
            </Link>
            <Link to="/ciencia-da-felicidade">
              <Button variant="ghost" size="sm" className="min-h-[40px] rounded-xl gap-1.5 text-xs font-semibold">
                <ArrowLeft className="h-3.5 w-3.5" /> Hub do Curso
              </Button>
            </Link>
            <DarkModeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Banner de Privacidade LGPD */}
        <section className="rounded-2xl border border-accent/30 bg-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="h-10 w-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-semibold">
                Governança LGPD Art. 14 Ativa
              </p>
              <h2 className="font-editorial font-semibold text-xl text-foreground mt-0.5">
                Olá, {profile?.full_name || "Educador(a)"}
              </h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
                Todos os indicadores nesta área respeitam a política de privacidade da plataforma:
                exibimos exclusivamente métricas agregadas de turma, sem exposição nominal de estudantes.
              </p>
            </div>
          </div>
          <Link to="/ciencia-da-felicidade/curso" className="shrink-0">
            <Button className="min-h-[44px] px-5 rounded-xl gap-2 text-xs font-semibold">
              <BookOpen className="h-4 w-4" /> Explorar os 7 Eixos <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </section>

        {/* Indicadores Agregados via RPC oficial */}
        <section aria-label="Indicadores agregados">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">Estudantes na Rede</span>
                <Users className="h-4 w-4 text-primary shrink-0" />
              </div>
              <p className="font-mono text-2xl sm:text-[1.7rem] font-bold tabular-nums text-foreground">
                {loading ? "—" : (overview?.total_students ?? 0).toLocaleString("pt-BR")}
              </p>
              <p className="text-xs text-muted-foreground">Contagem agregada sem dados nominais</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">Estudantes Ativos</span>
                <TrendingUp className="h-4 w-4 text-accent shrink-0" />
              </div>
              <p className="font-mono text-2xl sm:text-[1.7rem] font-bold tabular-nums text-foreground">
                {loading ? "—" : (overview?.active_students ?? 0).toLocaleString("pt-BR")}
              </p>
              <p className="text-xs text-muted-foreground">Participação registrada na plataforma</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">Conclusão Média</span>
                <GraduationCap className="h-4 w-4 text-[#3730A3] dark:text-[#818CF8] shrink-0" />
              </div>
              <p className="font-mono text-2xl sm:text-[1.7rem] font-bold tabular-nums text-foreground">
                {loading ? "—" : `${overview?.avg_completion_pct ?? 0}%`}
              </p>
              <Progress value={overview?.avg_completion_pct ?? 0} className="h-1.5 mt-1" />
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">XP Coletivo</span>
                <Award className="h-4 w-4 text-primary shrink-0" />
              </div>
              <p className="font-mono text-2xl sm:text-[1.7rem] font-bold tabular-nums text-foreground">
                {loading ? "—" : (overview?.total_xp_earned ?? 0).toLocaleString("pt-BR")}
              </p>
              <p className="text-xs text-muted-foreground">Pontos IFT acumulados em práticas</p>
            </div>
          </div>
        </section>

        {/* Mapa Curricular dos 7 Eixos */}
        <section className="space-y-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-foreground">
              Mapa Curricular · 7 Eixos
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Acesse qualquer eixo para preparar encontros em sala, revisar dinâmicas e testar atividades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {axes.map((axis) => (
              <div
                key={axis.id}
                className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4 hover:border-primary/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3730A3] dark:text-[#818CF8]">
                      Eixo 0{axis.number}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {axis.objectives.length} objetivos
                    </span>
                  </div>
                  <h3 className="font-editorial font-semibold text-lg leading-snug text-foreground">
                    {axis.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1.5 line-clamp-3 leading-relaxed">
                    {axis.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-border/70">
                  <Link to={`/ciencia-da-felicidade/eixo-${axis.number}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full min-h-[40px] rounded-xl text-xs font-semibold">
                      Visão Geral
                    </Button>
                  </Link>
                  <Link to={`/ciencia-da-felicidade/eixo-${axis.number}/aprender`} className="flex-1">
                    <Button size="sm" className="w-full min-h-[40px] rounded-xl text-xs font-semibold gap-1">
                      <Sparkles className="h-3.5 w-3.5" /> Abrir Eixo
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Matriz PERMA+V de Referência Docente */}
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-editorial text-xl font-semibold text-foreground mb-1">
            Dimensões PERMA+V na Trilha
          </h2>
          <p className="text-sm text-muted-foreground mb-5">
            Referência científica utilizada nos diagnósticos autoaplicados pelos estudantes ao longo dos 7 eixos.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {permaFramework.map((dim) => (
              <div key={dim.letter} className="rounded-xl border border-border bg-muted/40 p-4">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span
                    className="h-7 w-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-white shrink-0"
                    style={{ backgroundColor: `hsl(${dim.color})` }}
                  >
                    {dim.letter}
                  </span>
                  <span className="font-ui font-semibold text-sm text-foreground">{dim.pt}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{dim.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default TeacherDashboard;
