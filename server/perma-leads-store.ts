import crypto from "crypto";
import fs from "fs";
import path from "path";
import { getRecordStore, isEphemeralProductionRuntime } from "./storage/record-store.ts";

export type PermaZone = "atencao" | "desenvolvimento" | "forca";

export interface PermaLeadRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  email: string;
  audience: string;
  status: "iniciado" | "concluido";
  overallScore: number | null;
  overallZone: PermaZone | null;
  scores: {
    P: number | null;
    E: number | null;
    R: number | null;
    M: number | null;
    A: number | null;
    V: number | null;
  };
  topFocusPillar: string | null;
  recommendedModule: string | null;
  recommendedAxis: string | null;
  source: string;
}

interface AdminAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

const DATA_DIR = path.resolve(process.cwd(), "data");
const COLLECTION = "perma_leads";
const ADMIN_AUTH_FILE = path.resolve(DATA_DIR, "admin-leads-auth.json");

// In-memory session signing key (persists for server lifetime; env override supported).
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString("hex");
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function assertConfinedPath(targetPath: string): string {
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error("Path outside data directory");
  }
  return resolved;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function readJsonSafe<T>(filePath: string, fallback: T): T {
  const safePath = assertConfinedPath(filePath);
  try {
    if (!fs.existsSync(safePath)) return fallback;
    const raw = fs.readFileSync(safePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  ensureDataDir();
  const safePath = assertConfinedPath(filePath);
  const tmpPath = `${safePath}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), { encoding: "utf-8", mode: 0o600 });
  fs.renameSync(tmpPath, safePath);
}

// ─── Admin Passcode & First-Run Bootstrap ───────────────────────────────────

function getEnvPasscode(): string {
  return (process.env.ADMIN_LEADS_PASSCODE || "").trim();
}

function getStoredAuth(): AdminAuthRecord | null {
  return readJsonSafe<AdminAuthRecord | null>(ADMIN_AUTH_FILE, null);
}

export function getAdminAuthStatus(): { configuredViaEnv: boolean; needsSetup: boolean } {
  const envConfigured = getEnvPasscode().length >= 6;
  if (envConfigured) {
    return { configuredViaEnv: true, needsSetup: false };
  }
  if (isEphemeralProductionRuntime()) {
    // Fechado: sem senha por variável de ambiente, ninguém entra nem reivindica.
    return { configuredViaEnv: false, needsSetup: false };
  }
  const stored = getStoredAuth();
  return { configuredViaEnv: false, needsSetup: !stored };
}

export function setupInitialAdminPasscode(passcode: string): { ok: boolean; error?: string } {
  // Em produção (Cloud Run) o disco é temporário: uma senha "reivindicada" em
  // arquivo sumiria na próxima publicação e a rota de setup reabriria para
  // qualquer visitante. Em produção a senha vem só de ADMIN_LEADS_PASSCODE.
  if (isEphemeralProductionRuntime()) {
    return {
      ok: false,
      error: "Em produção, defina a senha administrativa pela variável ADMIN_LEADS_PASSCODE.",
    };
  }
  const status = getAdminAuthStatus();
  if (status.configuredViaEnv) {
    return { ok: false, error: "Senha administrativa já configurada via variável de ambiente." };
  }
  if (!status.needsSetup) {
    return { ok: false, error: "Senha administrativa já foi definida anteriormente." };
  }
  const clean = passcode.trim();
  if (clean.length < 8) {
    return { ok: false, error: "Escolha uma senha com pelo menos 8 caracteres." };
  }
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(clean, salt, 64).toString("hex");
  writeJsonAtomic(ADMIN_AUTH_FILE, {
    salt,
    hash,
    createdAt: new Date().toISOString(),
  } satisfies AdminAuthRecord);
  return { ok: true };
}

export function verifyAdminPasscode(passcode: string): boolean {
  const clean = passcode.trim();
  if (!clean) return false;

  const envPass = getEnvPasscode();
  if (envPass.length >= 6) {
    const a = crypto.createHash("sha256").update(clean).digest();
    const b = crypto.createHash("sha256").update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }

  if (isEphemeralProductionRuntime()) return false;
  const stored = getStoredAuth();
  if (!stored) return false;
  const derived = crypto.scryptSync(clean, stored.salt, 64);
  const expected = Buffer.from(stored.hash, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function issueAdminBearerToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      scope: "perma-leads-admin",
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(8).toString("hex"),
    }),
  ).toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyAdminBearerToken(authHeader?: string): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payloadB64)
    .digest("base64url");
  const a = Buffer.from(sigB64);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf-8")) as {
      scope?: string;
      exp?: number;
    };
    return parsed.scope === "perma-leads-admin" && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

// ─── Leads CRUD & Safe CSV Export ───────────────────────────────────────────

export async function listPermaLeads(): Promise<PermaLeadRecord[]> {
  const leads = await getRecordStore().list<PermaLeadRecord>(COLLECTION);
  return leads.sort((a, b) => (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt));
}

export interface UpsertPermaLeadInput {
  leadId?: string;
  name: string;
  email: string;
  audience?: string;
  status?: "iniciado" | "concluido";
  overallScore?: number | null;
  overallZone?: PermaZone | null;
  scores?: Partial<PermaLeadRecord["scores"]>;
  topFocusPillar?: string | null;
  recommendedModule?: string | null;
  recommendedAxis?: string | null;
  source?: string;
}

export async function upsertPermaLead(input: UpsertPermaLeadInput): Promise<PermaLeadRecord> {
  const store = getRecordStore();
  const now = new Date().toISOString();
  const normalizedEmail = input.email.trim().toLowerCase();
  const cleanName = input.name.trim();

  const prev = (
    await store.list<PermaLeadRecord>(COLLECTION, {
      match: input.leadId ? { id: input.leadId } : { email: normalizedEmail, status: "iniciado" },
      limit: 1,
    })
  )[0];

  if (prev) {
    const updated: PermaLeadRecord = {
      ...prev,
      updatedAt: now,
      name: cleanName || prev.name,
      email: normalizedEmail || prev.email,
      audience: input.audience || prev.audience,
      status: input.status ?? prev.status,
      overallScore: input.overallScore !== undefined ? input.overallScore : prev.overallScore,
      overallZone: input.overallZone !== undefined ? input.overallZone : prev.overallZone,
      scores: {
        P: input.scores?.P ?? prev.scores.P,
        E: input.scores?.E ?? prev.scores.E,
        R: input.scores?.R ?? prev.scores.R,
        M: input.scores?.M ?? prev.scores.M,
        A: input.scores?.A ?? prev.scores.A,
        V: input.scores?.V ?? prev.scores.V,
      },
      topFocusPillar: input.topFocusPillar !== undefined ? input.topFocusPillar : prev.topFocusPillar,
      recommendedModule:
        input.recommendedModule !== undefined ? input.recommendedModule : prev.recommendedModule,
      recommendedAxis:
        input.recommendedAxis !== undefined ? input.recommendedAxis : prev.recommendedAxis,
    };
    await store.put(COLLECTION, updated.id, updated);
    return updated;
  }

  const created: PermaLeadRecord = {
    id: `lead_${crypto.randomBytes(8).toString("hex")}`,
    createdAt: now,
    updatedAt: now,
    name: cleanName,
    email: normalizedEmail,
    audience: input.audience || "pessoal",
    status: input.status || "iniciado",
    overallScore: input.overallScore ?? null,
    overallZone: input.overallZone ?? null,
    scores: {
      P: input.scores?.P ?? null,
      E: input.scores?.E ?? null,
      R: input.scores?.R ?? null,
      M: input.scores?.M ?? null,
      A: input.scores?.A ?? null,
      V: input.scores?.V ?? null,
    },
    topFocusPillar: input.topFocusPillar ?? null,
    recommendedModule: input.recommendedModule ?? null,
    recommendedAxis: input.recommendedAxis ?? null,
    source: input.source || "teste_cientifico_felicidade_perma_v",
  };

  await store.put(COLLECTION, created.id, created);
  return created;
}

export async function deletePermaLead(id: string): Promise<boolean> {
  return getRecordStore().remove(COLLECTION, id);
}

function escapeCsvCell(value: string | number | null | undefined): string {
  const str = value === null || value === undefined ? "" : String(value);
  // Mitigate CSV/Excel formula injection (=, +, -, @, tab, CR)
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  const escaped = safe.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function serializePermaLeadsToCsv(leads: PermaLeadRecord[]): string {
  const headers = [
    "ID",
    "Data_Hora_Registro",
    "Nome",
    "Email",
    "Perfil",
    "Status",
    "Indice_Geral_PERMA_V",
    "Zona_Geral",
    "P_Emocoes_Positivas",
    "E_Engajamento",
    "R_Relacionamentos",
    "M_Significado",
    "A_Realizacao",
    "V_Vitalidade",
    "Pilar_Prioritario",
    "Modulo_Recomendado",
    "Eixo_Recomendado",
    "Origem",
  ];

  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.updatedAt || lead.createdAt,
      lead.name,
      lead.email,
      lead.audience,
      lead.status,
      lead.overallScore ?? "",
      lead.overallZone ?? "",
      lead.scores.P ?? "",
      lead.scores.E ?? "",
      lead.scores.R ?? "",
      lead.scores.M ?? "",
      lead.scores.A ?? "",
      lead.scores.V ?? "",
      lead.topFocusPillar ?? "",
      lead.recommendedModule ?? "",
      lead.recommendedAxis ?? "",
      lead.source,
    ]
      .map(escapeCsvCell)
      .join(";"),
  );

  // UTF-8 BOM + semicolon separator for flawless Brazilian Excel compatibility
  return `\uFEFF${headers.map(escapeCsvCell).join(";")}\r\n${rows.join("\r\n")}\r\n`;
}
