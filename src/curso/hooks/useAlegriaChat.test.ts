import { describe, expect, it } from "vitest";
import {
  buildModuleContextSummary,
  resolveAxisWorkspacePath,
} from "./useAlegriaChat";
import {
  buildStreamSystemPrompt,
  resolveRouteSkill,
} from "../../../server/alegria-skills";

describe("useAlegriaChat Axis + Module Skill Synchronization", () => {
  it("resolves numeric axis IDs 1..7 to canonical Axis learning paths", () => {
    for (let i = 1; i <= 7; i += 1) {
      expect(resolveAxisWorkspacePath(String(i))).toBe(
        `/ciencia-da-felicidade/eixo-${i}/aprender`,
      );
    }
  });

  it("resolves axis-prefixed IDs and full URLs cleanly", () => {
    expect(resolveAxisWorkspacePath("axis-3")).toBe(
      "/ciencia-da-felicidade/eixo-3/aprender",
    );
    expect(resolveAxisWorkspacePath("/ciencia-da-felicidade/eixo-6/aprender")).toBe(
      "/ciencia-da-felicidade/eixo-6/aprender",
    );
    expect(resolveAxisWorkspacePath(undefined)).toBe("/ciencia-da-felicidade");
    expect(resolveAxisWorkspacePath("invalid")).toBe("/ciencia-da-felicidade");
  });

  it("activates the exact dedicated Eixo 1..7 server skill for every axis workspace", () => {
    for (let i = 1; i <= 7; i += 1) {
      const path = resolveAxisWorkspacePath(String(i));
      const skill = resolveRouteSkill(path);
      expect(skill.skillId).toBe(`skill-curso-eixo-${i}`);
    }
  });

  it("builds a bounded module context summary carrying title, scientist, and reference", () => {
    const summary = buildModuleContextSummary("1", {
      id: "m1-1",
      title: "Fundamentos Filosóficos e Científicos da Felicidade",
      scientist: "Aristóteles; Martin Seligman",
      keyInsight:
        "A eudaimonia integra propósito, virtude e engajamento além do prazer imediato.",
      reference: "Seligman (2011). Flourish. Free Press.",
    });

    expect(summary).toContain("Eixo 01");
    expect(summary).toContain("Fundamentos Filosóficos");
    expect(summary).toContain("Aristóteles; Martin Seligman");
    expect(summary.length).toBeLessThanOrEqual(580);
  });

  it("injects Cognitive Depth directives into the streaming system prompt", () => {
    const eixo1Path = resolveAxisWorkspacePath("1");
    const eixo6Path = resolveAxisWorkspacePath("6");
    const academicPrompt = buildStreamSystemPrompt(
      resolveRouteSkill(eixo1Path),
      "Módulo: Fundamentos",
      "Explique PERMA+V",
      eixo1Path,
      "academico",
    );
    const practicalPrompt = buildStreamSystemPrompt(
      resolveRouteSkill(eixo6Path),
      "Módulo: Liderança",
      "Segurança psicológica na equipe",
      eixo6Path,
      "pratico",
    );

    expect(academicPrompt).toContain("ACADÊMICO");
    expect(practicalPrompt).toContain("PRÁTICO");
  });
});
