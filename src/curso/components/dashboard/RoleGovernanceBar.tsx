import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Eye, Users, BarChart3, FileDown, Bell, Heart, BookOpen, Settings, Sparkles, type LucideIcon } from "lucide-react";
import { useAuth } from "@/curso/hooks/useAuth";

type RoleKey = "student" | "teacher" | "coordenador_pedagogico" | "gestor_educacional" | "administrador" | "colaborador" | "familia";

const ROLE_META: Record<RoleKey, { label: string; focus: string; rank: number }> = {
  student: { label: "Estudante", focus: "Sua jornada de florescimento", rank: 1 },
  familia: { label: "Família", focus: "Acompanhamento afetivo, sem ranking", rank: 1 },
  colaborador: { label: "Colaborador", focus: "Bem-estar e cultura positiva", rank: 2 },
  teacher: { label: "Professor", focus: "Engajamento e cuidado da turma", rank: 3 },
  coordenador_pedagogico: { label: "Coordenação", focus: "Aderência curricular por eixo", rank: 4 },
  gestor_educacional: { label: "Gestão", focus: "Clima escolar e indicadores", rank: 5 },
  administrador: { label: "Administrador", focus: "Governança, papéis e segurança", rank: 6 },
};

type Action = { icon: LucideIcon; label: string; to: string; hint: string };
const ACTIONS: Record<RoleKey, Action[]> = {
  student: [
    { icon: BookOpen, label: "Continuar eixo", to: "/ciencia-da-felicidade/curso", hint: "Retome de onde parou" },
    { icon: Sparkles, label: "Laboratório", to: "/ciencia-da-felicidade/lab", hint: "9 ferramentas práticas" },
  ],
  familia: [
    { icon: Heart, label: "Desafios em casa", to: "/ciencia-da-felicidade/lab/missoes", hint: "Missões para fazer juntos" },
    { icon: BookOpen, label: "Conhecer os eixos", to: "/ciencia-da-felicidade/curso", hint: "Entenda o que é estudado" },
  ],
  colaborador: [
    { icon: Heart, label: "Ritual de bem-estar", to: "/ciencia-da-felicidade/lab/respiracao", hint: "2 minutos de pausa" },
    { icon: BookOpen, label: "Trilhas", to: "/ciencia-da-felicidade/curso", hint: "Eixos socioemocionais" },
  ],
  teacher: [
    { icon: Users, label: "Minha turma", to: "/ciencia-da-felicidade/docente", hint: "Engajamento e alertas" },
    { icon: Bell, label: "Alunos em risco", to: "/ciencia-da-felicidade/docente", hint: "Queda de frequência ou bem-estar" },
  ],
  coordenador_pedagogico: [
    { icon: BarChart3, label: "Painel pedagógico", to: "/ciencia-da-felicidade/docente", hint: "Progresso por eixo" },
    { icon: FileDown, label: "Relatórios", to: "/ciencia-da-felicidade/docente", hint: "Exportar evidências" },
  ],
  gestor_educacional: [
    { icon: BarChart3, label: "Indicadores", to: "/ciencia-da-felicidade/docente", hint: "Clima e retenção" },
    { icon: FileDown, label: "Relatório institucional", to: "/ciencia-da-felicidade/docente", hint: "Matriz PERMA+V" },
  ],
  administrador: [
    { icon: Settings, label: "Gerenciar papéis", to: "/ciencia-da-felicidade/docente", hint: "Aprovar solicitações" },
    { icon: ShieldCheck, label: "Auditoria", to: "/ciencia-da-felicidade/docente", hint: "Permissões e acessos" },
  ],
};

const RoleGovernanceBar = () => {
  const { profile } = useAuth();
  const roles = useMemo<RoleKey[]>(() => {
    const raw: string[] = profile?.roles ?? (profile?.role ? [profile.role] : ["student"]);
    const valid = raw.filter((r): r is RoleKey => r in ROLE_META);
    return (valid.length ? valid : (["student"] as RoleKey[])).sort((a, b) => ROLE_META[b].rank - ROLE_META[a].rank);
  }, [profile]);

  const primary = roles[0];
  const canPreview = ROLE_META[primary].rank >= 3;
  const [view, setView] = useState<RoleKey>(primary);
  const active = roles.includes(view) || (canPreview && view === "student") ? view : primary;
  const meta = ROLE_META[active];
  const options: RoleKey[] = canPreview && !roles.includes("student") ? [...roles, "student"] : roles;

  return (
    <motion.section
      aria-label="Governança do seu perfil"
      className="rounded-2xl border border-border bg-card/80 backdrop-blur shadow-card p-4 md:p-5"
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <ShieldCheck className="h-5 w-5" aria-hidden />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-heading">Perfil ativo</p>
            <p className="font-display font-bold leading-tight">{meta.label}</p>
            <p className="text-xs text-muted-foreground truncate">{meta.focus}</p>
          </div>
        </div>

        {options.length > 1 && (
          <div role="tablist" aria-label="Ver painel como" className="flex flex-wrap gap-1.5">
            {options.map((r) => (
              <button
                key={r} role="tab" aria-selected={active === r} onClick={() => setView(r)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-heading border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active === r ? "bg-primary text-primary-foreground border-primary" : "bg-muted/50 text-foreground border-border hover:bg-muted"}`}
              >
                {r === "student" && !roles.includes("student") && <Eye className="h-3 w-3" aria-hidden />}
                {ROLE_META[r].label}
              </button>
            ))}
          </div>
        )}

        <div className="md:ml-auto grid grid-cols-2 gap-2 w-full md:w-auto">
          <AnimatePresence mode="wait">
            {ACTIONS[active].map((a) => (
              <motion.div key={active + a.label} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <Link to={a.to} className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <a.icon className="h-4 w-4 text-primary shrink-0" aria-hidden />
                  <span className="min-w-0">
                    <span className="block text-sm font-heading font-semibold truncate">{a.label}</span>
                    <span className="block text-[11px] text-muted-foreground truncate">{a.hint}</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      {active === "student" && !roles.includes("student") && (
        <p className="mt-3 text-xs text-muted-foreground flex items-center gap-1"><Eye className="h-3 w-3" aria-hidden /> Modo de visualização: você está vendo o painel como um estudante veria. Seus acessos não mudam.</p>
      )}
    </motion.section>
  );
};

export default RoleGovernanceBar;
