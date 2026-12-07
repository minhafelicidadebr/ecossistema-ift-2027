import {
  modules,
  videoLessons,
  quizQuestions,
  flashcards,
  evidenceItems,
  type Module,
  type VideoLesson,
  type QuizQuestion,
  type Flashcard,
  type EvidenceItem,
} from "@/data/courseData";
import { moduleContents, type ModuleContent } from "@/data/moduleContents";

export interface DemoModuleBundle {
  module: Module;
  content: ModuleContent;
  lessons: VideoLesson[];
  quizzes: QuizQuestion[];
  cards: Flashcard[];
  evidences: EvidenceItem[];
}

export function getDemoCourseModules(): Module[] {
  return modules;
}

export function getDemoModuleBundle(moduleId: string): DemoModuleBundle | null {
  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) return null;
  const content = moduleContents[mod.id];
  if (!content) return null;

  return {
    module: mod,
    content,
    lessons: videoLessons
      .filter((v) => v.module === mod.id)
      .sort((a, b) => a.order - b.order),
    quizzes: quizQuestions.filter((q) => q.module === mod.id),
    cards: flashcards.filter((f) => f.module === mod.id),
    evidences: evidenceItems.filter((e) => e.module === mod.id),
  };
}

export function computeModuleProgressPct(params: {
  totalLessons: number;
  completedLessonIds: ReadonlySet<string>;
  moduleLessonIds: string[];
  quizAnsweredCorrectCount: number;
  totalQuizzes: number;
  rewirementDone: boolean;
}): number {
  const {
    totalLessons,
    completedLessonIds,
    moduleLessonIds,
    quizAnsweredCorrectCount,
    totalQuizzes,
    rewirementDone,
  } = params;

  const doneLessons = moduleLessonIds.filter((id) => completedLessonIds.has(id)).length;
  const lessonWeight = totalLessons > 0 ? (doneLessons / totalLessons) * 60 : 0;
  const quizWeight = totalQuizzes > 0 ? (Math.min(quizAnsweredCorrectCount, totalQuizzes) / totalQuizzes) * 25 : 0;
  const rewirementWeight = rewirementDone ? 15 : 0;

  return Math.min(100, Math.round(lessonWeight + quizWeight + rewirementWeight));
}

export function computeQuizScoreSummary(
  quizzes: QuizQuestion[],
  selectedAnswers: Record<string, number>,
): { answered: number; correct: number; total: number; accuracyPct: number } {
  const total = quizzes.length;
  let answered = 0;
  let correct = 0;
  for (const q of quizzes) {
    if (typeof selectedAnswers[q.id] === "number") {
      answered += 1;
      if (selectedAnswers[q.id] === q.correctIndex) {
        correct += 1;
      }
    }
  }
  const accuracyPct = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { answered, correct, total, accuracyPct };
}
