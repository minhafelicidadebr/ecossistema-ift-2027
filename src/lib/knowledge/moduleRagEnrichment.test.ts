import { describe, it } from "vitest";
import assert from "node:assert/strict";
import {
  ACADEMIC_OPEN_RESOURCES,
  TIER1_ACADEMIC_EXPANSION,
  LEARNING_SCIENCE_TECHNIQUES,
} from "./tier1AcademicExpansion.ts";
import {
  computeNextSm2Review,
  createInitialSm2State,
  getCausalStageLabelPtBr,
  getModuleRagEnrichment,
} from "./moduleRagEnrichment.ts";
import {
  ALEGRIA_SPECIALIST_SKILLS,
  detectActiveSpecialistSkills,
  getKnowledgeCorpusStats,
  retrieveGroundedContext,
} from "./hybridRagEngine.ts";
import {
  buildStreamSystemPrompt,
  buildStructuredSystemPrompt,
  resolveRouteSkill,
} from "../../../server/alegria-skills.ts";

const ALL_35_MODULES: readonly string[] = [
  "m1-1", "m1-2", "m1-3", "m1-4", "m1-5",
  "m2-1", "m2-2", "m2-3", "m2-4", "m2-5",
  "m3-1", "m3-2", "m3-3", "m3-4", "m3-5",
  "m4-1", "m4-2", "m4-3", "m4-4", "m4-5",
  "m5-1", "m5-2", "m5-3", "m5-4", "m5-5",
  "m6-1", "m6-2", "m6-3", "m6-4", "m6-5",
  "m7-1", "m7-2", "m7-3", "m7-4", "m7-5",
];

