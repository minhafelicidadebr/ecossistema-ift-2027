import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildStudioRecommendations,
  classifyPsychometricTier,
  EDUCATOR_DEMO_IDENTITIES,
  getSafeCohortsForEducator,
  MIN_K_ANONYMITY,
} from "./schoolIntelligenceEngine.ts";

describe("schoolIntelligenceEngine (TocTech + ARGO 4.0 Governance)", () => {
  it("classifies 0-100 psychometric scores accurately into 4 canonical tiers", () => {
    assert.equal(classifyPsychometricTier(38).tier, "fraco");
    assert.equal(classifyPsychometricTier(52).tier, "medio");
    assert.equal(classifyPsychometricTier(72).tier, "bom");
    assert.equal(classifyPsychometricTier(90).tier, "muito_bom");
  });

  it("enforces strict RBAC scoping: teacher cannot see school-wide or NR-1 staff diagnostics", () => {
    const teacher = EDUCATOR_DEMO_IDENTITIES.find((i) => i.role === "docente");
    const manager = EDUCATOR_DEMO_IDENTITIES.find((i) => i.role === "gestor_escolar");
    assert.ok(teacher && manager);

    const teacherScopes = getSafeCohortsForEducator(teacher).map((c) => c.scopeId);
    const managerScopes = getSafeCohortsForEducator(manager).map((c) => c.scopeId);

    assert.equal(teacherScopes.includes("equipe_nr1"), false);
    assert.equal(teacherScopes.includes("escola_inteira"), false);
    assert.equal(teacherScopes.includes("turma_9a"), true);

    assert.equal(managerScopes.includes("equipe_nr1"), true);
    assert.equal(managerScopes.includes("escola_inteira"), true);
  });

  it("suppresses any cohort with respondentsN < 5 (k-anonymity barrier) and emits zero indicators/recommendations", () => {
    const teacher = EDUCATOR_DEMO_IDENTITIES.find((i) => i.role === "docente")!;
    const { cohort, recommendations } = buildStudioRecommendations({
      identity: teacher,
      scopeId: "turma_eletiva_7c",
    });

    assert.ok(cohort);
    assert.equal(cohort.respondentsN < MIN_K_ANONYMITY, true);
    assert.equal(cohort.suppressedByKAnonymity, true);
    assert.equal(cohort.indicators.length, 0);
    assert.equal(recommendations.length, 0);
    assert.match(cohort.suppressionReason ?? "", /k ≥ 5/);
  });

  it("prioritizes lowest-score vulnerable PERMA A (Realização) first on Turma 9A with complete XAI and Studio prefill", () => {
    const teacher = EDUCATOR_DEMO_IDENTITIES.find((i) => i.role === "docente")!;
    const { cohort, recommendations } = buildStudioRecommendations({
      identity: teacher,
      scopeId: "turma_9a",
    });

    assert.ok(cohort && !cohort.suppressedByKAnonymity);
    assert.ok(recommendations.length >= 3);
    assert.equal(recommendations[0].indicatorCode, "A");
    assert.equal(recommendations[0].priorityLevel, "prioritaria");
    assert.equal(recommendations[0].prefill.moduleKey, "bem-estar:habitos");
    assert.equal(recommendations[0].prefill.recommendedArtifact, "infographic");
    assert.ok(recommendations[0].xai.scientificReferences.length >= 2);
    assert.match(recommendations[0].xai.privacyAndEthicsGuarantee, /LGPD Art\. 14/);
  });

  it("enforces NR-1 Ambiente Primeiro hierarchy for COPSOQ II / NR-1 staff scope", () => {
    const manager = EDUCATOR_DEMO_IDENTITIES.find((i) => i.role === "gestor_escolar")!;
    const { recommendations } = buildStudioRecommendations({
      identity: manager,
      scopeId: "equipe_nr1",
    });

    assert.ok(recommendations.length >= 2);
    assert.equal(recommendations[0].instrument, "COPSOQ_II");
    assert.equal(recommendations[0].interventionLayer, "ambiente_primeiro_nr1");
    assert.equal(recommendations[0].prefill.audience, "professores");
    assert.match(recommendations[0].xai.matrixRule, /Ambiente Primeiro/);
  });
});
