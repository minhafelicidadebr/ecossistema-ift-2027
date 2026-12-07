import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  CANONICAL_EVIDENCE_RECORDS,
  CURATED_TED_CATALOG,
  MODULE_INTERSECTION_MATRIX,
  buildModuleAlegriaDeepPrompt,
  extractModuleIdFromPath,
  getKnowledgeCorpusStats,
  getModuleEnrichedBundle,
  getModulesForAxis,
  retrieveGroundedContext,
} from "./index.ts";
import { INTERACTIVE_ARTICLES } from "../youth-academy/interactiveArticlesData.ts";
import { PERMA_HUBS } from "../youth-academy/permaHubsData.ts";

describe("Matriz Canônica de Intersecção 35 Módulos · RAG v3.0 & PAA v3.0", () => {
  it("cobre exatamente os 35 módulos oficiais (m1-1..m7-5, 5 por eixo) sem duplicatas", () => {
    assert.equal(MODULE_INTERSECTION_MATRIX.length, 35);
    const ids = new Set(MODULE_INTERSECTION_MATRIX.map((m) => m.moduleId));
    assert.equal(ids.size, 35);

    for (let axis = 1; axis <= 7; axis++) {
      const axisMods = getModulesForAxis(axis);
      assert.equal(axisMods.length, 5, `Eixo ${axis} deve ter 5 módulos`);
      for (let idx = 0; idx < 5; idx++) {
        const expectedId = `m${axis}-${idx + 1}`;
        assert.ok(ids.has(expectedId), `Faltando módulo ${expectedId}`);
      }
    }
  });

  it("integra todos os 8 Artigos Interativos, todos os 6 Pilares PERMA+V e todos os 7 Benchmark B01–B07", () => {
    const usedArticles = new Set(MODULE_INTERSECTION_MATRIX.map((m) => m.featuredArticleId));
    const allArticleIds = new Set(INTERACTIVE_ARTICLES.map((a) => a.id));
    for (const artId of allArticleIds) {
      assert.ok(usedArticles.has(artId), `Artigo interativo ${artId} não utilizado na matriz`);
    }

    const usedPillars = new Set(MODULE_INTERSECTION_MATRIX.map((m) => m.primaryPillar));
    for (const hub of PERMA_HUBS) {
      assert.ok(usedPillars.has(hub.pillar), `Pilar PERMA+V ${hub.pillar} sem módulo primário`);
    }

    const usedEvidences = new Set(MODULE_INTERSECTION_MATRIX.flatMap((m) => m.evidenceCodes));
    for (const benchCode of ["B01", "B02", "B03", "B04", "B05", "B06", "B07"]) {
      assert.ok(
        CANONICAL_EVIDENCE_RECORDS.some((e) => e.code === benchCode),
        `Evidência Benchmark ${benchCode} ausente do registro canônico`,
      );
      assert.ok(
        usedEvidences.has(benchCode),
        `Evidência Benchmark ${benchCode} não conectada a nenhum módulo`,
      );
    }
  });

  it("resolve bundle enriquecido íntegro para cada um dos 35 módulos (artigo, hub PERMA, TEDs com capa 16:9 e evidências)", () => {
    for (const entry of MODULE_INTERSECTION_MATRIX) {
      const bundle = getModuleEnrichedBundle(entry.moduleId);
      assert.ok(bundle, `Bundle nulo para ${entry.moduleId}`);
      assert.ok(bundle.article, `Artigo ausente para ${entry.moduleId}`);
      assert.ok(bundle.permaHub, `PERMA Hub ausente para ${entry.moduleId}`);
      assert.ok(
        bundle.tedTalks.length >= 2 && bundle.tedTalks.length <= 3,
        `${entry.moduleId} deve ter 2–3 TED Talks, recebeu ${bundle.tedTalks.length}`,
      );
      assert.ok(
        bundle.evidences.length >= 2,
        `${entry.moduleId} deve ter >=2 evidências canônicas`,
      );

      for (const talk of bundle.tedTalks) {
        assert.match(talk.thumbnailUrl, /^https:\/\//, `Capa inválida em ${talk.code}`);
        if (talk.videoProvider === "youtube") {
          assert.match(talk.embedUrlPtBr, /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
        } else {
          assert.match(talk.embedUrlPtBr, /^https:\/\/embed\.ted\.com\/talks\/lang\/pt-br\//);
        }
      }

      if (entry.axisNumber === 5) {
        assert.equal(bundle.legalAnchors.length, 4, `Eixo 5 (${entry.moduleId}) deve carregar D01–D04`);
      }

      const deepPrompt = buildModuleAlegriaDeepPrompt(entry.moduleId);
      assert.ok(deepPrompt.includes(entry.moduleId.toUpperCase()));
      assert.ok(deepPrompt.includes("PAA v3.0"));
    }
  });

  it("unifica os 45 TED/TEDx Talks com 43 TED PT-BR canônicos e 2 TEDx YouTube reparados", () => {
    assert.equal(CURATED_TED_CATALOG.length, 45);
    const ted029 = CURATED_TED_CATALOG.find((t) => t.id === "TED-029");
    const ted030 = CURATED_TED_CATALOG.find((t) => t.id === "TED-030");
    assert.equal(ted029?.videoProvider, "youtube");
    assert.equal(ted030?.videoProvider, "youtube");
    assert.match(ted029?.embedUrlPtBr ?? "", /youtube-nocookie\.com\/embed\//);
    assert.match(ted030?.embedUrlPtBr ?? "", /youtube-nocookie\.com\/embed\//);
  });

  it("extrai moduleId da rota e injeta contexto RAG v3.0 + travas PAA v3.0", () => {
    assert.equal(
      extractModuleIdFromPath("/ciencia-da-felicidade/eixo-4/aprender?modulo=4"),
      "m4-5",
    );
    assert.equal(extractModuleIdFromPath("/curso/m6-2"), "m6-2");

    const ctx = retrieveGroundedContext({
      query: "Como desenvolver garra e mentalidade de crescimento em adolescentes?",
      pathname: "/ciencia-da-felicidade/eixo-4/aprender?modulo=4",
    });

    assert.equal(ctx.inferredModuleId, "m4-5");
    assert.equal(ctx.inferredAxisNumber, 4);
    assert.ok(ctx.promptContextBlock.includes("PAA v3.0"));
    assert.ok(ctx.promptContextBlock.includes("Intersecção Canônica do Módulo Ativo (M4-5"));
    assert.ok(ctx.mandatoryPaaNotes.some((n) => /Cred[eé], Tynan & Harms \(2017/i.test(n)));
    assert.ok(ctx.mandatoryPaaNotes.some((n) => /Yeager et al\. \(2019/i.test(n)));

    const stats = getKnowledgeCorpusStats();
    assert.equal(stats.version, "3.0.0-paa");
    assert.equal(stats.totals.interactiveArticles, 8);
    assert.equal(stats.totals.permaHubs, 6);
    assert.equal(stats.totals.moduleIntersections, 35);
  });
});
