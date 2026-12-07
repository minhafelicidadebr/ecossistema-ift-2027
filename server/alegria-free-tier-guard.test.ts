import { describe, expect, it, vi } from "vitest";
import {
  decideAlegriaAiRoute,
  isConfirmedAdult,
  isSensitiveForFreeTier,
  redactPersonalData,
} from "./alegria-free-tier-guard.ts";

const AUTH = "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyLTEifQ.assinatura_123";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

function configWith(response: Response | Error) {
  const fetchImpl = vi.fn(async () => {
    if (response instanceof Error) throw response;
    return response;
  });
  return {
    fetchImpl,
    config: { supabaseUrl: "https://exemplo.supabase.co", anonKey: "anon", fetchImpl: fetchImpl as unknown as typeof fetch },
  };
}

describe("travas da camada gratuita da AlegrIA", () => {
  it("só libera adulto confirmado pelo servidor", async () => {
    const adult = configWith(json({ requires_consent: false, reason: "adult" }));
    expect(await isConfirmedAdult(AUTH, adult.config)).toBe("adult");
    const call = adult.fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(call[0]).toBe("https://exemplo.supabase.co/rest/v1/rpc/get_my_guardian_consent_status");

    for (const reason of ["unknown_birth_date", "minor_pending", "minor_granted", undefined]) {
      const other = configWith(json({ reason }));
      expect(await isConfirmedAdult(AUTH, other.config)).toBe("not_adult");
    }
  });

  it("falha na checagem de idade fecha (nunca libera o modelo)", async () => {
    expect(await isConfirmedAdult(AUTH, configWith(new Error("rede")).config)).toBe("unavailable");
    expect(await isConfirmedAdult(AUTH, configWith(json({}, 500)).config)).toBe("unavailable");
    expect(await isConfirmedAdult(undefined, configWith(json({ reason: "adult" })).config)).toBe("unavailable");
    expect(await isConfirmedAdult(AUTH, null)).toBe("unavailable");
  });

  it("detecta conteúdo emocional pessoal e temas sensíveis", () => {
    for (const text of [
      "Estou muito triste esses dias",
      "me sinto sozinha na escola",
      "tô ansioso com a prova",
      "Tenho depressão, o que faço?",
      "minha terapeuta disse que...",
      "sofro bullying na sala",
      "meu pai me bate",
      "fui vítima de assédio no trabalho",
    ]) {
      expect(isSensitiveForFreeTier(text), text).toBe(true);
    }
    for (const text of [
      "O que é o modelo PERMA?",
      "Explique o Eixo 3 do curso",
      "Quanto custa o plano para escolas?",
      "O que a ciência diz sobre gratidão?",
    ]) {
      expect(isSensitiveForFreeTier(text), text).toBe(false);
    }
  });

  it("remove dados pessoais óbvios", () => {
    const out = redactPersonalData(
      "Meu nome é Ana Souza, email ana@exemplo.com, CPF 123.456.789-09, tel (11) 98765-4321, CEP 01310-100",
    );
    expect(out).not.toMatch(/Ana Souza|ana@exemplo|123\.456|98765|01310/);
    expect(out).toContain("[dado removido]");
    expect(redactPersonalData("O que é o PERMA-V?")).toBe("O que é o PERMA-V?");
  });

  it("camada gratuita: menor vai para o acervo, adulto vai ao modelo com texto limpo", async () => {
    const minor = await decideAlegriaAiRoute({
      provider: "gemini-api",
      tier: "free",
      authorizationHeader: AUTH,
      accessConfig: configWith(json({ reason: "minor_granted" })).config,
      userTexts: ["O que é PERMA?"],
    });
    expect(minor).toEqual({ mode: "verified", reason: "minor_or_unknown_age" });

    const adult = await decideAlegriaAiRoute({
      provider: "gemini-api",
      tier: "free",
      authorizationHeader: AUTH,
      accessConfig: configWith(json({ reason: "adult" })).config,
      userTexts: ["O que é PERMA?"],
    });
    expect(adult.mode).toBe("live");
    if (adult.mode === "live") expect(adult.prepare("meu e-mail é a@b.com")).not.toContain("a@b.com");
  });

  it("camada gratuita: conteúdo sensível não chega ao modelo nem consulta a idade", async () => {
    const { config, fetchImpl } = configWith(json({ reason: "adult" }));
    const route = await decideAlegriaAiRoute({
      provider: "gemini-api",
      tier: "free",
      authorizationHeader: AUTH,
      accessConfig: config,
      userTexts: ["oi", "estou exausta e com medo"],
    });
    expect(route).toEqual({ mode: "verified", reason: "sensitive_content" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("Gemini API paga: sem travas de conteúdo, mas menor continua fora", async () => {
    const minor = await decideAlegriaAiRoute({
      provider: "gemini-api",
      tier: "paid",
      authorizationHeader: AUTH,
      accessConfig: configWith(json({ reason: "minor_granted" })).config,
      userTexts: ["estou triste"],
    });
    expect(minor).toEqual({ mode: "verified", reason: "minor_or_unknown_age" });
  });

  it("Vertex (pago): segue direto ao modelo", async () => {
    const route = await decideAlegriaAiRoute({
      provider: "vertex",
      tier: "paid",
      authorizationHeader: AUTH,
      accessConfig: null,
      userTexts: ["estou triste"],
    });
    expect(route.mode).toBe("live");
  });
});
