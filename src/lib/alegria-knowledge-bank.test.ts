import { describe, expect, it } from "vitest";
import { resolveRouteSkill } from "../../server/alegria-skills";
import { resolveClientPageContext } from "@/lib/alegria-page-context";
import {
  CURATED_KNOWLEDGE_BANK,
  getCuratedEntriesForPage,
  matchCuratedKnowledgeAnswer,
} from "@/lib/alegria-knowledge-bank";
import {
  buildFacilitatorMailtoHref,
  buildFacilitatorWhatsAppHref,
  DEFAULT_FACILITATOR_CONFIG,
} from "@/lib/alegria-facilitator-config";

describe("AlegrIA Page-Aware Skills, Curated RAG Bank & Human Facilitator", () => {
  const labSlugs = [
    "respiracao",
    "roda-da-vida",
    "gratidao",
    "memoria",
    "mapa-mental",
    "termometro",
    "desafio-21",
    "hipoteses",
    "missoes",
  ];

  it("resolves distinct server and client page-aware skills with 4 clickable tags for all 9 Lab instruments", () => {
    for (const slug of labSlugs) {
      const route = `/ciencia-da-felicidade/lab/${slug}`;
      const serverSkill = resolveRouteSkill(route);
      const clientCtx = resolveClientPageContext(route);

      expect(serverSkill.skillId).toBe(`skill-lab-${slug}`);
      expect(clientCtx.pageTags.length).toBe(4);
      expect(clientCtx.welcomeMessage.ctas?.length).toBeGreaterThanOrEqual(2);
      expect(clientCtx.pageTagline.length).toBeGreaterThan(20);
    }
  });

  it("resolves Formação internal routes (/curso, /painel, /docente) and all 7 Axes cleanly", () => {
    expect(resolveRouteSkill("/ciencia-da-felicidade/curso").skillId).toBe("skill-curso-mapa");
    expect(resolveRouteSkill("/ciencia-da-felicidade/painel").skillId).toBe("skill-curso-painel");
    expect(resolveRouteSkill("/ciencia-da-felicidade/docente").skillId).toBe("skill-curso-docente");

    for (let axis = 1; axis <= 7; axis++) {
      const ctx = resolveClientPageContext(`/ciencia-da-felicidade/eixo-${axis}`);
      expect(ctx.skillTitle).toBe(`Mentora · Eixo ${axis}`);
      expect(ctx.pageTags.length).toBe(4);
    }
  });

  it("matches curated PAA v2.0 entries across page-specific and full-RAG queries", () => {
    expect(CURATED_KNOWLEDGE_BANK.length).toBeGreaterThanOrEqual(15);

    const pec = matchCuratedKnowledgeAnswer("A PEC 19/2010 foi aprovada?", "/ciencia-da-felicidade/eixo-5");
    expect(pec.entry.empathyLead).toContain("arquivada em 2014");

    const sigh = matchCuratedKnowledgeAnswer("Como funciona o Suspiro Fisiológico?", "/ciencia-da-felicidade/lab/respiracao");
    expect(sigh.entry.citations.join(" ")).toContain("Balban");

    const lally = matchCuratedKnowledgeAnswer("Hábitos levam 21 dias ou 66 dias?", "/ciencia-da-felicidade/lab/desafio-21");
    expect(lally.entry.body).toContain("66 dias");

    const pageEntries = getCuratedEntriesForPage("/ciencia-da-felicidade/lab/mapa-mental");
    expect(pageEntries.some((e) => e.id === "faq-lab-mapa-mental")).toBe(true);
  });

  it("builds contextual handoff links for the configurable human pedagogical facilitator", () => {
    const wa = buildFacilitatorWhatsAppHref(DEFAULT_FACILITATOR_CONFIG, {
      pageLabel: "Laboratório · Mapa Mental Científico",
      topic: "Prática do Laboratório",
      lastQuestion: "Como conectar PERMA+V ao DRIVER?",
    });
    expect(wa).toContain("https://wa.me/");
    expect(decodeURIComponent(wa)).toContain("Mapa Mental Científico");
    expect(decodeURIComponent(wa)).toContain("Prática do Laboratório");

    const mail = buildFacilitatorMailtoHref(DEFAULT_FACILITATOR_CONFIG, {
      pageLabel: "Eixo 4 · Educação",
      topic: "Aplicação em Escola / Turma",
    });
    expect(mail).toContain("mailto:");
    expect(decodeURIComponent(mail)).toContain("Eixo 4");
  });

  it("resolves GameLab skills, contexts, and curated PAA v2.0 answers for Academia da Felicidade, PERMA+V, and animated articles", () => {
    expect(resolveRouteSkill("/academia-felicidade").skillId).toBe("skill-academia-felicidade");
    expect(resolveRouteSkill("/perma").skillId).toBe("skill-gamelab-perma");
    expect(resolveRouteSkill("/artigos-interativos/somatic-emotion-map").skillId).toBe("skill-gamelab-somatico");
    expect(resolveRouteSkill("/artigos-interativos/christakis-social-contagion").skillId).toBe("skill-gamelab-conexoes");
    expect(resolveRouteSkill("/artigos-interativos/happiness-formula-nuance").skillId).toBe("skill-gamelab-formula");

    const somaticCtx = resolveClientPageContext("/artigos-interativos/somatic-emotion-map");
    expect(somaticCtx.pageTags.length).toBe(4);
    expect(somaticCtx.pageLabel).toContain("Laboratório Somático");
    expect(somaticCtx.pageLabel).toContain("Nummenmaa");

    const permaCtx = resolveClientPageContext("/perma");
    expect(permaCtx.pageTags.length).toBe(4);
    expect(permaCtx.pageTagline).toContain("Bosses");

    const somaticAns = matchCuratedKnowledgeAnswer(
      "O que significam as cores quentes e frias no mapa de 14 emoções?",
      "/artigos-interativos/somatic-emotion-map",
    );
    expect(somaticAns.entry.id).toBe("gamelab-atlas-somatico-14");
    expect(somaticAns.entry.citations.join(" ")).toContain("Nummenmaa");

    const connectionsAns = matchCuratedKnowledgeAnswer(
      "Como um bom-dia ao Seu João e Dona Cida chega ao 3º grau?",
      "/artigos-interativos/christakis-social-contagion",
    );
    expect(connectionsAns.entry.id).toBe("gamelab-contagio-3-graus");
    expect(connectionsAns.entry.citations.join(" ")).toContain("Fowler");

    const formulaAns = matchCuratedKnowledgeAnswer(
      "Os 40% da felicidade são matemática exata ou modelo HAP?",
      "/artigos-interativos/happiness-formula-nuance",
    );
    expect(formulaAns.entry.id).toBe("gamelab-observatorio-40-hap");
    expect(formulaAns.entry.body).toContain("Brown & Rohrer");

    const permaAns = matchCuratedKnowledgeAnswer(
      "Como vencer o Procrastinossauro e o FOMO na Arena PERMA+V?",
      "/perma",
    );
    expect(permaAns.entry.id).toBe("gamelab-arena-perma-bosses");
    expect(permaAns.entry.citations.join(" ")).toContain("Seligman");

    expect(resolveRouteSkill("/artigos-interativos/hedonic-treadmill-savoring").skillId).toBe(
      "skill-gamelab-hedonico",
    );
    expect(resolveRouteSkill("/artigos-interativos/harvard-85-years-life-sim").skillId).toBe(
      "skill-gamelab-harvard",
    );

    const hedonicCtx = resolveClientPageContext("/artigos-interativos/hedonic-treadmill-savoring");
    expect(hedonicCtx.pageTags.length).toBe(4);
    expect(hedonicCtx.evidenceBadge).toBe("GameLab · PAA v2.0");

    const harvardCtx = resolveClientPageContext("/artigos-interativos/harvard-85-years-life-sim");
    expect(harvardCtx.pageTags.length).toBe(4);
    expect(harvardCtx.evidenceBadge).toBe("GameLab · PAA v2.0");

    const hedonicAns = matchCuratedKnowledgeAnswer(
      "Como o Reset de Contraste de 48h do chocolate vence a Esteira Hedônica?",
      "/artigos-interativos/hedonic-treadmill-savoring",
    );
    expect(hedonicAns.entry.id).toBe("gamelab-esteira-hedonica-savoring");
    expect(hedonicAns.entry.citations.join(" ")).toContain("Quoidbach");

    const harvardAns = matchCuratedKnowledgeAnswer(
      "Por que vínculos aos 50 superam colesterol aos 80 no Estudo de Harvard e como usar o WISER?",
      "/artigos-interativos/harvard-85-years-life-sim",
    );
    expect(harvardAns.entry.id).toBe("gamelab-harvard-85-social-fitness");
    expect(harvardAns.entry.citations.join(" ")).toContain("Holt-Lunstad");
  });
});

