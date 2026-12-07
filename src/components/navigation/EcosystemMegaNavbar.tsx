import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  Compass,
  FlaskConical,
  Globe2,
  GraduationCap,
  Heart,
  HeartHandshake,
  Landmark,
  Menu,
  School,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { PartnerEducationModal } from "@/components/provinha/PartnerEducationModal";

type OpenMenuKey = "solucoes" | "perfis" | "instituto" | null;

interface SolutionMenuItem {
  readonly to: string;
  readonly label: string;
  readonly desc: string;
  readonly instruments?: readonly string[];
  readonly icon: typeof BarChart3;
}

interface SolutionPillarColumn {
  readonly pillar: string;
  readonly subtitle: string;
  readonly accentHex: string;
  readonly items: readonly SolutionMenuItem[];
}

const SOLUTION_PILLARS: readonly SolutionPillarColumn[] = [
  {
    pillar: "Mensurar",
    subtitle: "Evidência & Diagnóstico",
    accentHex: "#00B4D8",
    items: [
      {
        to: "/perma",
        label: "Diagnósticos de Bem-Estar",
        desc: "Instrumentos científicos validados para pessoas, escolas e empresas:",
        instruments: ["FIB-T", "PERMA+V", "COPSOQ (Copenhague)", "Forças VIA"],
        icon: BarChart3,
      },
      {
        to: "/provinha-da-alegria",
        label: "Provinha da Alegria (40 módulos)",
        desc: "Avaliações leves, Diplominha 300 DPI e Roleta 3D",
        icon: Award,
      },
      {
        to: "/governanca-matriz",
        label: "Governança & Matriz Científica",
        desc: "FIB, PERMA+V, BNCC, ISO 37120 e 17 ODS",
        icon: ShieldCheck,
      },
    ],
  },
  {
    pillar: "Educar",
    subtitle: "Formações & Professores",
    accentHex: "#4EAD2B",
    items: [
      {
        to: "/ciencia-da-felicidade",
        label: "Formação Ciência da Felicidade",
        desc: "7 Eixos formativos para educadores e lideranças",
        icon: BookOpen,
      },
      {
        to: "/ciencia-do-bem-estar",
        label: "Ciência do Bem-Estar (Jovens)",
        desc: "5 módulos cinematográficos para adolescentes",
        icon: GraduationCap,
      },
      {
        to: "/estudio-educador-ia",
        label: "Estúdio Educador com IA",
        desc: "Planos de aula, jogos e roteiros alinhados à BNCC",
        icon: Sparkles,
      },
    ],
  },
  {
    pillar: "Transformar",
    subtitle: "Escolas, Empresas & Cidades",
    accentHex: "#FFBD0C",
    items: [
      {
        to: "/escolas#cenarios",
        label: "Proposta 5 Escolas Piloto 2027",
        desc: "Ecossistema integrado para alunos, docentes e gestão",
        icon: School,
      },
      {
        to: "/playbook-nr1",
        label: "NR-1 · Riscos Psicossociais",
        desc: "Gestão GRO/PGR e formações em bem-estar no trabalho",
        icon: Briefcase,
      },
      {
        to: "/cidade-feliz-studio",
        label: "Cidades & Governo",
        desc: "Desenvolvimento sustentável com bem-estar social (FIB e 17 ODS)",
        icon: Landmark,
      },
    ],
  },
  {
    pillar: "Evoluir & Lab",
    subtitle: "Comunidade & Destaques",
    accentHex: "#D71765",
    items: [
      {
        to: "/#projetos",
        label: "Destaques · VitalOS & Game da Felicidade",
        desc: "Plataformas vivas de engajamento escolar, familiar e corporativo",
        icon: Sparkles,
      },
      {
        to: "/mural-gentilezas",
        label: "Mural de Gentilezas (Kudos)",
        desc: "Reconhecimentos entre turmas com proteção LGPD",
        icon: Heart,
      },
      {
        to: "/familia",
        label: "Portal da Família",
        desc: "Vídeos TED, poemas e guias de conversa em casa",
        icon: Users,
      },
      {
        to: "/academia-felicidade",
        label: "Lab & Academia de Experimentos",
        desc: "Dinâmicas práticas, simulador e desafios de 21 dias",
        icon: FlaskConical,
      },
    ],
  },
];

