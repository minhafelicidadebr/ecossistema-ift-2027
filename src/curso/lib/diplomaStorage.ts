export type DiplomaEdition = "padrao" | "infantil";

export interface EarnedDiploma {
  id: string;
  recipientName: string;
  themeTitle: string;
  speaker?: string;
  sourceType: "ted" | "formacao";
  sourceId: string;
  ftsEarned: number;
  issuedAtIso: string;
  edition: DiplomaEdition;
}

const STORAGE_KEY = "fpt_diplomas_earned_v1";
const NAME_STORAGE_KEY = "fpt_diploma_recipient_name_v1";
export const FPT_DIPLOMA_EVENT = "fpt:diploma-updated";

export function loadSavedRecipientName(fallback = ""): string {
  if (typeof window === "undefined") return fallback;
  try {
    return window.localStorage.getItem(NAME_STORAGE_KEY) || fallback;
  } catch {
    return fallback;
  }
}

export function saveRecipientName(name: string): void {
  if (typeof window === "undefined") return;
  try {
    const clean = name.trim();
    if (clean) {
      window.localStorage.setItem(NAME_STORAGE_KEY, clean);
    }
  } catch {
    // Ignore storage issues cleanly
  }
}

export function loadEarnedDiplomas(): EarnedDiploma[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EarnedDiploma[]) : [];
  } catch {
    return [];
  }
}

export function upsertEarnedDiploma(diploma: EarnedDiploma): EarnedDiploma[] {
  const existing = loadEarnedDiplomas();
  const idx = existing.findIndex(
    (d) => d.sourceType === diploma.sourceType && d.sourceId === diploma.sourceId,
  );
  const next =
    idx >= 0
      ? existing.map((item, i) => (i === idx ? diploma : item))
      : [diploma, ...existing];

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(FPT_DIPLOMA_EVENT, { detail: next }));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function formatDiplomaDatePtBr(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    return d.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return new Date().toLocaleDateString("pt-BR");
  }
}
