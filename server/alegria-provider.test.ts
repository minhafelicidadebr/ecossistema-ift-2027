import { describe, expect, it } from "vitest";
import { isAlegriaAiConfigured, resolveAlegriaAiConfig } from "./alegria-provider.ts";

describe("provedor de IA da AlegrIA", () => {
  it("padrão: Gemini API na camada gratuita (travas ligadas)", () => {
    const config = resolveAlegriaAiConfig({ GEMINI_API_KEY: '"chave"' });
    expect(config).toMatchObject({ provider: "gemini-api", tier: "free", apiKey: "chave" });
    expect(isAlegriaAiConfigured(config)).toBe(true);
  });

  it("só 'paid' explícito desliga as travas na Gemini API", () => {
    expect(resolveAlegriaAiConfig({ ALEGRIA_AI_TIER: "pago" }).tier).toBe("free");
    expect(resolveAlegriaAiConfig({ ALEGRIA_AI_TIER: "PAID" }).tier).toBe("paid");
  });

  it("Vertex é sempre pago e usa projeto/região, sem chave", () => {
    const config = resolveAlegriaAiConfig({
      ALEGRIA_AI_PROVIDER: "vertex",
      ALEGRIA_AI_TIER: "free",
      GOOGLE_CLOUD_PROJECT: "meu-projeto",
      GEMINI_API_KEY: "ignorada",
    });
    expect(config).toMatchObject({ provider: "vertex", tier: "paid", project: "meu-projeto", location: "global" });
    expect(config.apiKey).toBeUndefined();
    expect(isAlegriaAiConfigured(config)).toBe(true);
    expect(isAlegriaAiConfigured(resolveAlegriaAiConfig({ ALEGRIA_AI_PROVIDER: "vertex" }))).toBe(false);
  });

  it("modelos configuráveis e provedor desligável", () => {
    const config = resolveAlegriaAiConfig({ ALEGRIA_AI_MODEL: "gemini-x", ALEGRIA_AI_FALLBACK_MODEL: "gemini-y" });
    expect(config).toMatchObject({ model: "gemini-x", fallbackModel: "gemini-y" });
    const off = resolveAlegriaAiConfig({ ALEGRIA_AI_PROVIDER: "off", GEMINI_API_KEY: "k" });
    expect(isAlegriaAiConfigured(off)).toBe(false);
  });
});
