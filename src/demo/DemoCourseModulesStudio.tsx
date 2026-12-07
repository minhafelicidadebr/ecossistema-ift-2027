import { useMemo, useState } from "react";
import { YouTubePtBrPlayer } from "@/components/learning/YouTubePtBrPlayer";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import {
  computeModuleProgressPct,
  computeQuizScoreSummary,
  getDemoCourseModules,
  getDemoModuleBundle,
} from "./demo-course-helpers";

type ModuleSubTab = "visao" | "aulas" | "quiz" | "flashcards";

const MODULE_ACCENTS = [
  {
    ring: "border-[#E11D74] bg-[#FFF1F7] dark:bg-[#2A1422]",
    text: "text-[#BE185D] dark:text-[#F472B6]",
    bar: "bg-gradient-to-r from-[#E11D74] to-[#EC4899]",
    cta: "bg-[#BE185D] hover:bg-[#9D174D] text-white",
  },
  {
    ring: "border-[#0891B2] bg-[#ECFEFF] dark:bg-[#102632]",
    text: "text-[#0E7490] dark:text-[#22D3EE]",
    bar: "bg-gradient-to-r from-[#0891B2] to-[#06B6D4]",
    cta: "bg-[#0891B2] hover:bg-[#0E7490] text-white",
  },
  {
    ring: "border-[#D97706] bg-[#FFFBEB] dark:bg-[#2B2212]",
    text: "text-[#B45309] dark:text-[#FBBF24]",
    bar: "bg-gradient-to-r from-[#D97706] to-[#F59E0B]",
    cta: "bg-[#D97706] hover:bg-[#B45309] text-white",
  },
  {
    ring: "border-[#059669] bg-[#ECFDF5] dark:bg-[#102922]",
    text: "text-[#047857] dark:text-[#34D399]",
    bar: "bg-gradient-to-r from-[#059669] to-[#10B981]",
    cta: "bg-[#059669] hover:bg-[#047857] text-white",
  },
  {
    ring: "border-[#0891B2] bg-[#F0FDFA] dark:bg-[#11272C]",
    text: "text-[#0F766E] dark:text-[#2DD4BF]",
    bar: "bg-gradient-to-r from-[#0F766E] to-[#06B6D4]",
    cta: "bg-[#0F766E] hover:bg-[#0B5D57] text-white",
  },
];

