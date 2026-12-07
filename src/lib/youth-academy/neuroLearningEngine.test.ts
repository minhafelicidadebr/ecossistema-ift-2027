import { test } from "vitest";
import assert from "node:assert/strict";
import {
  ARTICLE_NEURO_PACKS,
  computeSpacedRetentionCurve,
  evaluateFeynmanDraft,
  evaluateMetacognitiveCalibration,
  evaluatePredictionError,
  getNeuroPackForArticle,
} from "./neuroLearningEngine";
import { INTERACTIVE_ARTICLES } from "./interactiveArticlesData";

test("Every interactive article has a complete 6-innovation Neuro-Learning Pack and 3 thematic questions", () => {
  for (const article of INTERACTIVE_ARTICLES) {
    const pack = ARTICLE_NEURO_PACKS[article.id];
    assert.ok(pack, `Missing neuro pack for ${article.id}`);
    assert.equal(pack.dualCodingNodes.length, 4);
    assert.equal(pack.myths.length, 3);
    assert.equal(pack.spacedReviews.length, 3);
    assert.ok(pack.ifThenBridge.triggers.length >= 2);
    assert.ok(pack.ifThenBridge.actions.length >= 2);
    assert.equal(article.microQuizzes.length, 3, `Expected 3 thematic questions for ${article.id}`);
    for (const q of article.microQuizzes) {
      assert.equal(q.options.length, 3);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    }
  }
});

test("evaluatePredictionError distinguishes sharp intuition vs productive surprise", () => {
  const pack = getNeuroPackForArticle("hedonic-treadmill-savoring").prediction;
  const close = evaluatePredictionError(pack, 35);
  assert.equal(close.absoluteDelta, 0);
  assert.equal(close.relativeAccuracy, 100);
  assert.match(close.verdictTitle, /Intuição Científica/i);

  const far = evaluatePredictionError(pack, 5);
  assert.equal(far.absoluteDelta, 30);
  assert.ok(far.relativeAccuracy < 85);
  assert.match(far.verdictTitle, /Surpresa Cognitiva/i);
});

test("evaluateFeynmanDraft scores 100% for clear, concept-grounded, actionable explanation", () => {
  const pack = getNeuroPackForArticle("harvard-85-years-life-sim").feynman;
  const strong = evaluateFeynmanDraft(
    "O estudo de Harvard provou que vínculos seguros protegem a saúde e podemos treinar isso mandando uma mensagem hoje.",
    pack.conceptKeywords,
  );
  assert.equal(strong.scorePercent, 100);
  assert.equal(strong.hasSimpleLength, true);
  assert.equal(strong.hasScientificConcept, true);
  assert.equal(strong.hasPracticalCue, true);

  const empty = evaluateFeynmanDraft("", pack.conceptKeywords);
  assert.equal(empty.scorePercent, 0);
});

test("computeSpacedRetentionCurve monotonically improves 30-day retention as checkpoints are scheduled", () => {
  const none = computeSpacedRetentionCurve([]);
  const one = computeSpacedRetentionCurve(["d1"]);
  const all = computeSpacedRetentionCurve(["d1", "d3", "d7"]);

  assert.equal(none.day30Spaced, none.day30Baseline);
  assert.ok(one.day30Spaced > none.day30Spaced);
  assert.ok(all.day30Spaced >= 80);
  assert.ok(all.gainPercent >= 60);
});

test("evaluateMetacognitiveCalibration detects Hypercorrection Effect on confident wrong answer", () => {
  const hyper = evaluateMetacognitiveCalibration("certain", false);
  assert.equal(hyper.isHypercorrection, true);
  assert.match(hyper.label, /Hipercorreção/i);

  const mastery = evaluateMetacognitiveCalibration("certain", true);
  assert.equal(mastery.isHypercorrection, false);
  assert.match(mastery.label, /Calibração de Mestre/i);
});
