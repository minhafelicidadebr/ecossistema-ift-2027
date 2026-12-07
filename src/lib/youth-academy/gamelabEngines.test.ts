import { test } from "vitest";
import assert from "node:assert/strict";
import {
  PNAS_SOMATIC_REFERENCE,
  SOMATIC_ATLAS_14,
  scoreEmbodyHypothesis,
} from "./somaticAtlas14Data";
import {
  KINDNESS_GESTURES,
  LIVING_NETWORK_CHARACTERS,
  computeLivingNetworkRipple,
  getLivingNetworkEdges,
} from "./socialNetworkCharacters";
import {
  HAPPINESS_ERAS,
  INTENTIONAL_VECTORS,
  ROUTINE_BUILD_PRESETS,
  computeHologramMetrics,
} from "./happinessHologramEngine";
import {
  PERMA_GAME_BOSSES,
  getRecommendedPillarQuest,
} from "./permaGameBossesData";
import { INTERACTIVE_ARTICLES } from "./interactiveArticlesData";
import { getScientificDossier } from "./scientificDossiersData";

test("SOMATIC_ATLAS_14 contains all 14 PNAS emotions (7 basic + 7 complex) with verified sources", () => {
  assert.equal(SOMATIC_ATLAS_14.length, 14);
  const basic = SOMATIC_ATLAS_14.filter((e) => e.category === "basic");
  const complex = SOMATIC_ATLAS_14.filter((e) => e.category === "complex");
  assert.equal(basic.length, 7);
  assert.equal(complex.length, 7);
  assert.ok(PNAS_SOMATIC_REFERENCE.articleUrl.includes("pnas.org/doi/10.1073/pnas.1321664111"));
  assert.ok(PNAS_SOMATIC_REFERENCE.videoUrl.includes("2nD-OrHrNPI"));
});

test("scoreEmbodyHypothesis scores exact match at 100% and neutral mismatch lower", () => {
  const happiness = SOMATIC_ATLAS_14.find((e) => e.id === "happiness")!;
  const perfect = scoreEmbodyHypothesis(happiness.scientificMap, "happiness");
  assert.equal(perfect.accuracyPercent, 100);
  assert.equal(perfect.exactMatches, 7);

  const allCold = scoreEmbodyHypothesis(
    {
      HEAD: "COLD",
      CHEST: "COLD",
      ARMS: "COLD",
      HANDS: "COLD",
      STOMACH: "COLD",
      LEGS: "COLD",
      FEET: "COLD",
    },
    "happiness",
  );
  assert.equal(allCold.accuracyPercent, 0);
});

test("LIVING_NETWORK_CHARACTERS covers degrees 0..3 with 6 primary 3D portraits and valid edges", () => {
  const portraits = LIVING_NETWORK_CHARACTERS.filter((c) => Boolean(c.portraitUrl));
  assert.equal(portraits.length, 6);
  const edges = getLivingNetworkEdges();
  assert.ok(edges.length >= 10);

  const wave1 = computeLivingNetworkRipple(KINDNESS_GESTURES[0].id, 4, 4, 1);
  const wave3 = computeLivingNetworkRipple(KINDNESS_GESTURES[0].id, 4, 4, 3);
  assert.ok(wave3.illuminatedIds.length > wave1.illuminatedIds.length);
  assert.ok(wave3.degree1Boost > wave3.degree2Boost);
  assert.ok(wave3.degree2Boost > wave3.degree3Boost);
});

test("computeHologramMetrics reflects 3 scientific eras and triggers HAP alert on skewed routine", () => {
  assert.equal(HAPPINESS_ERAS.length, 3);
  assert.equal(INTENTIONAL_VECTORS.length, 6);

  const balanced = computeHologramMetrics("era_2021", ROUTINE_BUILD_PRESETS[2].scores);
  const skewed = computeHologramMetrics("era_2021", {
    gratitude: 100,
    connections: 10,
    flow: 10,
    presence: 10,
    vitality: 10,
    woop: 10,
  });

  assert.ok(balanced.hapSustainabilityScore > skewed.hapSustainabilityScore);
  assert.equal(balanced.hedonicAlert, null);
  assert.ok(skewed.hedonicAlert && skewed.hedonicAlert.includes("Alerta HAP"));

  const era2005 = computeHologramMetrics("era_2005", ROUTINE_BUILD_PRESETS[2].scores);
  assert.equal(
    era2005.eraSlices.reduce((acc, s) => acc + s.pct, 0),
    100,
  );
});

test("PERMA GameLab boss engine recommends the lowest pillar and every article has a verifiable dossier", () => {
  const rec = getRecommendedPillarQuest({ P: 8, E: 7, R: 6, M: 7, A: 8, V: 3 });
  assert.equal(rec.recommendedPillar, "V");
  assert.equal(rec.boss.pillar, PERMA_GAME_BOSSES.V.pillar);

  for (const article of INTERACTIVE_ARTICLES) {
    const dossier = getScientificDossier(article.id);
    assert.equal(dossier.articleId, article.id);
    assert.ok(dossier.sources.length >= 1);
    assert.ok(dossier.sources[0].url.startsWith("https://"));
  }
});
