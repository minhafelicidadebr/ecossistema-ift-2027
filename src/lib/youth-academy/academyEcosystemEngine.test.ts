import { test } from "vitest";
import assert from "node:assert/strict";
import {
  ACADEMY_PRACTICAL_TOOLS,
  CORE_9_PRACTICAL_TOOL_IDS,
  computeAcademyAnalytics,
  computeInstitutionalAcademySummary,
  getAdaptiveEcosystemPath,
  getModuleAcademyArsenal,
} from "./academyEcosystemEngine.ts";
import {
  INITIAL_YOUTH_ACADEMY_STATE,
  applyAcademyEvent,
  getUnlockedBadges,
  mergeLegacyToolsLab,
} from "./youthGamificationEngine.ts";

test("ACADEMY_PRACTICAL_TOOLS exposes all 13 tools (9 core + 4 deep) with valid metadata", () => {
  assert.equal(ACADEMY_PRACTICAL_TOOLS.length, 13);
  assert.equal(CORE_9_PRACTICAL_TOOL_IDS.length, 9);

  const ids = new Set<string>();
  for (const tool of ACADEMY_PRACTICAL_TOOLS) {
    assert.ok(!ids.has(tool.id), `Duplicate tool id ${tool.id}`);
    ids.add(tool.id);
    assert.ok(tool.route.startsWith("/"), `${tool.id} route must start with /`);
    assert.ok(tool.xpReward >= 15);
    assert.ok(tool.bnccCode.startsWith("BNCC"));
    assert.ok(tool.odsCode.startsWith("ODS"));
  }
});

test("Adaptive emotional paths and 5 module arsenals resolve to valid tool IDs", () => {
  const states = ["ansioso", "disperso", "desanimado", "sobrecarregado", "curioso"] as const;
  for (const s of states) {
    const path = getAdaptiveEcosystemPath(s);
    assert.ok(ACADEMY_PRACTICAL_TOOLS.some((t) => t.id === path.step1ToolId));
    assert.ok(path.step3TedId.startsWith("ted-"));
  }

  const mods = ["mentiras", "expectativas", "rewirements", "hacks", "habitos"] as const;
  for (const m of mods) {
    const arsenal = getModuleAcademyArsenal(m);
    assert.equal(arsenal.practicalToolIds.length, 2);
    for (const tid of arsenal.practicalToolIds) {
      assert.ok(ACADEMY_PRACTICAL_TOOLS.some((t) => t.id === tid));
    }
  }
});

test("COMPLETE_PRACTICAL_TOOL awards XP, unlocks ecosystem badges, and updates analytics", () => {
  let state = { ...INITIAL_YOUTH_ACADEMY_STATE };

  // Complete 3 practical tools -> unlocks b_first_spark & b_practical_alchemist
  for (const id of ["breathing", "gratitude", "missions"]) {
    const res = applyAcademyEvent(state, {
      type: "COMPLETE_PRACTICAL_TOOL",
      toolId: id,
      baseXp: 15,
      dateIso: "2026-11-29",
    });
    assert.ok(res.xpAwarded >= 15);
    state = res.nextState;
  }

  const unlockedAfter3 = getUnlockedBadges(state).map((b) => b.id);
  assert.ok(unlockedAfter3.includes("b_first_spark"));
  assert.ok(unlockedAfter3.includes("b_practical_alchemist"));

  // Complete 1 lab + 1 PERMA tool + 1 TED talk -> unlocks b_ecosystem_master
  state = applyAcademyEvent(state, {
    type: "COMPLETE_ARTICLE",
    articleId: "somatic-emotion-map",
    baseXp: 30,
    dateIso: "2026-11-29",
  }).nextState;
  state = applyAcademyEvent(state, {
    type: "COMPLETE_PERMA_TOOL",
    toolId: "three_good_things",
    baseXp: 20,
    dateIso: "2026-11-29",
  }).nextState;
  state = applyAcademyEvent(state, {
    type: "COMPLETE_TED_TALK",
    talkId: "ted-003",
    baseXp: 25,
    dateIso: "2026-11-29",
  }).nextState;

  const unlockedMaster = getUnlockedBadges(state).map((b) => b.id);
  assert.ok(unlockedMaster.includes("b_ecosystem_master"));

  const analytics = computeAcademyAnalytics(state);
  assert.equal(analytics.stations.tools.completed, 3);
  assert.equal(analytics.stations.labs.completed, 1);
  assert.equal(analytics.stations.perma.completed, 1);
  assert.equal(analytics.stations.ted.completed, 1);
  assert.ok(analytics.overallCoveragePercent > 20 && analytics.overallCoveragePercent <= 100);
  assert.ok(analytics.bnccCoverage.some((b) => b.code === "BNCC 8" && b.evidenceCount > 0));
});

test("mergeLegacyToolsLab migrates previous mf.tools.lab.v1 progress cleanly without duplicates", () => {
  const migrated = mergeLegacyToolsLab(
    { ...INITIAL_YOUTH_ACADEMY_STATE, completedPracticalToolIds: ["breathing"] },
    { tried: { breathing: 1700000000000, gratitude: 1700000001000 }, state: "ansioso" },
  );
  assert.deepEqual(migrated.completedPracticalToolIds.sort(), ["breathing", "gratitude"]);
  assert.equal(migrated.lastEmotionalState, "ansioso");
});

test("computeInstitutionalAcademySummary strictly enforces LGPD Art. 14 k-anonymity suppression", () => {
  const suppressed = computeInstitutionalAcademySummary({
    sampleSize: 4,
    minimumSample: 5,
    activityDistribution: { practical_tool: 8, perma_hub: 4 },
  });
  assert.equal(suppressed.suppressed, true);
  assert.equal(suppressed.stationBreakdown.length, 0);
  assert.ok(suppressed.suppressionNotice?.includes("LGPD Art. 14"));

  const visible = computeInstitutionalAcademySummary({
    sampleSize: 28,
    minimumSample: 5,
    activityDistribution: {
      practical_tool: 40,
      interactive_article: 25,
      perma_hub: 18,
      ted_cinema: 5,
    },
  });
  assert.equal(visible.suppressed, false);
  assert.equal(visible.stationBreakdown.length, 4);
  // Lowest station is ted (5), so recommended script must target TED
  assert.ok(visible.recommendedClassroomScript.actionRoute.includes("ted"));
});
