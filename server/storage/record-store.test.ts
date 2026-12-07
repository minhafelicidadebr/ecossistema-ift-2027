import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  FileRecordStore,
  RecordStoreUnavailableError,
  SupabaseRecordStore,
  UnavailableRecordStore,
  resolveRecordStore,
  setRecordStoreForTests,
} from "./record-store.ts";

const SECRET = "a".repeat(64);

describe("FileRecordStore (desenvolvimento)", () => {
  let dir: string;
  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "ift-records-"));
  });
  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it("grava, lista (mais recente primeiro), filtra, atualiza e remove", async () => {
    const store = new FileRecordStore(dir);
    await store.put("nr1_leads", "a", { id: "a", token: "t1" });
    await store.put("nr1_leads", "b", { id: "b", token: "t2" });
    expect((await store.list<{ id: string }>("nr1_leads")).map((r) => r.id)).toEqual(["b", "a"]);
    expect(await store.list("nr1_leads", { match: { token: "t1" } })).toEqual([{ id: "a", token: "t1" }]);

    await store.put("nr1_leads", "a", { id: "a", token: "t9" });
    expect(await store.list("nr1_leads", { match: { token: "t9" } })).toHaveLength(1);
    expect(await store.list("nr1_leads")).toHaveLength(2);

    expect(await store.remove("nr1_leads", "a")).toBe(true);
    expect(await store.remove("nr1_leads", "a")).toBe(false);
    expect(await store.list("nr1_leads")).toHaveLength(1);
  });

  it("recusa coleções fora da lista", async () => {
    const store = new FileRecordStore(dir);
    // @ts-expect-error coleção inválida de propósito
    await expect(store.put("../../etc", "x", {})).rejects.toThrow(/desconhecida/);
  });
});

describe("SupabaseRecordStore (produção)", () => {
  it("chama a RPC com a chave anon e o segredo do servidor, nunca a service role", async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify([{ id: "x", data: { id: "x" } }]), { status: 200 }));
    const store = new SupabaseRecordStore({
      url: "https://exemplo.supabase.co/",
      anonKey: "anon-key",
      serverSecret: SECRET,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });

    const rows = await store.list("nr1_survey_responses", { match: { token: "abc" } });
    expect(rows).toEqual([{ id: "x" }]);

    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://exemplo.supabase.co/rest/v1/rpc/server_record_list");
    const headers = init.headers as Record<string, string>;
    expect(headers.apikey).toBe("anon-key");
    expect(headers.Authorization).toBe("Bearer anon-key");
    expect(JSON.parse(String(init.body))).toEqual({
      p_secret: SECRET,
      p_collection: "nr1_survey_responses",
      p_match: { token: "abc" },
      p_limit: 5000,
    });
  });

  it("falha com erro próprio, sem repassar o corpo da resposta", async () => {
    const fetchImpl = vi.fn(async () => new Response("server store secret rejected p_secret=...", { status: 401 }));
    const store = new SupabaseRecordStore({
      url: "https://exemplo.supabase.co",
      anonKey: "anon-key",
      serverSecret: SECRET,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    const error = await store.put("perma_leads", "x", { id: "x" }).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(RecordStoreUnavailableError);
    expect(String((error as Error).message)).not.toContain("p_secret");
  });
});

describe("resolveRecordStore", () => {
  const supabaseEnv = {
    SUPABASE_URL: "https://exemplo.supabase.co",
    SUPABASE_ANON_KEY: "anon-key",
    IFT_SERVER_STORE_SECRET: SECRET,
  };

  it("usa Supabase quando URL, chave pública e segredo estão definidos", () => {
    expect(resolveRecordStore({ ...supabaseEnv, K_SERVICE: "app" }).kind).toBe("supabase");
  });

  it("recusa gravar em disco temporário no Cloud Run sem Supabase", () => {
    expect(resolveRecordStore({ K_SERVICE: "app" })).toBeInstanceOf(UnavailableRecordStore);
    expect(resolveRecordStore({ NODE_ENV: "production" })).toBeInstanceOf(UnavailableRecordStore);
  });

  it("ignora segredo curto demais", () => {
    expect(
      resolveRecordStore({ ...supabaseEnv, IFT_SERVER_STORE_SECRET: "curto", K_SERVICE: "app" }),
    ).toBeInstanceOf(UnavailableRecordStore);
  });

  it("usa arquivo local só em desenvolvimento", () => {
    expect(resolveRecordStore({}, os.tmpdir()).kind).toBe("file");
  });

  it("store indisponível rejeita leitura e escrita", async () => {
    const store = new UnavailableRecordStore();
    await expect(store.put()).rejects.toBeInstanceOf(RecordStoreUnavailableError);
    await expect(store.list()).rejects.toBeInstanceOf(RecordStoreUnavailableError);
  });
});

