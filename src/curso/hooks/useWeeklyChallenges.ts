import { useEffect, useState, useCallback } from "react";

const KEY = "weekly-challenges-v1";

export interface WeeklyChallenge {
  id: string;
  label: string;
  description: string;
  goal: number;
  xp: number;
  emoji: string;
  progress: number;
  done: boolean;
  claimed: boolean;
}

interface WeekState {
  weekStart: string; // YYYY-MM-DD (Monday)
  challenges: WeeklyChallenge[];
}

// Monday of the current ISO week
const weekStart = () => {
  const d = new Date();
  const day = (d.getDay() + 6) % 7; // Mon=0..Sun=6
  d.setDate(d.getDate() - day);
  return d.toISOString().slice(0, 10);
};

const TEMPLATE: Omit<WeeklyChallenge, "progress" | "done" | "claimed">[] = [
  { id: "streak5", label: "Constância", description: "Mantenha 5 dias de streak", goal: 5, xp: 120, emoji: "🔥" },
  { id: "activities7", label: "Explorador Semanal", description: "Complete 7 atividades na semana", goal: 7, xp: 150, emoji: "🎯" },
  { id: "flashcards25", label: "Memória Espaçada", description: "Revise 25 flashcards", goal: 25, xp: 100, emoji: "🧠" },
  { id: "chat3", label: "Diálogo com AlegrIA", description: "3 conversas significativas", goal: 3, xp: 80, emoji: "💬" },
];

const fresh = (): WeekState => ({
  weekStart: weekStart(),
  challenges: TEMPLATE.map((c) => ({ ...c, progress: 0, done: false, claimed: false })),
});

const read = (): WeekState => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const parsed = JSON.parse(raw) as WeekState;
    if (parsed.weekStart !== weekStart()) return fresh();
    return parsed;
  } catch {
    return fresh();
  }
};

export const useWeeklyChallenges = () => {
  const [state, setState] = useState<WeekState>(fresh);

  const persist = (s: WeekState) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      // Ignore storage errors
    }
    return s;
  };

  const track = useCallback((id: string, inc = 1) => {
    setState((prev) => {
      const challenges = prev.challenges.map((c) => {
        if (c.id !== id || c.done) return c;
        const progress = Math.min(c.goal, c.progress + inc);
        return { ...c, progress, done: progress >= c.goal };
      });
      return persist({ ...prev, challenges });
    });
  }, []);

  const setProgress = useCallback((id: string, value: number) => {
    setState((prev) => {
      const challenges = prev.challenges.map((c) => {
        if (c.id !== id || c.claimed) return c;
        const progress = Math.min(c.goal, Math.max(c.progress, value));
        return { ...c, progress, done: progress >= c.goal };
      });
      return persist({ ...prev, challenges });
    });
  }, []);

  useEffect(() => {
    setState(read());
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { toolId?: string };
      if (!detail?.toolId) return;
      const id = detail.toolId;
      if (id.startsWith("quest_") || id.startsWith("weekly_")) return;
      track("activities7", 1);
      if (id.includes("flashcard")) track("flashcards25", 1);
      if (id.includes("chat") || id.includes("alegria")) track("chat3", 1);
    };
    window.addEventListener("ift:award", handler as EventListener);
    return () => window.removeEventListener("ift:award", handler as EventListener);
  }, [track]);

  const claim = useCallback((id: string) => {
    let claimedXp = 0;
    setState((prev) => {
      const challenges = prev.challenges.map((c) => {
        if (c.id !== id || !c.done || c.claimed) return c;
        claimedXp = c.xp;
        return { ...c, claimed: true };
      });
      return persist({ ...prev, challenges });
    });
    return claimedXp;
  }, []);

  return { challenges: state.challenges, weekStart: state.weekStart, track, setProgress, claim };
};
