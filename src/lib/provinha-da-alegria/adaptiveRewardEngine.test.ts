import assert from "node:assert/strict";
import { test } from "vitest";
import {
  DEFAULT_PERMA_PROFILE,
  FAMILY_TED_GALLERY,
  FIB_9_DIMENSIONS_MATRIX,
  PERMA_OPPORTUNITIES_MATRIX,
  WELLBEING_COURSE_DISCOUNTS,
  computeAdaptiveSliceWeights,
  detectMostVulnerablePillar,
  getDiscountForPillar,
  getFamilyTedsForPillar,
  getOpportunitiesSummaryStats,
  pickAdaptiveSliceIndex,
} from "./adaptiveRewardEngine.ts";

test("detectMostVulnerablePillar identifies R (Relações) when R is lowest in profile", () => {
  const diag = detectMostVulnerablePillar(DEFAULT_PERMA_PROFILE);
  assert.equal(diag.pillar, "R");
  assert.equal(diag.score, 4.8);
  assert.equal(diag.gapToFlourish, 5.2);
  assert.equal(diag.meta.primarySliceIndex, 1); // Família & Relações
});

test("detectMostVulnerablePillar detects any arbitrary vulnerable pillar accurately", () => {
  const diagV = detectMostVulnerablePillar({ P: 8, E: 7, R: 9, M: 8, A: 7.5, V: 3.2 });
  assert.equal(diagV.pillar, "V");
  assert.equal(diagV.score, 3.2);
  assert.equal(diagV.meta.primarySliceIndex, 2); // Escola & Vitalidade

  const diagM = detectMostVulnerablePillar({ P: 8, E: 8, R: 8, M: 2.5, A: 8, V: 8 });
  assert.equal(diagM.pillar, "M");
  assert.equal(diagM.meta.primarySliceIndex, 4); // Sociedade & Propósito
});

test("computeAdaptiveSliceWeights sums to 1.0 and prioritizes vulnerable pillar slice", () => {
  const weightsR = computeAdaptiveSliceWeights("R");
  assert.equal(weightsR.length, 5);
  const sum = weightsR.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - 1) < 1e-9, `Expected weights to sum to 1, got ${sum}`);
  // Família (index 1) must have highest weight (0.48) and Professor (index 3) second (0.24)
  assert.equal(weightsR[1], 0.48);
  assert.equal(weightsR[3], 0.24);
});

test("pickAdaptiveSliceIndex maps deterministic RNG values into valid slice indices", () => {
  assert.equal(pickAdaptiveSliceIndex("R", () => 0.25), 1); // Falls into Família's 0.48 band
  assert.equal(pickAdaptiveSliceIndex("R", () => 0.01), 0); // Falls into Individual's initial band
  assert.equal(pickAdaptiveSliceIndex("M", () => 0.99), 4); // Falls into Sociedade's 0.48 band
});

test("CURATED TED gallery and course discounts cover all 6 PERMA+V pillars", () => {
  const pillars = ["P", "E", "R", "M", "A", "V"] as const;
  for (const pillar of pillars) {
    const discount = getDiscountForPillar(pillar);
    assert.equal(discount.permaPillar, pillar);
    assert.ok(discount.couponCode.startsWith("ALEGRIA-"));

    const teds = getFamilyTedsForPillar(pillar, 3);
    assert.equal(teds.length, 3);
    assert.equal(teds[0].permaPillar, pillar, `First TED for ${pillar} should match pillar`);
    assert.ok(teds[0].directUrl.startsWith("https://www.ted.com/talks/"));
    assert.ok(teds[0].whyItMattersSummary.length > 30);
    assert.ok(teds[0].whatItBringsToFamily.length > 30);
  }
  assert.ok(FAMILY_TED_GALLERY.length >= 10);
  assert.equal(WELLBEING_COURSE_DISCOUNTS.length, 6);
});

test("PERMA+V (6) and FIB (9) opportunity matrices are complete and summarize accurately", () => {
  assert.equal(PERMA_OPPORTUNITIES_MATRIX.length, 6);
  assert.equal(FIB_9_DIMENSIONS_MATRIX.length, 9);

  const stats = getOpportunitiesSummaryStats();
  assert.equal(stats.permaDimensionsCount, 6);
  assert.equal(stats.fibDimensionsCount, 9);
  assert.equal(stats.totalAwardModalities, stats.permaAwardModalities + stats.fibAwardModalities);
  assert.ok(stats.totalAwardModalities >= 60);
});
