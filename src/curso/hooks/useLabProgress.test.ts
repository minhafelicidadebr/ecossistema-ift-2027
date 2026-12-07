import { describe, expect, it } from "vitest";
import { applyLabAward, computeTier, type LabState } from "./useLabProgress";
import { TOOLS } from "@/curso/data/scientificTools";
import { LAB_HERO_REGISTRY } from "@/curso/data/labHeroRegistry";
import {
  HYPOTHESIS_SUGGESTIONS_BY_AXIS,
  MEMORY_DECKS,
  MINDMAP_CURRICULA,
} from "@/curso/data/labCurriculumDecks";

const EMPTY_STATE: LabState = {
  xp: 0,
  byTool: {},
  streak: 0,
  lastActiveDate: "",
  lastActivity: {},
  totalAwards: 0,
  dailyXp: {},
  claimedKeys: {},
  dailyToolCounts: {},
};

describe("Laboratório Científico · Gamificação Idempotente e Integridade Curricular", () => {
  it("alinha os 4 tiers oficiais (Iniciante → Explorador → Praticante → Mestre)", () => {
    expect(computeTier(0).label).toBe("Iniciante");
    expect(computeTier(99).label).toBe("Iniciante");
    expect(computeTier(100).label).toBe("Explorador");
    expect(computeTier(300).label).toBe("Praticante");
    expect(computeTier(600).label).toBe("Mestre");
  });

  it("bloqueia farm infinito via claimKey idempotente (Desafio 21, Missões, Mapa Mental, Roda da Vida)", () => {
    const first = applyLabAward(
      EMPTY_STATE,
      "challenge21",
      10,
      { claimKey: "c21:day-1" },
      "2026-11-23",
    );
    expect(first.granted).toBe(true);
    expect(first.next.xp).toBe(10);

    const duplicate = applyLabAward(
      first.next,
      "challenge21",
      10,
      { claimKey: "c21:day-1" },
      "2026-11-23",
    );
    expect(duplicate.granted).toBe(false);
    expect(duplicate.next.xp).toBe(10);

    const secondDay = applyLabAward(
      duplicate.next,
      "challenge21",
      10,
      { claimKey: "c21:day-2" },
      "2026-11-24",
    );
    expect(secondDay.granted).toBe(true);
    expect(secondDay.next.xp).toBe(20);
    expect(secondDay.next.streak).toBe(2);
  });

  it("respeita teto diário saudável (maxPerDay) em ferramentas de registro contínuo", () => {
    let state = EMPTY_STATE;
    for (let i = 0; i < 3; i += 1) {
      const res = applyLabAward(state, "gratitude", 10, { maxPerDay: 3 }, "2026-11-23");
      expect(res.granted).toBe(true);
      state = res.next;
    }
    expect(state.xp).toBe(30);

    const fourthSameDay = applyLabAward(state, "gratitude", 10, { maxPerDay: 3 }, "2026-11-23");
    expect(fourthSameDay.granted).toBe(false);
    expect(fourthSameDay.next.xp).toBe(30);

    const nextDay = applyLabAward(state, "gratitude", 10, { maxPerDay: 3 }, "2026-11-24");
    expect(nextDay.granted).toBe(true);
    expect(nextDay.next.xp).toBe(40);
  });

  it("garante cobertura completa dos 9 Heróis Cinematográficos e dos bancos curriculares pelos 7 Eixos", () => {
    expect(TOOLS).toHaveLength(9);
    for (const tool of TOOLS) {
      const hero = LAB_HERO_REGISTRY[tool.id];
      expect(hero).toBeDefined();
      expect(hero.heroImage).toBeTruthy();
      expect(hero.paaGuardrailPtBr.length).toBeGreaterThan(40);
    }

    // 8 baralhos no Jogo da Memória (Mix Global + Eixos 1..7), 6 pares cada = 48 pares
    expect(MEMORY_DECKS).toHaveLength(8);
    const totalPairs = MEMORY_DECKS.reduce((acc, d) => acc + d.pairs.length, 0);
    expect(totalPairs).toBe(48);

    // 4 mapas navegáveis no Mapa Mental com interrogação elaborativa em cada nó
    expect(MINDMAP_CURRICULA.length).toBeGreaterThanOrEqual(4);
    for (const m of MINDMAP_CURRICULA) {
      for (const b of m.branches) {
        for (const c of b.children) {
          expect(c.elaborationQuestion.length).toBeGreaterThan(10);
          expect(c.microAction.length).toBeGreaterThan(10);
        }
      }
    }

    // Cobertura de sugestões de hipóteses em todos os 7 Eixos
    for (let axis = 1; axis <= 7; axis += 1) {
      const hasAxis = HYPOTHESIS_SUGGESTIONS_BY_AXIS.some((h) => h.axisNumber === axis);
      expect(hasAxis).toBe(true);
    }
  });
});
