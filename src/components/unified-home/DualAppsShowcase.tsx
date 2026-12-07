import { Link } from "react-router-dom";
import { ArrowRight, Award, Check, Compass, GraduationCap } from "lucide-react";
import appMinhaFelicidadeImg from "@/assets/images/app_minha_felicidade_band_1795298669226.jpg";
import appCurso7EixosImg from "@/assets/images/app_curso_7_eixos_band_1795298669998.jpg";
import bannerProgramasIntegradosImg from "@/assets/images/banner_programas_integrados_studio_1795355703854.jpg";
import Nr1CorporateShowcase from "@/components/unified-home/Nr1CorporateShowcase";

const SEVEN_AXES = [
  { num: "01", title: "Florescimento Humano", focus: "PERMA+V, SPIRE, Broaden-and-Build e Harvard", to: "/ciencia-da-felicidade/eixo-1" },
  { num: "02", title: "Desenvolvimento Sustentável", focus: "FIB do Butão, ODS/ONU e bem-estar regenerativo", to: "/ciencia-da-felicidade/eixo-2" },
  { num: "03", title: "Progresso Socioeconômico", focus: "Além do PIB, capital social e produtividade", to: "/ciencia-da-felicidade/eixo-3" },
  { num: "04", title: "Educação para a Felicidade", focus: "Educação Positiva, SEL, MindUP e forças VIA", to: "/ciencia-da-felicidade/eixo-4" },
  { num: "05", title: "Direito Constitucional", focus: "PEC 19/2010, ONU e políticas públicas de bem-estar", to: "/ciencia-da-felicidade/eixo-5" },
  { num: "06", title: "Felicidade no Trabalho", focus: "Segurança psicológica, saúde mental e liderança", to: "/ciencia-da-felicidade/eixo-6" },
  { num: "07", title: "Relatório Mundial 2025", focus: "Caring and Sharing, 147 países e evidências globais", to: "/ciencia-da-felicidade/eixo-7" },
];

const MATRIX_ROWS = [
  {
    criterion: "Inspiração & Foco",
    appA: "Inspirado no curso mais concorrido da história de Yale — ciência comportamental com aprendizagem gamificada",
    appB: "Formação integral em 7 Eixos científicos para vida, escola, natureza e projeto de vida",
    appC: "Adequação NR-1 (Portaria 1.419/2024), GRO/PGR, Playbook de 12 Drivers e bem-estar nas empresas",
  },
  {
    criterion: "Modelo & Dinâmicas",
    appA: "5 módulos, 8 dinâmicas ativas e Academia da Felicidade unificada (13 ferramentas, 8 GameLabs, Arena PERMA+V e 45 TEDs PT-BR)",
    appB: "7 Eixos estruturados com aulas interativas, desafios práticos, reflexões guiadas e laboratório",
    appC: "15 módulos operacionais (AEP/AET, Matriz 5×5, Controles, 5W2H, PGR), 12 Drivers e Sra. EstratégIA",
  },
  {
    criterion: "Público & Governança",
    appA: "Jovens, famílias e escolas com consentimento LGPD Art. 14",
    appB: "Autoformação, docentes, eletivas escolares e lideranças",
    appC: "RH, SST, CIPA e consultorias com privacidade k ≥ 5 e dossiê auditável",
  },
  {
    criterion: "Acesso & Contratação",
    appA: "Exploração imediata · contratação avulsa ou combinada com desconto",
    appB: "Exploração imediata · contratação avulsa ou combinada com desconto",
    appC: "Ambiente exclusivo para empresas · contratação independente ou Suite 360º",
  },
];

