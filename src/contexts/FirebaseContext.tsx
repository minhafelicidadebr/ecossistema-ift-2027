import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db, googleProvider, handleFirestoreError, OperationType } from "@/firebase";
import {
  detectActiveAppFromPath,
  ensureUserCloudProfile,
  loadAllCloudAxisProgress,
  loadCloudAccessibilityPrefs,
  loadCloudLabProgress,
  loadCloudPermaAssessments,
  saveCloudAccessibilityPrefs,
  syncCloudAxisProgress,
  syncCloudLabProgress,
  type CloudUserProfile,
} from "@/lib/firebase/cloudRepository";
import {
  CURSO_STORAGE_EVENT,
  hydrateCursoProgressFromCloud,
  loadCursoProgress,
} from "@/curso/lib/cursoStorage";
import {
  applyA11yPreferencesToDom,
  A11Y_CHANGE_EVENT,
  A11Y_STORAGE_KEY,
  loadA11yPreferences,
  type A11yPreferences,
} from "@/curso/lib/a11yPreferences";

export type CloudSyncStatus = "guest" | "syncing" | "synced" | "error";

interface FirebaseContextValue {
  authReady: boolean;
  user: User | null;
  profile: CloudUserProfile | null;
  syncStatus: CloudSyncStatus;
  signInWithGoogle: () => Promise<User | null>;
  signOutCloud: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | undefined>(undefined);

const LAB_STORAGE_KEY = "lab-progress-v1";
const LAB_STORAGE_EVENT = "lab-progress:update";

function readLocalLabSnapshot() {
  try {
    const raw = window.localStorage.getItem(LAB_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<CloudUserProfile | null>(null);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>("guest");
  const hydratedUidRef = useRef<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        hydratedUidRef.current = null;
        setProfile(null);
        setSyncStatus("guest");
      }
    });
    return () => unsubscribe();
  }, []);

  // Bidirectional cloud hydration + real-time listeners once auth is ready & email verified
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;

    let cancelled = false;
    const uid = user.uid;
    const unsubs: Array<() => void> = [];

    const bootstrapAndListen = async () => {
      setSyncStatus("syncing");
      try {
        const guestCurso = loadCursoProgress("guest");
        const uidCurso = loadCursoProgress(uid);
        const mergedLocalPoints = Math.max(guestCurso.totalPoints, uidCurso.totalPoints);
        const mergedLocalStreak = Math.max(guestCurso.streakDays, uidCurso.streakDays);

        const activeApp = detectActiveAppFromPath(
          typeof window !== "undefined" ? window.location.pathname : "/",
        );

        // 1. Ensure canonical profile + split PII doc exist atomically
        const cloudProfile = await ensureUserCloudProfile(user, activeApp, {
          totalPoints: mergedLocalPoints,
          streakDays: mergedLocalStreak,
        });
        if (cancelled) return;
        setProfile(cloudProfile);

        // 2. Hydrate & merge once per authenticated session
        if (hydratedUidRef.current !== uid) {
          hydratedUidRef.current = uid;

          const [cloudPerma, cloudAxes, cloudLab, cloudA11y] = await Promise.all([
            loadCloudPermaAssessments(uid),
            loadAllCloudAxisProgress(uid),
            loadCloudLabProgress(uid),
            loadCloudAccessibilityPrefs(uid),
          ]);
          if (cancelled) return;

          // Merge App 1 (7 Eixos + PERMA+V)
          const mergedCompleted = new Set<string>([
            ...guestCurso.completedActivities,
            ...uidCurso.completedActivities,
          ]);
          const mergedBadges = new Set<string>([
            ...guestCurso.earnedBadges,
            ...uidCurso.earnedBadges,
          ]);
          let cloudAxisPoints = 0;
          let cloudAxisStreak = 0;
          for (const ax of cloudAxes) {
            for (const act of ax.completedActivities || []) mergedCompleted.add(act);
            for (const b of ax.earnedBadges || []) mergedBadges.add(b);
            cloudAxisPoints = Math.max(cloudAxisPoints, Number(ax.totalPoints || 0));
            cloudAxisStreak = Math.max(cloudAxisStreak, Number(ax.streakDays || 0));
          }

          const finalPoints = Math.max(mergedLocalPoints, cloudAxisPoints, cloudProfile.totalPoints);
          const finalStreak = Math.max(mergedLocalStreak, cloudAxisStreak, cloudProfile.streakDays);

          const mergedPerma = [
            ...cloudPerma,
            ...uidCurso.permaHistory,
            ...guestCurso.permaHistory,
          ]
            .filter(
              (item, index, arr) =>
                arr.findIndex((other) => other.created_at === item.created_at) === index,
            )
            .slice(0, 20);

          hydrateCursoProgressFromCloud(uid, {
            permaHistory: mergedPerma,
            completedActivities: Array.from(mergedCompleted),
            earnedBadges: Array.from(mergedBadges),
            totalPoints: finalPoints,
            streakDays: finalStreak,
            lastActivityAt:
              mergedPerma[0]?.created_at ?? uidCurso.lastActivityAt ?? guestCurso.lastActivityAt,
          });

          if (mergedLocalPoints > cloudAxisPoints || mergedCompleted.size > 0) {
            void syncCloudAxisProgress(uid, {
              axisNumber: 1,
              completedActivities: Array.from(mergedCompleted),
              earnedBadges: Array.from(mergedBadges),
              totalPoints: finalPoints,
              streakDays: finalStreak,
            }).catch(() => {});
          }

          // Merge App 1 Lab Progress (9 instruments)
          const localLab = readLocalLabSnapshot();
          if (cloudLab && (!localLab || cloudLab.xp >= (localLab.xp || 0))) {
            try {
              window.localStorage.setItem(
                LAB_STORAGE_KEY,
                JSON.stringify({
                  ...localLab,
                  ...cloudLab,
                  lastActivity: localLab?.lastActivity ?? {},
                }),
              );
              window.dispatchEvent(new Event(LAB_STORAGE_EVENT));
            } catch {
              // Ignore storage quota errors
            }
          } else if (localLab && typeof localLab.xp === "number" && localLab.xp > 0) {
            void syncCloudLabProgress(uid, {
              xp: localLab.xp || 0,
              streak: localLab.streak || 0,
              lastActiveDate: localLab.lastActiveDate || "",
              totalAwards: localLab.totalAwards || 0,
              byTool: localLab.byTool || {},
              dailyXp: localLab.dailyXp || {},
              claimedKeys: localLab.claimedKeys || {},
              dailyToolCounts: localLab.dailyToolCounts || {},
            }).catch(() => {});
          }

          // Merge Accessibility Preferences
          if (cloudA11y) {
            applyA11yPreferencesToDom(cloudA11y);
            try {
              window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(cloudA11y));
              window.dispatchEvent(
                new CustomEvent<A11yPreferences>(A11Y_CHANGE_EVENT, { detail: cloudA11y }),
              );
            } catch {
              // Ignore storage errors
            }
          } else {
            void saveCloudAccessibilityPrefs(uid, loadA11yPreferences()).catch(() => {});
          }
        }

        // 3. Real-time listeners (strictly after authReady && user verified)
        const userDocPath = `users/${uid}`;
        unsubs.push(
          onSnapshot(
            doc(db, "users", uid),
            (snap) => {
              if (snap.exists()) {
                setProfile(snap.data() as CloudUserProfile);
                window.dispatchEvent(new CustomEvent(CURSO_STORAGE_EVENT, { detail: { userId: uid } }));
              }
            },
            (err) => {
              setSyncStatus("error");
              handleFirestoreError(err, OperationType.GET, userDocPath);
            },
          ),
        );

        const labDocPath = `users/${uid}/labProgress/main`;
        unsubs.push(
          onSnapshot(
            doc(db, "users", uid, "labProgress", "main"),
            (snap) => {
              if (!snap.exists()) return;
              const cloudData = snap.data();
              const localLab = readLocalLabSnapshot();
              if (!localLab || Number(cloudData.xp || 0) > Number(localLab.xp || 0)) {
                try {
                  window.localStorage.setItem(
                    LAB_STORAGE_KEY,
                    JSON.stringify({
                      xp: Number(cloudData.xp || 0),
                      streak: Number(cloudData.streak || 0),
                      lastActiveDate: String(cloudData.lastActiveDate || ""),
                      totalAwards: Number(cloudData.totalAwards || 0),
                      byTool: cloudData.byTool || {},
                      dailyXp: cloudData.dailyXp || {},
                      claimedKeys: cloudData.claimedKeys || {},
                      dailyToolCounts: cloudData.dailyToolCounts || {},
                      lastActivity: localLab?.lastActivity ?? {},
                    }),
                  );
                  window.dispatchEvent(new Event(LAB_STORAGE_EVENT));
                } catch {
                  // Ignore storage errors
                }
              }
            },
            (err) => {
              setSyncStatus("error");
              handleFirestoreError(err, OperationType.GET, labDocPath);
            },
          ),
        );

        if (!cancelled) setSyncStatus("synced");
      } catch (err) {
        if (!cancelled) {
          setSyncStatus("error");
          console.error("[FirebaseProvider] Cloud sync failed:", err);
        }
      }
    };

    void bootstrapAndListen();

    return () => {
      cancelled = true;
      for (const unsub of unsubs) unsub();
    };
  }, [authReady, user]);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        return null;
      }
      throw err;
    }
  }, []);

  const signOutCloud = useCallback(async () => {
    await signOut(auth);
  }, []);

  const value = useMemo<FirebaseContextValue>(
    () => ({
      authReady,
      user,
      profile,
      syncStatus,
      signInWithGoogle,
      signOutCloud,
    }),
    [authReady, user, profile, syncStatus, signInWithGoogle, signOutCloud],
  );

  return <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error("useFirebase must be used within FirebaseProvider");
  }
  return ctx;
}
