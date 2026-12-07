import { test } from "vitest";
import assert from "node:assert/strict";
import { videoLessons } from "../../data/courseData";
import {
  YOUTUBE_PTBR_CAPABILITIES,
  buildPortugueseYouTubeEmbedUrl,
  buildPortugueseYouTubeWatchUrl,
  buildYouTubeCaptionCommands,
  selectBestPortugueseVoiceName,
} from "./youtubeAccessibility";
import {
  getAllLessonPortugueseGuides,
  getLessonPortugueseGuide,
} from "./lessonPortugueseGuide";

test("buildPortugueseYouTubeEmbedUrl enforces PT captions, UI language, controls, and JS API on all 31 videos", () => {
  assert.equal(videoLessons.length, 31);

  for (const lesson of videoLessons) {
    const embedUrl = buildPortugueseYouTubeEmbedUrl(lesson.youtubeId, {
      origin: "https://minhafelicidade.org",
    });
    const parsed = new URL(embedUrl);
    assert.equal(parsed.pathname, `/embed/${lesson.youtubeId}`);
    assert.equal(parsed.searchParams.get("cc_load_policy"), "1");
    assert.equal(parsed.searchParams.get("cc_lang_pref"), "pt");
    assert.equal(parsed.searchParams.get("hl"), "pt");
    assert.equal(parsed.searchParams.get("controls"), "1");
    assert.equal(parsed.searchParams.get("rel"), "0");
    assert.equal(parsed.searchParams.get("enablejsapi"), "1");
    assert.equal(parsed.searchParams.get("origin"), "https://minhafelicidade.org");

    const watchUrl = buildPortugueseYouTubeWatchUrl(lesson.youtubeId);
    assert.ok(watchUrl.includes(`v=${lesson.youtubeId}`));
    assert.ok(watchUrl.includes("hl=pt"));
    assert.ok(watchUrl.includes("cc_lang_pref=pt"));
  }
});

test("buildYouTubeCaptionCommands emits valid JSON IFrame API commands for Portuguese captions", () => {
  const cmds = buildYouTubeCaptionCommands();
  assert.ok(cmds.length >= 4);
  const parsed = cmds.map((c) => JSON.parse(c) as Record<string, unknown>);
  assert.ok(parsed.some((p) => p.func === "loadModule"));
  assert.ok(
    parsed.some(
      (p) =>
        p.func === "setOption" &&
        Array.isArray(p.args) &&
        p.args[0] === "captions" &&
        (p.args[2] as { languageCode?: string })?.languageCode === "pt"
    )
  );
  assert.equal(YOUTUBE_PTBR_CAPABILITIES.canForceCaptionsViaEmbedParams, true);
  assert.equal(YOUTUBE_PTBR_CAPABILITIES.canForceAiAudioDubbingViaEmbed, false);
});

test("selectBestPortugueseVoiceName prioritizes natural pt-BR voices over pt-PT and ignores non-Portuguese", () => {
  const voices = [
    { name: "Samantha", lang: "en-US" },
    { name: "Joana", lang: "pt-PT" },
    { name: "Google português do Brasil", lang: "pt-BR" },
    { name: "Microsoft Francisca Online (Natural)", lang: "pt-BR" },
  ];
  assert.equal(
    selectBestPortugueseVoiceName(voices),
    "Microsoft Francisca Online (Natural)"
  );

  assert.equal(
    selectBestPortugueseVoiceName([{ name: "English Voice", lang: "en-US" }]),
    null
  );
});

test("All 31 video lessons produce complete PT-BR guides with safe TTS segment lengths", () => {
  const guides = getAllLessonPortugueseGuides();
  assert.equal(guides.length, 31);

  for (const guide of guides) {
    assert.ok(guide.coreExplanationPtBr.length >= 50, `Short explanation on ${guide.lessonId}`);
    assert.equal(guide.watchForPoints.length, 3);
    assert.ok(guide.practicalTakeawayPtBr.length >= 25);
    assert.ok(guide.narrationSegments.length >= 4);
    for (const seg of guide.narrationSegments) {
      assert.ok(
        seg.length <= 240,
        `Segment too long (${seg.length} chars) for reliable browser TTS on ${guide.lessonId}`
      );
    }
  }

  const v1 = getLessonPortugueseGuide(videoLessons[0]);
  assert.equal(v1.lessonId, "v1");
  assert.ok(v1.coreExplanationPtBr.includes("Laurie Santos"));
});
