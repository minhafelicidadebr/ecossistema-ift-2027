import { test } from "vitest";
import assert from "node:assert/strict";
import {
  AI_STUDIO_AGENTS,
  BNCC_10_COMPETENCIES,
  MEASUREMENT_4_INSTRUMENTS,
  MEASUREMENT_4_LENSES,
  filterBnccCompetencies,
  getBnccCoverageSummary,
  getLensById,
  interpolateMetricValue,
  parseNumericMetric,
} from "./bnccAndMeasurementEngine";

test("BNCC catalog covers all 10 General Competencies (7 direct + 3 transversal)", () => {
  assert.equal(BNCC_10_COMPETENCIES.length, 10);
  const summary = getBnccCoverageSummary();
  assert.equal(summary.total, 10);
  assert.equal(summary.directCount, 7);
  assert.equal(summary.transversalCount, 3);

  const numbers = BNCC_10_COMPETENCIES.map((c) => c.number);
  assert.deepEqual(numbers, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test("filterBnccCompetencies filters accurately by track without mutating source", () => {
  const all = filterBnccCompetencies("todas");
  assert.equal(all.length, 10);

  const alunos = filterBnccCompetencies("alunos");
  assert.ok(alunos.length >= 8);
  assert.ok(alunos.every((item) => item.tracks.includes("alunos")));

  const dinamicas = filterBnccCompetencies("dinamicas");
  assert.ok(dinamicas.length >= 5);
  assert.ok(dinamicas.every((item) => item.tracks.includes("dinamicas")));
});

test("4x4 Measurement Matrix has 4 scientific instruments, 4 VitalOS lenses, and 3 AI Studio agents", () => {
  assert.equal(MEASUREMENT_4_INSTRUMENTS.length, 4);
  assert.deepEqual(
    MEASUREMENT_4_INSTRUMENTS.map((i) => i.id),
    ["fib", "perma", "nr1", "via"],
  );

  assert.equal(MEASUREMENT_4_LENSES.length, 4);
  assert.deepEqual(
    MEASUREMENT_4_LENSES.map((l) => l.id),
    ["eu", "nos", "liderancas", "organizacao"],
  );

  const orgLens = getLensById("organizacao");
  assert.equal(orgLens.instruments.length, 4);
  assert.equal(AI_STUDIO_AGENTS.length, 3);
});

test("parseNumericMetric and interpolateMetricValue handle PT-BR metrics cleanly", () => {
  const pct = parseNumericMetric("+11%");
  assert.equal(pct.animatable, true);
  assert.equal(pct.target, 11);
  assert.equal(interpolateMetricValue(pct, 0), "+0%");
  assert.equal(interpolateMetricValue(pct, 1), "+11%");

  const thousands = parseNumericMetric("~800.000");
  assert.equal(thousands.animatable, true);
  assert.equal(thousands.hasThousandsSeparator, true);
  assert.equal(thousands.target, 800000);
  assert.equal(interpolateMetricValue(thousands, 1), "~800.000");
  const mid = interpolateMetricValue(thousands, 0.5);
  assert.ok(mid.startsWith("~") && mid.includes("."), `Expected formatted PT-BR thousands, got ${mid}`);

  const schools = parseNumericMetric("18 escolas");
  assert.equal(schools.target, 18);
  assert.equal(interpolateMetricValue(schools, 1), "18 escolas");

  const nonNumeric = parseNumericMetric("Estudo RCT");
  assert.equal(nonNumeric.animatable, false);
  assert.equal(interpolateMetricValue(nonNumeric, 0.5), "Estudo RCT");
});
