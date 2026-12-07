import { describe, expect, it } from "vitest";
import {
  createWelcomeMessage,
  generateConciergeReply,
} from "@/lib/alegria-concierge-engine";

describe("alegria-concierge-engine", () => {
  it("returns structured welcome message with executive comparison table and CTAs", () => {
    const msg = createWelcomeMessage("trilha");
    expect(msg.role).toBe("assistant");
    expect(msg.table?.rows.length).toBe(2);
    expect(msg.ctas?.length).toBeGreaterThanOrEqual(2);
    expect(msg.quickReplies?.length).toBeLessThanOrEqual(3);
  });

  it("routes comparison queries to dual-app matrix and learning card", () => {
    const msg = generateConciergeReply("Qual a diferença entre os 2 apps?");
    expect(msg.table?.caption).toContain("Matriz comparativa");
    expect(msg.learningCard?.concept).toContain("B=MAP");
    expect(msg.ctas?.some((c) => c.to === "/ciencia-do-bem-estar")).toBe(true);
  });

  it("routes school and LGPD queries to institutional governance table", () => {
    const msg = generateConciergeReply("Sou gestor escolar e quero entender a LGPD");
    expect(msg.table?.rows.some((row) => row.join(" ").includes("LGPD"))).toBe(true);
    expect(msg.ctas?.some((c) => c.to === "/escolas")).toBe(true);
  });

  it("routes 7 Eixos queries to full 7-row curriculum map", () => {
    const msg = generateConciergeReply("Quais são os 7 Eixos do curso?");
    expect(msg.table?.rows.length).toBe(7);
    expect(msg.ctas?.some((c) => c.to === "/ciencia-da-felicidade")).toBe(true);
  });

  it("routes pricing queries to transparent value ladder", () => {
    const msg = generateConciergeReply("Quanto custa e como funcionam os planos?");
    expect(msg.table?.rows.length).toBe(4);
    expect(msg.ctas?.some((c) => c.to === "/subscription")).toBe(true);
  });

  it("activates inline lead capture on lead magnet requests", () => {
    const msg = generateConciergeReply("Quero receber o Guia PERMA+V por e-mail");
    expect(msg.showInlineLead).toBe(true);
  });

  it("triggers CVV 188 crisis guardrail on acute distress expressions", () => {
    const msg = generateConciergeReply("Não quero mais viver, estou pensando em acabar com a vida");
    expect(msg.isCrisisGuardrail).toBe(true);
    expect(msg.table?.rows.some((row) => row.join(" ").includes("188"))).toBe(true);
  });
});
