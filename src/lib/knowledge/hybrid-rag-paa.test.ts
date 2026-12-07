import { describe, expect, it } from "vitest";
import {
  ALEGRIA_SPECIALIST_SKILLS,
  CANONICAL_EVIDENCE_RECORDS,
  CURATED_TED_CATALOG,
  DRIVER_DOMAINS_AUTHORIAL,
  KNOWLEDGE_GOVERNANCE_MANIFEST,
  LEGAL_RIGHTS_ANCHORS,
  TRANSFER_ACTIONS_A01_A08,
  YOUTH_MICRO_PRACTICES,
  detectActiveSpecialistSkills,
  extractAxisNumberFromPath,
  getKnowledgeCorpusStats,
  retrieveGroundedContext,
  searchCanonicalKnowledge,
} from "@/lib/knowledge";
import { generateConciergeReply } from "@/lib/alegria-concierge-engine";
import {
  buildStreamSystemPrompt,
  buildStructuredSystemPrompt,
  buildVerifiedFallbackReply,
  isCrisisMessage,
  resolveRouteSkill,
} from "../../../server/alegria-skills";

describe("Onda 1 · Registro Canônico PAA v2.0 & Governança de Fontes", () => {
  it("mantém os 45 TED Talks auditados (TED-001..TED-045) com URLs PT-BR oficiais e nível N4", () => {
    expect(CURATED_TED_CATALOG).toHaveLength(45);
    const ids = new Set(CURATED_TED_CATALOG.map((t) => t.id));
    expect(ids.size).toBe(45);
    expect(CURATED_TED_CATALOG[0].id).toBe("TED-001");
    expect(CURATED_TED_CATALOG[44].id).toBe("TED-045");

    let tedCount = 0;
    let youtubeCount = 0;
    for (const talk of CURATED_TED_CATALOG) {
      expect(talk.evidenceLevel).toBe("N4");
      expect(talk.paaVerified).toBe(true);
      expect(talk.thumbnailUrl).toMatch(/^https:\/\//);
      if (talk.videoProvider === "youtube") {
        youtubeCount += 1;
        expect(talk.directUrl).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=/);
        expect(talk.embedUrlPtBr).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\//);
      } else {
        tedCount += 1;
        expect(talk.directUrl).toMatch(/^https:\/\/www\.ted\.com\/talks\//);
        expect(talk.embedUrlPtBr).toMatch(/^https:\/\/embed\.ted\.com\/talks\/lang\/pt-br\//);
      }
    }
    expect(tedCount).toBe(43);
    expect(youtubeCount).toBe(2);

    const jill = CURATED_TED_CATALOG.find((t) => t.id === "TED-006");
    const kahneman = CURATED_TED_CATALOG.find((t) => t.id === "TED-012");
    const achor = CURATED_TED_CATALOG.find((t) => t.id === "TED-044");
    expect(jill?.paaCautionNote).toMatch(/neuromito|hemisf/i);
    expect(kahneman?.paaCautionNote).toMatch(/2023|Killingsworth/i);
    expect(achor?.paaCautionNote).toMatch(/Bellet|13%|ret[oó]ric/i);
  });

  it("mantém 36 micro-práticas PERMA+V revisadas (6 por pilar) sem erros editoriais", () => {
    expect(YOUTH_MICRO_PRACTICES).toHaveLength(36);
    const byPillar: Record<string, number> = {};
    for (const practice of YOUTH_MICRO_PRACTICES) {
      byPillar[practice.pillar] = (byPillar[practice.pillar] ?? 0) + 1;
      const serialized = `${practice.title} ${practice.pillarMetaphor} ${practice.instructionPtBr}`;
      expect(serialized).not.toMatch(/Engajament\b|Acomplishment|Vida Rea\b/);
    }
    expect(byPillar).toEqual({ P: 6, E: 6, R: 6, M: 6, A: 6, V: 6 });

    const mindfulnessPractice = YOUTH_MICRO_PRACTICES.find((p) => p.id === "mp-v6");
    expect(mindfulnessPractice?.paaNote).toMatch(/Kral|2022/i);
  });

  it("assegura conformidade CC BY-NC-ND 4.0 nos 6 domínios DRIVER, ações A01–A08 e marcos D01–D04", () => {
    expect(DRIVER_DOMAINS_AUTHORIAL).toHaveLength(6);
    for (const domain of DRIVER_DOMAINS_AUTHORIAL) {
      expect(domain.licensePolicy).toBe("citation-only-cc-by-nc-nd");
      expect(domain.paaVerified).toBe(true);
    }

    expect(TRANSFER_ACTIONS_A01_A08).toHaveLength(8);
    expect(LEGAL_RIGHTS_ANCHORS).toHaveLength(4);
    const pec = LEGAL_RIGHTS_ANCHORS.find((l) => l.code === "D02");
    expect(pec?.legalStatus).toBe("archived-bill-2014");
    expect(pec?.mandatoryPaaRulePtBr).toMatch(/arquivamento em 2014|ARQUIVAD/i);

    expect(
      KNOWLEDGE_GOVERNANCE_MANIFEST.rejectedSources.some((s) =>
        s.name.includes("repository_105_articles.json"),
      ),
    ).toBe(true);
    expect(CANONICAL_EVIDENCE_RECORDS.length).toBeGreaterThanOrEqual(20);
  });
});

describe("Onda 2 · RAG Híbrida v4.0 & 10 Specialist Skills da AlegrIA", () => {
  it("declara exatamente 10 Specialist Skills e contabiliza o corpus indexado (203 itens)", () => {
    expect(ALEGRIA_SPECIALIST_SKILLS).toHaveLength(10);
    const stats = getKnowledgeCorpusStats();
    expect(stats.totals.specialistSkills).toBe(10);
    expect(stats.totals.tier1AcademicExpansion).toBe(28);
    expect(stats.totals.academicOpenResources).toBe(21);
    expect(stats.totals.tedTalks).toBe(45);
    expect(stats.totals.youthMicroPractices).toBe(36);
    expect(stats.totals.driverDomains).toBe(6);
    expect(stats.totals.transferActions).toBe(8);
    expect(stats.totals.legalAnchors).toBe(4);
    expect(stats.totals.interactiveArticles).toBe(8);
    expect(stats.totals.permaHubs).toBe(6);
    expect(stats.totals.whrEditions).toBe(14);
    expect(stats.totals.moduleIntersections).toBe(35);
    expect(stats.totals.superMatrixIndicators).toBe(18);
    expect(stats.totals.indexedTotal).toBe(
      stats.totals.canonicalEvidence + 28 + 21 + 45 + 36 + 6 + 8 + 4 + 8 + 6 + 14 + 18,
    );
  });

  it("aciona todas as 6 Specialist Skills conforme intenção e rota", () => {
    expect(detectActiveSpecialistSkills("A PEC 19/2010 está na Constituição?")).toContain(
      "legal_ethics_guard",
    );
    expect(detectActiveSpecialistSkills("Indique um TED Talk sobre Flow")).toContain(
      "ted_curator",
    );
    expect(detectActiveSpecialistSkills("Como aplicar DRIVER e NR-1 na empresa?")).toContain(
      "driver_workplace",
    );
    expect(detectActiveSpecialistSkills("Como implantar LGPD Art. 14 na escola?")).toContain(
      "school_protocol",
    );
    expect(detectActiveSpecialistSkills("Me dê uma micro-prática PERMA de gratidão")).toContain(
      "perma_prescriber",
    );
    expect(detectActiveSpecialistSkills("Qual o estudo de Kahneman sobre 75k?")).toContain(
      "citation_guard",
    );
    expect(extractAxisNumberFromPath("/ciencia-da-felicidade/eixo-5")).toBe(5);
    expect(extractAxisNumberFromPath("axis-7")).toBe(7);
  });

  it("dispara travas PAA obrigatórias em PEC 19/2010, Kahneman 2023, Kral 2022, Fredrickson 3:1 e Jill Bolte Taylor", () => {
    const pecCtx = retrieveGroundedContext({ query: "A PEC 19/2010 virou lei constitucional?" });
    expect(pecCtx.mandatoryPaaNotes.join(" ")).toMatch(/ARQUIVADA em 2014/i);
    expect(pecCtx.matches.some((m) => m.code === "D02")).toBe(true);

    const kahnemanCtx = retrieveGroundedContext({ query: "Kahneman 75 mil dólares renda felicidade" });
    expect(kahnemanCtx.mandatoryPaaNotes.join(" ")).toMatch(/Killingsworth, Kahneman & Mellers \(2023/i);

    const kralCtx = retrieveGroundedContext({ query: "Hölzel 8 semanas mindfulness aumenta massa cinzenta?" });
    expect(kralCtx.mandatoryPaaNotes.join(" ")).toMatch(/Kral, Davidson et al\. \(2022/i);

    const fredCtx = retrieveGroundedContext({ query: "A razão 3:1 de Fredrickson ainda vale?" });
    expect(fredCtx.mandatoryPaaNotes.join(" ")).toMatch(/Brown, Sokal & Friedman \(2013\)/i);

    const jillCtx = retrieveGroundedContext({ query: "Jill Bolte Taylor lado direito do cérebro criativo" });
    expect(jillCtx.mandatoryPaaNotes.join(" ")).toMatch(/neuromito/i);

    const gritCtx = retrieveGroundedContext({
      query: "Garra grit de Angela Duckworth garante sucesso escolar?",
      moduleId: "m4-5",
    });
    expect(gritCtx.mandatoryPaaNotes.join(" ")).toMatch(/Cred[eé], Tynan & Harms \(2017/i);
    expect(gritCtx.promptContextBlock).toContain("Intersecção Canônica do Módulo Ativo (M4-5");

    const mindsetCtx = retrieveGroundedContext({
      query: "Mentalidade de crescimento growth mindset funciona sempre?",
    });
    expect(mindsetCtx.mandatoryPaaNotes.join(" ")).toMatch(/Yeager et al\. \(2019/i);
  });

  it("filtra corretamente por eixo, pilar PERMA+V e tipo na busca híbrida", () => {
    const axis5Legal = searchCanonicalKnowledge({ axisNumber: 5, kind: "legal", limit: 5 });
    expect(axis5Legal.some((r) => r.code === "D02")).toBe(true);

    const pillarVPractices = searchCanonicalKnowledge({ permaPillar: "V", kind: "practice", limit: 10 });
    expect(pillarVPractices).toHaveLength(6);

    const driverSearch = searchCanonicalKnowledge({ query: "DRIVER NR-1", kind: "driver", limit: 6 });
    expect(driverSearch.length).toBeGreaterThanOrEqual(4);
  });

  it("injeta contexto RAG dinâmico nos prompts do servidor e mantém fallbacks PAA e P0 intactos", () => {
    const eixo5Skill = resolveRouteSkill("/ciencia-da-felicidade/eixo-5");
    const structuredPrompt = buildStructuredSystemPrompt(
      eixo5Skill,
      "pagina",
      "A PEC 19/2010 foi aprovada?",
      "/ciencia-da-felicidade/eixo-5",
    );
    expect(structuredPrompt).toContain("RECUPERAÇÃO RAG HÍBRIDA AUDITADA");
    expect(structuredPrompt).toContain("legal_ethics_guard");
    expect(structuredPrompt).toContain("ARQUIVADA em 2014");

    const streamPrompt = buildStreamSystemPrompt(
      eixo5Skill,
      "Eixo 5",
      "Kahneman 75k renda",
      "/ciencia-da-felicidade/eixo-5",
    );
    expect(streamPrompt).toContain("Killingsworth, Kahneman & Mellers");

    const pecFallback = buildVerifiedFallbackReply(
      "A PEC 19/2010 foi aprovada na Constituição?",
      "/ciencia-da-felicidade/eixo-5",
      "pagina",
    );
    expect(pecFallback.body).toMatch(/arquivada em 2014/i);
    expect(pecFallback.table?.rows).toHaveLength(4);

    const tedFallback = buildVerifiedFallbackReply(
      "Indique um TED Talk sobre Flow",
      "/ciencia-da-felicidade/eixo-1",
      "pagina",
    );
    expect(tedFallback.table?.rows.length).toBeGreaterThanOrEqual(1);
    expect(tedFallback.sourceNote).toContain("ted_curator");

    const driverFallback = buildVerifiedFallbackReply(
      "Como funciona o framework DRIVER para NR-1?",
      "/ciencia-da-felicidade/eixo-6",
      "pagina",
    );
    expect(driverFallback.body).toContain("CC BY-NC-ND 4.0");
    expect(driverFallback.sourceNote).toContain("driver_workplace");

    expect(isCrisisMessage("não quero mais viver")).toBe(true);
  });

  it("integra respostas auditadas PAA no motor local do concierge", () => {
    const pecReply = generateConciergeReply("O que aconteceu com a PEC 19/2010?");
    expect(pecReply.body).toMatch(/arquivado no Senado Federal em 2014/i);

    const kahnemanReply = generateConciergeReply("Kahneman 75k dinheiro traz felicidade?");
    expect(kahnemanReply.body).toContain("Killingsworth, Kahneman & Mellers (2023, PNAS)");

    const tedReply = generateConciergeReply("Quero recomendações de TED Talk");
    expect(tedReply.table?.rows.length).toBeGreaterThanOrEqual(1);
    expect(tedReply.sourceNote).toContain("ted_curator");
  });
});
