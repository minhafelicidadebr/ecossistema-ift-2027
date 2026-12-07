import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Gift,
  GraduationCap,
  Sparkles,
  Ticket,
} from "lucide-react";
import { downloadAiBlueprintTxt } from "@/lib/provinha-da-alegria/aiBlueprintExporter";
import provinhaCentralHeroImg from "@/assets/images/provinha_central_hero_hollywood_1796563553066.jpg";
import mod1Img from "@/assets/images/phone_mod1_mentiras_studio_1796561866223.jpg";
import mod2Img from "@/assets/images/mod02_expectativas_solar_studio_1796570473711.jpg";
import mod3Img from "@/assets/images/mod03_rewirements_solar_studio_1796570474903.jpg";
import mod4Img from "@/assets/images/mod04_hacks_solar_studio_1796570477022.jpg";
import mod5Img from "@/assets/images/phone_mod5_habitos_studio_1796561866123.jpg";
import eixo1Img from "@/assets/images/hero_eixo1_florescimento_1795344066994.jpg";
import eixo2Img from "@/assets/images/hero_eixo2_sustentabilidade_1795344067375.jpg";
import eixo3Img from "@/assets/images/hero_eixo3_progresso_flow_1795344067332.jpg";
import eixo4Img from "@/assets/images/phone_eixo4_educacao_positiva_studio_1796561869431.jpg";
import eixo5Img from "@/assets/images/hero_eixo5_direito_constitucional_1795344067299.jpg";
import eixo6Img from "@/assets/images/phone_eixo6_nr1_saude_studio_1796561867791.jpg";
import eixo7Img from "@/assets/images/hero_eixo7_whr_2025_1795344066884.jpg";
import {
  getAllProvinhaExams,
  getProvinhaExam,
} from "@/lib/provinha-da-alegria/provinhaCatalog";
import {
  formatGradePtBr,
  type ProvinhaExamDefinition,
  type ProvinhaTrack,
} from "@/lib/provinha-da-alegria/provinhaEngine";
import {
  getAllProvinhaRecords,
  getDisplayDiplomaName,
  getProvinhaProfileSummary,
  loadProvinhaStore,
  subscribeProvinhaUpdates,
} from "@/lib/provinha-da-alegria/provinhaStorage";
import { ProvinhaDiplomaCard } from "@/components/provinha/ProvinhaDiplomaCard";
import { ProvinhaModalRunner } from "@/components/provinha/ProvinhaModalRunner";
import { ProvinhaRewardsShowcase } from "@/components/provinha/ProvinhaRewardsShowcase";

type HubTab = "provinhas" | "diplomas" | "premios";

const BEM_ESTAR_MODULE_IMAGES: Record<number, string> = {
  1: mod1Img,
  2: mod2Img,
  3: mod3Img,
  4: mod4Img,
  5: mod5Img,
};

const FELICIDADE_AXIS_IMAGES: Record<number, string> = {
  1: eixo1Img,
  2: eixo2Img,
  3: eixo3Img,
  4: eixo4Img,
  5: eixo5Img,
  6: eixo6Img,
  7: eixo7Img,
};

function resolveExamCardImage(exam: ProvinhaExamDefinition): string {
  if (exam.axisNumber) {
    return FELICIDADE_AXIS_IMAGES[exam.axisNumber] ?? eixo1Img;
  }
  return BEM_ESTAR_MODULE_IMAGES[exam.moduleNumber] ?? mod1Img;
}

