import { test } from "vitest";
import assert from "node:assert/strict";
import {
  BRASILIA_RAS,
  BRASILIA_SECTORS,
  FPT_METHOD_STAGES,
  MARKETPLACE_OFFERINGS,
  MEASUREMENT_TOOLS,
  NORMS_ALIGNMENT_MATRIX,
  SOLUTION_BANK_ITEMS,
  buildImplementationGuide,
  filterMarketplaceOfferings,
  filterRasByQuery,
  filterSolutionBank,
  getRaById,
  getSectorById,
  validateBrasiliaLeadInput,
} from "./brasiliaData";
import {
  CAMPAIGN_CHANNEL_OPTIONS,
  buildSectorNeuromarketingNarrative,
} from "./neuromarketingCopySkill";
import {
  getPersonaKnowledgeBlueprint,
  parseCitizenAgeTrack,
  resolvePersonaKey,
} from "./brasiliaKnowledgeEngine";

test("includes all 35 official Regiões Administrativas of Brasília-DF with unique IDs", () => {
  assert.equal(BRASILIA_RAS.length, 35);
  const ids = new Set(BRASILIA_RAS.map((r) => r.id));
  assert.equal(ids.size, 35);
  assert.equal(BRASILIA_RAS[0].name, "Plano Piloto");
  assert.equal(BRASILIA_RAS[0].romanCode, "RA I");
  assert.equal(BRASILIA_RAS[34].name, "Água Quente");
  assert.equal(BRASILIA_RAS[34].romanCode, "RA XXXV");
});

test("filterRasByQuery handles accents, roman codes, and macro-regions", () => {
  const aguas = filterRasByQuery("aguas claras");
  assert.ok(aguas.some((ra) => ra.id === "aguas-claras"));

  const byRoman = filterRasByQuery("RA IX");
  assert.ok(byRoman.some((ra) => ra.id === "ceilandia"));

  const all = filterRasByQuery("   ");
  assert.equal(all.length, 35);
});

test("covers all 6 societal sectors, 5 measurement tools (including 24 Personal Strengths), and 4 FPT stages", () => {
  assert.equal(BRASILIA_SECTORS.length, 6);
  assert.equal(MEASUREMENT_TOOLS.length, 5);
  assert.equal(FPT_METHOD_STAGES.length, 4);

  const stageIds = FPT_METHOD_STAGES.map((s) => s.id);
  assert.deepEqual(stageIds, ["mensurar", "educar", "transformar", "evoluir"]);

  const toolIds = MEASUREMENT_TOOLS.map((t) => t.id);
  assert.deepEqual(toolIds, [
    "fib-cidades",
    "fib-t",
    "copsoq-vitalos",
    "diagnostico-bem-estar",
    "forcas-pessoais",
  ]);
});

test("norms matrix explicitly covers ISO 37120/37122/37123, ISO 45003, ISO 26000, BNCC, NR-1, and ODS", () => {
  const joined = NORMS_ALIGNMENT_MATRIX.map((n) => `${n.standardCode} ${n.title}`).join(" ");
  assert.match(joined, /37120/);
  assert.match(joined, /37122/);
  assert.match(joined, /37123/);
  assert.match(joined, /45003/);
  assert.match(joined, /26000/);
  assert.match(joined, /BNCC/);
  assert.match(joined, /NR-1/);
  assert.match(joined, /ODS/);
});

test("KM-Engine 2.0 resolves all 7 specialized personas cleanly", () => {
  assert.equal(resolvePersonaKey("cidadao", "jovem"), "cidadao-jovem");
  assert.equal(resolvePersonaKey("cidadao", "adulto"), "cidadao-adulto");
  assert.equal(resolvePersonaKey("educacao", "jovem"), "educacao");
  assert.equal(resolvePersonaKey("empresas", "adulto"), "empresas");
  assert.equal(resolvePersonaKey("saude", "adulto"), "saude");
  assert.equal(resolvePersonaKey("governo", "adulto"), "governo");
  assert.equal(resolvePersonaKey("sociedade-civil", "adulto"), "sociedade-civil");
  assert.equal(parseCitizenAgeTrack("jovem"), "jovem");
  assert.equal(parseCitizenAgeTrack("anything"), "adulto");
});

