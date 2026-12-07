/**
 * Persistência local e barramento reativo da Provinha da Alegria
 * LGPD Art. 14: nome do estudante é opcional e editável, sem coleta obrigatória de dados pessoais.
 */

import {
  computeProvinhaSummary,
  makeProvinhaExamKey,
  mergeAttemptIntoRecord,
  type ProvinhaAttemptResult,
  type ProvinhaProfileSummary,
  type ProvinhaStoredRecord,
  type ProvinhaTrack,
} from "./provinhaEngine";

const STORAGE_KEY = "ift-provinha-alegria-v1";
const UPDATE_EVENT = "ift:provinha-updated";
export const DEFAULT_DIPLOMA_NAME = "Estudante do Florescimento";

export interface ProvinhaStoreState {
  studentName: string;
  records: Record<string, ProvinhaStoredRecord>;
  attemptCounters: Record<string, number>;
}

const EMPTY_STORE: ProvinhaStoreState = {
  studentName: "",
  records: {},
  attemptCounters: {},
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadProvinhaStore(): ProvinhaStoreState {
  if (!canUseStorage()) return { ...EMPTY_STORE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_STORE };
    const parsed = JSON.parse(raw) as Partial<ProvinhaStoreState>;
    return {
      studentName: typeof parsed.studentName === "string" ? parsed.studentName : "",
      records:
        parsed.records && typeof parsed.records === "object" ? parsed.records : {},
      attemptCounters:
        parsed.attemptCounters && typeof parsed.attemptCounters === "object"
          ? parsed.attemptCounters
          : {},
    };
  } catch {
    return { ...EMPTY_STORE };
  }
}

function persistProvinhaStore(state: ProvinhaStoreState): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
  } catch {
    // Graceful degradation when private browsing restricts localStorage quota
  }
}

export function saveProvinhaAttemptResult(
  result: ProvinhaAttemptResult
): ProvinhaStoredRecord {
  const store = loadProvinhaStore();
  const prev = store.records[result.examKey];
  const merged = mergeAttemptIntoRecord(prev, result);

  const nextStore: ProvinhaStoreState = {
    ...store,
    records: {
      ...store.records,
      [result.examKey]: merged,
    },
    attemptCounters: {
      ...store.attemptCounters,
      [result.examKey]: (store.attemptCounters[result.examKey] ?? 0) + 1,
    },
  };

  persistProvinhaStore(nextStore);
  return merged;
}

export function setProvinhaStudentName(name: string): void {
  const store = loadProvinhaStore();
  const sanitized = name.replace(/\s+/g, " ").trim().slice(0, 70);
  persistProvinhaStore({
    ...store,
    studentName: sanitized,
  });
}

export function getDisplayDiplomaName(store?: ProvinhaStoreState): string {
  const current = store ?? loadProvinhaStore();
  return current.studentName.trim() || DEFAULT_DIPLOMA_NAME;
}

export function getProvinhaRecord(
  track: ProvinhaTrack,
  moduleId: string
): ProvinhaStoredRecord | null {
  const store = loadProvinhaStore();
  return store.records[makeProvinhaExamKey(track, moduleId)] ?? null;
}

export function getNextAttemptSeed(track: ProvinhaTrack, moduleId: string): number {
  const store = loadProvinhaStore();
  const key = makeProvinhaExamKey(track, moduleId);
  return (store.attemptCounters[key] ?? 0) + 1;
}

export function getAllProvinhaRecords(): ProvinhaStoredRecord[] {
  const store = loadProvinhaStore();
  return Object.values(store.records).sort((a, b) =>
    b.lastAttemptAt.localeCompare(a.lastAttemptAt)
  );
}

export function getProvinhaProfileSummary(): ProvinhaProfileSummary {
  return computeProvinhaSummary(getAllProvinhaRecords());
}

export function subscribeProvinhaUpdates(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => listener();
  window.addEventListener(UPDATE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(UPDATE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