describe("módulos do servidor sobre o armazenamento", () => {
  let dir: string;
  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "ift-records-"));
    setRecordStoreForTests(new FileRecordStore(dir));
  });
  afterEach(() => {
    setRecordStoreForTests(null);
    vi.unstubAllEnvs();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it("NR-1: agregado anônimo só aparece a partir de 5 respostas do mesmo token", async () => {
    const { recordNr1SurveyResponse, getNr1SurveyAggregate } = await import("../nr1/nr1-store.ts");
    for (let i = 0; i < 4; i += 1) {
      await recordNr1SurveyResponse({ token: "ciclo-1", unitLabel: "RH", scores: { demanda: 2 + i } });
    }
    await recordNr1SurveyResponse({ token: "outro", unitLabel: "TI", scores: { demanda: 5 } });
    expect((await getNr1SurveyAggregate("ciclo-1")).suppressed).toBe(true);

    const fifth = await recordNr1SurveyResponse({ token: "ciclo-1", unitLabel: "RH", scores: { demanda: 4 } });
    expect(fifth.countForToken).toBe(5);
    const aggregate = await getNr1SurveyAggregate("ciclo-1");
    expect(aggregate.suppressed).toBe(false);
    expect(aggregate.averages).toEqual({ demanda: 3.6 });
  });

  it("PERMA-V: reaproveita o lead 'iniciado' do mesmo e-mail e conclui", async () => {
    const { upsertPermaLead, listPermaLeads } = await import("../perma-leads-store.ts");
    const first = await upsertPermaLead({ name: "Ana", email: "Ana@Exemplo.com" });
    const done = await upsertPermaLead({ name: "Ana", email: "ana@exemplo.com", status: "concluido", overallScore: 7.5 });
    expect(done.id).toBe(first.id);
    const leads = await listPermaLeads();
    expect(leads).toHaveLength(1);
    expect(leads[0].status).toBe("concluido");
  });

  it("Ecossistema: atualiza estágio e remove lead", async () => {
    const { createEcosystemLead, updateEcosystemLead, deleteEcosystemLead, listEcosystemLeads } = await import(
      "../ecosystem-leads-store.ts"
    );
    const created = await createEcosystemLead({
      category: "escola_piloto",
      name: "Bruno Lima",
      organization: "Escola Teste",
      email: "bruno@escola.org",
    });
    expect(created.ok).toBe(true);
    const id = created.lead!.id;
    const updated = await updateEcosystemLead(id, { stage: "proposta" });
    expect(updated.lead?.stage).toBe("proposta");
    expect((await listEcosystemLeads({ stage: "proposta" })).map((l) => l.id)).toEqual([id]);
    expect(await deleteEcosystemLead(id)).toBe(true);
    expect(await listEcosystemLeads()).toHaveLength(0);
  });

  it("produção: rotas de senha de admin não reabrem para reivindicação", async () => {
    vi.stubEnv("K_SERVICE", "app");
    vi.stubEnv("NR1_ADMIN_PASSCODE", "");
    vi.stubEnv("ADMIN_LEADS_PASSCODE", "");
    const nr1 = await import("../nr1/nr1-store.ts");
    const perma = await import("../perma-leads-store.ts");
    expect(nr1.getNr1AdminAuthStatus().source).toBe("env_required");
    expect(nr1.claimNr1AdminPasscode("qualquer-senha-longa").ok).toBe(false);
    expect(nr1.verifyNr1AdminPasscode("qualquer-senha-longa")).toBe(false);
    expect(perma.getAdminAuthStatus().needsSetup).toBe(false);
    expect(perma.setupInitialAdminPasscode("qualquer-senha-longa").ok).toBe(false);
    expect(perma.verifyAdminPasscode("qualquer-senha-longa")).toBe(false);
  });
});

describe("migration server_record_store", () => {
  const sql = fs.readFileSync(
    path.resolve(__dirname, "../../supabase/migrations/20261207120000_server_record_store.sql"),
    "utf8",
  );

  it("liga RLS, revoga acesso direto e não cria policy", () => {
    expect(sql).toContain("ALTER TABLE public.server_records ENABLE ROW LEVEL SECURITY;");
    expect(sql).toContain("ALTER TABLE public.server_store_secret ENABLE ROW LEVEL SECURITY;");
    expect(sql).toContain("REVOKE ALL ON public.server_records FROM PUBLIC, anon, authenticated;");
    expect(sql).toContain("REVOKE ALL ON public.server_store_secret FROM PUBLIC, anon, authenticated;");
    expect(sql).not.toMatch(/CREATE POLICY/i);
  });

  it("toda RPC é SECURITY DEFINER com search_path fixo e checa o segredo primeiro", () => {
    const definers = sql.match(/SECURITY DEFINER\s+SET search_path = public/g) ?? [];
    expect(definers).toHaveLength(4);
    expect(sql.match(/PERFORM public\.assert_server_store_secret\(p_secret\);/g)).toHaveLength(3);
    expect(sql).toContain(
      "REVOKE EXECUTE ON FUNCTION public.assert_server_store_secret(text) FROM PUBLIC, anon, authenticated;",
    );
    expect(sql).not.toMatch(/GRANT EXECUTE ON FUNCTION[^;]*TO[^;]*authenticated/);
  });

  it("guarda só o hash do segredo, nunca o valor", () => {
    expect(sql).toMatch(/secret_sha256 text NOT NULL CHECK \(secret_sha256 ~ '\^\[0-9a-f\]\{64\}\$'\)/);
    expect(sql).not.toMatch(/SERVICE_ROLE_KEY/);
  });
});
