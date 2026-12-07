import { test } from "vitest";
import assert from "node:assert/strict";
import { TED_LOTES, TED_PERMA_CATALOG } from "../../data/tedPermaCatalog";
import { TED_LEARNING_PACKS, getTedLearningPack } from "../../data/tedLearningPacks";
import {
  buildTedAlegriaPrompt,
  buildTedSubtitleUrls,
  buildYouTubeTedxUrls,
  computeTedEcosystemStats,
  extractUniqueOdsNumbers,
  filterTedTalks,
  getTedAdjacentTalks,
  getTedProviderMeta,
  getTedTalksForPillar,
  searchTedTalksForAlegria,
} from "./tedPermaEngine";
import {
  computeBossRemainingHp,
  computePermaCascadeImpact,
  PILLAR_NEURO_PACKS,
} from "./permaStudioV2Data";
import {
  applyAcademyEvent,
  INITIAL_YOUTH_ACADEMY_STATE,
} from "./youthGamificationEngine";

test("TED catalog has all 45 talks across 9 lotes with verified multi-provider embed URLs and official cover thumbnails", () => {
  assert.equal(TED_LOTES.length, 9);
  assert.equal(TED_PERMA_CATALOG.length, 45);

  let tedCount = 0;
  let youtubeCount = 0;

  for (const talk of TED_PERMA_CATALOG) {
    assert.ok(talk.slug.length > 3, `Missing slug for ${talk.code}`);
    assert.ok(
      talk.videoProvider === "ted" || talk.videoProvider === "youtube",
      `Invalid videoProvider for ${talk.code}`,
    );

    if (talk.videoProvider === "ted") {
      tedCount += 1;
      assert.ok(
        talk.embedUrl.startsWith("https://embed.ted.com/talks/lang/pt-br/"),
        `Expected canonical PT-BR TED embed for ${talk.code}`,
      );
      assert.ok(
        talk.transcriptUrl.includes("/transcript?language=pt-br"),
        `Missing PT-BR transcript for ${talk.code}`,
      );
      assert.ok(
        talk.thumbnailUrl.startsWith("https://pi.tedcdn.com/"),
        `Expected official TED CDN thumbnail for ${talk.code}`,
      );
    } else {
      youtubeCount += 1;
      assert.ok(talk.youtubeVideoId && talk.youtubeVideoId.length === 11, `Missing YouTube ID for ${talk.code}`);
      assert.ok(
        talk.embedUrl.startsWith("https://www.youtube-nocookie.com/embed/") &&
          talk.embedUrl.includes("cc_lang_pref=pt"),
        `Expected privacy-enhanced PT-BR YouTube embed for ${talk.code}`,
      );
      assert.ok(
        talk.thumbnailUrl.startsWith("https://i.ytimg.com/vi/"),
        `Expected official YouTube thumbnail for ${talk.code}`,
      );
    }

    assert.ok(talk.thesis.length > 40, `Short thesis for ${talk.code}`);
    assert.equal(talk.insights.length, 3, `Expected 3 insights for ${talk.code}`);
    assert.ok(talk.quotePt.length > 20, `Missing quote for ${talk.code}`);
    assert.ok(talk.permaPillars.length >= 1, `Missing PERMA pillar for ${talk.code}`);
  }

  assert.equal(tedCount, 43);
  assert.equal(youtubeCount, 2);

  // Specifically verify the 4 previously broken talks are repaired
  const ted008 = TED_PERMA_CATALOG.find((t) => t.code === "TED-008");
  const ted024 = TED_PERMA_CATALOG.find((t) => t.code === "TED-024");
  const ted029 = TED_PERMA_CATALOG.find((t) => t.code === "TED-029");
  const ted030 = TED_PERMA_CATALOG.find((t) => t.code === "TED-030");

  assert.equal(
    ted008?.slug,
    "lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions_your_brain_creates_them",
  );
  assert.equal(
    ted024?.slug,
    "jamil_zaki_we_re_experiencing_an_empathy_shortage_but_we_can_fix_it_together",
  );
  assert.equal(ted029?.videoProvider, "youtube");
  assert.equal(ted029?.youtubeVideoId, "AdKUJxjn-R8");
  assert.equal(ted030?.videoProvider, "youtube");
  assert.equal(ted030?.youtubeVideoId, "TQMbvJNRpLE");
});

test("Every single one of the 45 TED talks has a complete talk-trained learning pack", () => {
  assert.equal(Object.keys(TED_LEARNING_PACKS).length, 45);
  for (const talk of TED_PERMA_CATALOG) {
    const pack = getTedLearningPack(talk.id);
    assert.ok(pack, `Missing learning pack for ${talk.code}`);
    assert.equal(pack.quiz.length, 3, `Expected 3 quiz questions for ${talk.code}`);
    assert.equal(pack.flashcards.length, 3, `Expected 3 flashcards for ${talk.code}`);
    assert.ok(pack.rewirement.challenge.length > 25, `Short rewirement for ${talk.code}`);
    for (const q of pack.quiz) {
      assert.equal(q.options.length, 4, `Expected 4 options in ${q.id}`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `Invalid correctIndex in ${q.id}`);
    }
  }
});

test("filterTedTalks filters accurately by pillar, lote, ODS, query, and completed status", () => {
  const onlyLote1 = filterTedTalks(TED_PERMA_CATALOG, { lote: 1 });
  assert.equal(onlyLote1.length, 5);

  const waldinger = filterTedTalks(TED_PERMA_CATALOG, { query: "Waldinger" });
  assert.equal(waldinger.length, 1);
  assert.equal(waldinger[0].code, "TED-003");

  const ods15 = filterTedTalks(TED_PERMA_CATALOG, { ods: 15 });
  assert.ok(ods15.length >= 3);
  assert.ok(ods15.every((t) => t.odsNumbers.includes(15)));

  const completedOnly = filterTedTalks(TED_PERMA_CATALOG, {
    onlyCompleted: true,
    completedIds: ["ted-001", "ted-003"],
  });
  assert.equal(completedOnly.length, 2);
});

