import { test } from "vitest";
import assert from "node:assert/strict";
import {
  buildSevenLayerChampionEnvelope,
  CHAMPION_SUPER_PROMPTS_30,
  getSuperPromptById,
  getSuperPromptsByFormat,
  hydrateChampionPrompt,
  STUDIO_MEDIA_FORMATS,
} from "./studioPromptRepertoire30";

test("studioPromptRepertoire30 ships exactly 30 unique champion prompts balanced across 5 media formats", () => {
  assert.equal(CHAMPION_SUPER_PROMPTS_30.length, 30);
  const uniqueIds = new Set(CHAMPION_SUPER_PROMPTS_30.map((p) => p.id));
  assert.equal(uniqueIds.size, 30);

  for (const fmt of STUDIO_MEDIA_FORMATS) {
    const items = getSuperPromptsByFormat(fmt.id);
    assert.equal(items.length, 6, `Expected 6 prompts for format ${fmt.id}`);
  }
});

test("hydrateChampionPrompt injects module title, audience label, and optional lesson focus without leftover placeholders", () => {
  const preset = getSuperPromptById("inf-01-mito-ciencia");
  assert.ok(preset);
  const hydrated = hydrateChampionPrompt(
    preset,
    "O Bug das Expectativas",
    "Estudantes (12–17 anos)",
    "Comparação social nas redes",
  );
  assert.ok(hydrated.includes("O Bug das Expectativas"));
  assert.ok(hydrated.includes("Estudantes (12–17 anos)"));
  assert.ok(hydrated.includes("Comparação social nas redes"));
  assert.equal(hydrated.includes("{{"), false);
});

test("buildSevenLayerChampionEnvelope preserves educator free prompt freedom while enforcing PAA v4.0 RAG guardrails", () => {
  const envelope = buildSevenLayerChampionEnvelope({
    freePrompt: "Usar metáfora de futebol para explicar foco e fluxo para o 8º ano",
    superPromptId: "inf-02-cerebro-acao",
    moduleTitle: "Hackeando o Cérebro",
    audienceLabel: "Adolescentes",
    visualStyleLabel: "Argila 3D (Tátil)",
    mediaFormatLabel: "Infográfico Visual",
  });

  assert.ok(envelope.includes("Usar metáfora de futebol para explicar foco e fluxo"));
  assert.ok(envelope.includes("Dupla Codificação (Paivio)"));
  assert.ok(envelope.includes("Instituto Felicidade para Todos"));
  assert.ok(envelope.includes("LGPD Art. 14"));
  assert.ok(envelope.includes("Argila 3D (Tátil)"));
  assert.ok(envelope.includes("layer_6_multimodal_scannability"));
  assert.ok(envelope.includes("layer_7_output_quality_gate"));
  assert.equal(envelope.includes("undefined"), false);
});

test("buildSevenLayerChampionEnvelope forwards lessonFocus cleanly without undefined tokens", () => {
  const envelope = buildSevenLayerChampionEnvelope({
    superPromptId: "sld-01-cinema-15",
    moduleTitle: "Hábitos Que Transformam",
    audienceLabel: "Estudantes (12–17 anos)",
    lessonFocus: "Micro-hábitos WOOP e Senso de Progresso",
    visualStyleLabel: "Editorial Luminoso · Cinema Pedagógico 16:9",
    mediaFormatLabel: "Apresentação Completa de 15 Slides",
  });

  assert.ok(envelope.includes("Micro-hábitos WOOP e Senso de Progresso"));
  assert.ok(envelope.includes("Apresentação Completa de 15 Slides"));
  assert.equal(envelope.includes("undefined"), false);
});

test("normalizeGeneratedSlideDeck and parseJsonSafe normalize merged 15-slide parallel batches cleanly", async () => {
  const { normalizeGeneratedSlideDeck, parseJsonSafe } = await import(
    "../../../server/educator-studio/educator-studio-router.ts"
  );
  const { getAllEducatorModules } = await import("./educatorPromptEngine.ts");

  const parsed = parseJsonSafe<{ deckTitle: string; slides: unknown[] }>(
    '```json\n{"deckTitle":"Aula WOOP","slides":[{"slideNumber":1,"headline":"Capa","infographicType":"invalid_type","visualTheme":"unknown_theme"}]}\n```',
  );
  assert.ok(parsed);
  assert.equal(parsed.deckTitle, "Aula WOOP");

  const batchA = Array.from({ length: 8 }, (_, i) => ({
    slideNumber: i + 1,
    headline: `Slide A ${i + 1}`,
    onScreenBullets: ["Ponto 1", "Ponto 2"],
    infographicType: "stat_highlight",
    infographicItems: [{ label: "Dado", value: "40%" }],
    visualTheme: "classroom",
  }));
  const batchB = Array.from({ length: 7 }, (_, i) => ({
    slideNumber: i + 9,
    headline: `Slide B ${i + 9}`,
    onScreenBullets: ["Ação 1", "Ação 2"],
    infographicType: "not_a_real_type",
    infographicItems: [{ label: "Passo", value: "WOOP" }],
    visualTheme: "invalid_theme",
  }));

  const deck = normalizeGeneratedSlideDeck(
    { deckTitle: "Plano WOOP 9º A", slides: [...batchA, ...batchB] },
    [getAllEducatorModules()[0]],
  );
  assert.ok(deck);
  assert.equal(deck.slides.length, 15);
  assert.equal(deck.slides[0].headline, "Slide A 1");
  assert.equal(deck.slides[14].headline, "Slide B 15");
  assert.equal(deck.slides[14].infographicType, "pillars");
  assert.equal(deck.slides[14].visualTheme, "classroom");
  assert.ok(deck.slides[14].sourceCitation.length > 0);
});