export default function ProvinhaAlegriaPage() {
  const { track: routeTrack, moduleId: routeModuleId } = useParams<{
    track?: string;
    moduleId?: string;
  }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [storeTick, setStoreTick] = useState(0);
  const [selectedTrack, setSelectedTrack] = useState<ProvinhaTrack>("bem-estar");
  const [selectedAxis, setSelectedAxis] = useState<number | "all">("all");
  const [activeExam, setActiveExam] = useState<ProvinhaExamDefinition | null>(null);
  const [studentName, setStudentName] = useState<string>(() => loadProvinhaStore().studentName);

  const tabParam = searchParams.get("aba");
  const activeTab: HubTab =
    tabParam === "diplomas" || tabParam === "premios" ? tabParam : "provinhas";

  useEffect(() => {
    return subscribeProvinhaUpdates(() => {
      setStoreTick((t) => t + 1);
      setStudentName(loadProvinhaStore().studentName);
    });
  }, []);

  const records = useMemo(() => {
    void storeTick;
    return getAllProvinhaRecords();
  }, [storeTick]);

  const recordMap = useMemo(
    () => new Map(records.map((r) => [r.examKey, r])),
    [records],
  );

  const summary = useMemo(() => {
    void storeTick;
    return getProvinhaProfileSummary();
  }, [storeTick]);

  const passedRecords = useMemo(() => records.filter((r) => r.passed), [records]);

  const directExam = useMemo(() => {
    if (!routeTrack || !routeModuleId) return null;
    if (routeTrack !== "bem-estar" && routeTrack !== "felicidade") return null;
    return getProvinhaExam(routeTrack, routeModuleId);
  }, [routeModuleId, routeTrack]);

  const bemEstarExams = useMemo(() => getAllProvinhaExams("bem-estar"), []);
  const felicidadeExams = useMemo(() => getAllProvinhaExams("felicidade"), []);

  const visibleExams = useMemo(() => {
    if (selectedTrack === "bem-estar") return bemEstarExams;
    if (selectedAxis === "all") return felicidadeExams;
    return felicidadeExams.filter((e) => e.axisNumber === selectedAxis);
  }, [bemEstarExams, felicidadeExams, selectedAxis, selectedTrack]);

  const setTab = (next: HubTab) => {
    const nextParams = new URLSearchParams(searchParams);
    if (next === "provinhas") {
      nextParams.delete("aba");
    } else {
      nextParams.set("aba", next);
    }
    setSearchParams(nextParams, { replace: true });
  };

  // Modo Subpágina Direta (/provinha-da-alegria/:track/:moduleId)
  if (routeTrack && routeModuleId) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#071119] text-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/provinha-da-alegria"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar à Central da Provinha da Alegria</span>
            </Link>

            <Link
              to={
                routeTrack === "bem-estar"
                  ? `/module/${routeModuleId}`
                  : `/ciencia-da-felicidade`
              }
              className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
            >
              Abrir conteúdo do módulo
            </Link>
          </div>

          {directExam ? (
            <ProvinhaModalRunner exam={directExam} open mode="page" />
          ) : (
            <div className="rounded-2xl border border-border bg-card p-8 text-center space-y-4">
              <p className="font-editorial text-xl font-semibold">
                Módulo da Provinha não encontrado
              </p>
              <p className="text-sm text-muted-foreground">
                Escolha um dos 40 módulos disponíveis na Central da Provinha da Alegria.
              </p>
              <button
                type="button"
                onClick={() => navigate("/provinha-da-alegria")}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold cursor-pointer"
              >
                Ver todos os 40 módulos
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#071119] text-foreground">
      {/* Faixa Hero Luminosa Solar Prism · Estúdio Hollywood Daylight (Zero Azul-Escuro Pesado) */}
      <header
        data-testid="provinha-solar-hero"
        className="relative overflow-hidden border-b border-[#EAE2D0] dark:border-slate-800 bg-[#FFFDF8] dark:bg-[#0D1624] text-[#162033] dark:text-white"
      >
        {/* Linha Prisma Superior */}
        <div
          className="relative z-20 flex h-1.5 w-full"
          style={{
            background:
              "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 56%, #FEA917 78%, #D71765 100%)",
          }}
          aria-hidden="true"
        />

        {/* Halos Solares Sutis da Marca (Amarelo Solar + Turquesa Neon + Magenta) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-90 dark:opacity-25"
          style={{
            background:
              "radial-gradient(ellipse 52% 60% at 8% 12%, rgba(0, 194, 203, 0.16), transparent 65%), radial-gradient(ellipse 46% 52% at 48% 100%, rgba(255, 189, 12, 0.18), transparent 65%), radial-gradient(ellipse 40% 48% at 96% 18%, rgba(215, 23, 101, 0.10), transparent 60%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-8 sm:pb-10 space-y-6">
          {/* Breadcrumb de Navegação Luminoso */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/ciencia-do-bem-estar"
                className="inline-flex items-center gap-1.5 text-[#0B6E75] dark:text-[#2DD4BF] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ciência do Bem-Estar</span>
              </Link>
              <span className="text-[#CBD5E1] dark:text-slate-600" aria-hidden="true">
                /
              </span>
              <Link
                to="/ciencia-da-felicidade"
                className="text-[#475569] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white transition-colors"
              >
                Formação 7 Eixos
              </Link>
              <span className="text-[#CBD5E1] dark:text-slate-600" aria-hidden="true">
                /
              </span>
              <Link
                to="/escolas#cenarios"
                className="text-[#B45309] dark:text-[#FFBD0C] hover:underline font-bold"
              >
                Escolas Piloto 2027
              </Link>
            </div>

            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
              Instituto Felicidade para Todos
            </span>
          </div>

          {/* Grid Solar Assimétrico: Texto Claro à Esquerda + Fotografia Cinematográfica Nítida à Direita */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
                <span className="w-2 h-2 rounded-full bg-[#FFBD0C]" aria-hidden="true" />
                <span>Central Interativa de Avaliações · 40 Módulos Integrados</span>
              </p>

              <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[#162033] dark:text-white leading-[1.08] [text-wrap:balance]">
                Provinha da{" "}
                <span className="bg-gradient-to-r from-[#0B6E75] via-[#00A8B5] to-[#D71765] bg-clip-text text-transparent">
                  Alegria
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed max-w-2xl">
                Receba sua nota na hora em todos os módulos da{" "}
                <strong className="font-bold text-[#162033] dark:text-white">
                  Formação em Ciência do Bem-Estar (5 módulos)
                </strong>{" "}
                e da{" "}
                <strong className="font-bold text-[#162033] dark:text-white">
                  Formação em Ciência da Felicidade (35 módulos)
                </strong>
                . Aprovou? Gere seu Diplominha em pergaminho 300 DPI, gire a Roleta 3D do Bem-Estar
                e desbloqueie presentes para você, sua família, professores e comunidade.
              </p>

              {/* 3 Indicadores Claros com Acentos Prisma Solar */}
              <div className="grid grid-cols-3 gap-3 max-w-lg pt-1">
                <div className="rounded-xl border border-[#E6DEC9] dark:border-slate-700 bg-white/95 dark:bg-slate-900/80 p-3 shadow-xs border-t-2 border-t-[#00C2CB]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B6475] dark:text-slate-400">
                    Diplominhas
                  </p>
                  <p className="mt-1 font-mono text-xl sm:text-2xl font-extrabold tabular-nums text-[#162033] dark:text-white">
                    {summary.totalPassedModules}
                    <span className="text-xs font-semibold text-[#64748B]">/40</span>
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6DEC9] dark:border-slate-700 bg-white/95 dark:bg-slate-900/80 p-3 shadow-xs border-t-2 border-t-[#4EAD2B]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B6475] dark:text-slate-400">
                    XP Total
                  </p>
                  <p className="mt-1 font-mono text-xl sm:text-2xl font-extrabold tabular-nums text-[#0B6E75] dark:text-[#2DD4BF]">
                    {summary.totalXp}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6DEC9] dark:border-slate-700 bg-white/95 dark:bg-slate-900/80 p-3 shadow-xs border-t-2 border-t-[#FFBD0C]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B6475] dark:text-slate-400">
                    Passes
                  </p>
                  <p className="mt-1 font-mono text-xl sm:text-2xl font-extrabold tabular-nums text-[#B45309] dark:text-[#FFBD0C] flex items-center gap-1">
                    <Ticket className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{summary.totalPasses}</span>
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  data-testid="provinha-export-blueprint-btn"
                  onClick={() => downloadAiBlueprintTxt()}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-[#EFFCFC] border border-[#0B6E75]/35 text-xs font-bold text-[#0B6E75] dark:text-[#2DD4BF] shadow-xs transition-colors cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Exportar Blueprint para IA (.txt)</span>
                </button>
                <Link
                  to="/familia"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-[#FDF0F5] dark:bg-pink-950/30 hover:bg-[#FCE2EC] border border-[#D71765]/30 text-xs font-bold text-[#9F1249] dark:text-pink-300 transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Portal da Família</span>
                </Link>
              </div>
            </div>

            {/* Moldura Fotográfica Cinematográfica 100% Nítida (Diploma & Estudantes Iluminados!) */}
            <div className="lg:col-span-5">
              <div
                className="rounded-[24px] p-[2px] shadow-[0_24px_60px_-20px_rgba(0,180,216,0.25),0_12px_28px_-14px_rgba(255,189,12,0.25)]"
                style={{
                  background:
                    "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 56%, #FEA917 78%, #D71765 100%)",
                }}
              >
                <div className="relative rounded-[22px] overflow-hidden bg-[#FFF9EB] aspect-[16/10]">
                  <img
                    src={provinhaCentralHeroImg}
                    alt="Estudantes brasileiros e educadora celebrando seu Diplominha na Provinha da Alegria sob luz dourada"
                    referrerPolicy="no-referrer"
                    loading="eager"
                    className="w-full h-full object-cover object-center brightness-105 contrast-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#162033]/55 via-[#162033]/15 to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#FFFDF8]/95 text-[#162033] text-[11px] font-bold shadow-sm border border-[#FFBD0C]/50">
                      Diplominha 300 DPI + Roleta do Impacto
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navegação por 3 Abas Funcionais (Estilo Solar Claro) */}
          <div
            role="tablist"
            aria-label="Seções da Provinha da Alegria"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F2ECE0] dark:bg-slate-900 border border-[#E5DAC5] dark:border-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "provinhas"}
              onClick={() => setTab("provinhas")}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "provinhas"
                  ? "bg-white dark:bg-slate-800 text-[#0B6E75] dark:text-white shadow-xs"
                  : "text-[#5B6475] dark:text-slate-300 hover:text-[#162033]"
              }`}
            >
              <GraduationCap className="h-4 w-4 text-[#00B4D8]" aria-hidden="true" />
              <span>Provinhas (40)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "diplomas"}
              onClick={() => setTab("diplomas")}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "diplomas"
                  ? "bg-white dark:bg-slate-800 text-[#0B6E75] dark:text-white shadow-xs"
                  : "text-[#5B6475] dark:text-slate-300 hover:text-[#162033]"
              }`}
            >
              <Award className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              <span>Meus Diplominhas ({passedRecords.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "premios"}
              onClick={() => setTab("premios")}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "premios"
                  ? "bg-white dark:bg-slate-800 text-[#0B6E75] dark:text-white shadow-xs"
                  : "text-[#5B6475] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
              }`}
            >
              <Gift className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              <span>Clube de Experiências &amp; Prêmios</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-24">
        {/* ─── ABA 1: TODAS AS 40 PROVINHAS COM IMAGENS TEMÁTICAS CORRELACIONADAS ─── */}
        {activeTab === "provinhas" && (
          <div className="space-y-6">
            {/* Seletor das 2 Formações */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="inline-flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTrack("bem-estar")}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    selectedTrack === "bem-estar"
                      ? "bg-[#0F766E] text-white border-[#0F766E]"
                      : "bg-card text-foreground border-border hover:border-foreground/30"
                  }`}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Ciência do Bem-Estar ({summary.bemEstarPassedCount}/5)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedTrack("felicidade")}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    selectedTrack === "felicidade"
                      ? "bg-[#0F766E] text-white border-[#0F766E]"
                      : "bg-card text-foreground border-border hover:border-foreground/30"
                  }`}
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Ciência da Felicidade · 7 Eixos ({summary.felicidadePassedCount}/35)</span>
                </button>
              </div>

              {/* Filtro por Eixo (quando na trilha 7 Eixos) */}
              {selectedTrack === "felicidade" && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedAxis("all")}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      selectedAxis === "all"
                        ? "bg-foreground text-background border-foreground"
                        : "bg-card text-muted-foreground border-border hover:text-foreground"
                    }`}
                  >
                    Todos (35)
                  </button>
                  {[1, 2, 3, 4, 5, 6, 7].map((axisNum) => (
                    <button
                      key={axisNum}
                      type="button"
                      onClick={() => setSelectedAxis(axisNum)}
                      className={`min-h-[34px] px-2.5 rounded-lg font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedAxis === axisNum
                          ? "bg-[#0F766E] text-white border-[#0F766E]"
                          : "bg-card text-muted-foreground border-border hover:text-foreground"
                      }`}
                    >
                      Eixo 0{axisNum}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Grade de Módulos com Cabeçalhos Fotográficos Temáticos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleExams.map((exam) => {
                const rec = recordMap.get(exam.examKey);
                const passed = Boolean(rec?.passed);
                const cardImg = resolveExamCardImage(exam);

                return (
                  <article
                    key={exam.examKey}
                    className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md hover:border-foreground/25 transition-all"
                  >
                    <div>
                      {/* Imagem Fotográfica Correlacionada ao Módulo/Eixo */}
                      <div className="relative h-32 w-full overflow-hidden bg-slate-900">
                        <img
                          src={cardImg}
                          alt={exam.moduleTitle}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent"
                        />
                        <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                            {exam.axisNumber
                              ? `Eixo 0${exam.axisNumber} · Módulo 0${exam.moduleNumber}`
                              : `Bem-Estar · Módulo 0${exam.moduleNumber}`}
                          </span>
                          {passed && rec ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold tabular-nums text-emerald-300">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Nota {formatGradePtBr(rec.bestGradeTen)}</span>
                            </span>
                          ) : (
                            <span className="font-mono text-[10px] font-semibold text-amber-200 tabular-nums">
                              5 questões · +100 XP
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-5 pb-4 space-y-2">
                        <h2 className="font-editorial text-lg font-semibold text-foreground leading-snug">
                          {exam.moduleTitle}
                        </h2>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                          {exam.moduleSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-border/70 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveExam(exam)}
                        className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          passed
                            ? "border border-[#0F766E]/40 bg-[#0F766E]/10 hover:bg-[#0F766E]/15 text-[#0F766E] dark:text-[#2DD4BF]"
                            : "bg-[#0F766E] hover:bg-[#0D665F] text-white"
                        }`}
                      >
                        <span>{passed ? "Ver Diplominha / Refazer" : "Fazer Provinha"}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <Link
                        to={`/provinha-da-alegria/${exam.track}/${exam.moduleId}`}
                        className="text-[11px] font-semibold text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Abrir tela cheia
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── ABA 2: MEUS DIPLOMINHAS ─── */}
        {activeTab === "diplomas" && (
          <div className="space-y-6">
            {passedRecords.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 sm:p-10 text-center max-w-xl mx-auto space-y-4">
                <div className="h-12 w-12 rounded-xl bg-[#0F766E]/10 border border-[#0F766E]/30 flex items-center justify-center mx-auto">
                  <Award className="h-6 w-6 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                </div>
                <h2 className="font-editorial text-2xl font-semibold text-foreground">
                  Seu primeiro Diplominha está a 3 minutos de distância
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Escolha qualquer módulo da Formação em Ciência do Bem-Estar ou dos 7 Eixos da
                  Ciência da Felicidade, alcance nota a partir de 7,0 e desbloqueie seu Diplominha
                  em PDF + 100 XP + 1 Passe do Clube de Experiências.
                </p>
                <button
                  type="button"
                  onClick={() => setTab("provinhas")}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-sm font-semibold cursor-pointer"
                >
                  <span>Escolher uma Provinha</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {passedRecords.map((rec) => (
                  <ProvinhaDiplomaCard
                    key={rec.examKey}
                    compact
                    studentName={studentName || getDisplayDiplomaName()}
                    onStudentNameChange={(next) => setStudentName(next)}
                    track={rec.track}
                    trackLabel={rec.trackLabel}
                    moduleTitle={rec.moduleTitle}
                    axisNumber={rec.axisNumber}
                    gradeTen={rec.bestGradeTen}
                    scorePercent={rec.bestScorePercent}
                    xpEarned={rec.xpEarnedTotal}
                    certificateCode={rec.certificateCode ?? "IFT-PA-2026-0000"}
                    issuedAtIso={rec.firstPassedAt ?? rec.lastAttemptAt}
                    distinction={rec.distinction}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── ABA 3: CLUBE DE EXPERIÊNCIAS & PRÊMIOS ─── */}
        {activeTab === "premios" && (
          <ProvinhaRewardsShowcase
            summary={summary}
            onStartNextExam={() => setTab("provinhas")}
          />
        )}
      </main>

      {activeExam && (
        <ProvinhaModalRunner
          exam={activeExam}
          open={Boolean(activeExam)}
          onClose={() => setActiveExam(null)}
          initialView={recordMap.get(activeExam.examKey)?.passed ? "diploma" : "intro"}
        />
      )}
    </div>
  );
}
