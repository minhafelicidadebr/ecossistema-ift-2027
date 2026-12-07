/**
 * Persistência Multi-Tenant em Firestore para Identidades White-Label
 * (Prefeituras Cidade Feliz & Empresas NR-1) autenticadas via Google Login.
 *
 * Nunca armazena imagens base64 pesadas no Firestore (limite 1MB);
 * armazena metadados enxutos e validados contra firebase-blueprint.json.
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import {
  clampString,
  db,
  handleFirestoreError,
  OperationType,
  sanitizeFirestoreId,
} from "@/firebase";
import type { TenantMode } from "./brandChameleonEngine";

export interface SavedWhiteLabelProfile {
  profileId: string;
  ownerUid: string;
  mode: TenantMode;
  orgName: string;
  city: string;
  state: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  heroPresetId: string;
  crestInitials: string;
  diagnosticSummary: string;
}

const HEX_REGEX = /^#[0-9A-Fa-f]{6}$/;

function safeHex(val: string, fallback: string): string {
  return HEX_REGEX.test(val) ? val.toUpperCase() : fallback;
}

export async function saveWhiteLabelProfileToCloud(
  ownerUid: string,
  profile: Omit<SavedWhiteLabelProfile, "profileId" | "ownerUid">,
): Promise<string> {
  const slugBase = `${profile.mode}_${profile.city}_${profile.state}_${ownerUid.slice(0, 8)}`;
  const profileId = sanitizeFirestoreId(slugBase.toLowerCase(), "wl_profile");
  const path = `whiteLabelProfiles/${profileId}`;
  const docRef = doc(db, "whiteLabelProfiles", profileId);

  const mutableFields = {
    mode: profile.mode === "empresa" ? "empresa" : "prefeitura",
    orgName: clampString(profile.orgName, 140, "Instituição Parceira"),
    city: clampString(profile.city, 100, "Município"),
    state: clampString(profile.state, 40, "BR"),
    tagline: clampString(profile.tagline, 180, ""),
    heroTitle: clampString(profile.heroTitle, 180, "Cidade Feliz"),
    heroSubtitle: clampString(profile.heroSubtitle, 360, ""),
    primaryHex: safeHex(profile.primaryHex, "#0284C7"),
    secondaryHex: safeHex(profile.secondaryHex, "#0F766E"),
    accentHex: safeHex(profile.accentHex, "#F59E0B"),
    heroPresetId: clampString(profile.heroPresetId, 40, "litoral"),
    crestInitials: clampString(profile.crestInitials, 6, "CF").toUpperCase(),
    diagnosticSummary: clampString(profile.diagnosticSummary, 800, ""),
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, mutableFields);
    } else {
      await setDoc(docRef, {
        ownerUid: sanitizeFirestoreId(ownerUid, "user"),
        ...mutableFields,
        createdAt: serverTimestamp(),
      });
    }
    return profileId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadMyWhiteLabelProfilesFromCloud(
  ownerUid: string,
): Promise<SavedWhiteLabelProfile[]> {
  const path = "whiteLabelProfiles";
  try {
    const q = query(
      collection(db, "whiteLabelProfiles"),
      where("ownerUid", "==", ownerUid),
      limit(10),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        profileId: d.id,
        ownerUid: String(data.ownerUid ?? ownerUid),
        mode: data.mode === "empresa" ? "empresa" : "prefeitura",
        orgName: String(data.orgName ?? ""),
        city: String(data.city ?? ""),
        state: String(data.state ?? ""),
        tagline: String(data.tagline ?? ""),
        heroTitle: String(data.heroTitle ?? ""),
        heroSubtitle: String(data.heroSubtitle ?? ""),
        primaryHex: safeHex(String(data.primaryHex ?? ""), "#0284C7"),
        secondaryHex: safeHex(String(data.secondaryHex ?? ""), "#0F766E"),
        accentHex: safeHex(String(data.accentHex ?? ""), "#F59E0B"),
        heroPresetId: String(data.heroPresetId ?? "litoral"),
        crestInitials: String(data.crestInitials ?? "CF"),
        diagnosticSummary: String(data.diagnosticSummary ?? ""),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
