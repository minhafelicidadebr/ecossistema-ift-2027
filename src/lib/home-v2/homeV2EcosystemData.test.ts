import { test } from "vitest";
import assert from "node:assert/strict";
import {
  CRISIS_SOLUTION_FLIP_CARDS,
  ECOSYSTEM_NETWORKS_V2,
  HOME_V2_ACCORDION_PILLARS,
  IMPACT_PROFILES_V2,
  NR1_WORKPLACE_PHONE_ITEMS,
  STRATEGIC_FAQ_V2,
  getHomeV2ExtraFeatureById,
  getHomeV2PillarById,
  resolveActiveStagePillar,
  resolveNextAccordionPillar,
  resolveRecommendedAudienceForPillar,
} from "./homeV2EcosystemData";

test("CRISIS_SOLUTION_FLIP_CARDS exposes exactly 4 multissetorial cards with front crisis and back turnaround", () => {
  assert.equal(CRISIS_SOLUTION_FLIP_CARDS.length, 4);
  const ids = new Set(CRISIS_SOLUTION_FLIP_CARDS.map((c) => c.id));
  assert.equal(ids.size, 4);

  for (const card of CRISIS_SOLUTION_FLIP_CARDS) {
    assert.ok(card.crisisMetric.length > 0);
    assert.ok(card.solutionMetric.length > 0);
    assert.equal(card.solutionProofPoints.length, 3);
    assert.ok(card.ctaRoute.startsWith("/"));
  }
});

test("HOME_V2_ACCORDION_PILLARS defines 3 ecosystems with populated 3D phone decks and extra feature modals", () => {
  assert.equal(HOME_V2_ACCORDION_PILLARS.length, 3);

  const p1 = getHomeV2PillarById("pilar_7_cursos");
  const p2 = getHomeV2PillarById("pilar_bem_estar_jovens");
  const p3 = getHomeV2PillarById("pilar_nr1_trabalho");

  assert.ok(p1 && p2 && p3);
  assert.equal(p1.phoneItems.length, 7);
  assert.equal(p2.phoneItems.length, 5);
  assert.equal(p3.phoneItems.length, 5);
  assert.equal(NR1_WORKPLACE_PHONE_ITEMS.length, 5);

  for (const pillar of HOME_V2_ACCORDION_PILLARS) {
    assert.ok(pillar.extraFeatures.length >= 3);
    for (const feat of pillar.extraFeatures) {
      const lookup = getHomeV2ExtraFeatureById(feat.id);
      assert.equal(lookup?.id, feat.id);
      assert.ok(feat.ctaRoute.startsWith("/"));
      assert.equal(feat.deliverables.length, 3);
    }
  }
});

test("resolveNextAccordionPillar toggles open/closed state cleanly", () => {
  assert.equal(
    resolveNextAccordionPillar("pilar_7_cursos", "pilar_bem_estar_jovens"),
    "pilar_bem_estar_jovens",
  );
  assert.equal(
    resolveNextAccordionPillar("pilar_7_cursos", "pilar_7_cursos"),
    null,
  );
  assert.equal(
    resolveNextAccordionPillar(null, "pilar_nr1_trabalho"),
    "pilar_nr1_trabalho",
  );
});

test("Home V2 copy enforces editorial discipline (no White-Label, Marketing 3.0, or NotebookLM branding)", () => {
  const serialized = JSON.stringify({
    CRISIS_SOLUTION_FLIP_CARDS,
    HOME_V2_ACCORDION_PILLARS,
    IMPACT_PROFILES_V2,
    ECOSYSTEM_NETWORKS_V2,
    STRATEGIC_FAQ_V2,
  });

  assert.equal(/white[\s-]?label/i.test(serialized), false);
  assert.equal(/marketing\s*3\.0/i.test(serialized), false);
  assert.equal(/notebooklm/i.test(serialized), false);
  assert.equal(ECOSYSTEM_NETWORKS_V2.length, 4);
  assert.equal(IMPACT_PROFILES_V2.length, 4);
});

test("resolveActiveStagePillar keeps stage populated and maps each pillar to its coherent Home audience", () => {
  assert.equal(
    resolveActiveStagePillar("pilar_7_cursos", "pilar_7_cursos"),
    "pilar_7_cursos",
  );
  assert.equal(
    resolveActiveStagePillar("pilar_7_cursos", "pilar_bem_estar_jovens"),
    "pilar_bem_estar_jovens",
  );
  assert.equal(
    resolveActiveStagePillar("pilar_bem_estar_jovens", "pilar_nr1_trabalho"),
    "pilar_nr1_trabalho",
  );

  assert.equal(
    resolveRecommendedAudienceForPillar("pilar_7_cursos").recommendedAudienceId,
    "cidadao",
  );
  assert.equal(
    resolveRecommendedAudienceForPillar("pilar_bem_estar_jovens").recommendedAudienceId,
    "escolas",
  );
  assert.equal(
    resolveRecommendedAudienceForPillar("pilar_nr1_trabalho").recommendedAudienceId,
    "empresas",
  );
});