const AUDIENCE_LINKS = [
  {
    to: "/escolas#cenarios",
    label: "Escolas & Educadores",
    desc: "Formações ancoradas na Ciência da Felicidade e BNCC que elevam aprendizado, clima escolar e proteção docente.",
    icon: School,
    color: "#00B4D8",
  },
  {
    to: "/familia",
    label: "Famílias & Responsáveis",
    desc: "Vídeos TED comentados, poemas das aulas e guias práticos que fortalecem vínculos e diálogos saudáveis em casa.",
    icon: Users,
    color: "#D71765",
  },
  {
    to: "/ciencia-do-bem-estar",
    label: "Jovens & Adolescentes",
    desc: "Formação em Ciência do Bem-Estar com 5 módulos práticos para desenvolver foco, equilíbrio emocional e relações positivas.",
    icon: GraduationCap,
    color: "#4EAD2B",
  },
  {
    to: "/playbook-nr1",
    label: "Empresas & RH (NR-1)",
    desc: "NR-1 Gestão de Riscos Psicossociais e formações em bem-estar no trabalho com Ciência da Felicidade.",
    icon: Building2,
    color: "#F59E0B",
  },
  {
    to: "/cidade-feliz-studio",
    label: "Cidades, Governos & ONGs",
    desc: "Desenvolvimento sustentável com bem-estar social: políticas territoriais orientadas por FIB, 17 ODS e ISO 37120.",
    icon: Globe2,
    color: "#0B6E75",
  },
] as const;

const INSTITUTE_ECOSYSTEM_NETWORKS = [
  { name: "Coalizão pelo Impacto", detail: "Ecossistema nacional de negócios de impacto" },
  { name: "Rede Amigos do Bem", detail: "Aliança solidária de transformação social" },
  { name: "Rede de Pesquisa da Felicidade (RPCF)", detail: "Pesquisa científica e evidências em bem-estar" },
  { name: "Transforma DF", detail: "Mobilização cívica e voluntariado no Distrito Federal" },
] as const;

