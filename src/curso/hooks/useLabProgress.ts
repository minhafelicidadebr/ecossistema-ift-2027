import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import { fxPing, fxSuccess, fxLevelUp, fxMilestone } from "@/curso/lib/feedbackFx";
import {
  getVerifiedFirebaseUid,
  syncCloudLabProgress,
} from "@/lib/firebase/cloudRepository";

const KEY = "lab-progress-v1";
const LAB_UPDATE_EVENT = "lab-progress:update";

export interface LabState {
  xp: number;
  byTool: Record<string, { xp: number; runs: number; lastAt: string }>;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
  lastActivity: Record<number, { activityId: string; moduleIdx: number; at: string }>; // by axisId
  totalAwards: number;
  dailyXp: Record<string, number>; // YYYY-MM-DD -> xp gained that day
  /** Idempotent claim keys (e.g., "c21:day-1", "mission:m1", "mindmap:eixo1:node") preventing infinite XP farming */
  claimedKeys: Record<string, string>;
  /** Daily counter per tool ("YYYY-MM-DD:toolId" -> count) enforcing healthy daily caps */
  dailyToolCounts: Record<string, number>;
}

export interface AwardOptions {
  silent?: boolean;
  reason?: string;
  /** Unique idempotency key — if already claimed, XP is not granted again */
  claimKey?: string;
  /** Maximum number of XP-granting awards for this tool on the same calendar day */
  maxPerDay?: number;
}

export interface LabTierInfo {
  id: "iniciante" | "explorador" | "praticante" | "mestre";
  label: string;
  emoji: string;
  next: number | null;
  progress: number;
  base: number;
}

const initial: LabState = {
  xp: 0,
  byTool: {},
  streak: 0,
  lastActiveDate: "",
  lastActivity: {},
  totalAwards: 0,
  dailyXp: {},
  claimedKeys: {},
  dailyToolCounts: {},
};

const today = () => new Date().toISOString().slice(0, 10);
const daysBetween = (a: string, b: string) => {
  if (!a || !b) return Infinity;
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
};

const read = (): LabState => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<LabState>;
    return {
      ...initial,
      ...parsed,
      byTool: parsed.byTool ?? {},
      lastActivity: parsed.lastActivity ?? {},
      dailyXp: parsed.dailyXp ?? {},
      claimedKeys: parsed.claimedKeys ?? {},
      dailyToolCounts: parsed.dailyToolCounts ?? {},
    };
  } catch {
    return initial;
  }
};

const MILESTONES = [50, 100, 250, 500, 1000, 2000, 5000];

export const computeTier = (xp: number): LabTierInfo => {
  if (xp >= 600) {
    return { id: "mestre", label: "Mestre", emoji: "👑", next: null, progress: 1, base: 600 };
  }
  if (xp >= 300) {
    return { id: "praticante", label: "Praticante", emoji: "⚡", next: 600, progress: (xp - 300) / 300, base: 300 };
  }
  if (xp >= 100) {
    return { id: "explorador", label: "Explorador", emoji: "🧭", next: 300, progress: (xp - 100) / 200, base: 100 };
  }
  return { id: "iniciante", label: "Iniciante", emoji: "🌱", next: 100, progress: Math.min(1, xp / 100), base: 0 };
};

export function applyLabAward(
  prev: LabState,
  toolId: string,
  xp: number,
  opts?: AwardOptions,
  dateOverride?: string,
): { next: LabState; granted: boolean } {
  const td = dateOverride ?? today();
  const claimedKeys = prev.claimedKeys ?? {};
  const dailyToolCounts = prev.dailyToolCounts ?? {};

  if (opts?.claimKey && claimedKeys[opts.claimKey]) {
    return { next: prev, granted: false };
  }

  const dailyKey = `${td}:${toolId}`;
  const currentDailyCount = dailyToolCounts[dailyKey] ?? 0;
  if (typeof opts?.maxPerDay === "number" && currentDailyCount >= opts.maxPerDay) {
    return { next: prev, granted: false };
  }

  const t = prev.byTool[toolId] ?? { xp: 0, runs: 0, lastAt: "" };
  let streak = prev.streak;
  if (prev.lastActiveDate !== td) {
    const gap = daysBetween(prev.lastActiveDate, td);
    streak = gap === 1 ? prev.streak + 1 : 1;
  } else if (streak === 0) {
    streak = 1;
  }

  const newXp = prev.xp + xp;
  const dailyXp = { ...(prev.dailyXp || {}), [td]: ((prev.dailyXp || {})[td] || 0) + xp };
  const nextClaimed = opts?.claimKey ? { ...claimedKeys, [opts.claimKey]: td } : claimedKeys;
  const nextDailyCounts = { ...dailyToolCounts, [dailyKey]: currentDailyCount + 1 };

  const next: LabState = {
    ...prev,
    xp: newXp,
    streak,
    lastActiveDate: td,
    totalAwards: prev.totalAwards + 1,
    dailyXp,
    claimedKeys: nextClaimed,
    dailyToolCounts: nextDailyCounts,
    byTool: {
      ...prev.byTool,
      [toolId]: { xp: t.xp + xp, runs: t.runs + 1, lastAt: new Date().toISOString() },
    },
  };

  return { next, granted: true };
}

