import crypto from "crypto";
import { getRecordStore } from "./storage/record-store.ts";
import {
  cleanBoundedText,
  formatEcosystemLeadsCsv,
  validateEcosystemLeadInput,
  type EcosystemLeadCategory,
  type EcosystemLeadRecord,
  type EcosystemLeadStage,
} from "../src/lib/leads/ecosystemLeadsEngine.ts";

const COLLECTION = "ecosystem_leads";

export async function createEcosystemLead(rawBody: unknown): Promise<{
  ok: boolean;
  lead?: EcosystemLeadRecord;
  error?: string;
}> {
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

  await getRecordStore().put(COLLECTION, lead.id, lead);
  return { ok: true, lead };
}

export async function listEcosystemLeads(filters?: {
  category?: EcosystemLeadCategory | "todos";
  stage?: EcosystemLeadStage | "todos";
  q?: string;
}): Promise<EcosystemLeadRecord[]> {
  let items = await getRecordStore().list<EcosystemLeadRecord>(COLLECTION);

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

export async function updateEcosystemLead(
  id: string,
  patch: { stage?: EcosystemLeadStage; internalNotes?: string },
): Promise<{ ok: boolean; lead?: EcosystemLeadRecord; error?: string }> {
  const store = getRecordStore();
  const current = (await store.list<EcosystemLeadRecord>(COLLECTION, { match: { id }, limit: 1 }))[0];
  if (!current) {
    return { ok: false, error: "Lead não encontrado." };
  }

  const validStages: EcosystemLeadStage[] = [
    "novo",
    "em_contato",
    "proposta",
    "parceiro_ativo",
  ];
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

  await store.put(COLLECTION, id, updated);
  return { ok: true, lead: updated };
}

export async function deleteEcosystemLead(id: string): Promise<boolean> {
  return getRecordStore().remove(COLLECTION, id);
}

export async function exportEcosystemLeadsCsv(filters?: {
  category?: EcosystemLeadCategory | "todos";
  stage?: EcosystemLeadStage | "todos";
  q?: string;
}): Promise<string> {
  return formatEcosystemLeadsCsv(await listEcosystemLeads(filters));
}
