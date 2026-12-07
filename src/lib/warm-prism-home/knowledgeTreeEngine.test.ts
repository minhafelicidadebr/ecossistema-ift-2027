import { test } from "vitest";
import assert from "node:assert/strict";
import {
  AUDIENCE_DOORS,
  DUAL_KINETIC_EVIDENCE,
  FPT_LOGO_PETALS,
  SUBTLE_INSTITUTE_SERVICES,
  UNIVERSAL_MODULE_1_FOUNDATION,
  VERIFIED_FPT_PROOF_METRICS,
  evaluateNeuroMicroPractice,
  getDualKineticEvidenceTracks,
  parseAudienceQueryParam,
  resolveAudienceRecommendation,
  type AudienceId,
} from "./knowledgeTreeEngine";

test("uses the exact 5 official Instituto Felicidade para Todos logo petal HEX codes", () => {
  assert.equal(FPT_LOGO_PETALS.magenta.hex, "#D71765");
  assert.equal(FPT_LOGO_PETALS.cyan.hex, "#00C2CB");
  assert.equal(FPT_LOGO_PETALS.sun.hex, "#FFBD0C");
  assert.equal(FPT_LOGO_PETALS.green.hex, "#4EAD2B");
  assert.equal(FPT_LOGO_PETALS.amber.hex, "#FEA917");
});

test("exposes all 6 Touch Knowledge Tree doors requested for democratization", () => {
  const ids = AUDIENCE_DOORS.map((d) => d.id);
  assert.deepEqual(ids, [
    "cidadao",
    "escolas",
    "empresas",
    "governo",
    "comunidades",
    "oscs",
  ]);
});

test("universal Module 1 foundation is injected as first recommendation for EVERY audience and sub-triage", () => {
  for (const door of AUDIENCE_DOORS) {
    for (const triage of door.subTriages) {
      const resolved = resolveAudienceRecommendation(door.id, triage.id);
      assert.equal(resolved.recommendations[0].id, UNIVERSAL_MODULE_1_FOUNDATION.id);
      assert.equal(resolved.recommendations[0].route, "/ciencia-da-felicidade");
      assert.ok(
        resolved.recommendations.length >= 3,
        `${door.id}/${triage.id} must pair Module 1 with at least 2 specialized free tools`,
      );
    }
  }
});

test("citizen sub-triage separates Jovem/Adolescente from Pai/Mae/Adulto accurately", () => {
  const youth = resolveAudienceRecommendation("cidadao", "jovem");
  const adult = resolveAudienceRecommendation("cidadao", "familia-adulto");

  assert.equal(youth.subTriage.id, "jovem");
  assert.ok(
    youth.recommendations.some((r) => r.route === "/ciencia-do-bem-estar"),
    "Youth sub-triage must recommend Ciência do Bem-Estar para Jovens",
  );

  assert.equal(adult.subTriage.id, "familia-adulto");
  assert.ok(
    adult.recommendations.some((r) => r.route === "/perma"),
    "Adult/family sub-triage must recommend Diagnóstico PERMA+V",
  );
  assert.match(adult.subTriage.highlightQuote?.attribution ?? "", /Harvard/i);
});

test("enterprise triage highlights NR-1 legal compliance, NR-28 fines and AI facilitation", () => {
  const nr1 = resolveAudienceRecommendation("empresas", "nr1-conformidade");
  assert.ok(nr1.subTriage.highlightQuote);
  assert.match(nr1.subTriage.highlightQuote.quote, /NR-1/);
  assert.match(nr1.subTriage.highlightQuote.quote, /NR-28/);
  assert.match(nr1.subTriage.highlightQuote.quote, /IA/);
  assert.ok(nr1.recommendations.some((r) => r.route === "/playbook-nr1"));
});