export default function EcosystemMegaNavbar() {
  const [openMenu, setOpenMenu] = useState<OpenMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<OpenMenuKey>("solucoes");
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const toggleMenu = (key: Exclude<OpenMenuKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        ref={navRef}
        data-testid="ecosystem-mega-navbar"
        className="sticky top-0 z-40 h-16 bg-[#FAF9F5]/95 dark:bg-[#111622]/95 backdrop-blur-md border-b border-[#E8E2D5] dark:border-[#242D3F]"
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Zona 1: Marca Oficial */}
          <Link
            to="/"
            onClick={() => setOpenMenu(null)}
            aria-label="Instituto Felicidade para Todos — Página Inicial"
            className="inline-flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] rounded-lg"
          >
            <InstituteLogo size="sm" />
          </Link>

          {/* Zona 2: Navegação Matricial Unicórnio (Desktop) */}
          <nav
            aria-label="Navegação principal do ecossistema"
            className="hidden lg:flex items-center gap-1"
          >
            {/* Dropdown 1: Soluções (Mensurar · Educar · Transformar · Evoluir) */}
            <button
              type="button"
              data-testid="nav-trigger-solucoes"
              aria-expanded={openMenu === "solucoes"}
              onClick={() => toggleMenu("solucoes")}
              className={`min-h-[40px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                openMenu === "solucoes"
                  ? "bg-[#EFFCFC] text-[#0B6E75] dark:bg-teal-950/40 dark:text-[#2DD4BF]"
                  : "text-[#334155] dark:text-slate-200 hover:bg-[#EFEAE0] dark:hover:bg-slate-800/70"
              }`}
            >
              <span>Soluções</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openMenu === "solucoes" ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {/* Dropdown 2: Para Quem */}
            <button
              type="button"
              data-testid="nav-trigger-perfis"
              aria-expanded={openMenu === "perfis"}
              onClick={() => toggleMenu("perfis")}
              className={`min-h-[40px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                openMenu === "perfis"
                  ? "bg-[#EFFCFC] text-[#0B6E75] dark:bg-teal-950/40 dark:text-[#2DD4BF]"
                  : "text-[#334155] dark:text-slate-200 hover:bg-[#EFEAE0] dark:hover:bg-slate-800/70"
              }`}
            >
              <span>Para Quem</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openMenu === "perfis" ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {/* Link direto de alto valor: Proposta 5 Escolas Piloto */}
            <Link
              to="/escolas#cenarios"
              data-testid="nav-link-escolas"
              onClick={() => setOpenMenu(null)}
              className="min-h-[40px] px-3.5 rounded-xl text-sm font-semibold text-[#334155] dark:text-slate-200 hover:bg-[#EFEAE0] dark:hover:bg-slate-800/70 inline-flex items-center transition-colors whitespace-nowrap"
            >
              Escolas Piloto 2027
            </Link>

            {/* Dropdown 3: O Instituto */}
            <button
              type="button"
              data-testid="nav-trigger-instituto"
              aria-expanded={openMenu === "instituto"}
              onClick={() => toggleMenu("instituto")}
              className={`min-h-[40px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                openMenu === "instituto"
                  ? "bg-[#EFFCFC] text-[#0B6E75] dark:bg-teal-950/40 dark:text-[#2DD4BF]"
                  : "text-[#334155] dark:text-slate-200 hover:bg-[#EFEAE0] dark:hover:bg-slate-800/70"
              }`}
            >
              <span>O Instituto</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openMenu === "instituto" ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          </nav>

          {/* Zona 3: Parceiro + AlegrIA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="nav-partner-btn"
              onClick={() => {
                setOpenMenu(null);
                setPartnerModalOpen(true);
              }}
              className="hidden md:inline-flex min-h-[40px] px-3.5 rounded-xl border border-[#0B6E75]/30 bg-white dark:bg-slate-900 hover:bg-[#EFFCFC] dark:hover:bg-teal-950/30 text-[#0B6E75] dark:text-[#2DD4BF] text-xs font-bold items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-[#D71765]" aria-hidden="true" />
              <span>Quero ser Parceiro</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                openGlobalAlegriaChat({
                  prompt:
                    "Olá Sra. AlegrIA! Quero descobrir qual trilha gratuita da Ciência da Felicidade mais combina comigo hoje.",
                });
              }}
              className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#0B6E75] to-[#009BB5] hover:opacity-95 text-white text-xs font-bold items-center justify-center gap-1.5 transition-opacity whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden="true" />
              <span>Falar com a AlegrIA</span>
            </button>

            <button
              type="button"
              data-testid="nav-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#162033] dark:text-slate-100 hover:bg-[#EFEAE0] dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Painel Flutuante Desktop (Mega-Menu Matricial) */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              data-testid={`mega-menu-panel-${openMenu}`}
              className="hidden lg:block absolute inset-x-0 top-16 z-50 border-b border-[#E5DAC5] dark:border-slate-800 bg-[#FFFDF8] dark:bg-[#111827] shadow-[0_28px_64px_-24px_rgba(15,23,42,0.22)]"
            >
              {/* Filete Solar Superior */}
              <div
                className="h-[2px] w-full"
                style={{
                  background:
                    "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 54%, #FEA917 76%, #D71765 100%)",
                }}
              />

              <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
                {openMenu === "solucoes" && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4 border-b border-[#EFE8DA] dark:border-slate-800 pb-3">
                      <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                        Mapa do Ecossistema · Ciclo Mensurar · Educar · Transformar · Evoluir
                      </p>
                      <Link
                        to="/provinha-da-alegria"
                        onClick={() => setOpenMenu(null)}
                        className="text-xs font-bold text-[#D71765] hover:underline"
                      >
                        Ver todas as 40 Provinhas da Alegria →
                      </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-5">
                      {SOLUTION_PILLARS.map((col) => (
                        <div key={col.pillar} className="space-y-3">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: col.accentHex }}
                            />
                            <div>
                              <p className="text-xs font-extrabold uppercase tracking-wider text-[#162033] dark:text-white">
                                {col.pillar}
                              </p>
                              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                                {col.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            {col.items.map((item) => {
                              const Icon = item.icon;
                              return (
                                <Link
                                  key={item.to}
                                  to={item.to}
                                  onClick={() => setOpenMenu(null)}
                                  className="group flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-[#FAF6EC] dark:hover:bg-slate-800/70 transition-colors"
                                >
                                  <span
                                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-white dark:bg-slate-900 border border-[#EAE2D1] dark:border-slate-700 group-hover:scale-105 transition-transform"
                                    style={{ color: col.accentHex }}
                                  >
                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold text-[#162033] dark:text-white group-hover:text-[#0B6E75] dark:group-hover:text-[#2DD4BF] transition-colors">
                                      {item.label}
                                    </p>
                                    <p className="text-[11px] text-[#5B6475] dark:text-slate-400 leading-snug mt-0.5">
                                      {item.desc}
                                    </p>
                                    {item.instruments && item.instruments.length > 0 && (
                                      <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                                        {item.instruments.map((inst) => (
                                          <li
                                            key={inst}
                                            className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#0B6E75] dark:text-[#2DD4BF] leading-tight whitespace-nowrap"
                                          >
                                            <span
                                              className="w-1 h-1 rounded-full shrink-0"
                                              style={{ backgroundColor: col.accentHex }}
                                              aria-hidden="true"
                                            />
                                            <span>{inst}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {openMenu === "perfis" && (
                  <div className="grid grid-cols-5 gap-3.5">
                    {AUDIENCE_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setOpenMenu(null)}
                          className="group rounded-2xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-[#00B4D8] p-4 space-y-2 transition-all"
                        >
                          <span
                            className="w-9 h-9 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${item.color}18`, color: item.color }}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <p className="text-sm font-bold text-[#162033] dark:text-white group-hover:text-[#0B6E75] transition-colors">
                            {item.label}
                          </p>
                          <p className="text-xs text-[#5B6475] dark:text-slate-400 leading-snug">
                            {item.desc}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                )}

                {openMenu === "instituto" && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-12 gap-6 items-stretch">
                      <div className="col-span-7 grid grid-cols-2 gap-3.5">
                        <Link
                          to="/proposito-metodologico#sobre-nos"
                          onClick={() => setOpenMenu(null)}
                          className="rounded-2xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-[#00B4D8] p-4 space-y-1.5 transition-colors"
                        >
                          <Compass className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                          <p className="text-sm font-bold text-[#162033] dark:text-white">
                            Sobre Nós, Números &amp; Redes
                          </p>
                          <p className="text-xs text-[#5B6475] dark:text-slate-400 leading-snug">
                            Conheça a missão, nossos indicadores e os ecossistemas parceiros que integramos.
                          </p>
                        </Link>

                        <Link
                          to="/proposito-metodologico"
                          onClick={() => setOpenMenu(null)}
                          className="rounded-2xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-[#4EAD2B] p-4 space-y-1.5 transition-colors"
                        >
                          <BookOpen className="w-4 h-4 text-[#4EAD2B]" aria-hidden="true" />
                          <p className="text-sm font-bold text-[#162033] dark:text-white">
                            Manifesto &amp; Metodologia Floral
                          </p>
                          <p className="text-xs text-[#5B6475] dark:text-slate-400 leading-snug">
                            A virada dos 40% treináveis, evidências científicas e governança ética.
                          </p>
                        </Link>

                        <Link
                          to="/#projetos"
                          onClick={() => setOpenMenu(null)}
                          className="rounded-2xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-[#D71765] p-4 space-y-1.5 transition-colors"
                        >
                          <Sparkles className="w-4 h-4 text-[#D71765]" aria-hidden="true" />
                          <p className="text-sm font-bold text-[#162033] dark:text-white">
                            Destaques · VitalOS &amp; Game da Felicidade
                          </p>
                          <p className="text-xs text-[#5B6475] dark:text-slate-400 leading-snug">
                            Conheça as plataformas interativas de bem-estar para escolas, famílias e empresas.
                          </p>
                        </Link>

                        <Link
                          to="/governanca-matriz"
                          onClick={() => setOpenMenu(null)}
                          className="rounded-2xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-[#FFBD0C] p-4 space-y-1.5 transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                          <p className="text-sm font-bold text-[#162033] dark:text-white">
                            Matriz Científica &amp; LGPD
                          </p>
                          <p className="text-xs text-[#5B6475] dark:text-slate-400 leading-snug">
                            Instrumentos validados (FIB-T, PERMA+V, COPSOQ, VIA) e proteção Art. 14.
                          </p>
                        </Link>
                      </div>

                      <div className="col-span-5 rounded-2xl border border-[#E6D5A9] dark:border-amber-800/40 bg-gradient-to-br from-[#FFFDF8] via-[#FEF9EC] to-[#EFFCFC] dark:from-[#162033] dark:to-[#10252C] p-5 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#D71765]">
                            Reconhecimentos · Parceiros da Educação
                          </p>
                          <h3 className="font-editorial text-lg font-bold text-[#162033] dark:text-white leading-snug">
                            Ajude a democratizar a Ciência da Felicidade até alcançar 100% de gratuidade
                          </h3>
                          <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                            Empresas, escolas, livrarias e institutos apoiam benefícios educativos na
                            Roleta e no Diplominha com transparência total.
                          </p>
                        </div>
                        <div className="space-y-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              setPartnerModalOpen(true);
                            }}
                            className="w-full min-h-[42px] px-4 rounded-xl bg-gradient-to-r from-[#0B6E75] via-[#009BB5] to-[#D71765] hover:opacity-95 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                          >
                            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                            <span>Quero ser Parceiro da Educação →</span>
                          </button>
                          <Link
                            to="/auth"
                            onClick={() => setOpenMenu(null)}
                            className="block text-center text-[11px] font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline"
                          >
                            Acessar Minha Conta (Estudantes, Famílias e Educadores) →
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Ecossistemas & Redes que o Instituto Integra */}
                    <div className="border-t border-[#EFE8DA] dark:border-slate-800 pt-4">
                      <div className="flex items-center justify-between gap-4 mb-2.5">
                        <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                          Ecossistemas &amp; Redes que o Instituto Integra
                        </p>
                        <Link
                          to="/proposito-metodologico#sobre-nos"
                          onClick={() => setOpenMenu(null)}
                          className="text-[11px] font-bold text-[#5B6475] dark:text-slate-400 hover:text-[#0B6E75] transition-colors"
                        >
                          Ver atuação em rede →
                        </Link>
                      </div>
                      <div className="grid grid-cols-4 gap-3">
                        {INSTITUTE_ECOSYSTEM_NETWORKS.map((net, idx) => {
                          const dotColors = ["#00B4D8", "#4EAD2B", "#D97706", "#D71765"];
                          return (
                            <Link
                              key={net.name}
                              to="/proposito-metodologico#sobre-nos"
                              onClick={() => setOpenMenu(null)}
                              className="rounded-xl border border-[#EFE8DA] dark:border-slate-800 bg-[#FAF8F2]/80 dark:bg-slate-900/50 hover:border-[#00B4D8] px-3 py-2.5 transition-colors"
                            >
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ backgroundColor: dotColors[idx % dotColors.length] }}
                                  aria-hidden="true"
                                />
                                <p className="text-xs font-bold text-[#162033] dark:text-white leading-tight">
                                  {net.name}
                                </p>
                              </div>
                              <p className="text-[11px] text-[#5B6475] dark:text-slate-400 leading-snug mt-1">
                                {net.detail}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gaveta Mobile Responsiva Completa (Sanfonada) */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#FFFDF8] dark:bg-[#131A29] border-b border-[#E8E2D5] dark:border-[#242D3F] px-4 py-4 max-h-[82vh] overflow-y-auto space-y-3 shadow-xl">
            {/* Acordeão Soluções */}
            <div className="rounded-2xl border border-[#EAE2D1] dark:border-slate-800 overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === "solucoes" ? null : "solucoes"))
                }
                className="w-full min-h-[46px] px-4 flex items-center justify-between text-sm font-bold text-[#162033] dark:text-white bg-white dark:bg-slate-900"
              >
                <span>Soluções (Mensurar · Educar · Transformar · Evoluir)</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileSection === "solucoes" ? "rotate-180" : ""}`}
                />
              </button>
              {mobileSection === "solucoes" && (
                <div className="p-3 space-y-3 bg-[#FAF8F2] dark:bg-slate-950/50">
                  {SOLUTION_PILLARS.map((pillar) => (
                    <div key={pillar.pillar} className="space-y-1">
                      <p
                        className="font-mono text-[10px] font-extrabold uppercase tracking-wider px-2"
                        style={{ color: pillar.accentHex }}
                      >
                        {pillar.pillar}
                      </p>
                      {pillar.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center min-h-[40px] px-2.5 rounded-lg text-xs font-semibold text-[#162033] dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Links Rápidos Mobile */}
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/escolas#cenarios"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] px-3 rounded-xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-[#162033] dark:text-white flex items-center justify-center gap-1.5"
              >
                <School className="w-3.5 h-3.5 text-[#00B4D8]" />
                <span>Escolas Piloto 2027</span>
              </Link>
              <Link
                to="/familia"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] px-3 rounded-xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-[#162033] dark:text-white flex items-center justify-center gap-1.5"
              >
                <Users className="w-3.5 h-3.5 text-[#D71765]" />
                <span>Portal Família</span>
              </Link>
              <Link
                to="/proposito-metodologico#sobre-nos"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] px-3 rounded-xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-[#162033] dark:text-white flex items-center justify-center gap-1.5"
              >
                <Compass className="w-3.5 h-3.5 text-[#4EAD2B]" />
                <span>O Instituto</span>
              </Link>
              <Link
                to="/mural-gentilezas"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] px-3 rounded-xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-[#162033] dark:text-white flex items-center justify-center gap-1.5"
              >
                <Heart className="w-3.5 h-3.5 text-[#D71765]" />
                <span>Gentilezas</span>
              </Link>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setPartnerModalOpen(true);
                }}
                className="w-full min-h-[44px] px-4 rounded-xl border border-[#0B6E75]/35 bg-[#EFFCFC] dark:bg-teal-950/30 text-[#0B6E75] dark:text-[#2DD4BF] text-xs font-extrabold flex items-center justify-center gap-2"
              >
                <HeartHandshake className="w-4 h-4 text-[#D71765]" />
                <span>Quero ser Parceiro da Educação</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openGlobalAlegriaChat({
                    prompt:
                      "Olá Sra. AlegrIA! Quero descobrir qual trilha gratuita da Ciência da Felicidade mais combina comigo hoje.",
                  });
                }}
                className="w-full min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#0B6E75] to-[#009BB5] text-white text-xs font-extrabold flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#FFBD0C]" />
                <span>Falar com a Sra. AlegrIA</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <PartnerEducationModal
        open={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        sourcePage={typeof window !== "undefined" ? window.location.pathname : "/"}
      />
    </>
  );
}
