import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  applyAcademyEvent,
  calculateYouthLevel,
  computeEthicalComboMultiplier,
  computeNextBestAction,
  getUnlockedBadges,
  INITIAL_YOUTH_ACADEMY_STATE,
} from "./youthGamificationEngine.ts";
import {
  computePermaDelta,
  computePermaHubMastery,
  PERMA_HUBS,
} from "./permaHubsData.ts";

describe("youthGamificationEngine & permaHubsData", () => {
  it("caps ethical combo multiplier at 1.5x to prevent compulsive gaming", () => {
    assert.equal(computeEthicalComboMultiplier(1), 1.0);
    assert.equal(computeEthicalComboMultiplier(2), 1.25);
    assert.equal(computeEthicalComboMultiplier(3), 1.5);
    assert.equal(computeEthicalComboMultiplier(10), 1.5);
  });

  it("awards XP idempotently, unlocks badges, and triggers level up", () => {
    const s = INITIAL_YOUTH_ACADEMY_STATE;
    const r1 = applyAcademyEvent(s, {
      type: "COMPLETE_ARTICLE",
      articleId: "cognitive-illusions-miswanting",
      baseXp: 30,
      dateIso: "2026-11-28",
    });
    assert.equal(r1.xpAwarded, 30);
    assert.ok(r1.newlyUnlockedBadges.some((b) => b.id === "b_illusion_breaker"));

    // Repeating same article awards small review bonus (5 XP) without duplicating articleId
    const r2 = applyAcademyEvent(r1.nextState, {
      type: "COMPLETE_ARTICLE",
      articleId: "cognitive-illusions-miswanting",
      baseXp: 30,
      dateIso: "2026-11-28",
    });
    assert.equal(r2.xpAwarded, 5);
    assert.equal(r2.nextState.completedArticleIds.length, 1);

    // Reaching level 2 at 150 XP
    const r3 = applyAcademyEvent(r2.nextState, {
      type: "COMPLETE_PERMA_TOOL",
      toolId: "three_good_things",
      baseXp: 120,
      dateIso: "2026-11-28",
    });
    assert.equal(r3.leveledUpTo?.level, 2);
    assert.equal(calculateYouthLevel(r3.nextState.xp).current.level, 2);
  });

  it("offers compassionate streak recovery after 1 missed day and lets streak shield clear it", () => {
    const day1 = applyAcademyEvent(INITIAL_YOUTH_ACADEMY_STATE, {
      type: "COMPLETE_PERMA_TOOL",
      toolId: "breath_4_6",
      baseXp: 20,
      dateIso: "2026-11-20",
    }).nextState;
    const day2 = applyAcademyEvent(day1, {
      type: "COMPLETE_PERMA_TOOL",
      toolId: "savoring_hunt",
      baseXp: 20,
      dateIso: "2026-11-21",
    }).nextState;
    assert.equal(day2.streakDays, 2);

    // Missed Nov 22, returns Nov 23 (gap = 2 days)
    const day4 = applyAcademyEvent(day2, {
      type: "COMPLETE_PERMA_TOOL",
      toolId: "done_list",
      baseXp: 15,
      dateIso: "2026-11-23",
    }).nextState;
    assert.equal(day4.streakNeedsRecovery, true);
    assert.equal(day4.streakDays, 2);

    const shielded = applyAcademyEvent(day4, {
      type: "USE_STREAK_SHIELD",
      dateIso: "2026-11-23",
    }).nextState;
    assert.equal(shielded.streakNeedsRecovery, false);
    assert.equal(shielded.streakShieldsAvailable, 0);
  });

  it("computes PERMA+V mastery across all 6 pillars and longitudinal delta", () => {
    assert.equal(PERMA_HUBS.length, 6);
    const mastery = computePermaHubMastery(["three_good_things", "savoring_hunt", "breath_4_6"]);
    assert.equal(mastery.P.completed, 2);
    assert.equal(mastery.V.completed, 1);

    const delta = computePermaDelta(
      { timestamp: "2026-11-01", overall: 6.0, scores: { P: 6, E: 6, R: 6, M: 6, A: 6, V: 6 } },
      { timestamp: "2026-11-28", overall: 7.5, scores: { P: 7.5, E: 7, R: 8, M: 7, A: 7.5, V: 8 } },
    );
    assert.equal(delta?.R, 2);
    assert.equal(delta?.P, 1.5);
  });

  it("recommends contextual next-best-action based on progress", () => {
    const nba = computeNextBestAction(INITIAL_YOUTH_ACADEMY_STATE);
    assert.equal(nba.route, "/perma");
    assert.equal(getUnlockedBadges(INITIAL_YOUTH_ACADEMY_STATE).length, 0);
  });
});
