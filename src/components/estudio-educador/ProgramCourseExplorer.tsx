import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  GraduationCap,
  Headphones,
  Layers,
  Plus,
  Presentation,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";
import {
  AUDIENCE_META,
  SEVEN_FORMATIONS_STUDIO_CATALOG,
  TEACHER_OCCASION_PRESETS,
  type EducatorAudience,
  type EducatorModuleCatalogItem,
  type EducatorProgramTrack,
  type EducatorStudioModeId,
} from "@/lib/estudio-educador/educatorPromptEngine";
import vitrine7FormacoesImg from "@/assets/images/estudio_educador_vitrine_7formacoes_1796442880039.jpg";
import vitrineEstudantesImg from "@/assets/images/estudio_educador_vitrine_estudantes_1796442881840.jpg";

interface ProgramCourseExplorerProps {
  allModules: readonly EducatorModuleCatalogItem[];
  selectedModuleKeys: string[];
  onSelectPrimaryModule: (moduleKey: string) => void;
  onToggleSecondaryModule: (moduleKey: string) => void;
  selectedLessonFocus: string;
  onChangeLessonFocus: (lesson: string) => void;
  audience: EducatorAudience;
  onChangeAudience: (audience: EducatorAudience) => void;
  schoolName: string;
  onChangeSchoolName: (value: string) => void;
  customGoal: string;
  onChangeCustomGoal: (value: string) => void;
  onLaunchCreation: (mode: EducatorStudioModeId) => void;
}

