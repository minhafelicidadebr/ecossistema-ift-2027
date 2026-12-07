import { test } from "vitest";
import assert from "node:assert/strict";
import {
  RESEARCH_CONSENT_VERSION,
  RESEARCH_INSTRUMENTS,
  buildAnonymousResearchPayload,
  getRecommendedInstrumentForContext,
  isModuleUnlocked,
  summarizeResearchScores,
  validateResearchSubmission,
  type ResearchSubmissionInput,
} from "./researchUnlockCore";

const VALID_SCORES = { p: 8, e: 7, r: 9, m: 7, a: 6, v: 5 };

function makeValidInput(
  overrides: Partial<ResearchSubmissionInput> = {},
): ResearchSubmissionInput {
  return {
    trackId: "formacao_7_eixos",
    instrumentId: "bem_estar_pessoal",
    raId: "plano-piloto",
    sectorId: "cidadao",
    ageTrack: "adulto",
    consentAccepted: true,
    minorGuardianAcknowledged: false,
    scores: VALID_SCORES,
    ...overrides,
  };
}

test("Module 1 / Pillar 1 is always freely open while Modules 2+ require scientific research unlock", () => {
  assert.equal(isModuleUnlocked("jovens_5_modulos", 1, {}), true);
  assert.equal(isModuleUnlocked("jovens_5_modulos", 2, {}), false);
  assert.equal(isModuleUnlocked("jovens_5_modulos", 5, {}), false);

  assert.equal(isModuleUnlocked("formacao_7_eixos", 1, {}), true);
  assert.equal(isModuleUnlocked("formacao_7_eixos", 2, {}), false);
  assert.equal(isModuleUnlocked("formacao_7_eixos", 7, {}), false);

  const unlockedState = {
    jovens_5_modulos: {
      trackId: "jovens_5_modulos" as const,
      instrumentId: "bem_estar_pessoal" as const,
      overallScore: 70,
      strongestDimensionLabel: "Vínculos e apoio",
      focusDimensionLabel: "Sono, energia e corpo",
      unlockedAt: "2026-11-30T15:00:00.000Z",
      consentVersion: RESEARCH_CONSENT_VERSION,
      raId: "plano-piloto",
      persistedInCloud: false,
    },
  };

  assert.equal(isModuleUnlocked("jovens_5_modulos", 2, unlockedState), true);
  assert.equal(isModuleUnlocked("jovens_5_modulos", 5, unlockedState), true);
  // Other track remains independently locked until completed
  assert.equal(isModuleUnlocked("formacao_7_eixos", 2, unlockedState), false);
});

test("validateResearchSubmission enforces TCLE consent, LGPD Art. 14 for youth, valid RA, and 0..10 scores", () => {
  assert.equal(
    validateResearchSubmission(makeValidInput({ consentAccepted: false })).valid,
    false,
  );
  assert.equal(
    validateResearchSubmission(
      makeValidInput({ ageTrack: "jovem", minorGuardianAcknowledged: false }),
    ).valid,
    false,
  );
  assert.equal(
    validateResearchSubmission(
      makeValidInput({ ageTrack: "jovem", minorGuardianAcknowledged: true }),
    ).valid,
    true,
  );
  assert.equal(
    validateResearchSubmission(makeValidInput({ raId: "!" })).valid,
    false,
  );
  assert.equal(
    validateResearchSubmission(
      makeValidInput({ scores: { ...VALID_SCORES, v: 12 } }),
    ).valid,
    false,
  );
  assert.equal(validateResearchSubmission(makeValidInput()).valid, true);
});

test("buildAnonymousResearchPayload strictly strips all PII and contains only approved anonymized research fields", () => {
  const payload = buildAnonymousResearchPayload(
    makeValidInput({ raId: "Aguas-Claras" }),
  );
  const allowedKeys = new Set([
    "instrumentType",
    "trackId",
    "raId",
    "sectorId",
    "ageTrack",
    "consentVersion",
    "scores",
    "overallScore",
  ]);

  assert.deepEqual(new Set(Object.keys(payload)), allowedKeys);
  assert.equal(payload.raId, "aguas-claras");
  assert.equal(payload.consentVersion, RESEARCH_CONSENT_VERSION);
  assert.equal(payload.overallScore, 70);

  // Confirm no PII keys exist anywhere
  const serialized = JSON.stringify(payload);
  assert.equal(/email|name|phone|whatsapp|uid|userId/i.test(serialized), false);
});

test("summarizeResearchScores identifies strongest and focus dimensions and recommends right instrument per sector", () => {
  const summary = summarizeResearchScores("bem_estar_pessoal", VALID_SCORES);
  assert.equal(summary.overallScore, 70);
  assert.equal(summary.strongestDimensionLabel, "Vínculos e apoio");
  assert.equal(summary.focusDimensionLabel, "Sono, energia e corpo");

  assert.equal(Object.keys(RESEARCH_INSTRUMENTS).length, 3);
  assert.equal(
    getRecommendedInstrumentForContext("cidadao", "jovens_5_modulos"),
    "bem_estar_pessoal",
  );
  assert.equal(
    getRecommendedInstrumentForContext("empresas", "formacao_7_eixos"),
    "fib_t",
  );
  assert.equal(
    getRecommendedInstrumentForContext("governo", "formacao_7_eixos"),
    "fib_cidades",
  );
});
