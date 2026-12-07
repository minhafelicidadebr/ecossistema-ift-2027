import { describe, expect, it } from "vitest";
import { verifySandboxAccessKey } from "./demo-sandbox-core";
import { DEMO_PROFILES } from "./demo-sandbox-data";

describe("DemoSandbox — validação da chave de demonstração e catálogo de 5 perfis", () => {
  it("aceita a chave de demonstração válida (insensível a maiúsculas e espaços)", async () => {
    expect(await verifySandboxAccessKey("luzpazeamor")).toBe(true);
    expect(await verifySandboxAccessKey("  LUZPAZEAMOR  ")).toBe(true);
  });

  it("rejeita chaves inválidas ou vazias", async () => {
    expect(await verifySandboxAccessKey("")).toBe(false);
    expect(await verifySandboxAccessKey("   ")).toBe(false);
    expect(await verifySandboxAccessKey("senha-errada")).toBe(false);
  });

  it("disponibiliza todos os 5 perfis fictícios (2 alunos, 2 docentes e 1 escola)", () => {
    expect(DEMO_PROFILES).toHaveLength(5);
    const ids = DEMO_PROFILES.map((p) => p.id);
    expect(ids).toEqual([
      "estudante-bem-estar",
      "estudante-curso-7-eixos",
      "docente-bem-estar",
      "docente-curso-7-eixos",
      "gestor-escolar",
    ]);
  });
});