export default function DemoCourseModulesStudio() {
  const allModules = useMemo(() => getDemoCourseModules(), []);
  const [selectedModuleId, setSelectedModuleId] = useState<string>(allModules[0]?.id ?? "mentiras");
  const [subTab, setSubTab] = useState<ModuleSubTab>("visao");

  // Interactive in-memory learning progress (purely sandboxed, zero production writes)
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(
    () => new Set(["v1", "v2", "v3", "v7", "v9"]),
  );
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [flippedCardIds, setFlippedCardIds] = useState<Set<string>>(() => new Set());
  const [masteredCardIds, setMasteredCardIds] = useState<Set<string>>(() => new Set(["f1a"]));
  const [completedRewirements, setCompletedRewirements] = useState<Set<string>>(
    () => new Set(["mentiras"]),
  );

  const bundle = useMemo(() => getDemoModuleBundle(selectedModuleId), [selectedModuleId]);
  if (!bundle) return null;

  const activeIdx = Math.max(
    0,
    allModules.findIndex((m) => m.id === bundle.module.id),
  );
  const accent = MODULE_ACCENTS[activeIdx % MODULE_ACCENTS.length];

  const quizSummary = computeQuizScoreSummary(bundle.quizzes, quizAnswers);
  const activeProgressPct = computeModuleProgressPct({
    totalLessons: bundle.lessons.length,
    completedLessonIds: completedLessons,
    moduleLessonIds: bundle.lessons.map((l) => l.id),
    quizAnsweredCorrectCount: quizSummary.correct,
    totalQuizzes: bundle.quizzes.length,
    rewirementDone: completedRewirements.has(bundle.module.id),
  });

  const toggleLessonDone = (lessonId: string) => {
    setCompletedLessons((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) next.delete(lessonId);
      else next.add(lessonId);
      return next;
    });
  };

  const toggleCardFlip = (cardId: string) => {
    setFlippedCardIds((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  };

  const toggleCardMastered = (cardId: string) => {
    setMasteredCardIds((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  };

  const toggleRewirement = (modId: string) => {
    setCompletedRewirements((prev) => {
      const next = new Set(prev);
      if (next.has(modId)) next.delete(modId);
      else next.add(modId);
      return next;
    });
  };

  const resetModuleQuiz = () => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      for (const q of bundle.quizzes) delete next[q.id];
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Module Selector Grid — all 5 real Ciência do Bem-Estar modules */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399]">
              Curso Ciência do Bem-Estar para Estudantes · 5 Módulos Completos
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
              Selecione um módulo para estudar e testar as dinâmicas
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {completedLessons.size} aulas concluídas nesta sessão
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {allModules.map((mod, idx) => {
            const modBundle = getDemoModuleBundle(mod.id);
            const modQuizSummary = modBundle
              ? computeQuizScoreSummary(modBundle.quizzes, quizAnswers)
              : { correct: 0, total: 0 };
            const pct = modBundle
              ? computeModuleProgressPct({
                  totalLessons: modBundle.lessons.length,
                  completedLessonIds: completedLessons,
                  moduleLessonIds: modBundle.lessons.map((l) => l.id),
                  quizAnsweredCorrectCount: modQuizSummary.correct,
                  totalQuizzes: modBundle.quizzes.length,
                  rewirementDone: completedRewirements.has(mod.id),
                })
              : 0;
            const style = MODULE_ACCENTS[idx % MODULE_ACCENTS.length];
            const isSelected = mod.id === bundle.module.id;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  setSelectedModuleId(mod.id);
                  setActiveVideoId(null);
                }}
                aria-pressed={isSelected}
                className={`text-left rounded-2xl p-4 border transition-all flex flex-col justify-between gap-3 ${
                  isSelected
                    ? `${style.ring} border-2 shadow-sm`
                    : "bg-white dark:bg-[#161C29] border-slate-200 dark:border-[#2A3347] hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[11px] font-bold uppercase ${style.text}`}>
                      Módulo 0{mod.number}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Sem. {mod.week}
                    </span>
                  </div>
                  <p className="font-ui text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {mod.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{mod.duration}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-300">
                    <span>Avanço</span>
                    <span className="font-bold">{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                    <div className={`h-full rounded-full ${style.bar}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Module Interactive Workspace */}
      <section className="rounded-2xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-[#2A3347] overflow-hidden shadow-sm">
        {/* Module Header */}
        <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-[#273043] bg-joy-emerald-pool">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <p className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${accent.text}`}>
                Módulo 0{bundle.module.number} · Semana {bundle.module.week} · {bundle.module.duration}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white leading-tight">
                {bundle.module.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {bundle.module.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-slate-600 dark:text-slate-400">
                {bundle.module.concepts.map((concept, i) => (
                  <span key={concept}>
                    {concept}
                    {i < bundle.module.concepts.length - 1 ? " ·" : ""}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white/95 dark:bg-[#161C29] border border-slate-200 dark:border-[#2A3347] p-4 min-w-[210px] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Progresso no módulo</span>
                <span className={`font-mono font-bold tabular-nums ${accent.text}`}>
                  {activeProgressPct}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${accent.bar}`}
                  style={{ width: `${activeProgressPct}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {bundle.lessons.length} aulas · {bundle.quizzes.length} questões · {bundle.cards.length} flashcards
              </p>
            </div>
          </div>

          {/* 4 Interactive Learning Tabs */}
          <div
            role="tablist"
            aria-label="Seções de aprendizagem do módulo"
            className="mt-6 inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/90 dark:bg-[#111622] border border-slate-200 dark:border-[#2A3347]"
          >
            {(
              [
                { id: "visao", label: "Resumo & Desafio", icon: Target },
                { id: "aulas", label: `Aulas em Vídeo (${bundle.lessons.length})`, icon: Play },
                { id: "quiz", label: `Quiz (${quizSummary.correct}/${quizSummary.total})`, icon: HelpCircle },
                { id: "flashcards", label: `Flashcards (${bundle.cards.length})`, icon: Layers },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const isActive = subTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSubTab(id)}
                  className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-[#059669] text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-tab Content Area (Crisp White Canvas) */}
        <div className="p-6 sm:p-8 bg-white dark:bg-[#161C29]">
          {/* 1. VISÃO GERAL & REWIREMENT */}
          {subTab === "visao" && (
            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#0891B2] dark:text-[#22D3EE]">
                    Mapa Científico do Módulo
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                    {bundle.content.overview}
                  </p>
                </div>

                <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#231D12] border border-amber-200/80 dark:border-amber-800/50 p-5 space-y-1.5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Insight-Chave
                  </p>
                  <p className="font-editorial text-lg font-medium text-slate-900 dark:text-white leading-snug">
                    {bundle.content.keyInsight}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-editorial text-lg font-semibold text-slate-900 dark:text-white">
                    O que você vai dominar aqui
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                    {bundle.content.learningObjectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl bg-joy-gold-rose border border-amber-200/80 dark:border-[#2A3347] p-6 space-y-4">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#BE185D] dark:text-[#F472B6]">
                      Desafio Prático da Semana (Rewirement)
                    </p>
                    <h4 className="font-editorial text-xl font-semibold text-slate-900 dark:text-white">
                      {bundle.content.rewirement.action}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {bundle.content.rewirement.theme}
                    </p>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {bundle.content.rewirement.challenge}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleRewirement(bundle.module.id)}
                    className={`w-full min-h-[46px] px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                      completedRewirements.has(bundle.module.id)
                        ? "bg-[#059669] text-white"
                        : accent.cta
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {completedRewirements.has(bundle.module.id)
                      ? "Desafio semanal praticado (+50 XP)"
                      : "Marcar desafio como praticado"}
                  </button>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-[#111622] border border-slate-200 dark:border-slate-800 p-5 space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0891B2] dark:text-[#22D3EE]">
                    Pergunta de Reflexão
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {bundle.content.reflectionQuestion}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSubTab("aulas")}
                    className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#0891B2] hover:bg-[#0E7490] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" /> Abrir Aulas em Vídeo
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubTab("quiz")}
                    className="flex-1 min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <HelpCircle className="w-3.5 h-3.5" /> Testar no Quiz
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. AULAS EM VÍDEO */}
          {subTab === "aulas" && (
            <div className="space-y-5">
              {activeVideoId && (() => {
                const currentLesson = bundle.lessons.find((l) => l.id === activeVideoId);
                if (!currentLesson) return null;
                return (
                  <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111622] p-3 sm:p-4 space-y-3">
                    <YouTubePtBrPlayer lesson={currentLesson} compact useNoCookie />
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          Aula {currentLesson.order}: {currentLesson.titlePt}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {currentLesson.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleLessonDone(currentLesson.id)}
                        className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                          completedLessons.has(currentLesson.id)
                            ? "bg-[#059669] text-white"
                            : "bg-[#0891B2] hover:bg-[#0E7490] text-white"
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {completedLessons.has(currentLesson.id)
                          ? "Aula concluída"
                          : "Marcar aula como concluída"}
                      </button>
                    </div>
                  </div>
                );
              })()}

              <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                {bundle.lessons.map((lesson) => {
                  const done = completedLessons.has(lesson.id);
                  const playing = activeVideoId === lesson.id;
                  return (
                    <div
                      key={lesson.id}
                      className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                        playing
                          ? "bg-[#ECFEFF]/70 dark:bg-[#102632]/70"
                          : "bg-white dark:bg-[#161C29] hover:bg-slate-50/80 dark:hover:bg-slate-900/40"
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                          <span className="font-bold text-[#0891B2] dark:text-[#22D3EE]">
                            AULA 0{lesson.order}
                          </span>
                          {lesson.duration && (
                            <span className="text-slate-500 dark:text-slate-400">
                              · {lesson.duration}
                            </span>
                          )}
                          {done && (
                            <span className="text-[#059669] dark:text-[#34D399] font-semibold">
                              · Concluída
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {lesson.titlePt}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {lesson.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveVideoId(playing ? null : lesson.id)}
                          className="min-h-[40px] px-3.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <Play className="w-3.5 h-3.5" />
                          {playing ? "Ocultar vídeo" : "Assistir"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleLessonDone(lesson.id)}
                          aria-pressed={done}
                          className={`min-h-[40px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                            done
                              ? "border-[#059669] bg-[#ECFDF5] text-[#047857] dark:bg-[#102922] dark:text-[#34D399]"
                              : "border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {done ? "Feita" : "Concluir"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. QUIZ INTERATIVO */}
          {subTab === "quiz" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-[#111622] border border-slate-200 dark:border-slate-800 p-4">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Quiz Científico · Módulo 0{bundle.module.number}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                    Respondidas: {quizSummary.answered}/{quizSummary.total} · Acertos:{" "}
                    {quizSummary.correct} ({quizSummary.accuracyPct}%)
                  </p>
                </div>
                {quizSummary.answered > 0 && (
                  <button
                    type="button"
                    onClick={resetModuleQuiz}
                    className="min-h-[38px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Refazer Quiz
                  </button>
                )}
              </div>

              <div className="space-y-5">
                {bundle.quizzes.map((q, qIdx) => {
                  const chosen = quizAnswers[q.id];
                  const answered = typeof chosen === "number";
                  const isCorrect = answered && chosen === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 bg-white dark:bg-[#161C29]"
                    >
                      <div className="space-y-1">
                        <span className="font-mono text-[11px] font-bold uppercase text-[#0891B2] dark:text-[#22D3EE]">
                          Questão 0{qIdx + 1} · Nível {q.level}
                        </span>
                        <h4 className="font-ui text-base font-semibold text-slate-900 dark:text-white">
                          {q.question}
                        </h4>
                      </div>

                      <div className="grid gap-2">
                        {q.options.map((opt, optIdx) => {
                          const selected = chosen === optIdx;
                          const rightOpt = optIdx === q.correctIndex;
                          let btnClasses =
                            "bg-slate-50 dark:bg-[#111622] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#0891B2]";
                          if (answered && rightOpt) {
                            btnClasses =
                              "bg-[#ECFDF5] dark:bg-[#102922] border-[#059669] text-[#065F46] dark:text-[#6EE7B7] font-semibold";
                          } else if (answered && selected && !rightOpt) {
                            btnClasses =
                              "bg-[#FFF1F7] dark:bg-[#2A1422] border-[#E11D74] text-[#9D174D] dark:text-[#F472B6]";
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className={`text-left min-h-[44px] px-4 py-2.5 rounded-xl border text-sm transition-colors ${btnClasses}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {answered && (
                        <div
                          className={`rounded-xl p-4 text-xs leading-relaxed space-y-1.5 ${
                            isCorrect
                              ? "bg-[#ECFDF5] dark:bg-[#102922] text-[#065F46] dark:text-[#A7F3D0]"
                              : "bg-[#FFFBEB] dark:bg-[#261F12] text-[#92400E] dark:text-[#FDE68A]"
                          }`}
                        >
                          <p className="font-semibold">
                            {isCorrect ? "Resposta correta!" : "Veja o que a evidência mostra:"}
                          </p>
                          <p>{q.explanation}</p>
                          {q.source && (
                            <a
                              href={q.source}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline font-semibold pt-0.5"
                            >
                              Consultar estudo científico <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. FLASHCARDS INTERATIVOS */}
          {subTab === "flashcards" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Toque em qualquer cartão para virar e revisar os conceitos-chave com repetição
                  espaçada.
                </p>
                <span className="font-mono text-xs font-semibold text-[#059669] dark:text-[#34D399] tabular-nums">
                  {bundle.cards.filter((c) => masteredCardIds.has(c.id)).length} / {bundle.cards.length} dominados
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {bundle.cards.map((card) => {
                  const flipped = flippedCardIds.has(card.id);
                  const mastered = masteredCardIds.has(card.id);
                  return (
                    <div
                      key={card.id}
                      className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                        flipped
                          ? "bg-[#ECFEFF]/70 dark:bg-[#102632] border-[#0891B2]"
                          : "bg-white dark:bg-[#161C29] border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleCardFlip(card.id)}
                        className="text-left space-y-2.5 focus-visible:outline-none"
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="uppercase tracking-wider text-[#BE185D] dark:text-[#F472B6] font-bold">
                            {card.category} · {flipped ? "Verso (Explicação)" : "Frente (Conceito)"}
                          </span>
                          <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        {flipped ? (
                          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {card.back}
                          </p>
                        ) : (
                          <p className="font-editorial text-xl font-semibold text-slate-900 dark:text-white">
                            {card.front}
                          </p>
                        )}
                      </button>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => toggleCardFlip(card.id)}
                          className="text-xs font-semibold text-[#0891B2] dark:text-[#22D3EE] hover:underline"
                        >
                          {flipped ? "Ver conceito" : "Virar resposta"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleCardMastered(card.id)}
                          className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
                            mastered
                              ? "bg-[#059669] text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {mastered ? "Dominado" : "Marcar como dominado"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
