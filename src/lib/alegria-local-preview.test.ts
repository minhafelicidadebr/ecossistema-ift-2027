import { describe, expect, it, vi } from "vitest";
import { buildLocalPreview } from "./alegria-local-preview";

describe("prévia local para visitantes sem login", () => {
  it("responde com o acervo verificado e convida a entrar, sem chamar a IA", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const preview = buildLocalPreview("Estou ansioso com o vestibular");
    expect(preview.length).toBeGreaterThan(80);
    expect(preview).toContain("Entre na sua conta");
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});
