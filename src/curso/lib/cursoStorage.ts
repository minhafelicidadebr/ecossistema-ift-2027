import {
  getVerifiedFirebaseUid,
  saveCloudPermaAssessment,
  syncCloudAxisProgress,
  updateCloudUserTotals,
} from "@/lib/firebase/cloudRepository";

export interface CursoPermaRecord {
  axis_id: string;
  p_score: number;
  e_score: number;
  r_score: number;
  m_score: number;
  a_score: number;
  v_score: number;
  answers?: Record<string, number>;
  created_at: string;
}

export interface CursoUserProgressState {
  permaHistory: CursoPermaRecord[];
  completedActivities: string[];
  earnedBadges: string[];
  totalPoints: number;
  streakDays: number;
  lastActivityAt: string | null;
}

const STORAGE_PREFIX = "mf_curso_ciencia_v1:";
export const CURSO_STORAGE_EVENT = "mf:curso-storage-updated";

const DEFAULT_STATE: CursoUserProgressState = {
  permaHistory: [],
  completedActivities: [],
  earnedBadges: [],
  totalPoints: 0,
  streakDays: 0,
  lastActivityAt: null,
};

function storageKey(userId: string): string {
  return `${STORAGE_PREFIX}${userId || "guest"}`;
}

export function loadCursoProgress(userId: string): CursoUserProgressState {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<CursoUserProgressState>;
    return {
      permaHistory: Array.isArray(parsed.permaHistory) ? parsed.permaHistory : [],
      completedActivities: Array.isArray(parsed.completedActivities) ? parsed.completedActivities : [],
      earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : [],
      totalPoints: typeof parsed.totalPoints === "number" ? parsed.totalPoints : 0,
      streakDays: typeof parsed.streakDays === "number" ? parsed.streakDays : 0,
      lastActivityAt: typeof parsed.lastActivityAt === "string" ? parsed.lastActivityAt : null,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveCursoProgress(userId: string, state: CursoUserProgressState): void {
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(CURSO_STORAGE_EVENT, { detail: { userId } }));
  } catch {
    // Ignora falha de quota do storage local
  }
}

export function hydrateCursoProgressFromCloud(
  userId: string,
  state: CursoUserProgressState,
): void {
  saveCursoProgress(userId, state);
  // Keep guest cache aligned so open views reflect cloud state seamlessly
  saveCursoProgress("guest", state);
}

function extractAxisNumber(raw?: string): number {
  if (!raw) return 1;
  const match = raw.match(/([1-7])/);
  return match ? Number(match[1]) : 1;
}

export function savePermaAssessment(
  userId: string,
  record: Omit<CursoPermaRecord, "created_at">,
): CursoPermaRecord {
  const current = loadCursoProgress(userId);
  const entry: CursoPermaRecord = {
    ...record,
    created_at: new Date().toISOString(),
  };
  const nextBadges = new Set(current.earnedBadges);
  nextBadges.add("primeiro_perma");
  const next: CursoUserProgressState = {
    ...current,
    permaHistory: [entry, ...current.permaHistory].slice(0, 20),
    earnedBadges: Array.from(nextBadges),
    totalPoints: current.totalPoints + 120,
    streakDays: Math.max(1, current.streakDays),
    lastActivityAt: entry.created_at,
  };
  saveCursoProgress(userId, next);

  // Write-through sync to Firestore when authenticated & verified
  const cloudUid = getVerifiedFirebaseUid();
  if (cloudUid) {
    const avg = Math.round(
      (entry.p_score +
        entry.e_score +
        entry.r_score +
        entry.m_score +
        entry.a_score +
        entry.v_score) /
        6,
    );
    void saveCloudPermaAssessment(cloudUid, {
      axisId: entry.axis_id || "geral",
      pScore: entry.p_score,
      eScore: entry.e_score,
      rScore: entry.r_score,
      mScore: entry.m_score,
      aScore: entry.a_score,
      vScore: entry.v_score,
      overallScore: avg,
    }).catch(() => {});
    void syncCloudAxisProgress(cloudUid, {
      axisNumber: extractAxisNumber(entry.axis_id),
      completedActivities: next.completedActivities,
      earnedBadges: next.earnedBadges,
      totalPoints: next.totalPoints,
      streakDays: next.streakDays,
    }).catch(() => {});
    void updateCloudUserTotals(cloudUid, {
      totalPoints: next.totalPoints,
      streakDays: next.streakDays,
      activeApp: "formacao_7_eixos",
    }).catch(() => {});
  }

  return entry;
}

export function getLatestPermaAssessment(userId: string): CursoPermaRecord | null {
  const current = loadCursoProgress(userId);
  return current.permaHistory[0] ?? null;
}

export function touchCursoActivity(userId: string, activityKey?: string, pointsDelta = 0): void {
  const current = loadCursoProgress(userId);
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const lastDay = current.lastActivityAt ? current.lastActivityAt.slice(0, 10) : null;

  let nextStreak = current.streakDays;
  if (!lastDay) {
    nextStreak = 1;
  } else if (lastDay !== today) {
    const diffMs = new Date(today).getTime() - new Date(lastDay).getTime();
    const diffDays = Math.round(diffMs / 86_400_000);
    nextStreak = diffDays === 1 ? current.streakDays + 1 : 1;
  }

  const completed = new Set(current.completedActivities);
  if (activityKey) completed.add(activityKey);

  const next: CursoUserProgressState = {
    ...current,
    completedActivities: Array.from(completed),
    totalPoints: current.totalPoints + Math.max(0, pointsDelta),
    streakDays: nextStreak,
    lastActivityAt: now.toISOString(),
  };

  saveCursoProgress(userId, next);

  // Write-through sync to Firestore when authenticated & verified
  const cloudUid = getVerifiedFirebaseUid();
  if (cloudUid) {
    void syncCloudAxisProgress(cloudUid, {
      axisNumber: extractAxisNumber(activityKey),
      completedActivities: next.completedActivities,
      earnedBadges: next.earnedBadges,
      totalPoints: next.totalPoints,
      streakDays: next.streakDays,
    }).catch(() => {});
    void updateCloudUserTotals(cloudUid, {
      totalPoints: next.totalPoints,
      streakDays: next.streakDays,
      activeApp: "formacao_7_eixos",
    }).catch(() => {});
  }
}
