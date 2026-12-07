import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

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

interface Nr1StoreData {
  leads: Nr1LeadRecord[];
  surveyResponses: Nr1SurveyResponseRecord[];
  documents: Nr1DocumentRecord[];
  subscriptions: Nr1SubscriptionIntentRecord[];
  saasQuotes: SaasQuoteRecord[];
  adminPasscodeHash?: { salt: string; hash: string };
}

const DATA_DIR = path.resolve(process.cwd(), ".data");
const NR1_STORE_FILE = path.join(DATA_DIR, "nr1-corporate-store.json");
const SESSION_SECRET =
  process.env.NR1_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString("hex");
const K_ANONYMITY_THRESHOLD = 5;

function ensureStore(): Nr1StoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(NR1_STORE_FILE)) {
      const initial: Nr1StoreData = {
        leads: [],
        surveyResponses: [],
        documents: [],
        subscriptions: [],
        saasQuotes: [],
      };
      fs.writeFileSync(NR1_STORE_FILE, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    const parsed = JSON.parse(fs.readFileSync(NR1_STORE_FILE, "utf8")) as Partial<Nr1StoreData>;
    return {
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      surveyResponses: Array.isArray(parsed.surveyResponses) ? parsed.surveyResponses : [],
      documents: Array.isArray(parsed.documents) ? parsed.documents : [],
      subscriptions: Array.isArray(parsed.subscriptions) ? parsed.subscriptions : [],
      saasQuotes: Array.isArray(parsed.saasQuotes) ? parsed.saasQuotes : [],
      adminPasscodeHash: parsed.adminPasscodeHash,
    };
  } catch {
    return {
      leads: [],
      surveyResponses: [],
      documents: [],
      subscriptions: [],
      saasQuotes: [],
    };
  }
}

function saveStore(data: Nr1StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(NR1_STORE_FILE, JSON.stringify(data, null, 2), "utf8");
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
  const store = ensureStore();
  return {
    configured: Boolean(envPass || store.adminPasscodeHash),
    source: envPass ? "env" : store.adminPasscodeHash ? "claimed" : "unclaimed",
  };
}

export function claimNr1AdminPasscode(passcode: string): { ok: true } | { ok: false; error: string } {
  if (process.env.NR1_ADMIN_PASSCODE?.trim()) {
    return { ok: false, error: "Senha administrativa já definida via variável de ambiente." };
  }
  const store = ensureStore();
  if (store.adminPasscodeHash) {
    return { ok: false, error: "Senha administrativa NR-1 já configurada." };
  }
  store.adminPasscodeHash = hashPasscode(passcode);
  saveStore(store);
  return { ok: true };
}

export function verifyNr1AdminPasscode(passcode: string): boolean {
  const envPass = process.env.NR1_ADMIN_PASSCODE?.trim();
  if (envPass) {
    return timingSafeEqualStr(passcode, envPass);
  }
  const store = ensureStore();
  if (!store.adminPasscodeHash) return false;
  const candidate = hashPasscode(passcode, store.adminPasscodeHash.salt);
  return timingSafeEqualStr(candidate.hash, store.adminPasscodeHash.hash);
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

export function addNr1Lead(input: Omit<Nr1LeadRecord, "id" | "createdAt">): Nr1LeadRecord {
  const store = ensureStore();
  const record: Nr1LeadRecord = {
    ...input,
    id: `nr1_lead_${crypto.randomBytes(6).toString("hex")}`,
    createdAt: new Date().toISOString(),
  };
  store.leads.unshift(record);
  saveStore(store);
  return record;
}

export function listNr1Leads(): Nr1LeadRecord[] {
  return ensureStore().leads;
}

export function recordNr1SurveyResponse(
  input: Omit<Nr1SurveyResponseRecord, "id" | "submittedAt">,
): { id: string; countForToken: number; suppressedForPrivacy: boolean } {
  const store = ensureStore();
  const record: Nr1SurveyResponseRecord = {
    ...input,
    id: `nr1_resp_${crypto.randomBytes(6).toString("hex")}`,
    submittedAt: new Date().toISOString(),
  };
  store.surveyResponses.push(record);
  saveStore(store);
  const countForToken = store.surveyResponses.filter((r) => r.token === input.token).length;
  return {
    id: record.id,
    countForToken,
    suppressedForPrivacy: countForToken < K_ANONYMITY_THRESHOLD,
  };
}

export function getNr1SurveyAggregate(token: string) {
  const responses = ensureStore().surveyResponses.filter((r) => r.token === token);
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

export function saveNr1Document(doc: Omit<Nr1DocumentRecord, "id" | "generatedAt">): Nr1DocumentRecord {
  const store = ensureStore();
  const record: Nr1DocumentRecord = {
    ...doc,
    id: `nr1_doc_${crypto.randomBytes(6).toString("hex")}`,
    generatedAt: new Date().toISOString(),
  };
  store.documents.unshift(record);
  saveStore(store);
  return record;
}

export function listNr1Documents(): Nr1DocumentRecord[] {
  return ensureStore().documents;
}

export function createNr1SubscriptionIntent(
  input: Omit<Nr1SubscriptionIntentRecord, "id" | "createdAt">,
): Nr1SubscriptionIntentRecord {
  const store = ensureStore();
  const record: Nr1SubscriptionIntentRecord = {
    ...input,
    id: `nr1_sub_${crypto.randomBytes(6).toString("hex")}`,
    createdAt: new Date().toISOString(),
  };
  store.subscriptions.unshift(record);
  saveStore(store);
  return record;
}

export function saveSaasQuote(input: Omit<SaasQuoteRecord, "id" | "createdAt">): SaasQuoteRecord {
  const store = ensureStore();
  const record: SaasQuoteRecord = {
    ...input,
    id: `saas_quote_${crypto.randomBytes(6).toString("hex")}`,
    createdAt: new Date().toISOString(),
  };
  store.saasQuotes.unshift(record);
  saveStore(store);
  return record;
}

export function listSaasQuotes(): SaasQuoteRecord[] {
  return ensureStore().saasQuotes;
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
