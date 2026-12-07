import { test } from "vitest";
import assert from "node:assert/strict";
import {
  HEDONIC_BENCHMARK_STUDIES,
  HEDONIC_FLASHCARDS,
  HEDONIC_QUIZ_QUESTIONS,
  HEDONIC_YOUTH_DUELS,
  evaluateHedonicQuiz,
  simulateHedonicArena,
} from "./hedonicArenaEngine";
import {
  HARVARD_FLASHCARDS,
  HARVARD_LIFE_STAGES,
  HARVARD_QUIZ_QUESTIONS,
  WISER_STEPS,
  computeHarvardJourney,
  computeSafetyNetScore,
  evaluateHarvardQuiz,
} from "./harvardLifeEngine";

test("Hedonic Arena engine includes 4 youth duels, 6 studies, 6 flashcards, and 5 quiz scenarios", () => {
  assert.equal(HEDONIC_YOUTH_DUELS.length, 4);
  assert.equal(HEDONIC_BENCHMARK_STUDIES.length, 6);
  assert.equal(HEDONIC_FLASHCARDS.length, 6);
  assert.equal(HEDONIC_QUIZ_QUESTIONS.length, 5);
});

test("Hedonic Arena power-ups increase Week 16 advantage, anticipation delta, and Week 8 contrast reset", () => {
  const baseline = simulateHedonicArena("phone_vs_trip", {
    anticipation: false,
    savoringLevel: 10,
    sharedSocial: false,
    contrastReset48h: false,
  });
  const powered = simulateHedonicArena("phone_vs_trip", {
    anticipation: true,
    savoringLevel: 90,
    sharedSocial: true,
    contrastReset48h: true,
  });

  assert.equal(powered.points.length, 8);
  assert.ok(powered.week16Advantage > baseline.week16Advantage + 20);
  assert.ok(powered.anticipationDelta > baseline.anticipationDelta + 10);
  assert.ok(powered.points[5].experiential > baseline.points[5].experiential + 20);
  assert.ok(powered.treadmillSpeedKmh < baseline.treadmillSpeedKmh);
});

test("evaluateHedonicQuiz scores mastery archetypes accurately", () => {
  const allCorrect: Record<string, number> = {};
  for (const q of HEDONIC_QUIZ_QUESTIONS) allCorrect[q.id] = q.correctIndex;
  const res = evaluateHedonicQuiz(allCorrect);
  assert.equal(res.percent, 100);
  assert.equal(res.archetypeTitle, "Mestre do Savoring");
});

test("Harvard 85-Year Journey produces sharply healthier age-85 outcomes for connection choices vs isolated status", () => {
  assert.equal(HARVARD_LIFE_STAGES.length, 4);
  assert.equal(WISER_STEPS.length, 5);
  assert.equal(HARVARD_FLASHCARDS.length, 6);
  assert.equal(HARVARD_QUIZ_QUESTIONS.length, 5);

  const isolated = computeHarvardJourney({
    age18: "18_status",
    age30: "30_status",
    age50: "50_status",
    age70: "70_status",
  });
  const connected = computeHarvardJourney({
    age18: "18_connection",
    age30: "30_connection",
    age50: "50_connection",
    age70: "70_connection",
  });

  assert.equal(connected.points.length, 5);
  assert.equal(connected.completedCount, 4);
  assert.ok(connected.finalWellbeing > isolated.finalWellbeing + 40);
  assert.ok(connected.finalCognitive > isolated.finalCognitive + 40);
  assert.ok(connected.finalLonelinessRisk < isolated.finalLonelinessRisk - 40);
  assert.equal(connected.legacyTitle, "Guardião da Boa Vida");
  assert.equal(isolated.legacyTitle, "Alerta da Ilha de Status");
});

test("Harvard 3 AM Safety Net Matrix and Quiz evaluator work deterministically", () => {
  const low = computeSafetyNetScore(["friend"]);
  const high = computeSafetyNetScore(["friend", "family", "mentor", "squad"]);
  assert.equal(low.count, 1);
  assert.equal(high.count, 4);
  assert.equal(high.statusLabel, "Rede de Proteção Robusta");

  const allCorrect: Record<string, number> = {};
  for (const q of HARVARD_QUIZ_QUESTIONS) allCorrect[q.id] = q.correctIndex;
  const quizRes = evaluateHarvardQuiz(allCorrect);
  assert.equal(quizRes.percent, 100);
  assert.equal(quizRes.archetypeTitle, "Cientista da Boa Vida");
});
