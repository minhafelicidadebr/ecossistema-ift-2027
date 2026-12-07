import { test } from "vitest";
import assert from "node:assert/strict";
import {
  ALL_CELEBRATION_VARIANTS,
  buildCelebrationPayload,
  generateConfettiPieces,
  generateConstellationSparks,
  resetCelebrationEngineForTests,
  selectCelebrationVariant,
  subscribeAcademyCelebrations,
  triggerAcademyCelebration,
  type CelebrationEventPayload,
} from "./celebrationEngine";
import {
  ILLUSION_FLASHCARDS,
  ILLUSION_QUIZ_QUESTIONS,
  ILLUSION_VERIFIED_STUDIES,
  THREE_ENVIRONMENTAL_LOCKS,
  evaluateFeedComparison,
  evaluateIllusionQuizArchetype,
  simulateOlympicCounterfactual,
} from "./illusionMindLabEngine";
import {
  ATTENTION_FLASHCARDS,
  ATTENTION_QUIZ_QUESTIONS,
  ATTENTION_VERIFIED_STUDIES,
  EXPERIENCE_SAMPLING_BEEPS,
  SCIENCE_2010_WANDERING_BASELINE,
  computeAttentionRadarTelemetry,
  evaluateAttentionQuizArchetype,
  evaluateFlowQuadrant,
  summarizeExperienceSampling,
} from "./attentionRadarEngine";
import {
  ENVIRONMENT_FRICTION_OPTIONS,
  WOOP_FLASHCARDS,
  WOOP_QUIZ_QUESTIONS,
  WOOP_TEEN_PRESETS,
  WOOP_VERIFIED_STUDIES,
  evaluateWoopCardStrength,
  evaluateWoopQuizArchetype,
  simulateWoopDominoTrajectory,
} from "./woopStudioEngine";

test("celebrationEngine exposes 4 distinct visual variants and rotates deterministically", () => {
  assert.equal(ALL_CELEBRATION_VARIANTS.length, 4);
  const seen = new Set(
    [0, 1, 2, 3].map((idx) => selectCelebrationVariant("correct_answer", idx)),
  );
  assert.equal(seen.size, 4);

  const pieces = generateConfettiPieces(24, 5);
  assert.equal(pieces.length, 24);
  assert.ok(pieces.every((p) => p.leftPercent >= 0 && p.leftPercent <= 100));

  const sparks = generateConstellationSparks(12, 2);
  assert.equal(sparks.length, 12);
});

test("celebrationEngine pub/sub dispatches payloads and respects unsubscribe", () => {
  resetCelebrationEngineForTests();
  const received: CelebrationEventPayload[] = [];
  const unsubscribe = subscribeAcademyCelebrations((ev) => received.push(ev));

  const fired = triggerAcademyCelebration({
    variant: "alegria_cheer_card",
    title: "Show de ciência!",
    xpLabel: "+30 XP",
  });
  assert.ok(fired);
  assert.equal(received.length, 1);
  assert.equal(received[0].variant, "alegria_cheer_card");
  assert.equal(received[0].xpLabel, "+30 XP");

  unsubscribe();
  const payload = buildCelebrationPayload({ milestone: "quiz_mastery" }, 0);
  assert.equal(payload.variant, "spotlight_ovation");
  assert.equal(received.length, 1);
});

test("illusionMindLabEngine reproduces Olympic Bronze > Silver counterfactual paradox and reframing", () => {
  const silverRaw = simulateOlympicCounterfactual("SILVER", false);
  const bronzeRaw = simulateOlympicCounterfactual("BRONZE", false);
  assert.ok(
    bronzeRaw.emotionalIndex > silverRaw.emotionalIndex,
    "Medvec et al. (1995): Bronze medalists report higher immediate joy than Silver medalists",
  );

  const silverReframed = simulateOlympicCounterfactual("SILVER", true);
  assert.ok(silverReframed.emotionalIndex > silverRaw.emotionalIndex);

  const feedNoLocks = evaluateFeedComparison("hyper_filtered", 0);
  const feedWithLocks = evaluateFeedComparison("hyper_filtered", 3);
  assert.ok(feedWithLocks.calibratedPerceivedScore > feedNoLocks.calibratedPerceivedScore);

  assert.equal(THREE_ENVIRONMENTAL_LOCKS.length, 3);
  assert.equal(ILLUSION_FLASHCARDS.length, 6);
  assert.equal(ILLUSION_QUIZ_QUESTIONS.length, 5);
  assert.ok(ILLUSION_VERIFIED_STUDIES.every((s) => s.authors.length > 0));
  assert.match(evaluateIllusionQuizArchetype(5, 5).title, /Detector/);
});