describe("RAG v4.0 Expansion — 28 Tier-1 Articles + 21 Open Academic Resources", () => {
  it("contém exatamente 28 artigos Tier-1 (4 por eixo) e 21 plataformas acadêmicas abertas (3 por eixo)", () => {
    assert.equal(TIER1_ACADEMIC_EXPANSION.length, 28);
    assert.equal(ACADEMIC_OPEN_RESOURCES.length, 21);
    assert.equal(LEARNING_SCIENCE_TECHNIQUES.length, 6);

    for (let axis = 1; axis <= 7; axis += 1) {
      const axisTier1 = TIER1_ACADEMIC_EXPANSION.filter((r) =>
        r.axisNumbers.includes(axis)
      );
      const axisOpen = ACADEMIC_OPEN_RESOURCES.filter((r) =>
        r.axisNumbers.includes(axis)
      );
      assert.ok(axisTier1.length >= 4, `Eixo ${axis} deve ter >= 4 artigos Tier-1`);
      assert.ok(axisOpen.length >= 3, `Eixo ${axis} deve ter >= 3 recursos abertos`);
    }

    let n1n2Count = 0;
    for (const ev of TIER1_ACADEMIC_EXPANSION) {
      assert.ok(
        ev.evidenceLevel === "N1" ||
          ev.evidenceLevel === "N2" ||
          ev.evidenceLevel === "N3"
      );
      if (ev.evidenceLevel === "N1" || ev.evidenceLevel === "N2") {
        n1n2Count += 1;
      }
      assert.match(ev.officialUrl, /^https:\/\//);
      assert.ok(getCausalStageLabelPtBr(ev.causalStage).length > 5);
    }
    assert.ok(n1n2Count >= 22, `Esperado >= 22 artigos N1/N2, encontrado ${n1n2Count}`);

    for (const res of ACADEMIC_OPEN_RESOURCES) {
      assert.match(res.officialUrl, /^https:\/\//);
      assert.ok(res.institution.trim().length > 0);
    }
  });

  it("enriquece deterministicamente todos os 35 módulos (m1-1..m7-5) com evidências, recursos, flashcards RAG e starters neuro", () => {
    for (const moduleId of ALL_35_MODULES) {
      const enriched = getModuleRagEnrichment(moduleId);
      assert.equal(enriched.moduleId, moduleId);
      assert.ok(enriched.evidences.length >= 4, `${moduleId} precisa de >= 4 evidências`);
      assert.ok(
        enriched.academicResources.length >= 3,
        `${moduleId} precisa de >= 3 recursos acadêmicos`
      );
      assert.ok(enriched.tedTalks.length >= 1, `${moduleId} precisa de >= 1 TED`);
      assert.equal(enriched.ragFlashcards.length, 3, `${moduleId} deve gerar 3 cards RAG`);
      assert.equal(
        enriched.neuroPromptStarters.length,
        3,
        `${moduleId} deve gerar 3 starters de Neuroaprendizagem`
      );
      assert.ok(enriched.paaModuleGuardrail.length > 20);
    }

    const m7 = getModuleRagEnrichment("m7-1");
    assert.ok(m7.whrHighlights.length >= 3);
  });
});

describe("Motor SM-2 de Repetição Espaçada", () => {
  it("calcula intervalos crescentes em 'good'/'easy', reinicia em 'again' e respeita piso EF >= 1.3", () => {
    const init = createInitialSm2State("card-1");
    assert.equal(init.easeFactor, 2.5);
    assert.equal(init.repetitions, 0);

    const r1 = computeNextSm2Review(init, "card-1", "good");
    assert.equal(r1.repetitions, 1);
    assert.equal(r1.intervalDays, 2);

    const r2 = computeNextSm2Review(r1, "card-1", "good");
    assert.equal(r2.repetitions, 2);
    assert.equal(r2.intervalDays, 5);

    const r3 = computeNextSm2Review(r2, "card-1", "easy");
    assert.equal(r3.repetitions, 3);
    assert.ok(r3.intervalDays > r2.intervalDays);

    let lapsed = r3;
    for (let i = 0; i < 10; i += 1) {
      lapsed = computeNextSm2Review(lapsed, "card-1", "again");
    }
    assert.equal(lapsed.repetitions, 0);
    assert.equal(lapsed.intervalDays, 0);
    assert.equal(lapsed.nextReviewLabelPtBr, "Rever nesta sessão");
    assert.ok(lapsed.easeFactor >= 1.3);
  });
});

describe("AlegrIA 10 Specialist Skills & Neuroaprendizagem", () => {
  it("expõe 10 Specialist Skills e pelo menos 203 itens auditados no corpus RAG v4.0", () => {
    assert.equal(ALEGRIA_SPECIALIST_SKILLS.length, 10);
    const stats = getKnowledgeCorpusStats();
    assert.equal(stats.totals.specialistSkills, 10);
    assert.equal(stats.totals.tier1AcademicExpansion, 28);
    assert.equal(stats.totals.academicOpenResources, 21);
    // O corpus cresce com novas fontes; a soma exata por camada é conferida em
    // hybrid-rag-paa.test.ts. Aqui garantimos só que nada foi perdido.
    assert.ok(stats.totals.indexedTotal >= 203);
  });

  it("aciona as 4 novas skills de neuroaprendizagem e o modo socrático no servidor", () => {
    assert.ok(
      detectActiveSpecialistSkills(
        "Faça um teste de recuperação ativa e flashcard para me testar"
      ).includes("neuro_retrieval_coach")
    );
    assert.ok(
      detectActiveSpecialistSkills(
        "Me guie no modo socrático sem dar a resposta pronta"
      ).includes("socratic_scaffolder")
    );
    assert.ok(
      detectActiveSpecialistSkills(
        "Estou sobrecarregado, simplifique passo a passo"
      ).includes("cognitive_load_balancer")
    );
    assert.ok(
      detectActiveSpecialistSkills(
        "Quero aplicar na prática com revisão espaçada e intercalação entre eixos"
      ).includes("spaced_metacognitive_transfer")
    );

    const oswaldCtx = retrieveGroundedContext({
      query: "O estudo de Oswald diz que felicidade aumenta produtividade em 31%?",
    });
    assert.match(oswaldCtx.mandatoryPaaNotes.join(" "), /Bellet, De Neve & Ward/i);

    const eixo2Skill = resolveRouteSkill("/ciencia-da-felicidade/eixo-2");
    const socraticPrompt = buildStructuredSystemPrompt(
      eixo2Skill,
      "pagina",
      "Me guie no modo socrático sobre a relação entre renda e felicidade",
      "/ciencia-da-felicidade/eixo-2",
      "socratico"
    );
    assert.match(socraticPrompt, /PROFUNDIDADE SOCRÁTICA/i);
    assert.match(socraticPrompt, /PROTOCOLO NEUROAPRENDIZAGEM/i);

    const streamSocratic = buildStreamSystemPrompt(
      eixo2Skill,
      "Eixo 2",
      "Me guie no modo socrático sobre a relação entre renda e felicidade",
      "/ciencia-da-felicidade/eixo-2",
      "socratico"
    );
    assert.match(streamSocratic, /Modo SOCRÁTICO/i);
    assert.match(streamSocratic, /MÉTODO DE NEUROAPRENDIZAGEM/i);
  });
});
