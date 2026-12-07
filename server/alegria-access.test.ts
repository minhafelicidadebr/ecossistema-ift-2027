import { describe, expect, it, vi } from "vitest";
import { checkAlegriaAccess, extractBearerToken, resolveAlegriaAccessConfig } from "./alegria-access.ts";

const JWT = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyLTEifQ.assinatura_123";

function configWith(response: Response | Error) {
  const fetchImpl = vi.fn(async () => {
    if (response instanceof Error) throw response;
    return response;
  });
  return {
    fetchImpl,
    config: {
      supabaseUrl: "https://exemplo.supabase.co/",
      anonKey: "anon-key",
      fetchImpl: fetchImpl as unknown as typeof fetch,
    },
  };
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

describe("guarda da IA da AlegrIA", () => {
  it("sem token: 401 e nenhuma chamada de rede", async () => {
    const { config, fetchImpl } = configWith(json({ allowed: true }));
    const result = await checkAlegriaAccess(undefined, config);
    expect(result).toMatchObject({ ok: false, status: 401, code: "auth_required" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("token malformado é recusado antes da rede", async () => {
    const { config, fetchImpl } = configWith(json({ allowed: true }));
    expect(extractBearerToken("Bearer nao-e-jwt")).toBeNull();
    expect((await checkAlegriaAccess("Bearer nao-e-jwt", config)).ok).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("repassa o JWT do usuário para enforce_ai_usage_limit('aledria-chat') com a chave anon", async () => {
    const { config, fetchImpl } = configWith(json({ allowed: true, limit: 9, used: 1, remaining: 8 }));
    const result = await checkAlegriaAccess(`Bearer ${JWT}`, config);
    expect(result).toMatchObject({ ok: true, usage: { remaining: 8 } });

    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://exemplo.supabase.co/rest/v1/rpc/enforce_ai_usage_limit");
    const headers = init.headers as Record<string, string>;
    expect(headers.apikey).toBe("anon-key");
    expect(headers.Authorization).toBe(`Bearer ${JWT}`);
    expect(JSON.parse(String(init.body))).toEqual({ _function_name: "aledria-chat" });
  });

  it("cota esgotada: 429 com horário de renovação", async () => {
    const { config } = configWith(json({ allowed: false, remaining: 0, reset_at: "2026-12-08T00:00:00Z" }));
    const result = await checkAlegriaAccess(`Bearer ${JWT}`, config);
    expect(result).toMatchObject({ ok: false, status: 429, code: "quota_exceeded", resetAt: "2026-12-08T00:00:00Z" });
  });

  it("menor sem consentimento do responsável: 403", async () => {
    const { config } = configWith(json({ allowed: false, reason: "guardian_consent_required" }));
    expect(await checkAlegriaAccess(`Bearer ${JWT}`, config)).toMatchObject({
      ok: false,
      status: 403,
      code: "guardian_consent_required",
    });
  });

  it("sessão expirada (RPC recusa o JWT): 401", async () => {
    const { config } = configWith(json({ message: "Authentication required" }, 400));
    expect(await checkAlegriaAccess(`Bearer ${JWT}`, config)).toMatchObject({ ok: false, status: 401 });
  });

  it("Supabase fora do ar ou sem configuração: falha fechada (503)", async () => {
    const down = configWith(new Error("ECONNREFUSED"));
    expect(await checkAlegriaAccess(`Bearer ${JWT}`, down.config)).toMatchObject({ ok: false, status: 503 });
    const broken = configWith(json({}, 500));
    expect(await checkAlegriaAccess(`Bearer ${JWT}`, broken.config)).toMatchObject({ ok: false, status: 503 });
    expect(await checkAlegriaAccess(`Bearer ${JWT}`, null)).toMatchObject({ ok: false, status: 503 });
  });

  it("lê a configuração das mesmas variáveis do front ou do servidor", () => {
    expect(resolveAlegriaAccessConfig({})).toBeNull();
    expect(
      resolveAlegriaAccessConfig({ VITE_SUPABASE_URL: "https://x.supabase.co", VITE_SUPABASE_PUBLISHABLE_KEY: "k" }),
    ).toEqual({ supabaseUrl: "https://x.supabase.co", anonKey: "k" });
  });
});