test("attentionRadarEngine models interruptions, Experience Sampling vs 46.9%, and Flow quadrants", () => {
  const scattered = computeAttentionRadarTelemetry(18, 10, 0);
  const focused = computeAttentionRadarTelemetry(1, 2, 12);
  assert.ok(scattered.wanderingPercent > focused.wanderingPercent);
  assert.ok(focused.presenceIndex > scattered.presenceIndex);
  assert.ok(scattered.particleOrbitSpeed > focused.particleOrbitSpeed);
  assert.equal(SCIENCE_2010_WANDERING_BASELINE, 46.9);

  const beepSummary = summarizeExperienceSampling({
    "beep-1": "PRESENT",
    "beep-2": "WANDERING_WORRY",
    "beep-3": "WANDERING_PLEASANT",
    "beep-4": "PRESENT",
  });
  assert.equal(beepSummary.completedCount, 4);
  assert.equal(beepSummary.userWanderingPercent, 50);

  assert.equal(evaluateFlowQuadrant(8, 8).quadrant, "FLOW");
  assert.equal(evaluateFlowQuadrant(9, 3).quadrant, "ANXIETY");
  assert.equal(evaluateFlowQuadrant(2, 8).quadrant, "BOREDOM");
  assert.equal(evaluateFlowQuadrant(2, 2).quadrant, "APATHY");

  assert.equal(EXPERIENCE_SAMPLING_BEEPS.length, 4);
  assert.equal(ATTENTION_FLASHCARDS.length, 6);
  assert.equal(ATTENTION_QUIZ_QUESTIONS.length, 5);
  assert.ok(ATTENTION_VERIFIED_STUDIES.length >= 4);
  assert.match(evaluateAttentionQuizArchetype(4, 5).title, /Piloto/);
});

test("woopStudioEngine proves WOOP+SE-ENTÃO+Environment beats Pure Fantasy over 21 days", () => {
  const pureFantasy = simulateWoopDominoTrajectory({
    clearWish: true,
    visualizedOutcome: true,
    namedObstacle: false,
    ifThenPlan: false,
    environmentNudge: false,
  });
  const fullWoop = simulateWoopDominoTrajectory({
    clearWish: true,
    visualizedOutcome: true,
    namedObstacle: true,
    ifThenPlan: true,
    environmentNudge: true,
  });

  assert.ok(
    fullWoop.day21Probability > pureFantasy.day21Probability + 40,
    "Full WOOP + SE-ENTÃO + Environment must significantly outperform pure fantasy",
  );
  assert.equal(fullWoop.trajectory.length, 5);
  assert.equal(fullWoop.activePiecesCount, 5);

  const preset = WOOP_TEEN_PRESETS[0];
  const card = evaluateWoopCardStrength(
    preset.wish,
    preset.outcome,
    preset.obstacle,
    preset.ifCue,
    preset.thenAction,
    [ENVIRONMENT_FRICTION_OPTIONS[0].id, ENVIRONMENT_FRICTION_OPTIONS[1].id],
  );
  assert.equal(card.isComplete, true);
  assert.ok(card.score >= 92);
  assert.ok(card.formattedIfThen.startsWith("SE "));

  assert.equal(WOOP_FLASHCARDS.length, 6);
  assert.equal(WOOP_QUIZ_QUESTIONS.length, 5);
  assert.ok(WOOP_VERIFIED_STUDIES.length >= 4);
  assert.match(evaluateWoopQuizArchetype(5, 5).title, /Arquiteto/);
});