export const useLabProgress = () => {
  const [state, setState] = useState<LabState>(() =>
    typeof window !== "undefined" ? read() : initial,
  );

  useEffect(() => {
    const s = read();
    const t = today();
    if (s.lastActiveDate && s.lastActiveDate !== t) {
      const gap = daysBetween(s.lastActiveDate, t);
      if (gap > 1) {
        s.streak = 0;
        try {
          localStorage.setItem(KEY, JSON.stringify(s));
        } catch {
          // Ignore storage errors
        }
      }
    }
    setState(s);

    const onCloudHydrate = () => {
      setState(read());
    };
    window.addEventListener(LAB_UPDATE_EVENT, onCloudHydrate);
    return () => window.removeEventListener(LAB_UPDATE_EVENT, onCloudHydrate);
  }, []);

  const award = useCallback((toolId: string, xp: number, opts?: AwardOptions): boolean => {
    let wasGranted = false;
    setState((prev) => {
      const { next, granted } = applyLabAward(prev, toolId, xp, opts);
      wasGranted = granted;
      if (!granted) return prev;

      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }

      const cloudUid = getVerifiedFirebaseUid();
      if (cloudUid) {
        void syncCloudLabProgress(cloudUid, {
          xp: next.xp,
          streak: next.streak,
          lastActiveDate: next.lastActiveDate,
          totalAwards: next.totalAwards,
          byTool: next.byTool,
          dailyXp: next.dailyXp,
          claimedKeys: next.claimedKeys,
          dailyToolCounts: next.dailyToolCounts,
        }).catch(() => {});
      }

      try {
        window.dispatchEvent(
          new CustomEvent("ift:award", { detail: { toolId, xp, reason: opts?.reason } }),
        );
      } catch {
        // Ignore event dispatch errors
      }

      if (!opts?.silent) {
        const prevTier = computeTier(prev.xp);
        const nextTier = computeTier(next.xp);
        const leveledUp = prevTier.id !== nextTier.id;
        const milestone = MILESTONES.find((m) => prev.xp < m && next.xp >= m);
        if (leveledUp) {
          toast.success(`Nível alcançado: ${nextTier.label}`, {
            description: `+${xp} IFT · ${next.xp} IFT acumulados no Laboratório.`,
            duration: 5000,
          });
          fxLevelUp();
        } else if (milestone) {
          toast.success(`Marco de ${milestone} IFT`, {
            description: `+${xp} IFT · ${opts?.reason || "prática científica concluída"}`,
            duration: 4500,
          });
          fxMilestone();
        } else {
          toast.success(`+${xp} IFT`, {
            description: opts?.reason || nextTier.label,
            duration: 2400,
          });
          if (xp >= 20) {
            fxSuccess();
          } else {
            fxPing();
          }
        }
        if (next.streak > prev.streak && next.streak > 1) {
          setTimeout(
            () => toast(`Sequência ativa: ${next.streak} dias consecutivos`, { duration: 2500 }),
            400,
          );
        }
      }

      return next;
    });

    return wasGranted;
  }, []);

  const setLastActivity = useCallback((axisId: number, activityId: string, moduleIdx: number) => {
    setState((prev) => {
      const next: LabState = {
        ...prev,
        lastActivity: {
          ...prev.lastActivity,
          [axisId]: { activityId, moduleIdx, at: new Date().toISOString() },
        },
      };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const tier = computeTier(state.xp);

  return { state, award, tier, setLastActivity };
};
