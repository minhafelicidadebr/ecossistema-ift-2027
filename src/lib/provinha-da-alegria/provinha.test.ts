import { test } from "vitest";
import assert from "node:assert/strict";
import {
  getAllProvinhaExams,
  getProvinhaExam,
  getProvinhaStatsByTrack,
} from "./provinhaCatalog";
import {
  PROVINHA_BASE_PASS_XP,
  PROVINHA_PERFECT_BONUS_XP,
  PROVINHA_REWARD_EXPERIENCES,
  computeProvinhaSummary,
  gradeProvinhaAttempt,
  mergeAttemptIntoRecord,
  shuffleQuestionOptions,
  type ProvinhaStoredRecord,
} from "./provinhaEngine";

test("Provinha catalog covers all 40 modules (5 Bem-Estar + 35 7-Eixos) with exactly 5 valid questions each", () => {
  const stats = getProvinhaStatsByTrack();
  assert.equal(stats.bemEstarCount, 5);
  assert.equal(stats.felicidadeCount, 35);
  assert.equal(stats.totalExams, 40);
  assert.equal(stats.totalQuestions, 200);

  const allExams = getAllProvinhaExams();
  assert.equal(allExams.length, 40);

  for (const exam of allExams) {
    assert.equal(
      exam.questions.length,
      5,
      `Exam ${exam.examKey} must have exactly 5 questions`
    );
    const seenIds = new Set<string>();
    for (const q of exam.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id ${q.id} in ${exam.examKey}`);
      seenIds.add(q.id);
      assert.equal(q.options.length, 4, `Question ${q.id} must have 4 options`);
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex < 4,
        `Invalid correctIndex on ${q.id}`
      );
      assert.ok(q.prompt.trim().length >= 15, `Prompt too short on ${q.id}`);
      assert.ok(q.explanation.trim().length >= 20, `Explanation too short on ${q.id}`);
      assert.ok(q.source.trim().length >= 4, `Source missing on ${q.id}`);

      const uniqueOpts = new Set(q.options.map((o) => o.trim().toLowerCase()));
      assert.equal(uniqueOpts.size, 4, `Options must be unique on ${q.id}`);
    }
  }
});

test("All 200 Provinha questions pass PAA v4.0 anti-hallucination guard", () => {
  const bannedPatterns = [
    /3x\s+mais\s+criativos/i,
    /31%\s+mais\s+produtivos/i,
    /700\s+anos/i,
    /estudo\s+de\s+harvard.*300%/i,
  ];

  for (const exam of getAllProvinhaExams()) {
    for (const q of exam.questions) {
      const combined = `${q.prompt} ${q.options.join(" ")} ${q.explanation} ${q.source}`;
      for (const pattern of bannedPatterns) {
        assert.equal(
          pattern.test(combined),
          false,
          `PAA v4.0 violation (${pattern}) in ${exam.examKey} -> ${q.id}`
        );
      }
    }
  }
});

test("gradeProvinhaAttempt handles fail, pass, distinction, upgrade bonus, and anti-farming", () => {
  const exam = getProvinhaExam("bem-estar", "mentiras");
  assert.ok(exam, "Expected bem-estar:mentiras exam");

  // 1) Fail attempt: 3/5 = 60%
  const failAnswers = exam.questions.map((q, idx) =>
    idx < 3 ? q.correctIndex : (q.correctIndex + 1) % 4
  );
  const failResult = gradeProvinhaAttempt({
    exam,
    selectedAnswers: failAnswers,
    completedAtIso: "2026-11-29T12:00:00.000Z",
  });
  assert.equal(failResult.correctCount, 3);
  assert.equal(failResult.scorePercent, 60);
  assert.equal(failResult.gradeTen, 6);
  assert.equal(failResult.passed, false);
  assert.equal(failResult.distinction, false);
  assert.equal(failResult.xpAwarded, 0);
  assert.equal(failResult.bonusXpAwarded, 0);
  assert.equal(failResult.passTicketAwarded, 0);
  assert.equal(failResult.certificateCode, null);

  let stored: ProvinhaStoredRecord | undefined = mergeAttemptIntoRecord(
    undefined,
    failResult
  );

  // 2) First pass: 4/5 = 80%
  const passAnswers = exam.questions.map((q, idx) =>
    idx < 4 ? q.correctIndex : (q.correctIndex + 1) % 4
  );
  const passResult = gradeProvinhaAttempt({
    exam,
    selectedAnswers: passAnswers,
    existingRecord: stored,
    completedAtIso: "2026-11-29T12:05:00.000Z",
  });
  assert.equal(passResult.scorePercent, 80);
  assert.equal(passResult.gradeTen, 8);
  assert.equal(passResult.passed, true);
  assert.equal(passResult.distinction, false);
  assert.equal(passResult.xpAwarded, PROVINHA_BASE_PASS_XP);
  assert.equal(passResult.bonusXpAwarded, 0);
  assert.equal(passResult.passTicketAwarded, 1);
  assert.match(passResult.certificateCode ?? "", /^IFT-PA-2026-[2-9A-HJ-NP-Z]{4}$/);

  stored = mergeAttemptIntoRecord(stored, passResult);
  const originalCode = stored.certificateCode;

  // 3) Upgrade retake to 5/5 = 100%: grants ONLY perfect bonus (+25 XP), 0 base XP, 0 extra passes, preserves code
  const perfectAnswers = exam.questions.map((q) => q.correctIndex);
  const upgradeResult = gradeProvinhaAttempt({
    exam,
    selectedAnswers: perfectAnswers,
    existingRecord: stored,
    completedAtIso: "2026-11-29T12:10:00.000Z",
  });
  assert.equal(upgradeResult.scorePercent, 100);
  assert.equal(upgradeResult.distinction, true);
  assert.equal(upgradeResult.xpAwarded, 0);
  assert.equal(upgradeResult.bonusXpAwarded, PROVINHA_PERFECT_BONUS_XP);
  assert.equal(upgradeResult.passTicketAwarded, 0);
  assert.equal(upgradeResult.certificateCode, originalCode);

  stored = mergeAttemptIntoRecord(stored, upgradeResult);
  assert.equal(stored.xpEarnedTotal, PROVINHA_BASE_PASS_XP + PROVINHA_PERFECT_BONUS_XP);

  // 4) Anti-farming retake at 100%: grants 0 XP, 0 bonus, 0 passes
  const repeatResult = gradeProvinhaAttempt({
    exam,
    selectedAnswers: perfectAnswers,
    existingRecord: stored,
    completedAtIso: "2026-11-29T12:15:00.000Z",
  });
  assert.equal(repeatResult.xpAwarded, 0);
  assert.equal(repeatResult.bonusXpAwarded, 0);
  assert.equal(repeatResult.passTicketAwarded, 0);
  assert.equal(repeatResult.certificateCode, originalCode);
});

test("shuffleQuestionOptions preserves correct answer mapping deterministically", () => {
  const exam = getProvinhaExam("felicidade", "m7-1");
  assert.ok(exam, "Expected felicidade:m7-1 exam");
  const q = exam.questions[0];
  const originalCorrectText = q.options[q.correctIndex];

  const attempt1 = shuffleQuestionOptions(q, 1);
  assert.deepEqual(attempt1.options, q.options);
  assert.equal(attempt1.correctIndex, q.correctIndex);

  const attempt2a = shuffleQuestionOptions(q, 2);
  const attempt2b = shuffleQuestionOptions(q, 2);
  assert.deepEqual(attempt2a.options, attempt2b.options);
  assert.equal(attempt2a.options[attempt2a.correctIndex], originalCorrectText);
});

test("computeProvinhaSummary resolves progression tiers and rewards catalog accurately", () => {
  assert.equal(PROVINHA_REWARD_EXPERIENCES.length, 6);

  const empty = computeProvinhaSummary([]);
  assert.equal(empty.currentTier.id, "iniciante");
  assert.equal(empty.nextTier?.id, "semente");
  assert.equal(empty.modulesToNextTier, 1);

  const makePassed = (idx: number, track: "bem-estar" | "felicidade"): ProvinhaStoredRecord => ({
    examKey: `${track}:m${idx}`,
    track,
    trackLabel: track,
    moduleId: `m${idx}`,
    moduleTitle: `Módulo ${idx}`,
    bestScorePercent: 80,
    bestGradeTen: 8,
    bestCorrectCount: 4,
    totalQuestions: 5,
    passed: true,
    distinction: false,
    xpEarnedTotal: 100,
    passTicketGranted: true,
    certificateCode: `IFT-PA-2026-AA0${idx}`,
    firstPassedAt: "2026-11-29T12:00:00.000Z",
    lastAttemptAt: "2026-11-29T12:00:00.000Z",
    attempts: 1,
  });

  const threePassed = computeProvinhaSummary([
    makePassed(1, "bem-estar"),
    makePassed(2, "felicidade"),
    makePassed(3, "felicidade"),
  ]);
  assert.equal(threePassed.currentTier.id, "guardiao");
  assert.equal(threePassed.bemEstarPassedCount, 1);
  assert.equal(threePassed.felicidadePassedCount, 2);
  assert.equal(threePassed.totalXp, 300);
  assert.equal(threePassed.totalPasses, 3);
  assert.equal(threePassed.nextTier?.id, "embaixador");
  assert.equal(threePassed.modulesToNextTier, 4);

  const fifteenPassed = computeProvinhaSummary(
    Array.from({ length: 15 }, (_, i) => makePassed(i + 1, "felicidade"))
  );
  assert.equal(fifteenPassed.currentTier.id, "mestre");
  assert.equal(fifteenPassed.nextTier, null);
  assert.equal(fifteenPassed.modulesToNextTier, 0);
});
