import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  DEMO_CLASSMATES,
  DEMO_CURRENT_STUDENT,
  KUDO_VIA_TEMPLATES,
  applyRecipientDecision,
  computeClassKindnessSummary,
  createInitialDemoKudos,
  createKudoRecord,
  getPublicMuralKudos,
  getReceivedPrivateKudos,
  isEligibleForPublicMural,
  sanitizeAndValidateKudosMessage,
} from "./classKudosEngine.ts";

describe("classKudosEngine (LGPD Art. 14 Double-Consent & Safety)", () => {
  it("blocks offensive terms and enforces length bounds", () => {
    const shortRes = sanitizeAndValidateKudosMessage("Oi");
    assert.equal(shortRes.ok, false);

    const toxicRes = sanitizeAndValidateKudosMessage(
      "Você foi muito idiota na aula de hoje!",
    );
    assert.equal(toxicRes.ok, false);
    assert.match(toxicRes.error || "", /ofensivas/i);

    const cleanRes = sanitizeAndValidateKudosMessage(
      "<b>Obrigado</b> por me ajudar no projeto com tanta calma!",
    );
    assert.equal(cleanRes.ok, true);
    assert.equal(
      cleanRes.sanitized,
      "Obrigado por me ajudar no projeto com tanta calma!",
    );
  });

  it("enforces strict double-consent: never public until BOTH sender and recipient approve", () => {
    const recipient = DEMO_CLASSMATES.find((c) => c.id === "stu_lucas_9a")!;
    const template = KUDO_VIA_TEMPLATES[0];

    // Case 1: Sender opts-in public, starts strictly pending_private
    const created1 = createKudoRecord({
      sender: DEMO_CURRENT_STUDENT,
      recipient,
      template,
      giftKind: "poema",
      message: "Lucas, sua ajuda na tarefa deixou a equipe super animada!",
      senderPublicConsent: true,
    });
    assert.equal(created1.ok, true);
    assert.equal(created1.record!.recipientStatus, "pending_private");
    assert.equal(isEligibleForPublicMural(created1.record!), false);

    // Recipient approves -> now eligible for Public Mural
    const approved = applyRecipientDecision(
      created1.record!,
      recipient.id,
      "approve_public",
    );
    assert.equal(approved.recipientStatus, "approved_public");
    assert.equal(isEligibleForPublicMural(approved), true);
    assert.equal(approved.auditTrail.length, 2);

    // Case 2: Sender opts PRIVATE ONLY -> even if recipient clicks approve_public, stays kept_private
    const created2 = createKudoRecord({
      sender: DEMO_CURRENT_STUDENT,
      recipient,
      template,
      giftKind: "video_ted",
      message: "Te mando esse TED só para você assistir com calma em casa!",
      senderPublicConsent: false,
    });
    assert.equal(created2.ok, true);
    const attemptPublic = applyRecipientDecision(
      created2.record!,
      recipient.id,
      "approve_public",
    );
    assert.equal(attemptPublic.recipientStatus, "kept_private");
    assert.equal(isEligibleForPublicMural(attemptPublic), false);
  });

  it("supports instant 1-click hide & report removing item from inbox and mural", () => {
    const seed = createInitialDemoKudos();
    const pendingForMarina = getReceivedPrivateKudos(
      seed,
      DEMO_CURRENT_STUDENT.id,
    )[0];
    assert.ok(pendingForMarina);

    const hidden = applyRecipientDecision(
      pendingForMarina,
      DEMO_CURRENT_STUDENT.id,
      "hide_report",
      { reportReason: "Prefiro não exibir" },
    );
    assert.equal(hidden.recipientStatus, "hidden_reported");
    assert.equal(isEligibleForPublicMural(hidden), false);

    const updatedList = seed.map((item) =>
      item.id === hidden.id ? hidden : item,
    );
    assert.equal(
      getReceivedPrivateKudos(updatedList, DEMO_CURRENT_STUDENT.id).some(
        (k) => k.id === hidden.id,
      ),
      false,
    );
    assert.equal(
      getPublicMuralKudos(updatedList).some((k) => k.id === hidden.id),
      false,
    );
  });

  it("computes collective class kindness thermometer and social badges without toxic ranking", () => {
    const seed = createInitialDemoKudos();
    const summary = computeClassKindnessSummary(seed, "turma_9a");
    assert.equal(summary.classId, "turma_9a");
    assert.ok(summary.publicApprovedCount >= 2);
    assert.ok(summary.thermometerPct > 0 && summary.thermometerPct <= 100);
    assert.ok(
      summary.badgesEarned.some((b) => b.id === "badge_curador_ted"),
    );
    assert.ok(
      summary.badgesEarned.some((b) => b.id === "badge_construtor_vinculos"),
    );
  });
});
