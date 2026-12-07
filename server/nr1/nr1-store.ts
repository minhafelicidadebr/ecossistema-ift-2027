import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { getRecordStore, isEphemeralProductionRuntime } from "../storage/record-store.ts";

export interface Nr1LeadRecord {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  employeesBand: string;
  interest: "piloto" | "essencial" | "governanca" | "consultoria";
  notes?: string;
  createdAt: string;
}

export interface Nr1SurveyResponseRecord {
  id: string;
  token: string;
  unitLabel: string;
  scores: Record<string, number>;
  submittedAt: string;
}

export interface Nr1DocumentRecord {
  id: string;
  cycleId: string;
  kind: string;
  title: string;
  version: string;
  summary: string;
  sections: Array<{ heading: string; body: string }>;
  generatedAt: string;
}

export interface Nr1SubscriptionIntentRecord {
  id: string;
  planCode: string;
  companyName: string;
  email: string;
  billingCycle: "mensal" | "anual";
  amountBrl: number;
  status: "pending_checkout" | "active" | "cancelled";
  provider: "mercado_pago" | "faturamento_b2b";
  createdAt: string;
}

export interface SaasQuoteRecord {
  id: string;
  organization: string;
  contactName: string;
  email: string;
  segment: "individual" | "escola" | "empresa" | "consultoria";
  billingCycle: "mensal" | "anual";
  selectedApps: string[];
  bundleName: string;
  monthlyTotalBrl: number;
  annualTotalBrl: number;
  entitlementStatus: "reserved_trial" | "proposal_sent";
  createdAt: string;
}

// Só a senha administrativa reivindicada em desenvolvimento fica em arquivo.
// Os registros (leads, respostas, documentos, intenções, cotações) vão para o
// armazenamento persistente (Supabase em produção) via getRecordStore().
interface Nr1AdminAuthFile {
  adminPasscodeHash?: { salt: string; hash: string };
}

const DATA_DIR = path.resolve(process.cwd(), ".data");
const NR1_ADMIN_AUTH_FILE = path.join(DATA_DIR, "nr1-admin-auth.json");
const SESSION_SECRET =
  process.env.NR1_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString("hex");
const K_ANONYMITY_THRESHOLD = 5;

function readAdminAuth(): Nr1AdminAuthFile {
  try {
    if (!fs.existsSync(NR1_ADMIN_AUTH_FILE)) return {};
    return JSON.parse(fs.readFileSync(NR1_ADMIN_AUTH_FILE, "utf8")) as Nr1AdminAuthFile;
  } catch {
    return {};
  }
}

function saveAdminAuth(data: Nr1AdminAuthFile): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
  fs.writeFileSync(NR1_ADMIN_AUTH_FILE, JSON.stringify(data, null, 2), { encoding: "utf8", mode: 0o600 });
}

function hashPasscode(passcode: string, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(passcode, salt, 64).toString("hex");
  return { salt, hash };
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getNr1AdminAuthStatus() {
  const envPass = process.env.NR1_ADMIN_PASSCODE?.trim();
  if (envPass) return { configured: true, source: "env" };
  if (isEphemeralProductionRuntime()) {
    // Em produção a senha vem só de NR1_ADMIN_PASSCODE; sem ela, fica fechado
    // (e não "unclaimed", que convidaria qualquer visitante a reivindicar).
    return { configured: false, source: "env_required" };
  }
  const auth = readAdminAuth();
  return {
    configured: Boolean(auth.adminPasscodeHash),
    source: auth.adminPasscodeHash ? "claimed" : "unclaimed",
  };
}

export function claimNr1AdminPasscode(passcode: string): { ok: true } | { ok: false; error: string } {
  if (process.env.NR1_ADMIN_PASSCODE?.trim()) {
    return { ok: false, error: "Senha administrativa já definida via variável de ambiente." };
  }
  if (isEphemeralProductionRuntime()) {
    return { ok: false, error: "Em produção, defina a senha administrativa NR-1 pela variável NR1_ADMIN_PASSCODE." };
  }
  const auth = readAdminAuth();
  if (auth.adminPasscodeHash) {
    return { ok: false, error: "Senha administrativa NR-1 já configurada." };
  }
  saveAdminAuth({ adminPasscodeHash: hashPasscode(passcode) });
  return { ok: true };
}

export function verifyNr1AdminPasscode(passcode: string): boolean {
  const envPass = process.env.NR1_ADMIN_PASSCODE?.trim();
  if (envPass) {
    return timingSafeEqualStr(passcode, envPass);
  }
  if (isEphemeralProductionRuntime()) return false;
  const { adminPasscodeHash } = readAdminAuth();
  if (!adminPasscodeHash) return false;
  const candidate = hashPasscode(passcode, adminPasscodeHash.salt);
  return timingSafeEqualStr(candidate.hash, adminPasscodeHash.hash);
}

export function issueNr1AdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      scope: "nr1_corporate_admin",
      exp: Date.now() + 1000 * 60 * 60 * 8,
    }),
  ).toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyNr1AdminToken(authHeader?: string): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.slice(7).trim();
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  if (!timingSafeEqualStr(sig, expected)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      scope?: string;
      exp?: number;
    };
    return decoded.scope === "nr1_corporate_admin" && typeof decoded.exp === "number" && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export async function addNr1Lead(input: Omit<Nr1LeadRecord, "id" | "createdAt">): Promise<Nr1LeadRecord> {
  const record: Nr1LeadRecord = {
    ...input,
    id: `nr1_lead_${crypto.randomBytes(6).toString("hex")}`,
    createdAt: new Date().toISOString(),
  };
  await getRecordStore().put("nr1_leads", record.id, record);
  return record;
}