test("ZERO-LEAKAGE GUARANTEE: cidadao-jovem and cidadao-adulto never leak NR-1, COPSOQ, PGR, FIB-T, ISO, PERMA+V, or raw VIA", () => {
  const forbiddenPatterns = [
    /\bNR-1\b/i,
    /\bCOPSOQ/i,
    /\bGRO\/PGR\b/i,
    /\bPGR\b/i,
    /\bFIB-T\b/i,
    /\bISO\s*(37120|45003|26000)\b/i,
    /\bPERMA\+V\b/i,
    /\bPERMA\b/i,
    /\bVIA\b/,
  ];

  for (const track of ["jovem", "adulto"] as const) {
    const bp = getPersonaKnowledgeBlueprint("cidadao", track, "aguas-claras");
    const narrative = buildSectorNeuromarketingNarrative("cidadao", "aguas-claras", track);
    const guide = buildImplementationGuide("cidadao", "aguas-claras", track);
    const visibleTools = MEASUREMENT_TOOLS.filter((t) =>
      bp.allowedMeasurementToolIds.includes(t.id),
    );
    const visibleSolutions = filterSolutionBank({
      category: "todos",
      searchQuery: "",
      sectorFilter: "cidadao",
    });
    const visibleMarket = filterMarketplaceOfferings({
      category: "todos",
      sectorFilter: "cidadao",
    });

    assert.equal(bp.allowedNormIds.length, 0);
    assert.deepEqual(bp.allowedMeasurementToolIds, [
      "diagnostico-bem-estar",
      "forcas-pessoais",
    ]);
    assert.equal(bp.section2Mode, "personal-journey");
    assert.ok(bp.personalJourneySteps.length === 3);
    assert.ok(bp.raEcosystemPulse !== null);

    // Strip forbiddenTerms metadata before scanning visible user-facing text
    const { forbiddenTerms: _ignored, ...bpVisible } = bp;
    const corpus = JSON.stringify({
      bpVisible,
      narrative,
      guide,
      visibleTools,
      visibleSolutions,
      visibleMarket,
    });

    for (const pattern of forbiddenPatterns) {
      assert.equal(
        pattern.test(corpus),
        false,
        `Forbidden jargon ${pattern} leaked into cidadao-${track} surface`,
      );
    }
  }
});

test("Citizen age-track routing sends Youth to Yale 5 Modules (/ciencia-do-bem-estar) and Adults to Module 1 (/ciencia-da-felicidade/curso)", () => {
  const youthBp = getPersonaKnowledgeBlueprint("cidadao", "jovem", "plano-piloto");
  const youthNarrative = buildSectorNeuromarketingNarrative("cidadao", "plano-piloto", "jovem");
  assert.equal(youthNarrative.primaryCtaRoute, "/ciencia-do-bem-estar");
  assert.equal(youthNarrative.secondaryCtaRoute, "/strengths");
  assert.equal(youthBp.educarHighlights[0].route, "/ciencia-do-bem-estar");

  const adultBp = getPersonaKnowledgeBlueprint("cidadao", "adulto", "plano-piloto");
  const adultNarrative = buildSectorNeuromarketingNarrative("cidadao", "plano-piloto", "adulto");
  assert.equal(adultNarrative.primaryCtaRoute, "/ciencia-da-felicidade/curso");
  assert.equal(adultNarrative.secondaryCtaRoute, "/strengths");
  assert.equal(adultBp.educarHighlights[0].route, "/ciencia-da-felicidade/curso");
});

test("Citizen RA Ecosystem Pulse announces territorial FIB survey and local companies/schools without inventing fake RA numbers", () => {
  const bp = getPersonaKnowledgeBlueprint("cidadao", "adulto", "aguas-claras");
  assert.ok(bp.raEcosystemPulse);
  assert.equal(bp.raEcosystemPulse.raName, "Águas Claras");
  assert.match(bp.raEcosystemPulse.surveyAnnouncementTitle, /FIB/i);
  assert.match(bp.raEcosystemPulse.ecosystemPresenceTitle, /Empresas, escolas/i);
  assert.match(bp.raEcosystemPulse.localSpacesList, /Parque Ecológico de Águas Claras/);
  assert.match(bp.raEcosystemPulse.verifiedReachCaption, /Fase 1/);
});