test("getTedTalksForPillar returns talks for every PERMA+V dimension and stats compute properly", () => {
  for (const p of ["P", "E", "R", "M", "A", "V"] as const) {
    const list = getTedTalksForPillar(TED_PERMA_CATALOG, p, 3);
    assert.equal(list.length, 3, `Expected 3 recommended TEDs for pillar ${p}`);
    assert.ok(list.every((t) => t.permaPillars.includes(p)));
  }

  const stats = computeTedEcosystemStats(TED_PERMA_CATALOG, ["ted-001", "ted-002", "ted-003"]);
  assert.equal(stats.total, 45);
  assert.equal(stats.completedCount, 3);
  assert.equal(stats.completionPercent, 7);
  assert.equal(stats.byLote[1].completed, 3);
  assert.ok(extractUniqueOdsNumbers(TED_PERMA_CATALOG).includes(3));
});

test("buildTedSubtitleUrls, YouTube TEDx helpers, provider meta & adjacent talk nav behave deterministically", () => {
  const urls = buildTedSubtitleUrls("robert_waldinger_what_makes_a_good_life");
  assert.equal(
    urls.embedUrl,
    "https://embed.ted.com/talks/lang/pt-br/robert_waldinger_what_makes_a_good_life",
  );
  assert.equal(
    urls.transcriptUrl,
    "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life/transcript?language=pt-br",
  );

  const yt = buildYouTubeTedxUrls("AdKUJxjn-R8");
  assert.equal(
    yt.embedUrl,
    "https://www.youtube-nocookie.com/embed/AdKUJxjn-R8?hl=pt&cc_lang_pref=pt&cc_load_policy=1&rel=0",
  );
  assert.equal(yt.thumbnailUrl, "https://i.ytimg.com/vi/AdKUJxjn-R8/maxresdefault.jpg");

  const ted001 = TED_PERMA_CATALOG[0];
  const ted029 = TED_PERMA_CATALOG.find((t) => t.code === "TED-029")!;
  assert.equal(getTedProviderMeta(ted001).isYoutubeTedx, false);
  assert.equal(getTedProviderMeta(ted001).externalLinkLabel, "TED.com");
  assert.equal(getTedProviderMeta(ted029).isYoutubeTedx, true);
  assert.equal(getTedProviderMeta(ted029).externalLinkLabel, "TEDx no YouTube");

  const adjFirst = getTedAdjacentTalks(TED_PERMA_CATALOG, ted001.id);
  assert.equal(adjFirst.prev, null);
  assert.equal(adjFirst.next?.code, "TED-002");
  assert.equal(adjFirst.index, 0);

  const adjMid = getTedAdjacentTalks(TED_PERMA_CATALOG, ted029.id);
  assert.equal(adjMid.prev?.code, "TED-028");
  assert.equal(adjMid.next?.code, "TED-030");

  const hits = searchTedTalksForAlegria(
    TED_PERMA_CATALOG,
    "Me fale sobre o estudo de Robert Waldinger e relacionamentos",
  );
  assert.ok(hits.length >= 1);
  assert.equal(hits[0].code, "TED-003");

  const prompt = buildTedAlegriaPrompt(hits[0]);
  assert.ok(prompt.includes("TED-003"));
  assert.ok(prompt.includes("Robert Waldinger"));
});

test("Arena PERMA+V v2 cascade simulator, Boss HP math, and Neuro packs behave deterministically", () => {
  for (const p of ["P", "E", "R", "M", "A", "V"] as const) {
    assert.equal(PILLAR_NEURO_PACKS[p].quiz.length, 2);
    assert.equal(PILLAR_NEURO_PACKS[p].flashcards.length, 2);
  }

  const base = { P: 6, E: 6, R: 6, M: 6, A: 6, V: 6 };
  const sim = computePermaCascadeImpact(base, "V", 2);
  assert.equal(sim.projected.V, 8);
  assert.ok(sim.projected.P > 6);
  assert.ok(sim.overallGain > 0);

  assert.equal(computeBossRemainingHp(60, 60, 0, 3, false), 100);
  assert.equal(computeBossRemainingHp(60, 30, 3, 3, false), 30);
  assert.equal(computeBossRemainingHp(60, 60, 0, 3, true), 0);
});

test("Gamification engine awards ethical XP and unlocks Curador TED badge at 3 talks", () => {
  let state = INITIAL_YOUTH_ACADEMY_STATE;
  const r1 = applyAcademyEvent(state, {
    type: "COMPLETE_TED_TALK",
    talkId: "ted-001",
    baseXp: 25,
    dateIso: "2026-11-28",
  });
  state = r1.nextState;
  assert.equal(r1.xpAwarded, 25);
  assert.deepEqual(state.completedTedTalkIds, ["ted-001"]);

  const r2 = applyAcademyEvent(state, {
    type: "COMPLETE_TED_TALK",
    talkId: "ted-002",
    baseXp: 25,
    dateIso: "2026-11-28",
  });
  state = r2.nextState;

  const r3 = applyAcademyEvent(state, {
    type: "COMPLETE_TED_TALK",
    talkId: "ted-003",
    baseXp: 25,
    dateIso: "2026-11-28",
  });
  assert.ok(
    r3.newlyUnlockedBadges.some((b) => b.id === "b_ted_curator"),
    "Expected Curador TED PERMA+V badge to unlock at 3 TED talks",
  );
});
