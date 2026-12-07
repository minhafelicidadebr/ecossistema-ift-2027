import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Headphones,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Network,
  Presentation,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  clearEducatorStudioSession,
  isEducatorStudioUnlocked,
  unlockEducatorStudioOnServer,
} from "@/lib/estudio-educador/educatorStudioSession";
import {
  getAllEducatorModules,
  type EducatorAudience,
  type EducatorModuleCatalogItem,
  type EducatorStudioModeId,
} from "@/lib/estudio-educador/educatorPromptEngine";
import { ProgramCourseExplorer } from "@/components/estudio-educador/ProgramCourseExplorer";
import { NotebookLmNativeStudio } from "@/components/estudio-educador/NotebookLmNativeStudio";
import { SlideDeck15Preview } from "@/components/estudio-educador/SlideDeck15Preview";
import { PromptWorkbenchStudio } from "@/components/estudio-educador/PromptWorkbenchStudio";
import { AiEcosystemHub } from "@/components/estudio-educador/AiEcosystemHub";
import { PromptLibraryExplorer } from "@/components/estudio-educador/PromptLibraryExplorer";
import { WelcomeStudioVideoFrame } from "@/components/estudio-educador/WelcomeStudioVideoFrame";
import { EducatorSchoolIntelligencePanel } from "@/components/estudio-educador/EducatorSchoolIntelligencePanel";
import type {
  StudioActionRecommendation,
  StudioPrefillPayload,
} from "@/lib/estudio-educador/schoolIntelligenceEngine";

