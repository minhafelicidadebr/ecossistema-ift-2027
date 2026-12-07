import crypto from "crypto";
import fs from "fs";
import path from "path";
import {
  cleanBoundedText,
  formatEcosystemLeadsCsv,
  validateEcosystemLeadInput,
  type EcosystemLeadCategory,
  type EcosystemLeadRecord,
  type EcosystemLeadStage,
} from "../src/lib/leads/ecosystemLeadsEngine.ts";

const DATA_DIR = path.resolve(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "ecosystem-leads.json");
const MAX_LEADS_STORED = 2000;

interface EcosystemLeadsFile {
  version: 1;
  leads: EcosystemLeadRecord[];
}

function ensureStoreDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStore(): EcosystemLeadsFile {
  ensureStoreDir();
  if (!fs.existsSync(STORE_PATH)) {
    return { version: 1, leads: [] };
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<EcosystemLeadsFile>;
    if (Array.isArray(parsed.leads)) {
      return { version: 1, leads: parsed.leads };
    }
    return { version: 1, leads: [] };
  } catch {
    return { version: 1, leads: [] };
  }
}

function writeStoreAtomic(data: EcosystemLeadsFile) {
  ensureStoreDir();
  const tmpPath = `${STORE_PATH}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmpPath, STORE_PATH);
}

export function createEcosystemLead(rawBody: unknown): {
  ok: boolean;
  lead?: EcosystemLeadRecord;
  error?: string;
} {
  const validated = validateEcosystemLeadInput(rawBody);
  if (!validated.ok || !validated.data) {
    return { ok: false, error: validated.error || "Dados inválidos." };
  }

  const now = new Date().toISOString();
  const lead: EcosystemLeadRecord = {
    id: `eco_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`,
    createdAt: now,
    updatedAt: now,
    category: validated.data.category,
    stage: "novo",
    name: validated.data.name,
    organization: validated.data.organization,
    role: validated.data.role || "",
    email: validated.data.email,
    whatsapp: validated.data.whatsapp || "",
    cityState: validated.data.cityState || "",
    supportType: validated.data.supportType || "beneficios_roleta",
    message: validated.data.message || "",
    sourcePage: validated.data.sourcePage || "/",
    internalNotes: "",
  };

  const store = readStore();
  store.leads.unshift(lead);
  if (store.leads.length > MAX_LEADS_STORED) {
    store.leads = store.leads.slice(0, MAX_LEADS_STORED);
  }
  writeStoreAtomic(store);

  return { ok: true, lead };
}

export function listEcosystemLeads(filters?: {
  category?: EcosystemLeadCategory | "todos";
  stage?: EcosystemLeadStage | "todos";
  q?: string;
}): EcosystemLeadRecord[] {
  const store = readStore();
  let items = [...store.leads];

  if (filters?.category && filters.category !== "todos") {
    items = items.filter((l) => l.category === filters.category);
  }
  if (filters?.stage && filters.stage !== "todos") {
    items = items.filter((l) => l.stage === filters.stage);
  }
  if (filters?.q && filters.q.trim()) {
    const q = filters.q.trim().toLowerCase();
    items = items.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.organization.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.whatsapp.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q),
    );
  }

  return items;
}

export function updateEcosystemLead(
  id: string,
  patch: { stage?: EcosystemLeadStage; internalNotes?: string },
): { ok: boolean; lead?: EcosystemLeadRecord; error?: string } {
  const store = readStore();
  const idx = store.leads.findIndex((l) => l.id === id);
  if (idx === -1) {
    return { ok: false, error: "Lead não encontrado." };
  }

  const validStages: EcosystemLeadStage[] = [
    "novo",
    "em_contato",
    "proposta",
    "parceiro_ativo",
  ];
  const current = store.leads[idx];
  const nextStage =
    patch.stage && validStages.includes(patch.stage)
      ? patch.stage
      : current.stage;
  const nextNotes =
    typeof patch.internalNotes === "string"
      ? cleanBoundedText(patch.internalNotes, 600)
      : current.internalNotes;

  const updated: EcosystemLeadRecord = {
    ...current,
    stage: nextStage,
    internalNotes: nextNotes,
    updatedAt: new Date().toISOString(),
  };

  store.leads[idx] = updated;
  writeStoreAtomic(store);
  return { ok: true, lead: updated };
}

export function deleteEcosystemLead(id: string): boolean {
  const store = readStore();
  const before = store.leads.length;
  store.leads = store.leads.filter((l) => l.id !== id);
  if (store.leads.length === before) return false;
  writeStoreAtomic(store);
  return true;
}

export function exportEcosystemLeadsCsv(filters?: {
  category?: EcosystemLeadCategory | "todos";
  stage?: EcosystemLeadStage | "todos";
  q?: string;
}): string {
  return formatEcosystemLeadsCsv(listEcosystemLeads(filters));
}
