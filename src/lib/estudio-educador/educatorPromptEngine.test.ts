import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  AI_ECOSYSTEM_TOOLS,
  buildEducatorSuperPrompt,
  buildNotebookLmRagSourceMarkdown,
  CURATED_EDUCATOR_PROMPTS,
  getAllEducatorModules,
  LIVE_DEMO_DECKS,
  NOTEBOOKLM_15_SLIDE_BLUEPRINT,
  verifyEducatorStudioPassphrase,
} from "./educatorPromptEngine";

describe("educatorPromptEngine — Gate de Senha Institucional", () => {
  it("aceita exatamente a senha luzpazeamor (com trim e case-insensitive)", () => {
    assert.equal(verifyEducatorStudioPassphrase("luzpazeamor"), true);
    assert.equal(verifyEducatorStudioPassphrase("  LuzPazEAmor  "), true);
    assert.equal(verifyEducatorStudioPassphrase("senhaerrada"), false);
    assert.equal(verifyEducatorStudioPassphrase(""), false);
  });
});

describe("educatorPromptEngine — Catálogo Unificado dos 40 Módulos (RAG Real)", () => {
  it("carrega todos os 40 módulos reais (5 Bem-Estar + 35 Formação 7 Eixos)", () => {
    const all = getAllEducatorModules();
    const bemEstar = all.filter((m) => m.track === "bem-estar");
    const felicidade = all.filter((m) => m.track === "felicidade");

    assert.equal(bemEstar.length, 5);
    assert.equal(felicidade.length, 35);
    assert.equal(all.length, 40);

    for (const mod of all) {
      assert.ok(mod.title.length > 2);
      assert.ok(mod.verifiedSources.length >= 1);
      assert.ok(mod.keyConcepts.length >= 1);
    }
  });
});

describe("educatorPromptEngine — Ecossistema de 10 IAs & Blueprint 15 Slides", () => {
  it("integra exatamente 10 IAs (NotebookLM flagship + 9 IAs complementares)", () => {
    assert.equal(AI_ECOSYSTEM_TOOLS.length, 10);
    assert.equal(AI_ECOSYSTEM_TOOLS[0].id, "notebooklm");
    assert.equal(AI_ECOSYSTEM_TOOLS[0].isFlagship, true);
    for (const tool of AI_ECOSYSTEM_TOOLS) {
      assert.ok(tool.officialUrl.startsWith("https://"));
      assert.equal(tool.quickSteps.length, 3);
      assert.ok(tool.readyPromptTemplate.length > 40);
    }
  });

  it("entrega exatamente 15 slides detalhados no Blueprint NotebookLM e nos 2 modelos vivos", () => {
    assert.equal(NOTEBOOKLM_15_SLIDE_BLUEPRINT.length, 15);
    assert.equal(NOTEBOOKLM_15_SLIDE_BLUEPRINT[0].slideNumber, 1);
    assert.equal(NOTEBOOKLM_15_SLIDE_BLUEPRINT[14].slideNumber, 15);

    assert.equal(LIVE_DEMO_DECKS.length, 2);
    for (const deck of LIVE_DEMO_DECKS) {
      assert.equal(deck.slides.length, 15);
      for (let i = 0; i < 15; i++) {
        assert.equal(deck.slides[i].slideNumber, i + 1);
        assert.ok(deck.slides[i].teacherNarrative.length > 20);
        assert.ok(deck.slides[i].hollywoodImagePrompt.length > 20);
      }
    }
  });
});

describe("educatorPromptEngine — Gerador de Super Prompt & Fonte RAG NotebookLM", () => {
  it("injeta conceitos reais, fontes PAA v4.0, 15 slides e direção Hollywood no Super Prompt", () => {
    const firstMod = getAllEducatorModules()[0];
    const prompt = buildEducatorSuperPrompt({
      moduleItem: firstMod,
      audience: "adolescentes",
      format: "slides_15_notebooklm",
      aiToolId: "notebooklm",
      schoolName: "Colégio Horizonte",
      customGoal: "Abertura da Semana do Bem-Estar",
    });

    assert.ok(prompt.includes("Google NotebookLM"));
    assert.ok(prompt.includes(firstMod.title));
    assert.ok(prompt.includes("Colégio Horizonte"));
    assert.ok(prompt.includes("Slide 01"));
    assert.ok(prompt.includes("Slide 15"));
    assert.ok(prompt.includes("Hollywood"));
    assert.ok(prompt.includes("PAA v4.0"));
    assert.ok(prompt.includes("CVV 188"));
  });

  it("gera arquivo Markdown RAG limpo e pronto para upload no NotebookLM", () => {
    const mod = getAllEducatorModules()[10];
    const md = buildNotebookLmRagSourceMarkdown(mod);
    assert.ok(md.includes("# FONTE RAG VERIFICADA"));
    assert.ok(md.includes(mod.title));
    assert.ok(md.includes("Protocolo Anti-Alucinação"));
    assert.ok(CURATED_EDUCATOR_PROMPTS.length >= 10);
  });
});