export async function listNr1Leads(): Promise<Nr1LeadRecord[]> {
  return getRecordStore().list<Nr1LeadRecord>("nr1_leads");
}

async function listSurveyResponsesForToken(token: string): Promise<Nr1SurveyResponseRecord[]> {
  return getRecordStore().list<Nr1SurveyResponseRecord>("nr1_survey_responses", { match: { token } });
}

export async function recordNr1SurveyResponse(
  input: Omit<Nr1SurveyResponseRecord, "id" | "submittedAt">,
): Promise<{ id: string; countForToken: number; suppressedForPrivacy: boolean }> {
  const record: Nr1SurveyResponseRecord = {
    ...input,
    id: `nr1_resp_${crypto.randomBytes(6).toString("hex")}`,
    submittedAt: new Date().toISOString(),
  };
  await getRecordStore().put("nr1_survey_responses", record.id, record);
  const countForToken = (await listSurveyResponsesForToken(input.token)).length;
  return {
    id: record.id,
    countForToken,
    suppressedForPrivacy: countForToken < K_ANONYMITY_THRESHOLD,
  };
}

export function aggregateNr1SurveyResponses(token: string, responses: Nr1SurveyResponseRecord[]) {
  const count = responses.length;
  if (count < K_ANONYMITY_THRESHOLD) {
    return {
      token,
      count,
      kThreshold: K_ANONYMITY_THRESHOLD,
      suppressed: true,
      averages: null,
      notice: `Privacy Vault ativo: resultados agregados só são exibidos a partir de ${K_ANONYMITY_THRESHOLD} respostas anônimas.`,
    };
  }
  const sums: Record<string, number> = {};
  const counts: Record<string, number> = {};
  for (const r of responses) {
    for (const [k, v] of Object.entries(r.scores)) {
      if (typeof v === "number" && Number.isFinite(v)) {
        sums[k] = (sums[k] ?? 0) + v;
        counts[k] = (counts[k] ?? 0) + 1;
      }
    }
  }
  const averages: Record<string, number> = {};
  for (const key of Object.keys(sums)) {
    averages[key] = Math.round((sums[key] / counts[key]) * 10) / 10;
  }
  return {
    token,
    count,
    kThreshold: K_ANONYMITY_THRESHOLD,
    suppressed: false,
    averages,
    notice: "Amostra suficiente para leitura agregada anônima.",
  };
}

export async function getNr1SurveyAggregate(token: string) {
  return aggregateNr1SurveyResponses(token, await listSurveyResponsesForToken(token));
}

export async function saveNr1Document(
  doc: Omit<Nr1DocumentRecord, "id" | "generatedAt">,
): Promise<Nr1DocumentRecord> {
  const record: Nr1DocumentRecord = {
    ...doc,
    id: `nr1_doc_${crypto.randomBytes(6).toString("hex")}`,
    generatedAt: new Date().toISOString(),
  };
  await getRecordStore().put("nr1_documents", record.id, record);
  return record;
}

export async function listNr1Documents(): Promise<Nr1DocumentRecord[]> {
  return getRecordStore().list<Nr1DocumentRecord>("nr1_documents");
}

export async function createNr1SubscriptionIntent(
  input: Omit<Nr1SubscriptionIntentRecord, "id" | "createdAt">,
): Promise<Nr1SubscriptionIntentRecord> {
  const record: Nr1SubscriptionIntentRecord = {
    ...input,
    id: `nr1_sub_${crypto.randomBytes(6).toString("hex")}`,
    createdAt: new Date().toISOString(),
  };
  await getRecordStore().put("nr1_subscription_intents", record.id, record);
  return record;
}

export async function saveSaasQuote(input: Omit<SaasQuoteRecord, "id" | "createdAt">): Promise<SaasQuoteRecord> {
  const record: SaasQuoteRecord = {
    ...input,
    id: `saas_quote_${crypto.randomBytes(6).toString("hex")}`,
    createdAt: new Date().toISOString(),
  };
  await getRecordStore().put("saas_quotes", record.id, record);
  return record;
}

export async function listSaasQuotes(): Promise<SaasQuoteRecord[]> {
  return getRecordStore().list<SaasQuoteRecord>("saas_quotes");
}

export function sanitizeCsvCell(value: unknown): string {
  const raw = String(value ?? "").replace(/\r?\n/g, " ").trim();
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function serializeNr1LeadsCsv(leads: Nr1LeadRecord[]): string {
  const header = ["ID", "Nome", "Email", "Empresa", "Cargo", "Porte", "Interesse", "CriadoEm"]
    .map(sanitizeCsvCell)
    .join(",");
  const rows = leads.map((l) =>
    [l.id, l.name, l.email, l.company, l.role, l.employeesBand, l.interest, l.createdAt]
      .map(sanitizeCsvCell)
      .join(","),
  );
  return `\uFEFF${[header, ...rows].join("\n")}`;
}
