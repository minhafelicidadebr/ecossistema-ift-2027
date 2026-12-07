import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  resolveDebates,
  resolveEvidences,
  resolveFlashcards,
  resolvePoems,
  resolveQuiz,
  resolveScenarios,
  resolveTrailSteps,
  resolveVideos,
} from "../../curso/data/contentResolver.ts";

const ALL_35_MODULES: readonly string[] = [
  "m1-1", "m1-2", "m1-3", "m1-4", "m1-5",
  "m2-1", "m2-2", "m2-3", "m2-4", "m2-5",
  "m3-1", "m3-2", "m3-3", "m3-4", "m3-5",
  "m4-1", "m4-2", "m4-3", "m4-4", "m4-5",
  "m5-1", "m5-2", "m5-3", "m5-4", "m5-5",
  "m6-1", "m6-2", "m6-3", "m6-4", "m6-5",
  "m7-1", "m7-2", "m7-3", "m7-4", "m7-5",
];

const AXIS_CONTENT_FILES = [
  "src/curso/data/axis1Content.ts",
  "src/curso/data/axis2Content.ts",
  "src/curso/data/axis3Content.ts",
  "src/curso/data/axis4Content.ts",
  "src/curso/data/axis5Content.ts",
  "src/curso/data/axis6Content.ts",
  "src/curso/data/axis7Content.ts",
];

describe("PAA v4.0 Regression Guard — Auditoria Científica dos 7 Eixos", () => {
  it("elimina alucinações e estatísticas fabricadas legadas nos 7 arquivos de conteúdo", () => {
    const forbiddenPatterns: { label: string; regex: RegExp }[] = [
      {
        label: "Oswald +31% (correto: ~12% lab / +13% Bellet 2024)",
        regex: /Oswald[^.\n]{0,80}\+?31%/i,
      },
      {
        label: "Li (2010) com 50% mais endorfinas",
        regex: /50%\s+mais\s+endorfinas/i,
      },
      {
        label: "Ojala (2012) com -40% eco-ansiedade fabricado",
        regex: /Ojala[^.\n]{0,100}-40%/i,
      },
      {
        label: "Bratman atribuído a 143 estudos (correto: Twohig-Bennett & Jones 2018)",
        regex: /Bratman[^.\n]{0,80}143\s+estudos/i,
      },
      {
        label: "+300% BDNF ou criatividade sem lastro",
        regex: /\+300%\s*(de\s+)?(BDNF|criatividade)/i,
      },
      {
        label: "Helliwell 40% da desigualdade de renda fabricado",
        regex: /Helliwell[^.\n]{0,80}40%\s+da\s+desigualdade/i,
      },
    ];

    for (const relPath of AXIS_CONTENT_FILES) {
      const fullPath = path.resolve(process.cwd(), relPath);
      const source = fs.readFileSync(fullPath, "utf8");
      for (const rule of forbiddenPatterns) {
        assert.doesNotMatch(
          source,
          rule.regex,
          `Violação PAA v4.0 detectada em ${relPath}: ${rule.label}`
        );
      }
    }
  });

  it("inclui as atualizações científicas obrigatórias PAA v4.0 nos Eixos 1, 2 e 7", () => {
    const axis1 = fs.readFileSync(
      path.resolve(process.cwd(), "src/curso/data/axis1Content.ts"),
      "utf8"
    );
    assert.match(axis1, /Bellet, De Neve & Ward/i);
    assert.match(axis1, /Brown, Sokal & Friedman/i);
    assert.match(axis1, /Kral, Davidson/i);
    assert.match(axis1, /Szuhany/i);

    const axis2 = fs.readFileSync(
      path.resolve(process.cwd(), "src/curso/data/axis2Content.ts"),
      "utf8"
    );
    assert.match(axis2, /Killingsworth, Kahneman & Mellers/i);
    assert.match(axis2, /Twohig-Bennett & Jones/i);
    assert.match(axis2, /Hunter et al\./i);

    const axis7 = fs.readFileSync(
      path.resolve(process.cwd(), "src/curso/data/axis7Content.ts"),
      "utf8"
    );
    assert.match(axis7, /2012–2026|14 edi/i);
    assert.match(axis7, /Kral, Davidson/i);
  });
});

describe("Integridade Curricular 35 Módulos × 8 Resolvers", () => {
  it("todos os 35 módulos (m1-1..m7-5) resolvem dados íntegros sem undefined ou índices inválidos", () => {
    for (const moduleId of ALL_35_MODULES) {
      const quiz = resolveQuiz(moduleId);
      const flashcards = resolveFlashcards(moduleId);
      const scenarios = resolveScenarios(moduleId);
      const debates = resolveDebates(moduleId);
      const poems = resolvePoems(moduleId);
      const videos = resolveVideos(moduleId);
      const evidences = resolveEvidences(moduleId);
      const trail = resolveTrailSteps(moduleId);

      assert.ok(quiz.length >= 1, `${moduleId} precisa de ao menos 1 questão de quiz`);
      assert.ok(flashcards.length >= 1, `${moduleId} precisa de ao menos 1 flashcard`);
      assert.ok(scenarios.length >= 1, `${moduleId} precisa de ao menos 1 cenário`);
      assert.ok(debates.length >= 1, `${moduleId} precisa de ao menos 1 debate`);
      assert.ok(poems.length >= 1, `${moduleId} precisa de ao menos 1 poesia`);
      assert.ok(videos.length >= 1, `${moduleId} precisa de ao menos 1 vídeo`);
      assert.ok(evidences.length >= 1, `${moduleId} precisa de ao menos 1 evidência`);
      assert.ok(trail.length >= 1, `${moduleId} precisa de ao menos 1 etapa de trilha`);

      for (const q of quiz) {
        assert.ok(q.question.trim().length > 0, `${moduleId}: pergunta vazia`);
        assert.ok(q.options.length >= 3, `${moduleId}: opções insuficientes em ${q.id}`);
        assert.ok(
          q.correct >= 0 && q.correct < q.options.length,
          `${moduleId}: gabarito fora do intervalo em ${q.id}`
        );
        assert.ok(q.explanation.trim().length > 0, `${moduleId}: explicação vazia em ${q.id}`);
      }

      for (const v of videos) {
        assert.match(v.url, /^https?:\/\//, `${moduleId}: URL de vídeo inválida (${v.url})`);
      }

      for (const step of trail) {
        assert.ok(step.id.trim().length > 0, `${moduleId}: trail step sem id`);
        assert.ok(step.title.trim().length > 0, `${moduleId}: trail step sem título`);
        assert.ok(step.dimension.trim().length > 0, `${moduleId}: trail step sem dimension`);
      }
    }
  });
});
