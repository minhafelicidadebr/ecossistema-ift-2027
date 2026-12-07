import { describe, expect, it } from "vitest";
import {
  computeModuleProgressPct,
  computeQuizScoreSummary,
  getDemoCourseModules,
  getDemoModuleBundle,
} from "./demo-course-helpers";

describe("demo-course-helpers — módulos do curso Ciência do Bem-Estar para Estudantes", () => {
  it("expõe os 5 módulos completos com conteúdo, aulas, quizzes e flashcards", () => {
    const allModules = getDemoCourseModules();
    expect(allModules).toHaveLength(5);

    for (const mod of allModules) {
      const bundle = getDemoModuleBundle(mod.id);
      expect(bundle).not.toBeNull();
      expect(bundle!.lessons.length).toBeGreaterThan(0);
      expect(bundle!.quizzes.length).toBeGreaterThan(0);
      expect(bundle!.cards.length).toBeGreaterThan(0);
      expect(bundle!.content.learningObjectives.length).toBeGreaterThan(0);
    }
  });

  it("retorna null para módulo inexistente", () => {
    expect(getDemoModuleBundle("modulo-invalido")).toBeNull();
  });

  it("calcula progresso do módulo proporcional a aulas, quiz e rewirement", () => {
    const pctZero = computeModuleProgressPct({
      totalLessons: 4,
      completedLessonIds: new Set(),
      moduleLessonIds: ["v1", "v2", "v3", "v4"],
      quizAnsweredCorrectCount: 0,
      totalQuizzes: 4,
      rewirementDone: false,
    });
    expect(pctZero).toBe(0);

    const pctMid = computeModuleProgressPct({
      totalLessons: 4,
      completedLessonIds: new Set(["v1", "v2"]),
      moduleLessonIds: ["v1", "v2", "v3", "v4"],
      quizAnsweredCorrectCount: 2,
      totalQuizzes: 4,
      rewirementDone: true,
    });
    expect(pctMid).toBe(58);

    const pctFull = computeModuleProgressPct({
      totalLessons: 2,
      completedLessonIds: new Set(["v1", "v2"]),
      moduleLessonIds: ["v1", "v2"],
      quizAnsweredCorrectCount: 4,
      totalQuizzes: 4,
      rewirementDone: true,
    });
    expect(pctFull).toBe(100);
  });

  it("calcula corretamente o resumo de acertos do quiz do módulo", () => {
    const bundle = getDemoModuleBundle("mentiras")!;
    const summary = computeQuizScoreSummary(bundle.quizzes, {
      [bundle.quizzes[0].id]: bundle.quizzes[0].correctIndex,
      [bundle.quizzes[1].id]: (bundle.quizzes[1].correctIndex + 1) % bundle.quizzes[1].options.length,
    });
    expect(summary.answered).toBe(2);
    expect(summary.correct).toBe(1);
    expect(summary.total).toBe(bundle.quizzes.length);
  });
});