test("Empresas, Governo, Educação, Saúde, and Sociedade Civil receive strictly scoped measurement tools and norms", () => {
  const emp = getPersonaKnowledgeBlueprint("empresas", "adulto", "sia");
  assert.deepEqual(emp.allowedMeasurementToolIds, ["fib-t", "copsoq-vitalos"]);
  assert.equal(emp.section2Mode, "corporate-nr1");
  assert.ok(emp.allowedNormIds.includes("iso-45003-nr1"));
  assert.ok(!emp.allowedNormIds.includes("bncc-10"));

  const gov = getPersonaKnowledgeBlueprint("governo", "adulto", "plano-piloto");
  assert.deepEqual(gov.allowedMeasurementToolIds, ["fib-cidades", "fib-t"]);
  assert.equal(gov.section2Mode, "civic-observatory");
  assert.equal(gov.section2Copy.showNineFibDomains, true);
  assert.ok(gov.allowedNormIds.includes("iso-37120"));

  const edu = getPersonaKnowledgeBlueprint("educacao", "adulto", "taguatinga");
  assert.deepEqual(edu.allowedMeasurementToolIds, ["diagnostico-bem-estar", "forcas-pessoais"]);
  assert.equal(edu.section2Mode, "school-bncc");
  assert.ok(edu.allowedNormIds.includes("bncc-10"));
  assert.ok(!edu.allowedNormIds.includes("iso-45003-nr1"));

  const sau = getPersonaKnowledgeBlueprint("saude", "adulto", "gama");
  assert.deepEqual(sau.allowedMeasurementToolIds, ["copsoq-vitalos", "fib-t"]);
  assert.equal(sau.section2Mode, "health-prevention");
  assert.ok(sau.section2Copy.clinicalFrontierNotice?.includes("CVV 188"));

  const soc = getPersonaKnowledgeBlueprint("sociedade-civil", "adulto", "ceilandia");
  assert.deepEqual(soc.allowedMeasurementToolIds, ["fib-cidades", "diagnostico-bem-estar"]);
  assert.equal(soc.section2Mode, "social-impact");
  assert.ok(soc.allowedNormIds.includes("ods-fib"));
});

test("buildImplementationGuide personalizes 30/60/90 days for every sector and age track with PAA v4.0 disclaimer", () => {
  for (const sector of BRASILIA_SECTORS) {
    const guide = buildImplementationGuide(sector.id, "aguas-claras");
    assert.equal(guide.steps.length, 3);
    assert.deepEqual(
      guide.steps.map((s) => s.phase),
      ["30 dias", "60 dias", "90 dias"],
    );
    assert.ok(guide.summaryHeadline.includes("Águas Claras"));
    assert.ok(guide.summaryHeadline.includes("RA XX"));
    assert.ok(guide.paaDisclaimer.includes("PAA v4.0"));
    for (const step of guide.steps) {
      assert.ok(step.concreteActions.length >= 3);
    }
  }

  const youthGuide = buildImplementationGuide("cidadao", "guara", "jovem");
  assert.match(youthGuide.summaryHeadline, /Jovens e Estudantes/);
  assert.match(youthGuide.steps[1].headline, /Ciência do Bem-Estar para Jovens/);
});

test("neuromarketing copy skill generates complete conversion narratives for all 7 personas × any RA", () => {
  assert.equal(CAMPAIGN_CHANNEL_OPTIONS.length, 4);

  const youthNarrative = buildSectorNeuromarketingNarrative("cidadao", "taguatinga", "jovem");
  assert.equal(youthNarrative.ageTrack, "jovem");
  assert.equal(youthNarrative.valueEquation.length, 4);
  assert.equal(youthNarrative.neuroQuestions.length, 3);
  assert.equal(youthNarrative.objectionBusters.length, 3);

  for (const sector of BRASILIA_SECTORS) {
    const narrative = buildSectorNeuromarketingNarrative(sector.id, "taguatinga", "adulto");
    assert.equal(narrative.sectorId, sector.id);
    assert.equal(narrative.raId, "taguatinga");
    if (sector.id !== "cidadao") {
      assert.ok(narrative.heroHeadline.includes("Taguatinga"));
    }
    assert.equal(narrative.valueEquation.length, 4);
    assert.equal(narrative.neuroQuestions.length, 3);
    assert.equal(narrative.objectionBusters.length, 3);
    assert.ok(narrative.methodBridges.mensurar.headline.length > 12);
    assert.ok(narrative.methodBridges.educar.headline.length > 12);
    assert.ok(narrative.methodBridges.transformar.headline.length > 12);
    assert.ok(narrative.methodBridges.evoluir.headline.length > 12);
    assert.ok(narrative.closingConversionBanner.primaryActionLabel.length > 8);
  }
});

