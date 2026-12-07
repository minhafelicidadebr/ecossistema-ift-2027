import { describe, expect, it } from "vitest";
import {
  COMMITTEE_DISCIPLINES,
  INFRA_DEEP_DIVES,
  MATURITY_DIMENSIONS,
  ROADMAP_STAGES,
  SAAS_AUDIT_SUPER_PROMPT,
  TOT_BRANCHES,
  TOT_CRITERIA,
  computeBranchWeightedScore,
  computeOverallMaturity,
  filterRoadmapStages,
  getTotalRoadmapWeeks,
  validateTotWeights,
} from "@/lib/saas-audit-report";
import { generateSaasAuditReportPDF } from "@/lib/generate-saas-audit-pdf";

describe("saas-audit-report pure domain model (post-implementation)", () => {
  it("validates that Tree of Thoughts weights sum strictly to 100%", () => {
    expect(validateTotWeights(TOT_CRITERIA)).toBe(true);
    expect(
      validateTotWeights([
        { id: "a", label: "A", weightPercent: 60 },
        { id: "b", label: "B", weightPercent: 30 },
      ]),
    ).toBe(false);
  });

  it("ranks the executed ToT branch C strictly above alternatives", () => {
    const scored = TOT_BRANCHES.map((branch) => ({
      id: branch.id,
      recommended: branch.recommended,
      score: computeBranchWeightedScore(branch),
    }));

    const recommended = scored.find((b) => b.recommended);
    expect(recommended).toBeDefined();
    expect(recommended?.id).toBe("C");

    for (const branch of scored) {
      if (!branch.recommended) {
        expect(recommended!.score).toBeGreaterThan(branch.score);
      }
    }
  });

  it("tracks verified baseline-to-current maturity gains across all 6 dimensions", () => {
    const ids = MATURITY_DIMENSIONS.map((d) => d.id);
    expect(ids).toEqual([
      "seguranca",
      "inovacao",
      "experiencia",
      "ux",
      "ui",
      "responsividade",
    ]);

    for (const dim of MATURITY_DIMENSIONS) {
      expect(dim.baselineLevel).toBeGreaterThanOrEqual(2);
      expect(dim.currentLevel).toBeGreaterThan(dim.baselineLevel);
      expect(dim.currentLevel).toBeLessThanOrEqual(dim.targetLevel);
      expect(dim.targetLevel).toBe(5);
      expect(dim.codebaseEvidence.length).toBeGreaterThanOrEqual(2);
    }

    const summary = computeOverallMaturity(MATURITY_DIMENSIONS);
    expect(summary.baselineAverage).toBeCloseTo(3.07, 1);
    expect(summary.currentAverage).toBeGreaterThan(4.5);
    expect(summary.gainedPoints).toBeGreaterThan(1.4);
    expect(summary.averageGap).toBeCloseTo(5 - summary.currentAverage, 2);
  });

  it("audits both Lovable/Supabase database and Mercado Pago payment integrations", () => {
    const ids = INFRA_DEEP_DIVES.map((i) => i.id);
    expect(ids).toEqual(["database", "payments"]);

    for (const infra of INFRA_DEEP_DIVES) {
      expect(infra.currentMaturity).toBeGreaterThan(infra.baselineMaturity);
      expect(infra.verifiedStrengths.length).toBeGreaterThanOrEqual(3);
      expect(infra.requiredUpgrades.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("structures a 12-week learning-science roadmap with 4 stages and 7 committee areas", () => {
    expect(ROADMAP_STAGES).toHaveLength(4);
    expect(getTotalRoadmapWeeks(ROADMAP_STAGES)).toBe(12);
    expect(filterRoadmapStages(ROADMAP_STAGES, "all")).toHaveLength(4);
    expect(filterRoadmapStages(ROADMAP_STAGES, "etapa-2")).toHaveLength(1);
    expect(COMMITTEE_DISCIPLINES).toHaveLength(7);
  });

  it("documents all verified artifacts in the committee evaluation Super Prompt without internal model leaks", () => {
    expect(SAAS_AUDIT_SUPER_PROMPT).toContain("TREE OF THOUGHTS");
    expect(SAAS_AUDIT_SUPER_PROMPT).toContain("Migration #56");
    expect(SAAS_AUDIT_SUPER_PROMPT).toContain("subscription_preapproval");
    expect(SAAS_AUDIT_SUPER_PROMPT).toContain("QuickCommandPalette");
    expect(SAAS_AUDIT_SUPER_PROMPT).toContain("PWA");
    expect(SAAS_AUDIT_SUPER_PROMPT).toContain("Responsividade em Todas as Telas");
    expect(SAAS_AUDIT_SUPER_PROMPT.toLowerCase()).not.toContain("argos neon");
    expect(SAAS_AUDIT_SUPER_PROMPT.toLowerCase()).not.toContain("argo neon");
  });

  it("generates a multi-page executive PDF without throwing", () => {
    const doc = generateSaasAuditReportPDF("21 de novembro de 2026");
    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(5);
  });
});
