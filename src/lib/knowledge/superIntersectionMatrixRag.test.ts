import { describe, expect, it } from "vitest";
import {
  APPLIED_PREDICTION_SCENARIOS,
  ASSESSMENT_PLUGIN_REGISTRY,
  BENCHMARK_METHODOLOGIES_9,
  CANONICAL_4_TIERS,
  SCIENTIFIC_BIBLIOGRAPHY_REGISTRY,
  SUPER_INTERSECTION_MATRIX,
  evaluateCohortPrivacyGuard,
  evaluateFederatedLearningEvent,
  getReferenceByCode,
  normalizeCopsoqSubscale,
  normalizeFibCidadesScore,
  normalizeFibTScore,
  normalizeMiniPermaDimension,
  normalizeNr1RiskMatrix,
  normalizeViaStrength,
  reverseCopsoqItem1To5,
  runMatrixPredictionSimulation,
  searchCanonicalKnowledge,
  serializeSuperMatrixToMarkdown,
} from "./index.ts";

describe("Super Matriz de Intersecção, Normalizador Psicométrico & RAG v4.0", () => {
  it("normalizes Mini PERMA+V using the exact official formula ((sum - 4) / 16) * 100", () => {
    expect(normalizeMiniPermaDimension(13).canonicalScore0To100).toBe(56);
    expect(normalizeMiniPermaDimension(16).canonicalScore0To100).toBe(75);
    expect(normalizeMiniPermaDimension(4).tier.id).toBe("fraco");
    expect(normalizeMiniPermaDimension(20).tier.id).toBe("muito_bom");
  });

  it("inverts COPSOQ II risk exposure subscales and items 42/45 correctly", () => {
    expect(reverseCopsoqItem1To5(1)).toBe(5);
    expect(reverseCopsoqItem1To5(5)).toBe(1);

    const highBurnout = normalizeCopsoqSubscale({
      mean1To5: 4.0,
      subscalePolarity: "risk_exposure",
      sector: "ensino",
    });
    expect(highBurnout.canonicalScore0To100).toBe(25);
    expect(highBurnout.tier.id).toBe("fraco");
    expect(highBurnout.polarityApplied).toBe("inverted");
    expect(highBurnout.nativeClassificationLabel).toContain("Vermelho");
    expect(highBurnout.developmentalOrSectorNote).toContain("Ensino");

    const highSupport = normalizeCopsoqSubscale({
      mean1To5: 4.2,
      subscalePolarity: "protective",
    });
    expect(highSupport.canonicalScore0To100).toBe(80);
    expect(highSupport.tier.id).toBe("bom");
    expect(highSupport.polarityApplied).toBe("direct");
  });

  it("normalizes FIB-T, FIB Cidades distress flags, VIA youth calibration, and NR-1 5x5 matrix", () => {
    expect(normalizeFibTScore(2.0).canonicalScore0To100).toBe(50);
    expect(normalizeFibCidadesScore(4.2, true).tier.id).toBe("fraco");
    expect(normalizeFibCidadesScore(4.2, true).safetyEscalationRequired).toBe(true);

    const youthVia = normalizeViaStrength({ mean0To4: 2.2, participantAge: 17 });
    expect(youthVia.developmentalOrSectorNote).toContain("19 anos");

    const criticalNr1 = normalizeNr1RiskMatrix(5, 4);
    expect(criticalNr1.tier.id).toBe("fraco");
    expect(criticalNr1.safetyEscalationRequired).toBe(true);
    expect(criticalNr1.nativeClassificationLabel).toContain("Muito Alto");
  });

  it("enforces k-anonymity privacy suppression strictly for groups with n < 5", () => {
    expect(evaluateCohortPrivacyGuard(3).isSuppressed).toBe(true);
    expect(evaluateCohortPrivacyGuard(4).isSuppressed).toBe(true);
    expect(evaluateCohortPrivacyGuard(5).isSuppressed).toBe(false);
    expect(evaluateCohortPrivacyGuard(24).isSuppressed).toBe(false);
  });

  it("covers all 4 canonical tiers and valid audited bibliography references on every matrix indicator", () => {
    expect(CANONICAL_4_TIERS).toHaveLength(4);
    expect(ASSESSMENT_PLUGIN_REGISTRY).toHaveLength(6);
    expect(BENCHMARK_METHODOLOGIES_9).toHaveLength(9);
    expect(SCIENTIFIC_BIBLIOGRAPHY_REGISTRY.length).toBeGreaterThanOrEqual(18);
    expect(SUPER_INTERSECTION_MATRIX.length).toBeGreaterThanOrEqual(14);

    for (const node of SUPER_INTERSECTION_MATRIX) {
      for (const tier of ["fraco", "medio", "bom", "muito_bom"] as const) {
        const cell = node.tiers[tier];
        expect(cell.diagnosticNarrativePtBr.length).toBeGreaterThan(20);
        expect(cell.layer1MicroPractice.titlePtBr.length).toBeGreaterThan(4);
        expect(cell.layer4CollectiveNr1Driver.collectiveInterventionPtBr.length).toBeGreaterThan(15);
        expect(cell.evidenceCodes.length).toBeGreaterThan(0);
        for (const code of cell.evidenceCodes) {
          expect(getReferenceByCode(code)).toBeDefined();
        }
      }
    }
  });

  it("routes federated xAPI events independently across APP-01, APP-02, and APP-03 without conflicts", () => {
    const combo = evaluateFederatedLearningEvent({
      eventId: "evt_001",
      activityType: "perma_lab",
      activityTitlePtBr: "Protocolo de 7 Dias de Vitalidade",
      participantProfile: "educador",
      activeEntitlements: ["APP-01", "APP-02"],
      canonicalIndicatorId: "perma_v",
      resultingTier: "fraco",
    });

    expect(combo.comboPassportActive).toBe(true);
    expect(combo.appEvaluations.find((e) => e.appId === "APP-01")?.xpAwarded).toBeGreaterThan(0);
    expect(combo.appEvaluations.find((e) => e.appId === "APP-02")?.xpAwarded).toBeGreaterThan(0);
    expect(combo.appEvaluations.find((e) => e.appId === "APP-03")?.xpAwarded).toBe(0);
  });

  it("runs end-to-end live simulation, exports RAG markdown, and indexes into hybridRagEngine", () => {
    const sim = runMatrixPredictionSimulation({
      indicatorId: "copsoq_exigencias_sobrecarga",
      rawPrimaryValue: 3.9,
      cohortSize: 4,
      participantProfile: "lider_rh_sst",
      sector: "ensino",
      activeEntitlements: ["APP-02", "APP-03"],
    });
    expect(sim.normalization.tier.id).toBe("fraco");
    expect(sim.privacyGuard.isSuppressed).toBe(true);
    expect(sim.projected12Weeks).toHaveLength(7);
    expect(sim.references.length).toBeGreaterThan(0);

    const md = serializeSuperMatrixToMarkdown();
    expect(md).toContain("Super Matriz de Intersecção");
    expect(md).toContain("COPSOQ II");
    expect(md).toContain("NR-1");

    const ragHits = searchCanonicalKnowledge({ query: "COPSOQ burnout sobrecarga NR-1", limit: 8 });
    expect(ragHits.some((h) => h.kind === "super_matrix")).toBe(true);
    expect(APPLIED_PREDICTION_SCENARIOS).toHaveLength(4);
  });
});
