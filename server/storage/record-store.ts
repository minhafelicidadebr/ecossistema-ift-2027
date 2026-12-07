import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/**
 * Armazenamento persistente dos registros que o servidor Express grava
 * (leads, cotações, respostas NR-1, engajamento familiar).
 *
 * POR QUE EXISTE
 * No Cloud Run o disco do contêiner é temporário: tudo o que era gravado em
 * `data/*.json` e `.data/*.json` sumia a cada publicação, reinício ou nova
 * instância. Este módulo troca o arquivo pelo Supabase quando o servidor está
 * configurado, e mantém o arquivo JSON só para desenvolvimento local.
 *
 * SEGURANÇA
 * - O servidor NÃO usa a service role key (invariante do projeto). Ele chama
 *   RPCs `SECURITY DEFINER` com a chave pública (anon) e um segredo de servidor
 *   (`IFT_SERVER_STORE_SECRET`), conferido dentro do banco contra um hash.
 * - A tabela `server_records` tem RLS ligada e nenhuma policy: nem anon nem
 *   authenticated leem ou escrevem diretamente.
 * - Em produção sem Supabase configurado, a escrita falha de forma explícita
 *   em vez de gravar em disco temporário e perder dados em silêncio.
 */

export const SERVER_RECORD_COLLECTIONS = [
  "ecosystem_leads",
  "perma_leads",
  "family_engagements",
  "nr1_leads",
  "nr1_survey_responses",
  "nr1_documents",
  "nr1_subscription_intents",
  "saas_quotes",
] as const;

export type ServerRecordCollection = (typeof SERVER_RECORD_COLLECTIONS)[number];

export interface StoredRecord<T> {
  id: string;
  data: T;
}

export interface ListOptions {
  /** Filtro de igualdade sobre campos do registro (equivale a `data @> match`). */
  match?: Record<string, string | number | boolean>;
  limit?: number;
}

export interface RecordStore {
  readonly kind: "supabase" | "file";
  put<T>(collection: ServerRecordCollection, id: string, data: T): Promise<void>;
  list<T>(collection: ServerRecordCollection, options?: ListOptions): Promise<T[]>;
  remove(collection: ServerRecordCollection, id: string): Promise<boolean>;
}

export class RecordStoreUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RecordStoreUnavailableError";
  }
}

const DEFAULT_LIST_LIMIT = 5000;

function assertCollection(collection: string): asserts collection is ServerRecordCollection {
  if (!(SERVER_RECORD_COLLECTIONS as readonly string[]).includes(collection)) {
    throw new Error(`Coleção de servidor desconhecida: ${collection}`);
  }
}

function matches(data: unknown, match?: ListOptions["match"]): boolean {
  if (!match) return true;
  if (!data || typeof data !== "object") return false;
  const record = data as Record<string, unknown>;
  return Object.entries(match).every(([key, value]) => record[key] === value);
}

// ─── Supabase (produção) ─────────────────────────────────────────────────────

export interface SupabaseRecordStoreConfig {
  url: string;
  anonKey: string;
  serverSecret: string;
  fetchImpl?: typeof fetch;
}

export class SupabaseRecordStore implements RecordStore {
  readonly kind = "supabase" as const;
  private readonly fetchImpl: typeof fetch;

  constructor(private readonly config: SupabaseRecordStoreConfig) {
    this.fetchImpl = config.fetchImpl ?? fetch;
  }

