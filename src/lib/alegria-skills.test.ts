import { describe, expect, it } from "vitest";
import {
  buildCrisisReply,
  buildVerifiedFallbackReply,
  isCrisisMessage,
  resolveRouteSkill,
  sanitizeCtaRoute,
} from "../../server/alegria-skills";

describe("alegria-skills ToT route-aware architecture", () => {
  it("resolves distinct sub-skills for all 3 apps and specific axes", () => {
    expect(resolveRouteSkill("/").skillId).toBe("skill-portal-ecossistema-completo");
    expect(resolveRouteSkill("/ciencia-do-bem-estar").skillId).toBe("skill-bem-estar-educacional");
    expect(resolveRouteSkill("/ciencia-da-felicidade").skillId).toBe("skill-curso-7-eixos");
    expect(resolveRouteSkill("/ciencia-da-felicidade/eixo-3").skillId).toBe("skill-curso-eixo-3");
    expect(resolveRouteSkill("/ciencia-da-felicidade/lab").skillId).toBe("skill-curso-lab");
    expect(resolveRouteSkill("/escolas").skillId).toBe("skill-gestao-escolar-lgpd");
    expect(resolveRouteSkill("/demonstracao/escola").appId).toBe("demo");
    expect(resolveRouteSkill("/inicio").skillId).toBe("skill-dashboard-aluno");
    expect(resolveRouteSkill("/docente").skillId).toBe("skill-dashboard-docente");
    expect(resolveRouteSkill("/admin").skillId).toBe("skill-dashboard-admin");
    expect(resolveRouteSkill("/escola").skillTitle).toContain("Painel da Escola");
  });

  it("triggers P0 crisis guardrail with CVV 188 and zero commercial CTAs", () => {
    expect(isCrisisMessage("estou pensando em me matar hoje")).toBe(true);
    expect(isCrisisMessage("quero aprender sobre o eixo 2")).toBe(false);

    const crisis = buildCrisisReply("Tutora · Bem-Estar Educacional");
    expect(crisis.isCrisisGuardrail).toBe(true);
    expect(JSON.stringify(crisis.table)).toContain("188");
    expect(JSON.stringify(crisis.table)).toContain("192");
  });

  it("enforces CTA route whitelist and remaps cross-page hashes safely", () => {
    expect(sanitizeCtaRoute("#modulos", "/ciencia-do-bem-estar")).toEqual({
      to: "#modulos",
      actionType: "scroll",
    });
    expect(sanitizeCtaRoute("#modulos", "/ciencia-da-felicidade")).toEqual({
      to: "/ciencia-do-bem-estar",
      actionType: "route",
    });
    expect(sanitizeCtaRoute("/rota-inventada-pela-ia", "/")).toEqual({
      to: "/ciencia-do-bem-estar",
      actionType: "route",
    });
    expect(sanitizeCtaRoute("/ciencia-da-felicidade/eixo-5", "/")).toEqual({
      to: "/ciencia-da-felicidade/eixo-5",
      actionType: "route",
    });
    expect(sanitizeCtaRoute("/docente", "/demonstracao")).toEqual({
      to: "/docente",
      actionType: "route",
    });
  });

  it("provides verified RAG fallback with structured tables, dashboards, pricing, and human WhatsApp", () => {
    const compare = buildVerifiedFallbackReply("comparar os 2 apps", "/", "comparar");
    expect(compare.table?.rows.length).toBeGreaterThanOrEqual(3);
    expect(compare.citations.length).toBeGreaterThan(0);

    const practice = buildVerifiedFallbackReply("estou ansioso com provas", "/ciencia-do-bem-estar", "pratica");
    expect(practice.learningCard?.duration).toBe("60s");
    expect(practice.citations).toContain("Killingsworth & Gilbert, 2010");

    const dash = buildVerifiedFallbackReply("quais dashboards existem?", "/inicio", "pagina");
    expect(dash.table?.rows.length).toBe(4);

    const pricing = buildVerifiedFallbackReply("quanto custa o plano?", "/", "pagina");
    expect(JSON.stringify(pricing.table)).toContain("R$ 29/mês");

    const human = buildVerifiedFallbackReply("quero falar com atendente humano no whatsapp", "/", "pagina");
    expect(human.body).toContain("+55 61 9 9564-8158");
    expect(human.showInlineLead).toBe(true);
  });

  it("synchronizes AlegrIA route sub-skills with the real 7 Axes and audited scientific citations", () => {
    const eixo4 = resolveRouteSkill("/ciencia-da-felicidade/eixo-4");
    expect(eixo4.pageLabel).toContain("Educação para a Felicidade");
    expect(eixo4.focusSummary).toContain("Cipriano et al., 2023");

    const eixo7 = resolveRouteSkill("/ciencia-da-felicidade/eixo-7");
    expect(eixo7.pageLabel).toContain("Relatório Mundial da Felicidade");
    expect(eixo7.focusSummary).toContain("Finlândia #1");
    expect(eixo7.focusSummary).toContain("Caring and Sharing");
  });
});