function openAlegriaWithPrompt(prompt: string) {
  window.dispatchEvent(new CustomEvent("mf:open-alegria", { detail: { prompt } }));
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function resolveDeepLinkedModule(
  allModules: readonly EducatorModuleCatalogItem[],
  paramValue: string | null,
): EducatorModuleCatalogItem | null {
  if (!paramValue) return null;
  const raw = paramValue.trim().toLowerCase();
  if (!raw) return null;
  return (
    allModules.find((m) => m.key.toLowerCase() === raw) ??
    allModules.find((m) => m.moduleId.toLowerCase() === raw) ??
    null
  );
}

export default function EstudioEducadorIaPage() {
  const [searchParams] = useSearchParams();
  const allModules = useMemo(() => getAllEducatorModules(), []);

  const deepLinkedModule = useMemo(
    () => resolveDeepLinkedModule(allModules, searchParams.get("modulo")),
    [allModules, searchParams],
  );
  const deepLinkedLesson = searchParams.get("aula") ?? "";
  const deepLinkedMode = searchParams.get("modo") as EducatorStudioModeId | null;

  const [unlocked, setUnlocked] = useState<boolean>(() => isEducatorStudioUnlocked());
  const [passphrase, setPassphrase] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Unified Studio Selection State (Choose once -> syncs Slides, Podcast-Aula, Infographics, Chat & Super Prompts)
  const [selectedModuleKeys, setSelectedModuleKeys] = useState<string[]>(() => {
    if (deepLinkedModule) return [deepLinkedModule.key];
    return allModules[0] ? [allModules[0].key] : [];
  });
  const [selectedLessonFocus, setSelectedLessonFocus] = useState<string>(deepLinkedLesson);
  const [audience, setAudience] = useState<EducatorAudience>(() =>
    deepLinkedModule?.track === "felicidade" ? "professores" : "adolescentes",
  );
  const [schoolName, setSchoolName] = useState<string>("");
  const [customGoal, setCustomGoal] = useState<string>("");
  const [activeStudioTab, setActiveStudioTab] = useState<EducatorStudioModeId>(() => {
    if (
      deepLinkedMode === "slides" ||
      deepLinkedMode === "podcast" ||
      deepLinkedMode === "artifacts" ||
      deepLinkedMode === "chat"
    ) {
      return deepLinkedMode;
    }
    return "slides";
  });
  const [radarPrefill, setRadarPrefill] = useState<StudioPrefillPayload | null>(null);
  const [radarPrefillNonce, setRadarPrefillNonce] = useState(0);

  // Sync if URL query params change while already on the studio page
  useEffect(() => {
    if (deepLinkedModule) {
      setSelectedModuleKeys([deepLinkedModule.key]);
      setSelectedLessonFocus(deepLinkedLesson);
      if (deepLinkedModule.track === "felicidade") {
        setAudience("professores");
      } else {
        setAudience("adolescentes");
      }
    }
    if (
      deepLinkedMode === "slides" ||
      deepLinkedMode === "podcast" ||
      deepLinkedMode === "artifacts" ||
      deepLinkedMode === "chat"
    ) {
      setActiveStudioTab(deepLinkedMode);
    }
  }, [deepLinkedModule, deepLinkedLesson, deepLinkedMode]);

  const activePrimaryModule = useMemo(
    () => allModules.find((m) => m.key === selectedModuleKeys[0]) ?? allModules[0],
    [allModules, selectedModuleKeys],
  );

  const handleSelectPrimaryModule = (moduleKey: string) => {
    setSelectedModuleKeys((prev) => {
      const others = prev.filter((k) => k !== moduleKey).slice(0, 2);
      return [moduleKey, ...others];
    });
  };

  const handleToggleSecondaryModule = (moduleKey: string) => {
    setSelectedModuleKeys((prev) => {
      if (prev.includes(moduleKey)) {
        if (prev.length === 1) return prev;
        return prev.filter((k) => k !== moduleKey);
      }
      if (prev.length >= 3) {
        return [prev[0], prev[2], moduleKey];
      }
      return [...prev, moduleKey];
    });
  };

  const handleLaunchCreation = (mode: EducatorStudioModeId) => {
    setActiveStudioTab(mode);
    scrollToSection("oficina-criacao");
  };

  const handleApplyRadarRecommendation = (rec: StudioActionRecommendation) => {
    setSelectedModuleKeys([rec.prefill.moduleKey]);
    setSelectedLessonFocus(rec.prefill.lessonFocus);
    setAudience(rec.prefill.audience);
    setSchoolName(rec.prefill.schoolName);
    setCustomGoal(rec.prefill.customGoal);
    const targetMode: EducatorStudioModeId =
      rec.prefill.recommendedArtifact === "slides_15"
        ? "slides"
        : rec.prefill.recommendedArtifact === "podcast_2vozes"
          ? "podcast"
          : "artifacts";
    setActiveStudioTab(targetMode);
    setRadarPrefill(rec.prefill);
    setRadarPrefillNonce((n) => n + 1);
    scrollToSection("oficina-criacao");
  };

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    const result = await unlockEducatorStudioOnServer(passphrase);
    setSubmitting(false);
    if (!result.ok) {
      setError("error" in result ? result.error : "Não foi possível validar o acesso.");
      return;
    }
    setUnlocked(true);
    setPassphrase("");
  };

  const handleLock = () => {
    clearEducatorStudioSession();
    setUnlocked(false);
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A101D] flex flex-col justify-between p-4 sm:p-6">
        <header className="max-w-5xl w-full mx-auto flex items-center justify-between py-2">
          <Link
            to="/"
            className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Voltar ao Portal Minha Felicidade</span>
          </Link>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Instituto Felicidade para Todos
          </span>
        </header>

        <main className="w-full max-w-md mx-auto my-auto py-10">
          <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#DFD7C8] dark:border-slate-800 shadow-xl overflow-hidden">
            <div
              className="h-1 w-full bg-gradient-to-r from-[#0F766E] via-[#D96B16] to-[#F59E0B]"
              aria-hidden="true"
            />
            <form onSubmit={handleUnlock} className="p-6 sm:p-7 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ambiente Exclusivo · Professores e Gestores</span>
                </p>
                <h1 className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white leading-tight">
                  Estúdio Criativo do Educador
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Digite a senha institucional para criar <strong>aulas de 15 slides</strong>,{" "}
                  <strong>Podcast-Aula em 2 vozes</strong>, <strong>infográficos</strong> e{" "}
                  <strong>campanhas escolares</strong> a partir dos 40 módulos científicos — sem
                  precisar de conhecimento técnico.
                </p>
              </div>

              {deepLinkedModule && (
                <div className="rounded-xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E]/30 px-3.5 py-2.5 text-xs text-[#0F172A] dark:text-slate-100 space-y-0.5">
                  <p className="font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                    Aula já reservada para você ao entrar:
                  </p>
                  <p className="font-medium">
                    {deepLinkedModule.numberLabel} — {deepLinkedModule.title}
                  </p>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="inline-educator-passphrase"
                  className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Senha institucional</span>
                </label>
                <div className="relative">
                  <input
                    id="inline-educator-passphrase"
                    data-testid="inline-educator-passphrase-input"
                    type={showPass ? "text" : "password"}
                    value={passphrase}
                    onChange={(e) => {
                      setPassphrase(e.target.value);
                      if (error) setError(null);
                    }}
                    autoFocus
                    placeholder="Digite a senha institucional..."
                    className="w-full min-h-[44px] pl-3.5 pr-11 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? "Ocultar senha" : "Mostrar senha"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[34px] min-h-[34px] flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 pt-1">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-testid="inline-educator-gate-submit"
                className="w-full min-h-[46px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Validando acesso...</span>
                  </>
                ) : (
                  <>
                    <span>Entrar no Estúdio Criativo</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-1.5 leading-relaxed">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Conteúdo 100% verificado cientificamente · Zero coleta de dados de estudantes
                  (LGPD Art. 14).
                </span>
              </p>
            </form>
          </div>
        </main>

        <footer className="max-w-5xl w-full mx-auto text-center text-xs text-slate-500 dark:text-slate-400 py-2">
          Instituto Felicidade para Todos · Ecossistema Minha Felicidade
        </footer>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A101D] text-[#0F172A] dark:text-slate-100 overflow-x-hidden"
      data-testid="estudio-educador-unlocked-root"
    >
      {/* 3-Zone Editorial Sticky Top Bar (Zero Technical Jargon) */}
      <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 dark:bg-[#0A101D]/95 backdrop-blur-md border-b border-[#E5DEC9] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Brand & Return */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              className="min-h-[36px] px-2.5 rounded-lg border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Portal</span>
            </Link>
            <div className="min-w-0">
              <p className="font-editorial text-sm sm:text-base font-bold text-[#0F172A] dark:text-white truncate">
                Estúdio Criativo do Educador
              </p>
              <p className="text-[11px] text-[#0F766E] dark:text-[#2DD4BF] font-medium truncate hidden md:block">
                40 Módulos Científicos · Slides, Podcast-Aula & Mídias
              </p>
            </div>
          </div>

          {/* Center: Clean Human Navigation */}
          <nav
            aria-label="Seções do Estúdio Criativo do Educador"
            className="hidden lg:flex items-center gap-5 text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            <button
              type="button"
              onClick={() => scrollToSection("radar-escolar")}
              className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap cursor-pointer"
            >
              Radar da Escola
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("escolher-aula")}
              className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap cursor-pointer"
            >
              Escolher Aula
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("oficina-criacao")}
              className="text-[#0F766E] dark:text-[#2DD4BF] hover:underline transition-colors whitespace-nowrap cursor-pointer"
            >
              Criar Agora
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("modelo-15-slides")}
              className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap cursor-pointer"
            >
              Exemplo 15 Slides
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("roteiros-prontos")}
              className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap cursor-pointer"
            >
              Super Prompts
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("ferramentas-parceiras")}
              className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap cursor-pointer"
            >
              Ferramentas
            </button>
          </nav>

          {/* Right: AlegrIA Co-pilot + Clear Exit Studio Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="topbar-open-alegria-btn"
              onClick={() =>
                openAlegriaWithPrompt(
                  `AlegrIA, estou no Estúdio Criativo do Educador trabalhando no módulo "${activePrimaryModule?.title ?? "Ciência da Felicidade"}". Me ajude em 3 passos simples a transformar este tema em uma aula envolvente com slides e Podcast-Aula.`,
                )
              }
              className="min-h-[38px] px-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sm:hidden">AlegrIA</span>
              <span className="hidden sm:inline">Falar com AlegrIA</span>
            </button>

            <button
              type="button"
              data-testid="topbar-exit-studio-btn"
              onClick={handleLock}
              title="Sair do Estúdio Criativo do Educador"
              aria-label="Sair do Estúdio Criativo do Educador"
              className="min-h-[38px] px-3 rounded-xl border border-[#DFD7C8] dark:border-slate-700 hover:border-rose-500 hover:text-rose-600 dark:hover:text-rose-400 text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Sair do Estúdio</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16 sm:space-y-20">
        {/* Contextual Arrival Banner when coming from a specific module/syllabus */}
        {deepLinkedModule && (
          <div
            data-testid="deep-link-arrival-banner"
            className="rounded-2xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E]/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  Ambiente já preparado para a aula de onde você veio
                </p>
                <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                  {deepLinkedModule.trackLabel} · {deepLinkedModule.numberLabel} —{" "}
                  {deepLinkedModule.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Todos os geradores abaixo (15 Slides, Podcasts, Infográficos Visuais e Prompts)
                  já estão calibrados com o conteúdo científico deste módulo.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleLaunchCreation("slides")}
                className="min-h-[40px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Criar 15 Slides deste Módulo</span>
              </button>
              <button
                type="button"
                onClick={() => handleLaunchCreation("podcast")}
                className="min-h-[40px] px-3.5 rounded-xl bg-white dark:bg-[#111B30] border border-[#0F766E]/40 text-[#0F766E] dark:text-[#2DD4BF] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Criar Podcast</span>
              </button>
            </div>
          </div>
        )}

        {/* Editorial Hero Section (100% Human, Friendly, Tactile) */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
                Instituto Felicidade para Todos · Ambiente Docente & Gestão Escolar
              </p>

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#0F172A] dark:text-white leading-[1.1] tracking-tight [text-wrap:balance]">
                Transforme a ciência da felicidade em aulas, podcasts e mídias em poucos minutos.
              </h1>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Sem precisar dominar termos técnicos: escolha qualquer aula das{" "}
                <strong>7 Formações da Ciência da Felicidade</strong> ou de{" "}
                <strong>Ciência do Bem-Estar para Estudantes</strong> e crie materiais prontos para
                projetar, ouvir com a turma ou compartilhar com as famílias.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("escolher-aula")}
                  className="min-h-[46px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Escolher minha Aula Agora</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleLaunchCreation("podcast")}
                  className="min-h-[46px] px-5 rounded-xl bg-white dark:bg-[#111B30] border border-[#D4CBB8] dark:border-slate-700 hover:border-[#D96B16] text-[#0F172A] dark:text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Headphones className="w-4 h-4 text-[#D96B16] dark:text-amber-400" aria-hidden="true" />
                  <span>Criar Podcast em 2 Vozes</span>
                </button>
              </div>

              {/* Concise Numeric Spec Bar (Human labels, zero jargon) */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#E5DEC9] dark:border-slate-800">
                <div>
                  <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Módulos Prontos
                  </dt>
                  <dd className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white tabular-nums">
                    40
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Apresentação
                  </dt>
                  <dd className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white tabular-nums">
                    15 slides
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Áudio Criativo
                  </dt>
                  <dd className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white">
                    2 Vozes
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Confiabilidade
                  </dt>
                  <dd className="font-editorial text-2xl font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                    100% Real
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Welcome Video Frame with Colorful Prism Border */}
            <div className="lg:col-span-6">
              <WelcomeStudioVideoFrame />
            </div>
          </div>

          {/* 4 Tactile Quick-Start Intent Cards ("O que você pode criar aqui") */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(
              [
                {
                  title: "Apresentação de 15 Slides",
                  desc: "Gera 15 slides com fala do professor, destaques visuais e download em PowerPoint (.pptx) e PDF.",
                  cta: "Abrir criador de slides",
                  icon: Presentation,
                  accent: "text-[#0F766E] dark:text-[#2DD4BF]",
                  action: () => handleLaunchCreation("slides"),
                },
                {
                  title: "Podcast em 2 Vozes",
                  desc: "Cria uma conversa viva em áudio entre dois professores para ouvir em sala ou enviar à turma.",
                  cta: "Criar Podcast",
                  icon: Headphones,
                  accent: "text-[#D96B16] dark:text-amber-400",
                  action: () => handleLaunchCreation("podcast"),
                },
                {
                  title: "Infográfico Visual (6 Estilos)",
                  desc: "Gera murais visuais em Minimalista, Argila 3D, Aquarela, Esboço e mais, com download em imagem PNG.",
                  cta: "Criar infográfico visual",
                  icon: Network,
                  accent: "text-[#0E7490] dark:text-cyan-400",
                  action: () => handleLaunchCreation("artifacts"),
                },
                {
                  title: "Prompts Prontos & IAs",
                  desc: "Prompts já montados com base científica para colar em outras ferramentas criativas em 1 clique.",
                  cta: "Explorar prompts",
                  icon: Wand2,
                  accent: "text-[#9D174D] dark:text-pink-400",
                  action: () => scrollToSection("roteiros-prontos"),
                },
              ] as const
            ).map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={card.action}
                  className="group text-left rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 hover:border-[#0F766E] p-5 flex flex-col justify-between gap-3 transition-all cursor-pointer"
                >
                  <div className="space-y-2">
                    <Icon className={`w-5 h-5 ${card.accent}`} aria-hidden="true" />
                    <h2 className="font-editorial text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                      {card.title}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1">
                    <span>{card.cta}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Clean Teaching Principles Strip */}
        <section
          aria-label="Como cada material facilita a aula"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-y border-[#E5DEC9] dark:border-slate-800 py-7"
        >
          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
              01 · LEVEZA VISUAL
            </span>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
              Slides limpos e fáceis de ler
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              O detalhe fica na fala do professor — nunca em telas cheias de texto que cansam a
              atenção dos estudantes.
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
              02 · IMPACTO VISUAL
            </span>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
              Ideia + Infográfico + Fotografia
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Combinar explicação curta, imagem bem diagramada e cenas reais ajuda a turma a
              lembrar do conteúdo por muito mais tempo.
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
              03 · AULA VIVA
            </span>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
              Prática de 60s + Podcast em 2 Vozes
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Cada aula traz uma dinâmica rápida para a turma experimentar na hora, áudio educativo
              e convite para a Provinha da Alegria.
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
              04 · SEGURANÇA ESCOLAR
            </span>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
              Ciência Verificada & LGPD
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Sem dados inventados, escopo 100% educacional, proteção a menores (LGPD Art. 14) e
              rede de apoio (CVV 188).
            </p>
          </div>
        </section>

        {/* CAMADA 1: Data-Driven School Intelligence Radar & Explainable AI ("i") */}
        <EducatorSchoolIntelligencePanel
          onApplyRecommendation={handleApplyRadarRecommendation}
        />

        {/* STEP 1: Visual Portal of Both Programs (7 Formations + 5 Youth Modules) */}
        <ProgramCourseExplorer
          allModules={allModules}
          selectedModuleKeys={selectedModuleKeys}
          onSelectPrimaryModule={handleSelectPrimaryModule}
          onToggleSecondaryModule={handleToggleSecondaryModule}
          selectedLessonFocus={selectedLessonFocus}
          onChangeLessonFocus={setSelectedLessonFocus}
          audience={audience}
          onChangeAudience={setAudience}
          schoolName={schoolName}
          onChangeSchoolName={setSchoolName}
          customGoal={customGoal}
          onChangeCustomGoal={setCustomGoal}
          onLaunchCreation={handleLaunchCreation}
        />

        {/* STEP 2: Live Creation Workshop (15 Slides + Podcast-Aula 2 Vozes + Infographics + Assistant) */}
        <NotebookLmNativeStudio
          onSessionExpired={handleLock}
          selectedModuleKeys={selectedModuleKeys}
          onChangeModuleKeys={setSelectedModuleKeys}
          selectedLessonFocus={selectedLessonFocus}
          audience={audience}
          onChangeAudience={setAudience}
          schoolName={schoolName}
          onChangeSchoolName={setSchoolName}
          customGoal={customGoal}
          onChangeCustomGoal={setCustomGoal}
          activeTab={activeStudioTab}
          onChangeActiveTab={setActiveStudioTab}
          externalPrefill={radarPrefill}
          prefillNonce={radarPrefillNonce}
        />

        {/* STEP 3: Live Demonstrative 15-Slide Presentation Model */}
        <SlideDeck15Preview />

        {/* STEP 4: Full Production Super Prompt Builder (5 Skills + Hollywood Photography) */}
        <PromptWorkbenchStudio
          syncedModuleKey={selectedModuleKeys[0]}
          syncedLessonFocus={selectedLessonFocus}
          syncedAudience={audience}
          syncedSchoolName={schoolName}
          syncedCustomGoal={customGoal}
        />

        {/* STEP 5: Partner Creative Tools (Organized by Teaching Goal) */}
        <AiEcosystemHub />

        {/* STEP 6: Searchable Curated Prompt Library */}
        <PromptLibraryExplorer />

        {/* Dedicated AlegrIA Educator Co-Pilot Callout */}
        <section
          aria-labelledby="alegria-copilot-heading"
          className="rounded-2xl bg-[#0B1220] text-white border border-slate-800 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] inline-flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mentoria em Tempo Real · Sra. AlegrIA Co-Piloto Docente</span>
            </p>
            <h2
              id="alegria-copilot-heading"
              className="font-editorial text-2xl sm:text-3xl font-bold text-white"
            >
              Quer ajuda para adaptar a aula para a sua turma?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              A <strong>Sra. AlegrIA</strong> foi treinada especialmente para este estúdio. Ela
              sugere qual módulo escolher, ajuda a montar seu podcast, cria ideias de imagens para
              mural e adapta o tom para qualquer faixa etária.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0 lg:w-80">
            <button
              type="button"
              onClick={() =>
                openAlegriaWithPrompt(
                  `AlegrIA, me ajude a transformar "${activePrimaryModule?.title ?? "o Módulo 01"}" em uma aula envolvente de 15 slides para minha turma. Me pergunte primeiro qual é a idade dos meus alunos.`,
                )
              }
              className="min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center justify-between gap-2 transition-colors cursor-pointer text-left"
            >
              <span>Montar aula de 15 slides com AlegrIA</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                openAlegriaWithPrompt(
                  "AlegrIA, quero criar um podcast educativo e um mural escolar para a Semana do Bem-Estar envolvendo professores, estudantes e famílias. Qual sequência você recomenda?",
                )
              }
              className="min-h-[42px] px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold inline-flex items-center justify-between gap-2 transition-colors cursor-pointer text-left"
            >
              <span>Planejar Podcast e Semana do Bem-Estar</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                openAlegriaWithPrompt(
                  "AlegrIA, me ajude a criar uma ideia de capa visual inspiradora e acolhedora para a minha próxima aula sobre felicidade e bem-estar na escola.",
                )
              }
              className="min-h-[42px] px-4 rounded-xl border border-slate-700 hover:border-[#2DD4BF] text-[#2DD4BF] text-xs font-semibold inline-flex items-center justify-between gap-2 transition-colors cursor-pointer text-left"
            >
              <span>Criar capa visual para a próxima aula</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-[#E5DEC9] dark:border-slate-800 bg-white dark:bg-[#0B1220] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            Estúdio Criativo do Educador · Instituto Felicidade para Todos. Conteúdo educacional
            cientificamente verificado — não substitui atendimento clínico (CVV 188).
          </p>
          <div className="flex flex-wrap items-center gap-4 font-medium">
            <Link to="/" className="hover:text-[#0F172A] dark:hover:text-white">
              Portal Oficial
            </Link>
            <Link to="/ciencia-do-bem-estar" className="hover:text-[#0F172A] dark:hover:text-white">
              Ciência do Bem-Estar
            </Link>
            <Link to="/ciencia-da-felicidade/curso" className="hover:text-[#0F172A] dark:hover:text-white">
              7 Formações
            </Link>
            <Link to="/provinha-da-alegria" className="hover:text-[#0F172A] dark:hover:text-white">
              Provinha da Alegria
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
