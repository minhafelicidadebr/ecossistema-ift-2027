import { test } from "vitest";
import assert from "node:assert/strict";
import {
  FAMILY_POEM_LESSON_LINKS,
  FAMILY_TED_CATALOG,
  buildFamilyInviteUrl,
  getFamilyPoemById,
  getFamilyTedById,
  parseFamilyInviteSearch,
  sanitizeInviteText,
  validateFamilyQuickRegistration,
} from "./familyPortalEngine.ts";

test("buildFamilyInviteUrl & parseFamilyInviteSearch round-trip invite metadata safely", () => {
  const url = buildFamilyInviteUrl(
    {
      tipo: "poema",
      tedId: "waldinger-good-life",
      poemId: "poema-aula-01-familia",
      fromName: "Marina Oliveira",
      toName: "Família Oliveira",
      lessonTitle: "Aula 01 · As Grandes Mentiras Sobre Ser Feliz",
      giftTitle: "Poema Ilustrado da Aula 1",
      offerorName: "Escola Horizonte",
    },
    "https://minhafelicidade.org.br/",
  );

  assert.ok(url.startsWith("https://minhafelicidade.org.br/familia/convite?"));
  const parsedUrl = new URL(url);
  const parsed = parseFamilyInviteSearch(parsedUrl.search);

  assert.equal(parsed.tipo, "poema");
  assert.equal(parsed.tedId, "waldinger-good-life");
  assert.equal(parsed.poemId, "poema-aula-01-familia");
  assert.equal(parsed.fromName, "Marina Oliveira");
  assert.equal(parsed.toName, "Família Oliveira");
  assert.equal(parsed.offerorName, "Escola Horizonte");
});

test("sanitizeInviteText strips control characters and clamps length", () => {
  const dirty = "Ana\u0000\u0007   Clara\n\tSilva";
  assert.equal(sanitizeInviteText(dirty, 15), "Ana ClaraSilva".slice(0, 15));
  assert.equal(sanitizeInviteText(null), "");
});

test("getFamilyTedById and getFamilyPoemById fall back gracefully to primary catalog items", () => {
  const waldinger = getFamilyTedById("Robert Waldinger");
  assert.equal(waldinger.id, "waldinger-good-life");
  assert.equal(getFamilyTedById("unknown-id").id, FAMILY_TED_CATALOG[0].id);

  const profPoem = getFamilyPoemById("poema-gratidao-professor");
  assert.equal(profPoem.id, "poema-gratidao-professor");
  assert.equal(getFamilyPoemById("inexistente").id, FAMILY_POEM_LESSON_LINKS[0].id);
});

test("validateFamilyQuickRegistration enforces name, valid email, and both LGPD consents", () => {
  assert.equal(
    validateFamilyQuickRegistration({
      displayName: "A",
      email: "mae@exemplo.org",
      lgpdConsentAccepted: true,
      lgpdArt14Aware: true,
    }).ok,
    false,
  );

  assert.equal(
    validateFamilyQuickRegistration({
      displayName: "Carla Mendes",
      email: "email-invalido",
      lgpdConsentAccepted: true,
      lgpdArt14Aware: true,
    }).ok,
    false,
  );

  assert.equal(
    validateFamilyQuickRegistration({
      displayName: "Carla Mendes",
      email: "carla@exemplo.org",
      lgpdConsentAccepted: true,
      lgpdArt14Aware: false,
    }).ok,
    false,
  );

  assert.equal(
    validateFamilyQuickRegistration({
      displayName: "Carla Mendes",
      email: "carla@exemplo.org",
      lgpdConsentAccepted: true,
      lgpdArt14Aware: true,
    }).ok,
    true,
  );
});