test("government recommendation bundles Cidades Felizes, schools and NR-1 for local businesses", () => {
  const gov = resolveAudienceRecommendation("governo", "prefeitura-rede");
  const combinedText = [
    gov.subTriage.alegriaOpening,
    ...gov.recommendations.map((r) => `${r.title} ${r.summary}`),
  ].join(" ");

  assert.match(combinedText, /Cidades Felizes/i);
  assert.match(combinedText, /Escolas/i);
  assert.match(combinedText, /NR-1/i);
  assert.ok(gov.recommendations.some((r) => r.route === "/brasilia"));
  assert.ok(gov.recommendations.some((r) => r.route === "/cidade-feliz-studio"));
});

test("neurolearning 45-second micro-exercise evaluates deterministically for every audience", () => {
  for (const door of AUDIENCE_DOORS) {
    assert.equal(door.neuroExercise.options.length, 3);
    for (const option of door.neuroExercise.options) {
      const result = evaluateNeuroMicroPractice(door.id, option.id);
      assert.ok(result);
      assert.equal(result.id, option.id);
      assert.ok(result.neuroscienceInsight.length > 20);
      assert.ok(result.microPractice60s.length > 20);
      assert.ok(result.recommendedRoute.startsWith("/"));
    }
    assert.equal(evaluateNeuroMicroPractice(door.id, "non-existent"), null);
  }
});

test("dual kinetic evidence tracks contain verified costs and quoted scientific benefits including Harvard", () => {
  const tracks = getDualKineticEvidenceTracks();
  assert.ok(tracks.custos.length >= 4);
  assert.ok(tracks.beneficios.length >= 5);

  const hasHarvard = tracks.beneficios.some(
    (item) => /Harvard/i.test(item.lead) && item.isQuote === true,
  );
  assert.equal(hasHarvard, true, "Benefits track must include quoted Harvard longevity insight");

  // Brand guardrail: never claim official affiliation/certification with Yale or Coursera
  const allCopy = JSON.stringify({
    AUDIENCE_DOORS,
    DUAL_KINETIC_EVIDENCE,
    SUBTLE_INSTITUTE_SERVICES,
    VERIFIED_FPT_PROOF_METRICS,
  });
  assert.doesNotMatch(allCopy, /curso oficial de Yale|parceria oficial com Yale|certificado por Yale/i);
});

test("query param parser supports deep links and ?autostart=1 safely", () => {
  assert.equal(parseAudienceQueryParam("?perfil=empresas"), "empresas");
  assert.equal(parseAudienceQueryParam("?perfil=GOVERNO"), "governo");
  assert.equal(parseAudienceQueryParam("?autostart=1"), "cidadao");
  assert.equal(parseAudienceQueryParam("?perfil=invalido"), null);
  assert.equal(parseAudienceQueryParam(""), null);

  const fallback = resolveAudienceRecommendation("invalido" as AudienceId);
  assert.equal(fallback.door.id, "cidadao");
});

test("Hero Solar Motion Showcase maps 1-to-1 to all 6 audience doors with clean public copy", async () => {
  const { HERO_SOLAR_SLIDES } = await import("./heroShowcaseData");
  // Slide de abertura institucional (sem porta de público) + 1 slide por porta.
  assert.equal(HERO_SOLAR_SLIDES.length, AUDIENCE_DOORS.length + 1);
  assert.equal(HERO_SOLAR_SLIDES[0].audienceId, null);
  assert.deepEqual(
    HERO_SOLAR_SLIDES.slice(1).map((s) => s.audienceId),
    AUDIENCE_DOORS.map((d) => d.id),
  );
  for (const slide of HERO_SOLAR_SLIDES) {
    assert.ok(slide.solutionTitle.length >= 12);
    assert.ok(slide.valueHook.length >= 20);
    assert.ok(slide.scriptNarration.length >= 30);
    assert.equal(slide.highlights.length, 3);
    assert.ok(slide.durationMs >= 4000);
  }

  const publicCopy = JSON.stringify({ HERO_SOLAR_SLIDES, AUDIENCE_DOORS, UNIVERSAL_MODULE_1_FOUNDATION });
  assert.doesNotMatch(publicCopy, /Árvore de Conhecimento|neuroaprendizagem|Tree of Thoughts/i);
  assert.doesNotMatch(publicCopy, /curso oficial de Yale|parceria oficial com Yale|certificado por Yale/i);
});

