import { describe, expect, it } from "vitest";
import {
  CANONICAL_EVIDENCE_RECORDS,
  CURATED_TED_CATALOG,
  PERMA_SEVEN_DAY_PROTOCOLS,
  YOUTH_MICRO_PRACTICES,
  prescribeSevenDayProtocol,
  type PermaPillar,
} from "./index";
import {
  PERMA_ORDER,
  PERMA_QUESTIONS,
  PERMA_QUESTIONS_24,
  computePermaResult,
  getPermaQuestions,
} from "../perma-assessment";

describe("Wave 3 · Motor PERMA+V 24 Itens e Prescritor de Protocolos de 7 Dias", () => {
  it("expõe exatamente 24 itens no modo completo (4 por pilar) e 12 no modo express (2 por pilar)", () => {
    expect(PERMA_QUESTIONS_24).toHaveLength(24);
    expect(PERMA_QUESTIONS).toHaveLength(12);
    expect(getPermaQuestions("completo")).toHaveLength(24);
    expect(getPermaQuestions("express")).toHaveLength(12);

    for (const dim of PERMA_ORDER) {
      const fullCount = PERMA_QUESTIONS_24.filter((q) => q.dimension === dim).length;
      const expressCount = PERMA_QUESTIONS.filter((q) => q.dimension === dim).length;
      expect(fullCount).toBe(4);
      expect(expressCount).toBe(2);
    }
  });

  it("calcula corretamente o resultado e prescreve o protocolo de 7 dias para o pilar de menor pontuação", () => {
    const answers24: Record<string, number> = {};
    for (const q of PERMA_QUESTIONS_24) {
      // Força Vitalidade (V) como menor pontuação (1 na escala 1..5 = 0%) e demais em 5 (100%)
      answers24[q.id] = q.dimension === "V" ? 1 : 5;
    }

    const resultFull = computePermaResult(
      answers24,
      "Ana Silva",
      "ana@exemplo.org",
      "completo",
    );
    expect(resultFull.mode).toBe("completo");
    expect(resultFull.itemCount).toBe(24);
    expect(resultFull.priorities[0].key).toBe("V");
    expect(resultFull.sevenDayProtocol.primaryPillar).toBe("V");
    expect(resultFull.sevenDayProtocol.primaryProtocol.days).toHaveLength(7);
    expect(resultFull.sevenDayProtocol.primaryProtocol.paaGuardrailNotePtBr).toMatch(
      /Kral|Davidson/i,
    );

    const answers12: Record<string, number> = {};
    for (const q of PERMA_QUESTIONS) {
      answers12[q.id] = q.dimension === "P" ? 2 : 5;
    }

    const resultExpress = computePermaResult(
      answers12,
      "Carlos Lima",
      "carlos@exemplo.org",
      "express",
    );
    expect(resultExpress.mode).toBe("express");
    expect(resultExpress.itemCount).toBe(12);
    expect(resultExpress.priorities[0].key).toBe("P");
    expect(resultExpress.sevenDayProtocol.primaryPillar).toBe("P");
    expect(resultExpress.sevenDayProtocol.primaryProtocol.paaGuardrailNotePtBr).toMatch(
      /Brown|Sokal|3:1/i,
    );
  });

  it("cobre todos os 6 pilares PERMA+V com 7 dias estruturados e travas PAA v2.0", () => {
    const pillars: readonly PermaPillar[] = ["P", "E", "R", "M", "A", "V"];
    for (const pillar of pillars) {
      const protocol = PERMA_SEVEN_DAY_PROTOCOLS[pillar];
      expect(protocol.days).toHaveLength(7);
      expect(protocol.paaGuardrailNotePtBr.length).toBeGreaterThan(25);
      for (const step of protocol.days) {
        expect(step.microActionPtBr.length).toBeGreaterThan(20);
        expect(step.reflectionCuePtBr.length).toBeGreaterThan(10);
        expect(step.evidenceAnchor.length).toBeGreaterThan(5);
      }

      const scores: Record<PermaPillar, number> = {
        P: 80,
        E: 80,
        R: 80,
        M: 80,
        A: 80,
        V: 80,
      };
      scores[pillar] = 25;

      const prescribed = prescribeSevenDayProtocol({
        scores,
        participantFirstName: "Maria",
      });
      expect(prescribed.primaryPillar).toBe(pillar);
      expect(prescribed.matchedPractices.length).toBeGreaterThan(0);
      expect(prescribed.matchedTedTalks.length).toBeGreaterThan(0);
    }
  });
});

describe("Wave 4 · Cobertura Pedagógica Integrada nos 7 Eixos e Laboratório Prático", () => {
  it("garante cobertura auditada de evidências canônicas e TED Talks PT-BR em todos os 7 Eixos", () => {
    for (let axis = 1; axis <= 7; axis += 1) {
      const axisEvidences = CANONICAL_EVIDENCE_RECORDS.filter((r) =>
        r.axisNumbers.includes(axis),
      );
      const axisTeds = CURATED_TED_CATALOG.filter((t) => t.axisNumbers.includes(axis));

      expect(axisEvidences.length).toBeGreaterThan(0);
      expect(axisTeds.length).toBeGreaterThan(0);
    }
  });

  it("mantém as 36 micro-práticas (6 por pilar PERMA+V) íntegras para o Laboratório Prático", () => {
    expect(YOUTH_MICRO_PRACTICES).toHaveLength(36);
    const pillars: readonly PermaPillar[] = ["P", "E", "R", "M", "A", "V"];
    for (const pillar of pillars) {
      const count = YOUTH_MICRO_PRACTICES.filter((p) => p.pillar === pillar).length;
      expect(count).toBe(6);
    }
  });
});
