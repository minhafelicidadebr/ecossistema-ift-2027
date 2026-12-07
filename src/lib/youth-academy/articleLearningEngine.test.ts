import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  evaluateIllusionCalibration,
  evaluateSomaticMap,
  simulateHarvardTrajectory,
  simulateHedonicCurve,
  simulateMindWandering,
  simulateSocialContagion,
  simulateWoopSuccess,
} from "./articleLearningEngine.ts";
import { SOMATIC_EMOTION_LEVELS } from "./interactiveArticlesData.ts";

describe("articleLearningEngine", () => {
  it("scores 100% accuracy when somatic map matches scientific consensus", () => {
    const anger = SOMATIC_EMOTION_LEVELS.find((l) => l.id === "raiva")!;
    const res = evaluateSomaticMap(anger.scientificMap, anger);
    assert.equal(res.accuracyPercent, 100);
    assert.equal(res.mismatchedParts.length, 0);
  });

  it("computes illusion calibration error direction accurately", () => {
    const exact = evaluateIllusionCalibration(100, 100);
    assert.equal(exact.direction, "exact");
    assert.equal(exact.errorPercent, 0);

    const over = evaluateIllusionCalibration(118, 100);
    assert.equal(over.direction, "over");
    assert.equal(over.errorPercent, 18);
  });

  it("produces higher age-85 wellbeing when prioritizing relationships over isolated status", () => {
    const bonds = simulateHarvardTrajectory({
      relationshipsFocus: 70,
      statusFocus: 10,
      healthFocus: 20,
    });
    const status = simulateHarvardTrajectory({
      relationshipsFocus: 10,
      statusFocus: 80,
      healthFocus: 10,
    });
    assert.ok(bonds.finalWellbeingAt85 > status.finalWellbeingAt85);
    assert.equal(bonds.points.length, 8);
  });

  it("propagates positive social contagion across 3 degrees", () => {
    const res = simulateSocialContagion(4, 4);
    assert.ok(res.degree1Boost > res.degree2Boost);
    assert.ok(res.degree2Boost > res.degree3Boost);
    assert.ok(res.estimatedPeopleTouched >= 20);
  });

  it("shows experiential + savoring advantage over material adaptation at week 16", () => {
    const res = simulateHedonicCurve(85, true);
    assert.ok(res.week16Advantage > 15);
  });

  it("reduces mind-wandering with mindful anchors and fewer interruptions", () => {
    const distracted = simulateMindWandering(18, 0);
    const anchored = simulateMindWandering(2, 10);
    assert.ok(anchored.estimatedWanderingPercent < distracted.estimatedWanderingPercent);
    assert.ok(anchored.presenceMoodIndex > distracted.presenceMoodIndex);
  });

  it("increases WOOP execution probability when obstacle and IF-THEN plan are active", () => {
    const vague = simulateWoopSuccess({
      clearWish: true,
      visualizedOutcome: true,
      namedObstacle: false,
      ifThenPlan: false,
      environmentNudge: false,
    });
    const full = simulateWoopSuccess({
      clearWish: true,
      visualizedOutcome: true,
      namedObstacle: true,
      ifThenPlan: true,
      environmentNudge: true,
    });
    assert.ok(full.probabilityPercent - vague.probabilityPercent >= 45);
  });
});