export function ProgramCourseExplorer({
  allModules,
  selectedModuleKeys,
  onSelectPrimaryModule,
  onToggleSecondaryModule,
  selectedLessonFocus,
  onChangeLessonFocus,
  audience,
  onChangeAudience,
  schoolName,
  onChangeSchoolName,
  customGoal,
  onChangeCustomGoal,
  onLaunchCreation,
}: ProgramCourseExplorerProps) {
  const primaryModule = useMemo(
    () =>
      allModules.find((m) => m.key === selectedModuleKeys[0]) ?? allModules[0],
    [allModules, selectedModuleKeys],
  );

  const [activeTrack, setActiveTrack] = useState<EducatorProgramTrack>(
    () => primaryModule?.track ?? "felicidade",
  );
  const [activeAxis, setActiveAxis] = useState<number>(
    () => primaryModule?.axisNumber ?? 1,
  );
  const [activeOccasionId, setActiveOccasionId] = useState<string>("aula-50");

  // Keep visible program track & Formation axis aligned when primaryModule changes externally (deep-link)
  useEffect(() => {
    if (!primaryModule) return;
    setActiveTrack(primaryModule.track);
    if (primaryModule.track === "felicidade" && primaryModule.axisNumber) {
      setActiveAxis(primaryModule.axisNumber);
    }
  }, [primaryModule]);

  const visibleModules = useMemo(() => {
    if (activeTrack === "bem-estar") {
      return allModules.filter((m) => m.track === "bem-estar");
    }
    return allModules.filter(
      (m) => m.track === "felicidade" && m.axisNumber === activeAxis,
    );
  }, [allModules, activeTrack, activeAxis]);

  const activeFormationMeta = useMemo(
    () =>
      SEVEN_FORMATIONS_STUDIO_CATALOG.find((f) => f.axisNumber === activeAxis) ??
      SEVEN_FORMATIONS_STUDIO_CATALOG[0],
    [activeAxis],
  );

  const handleChooseTrack = (track: EducatorProgramTrack) => {
    setActiveTrack(track);
    if (track === "bem-estar") {
      const firstBemEstar = allModules.find((m) => m.track === "bem-estar");
      if (firstBemEstar) {
        onSelectPrimaryModule(firstBemEstar.key);
        onChangeLessonFocus("");
      }
    } else {
      const firstInAxis = allModules.find(
        (m) => m.track === "felicidade" && m.axisNumber === activeAxis,
      );
      if (firstInAxis) {
        onSelectPrimaryModule(firstInAxis.key);
        onChangeLessonFocus("");
      }
    }
  };

  const handleChooseAxis = (axisNumber: number) => {
    setActiveTrack("felicidade");
    setActiveAxis(axisNumber);
    const firstInAxis = allModules.find(
      (m) => m.track === "felicidade" && m.axisNumber === axisNumber,
    );
    if (firstInAxis) {
      onSelectPrimaryModule(firstInAxis.key);
      onChangeLessonFocus("");
    }
  };

  const handleSelectModuleCard = (mod: EducatorModuleCatalogItem) => {
    onSelectPrimaryModule(mod.key);
    onChangeLessonFocus("");
  };

  const handleSelectOccasion = (presetId: string) => {
    const found = TEACHER_OCCASION_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActiveOccasionId(found.id);
    onChangeCustomGoal(found.goalText);
    if (found.suggestedAudience) {
      onChangeAudience(found.suggestedAudience);
    }
  };

  return (
    <section
      id="escolher-aula"
      aria-labelledby="escolher-aula-heading"
      data-testid="program-course-explorer"
      className="space-y-8"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5DEC9] dark:border-slate-800 pb-5">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
            Passo 01 · Escolha o Curso, o Módulo e a Aula
          </p>
          <h2
            id="escolher-aula-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight"
          >
            Qual conteúdo do Instituto você quer transformar em aula hoje?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Escolha abaixo entre as <strong>7 Formações da Ciência da Felicidade</strong> ou o curso{" "}
            <strong>Ciência do Bem-Estar para Estudantes</strong>. Ao selecionar uma aula, toda a
            oficina de slides, Podcast-Aula, infográficos e roteiros já se prepara automaticamente
            para ela.
          </p>
        </div>

        <p className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
          40 Módulos Científicos · 2 Programas Oficiais
        </p>
      </div>

      {/* 2 Cinematic Program Door Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Program 1: 7 Formações da Ciência da Felicidade */}
        <button
          type="button"
          data-testid="explorer-program-felicidade"
          onClick={() => handleChooseTrack("felicidade")}
          className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer bg-white dark:bg-[#111B30] flex flex-col ${
            activeTrack === "felicidade"
              ? "border-[#0F766E] ring-2 ring-[#0F766E]/25 shadow-md"
              : "border-[#E5DEC9] dark:border-slate-800 hover:border-[#0F766E]/60"
          }`}
        >
          <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#0B1520]">
            <img
              src={vitrine7FormacoesImg}
              alt="Educadores brasileiros colaborando em mesa de madeira iluminada com luz natural planejando aulas das 7 Formações"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#08151E]/90 via-[#08151E]/30 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0F766E] via-[#D96B16] to-[#F59E0B]"
              aria-hidden="true"
            />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-white">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#5EEAD4] tabular-nums">
                  7 Formações · 35 Módulos
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-tight">
                  Ciência da Felicidade
                </h3>
              </div>
              <span
                className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  activeTrack === "felicidade"
                    ? "bg-[#0F766E] text-white"
                    : "bg-white/15 text-white"
                }`}
                aria-hidden="true"
              >
                {activeTrack === "felicidade" ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </span>
            </div>
          </div>

          <div className="p-5 space-y-2.5 flex-1">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Da Eudaimonia, PERMA+V e Educação Positiva até Sustentabilidade (17 ODS), Direito
              Humano, Saúde no Trabalho (NR-1) e Relatório Mundial da Felicidade.
            </p>
            <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
              Ideal para aulas aprofundadas, jornadas docentes, gestores e projetos interdisciplinares.
            </p>
          </div>
        </button>

        {/* Program 2: Ciência do Bem-Estar para Estudantes */}
        <button
          type="button"
          data-testid="explorer-program-bem-estar"
          onClick={() => handleChooseTrack("bem-estar")}
          className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer bg-white dark:bg-[#111B30] flex flex-col ${
            activeTrack === "bem-estar"
              ? "border-[#D96B16] ring-2 ring-[#D96B16]/25 shadow-md"
              : "border-[#E5DEC9] dark:border-slate-800 hover:border-[#D96B16]/60"
          }`}
        >
          <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#0B1520]">
            <img
              src={vitrineEstudantesImg}
              alt="Professora brasileira conduzindo roda de conversa luminosa com estudantes do ensino médio em sala de aula acolhedora"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#08151E]/90 via-[#08151E]/30 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D96B16] via-[#F59E0B] to-[#0F766E]"
              aria-hidden="true"
            />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-white">
              <div>
                <p className="font-mono text-[11px] font-semibold text-amber-300 tabular-nums">
                  5 Módulos Práticos · 12 a 17 anos
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-tight">
                  Ciência do Bem-Estar para Estudantes
                </h3>
              </div>
              <span
                className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  activeTrack === "bem-estar"
                    ? "bg-[#D96B16] text-white"
                    : "bg-white/15 text-white"
                }`}
                aria-hidden="true"
              >
                {activeTrack === "bem-estar" ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </span>
            </div>
          </div>

          <div className="p-5 space-y-2.5 flex-1">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Mente e expectativas, redes sociais, comparação, sono, 6 hábitos comprovados
              (Rewirements), foco e método WOOP com linguagem direta para jovens.
            </p>
            <p className="text-xs font-medium text-[#D96B16] dark:text-amber-400">
              Ideal para Fundamental II, Ensino Médio, tutoria, encontros de famílias e Provinha da Alegria.
            </p>
          </div>
        </button>
      </div>

      {/* 7 Formations Selector Strip (when Ciência da Felicidade is active) */}
      {activeTrack === "felicidade" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 inline-flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>Escolha uma das 7 Formações da Ciência da Felicidade:</span>
            </p>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {activeFormationMeta.fullTitle}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="As 7 Formações da Ciência da Felicidade"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2"
          >
            {SEVEN_FORMATIONS_STUDIO_CATALOG.map((formation) => {
              const isSelected = formation.axisNumber === activeAxis;
              return (
                <button
                  key={formation.axisNumber}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`explorer-formation-${formation.axisNumber}`}
                  onClick={() => handleChooseAxis(formation.axisNumber)}
                  className={`relative rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer overflow-hidden ${
                    isSelected
                      ? "bg-white dark:bg-[#17233B] border-[#0F172A]/25 dark:border-white/30 shadow-sm"
                      : "bg-[#FAF8F3] dark:bg-[#0D1526] border-[#E5DEC9] dark:border-slate-800 hover:bg-white dark:hover:bg-[#131F35]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 ${isSelected ? "h-[3px]" : "h-[2px] opacity-45"}`}
                    style={{ backgroundColor: formation.accentHex }}
                  />
                  <span className="font-mono text-[11px] font-bold tabular-nums text-slate-500 dark:text-slate-400 block">
                    {formation.code}
                    {formation.badgeNote ? ` · ${formation.badgeNote}` : ""}
                  </span>
                  <span
                    className={`text-xs leading-snug block mt-0.5 line-clamp-2 ${
                      isSelected
                        ? "font-bold text-[#0F172A] dark:text-white"
                        : "font-medium text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {formation.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 5 Tactile Module Cards */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 inline-flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>
              {activeTrack === "bem-estar"
                ? "Escolha o módulo de Ciência do Bem-Estar para Estudantes:"
                : `Escolha um dos 5 módulos da Formação 0${activeAxis}:`}
            </span>
          </p>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Você pode focar em 1 módulo ou combinar até 3 módulos na mesma aula
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {visibleModules.map((mod, idx) => {
            const isPrimary = selectedModuleKeys[0] === mod.key;
            const isCombined = selectedModuleKeys.includes(mod.key);
            return (
              <div
                key={mod.key}
                data-testid={`explorer-module-card-${mod.moduleId}`}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                  isPrimary
                    ? "bg-white dark:bg-[#17233B] border-[#0F766E] ring-2 ring-[#0F766E]/20 shadow-sm"
                    : isCombined
                      ? "bg-[#0F766E]/5 dark:bg-[#0F766E]/15 border-[#0F766E]/50"
                      : "bg-white dark:bg-[#111B30] border-[#E5DEC9] dark:border-slate-800 hover:border-[#0F766E]/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectModuleCard(mod)}
                  className="text-left space-y-1.5 cursor-pointer flex-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                      Módulo 0{idx + 1}
                    </span>
                    {isPrimary && (
                      <span className="text-[10px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                        Selecionado
                      </span>
                    )}
                  </div>
                  <h4 className="font-editorial text-sm font-bold text-[#0F172A] dark:text-white leading-snug line-clamp-2">
                    {mod.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </button>

                <div className="pt-2 border-t border-[#EFE9DC] dark:border-slate-800 flex items-center justify-between gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => handleSelectModuleCard(mod)}
                    className="font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                  >
                    {isPrimary ? "Aula principal" : "Usar este"}
                  </button>

                  {!isPrimary && (
                    <button
                      type="button"
                      onClick={() => onToggleSecondaryModule(mod.key)}
                      className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
                        isCombined
                          ? "text-[#D96B16] dark:text-amber-400"
                          : "text-slate-500 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      {isCombined ? (
                        <>
                          <Check className="w-3 h-3" /> Combinado
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3" /> Somar
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Module Deep Focus: Lesson/Topic Tags + Audience & Occasion Bar */}
      {primaryModule && (
        <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#DFD7C8] dark:border-slate-800 p-5 sm:p-6 space-y-6">
          {/* Specific Lesson / Topic Selector Tags */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  Aula ativa · {primaryModule.trackLabel} ({primaryModule.numberLabel})
                </p>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
                  {primaryModule.title}
                </h3>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Clique em um tópico específico se quiser focar a aula nele
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Escolher aula ou tópico do módulo">
              <button
                type="button"
                onClick={() => onChangeLessonFocus("")}
                className={`min-h-[36px] px-3.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedLessonFocus === ""
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "bg-[#FAF8F3] dark:bg-[#0D1526] text-slate-700 dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                }`}
              >
                Módulo Completo
              </button>

              {primaryModule.lessonTitles.slice(0, 6).map((lesson) => {
                const isSelected = selectedLessonFocus === lesson;
                return (
                  <button
                    key={lesson}
                    type="button"
                    onClick={() => onChangeLessonFocus(isSelected ? "" : lesson)}
                    className={`min-h-[36px] px-3.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer text-left ${
                      isSelected
                        ? "bg-[#0F766E] text-white border-[#0F766E] font-semibold"
                        : "bg-[#FAF8F3] dark:bg-[#0D1526] text-slate-700 dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                    }`}
                  >
                    {lesson}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Audience + Quick Occasions + Optional Context */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-5 border-t border-[#EFE9DC] dark:border-slate-800">
            {/* Audience Buttons */}
            <div className="lg:col-span-5 space-y-2.5">
              <p className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                <span>Para quem você vai apresentar?</span>
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(AUDIENCE_META) as EducatorAudience[]).map((audKey) => {
                  const isActive = audience === audKey;
                  const shortLabel =
                    audKey === "adolescentes"
                      ? "Estudantes (12–17)"
                      : audKey === "professores"
                        ? "Professores & Equipe"
                        : audKey === "familias"
                          ? "Famílias & Pais"
                          : "Campanha na Escola";
                  return (
                    <button
                      key={audKey}
                      type="button"
                      onClick={() => onChangeAudience(audKey)}
                      className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-left ${
                        isActive
                          ? "bg-[#0F172A] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] border-[#0F172A] dark:border-[#2DD4BF]"
                          : "bg-[#FAF8F3] dark:bg-[#0B1220] text-slate-700 dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Occasion Presets */}
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D96B16] dark:text-amber-400" aria-hidden="true" />
                <span>Escolha o formato da ocasião (1 clique) ou personalize:</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {TEACHER_OCCASION_PRESETS.map((preset) => {
                  const isSelected = activeOccasionId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectOccasion(preset.id)}
                      className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#D96B16] text-white border-[#D96B16]"
                          : "bg-[#FAF8F3] dark:bg-[#0B1220] text-slate-700 dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#D96B16]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => onChangeSchoolName(e.target.value)}
                  placeholder="Nome da sua escola (opcional)"
                  aria-label="Nome da escola"
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
                <input
                  type="text"
                  value={customGoal}
                  onChange={(e) => {
                    setActiveOccasionId("");
                    onChangeCustomGoal(e.target.value);
                  }}
                  placeholder="Objetivo da aula (ex.: turma do 8º ano agitada)"
                  aria-label="Objetivo da aula"
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>
          </div>

          {/* Direct Launch Action Strip */}
          <div className="pt-4 border-t border-[#EFE9DC] dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Tudo pronto com <strong className="text-[#0F172A] dark:text-white">{selectedModuleKeys.length} módulo(s)</strong>
              {selectedLessonFocus ? ` · Foco: "${selectedLessonFocus}"` : ""}. Escolha o que criar agora:
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onLaunchCreation("slides")}
                className="min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Presentation className="w-4 h-4" aria-hidden="true" />
                <span>Criar 15 Slides Agora</span>
              </button>
              <button
                type="button"
                onClick={() => onLaunchCreation("podcast")}
                className="min-h-[42px] px-4 rounded-xl bg-[#D96B16] hover:bg-[#B85710] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Headphones className="w-4 h-4" aria-hidden="true" />
                <span>Criar Podcast-Aula</span>
              </button>
              <button
                type="button"
                onClick={() => onLaunchCreation("artifacts")}
                className="min-h-[42px] px-4 rounded-xl bg-[#FAF8F3] dark:bg-slate-800 hover:border-[#0F766E] border border-[#D4CBB8] dark:border-slate-700 text-[#0F172A] dark:text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                <span>Infográfico & Plano</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("roteiros-prontos");
                  el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="min-h-[42px] px-3.5 rounded-xl border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                <span>Ver Super Prompt</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
