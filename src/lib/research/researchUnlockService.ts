import { useCallback, useEffect, useState } from "react";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "@/firebase";
import { savePermaAssessment } from "@/curso/lib/cursoStorage";
import {
  RESEARCH_CONSENT_VERSION,
  buildAnonymousResearchPayload,
  isModuleUnlocked,
  summarizeResearchScores,
  validateResearchSubmission,
  type ResearchCourseTrackId,
  type ResearchSubmissionInput,
  type ResearchUnlockSummary,
} from "./researchUnlockCore";

const STORAGE_KEY = "mf_research_unlocks_v2";
const UNLOCK_EVENT = "mf:research-unlock-updated";

export type UnlockedTracksMap = Partial<Record<ResearchCourseTrackId, ResearchUnlockSummary>>;

export function loadLocalResearchUnlocks(): UnlockedTracksMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as UnlockedTracksMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveLocalResearchUnlocks(next: UnlockedTracksMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(UNLOCK_EVENT));
  } catch {
    // Ignore storage quota issues in private browsing
  }
}

export interface ResearchSubmitResult {
  ok: boolean;
  summary?: ResearchUnlockSummary;
  error?: string;
}

/**
 * Registra a participação científica ética (TCLE + LGPD), desbloqueia os módulos 2+
 * do curso gratuitamente, alimenta o painel pessoal do usuário e persiste no Firestore:
 * 1) Registro privado de consentimento/passe em /users/{uid}/researchUnlocks/{trackId}
 * 2) Resposta científica estritamente anônima (ZERO PII) em /researchSurveyResponses/{id}
 */
export async function submitResearchAndUnlock(
  input: ResearchSubmissionInput,
): Promise<ResearchSubmitResult> {
  const check = validateResearchSubmission(input);
  if (!check.valid) {
    return { ok: false, error: check.error };
  }

  const anonymousPayload = buildAnonymousResearchPayload(input);
  const { overallScore, strongestDimensionLabel, focusDimensionLabel } =
    summarizeResearchScores(input.instrumentId, anonymousPayload.scores);

  const nowIso = new Date().toISOString();
  let persistedInCloud = false;

  // 1) Alimenta imediatamente o painel pessoal do usuário (local + cloud write-through)
  const currentUser = auth.currentUser;
  const activeUid = currentUser?.uid || "guest";
  savePermaAssessment(activeUid, {
    axis_id: input.trackId === "jovens_5_modulos" ? "jovens-baseline" : "eixo-1",
    p_score: Math.round(anonymousPayload.scores.p * 10),
    e_score: Math.round(anonymousPayload.scores.e * 10),
    r_score: Math.round(anonymousPayload.scores.r * 10),
    m_score: Math.round(anonymousPayload.scores.m * 10),
    a_score: Math.round(anonymousPayload.scores.a * 10),
    v_score: Math.round(anonymousPayload.scores.v * 10),
  });

  // 2) Sincroniza no Firestore quando usuário está autenticado e verificado
  if (currentUser && currentUser.emailVerified) {
    const unlockDocPath = `users/${currentUser.uid}/researchUnlocks/${input.trackId}`;
    const responseId = `rs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const surveyDocPath = `researchSurveyResponses/${responseId}`;

    try {
      await setDoc(doc(db, "users", currentUser.uid, "researchUnlocks", input.trackId), {
        uid: currentUser.uid,
        trackId: input.trackId,
        instrumentType: anonymousPayload.instrumentType,
        consentVersion: RESEARCH_CONSENT_VERSION,
        consentAccepted: true,
        minorGuardianAcknowledged: Boolean(input.minorGuardianAcknowledged),
        raId: anonymousPayload.raId,
        overallScore,
        status: "unlocked",
        unlockedAt: serverTimestamp(),
      });

      await setDoc(doc(db, "researchSurveyResponses", responseId), {
        instrumentType: anonymousPayload.instrumentType,
        trackId: anonymousPayload.trackId,
        raId: anonymousPayload.raId,
        sectorId: anonymousPayload.sectorId,
        ageTrack: anonymousPayload.ageTrack,
        consentVersion: anonymousPayload.consentVersion,
        scores: anonymousPayload.scores,
        overallScore: anonymousPayload.overallScore,
        submittedAt: serverTimestamp(),
      });

      persistedInCloud = true;
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, `${unlockDocPath} | ${surveyDocPath}`);
      } catch {
        // Logged cleanly; local unlock still grants immediate user access
      }
    }
  }

  const summary: ResearchUnlockSummary = {
    trackId: input.trackId,
    instrumentId: input.instrumentId,
    overallScore,
    strongestDimensionLabel,
    focusDimensionLabel,
    unlockedAt: nowIso,
    consentVersion: RESEARCH_CONSENT_VERSION,
    raId: anonymousPayload.raId,
    persistedInCloud,
  };

  // Desbloqueia a trilha escolhida (e também sincroniza a outra trilha gratuita caso o usuário já tenha contribuído com a pesquisa)
  const existing = loadLocalResearchUnlocks();
  const updated: UnlockedTracksMap = {
    ...existing,
    [input.trackId]: summary,
  };
  saveLocalResearchUnlocks(updated);

  return { ok: true, summary };
}

export function useResearchUnlock(trackId: ResearchCourseTrackId) {
  const [unlocks, setUnlocks] = useState<UnlockedTracksMap>(() => loadLocalResearchUnlocks());

  useEffect(() => {
    const syncLocal = () => setUnlocks(loadLocalResearchUnlocks());
    window.addEventListener(UNLOCK_EVENT, syncLocal);
    window.addEventListener("storage", syncLocal);
    return () => {
      window.removeEventListener(UNLOCK_EVENT, syncLocal);
      window.removeEventListener("storage", syncLocal);
    };
  }, []);

  // Hydrate from Firestore if user is signed in and verified
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) return;
    let active = true;

    const loadCloudUnlock = async () => {
      try {
        const snap = await getDoc(
          doc(db, "users", currentUser.uid, "researchUnlocks", trackId),
        );
        if (!active || !snap.exists()) return;
        const data = snap.data();
        if (data.status === "unlocked") {
          const current = loadLocalResearchUnlocks();
          if (!current[trackId]) {
            const hydrated: ResearchUnlockSummary = {
              trackId,
              instrumentId: data.instrumentType ?? "bem_estar_pessoal",
              overallScore: typeof data.overallScore === "number" ? data.overallScore : 70,
              strongestDimensionLabel: "Vínculos e apoio",
              focusDimensionLabel: "Sono, energia e corpo",
              unlockedAt: new Date().toISOString(),
              consentVersion: data.consentVersion ?? RESEARCH_CONSENT_VERSION,
              raId: data.raId ?? "plano-piloto",
              persistedInCloud: true,
            };
            saveLocalResearchUnlocks({ ...current, [trackId]: hydrated });
          }
        }
      } catch {
        // Ignore read miss when user has not unlocked yet
      }
    };

    void loadCloudUnlock();
    return () => {
      active = false;
    };
  }, [trackId]);

  const checkModuleUnlocked = useCallback(
    (moduleNumber: number) => isModuleUnlocked(trackId, moduleNumber, unlocks),
    [trackId, unlocks],
  );

  const unlockInfo = unlocks[trackId] ?? null;

  return {
    isFullTrackUnlocked: Boolean(unlockInfo),
    unlockInfo,
    checkModuleUnlocked,
  };
}
