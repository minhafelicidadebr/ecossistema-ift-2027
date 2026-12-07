import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/firebase";
import {
  FAMILY_LGPD_CONSENT_VERSION,
  sanitizeInviteText,
  type FamilyEngagementEventType,
  type FamilyGiftKind,
  type FamilyProfileRecord,
  type FamilyRelationshipRole,
} from "./familyPortalEngine";

const PROFILE_STORAGE_KEY = "ift_family_portal_profile_v1";

export function loadLocalFamilyProfile(): FamilyProfileRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FamilyProfileRecord>;
    if (!parsed.uid || !parsed.displayName || !parsed.email || !parsed.lgpdConsentAccepted) {
      return null;
    }
    return parsed as FamilyProfileRecord;
  } catch {
    return null;
  }
}

export function saveLocalFamilyProfile(profile: FamilyProfileRecord): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearLocalFamilyProfile(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PROFILE_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

/**
 * 1-click Google Sign-In via Firebase popup (per platform iframe & auth guidelines).
 */
export async function signInFamilyWithGoogle(): Promise<{
  ok: boolean;
  uid?: string;
  displayName?: string;
  email?: string;
  error?: string;
}> {
  if (!auth) {
    return {
      ok: false,
      error: "Autenticação Google indisponível neste ambiente. Use o cadastro rápido por e-mail abaixo.",
    };
  }
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const credential = await signInWithPopup(auth, provider);
    const user = credential.user;
    return {
      ok: true,
      uid: user.uid,
      displayName: user.displayName || user.email?.split("@")[0] || "Familiar",
      email: user.email || "",
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes("popup-closed-by-user")) {
      return {
        ok: false,
        error: "Janela do Google fechada antes de concluir. Você pode tentar novamente ou usar o e-mail abaixo.",
      };
    }
    return {
      ok: false,
      error: "Não foi possível entrar com o Google agora. Use o cadastro rápido por e-mail abaixo.",
    };
  }
}

/**
 * Persists family profile & LGPD consent to localStorage, Firestore (when signed in),
 * and the server-side family telemetry API so the Institute's CRM report reflects family participation.
 */
export async function persistFamilyProfileAndConsent(input: {
  uid?: string;
  displayName: string;
  email: string;
  relationshipRole: FamilyRelationshipRole;
  schoolOrCity?: string;
  authProvider: "google" | "quick_email";
  giftKind: FamilyGiftKind;
  tedId?: string;
  fromStudentName?: string;
}): Promise<FamilyProfileRecord> {
  const currentUser = auth?.currentUser;
  const resolvedUid =
    input.uid ||
    currentUser?.uid ||
    `fam_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  const nowIso = new Date().toISOString();
  const profile: FamilyProfileRecord = {
    uid: resolvedUid,
    displayName: sanitizeInviteText(input.displayName, 120) || "Familiar",
    email: sanitizeInviteText(input.email, 140).toLowerCase(),
    relationshipRole: input.relationshipRole,
    schoolOrCity: sanitizeInviteText(input.schoolOrCity, 100) || undefined,
    consentVersion: FAMILY_LGPD_CONSENT_VERSION,
    lgpdConsentAccepted: true,
    lgpdArt14Aware: true,
    consentedAtIso: nowIso,
    authProvider: input.authProvider,
  };

  saveLocalFamilyProfile(profile);

  // Best-effort Firestore write when authenticated with a verified Firebase user
  if (db && currentUser && currentUser.uid === resolvedUid) {
    try {
      await setDoc(
        doc(db, "familyProfiles", resolvedUid),
        {
          uid: resolvedUid,
          displayName: profile.displayName,
          email: profile.email,
          relationshipRole: profile.relationshipRole,
          schoolOrCity: profile.schoolOrCity || "",
          consentVersion: profile.consentVersion,
          lgpdConsentAccepted: true,
          lgpdArt14Aware: true,
          authProvider: profile.authProvider,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );
    } catch {
      // Non-blocking: backend telemetry and local state remain active
    }
  }

  await recordFamilyEngagementEvent({
    profile,
    eventType: "lgpd_consent_accepted",
    giftKind: input.giftKind,
    tedId: input.tedId,
    fromStudentName: input.fromStudentName,
  });

  return profile;
}

export async function recordFamilyEngagementEvent(input: {
  profile: Pick<FamilyProfileRecord, "uid" | "displayName" | "email" | "relationshipRole" | "schoolOrCity" | "authProvider">;
  eventType: FamilyEngagementEventType;
  giftKind: FamilyGiftKind;
  tedId?: string;
  fromStudentName?: string;
}): Promise<void> {
  const engagementId = `fe_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  // 1. Best-effort Firestore audit record for authenticated users
  const currentUser = auth?.currentUser;
  if (db && currentUser && currentUser.uid === input.profile.uid) {
    try {
      await setDoc(doc(db, "familyEngagements", engagementId), {
        id: engagementId,
        familyUid: currentUser.uid,
        familyName: sanitizeInviteText(input.profile.displayName, 120) || "Familiar",
        relationshipRole: input.profile.relationshipRole,
        eventType: input.eventType,
        giftKind: input.giftKind,
        tedId: sanitizeInviteText(input.tedId, 60) || "",
        fromStudentName: sanitizeInviteText(input.fromStudentName, 80) || "",
        schoolOrCity: sanitizeInviteText(input.profile.schoolOrCity, 100) || "",
        createdAt: serverTimestamp(),
      });
    } catch {
      // Non-blocking
    }
  }

  // 2. Server-side telemetry endpoint for unified Admin CRM reporting
  try {
    await fetch("/api/family/engagements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        familyUid: input.profile.uid,
        familyName: input.profile.displayName,
        email: input.profile.email,
        relationshipRole: input.profile.relationshipRole,
        authProvider: input.profile.authProvider,
        eventType: input.eventType,
        giftKind: input.giftKind,
        tedId: input.tedId || "",
        fromStudentName: input.fromStudentName || "",
        schoolOrCity: input.profile.schoolOrCity || "",
        consentVersion: FAMILY_LGPD_CONSENT_VERSION,
      }),
    });
  } catch {
    // Non-blocking
  }
}
