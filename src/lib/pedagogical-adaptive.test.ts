import { describe, expect, it } from "vitest";
import { buildAdaptivePedagogicalRecommendation } from "@/lib/pedagogical-adaptive";

describe("pedagogical-adaptive privacy-preserving recommendation engine", () => {
  it("suppresses adaptive inference when contributors are below the server threshold", () => {
    const rec = buildAdaptivePedagogicalRecommendation({
      activeContributors: 4,
      minimumGroupSize: 5,
      completionRatePct: 20,
      averageReflectionStreakDays: 1,
      dominantFocusModule: 1,
    });

    expect(rec.suppressedByPrivacy).toBe(true);
    expect(rec.suggestedPracticeRoute).toBe("/breathing");
    expect(rec.evidenceNote).toContain("5");
  });

  it("suppresses adaptive inference when server returned null metrics", () => {
    const rec = buildAdaptivePedagogicalRecommendation({
      activeContributors: null,
      minimumGroupSize: 5,
      completionRatePct: null,
      averageReflectionStreakDays: null,
      dominantFocusModule: null,
    });

    expect(rec.suppressedByPrivacy).toBe(true);
  });

  it("recommends cognitive-load reduction micro-practice when completion < 45%", () => {
    const rec = buildAdaptivePedagogicalRecommendation({
      activeContributors: 18,
      minimumGroupSize: 5,
      completionRatePct: 32,
      averageReflectionStreakDays: 2,
      dominantFocusModule: 1,
    });

    expect(rec.suppressedByPrivacy).toBe(false);
    expect(rec.suggestedPracticeRoute).toBe("/gratitude");
    expect(rec.learningSciencePrinciple).toContain("Carga Cognitiva");
  });

  it("recommends spaced retrieval when completion >= 45% but streak < 3 days", () => {
    const rec = buildAdaptivePedagogicalRecommendation({
      activeContributors: 24,
      minimumGroupSize: 5,
      completionRatePct: 62,
      averageReflectionStreakDays: 2,
      dominantFocusModule: 2,
    });

    expect(rec.suppressedByPrivacy).toBe(false);
    expect(rec.suggestedPracticeRoute).toBe("/quiz");
    expect(rec.learningSciencePrinciple).toContain("Espaçada");
  });

  it("recommends community transfer missions when engagement and consistency are high", () => {
    const rec = buildAdaptivePedagogicalRecommendation({
      activeContributors: 32,
      minimumGroupSize: 5,
      completionRatePct: 84,
      averageReflectionStreakDays: 5,
      dominantFocusModule: 4,
    });

    expect(rec.suppressedByPrivacy).toBe(false);
    expect(rec.suggestedPracticeRoute).toBe("/missions");
    expect(rec.learningSciencePrinciple).toContain("Transferência");
  });
});