test("solution bank and marketplace filters accurately narrow items by category, sector, and search query", () => {
  assert.ok(SOLUTION_BANK_ITEMS.length >= 10);
  assert.ok(MARKETPLACE_OFFERINGS.length >= 10);

  const nr1Solutions = filterSolutionBank({
    category: "trabalho-nr1",
    searchQuery: "",
    sectorFilter: "empresas",
  });
  assert.ok(nr1Solutions.length >= 2);
  assert.ok(nr1Solutions.every((s) => s.category === "trabalho-nr1"));

  const vitalosSearch = filterMarketplaceOfferings({
    category: "todos",
    searchQuery: "VitalOS",
  });
  assert.ok(vitalosSearch.some((m) => m.id === "mkt-vitalos-nr1"));
});

test("lead validation blocks empty/invalid fields and accepts valid Brasília-DF adhesion input", () => {
  assert.equal(
    validateBrasiliaLeadInput({
      name: "A",
      email: "gestor@df.gov.br",
      sectorId: "governo",
      raId: "plano-piloto",
      interestType: "triagem",
    }).valid,
    false,
  );

  assert.equal(
    validateBrasiliaLeadInput({
      name: "Marina Silveira",
      email: "email-invalido",
      sectorId: "educacao",
      raId: "plano-piloto",
      interestType: "triagem",
    }).valid,
    false,
  );

  assert.equal(
    validateBrasiliaLeadInput({
      name: "Marina Silveira",
      email: "marina@escola.df.gov.br",
      sectorId: "educacao",
      raId: "guara",
      interestType: "triagem",
    }).valid,
    true,
  );

  assert.equal(getSectorById("inexistente").id, "cidadao");
  assert.equal(getRaById("inexistente").id, "plano-piloto");
});

test("Terminology hygiene & pedagogical routing: zero 'White-Label' in user copy, pedagogical overview before dashboard, and school-first Game da Felicidade", () => {
  for (const sector of BRASILIA_SECTORS) {
    const bp = getPersonaKnowledgeBlueprint(sector.id, "adulto", "plano-piloto");
    const narrative = buildSectorNeuromarketingNarrative(sector.id, "plano-piloto", "adulto");
    const guide = buildImplementationGuide(sector.id, "plano-piloto", "adulto");

    // Strip internal IDs so we check strictly user-facing copy
    const userFacingCorpus = JSON.stringify({
      sectorSummary: sector.summary,
      sectorRoutes: sector.featuredAppRoutes.map((r) => `${r.title} ${r.subtitle}`),
      narrative,
      guide,
      bpMethod: `${bp.methodSectionTitle} ${bp.methodSectionSubtitle}`,
      bpHeroCue: bp.heroEmpathicCue,
      bpEducar: bp.educarHighlights.map((h) => `${h.badge} ${h.title} ${h.subtitle}`),
      bpTransformar: bp.transformarCards.map((c) => `${c.eyebrow} ${c.title} ${c.description} ${c.ctaLabel}`),
    });

    assert.equal(
      /white-label/i.test(userFacingCorpus),
      false,
      `User-facing copy for ${sector.id} must use 'Portal com a Sua Marca' instead of 'White-Label'`,
    );
  }

  const mktCorpus = MARKETPLACE_OFFERINGS.map(
    (m) => `${m.title} ${m.outcomeSummary} ${m.ctaLabel}`,
  ).join(" ");
  assert.equal(/white-label/i.test(mktCorpus), false);
  assert.match(mktCorpus, /Portal com a Sua Marca/);

  const diagTool = MEASUREMENT_TOOLS.find((t) => t.id === "diagnostico-bem-estar");
  assert.equal(diagTool?.route, "/ciencia-da-felicidade/curso");

  const gameOffering = MARKETPLACE_OFFERINGS.find((m) => m.id === "mkt-game-felicidade");
  assert.ok(gameOffering);
  assert.match(gameOffering.accessModel, /Adesão institucional/i);
  assert.equal(gameOffering.route, "/escolas");
});
