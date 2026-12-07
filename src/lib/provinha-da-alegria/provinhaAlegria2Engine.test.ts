import { test } from "vitest";
import assert from "node:assert/strict";
import {
  BENEFIT_TIERS,
  IMPACT_WHEEL_SLICES,
  MARKETING_PARTNERS,
  PEDAGOGICAL_ROADMAP_STEPS,
  SCIENTIFIC_DOING_GOOD_STUDIES,
  computeSpinTargetAngle,
  formatLiveDiplomaName,
  getPartnerById,
  getSliceById,
  getStudyById,
  resolveWheelSliceFromAngle,
} from "./provinhaAlegria2Engine";

test("all 5 impact categories exist with valid PERMA codes, tiers, and real studies", () => {
  assert.equal(IMPACT_WHEEL_SLICES.length, 5);
  const ids = IMPACT_WHEEL_SLICES.map((s) => s.id);
  assert.deepEqual(ids, ["individual", "familia", "escola", "professor", "sociedade"]);

  for (const slice of IMPACT_WHEEL_SLICES) {
    assert.ok(slice.neurochemicals.length >= 2, `${slice.id} should activate neurochemicals`);
    const study = getStudyById(slice.studyId);
    assert.equal(study.id, slice.studyId);
    for (const tier of BENEFIT_TIERS) {
      assert.ok(slice.tiers[tier.id].prizeTitle.length > 5);
      assert.ok(slice.tiers[tier.id].prizeDescription.length > 20);
    }
  }
});

test("familia and professor slices include bespoke Aula 1 poems for PDF download", () => {
  const familia = getSliceById("familia");
  const professor = getSliceById("professor");
  assert.ok(familia.aula1Poem, "Familia slice must carry Aula 1 poem");
  assert.ok(professor.aula1Poem, "Professor slice must carry Aula 1 gratitude poem");
  assert.ok((familia.aula1Poem?.stanzas.length ?? 0) >= 3);
  assert.ok((professor.aula1Poem?.stanzas.length ?? 0) >= 3);
});

test("wheel target angle always lands strictly inside the intended slice across multiple spins", () => {
  let rotation = 0;
  for (let round = 0; round < 15; round++) {
    const targetIdx = round % IMPACT_WHEEL_SLICES.length;
    const offset = 0.25 + ((round * 17) % 50) / 100;
    const nextAngle = computeSpinTargetAngle(rotation, targetIdx, 5, IMPACT_WHEEL_SLICES.length, offset);
    assert.ok(nextAngle > rotation + 360 * 4, "Spin must move forward by at least 4 full turns");
    const resolved = resolveWheelSliceFromAngle(nextAngle, IMPACT_WHEEL_SLICES.length);
    assert.equal(
      resolved,
      targetIdx,
      `Round ${round}: expected slice ${targetIdx} at angle ${nextAngle}, got ${resolved}`,
    );
    rotation = nextAngle;
  }
});

test("live diploma name formatter trims whitespace, caps length, and handles empty state cleanly", () => {
  const empty = formatLiveDiplomaName("   ");
  assert.equal(empty.isPlaceholder, true);
  assert.equal(empty.displayText, "Seu Nome Aqui");

  const valid = formatLiveDiplomaName("  Marina   Oliveira  ");
  assert.equal(valid.isPlaceholder, false);
  assert.equal(valid.displayText, "Marina Oliveira");

  const longName = formatLiveDiplomaName("A".repeat(120));
  assert.equal(longName.displayText.length, 64);
});

test("Parceiros da Educação and 4-step roadmap integrity", () => {
  assert.equal(PEDAGOGICAL_ROADMAP_STEPS.length, 4);
  assert.ok(MARKETING_PARTNERS.length >= 4);
  assert.ok(SCIENTIFIC_DOING_GOOD_STUDIES.length >= 4);
  assert.equal(getPartnerById("unknown-id").id, MARKETING_PARTNERS[0].id);
  assert.equal(getPartnerById("cultura-viva").name, "Rede Cine & Cultura Viva");
  assert.equal(getPartnerById("empresa-amiga").category, "Parceiro da Educação");
});
