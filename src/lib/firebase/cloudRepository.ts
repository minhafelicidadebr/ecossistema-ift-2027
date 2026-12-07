import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import {
  auth,
  clampNumber,
  clampString,
  db,
  handleFirestoreError,
  OperationType,
  sanitizeFirestoreId,
} from "@/firebase";
import type { A11yPreferences } from "@/curso/lib/a11yPreferences";

export type EcosystemAppId = "formacao_7_eixos" | "bem_estar_jovens" | "nr1_corporativo";
export type EcosystemRole = "student" | "teacher" | "gestor_educacional" | "hr_manager" | "admin";

export interface CloudUserProfile {
  uid: string;
  displayName: string;
  photoUrl?: string;
  role: EcosystemRole;
  totalPoints: number;
  streakDays: number;
  activeApp: EcosystemAppId;
  createdAt?: Timestamp | unknown;
  updatedAt?: Timestamp | unknown;
}

export interface CloudPermaAssessmentInput {
  axisId: string;
  pScore: number;
  eScore: number;
  rScore: number;
  mScore: number;
  aScore: number;
  vScore: number;
  overallScore?: number;
  topFocusPillar?: string;
}

export interface CloudAxisProgressInput {
  axisNumber: number;
  completedActivities: string[];
  earnedBadges: string[];
  totalPoints: number;
  streakDays: number;
  lastModuleIdx?: number;
}

export interface CloudLabProgressInput {
  xp: number;
  streak: number;
  lastActiveDate: string;
  totalAwards: number;
  byTool: Record<string, { xp: number; runs: number; lastAt: string }>;
  dailyXp: Record<string, number>;
  claimedKeys: Record<string, string>;
  dailyToolCounts: Record<string, number>;
}

export interface CloudYouthActivityInput {
  moduleId: string;
  activityType: string;
  activityId?: string;
  score?: number;
  xpEarned: number;
  completed: boolean;
}

export interface CloudHabitEntryInput {
  id?: string;
  toolType: "gratitude" | "emotion" | "challenge21" | "hypothesis" | "mission" | "protocol7d";
  title: string;
  content: string;
  score?: number;
}

export interface CloudNr1WorkspaceInput {
  workspaceId: string;
  companyName: string;
  employeesBand: string;
  activeCycleId?: string;
  status: "draft" | "active" | "archived";
  readinessScore: number;
}

export interface CloudPermaLeadInput {
  leadId?: string;
  name: string;
  email: string;
  audience: "pessoal" | "escola" | "empresa";
  status: "iniciado" | "concluido";
  overallScore?: number;
  topFocusPillar?: string;
}

export interface CloudSaasQuoteInput {
  quoteId?: string;
  contactName: string;
  email: string;
  organization?: string;
  segment: "individual" | "escola" | "empresa" | "consultoria";
  billingCycle: "mensal" | "anual";
  selectedApps: string[];
  monthlyTotalBrl: number;
}

export function getVerifiedFirebaseUid(): string | null {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return null;
  return user.uid;
}

export function detectActiveAppFromPath(pathname: string): EcosystemAppId {
  const path = (pathname || "/").toLowerCase();
  if (path.startsWith("/playbook-nr1")) return "nr1_corporativo";
  if (path.startsWith("/ciencia-da-felicidade")) return "formacao_7_eixos";
  return "bem_estar_jovens";
}

function capMapEntries<T>(record: Record<string, T> | undefined, maxEntries: number): Record<string, T> {
  if (!record || typeof record !== "object") return {};
  const entries = Object.entries(record).slice(-maxEntries);
  return Object.fromEntries(entries);
}

/**
 * Atomic onboarding & profile sync (Pillar 6 PII split + Pillar 7 WriteBatch atomicity).
 */