export default function DualAppsShowcase() {
  return (
    <section
      id="os-dois-apps"
      aria-labelledby="dual-apps-heading"
      className="py-20 sm:py-28 bg-joy-emerald-pool"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
            Portal Oficial Minha Felicidade · 3 Soluções Completas e Independentes
          </p>
          <h2
            id="dual-apps-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.12] [text-wrap:balance]"
          >
            Educação Gamificada, Formação Ciência da Felicidade e Adequação NR-1.
          </h2>
          <p className="font-ui text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
            Cada solução foi criada para resolver uma jornada real com profundidade e autonomia —
            você pode escolher apenas 1 aplicativo ou combinar 2 ou os 3 em conjunto conforme a
            necessidade da sua família, escola ou empresa.
          </p>
        </div>

        {/* 2 Balanced Editorial Showcase Cards */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* App 1: Ciência do Bem-Estar Educacional (Inspirado no fenômeno da Universidade Yale) */}
          <article id="ciencia-do-bem-estar" className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#11192B] border border-slate-200/90 dark:border-slate-800 shadow-sm">
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
              <img
                src={appMinhaFelicidadeImg}
                alt="Jovem e educador explorando as dinâmicas interativas de Ciência do Bem-Estar Educacional"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B101B]/85 via-[#0B101B]/20 to-transparent"
                aria-hidden
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2 text-white">
                <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 shrink-0" /> Inspirado no curso mais concorrido de Yale
                </span>
                <span className="font-mono text-xs tabular-nums text-slate-200 shrink-0">
                  5 Módulos
                </span>
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                    Programa 01 · Aprendizagem Ativa & Gamificação
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white leading-tight">
                    Ciência do Bem-Estar Educacional
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Inspirado no movimento acadêmico do{" "}
                  <strong className="text-slate-900 dark:text-white font-semibold">
                    curso mais concorrido nos mais de 300 anos de história da Universidade Yale
                  </strong>
                  , este programa autoral transforma ciência comportamental em prática vivencial:
                  desconstrua os vieses que sabotam o bem-estar e treine hábitos reais em minutos
                  por dia.
                </p>

                <ul className="space-y-2.5 pt-1 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    "5 módulos científicos: vieses (Miswanting), Adaptação Hedônica, 6 Rewirements, Savoring e método WOOP",
                    "Academia da Felicidade unificada: 13 ferramentas práticas de 60s, 8 GameLabs científicos, Arena PERMA+V e 45 TEDs em PT-BR",
                    "Tutora AlegrIA + gamificação ética (BNCC/ODS) + Portal Escolas com privacidade LGPD Art. 14",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                  Solução educacional brasileira independente; sem afiliação, patrocínio ou endosso
                  de Yale University ou Coursera.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  to="/ciencia-do-bem-estar"
                  className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  Explorar Ciência do Bem-Estar <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/module/mentiras"
                  className="min-h-[48px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap"
                >
                  Módulo Demonstração
                </Link>
              </div>
            </div>
          </article>

          {/* App 2: Curso Ciência da Felicidade (7 Eixos) */}
          <article id="formacao-ciencia-da-felicidade" className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#11192B] border border-slate-200/90 dark:border-slate-800 shadow-sm">
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
              <img
                src={appCurso7EixosImg}
                alt="Seminário interativo contemporâneo do Curso Ciência da Felicidade com 7 Eixos em espaço biofílico"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B101B]/85 via-[#0B101B]/20 to-transparent"
                aria-hidden
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2 text-white">
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-200 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" /> Formação Estruturada · 7 Pilares
                </span>
                <span className="font-mono text-xs tabular-nums text-slate-200 shrink-0">
                  7 Eixos
                </span>
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0891B2] dark:text-[#22D3EE]">
                    Programa 02 · Formação Integral em 7 Pilares Científicos
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white leading-tight">
                    Formação Ciência da Felicidade
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Uma formação completa em Ciência da Felicidade estruturada em{" "}
                  <strong className="text-slate-900 dark:text-white font-semibold">
                    7 pilares científicos (os 7 Eixos)
                  </strong>{" "}
                  que conectam florescimento humano, psicologia positiva, vínculos saudáveis,
                  sustentabilidade, ética e projeto de vida com rigor e linguagem acessível.
                </p>

                <ul className="space-y-2.5 pt-1 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    "7 pilares temáticos completos (do Florescimento Humano ao Relatório Mundial da Felicidade)",
                    "Laboratório prático com atenção plena, gratidão, mapa mental e missões aplicadas",
                    "Ideal para autoformação, formação docente, eletivas escolares e equipes organizacionais",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                  Acesso aberto para explorar os 7 pilares da formação antes de criar sua conta gratuita.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  to="/ciencia-da-felicidade"
                  className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#0891B2] hover:bg-[#0E7490] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  Explorar Formação Ciência da Felicidade <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ciencia-da-felicidade/eixo-1"
                  className="min-h-[48px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap"
                >
                  Pilar 01 · Demo
                </Link>
              </div>
            </div>
          </article>
        </div>

        {/* App 3: Vertical Corporativa Independente — NR-1 da Felicidade (Playbook GRO/PGR) */}
        <Nr1CorporateShowcase />

        {/* Mobile-First Horizontal Snap Carousel: Preview of all 7 Pillars of the Formation */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#D96B16]" /> Estrutura da Formação Ciência da Felicidade
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mt-1">
                Os 7 pilares científicos que compõem a formação completa
              </h3>
            </div>
            <Link
              to="/ciencia-da-felicidade/curso"
              className="text-xs font-semibold text-[#D96B16] dark:text-[#F59E0B] hover:underline inline-flex items-center gap-1"
            >
              Ver programa completo <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            className="flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0"
            aria-label="Lista horizontal dos 7 Eixos do Curso Ciência da Felicidade"
          >
            {SEVEN_AXES.map((axis, idx) => {
              const axisAccent =
                idx % 4 === 0
                  ? "text-[#BE185D] dark:text-[#F472B6] group-hover:text-[#BE185D]"
                  : idx % 4 === 1
                    ? "text-[#0891B2] dark:text-[#22D3EE] group-hover:text-[#0891B2]"
                    : idx % 4 === 2
                      ? "text-[#B45309] dark:text-[#FBBF24] group-hover:text-[#B45309]"
                      : "text-[#059669] dark:text-[#34D399] group-hover:text-[#059669]";
              return (
                <Link
                  key={axis.num}
                  to={axis.to}
                  className="snap-start shrink-0 w-[230px] sm:w-[240px] rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 hover:border-[#0891B2] dark:hover:border-[#22D3EE] p-4 flex flex-col justify-between gap-3 transition-colors group shadow-xs"
                >
                  <div className="space-y-1.5">
                    <span className={`font-mono text-xs font-bold tabular-nums ${axisAccent}`}>
                      EIXO {axis.num}
                    </span>
                    <h4 className="font-ui text-sm font-bold text-slate-900 dark:text-white transition-colors">
                      {axis.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {axis.focus}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1">
                    Explorar <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Executive Comparison Table with Hollywood Studio Integrated Banner & Color-Differentiated Columns */}
        <div className="rounded-2xl bg-white dark:bg-[#11192B] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-sm">
          {/* Integrated Hollywood Studio Panoramic Banner */}
          <div className="relative min-h-[215px] sm:min-h-[245px] bg-gradient-to-r from-[#0B3639] via-[#0F4C50] to-[#134E4A] overflow-hidden flex items-end sm:items-center">
            <img
              src={bannerProgramasIntegradosImg}
              alt="Educadora e jovens colaborando em um estúdio biofílico contemporâneo sob iluminação cinematográfica"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-[76%_32%] sm:object-[68%_32%]"
            />
            {/* Measured multi-stop scrim dissolving the mid-frame transition and guaranteeing >= 8:1 headline contrast */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(10,36,42,0.97) 0%, rgba(12,48,54,0.94) 40%, rgba(12,48,54,0.78) 54%, rgba(12,48,54,0.22) 72%, rgba(12,48,54,0.06) 100%)",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0A242A]/85 via-transparent to-transparent sm:hidden"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full px-6 sm:px-8 lg:px-10 py-8 sm:py-9">
              <div className="max-w-xl space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FDE047] font-semibold">
                  Comparativo Claro · 3 Aplicativos Independentes
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-[1.15] [text-wrap:balance]">
                  Escolha a solução ideal para sua escola, família ou empresa
                </h3>
                <p className="text-sm text-slate-200/95 leading-relaxed max-w-lg">
                  Compare foco, dinâmicas e governança para contratar 1 aplicativo individualmente
                  ou combinar na Suite 360º com economia progressiva.
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm min-w-[760px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th
                    scope="col"
                    className="px-5 py-4 bg-slate-50/90 dark:bg-[#0D1322] text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 w-[16%] align-bottom"
                  >
                    Dimensão
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 bg-[#E6F7F4] dark:bg-[#0F766E]/25 border-t-2 border-t-[#0F766E] border-x border-slate-200/80 dark:border-slate-800/80 w-[28%] align-bottom"
                  >
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4]">
                      App 01 · Educacional
                    </span>
                    <span className="block mt-0.5 text-sm font-bold text-[#0B4F4A] dark:text-white">
                      Ciência do Bem-Estar
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 bg-[#E8F4FC] dark:bg-[#0891B2]/25 border-t-2 border-t-[#0891B2] border-r border-slate-200/80 dark:border-slate-800/80 w-[28%] align-bottom"
                  >
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0369A1] dark:text-[#67E8F9]">
                      App 02 · Formação (7 Pilares)
                    </span>
                    <span className="block mt-0.5 text-sm font-bold text-[#0C4A6E] dark:text-white">
                      Formação Ciência da Felicidade
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 bg-[#FEF9E7] dark:bg-[#B45309]/25 border-t-2 border-t-[#D97706] w-[28%] align-bottom"
                  >
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#B45309] dark:text-[#FACC15]">
                      App 03 · Corporativo B2B
                    </span>
                    <span className="block mt-0.5 text-sm font-bold text-[#78350F] dark:text-white">
                      NR-1 da Felicidade (GRO/PGR)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {MATRIX_ROWS.map((row, idx) => (
                  <tr key={row.criterion} className="group transition-colors">
                    <th
                      scope="row"
                      className={`px-5 py-4 font-semibold text-slate-900 dark:text-white align-top transition-colors ${
                        idx % 2 === 0
                          ? "bg-slate-50/70 dark:bg-[#0E1525]"
                          : "bg-slate-100/45 dark:bg-[#11192B]"
                      } group-hover:bg-slate-100/80 dark:group-hover:bg-slate-800/50`}
                    >
                      {row.criterion}
                    </th>
                    <td
                      className={`px-5 py-4 text-slate-700 dark:text-slate-200 align-top leading-relaxed border-x border-slate-200/75 dark:border-slate-800/80 transition-colors ${
                        idx % 2 === 0
                          ? "bg-[#F2FBF9] dark:bg-[#0F766E]/[0.10]"
                          : "bg-[#E9F7F4]/65 dark:bg-[#0F766E]/[0.15]"
                      }`}
                    >
                      {row.appA}
                    </td>
                    <td
                      className={`px-5 py-4 text-slate-700 dark:text-slate-200 align-top leading-relaxed border-r border-slate-200/75 dark:border-slate-800/80 transition-colors ${
                        idx % 2 === 0
                          ? "bg-[#F3F9FE] dark:bg-[#0891B2]/[0.10]"
                          : "bg-[#EBF5FC]/70 dark:bg-[#0891B2]/[0.15]"
                      }`}
                    >
                      {row.appB}
                    </td>
                    <td
                      className={`px-5 py-4 text-slate-700 dark:text-slate-200 align-top leading-relaxed transition-colors ${
                        idx % 2 === 0
                          ? "bg-[#FFFDF5] dark:bg-[#B45309]/[0.10]"
                          : "bg-[#FEF7E0]/65 dark:bg-[#B45309]/[0.15]"
                      }`}
                    >
                      {row.appC}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
