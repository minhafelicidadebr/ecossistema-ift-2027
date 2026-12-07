import { useState, useEffect, createContext, useContext, ReactNode, useCallback } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { parseProfileRoles, type ProfileRolesPayload } from "@/lib/auth-profile";
import { CURSO_STORAGE_EVENT, loadCursoProgress } from "@/curso/lib/cursoStorage";
import { useFirebase } from "@/contexts/FirebaseContext";

export interface CursoProfile {
  user_id: string;
  full_name: string;
  role: string;
  roles: string[];
  total_points: number;
  current_level: number;
  streak_days: number;
  last_activity_at: string | null;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string, metadata?: Record<string, string>) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  profile: CursoProfile | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapUnifiedRoles(appRoles: string[]): string[] {
  const mapped = new Set<string>();
  for (const r of appRoles) {
    if (r === "manager") {
      mapped.add("gestor_educacional");
      mapped.add("teacher");
    } else if (r === "teacher") {
      mapped.add("teacher");
    } else if (r === "student") {
      mapped.add("student");
    } else {
      mapped.add(r);
    }
  }
  if (mapped.size === 0) mapped.add("student");
  return Array.from(mapped);
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user: fbUser, profile: fbProfile, signOutCloud } = useFirebase();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<CursoProfile | null>(null);

  const fetchProfile = useCallback(async (authUser: User) => {
    const localProgress = loadCursoProgress(authUser.id);
    let fullName =
      (typeof authUser.user_metadata?.full_name === "string" && authUser.user_metadata.full_name) ||
      authUser.email?.split("@")[0] ||
      "Estudante";
    let roles: string[] = ["student"];
    let dbXp = 0;

    try {
      const { data: profileRpc } = await supabase.rpc("get_my_profile");
      const row = (Array.isArray(profileRpc) ? profileRpc[0] : profileRpc) as
        | (ProfileRolesPayload & { full_name?: string | null })
        | null
        | undefined;
      if (row) {
        if (typeof row.full_name === "string" && row.full_name.trim()) {
          fullName = row.full_name;
        }
        roles = mapUnifiedRoles(parseProfileRoles(row));
      }
    } catch {
      // Mantém perfil mínimo derivado da sessão autenticada
    }

    try {
      const { data: progressRows } = await supabase
        .from("user_progress")
        .select("xp_earned")
        .eq("user_id", authUser.id);
      if (progressRows) {
        dbXp = progressRows.reduce((acc, row) => acc + (row.xp_earned || 0), 0);
      }
    } catch {
      // Continua apenas com XP local do curso
    }

    const totalPoints = dbXp + localProgress.totalPoints;
    const currentLevel = Math.max(1, Math.floor(totalPoints / 500) + 1);

    setProfile({
      user_id: authUser.id,
      full_name: fullName,
      role: roles[0] || "student",
      roles,
      total_points: totalPoints,
      current_level: currentLevel,
      streak_days: localProgress.streakDays,
      last_activity_at: localProgress.lastActivityAt,
    });
  }, []);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        setTimeout(() => {
          void fetchProfile(nextSession.user);
        }, 0);
      } else {
        setProfile(null);
      }
    });

    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      if (currentSession?.user) {
        void fetchProfile(currentSession.user);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [fetchProfile]);

  useEffect(() => {
    if (!user) return;
    const onStorageUpdate = () => {
      void fetchProfile(user);
    };
    window.addEventListener(CURSO_STORAGE_EVENT, onStorageUpdate);
    return () => window.removeEventListener(CURSO_STORAGE_EVENT, onStorageUpdate);
  }, [user, fetchProfile]);

  const signUp = async (email: string, password: string, fullName: string, metadata?: Record<string, string>) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, ...metadata },
        emailRedirectTo: window.location.origin,
      },
    });
    if (error) throw error;
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signOut = async () => {
    await Promise.allSettled([supabase.auth.signOut(), signOutCloud()]);
  };

  const effectiveProfile: CursoProfile | null =
    profile ??
    (fbUser
      ? (() => {
          const local = loadCursoProgress(fbUser.uid);
          const totalPoints = Math.max(local.totalPoints, fbProfile?.totalPoints ?? 0);
          const streakDays = Math.max(local.streakDays, fbProfile?.streakDays ?? 0);
          const role = fbProfile?.role || "student";
          return {
            user_id: fbUser.uid,
            full_name:
              fbProfile?.displayName ||
              fbUser.displayName ||
              fbUser.email?.split("@")[0] ||
              "Estudante",
            role,
            roles: [role],
            total_points: totalPoints,
            current_level: Math.max(1, Math.floor(totalPoints / 500) + 1),
            streak_days: streakDays,
            last_activity_at: local.lastActivityAt,
          };
        })()
      : null);

  return (
    <AuthContext.Provider
      value={{ user, session, loading, signUp, signIn, signOut, profile: effectiveProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
