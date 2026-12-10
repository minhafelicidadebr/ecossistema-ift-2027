import { useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Info,
  Lock,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import Footer from "@/components/Footer";
import { PartnerEducationModal } from "@/components/provinha/PartnerEducationModal";
import {
  CRISIS_DEEP_STATS,
  CVV_SUPPORT_NOTICE,
  FLORAL_METHODOLOGY_PHASES,
  GOVERNANCE_PRINCIPLES,
  LYUBOMIRSKY_DONUT_SLICES,
  ORGANIZATIONAL_BENEFITS,
  YALE_INDEPENDENCE_NOTICE,
  type CrisisAudienceTab,
} from "@/lib/wellbeing-science/crisisAndPurposeData";
import { VERIFIED_FPT_PROOF_METRICS } from "@/lib/warm-prism-home/knowledgeTreeEngine";
import manifestoHeroImg from "@/assets/images/proposito_manifesto_hero_1796504135556.jpg";
import floralPrismImg from "@/assets/images/metodologia_floral_ecossistema_1796504135418.jpg";

const CHAPTER_NAV = [
  { href: "#retrato-brasil", label: "O Retrato" },
  { href: "#virada-40", label: "40% Treinável" },
  { href: "#metodologia-floral", label: "Metodologia" },
  { href: "#retorno-economico", label: "Impacto Econômico" },
] as const;

export default function PropositoMetodologicoPage() {
  const [crisisAudience, setCrisisAudience] = useState<CrisisAudienceTab>("adolescentes");
  const [activePhaseStep, setActivePhaseStep] = useState<string>("01");
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  useLayoutEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("mf_theme_v2", "light");
    window.dispatchEvent(new CustomEvent("mf-theme-change", { detail: { dark: false } }));
  }, []);

  const currentCrisisStats = CRISIS_DEEP_STATS.filter((item) => item.audience === crisisAudience);
  const crisisChartData = currentCrisisStats.map((item) => ({
    name: item.title,
    percent: item.numericPercent ?? 0,
    displayValue: item.value,
    color: item.accentHex,
  }));

  const orgChartData = ORGANIZATIONAL_BENEFITS.map((item) => ({
    name: item.label,
    magnitude: item.numericMagnitude,
    displayValue: item.value,
    color: item.accentHex,
    directionLabel: item.direction === "gain" ? "Ganho positivo" : "Redução de risco/perda",
  }));

  const selectedPhase =
    FLORAL_METHODOLOGY_PHASES.find((phase) => phase.step === activePhaseStep) ??
    FLORAL_METHODOLOGY_PHASES[0];

  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] dark:bg-[#111622] text-[#162033] dark:text-[#F6F2EB] font-ui overflow-x-clip">
      <a
        href="#manifesto-conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#162033] focus:text-white text-sm font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      {/* Clean 3-Zone Editorial Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-[#FAF9F5]/95 dark:bg-[#111622]/95 backdrop-blur-md border-b border-[#E8E2D5] dark:border-[#242D3F]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              aria-label="Instituto Felicidade para Todos — Página Inicial"
              className="inline-flex items-center shrink-0"
            >
              <InstituteLogo size="sm" />
            </Link>
            <span className="hidden sm:inline text-[#D5CCBC] dark:text-slate-700" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF] truncate">
              Propósito &amp; Princípios Metodológicos
            </span>
          </div>

          <nav
            aria-label="Capítulos do manifesto"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A5568] dark:text-slate-300"
          >
            {CHAPTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#162033] dark:hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/ciencia-do-bem-estar"
              className="min-h-[38px] px-3.5 rounded-xl border border-[#DFD7C8] dark:border-[#2A344B] text-xs font-semibold text-[#162033] dark:text-white hover:bg-[#EFEAE0] dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Voltar à Jornada</span>
              <span className="sm:hidden">Voltar</span>
            </Link>
            <Link
              to="/escolas"
              className="min-h-[38px] px-4 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#FFBD0C] dark:text-[#162033] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>Piloto Escolar</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main id="manifesto-conteudo">
        {/* CAPÍTULO 1 — MANIFESTO HERO SOLAR DAYLIGHT (ZERO AZUL-ESCURO PESADO) */}
        <section
          aria-labelledby="manifesto-hero-heading"
          className="relative overflow-hidden bg-[#FFFDF8] dark:bg-[#0E1624] text-[#162033] dark:text-white border-b border-[#EAE2D0] dark:border-slate-800"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-90 dark:opacity-25"
            style={{
              background:
                "radial-gradient(ellipse 55% 60% at 8% 12%, rgba(0, 194, 203, 0.16), transparent 65%), radial-gradient(ellipse 46% 52% at 50% 100%, rgba(255, 189, 12, 0.16), transparent 65%), radial-gradient(ellipse 40% 48% at 96% 18%, rgba(215, 23, 101, 0.10), transparent 60%)",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-14 lg:pb-18 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B6E75] dark:text-[#2DD4BF]">
                  <span className="w-2 h-2 rounded-full bg-[#FFBD0C]" aria-hidden="true" />
                  <span>Manifesto Institucional · Proposta de Valor &amp; Rigor Científico</span>
                </p>
                <h1
                  id="manifesto-hero-heading"
                  className="font-editorial text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.07] text-[#162033] dark:text-white"
                >
                  Por que existimos: enfrentar a maior crise emocional da nossa geração{" "}
                  <span className="bg-gradient-to-r from-[#0B6E75] via-[#00A8B5] to-[#D71765] bg-clip-text text-transparent">
                    com ciência, propósito e alegria.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed">
                  Acreditamos que bem-estar não é luxo individual nem discurso motivacional vazio. É
                  ciência aplicada, política de cuidado coletivo e infraestrutura humana para que
                  estudantes aprendam melhor, educadores floresçam e organizações prosperem de forma
                  sustentável.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="#retrato-brasil"
                    className="min-h-[48px] px-6 rounded-xl bg-gradient-to-r from-[#0B6E75] to-[#009BB5] hover:opacity-95 text-white font-bold text-sm inline-flex items-center gap-2 transition-opacity shadow-sm"
                  >
                    <span>Explorar os dados e a metodologia</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPartnerModalOpen(true)}
                    className="min-h-[48px] px-5 rounded-xl bg-white dark:bg-slate-900 hover:bg-[#FDF0F5] border border-[#D71765]/35 text-[#9F1249] dark:text-pink-300 font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                    <span>Quero ser Parceiro da Educação</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div
                  className="rounded-[24px] p-[2px] shadow-[0_24px_60px_-20px_rgba(0,180,216,0.25)]"
                  style={{
                    background:
                      "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 56%, #FEA917 78%, #D71765 100%)",
                  }}
                >
                  <div className="rounded-[22px] overflow-hidden aspect-[4/3] bg-[#FFF9EB]">
                    <img
                      src={manifestoHeroImg}
                      alt="Estudantes brasileiros, educadora e gestora caminhando em diálogo sob luz dourada em pavilhão educacional contemporâneo"
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sobre Nós · Nossos Números & Ecossistemas Parceiros */}
            <div
              id="sobre-nos"
              className="scroll-mt-24 pt-8 border-t border-[#EAE2D0] dark:border-slate-800 space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
                    Sobre Nós · Ecossistema &amp; Redes que Integramos
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#162033] dark:text-white">
                    Nossos números e alianças para democratizar a Ciência da Felicidade
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 max-w-md">
                  Sediado no <strong>Impact HUB Brasília</strong>, o Instituto atua em rede com
                  ecossistemas de inovação social, educação positiva, FIB e impacto nos 17 ODS.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {VERIFIED_FPT_PROOF_METRICS.map((metric) => (
                  <div
                    key={metric.id}
                    className="rounded-2xl border border-[#EAE2D0] dark:border-slate-800 bg-white/95 dark:bg-slate-900/70 p-4 shadow-xs"
                  >
                    <p className="text-2xl sm:text-3xl font-display font-bold text-[#0B6E75] dark:text-[#2DD4BF] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#162033] dark:text-white mt-1">
                      {metric.label}
                    </p>
                    <p className="text-xs text-[#5B6475] dark:text-slate-400 mt-0.5">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Redes & Ecossistemas que o Instituto Integra */}
              <div className="rounded-2xl border border-[#E5D5B5] dark:border-slate-800 bg-white/90 dark:bg-slate-900/60 p-5 space-y-3">
                <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#9A6B20] dark:text-amber-300">
                  Ecossistemas &amp; Redes que o Instituto Felicidade para Todos Integra
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    {
                      name: "Coalizão pelo Impacto",
                      desc: "Aliança nacional pelo fortalecimento dos negócios e tecnologias de impacto social.",
                      accent: "#00B4D8",
                    },
                    {
                      name: "Rede Amigos do Bem",
                      desc: "Articulação solidária voltada à transformação social e bem-estar coletivo.",
                      accent: "#4EAD2B",
                    },
                    {
                      name: "Rede de Pesquisa da Felicidade (RPCF)",
                      desc: "Rede de produção científica, indicadores FIB/PERMA+V e evidências em educação.",
                      accent: "#FFBD0C",
                    },
                    {
                      name: "Transforma DF",
                      desc: "Ecossistema de voluntariado, cidadania ativa e impacto comunitário no Distrito Federal.",
                      accent: "#D71765",
                    },
                  ].map((net) => (
                    <div
                      key={net.name}
                      className="rounded-xl border border-[#EFE6D4] dark:border-slate-800 bg-[#FFFDF8] dark:bg-slate-950/50 p-3.5 space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: net.accent }}
                          aria-hidden="true"
                        />
                        <p className="text-xs font-extrabold text-[#162033] dark:text-white">
                          {net.name}
                        </p>
                      </div>
                      <p className="text-[11px] text-[#5B6475] dark:text-slate-400 leading-snug">
                        {net.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <PartnerEducationModal
            open={partnerModalOpen}
            onClose={() => setPartnerModalOpen(false)}
            sourcePage="/proposito-metodologico"
          />
        </section>

        {/* CAPÍTULO 2 — O RETRATO QUE NÃO PODEMOS IGNORAR */}
        <section
          id="retrato-brasil"
          aria-labelledby="retrato-brasil-heading"
          className="py-20 lg:py-24 bg-[#FAF9F5] dark:bg-[#111622] scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D71765] dark:text-[#F472B6] mb-3">
                  Capítulo 01 · Urgência Real (Dados Oficiais 2024–2026)
                </p>
                <h2
                  id="retrato-brasil-heading"
                  className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#162033] dark:text-white leading-[1.08]"
                >
                  O retrato silencioso que une estudantes e educadores no Brasil
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Quando olhamos lado a lado os dados da <strong>PeNSE/IBGE</strong>, do{" "}
                  <strong>World Happiness Report (Oxford + Gallup)</strong> e das pesquisas docentes
                  (<strong>Apeoesp, CNTE, Fiocruz, Sinte-SC/UFSC e DIEESE</strong>), fica evidente:
                  não existe escola saudável sem cuidar simultaneamente de quem aprende e de quem
                  ensina.
                </p>
              </div>
            </div>

            {/* Interactive Chart + Detailed Cards */}
            <div className="rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-6 sm:p-8 shadow-sm space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EFEAE0] dark:border-[#242D3F]">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#162033] dark:text-white">
                    {crisisAudience === "adolescentes"
                      ? "Adolescentes em silêncio (13 a 17 anos)"
                      : "Professores no limite (Educação Básica)"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B6475] dark:text-slate-400 mt-1">
                    Alterne entre os dois públicos para visualizar os indicadores oficiais e suas
                    fontes primárias.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Alternar público da crise escolar"
                  className="inline-flex rounded-xl p-1 bg-[#F3EEE5] dark:bg-[#101624] shrink-0 self-start"
                >
                  {(["adolescentes", "professores"] as const).map((tab) => {
                    const active = crisisAudience === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCrisisAudience(tab)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-[#162033] text-white dark:bg-[#FFBD0C] dark:text-[#162033]"
                            : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033]"
                        }`}
                      >
                        {tab === "adolescentes" ? "Adolescentes" : "Professores"}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Instructional Horizontal Bar Chart */}
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={crisisChartData}
                    layout="vertical"
                    margin={{ top: 4, right: 28, left: 16, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D5" horizontal={false} />
                    <XAxis
                      type="number"
                      domain={[0, 100]}
                      tickFormatter={(v) => `${v}%`}
                      tick={{ fontSize: 12, fill: "#5B6475" }}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={175}
                      tick={{ fontSize: 12, fill: "#162033", fontWeight: 600 }}
                    />
                    <Tooltip
                      formatter={(val: number, _name, props) => [
                        props?.payload?.displayValue ?? `${val}%`,
                        "Indicador",
                      ]}
                      contentStyle={{
                        borderRadius: 12,
                        borderColor: "#E4DDD0",
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="percent" radius={[0, 8, 8, 0]} barSize={24}>
                      {crisisChartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {currentCrisisStats.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl bg-[#FAF9F5] dark:bg-[#111726] border border-[#EAE3D7] dark:border-[#242D3F] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3 mb-2">
                        <span
                          className="font-display font-bold text-3xl tabular-nums"
                          style={{ color: stat.accentHex }}
                        >
                          {stat.value}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B6475] dark:text-slate-400">
                          {stat.title}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#162033] dark:text-white mb-1.5">
                        {stat.label}
                      </p>
                      <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {stat.detail}
                      </p>
                    </div>
                    <p className="text-[11px] text-[#5B6475] dark:text-slate-400 mt-4 pt-3 border-t border-[#E6DFD2] dark:border-[#242D3F]">
                      <strong>Fonte:</strong> {stat.source}
                    </p>
                  </div>
                ))}
              </div>

              {/* Ethical Care Line — CVV 188 */}
              <div className="rounded-2xl bg-[#EFFCFC] dark:bg-[#0B6E75]/15 border border-[#A5E8EC] dark:border-[#0B6E75]/40 p-5 flex items-start gap-3.5">
                <PhoneCall
                  className="w-5 h-5 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm text-[#162033] dark:text-slate-100 leading-relaxed">
                  <strong className="block font-bold mb-0.5">{CVV_SUPPORT_NOTICE.title}</strong>
                  <span>{CVV_SUPPORT_NOTICE.text}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAPÍTULO 3 — A VIRADA CIENTÍFICA (40% TREINÁVEL) */}
        <section
          id="virada-40"
          aria-labelledby="virada-40-heading"
          className="py-20 lg:py-24 bg-[#F5F1E8] dark:bg-[#141A28] border-y border-[#E8E2D5] dark:border-[#242D3F] scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="w-full rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-6 sm:p-8 shadow-sm text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] mb-4">
                    Arquitetura da Felicidade Sustentável
                  </p>
                  <svg
                    viewBox="0 0 240 240"
                    className="w-56 h-56 mx-auto"
                    role="img"
                    aria-label="Diagrama científico: 50% genética, 10% circunstâncias, 40% hábitos e relações treináveis"
                  >
                    <circle
                      cx="120"
                      cy="120"
                      r="84"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="28"
                      strokeDasharray="263.89 527.79"
                      strokeDashoffset="0"
                      transform="rotate(-90 120 120)"
                    />
                    <circle
                      cx="120"
                      cy="120"
                      r="84"
                      fill="none"
                      stroke="#FEA917"
                      strokeWidth="28"
                      strokeDasharray="52.78 527.79"
                      strokeDashoffset="-263.89"
                      transform="rotate(-90 120 120)"
                    />
                    <circle
                      cx="120"
                      cy="120"
                      r="84"
                      fill="none"
                      stroke="#0B6E75"
                      strokeWidth="28"
                      strokeDasharray="211.12 527.79"
                      strokeDashoffset="-316.67"
                      transform="rotate(-90 120 120)"
                    />
                    <text
                      x="120"
                      y="112"
                      textAnchor="middle"
                      className="fill-[#162033] dark:fill-white font-display font-bold"
                      fontSize="38"
                    >
                      40%
                    </text>
                    <text
                      x="120"
                      y="135"
                      textAnchor="middle"
                      className="fill-[#0B6E75] dark:fill-[#2DD4BF] font-bold"
                      fontSize="12"
                    >
                      TREINÁVEL
                    </text>
                    <text
                      x="120"
                      y="153"
                      textAnchor="middle"
                      className="fill-[#5B6475] dark:fill-slate-400"
                      fontSize="10"
                    >
                      Lyubomirsky (2008)
                    </text>
                  </svg>

                  <div className="mt-6 space-y-2.5 text-left">
                    {LYUBOMIRSKY_DONUT_SLICES.map((slice) => (
                      <div key={slice.id} className="flex items-start gap-2.5 text-xs">
                        <span
                          className="w-3 h-3 rounded-full shrink-0 mt-1"
                          style={{ backgroundColor: slice.color }}
                          aria-hidden="true"
                        />
                        <div>
                          <span className="font-bold text-[#162033] dark:text-white">
                            {slice.percent}% · {slice.label}
                          </span>
                          <p className="text-[#5B6475] dark:text-slate-400">{slice.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF]">
                  Capítulo 02 · A Boa Notícia que a Ciência Confirma
                </p>
                <h2
                  id="virada-40-heading"
                  className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#162033] dark:text-white leading-[1.08]"
                >
                  Os dados doem. Mas o cérebro aprende — e a felicidade se pratica em comunidade.
                </h2>
                <div className="space-y-4 text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  <p>
                    A convergência entre <strong>neurociência afetiva</strong>,{" "}
                    <strong>psicologia positiva</strong> e{" "}
                    <strong>economia comportamental</strong> desmonta a ideia de que sofrer em
                    silêncio é inevitável. Cerca de <strong>50%</strong> do bem-estar relaciona-se à
                    base genética e apenas <strong>10%</strong> às circunstâncias externas —
                    deixando uma margem expressiva de <strong>40%</strong> moldada por hábitos,
                    pensamentos e vínculos intencionais (Lyubomirsky, 2008).
                  </p>
                  <p>
                    Foi exatamente essa evidência que impulsionou o sucesso histórico das pesquisas
                    e cursos de Ciência do Bem-Estar em universidades líderes — como o curso mais
                    concorrido da história de Yale — e os grandes estudos de Educação Positiva no
                    Butão, México e Peru (Seligman &amp; Adler) e a meta-análise de Durlak et al.
                    (+11 pontos percentis em desempenho acadêmico).
                  </p>
                  <p>
                    Nosso propósito no <strong>Instituto Felicidade para Todos</strong> é tirar esse
                    conhecimento das prateleiras acadêmicas e colocá-lo vivo nas mãos de estudantes,
                    educadores, famílias e organizações brasileiras — em português, de forma
                    divertida, coletiva e cientificamente auditável.
                  </p>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-4 flex items-start gap-3 text-xs text-[#5B6475] dark:text-slate-400">
                  <Info className="w-4 h-4 text-[#8A5A00] dark:text-[#FFBD0C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{YALE_INDEPENDENCE_NOTICE}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAPÍTULO 4 — METODOLOGIA FLORAL & PRINCÍPIOS DE GOVERNANÇA */}
        <section
          id="metodologia-floral"
          aria-labelledby="metodologia-floral-heading"
          className="py-20 lg:py-24 bg-[#FAF9F5] dark:bg-[#111622] scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF]">
                  Capítulo 03 · Metodologia Própria
                </p>
                <h2
                  id="metodologia-floral-heading"
                  className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#162033] dark:text-white leading-[1.08]"
                >
                  Metodologia Floral: Mensurar → Educar → Transformar → Evoluir
                </h2>
                <p className="text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Unimos quatro instrumentos científicos consagrados (
                  <strong>FIB + PERMA+V + VIA + COPSOQ II</strong>) a uma arquitetura de
                  microaprendizagem gamificada. Clique em cada pétala do ciclo para explorar como a
                  ciência ganha vida na prática:
                </p>

                {/* Interactive 4-Phase Floral Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                  {FLORAL_METHODOLOGY_PHASES.map((phase) => {
                    const active = phase.step === selectedPhase.step;
                    return (
                      <button
                        key={phase.step}
                        type="button"
                        onClick={() => setActivePhaseStep(phase.step)}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? "bg-[#162033] text-white border-[#162033] shadow-md dark:bg-[#FFBD0C] dark:text-[#162033]"
                            : "bg-white dark:bg-[#171F30] text-[#162033] dark:text-white border-[#E4DDD0] dark:border-[#273043] hover:border-[#0B6E75]"
                        }`}
                      >
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-[0.16em] ${
                            active
                              ? "text-[#FFBD0C] dark:text-[#162033]/75"
                              : "text-[#0B6E75] dark:text-[#2DD4BF]"
                          }`}
                        >
                          Fase {phase.step}
                        </span>
                        <span className="block font-display font-bold text-base mt-0.5">
                          {phase.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Phase Instructional Card */}
                <div className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-6 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold uppercase tracking-[0.14em]"
                      style={{ color: selectedPhase.accentHex }}
                    >
                      Fase {selectedPhase.step} · {selectedPhase.tagline}
                    </span>
                    <Sparkles className="w-4 h-4 text-[#5B6475]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#162033] dark:text-white">
                    {selectedPhase.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {selectedPhase.description}
                  </p>
                  <p className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] pt-2 border-t border-[#EFEAE0] dark:border-[#242D3F]">
                    Ferramentas &amp; Protocolos: {selectedPhase.instruments}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-[#E4DDD0] dark:border-[#273043] shadow-lg">
                  <img
                    src={floralPrismImg}
                    alt="Prisma de cristal decompondo luz solar dourada sobre caderno aberto em ambiente escolar acolhedor"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1524]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFBD0C] mb-1">
                      Design Instrucional &amp; Boa Intenção
                    </p>
                    <p className="text-sm font-semibold leading-relaxed">
                      Cada intervenção do ecossistema equilibra leveza emocional, rigor estatístico
                      e respeito integral à autonomia humana.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Governance & Ethical Principles */}
            <div>
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A5A00] dark:text-[#FFBD0C] mb-1">
                  Compromissos Inegociáveis de Arquitetura
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#162033] dark:text-white">
                  Os 4 princípios que blindam estudantes, educadores e instituições
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {GOVERNANCE_PRINCIPLES.map((principle) => (
                  <div
                    key={principle.id}
                    className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className="w-9 h-1 rounded-full mb-4"
                        style={{ backgroundColor: principle.accentHex }}
                        aria-hidden="true"
                      />
                      <h4 className="font-display font-bold text-lg text-[#162033] dark:text-white mb-1">
                        {principle.title}
                      </h4>
                      <p
                        className="text-xs font-semibold mb-2.5"
                        style={{ color: principle.accentHex }}
                      >
                        {principle.summary}
                      </p>
                      <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {principle.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAPÍTULO 5 — BENEFÍCIOS ORGANIZACIONAIS & ECONÔMICOS */}
        <section
          id="retorno-economico"
          aria-labelledby="retorno-economico-heading"
          className="py-20 lg:py-24 bg-[#F5F1E8] dark:bg-[#141A28] border-y border-[#E8E2D5] dark:border-[#242D3F] scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF] mb-3">
                  Capítulo 04 · Impacto Humano, Organizacional &amp; Econômico
                </p>
                <h2
                  id="retorno-economico-heading"
                  className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#162033] dark:text-white leading-[1.08]"
                >
                  Benefícios organizacionais e econômicos de promover a felicidade para todos
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Comparação entre equipes do quartil superior e do inferior de engajamento na{" "}
                  <strong>meta-análise Q12 da Gallup (11ª ed., 2024)</strong> — associações que
                  indicam que cuidado humano e sustentabilidade econômica caminham na mesma direção.
                </p>
              </div>
            </div>

            {/* Graphic Visualization + 7 Detailed Cards */}
            <div className="rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-6 sm:p-8 shadow-sm space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#162033] dark:text-white">
                  <TrendingUp className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Magnitude comparativa dos 7 indicadores de retorno</span>
                </div>
                <span className="text-xs text-[#5B6475] dark:text-slate-400">
                  Escala proporcional de variação (ganhos positivos e reduções de risco/perda)
                </span>
              </div>

              <div className="h-[270px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={orgChartData}
                    margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D5" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11, fill: "#4A5568" }}
                      interval={0}
                      angle={-12}
                      textAnchor="end"
                      height={54}
                    />
                    <YAxis tick={{ fontSize: 11, fill: "#5B6475" }} />
                    <Tooltip
                      formatter={(_val, _name, props) => [
                        props?.payload?.displayValue ?? "",
                        props?.payload?.directionLabel ?? "Impacto",
                      ]}
                      contentStyle={{
                        borderRadius: 12,
                        borderColor: "#E4DDD0",
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="magnitude" radius={[8, 8, 0, 0]} maxBarSize={54}>
                      {orgChartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ORGANIZATIONAL_BENEFITS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-[#FAF9F5] dark:bg-[#111726] border border-[#EAE3D7] dark:border-[#242D3F] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <p
                        className="font-display font-bold text-3xl sm:text-4xl tabular-nums leading-none"
                        style={{ color: item.accentHex }}
                      >
                        {item.value}
                      </p>
                      <p className="font-display font-bold text-sm text-[#162033] dark:text-white mt-2">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1.5 leading-relaxed">
                        {item.interpretation}
                      </p>
                    </div>
                    <p className="text-[11px] font-semibold text-[#0B6E75] dark:text-[#2DD4BF] mt-3 pt-2.5 border-t border-[#E6DFD2] dark:border-[#242D3F]">
                      {item.schoolAndOrgApplication}
                    </p>
                  </div>
                ))}

                {/* 8th Balanced Synthesis Card */}
                <div className="rounded-2xl bg-[#162033] text-white p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFBD0C] mb-2">
                      Tese Central
                    </p>
                    <p className="font-display font-bold text-lg leading-snug">
                      Bem-estar científico é o investimento de maior retorno humano e institucional.
                    </p>
                  </div>
                  <Link
                    to="/governanca-matriz"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#FFBD0C] hover:underline"
                  >
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Auditar Matriz Científica (Governança)</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAPÍTULO 6 — CONVITE COLETIVO ("VAMOS JUNTOS") */}
        <section aria-labelledby="vamos-juntos-heading" className="py-20 lg:py-24 bg-[#FAF9F5] dark:bg-[#111622]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF] mb-3">
                Capítulo 05 · Movimento Coletivo
              </p>
              <h2
                id="vamos-juntos-heading"
                className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#162033] dark:text-white leading-[1.08] mb-4"
              >
                Vamos juntos transformar evidência científica em bem-estar vivido
              </h2>
              <p className="text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                Escolha por onde iniciar — seja como estudante, educador, gestor escolar ou líder
                organizacional.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <Link
                to="/module/mentiras"
                className="group rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] hover:border-[#0B6E75] p-7 flex flex-col justify-between gap-6 transition-all"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#EFFCFC] dark:bg-[#0B6E75]/20 text-[#0B6E75] dark:text-[#2DD4BF] flex items-center justify-center mb-4">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#162033] dark:text-white mb-2">
                    Para Jovens &amp; Cidadãos
                  </h3>
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    Comece gratuitamente o Módulo 1 inspirado na ciência do curso mais concorrido
                    da história de Yale e explore o PERMA Lab e a Tutora AlegrIA.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B6E75] dark:text-[#2DD4BF] group-hover:translate-x-1 transition-transform">
                  <span>Começar grátis agora</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>

              <Link
                to="/escolas"
                className="group rounded-3xl bg-[#162033] text-white border border-[#162033] p-7 flex flex-col justify-between gap-6 shadow-lg transition-all"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#FFBD0C]/20 text-[#FFBD0C] flex items-center justify-center mb-4">
                    <BookOpen className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    Para Escolas &amp; Educadores
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Ative um Piloto Escolar 360° unindo trilha estudantil, Curso Ciência da
                    Felicidade (7 Eixos) para professores e Playbook NR-1 com sigilo k ≥ 5.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFBD0C] group-hover:translate-x-1 transition-transform">
                  <span>Conhecer Piloto Escolar 2026</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>

              <Link
                to="/playbook-nr1"
                className="group rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] hover:border-[#D71765] p-7 flex flex-col justify-between gap-6 transition-all"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#FDF2F7] dark:bg-[#D71765]/20 text-[#D71765] flex items-center justify-center mb-4">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#162033] dark:text-white mb-2">
                    Para Empresas &amp; NR-1
                  </h3>
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    Implemente gestão preventiva de riscos psicossociais (GRO/PGR) ancorada em
                    FIB-T, COPSOQ II e ciência do bem-estar com retorno comprovado.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D71765] group-hover:translate-x-1 transition-transform">
                  <span>Explorar Playbook NR-1</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#5B6475] dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                Sem cartão de crédito para iniciar
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                Metodologia própria · FIB + PERMA+V + VIA + COPSOQ II
              </span>
              <Link
                to="/ciencia-da-felicidade"
                className="inline-flex items-center gap-1 text-[#0B6E75] dark:text-[#2DD4BF] font-semibold hover:underline"
              >
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver Curso 7 Eixos (Adultos &amp; Educadores)</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