  private async rpc<R>(fn: string, args: Record<string, unknown>): Promise<R> {
    const endpoint = `${this.config.url.replace(/\/+$/, "")}/rest/v1/rpc/${fn}`;
    const response = await this.fetchImpl(endpoint, {
      method: "POST",
      headers: {
        apikey: this.config.anonKey,
        Authorization: `Bearer ${this.config.anonKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_secret: this.config.serverSecret, ...args }),
    });
    if (!response.ok) {
      // Nunca repassa o corpo da resposta (pode ecoar parâmetros) para logs públicos.
      throw new RecordStoreUnavailableError(`Supabase RPC ${fn} falhou com HTTP ${response.status}.`);
    }
    const text = await response.text();
    return (text ? JSON.parse(text) : null) as R;
  }

  async put<T>(collection: ServerRecordCollection, id: string, data: T): Promise<void> {
    assertCollection(collection);
    await this.rpc("server_record_put", { p_collection: collection, p_id: id, p_data: data });
  }

  async list<T>(collection: ServerRecordCollection, options: ListOptions = {}): Promise<T[]> {
    assertCollection(collection);
    const rows = await this.rpc<Array<{ id: string; data: T }> | null>("server_record_list", {
      p_collection: collection,
      p_match: options.match ?? {},
      p_limit: options.limit ?? DEFAULT_LIST_LIMIT,
    });
    return (rows ?? []).map((row) => row.data);
  }

  async remove(collection: ServerRecordCollection, id: string): Promise<boolean> {
    assertCollection(collection);
    const deleted = await this.rpc<boolean | null>("server_record_delete", {
      p_collection: collection,
      p_id: id,
    });
    return deleted === true;
  }
}

// ─── Arquivo JSON (desenvolvimento local) ────────────────────────────────────

interface FileShape {
  version: 2;
  // Ordem = mais recente primeiro.
  records: Array<{ id: string; data: unknown }>;
}

export class FileRecordStore implements RecordStore {
  readonly kind = "file" as const;

  constructor(private readonly dir: string) {}

  private pathFor(collection: ServerRecordCollection): string {
    assertCollection(collection);
    return path.join(this.dir, `${collection}.json`);
  }

  private read(collection: ServerRecordCollection): FileShape {
    const file = this.pathFor(collection);
    try {
      if (!fs.existsSync(file)) return { version: 2, records: [] };
      const parsed = JSON.parse(fs.readFileSync(file, "utf8")) as Partial<FileShape>;
      return { version: 2, records: Array.isArray(parsed.records) ? parsed.records : [] };
    } catch {
      return { version: 2, records: [] };
    }
  }

  private write(collection: ServerRecordCollection, data: FileShape): void {
    if (!fs.existsSync(this.dir)) fs.mkdirSync(this.dir, { recursive: true, mode: 0o700 });
    const file = this.pathFor(collection);
    const tmp = `${file}.${crypto.randomBytes(4).toString("hex")}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { encoding: "utf8", mode: 0o600 });
    fs.renameSync(tmp, file);
  }

  async put<T>(collection: ServerRecordCollection, id: string, data: T): Promise<void> {
    const store = this.read(collection);
    const idx = store.records.findIndex((r) => r.id === id);
    if (idx >= 0) {
      store.records[idx] = { id, data };
    } else {
      store.records.unshift({ id, data });
    }
    this.write(collection, store);
  }

  async list<T>(collection: ServerRecordCollection, options: ListOptions = {}): Promise<T[]> {
    const limit = options.limit ?? DEFAULT_LIST_LIMIT;
    return this.read(collection)
      .records.filter((r) => matches(r.data, options.match))
      .slice(0, limit)
      .map((r) => r.data as T);
  }

  async remove(collection: ServerRecordCollection, id: string): Promise<boolean> {
    const store = this.read(collection);
    const next = store.records.filter((r) => r.id !== id);
    if (next.length === store.records.length) return false;
    this.write(collection, { version: 2, records: next });
    return true;
  }
}

// ─── Store que recusa gravar (produção sem Supabase) ────────────────────────

export class UnavailableRecordStore implements RecordStore {
  readonly kind = "file" as const;
  private fail(): never {
    throw new RecordStoreUnavailableError(
      "Armazenamento persistente não configurado: defina SUPABASE_URL, SUPABASE_ANON_KEY e IFT_SERVER_STORE_SECRET.",
    );
  }
  async put(): Promise<void> {
    this.fail();
  }
  async list<T>(): Promise<T[]> {
    this.fail();
  }
  async remove(): Promise<boolean> {
    this.fail();
  }
}

// ─── Seleção conforme o ambiente ─────────────────────────────────────────────

type Env = Record<string, string | undefined>;

/** Cloud Run define K_SERVICE; NODE_ENV=production cobre outros hosts. */
export function isEphemeralProductionRuntime(env: Env = process.env): boolean {
  return Boolean(env.K_SERVICE?.trim()) || env.NODE_ENV === "production";
}

export function resolveRecordStore(env: Env = process.env, cwd = process.cwd()): RecordStore {
  const url = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || "").trim();
  const anonKey = (
    env.SUPABASE_ANON_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ""
  ).trim();
  const serverSecret = (env.IFT_SERVER_STORE_SECRET || "").trim();

  if (url && anonKey && serverSecret.length >= 32) {
    return new SupabaseRecordStore({ url, anonKey, serverSecret });
  }
  if (isEphemeralProductionRuntime(env)) {
    return new UnavailableRecordStore();
  }
  return new FileRecordStore(path.resolve(cwd, ".data", "records"));
}

let activeStore: RecordStore | null = null;

export function getRecordStore(): RecordStore {
  if (!activeStore) {
    activeStore = resolveRecordStore();
    if (activeStore instanceof UnavailableRecordStore) {
      console.error(
        "[record-store] Produção sem Supabase configurado: gravações de leads e NR-1 vão falhar até definir IFT_SERVER_STORE_SECRET e as variáveis do Supabase.",
      );
    } else {
      console.log(`[record-store] usando armazenamento: ${activeStore.kind}`);
    }
  }
  return activeStore;
}

/** Só para testes. */
export function setRecordStoreForTests(store: RecordStore | null): void {
  activeStore = store;
}