export async function ensureUserCloudProfile(
  user: User,
  activeApp: EcosystemAppId = "formacao_7_eixos",
  initialTotals?: { totalPoints?: number; streakDays?: number },
): Promise<CloudUserProfile> {
  const uid = sanitizeFirestoreId(user.uid, "user");
  const userPath = `users/${uid}`;
  const privatePath = `users/${uid}/private/profile`;
  const userRef = doc(db, "users", uid);
  const privateRef = doc(db, "users", uid, "private", "profile");

  const displayName = clampString(
    user.displayName || user.email?.split("@")[0] || "Estudante",
    120,
    "Estudante",
  );
  const photoUrl = clampString(user.photoURL || "", 500, "");
  const email = clampString(user.email || `${uid}@minhafelicidade.app`, 180);

  try {
    const existingSnap = await getDoc(userRef);

    if (!existingSnap.exists()) {
      const batch = writeBatch(db);
      const profilePayload = {
        uid,
        displayName,
        ...(photoUrl ? { photoUrl } : {}),
        role: "student" as const,
        totalPoints: clampNumber(initialTotals?.totalPoints ?? 0, 0, 1_000_000),
        streakDays: clampNumber(initialTotals?.streakDays ?? 0, 0, 10_000),
        activeApp,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const privatePayload = {
        uid,
        email,
        lgpdConsentAt: new Date().toISOString().slice(0, 40),
        updatedAt: serverTimestamp(),
      };

      batch.set(userRef, profilePayload);
      batch.set(privateRef, privatePayload);
      await batch.commit();

      return {
        uid,
        displayName,
        ...(photoUrl ? { photoUrl } : {}),
        role: "student",
        totalPoints: profilePayload.totalPoints,
        streakDays: profilePayload.streakDays,
        activeApp,
      };
    }

    const existing = existingSnap.data() as CloudUserProfile;
    const mergedPoints = Math.max(
      clampNumber(existing.totalPoints, 0, 1_000_000),
      clampNumber(initialTotals?.totalPoints ?? 0, 0, 1_000_000),
    );
    const mergedStreak = Math.max(
      clampNumber(existing.streakDays, 0, 10_000),
      clampNumber(initialTotals?.streakDays ?? 0, 0, 10_000),
    );

    const updatePayload: Record<string, unknown> = {
      displayName,
      totalPoints: mergedPoints,
      streakDays: mergedStreak,
      activeApp,
      updatedAt: serverTimestamp(),
    };
    if (photoUrl) updatePayload.photoUrl = photoUrl;

    await updateDoc(userRef, updatePayload);

    // Ensure private PII split document exists without touching role
    const privateSnap = await getDoc(privateRef);
    if (!privateSnap.exists()) {
      await setDoc(privateRef, {
        uid,
        email,
        lgpdConsentAt: new Date().toISOString().slice(0, 40),
        updatedAt: serverTimestamp(),
      });
    }

    return {
      ...existing,
      displayName,
      ...(photoUrl ? { photoUrl } : {}),
      totalPoints: mergedPoints,
      streakDays: mergedStreak,
      activeApp,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${userPath} / ${privatePath}`);
  }
}

export async function updateCloudUserTotals(
  uid: string,
  patch: { totalPoints?: number; streakDays?: number; activeApp?: EcosystemAppId },
): Promise<void> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const path = `users/${safeUid}`;
  const ref = doc(db, "users", safeUid);
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (typeof patch.totalPoints === "number") {
    payload.totalPoints = clampNumber(patch.totalPoints, 0, 1_000_000);
  }
  if (typeof patch.streakDays === "number") {
    payload.streakDays = clampNumber(patch.streakDays, 0, 10_000);
  }
  if (patch.activeApp) {
    payload.activeApp = patch.activeApp;
  }

  try {
    await updateDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ============================================================================
// ACCESSIBILITY PREFERENCES SYNC (ALL 3 APPS)
// ============================================================================

export async function saveCloudAccessibilityPrefs(
  uid: string,
  prefs: A11yPreferences,
): Promise<void> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const path = `users/${safeUid}/preferences/accessibility`;
  const ref = doc(db, "users", safeUid, "preferences", "accessibility");
  const payload = {
    uid: safeUid,
    textScale: prefs.textScale === 112 || prefs.textScale === 125 ? prefs.textScale : 100,
    wideSpacing: Boolean(prefs.wideSpacing),
    highContrast: Boolean(prefs.highContrast),
    reducedMotion: Boolean(prefs.reducedMotion),
    focusReading: Boolean(prefs.focusReading),
    speechRate: prefs.speechRate === 0.9 || prefs.speechRate === 1.2 ? prefs.speechRate : 1,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCloudAccessibilityPrefs(uid: string): Promise<A11yPreferences | null> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const path = `users/${safeUid}/preferences/accessibility`;
  try {
    const snap = await getDoc(doc(db, "users", safeUid, "preferences", "accessibility"));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      textScale: d.textScale === 112 || d.textScale === 125 ? d.textScale : 100,
      wideSpacing: Boolean(d.wideSpacing),
      highContrast: Boolean(d.highContrast),
      reducedMotion: Boolean(d.reducedMotion),
      focusReading: Boolean(d.focusReading),
      speechRate: d.speechRate === 0.9 || d.speechRate === 1.2 ? d.speechRate : 1,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// ============================================================================
// APP 1: FORMAÇÃO EM CIÊNCIA DA FELICIDADE (7 EIXOS + LABORATÓRIO CIENTÍFICO)
// ============================================================================

export async function saveCloudPermaAssessment(
  uid: string,
  input: CloudPermaAssessmentInput,
): Promise<string> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const assessmentId = sanitizeFirestoreId(`perma_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `users/${safeUid}/permaAssessments/${assessmentId}`;

  const pScore = clampNumber(input.pScore, 0, 100);
  const eScore = clampNumber(input.eScore, 0, 100);
  const rScore = clampNumber(input.rScore, 0, 100);
  const mScore = clampNumber(input.mScore, 0, 100);
  const aScore = clampNumber(input.aScore, 0, 100);
  const vScore = clampNumber(input.vScore, 0, 100);
  const computedAvg = Math.round((pScore + eScore + rScore + mScore + aScore + vScore) / 6);

  const payload: Record<string, unknown> = {
    uid: safeUid,
    axisId: clampString(input.axisId || "geral", 40, "geral"),
    pScore,
    eScore,
    rScore,
    mScore,
    aScore,
    vScore,
    overallScore: clampNumber(input.overallScore ?? computedAvg, 0, 100),
    createdAt: serverTimestamp(),
  };
  if (input.topFocusPillar) {
    payload.topFocusPillar = clampString(input.topFocusPillar, 80);
  }

  try {
    await setDoc(doc(db, "users", safeUid, "permaAssessments", assessmentId), payload);
    return assessmentId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadCloudPermaAssessments(uid: string) {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const path = `users/${safeUid}/permaAssessments`;
  try {
    const q = query(
      collection(db, "users", safeUid, "permaAssessments"),
      where("uid", "==", safeUid),
      orderBy("createdAt", "desc"),
      limit(20),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const createdAtTs = data.createdAt as Timestamp | undefined;
      return {
        axis_id: String(data.axisId || "geral"),
        p_score: Number(data.pScore || 0),
        e_score: Number(data.eScore || 0),
        r_score: Number(data.rScore || 0),
        m_score: Number(data.mScore || 0),
        a_score: Number(data.aScore || 0),
        v_score: Number(data.vScore || 0),
        created_at:
          createdAtTs && typeof createdAtTs.toDate === "function"
            ? createdAtTs.toDate().toISOString()
            : new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function syncCloudAxisProgress(
  uid: string,
  input: CloudAxisProgressInput,
): Promise<void> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const axisNumber = Math.round(clampNumber(input.axisNumber, 1, 7, 1));
  const axisDocId = `eixo-${axisNumber}`;
  const path = `users/${safeUid}/axisProgress/${axisDocId}`;
  const ref = doc(db, "users", safeUid, "axisProgress", axisDocId);

  const completedActivities = (input.completedActivities || [])
    .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
    .map((s) => s.trim().slice(0, 128))
    .slice(0, 80);

  const earnedBadges = (input.earnedBadges || [])
    .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
    .map((s) => s.trim().slice(0, 128))
    .slice(0, 40);

  const payload = {
    uid: safeUid,
    axisNumber,
    completedActivities,
    earnedBadges,
    totalPoints: clampNumber(input.totalPoints, 0, 100_000),
    streakDays: clampNumber(input.streakDays, 0, 10_000),
    lastModuleIdx: Math.round(clampNumber(input.lastModuleIdx ?? 0, 0, 10)),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadAllCloudAxisProgress(uid: string) {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const path = `users/${safeUid}/axisProgress`;
  try {
    const q = query(
      collection(db, "users", safeUid, "axisProgress"),
      where("uid", "==", safeUid),
      limit(10),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CloudAxisProgressInput);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function syncCloudLabProgress(
  uid: string,
  state: CloudLabProgressInput,
): Promise<void> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const path = `users/${safeUid}/labProgress/main`;
  const ref = doc(db, "users", safeUid, "labProgress", "main");

  const payload = {
    uid: safeUid,
    xp: clampNumber(state.xp, 0, 1_000_000),
    streak: clampNumber(state.streak, 0, 10_000),
    lastActiveDate: clampString(state.lastActiveDate || "", 20),
    totalAwards: clampNumber(state.totalAwards, 0, 100_000),
    byTool: capMapEntries(state.byTool, 30),
    dailyXp: capMapEntries(state.dailyXp, 120),
    claimedKeys: capMapEntries(state.claimedKeys, 400),
    dailyToolCounts: capMapEntries(state.dailyToolCounts, 200),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCloudLabProgress(uid: string): Promise<CloudLabProgressInput | null> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const path = `users/${safeUid}/labProgress/main`;
  try {
    const snap = await getDoc(doc(db, "users", safeUid, "labProgress", "main"));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      xp: Number(d.xp || 0),
      streak: Number(d.streak || 0),
      lastActiveDate: String(d.lastActiveDate || ""),
      totalAwards: Number(d.totalAwards || 0),
      byTool: (d.byTool as CloudLabProgressInput["byTool"]) || {},
      dailyXp: (d.dailyXp as Record<string, number>) || {},
      claimedKeys: (d.claimedKeys as Record<string, string>) || {},
      dailyToolCounts: (d.dailyToolCounts as Record<string, number>) || {},
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// ============================================================================
// APP 2: BEM-ESTAR EDUCACIONAL PARA JOVENS & HÁBITOS DIÁRIOS
// ============================================================================

export async function saveCloudYouthActivity(
  uid: string,
  input: CloudYouthActivityInput,
): Promise<string> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const docId = sanitizeFirestoreId(
    `${input.moduleId}_${input.activityType}_${input.activityId || "done"}`,
    "act",
  );
  const path = `users/${safeUid}/youthActivities/${docId}`;
  const ref = doc(db, "users", safeUid, "youthActivities", docId);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        ...(typeof input.score === "number" ? { score: clampNumber(input.score, 0, 1000) } : {}),
        xpEarned: clampNumber(input.xpEarned, 0, 500),
        completed: Boolean(input.completed),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid: safeUid,
        moduleId: clampString(input.moduleId, 64, "mod-1"),
        activityType: clampString(input.activityType, 40, "exercise"),
        ...(input.activityId ? { activityId: clampString(input.activityId, 80) } : {}),
        ...(typeof input.score === "number" ? { score: clampNumber(input.score, 0, 1000) } : {}),
        xpEarned: clampNumber(input.xpEarned, 0, 500),
        completed: Boolean(input.completed),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCloudYouthActivities(uid: string, moduleId?: string) {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const path = `users/${safeUid}/youthActivities`;
  try {
    const constraints = [where("uid", "==", safeUid)];
    if (moduleId) constraints.push(where("moduleId", "==", clampString(moduleId, 64)));
    const q = query(collection(db, "users", safeUid, "youthActivities"), ...constraints, limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudHabitEntry(
  uid: string,
  input: CloudHabitEntryInput,
): Promise<string> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const entryId = sanitizeFirestoreId(
    input.id || `${input.toolType}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    "habit",
  );
  const path = `users/${safeUid}/habitJournal/${entryId}`;
  const ref = doc(db, "users", safeUid, "habitJournal", entryId);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        title: clampString(input.title, 160, "Registro"),
        content: clampString(input.content, 1200, ""),
        ...(typeof input.score === "number" ? { score: clampNumber(input.score, 0, 100) } : {}),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid: safeUid,
        toolType: input.toolType,
        title: clampString(input.title, 160, "Registro"),
        content: clampString(input.content, 1200, ""),
        ...(typeof input.score === "number" ? { score: clampNumber(input.score, 0, 100) } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return entryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// ============================================================================
// APP 3: NR-1 CORPORATIVO & PLAYBOOK + PERMA LEADS & SAAS QUOTES
// ============================================================================

export async function upsertCloudNr1Workspace(
  uid: string,
  input: CloudNr1WorkspaceInput,
): Promise<string> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const workspaceId = sanitizeFirestoreId(input.workspaceId, "nr1_ws");
  const path = `users/${safeUid}/nr1Workspaces/${workspaceId}`;
  const ref = doc(db, "users", safeUid, "nr1Workspaces", workspaceId);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      const prevStatus = existingSnap.data()?.status;
      if (prevStatus === "archived") return workspaceId;
      await updateDoc(ref, {
        companyName: clampString(input.companyName, 160, "Organização"),
        employeesBand: clampString(input.employeesBand, 60, "1-50"),
        ...(input.activeCycleId ? { activeCycleId: clampString(input.activeCycleId, 80) } : {}),
        status: input.status,
        readinessScore: clampNumber(input.readinessScore, 0, 100),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid: safeUid,
        companyName: clampString(input.companyName, 160, "Organização"),
        employeesBand: clampString(input.employeesBand, 60, "1-50"),
        ...(input.activeCycleId ? { activeCycleId: clampString(input.activeCycleId, 80) } : {}),
        status: input.status === "archived" ? "active" : input.status,
        readinessScore: clampNumber(input.readinessScore, 0, 100),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return workspaceId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function submitCloudNr1SurveyResponse(input: {
  cycleId: string;
  unitLabel: string;
  scores: Record<string, number>;
}): Promise<string> {
  const responseId = sanitizeFirestoreId(
    `nr1_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    "nr1",
  );
  const path = `nr1SurveyResponses/${responseId}`;

  const safeScores = capMapEntries(input.scores, 30);
  const values = Object.values(safeScores).filter((v) => typeof v === "number" && Number.isFinite(v));
  const avgScore =
    values.length > 0
      ? clampNumber(Math.round(values.reduce((a, b) => a + b, 0) / values.length), 0, 100)
      : 0;

  try {
    await setDoc(doc(db, "nr1SurveyResponses", responseId), {
      cycleId: sanitizeFirestoreId(input.cycleId, "cycle"),
      unitLabel: clampString(input.unitLabel || "Geral", 100, "Geral"),
      avgScore,
      scores: Object.keys(safeScores).length > 0 ? safeScores : { geral: avgScore },
      submittedAt: serverTimestamp(),
    });
    return responseId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveCloudPermaLead(
  uid: string,
  input: CloudPermaLeadInput,
): Promise<string> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const leadId = sanitizeFirestoreId(
    input.leadId || `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    "lead",
  );
  const path = `permaLeads/${leadId}`;
  const ref = doc(db, "permaLeads", leadId);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      if (existingSnap.data()?.status === "concluido") return leadId;
      await updateDoc(ref, {
        status: input.status,
        ...(typeof input.overallScore === "number"
          ? { overallScore: clampNumber(input.overallScore, 0, 100) }
          : {}),
        ...(input.topFocusPillar ? { topFocusPillar: clampString(input.topFocusPillar, 80) } : {}),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerUid: safeUid,
        name: clampString(input.name, 120, "Participante"),
        email: clampString(input.email, 180),
        audience: input.audience,
        status: input.status,
        ...(typeof input.overallScore === "number"
          ? { overallScore: clampNumber(input.overallScore, 0, 100) }
          : {}),
        ...(input.topFocusPillar ? { topFocusPillar: clampString(input.topFocusPillar, 80) } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return leadId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveCloudSaasQuote(
  uid: string,
  input: CloudSaasQuoteInput,
): Promise<string> {
  const safeUid = sanitizeFirestoreId(uid, "user");
  const quoteId = sanitizeFirestoreId(
    input.quoteId || `quote_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    "quote",
  );
  const path = `saasQuotes/${quoteId}`;

  const selectedApps = (input.selectedApps || [])
    .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
    .map((s) => s.trim().slice(0, 80))
    .slice(0, 3);

  try {
    await setDoc(doc(db, "saasQuotes", quoteId), {
      ownerUid: safeUid,
      contactName: clampString(input.contactName, 120, "Contato"),
      email: clampString(input.email, 180),
      ...(input.organization ? { organization: clampString(input.organization, 160) } : {}),
      segment: input.segment,
      billingCycle: input.billingCycle,
      selectedApps: selectedApps.length > 0 ? selectedApps : ["app_curso_7_eixos"],
      monthlyTotalBrl: clampNumber(input.monthlyTotalBrl, 0, 1_000_000),
      createdAt: serverTimestamp(),
    });
    return quoteId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
