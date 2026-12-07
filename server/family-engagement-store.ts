import crypto from "crypto";
import { getRecordStore } from "./storage/record-store.ts";
import { z } from "zod";
import {
  FAMILY_LGPD_CONSENT_VERSION,
  sanitizeInviteText,
  type FamilyEngagementEventType,
  type FamilyGiftKind,
  type FamilyRelationshipRole,
} from "../src/lib/family/familyPortalEngine.ts";

const COLLECTION = "family_engagements";

export interface StoredFamilyEngagement {
  id: string;
  createdAt: string;
  familyUid: string;
  familyName: string;
  email: string;
  relationshipRole: FamilyRelationshipRole;
  authProvider: "google" | "quick_email";
  eventType: FamilyEngagementEventType;
  giftKind: FamilyGiftKind;
  tedId: string;
  fromStudentName: string;
  schoolOrCity: string;
  consentVersion: string;
}

const familyEngagementInputSchema = z.object({
  familyUid: z.string().trim().min(2).max(128),
  familyName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180).optional().default(""),
  relationshipRole: z
    .enum(["mae", "pai", "responsavel", "avo_familiar", "educador_amigo"])
    .optional()
    .default("responsavel"),
  authProvider: z.enum(["google", "quick_email"]).optional().default("quick_email"),
  eventType: z.enum([
    "invite_opened",
    "lgpd_consent_accepted",
    "ted_watched",
    "poem_guide_opened",
    "school_interest_clicked",
  ]),
  giftKind: z.enum(["ted", "poema", "diploma", "gentileza"]).optional().default("ted"),
  tedId: z.string().trim().max(80).optional().default(""),
  fromStudentName: z.string().trim().max(80).optional().default(""),
  schoolOrCity: z.string().trim().max(100).optional().default(""),
  consentVersion: z.string().trim().max(48).optional().default(FAMILY_LGPD_CONSENT_VERSION),
});

export async function createFamilyEngagement(rawBody: unknown): Promise<{
  ok: boolean;
  record?: StoredFamilyEngagement;
  error?: string;
}> {
  const parsed = familyEngagementInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Dados inválidos para registro familiar.",
    };
  }

  const record: StoredFamilyEngagement = {
    id: `fam_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`,
    createdAt: new Date().toISOString(),
    familyUid: sanitizeInviteText(parsed.data.familyUid, 128),
    familyName: sanitizeInviteText(parsed.data.familyName, 120),
    email: sanitizeInviteText(parsed.data.email, 180).toLowerCase(),
    relationshipRole: parsed.data.relationshipRole,
    authProvider: parsed.data.authProvider,
    eventType: parsed.data.eventType,
    giftKind: parsed.data.giftKind,
    tedId: sanitizeInviteText(parsed.data.tedId, 80),
    fromStudentName: sanitizeInviteText(parsed.data.fromStudentName, 80),
    schoolOrCity: sanitizeInviteText(parsed.data.schoolOrCity, 100),
    consentVersion: sanitizeInviteText(parsed.data.consentVersion, 48) || FAMILY_LGPD_CONSENT_VERSION,
  };

  await getRecordStore().put(COLLECTION, record.id, record);
  return { ok: true, record };
}

export async function listFamilyEngagements(): Promise<StoredFamilyEngagement[]> {
  return getRecordStore().list<StoredFamilyEngagement>(COLLECTION);
}

export async function deleteFamilyEngagement(id: string): Promise<boolean> {
  return getRecordStore().remove(COLLECTION, id);
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/\r?\n/g, " ").trim();
  const neutral = /^[=+\-@]/.test(safe) ? `'${safe}` : safe;
  if (/[",;]/.test(neutral)) {
    return `"${neutral.replace(/"/g, '""')}"`;
  }
  return neutral;
}

export function exportFamilyEngagementsCsv(rows: StoredFamilyEngagement[]): string {
  const header = [
    "ID",
    "Data",
    "Familiar",
    "Email",
    "Vinculo",
    "Autenticacao",
    "Evento",
    "Presente",
    "Video TED",
    "Estudante Remetente",
    "Escola ou Cidade",
    "Versao LGPD",
  ];
  const lines = [header.join(";")];
  for (const r of rows) {
    lines.push(
      [
        r.id,
        r.createdAt,
        r.familyName,
        r.email,
        r.relationshipRole,
        r.authProvider,
        r.eventType,
        r.giftKind,
        r.tedId,
        r.fromStudentName,
        r.schoolOrCity,
        r.consentVersion,
      ]
        .map((c) => escapeCsvCell(String(c ?? "")))
        .join(";"),
    );
  }
  return `\uFEFF${lines.join("\n")}`;
}
