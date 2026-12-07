import { useEffect, useState, useCallback } from "react";

const KEY = "daily-quests-v1";

export interface Quest {
  id: string;
  label: string;
  goal: number;
  xp: number;
  emoji: string;
  progress: number;
  done: boolean;
  claimed: boolean;
}

interface QuestState {
  date: string; // YYYY-MM-DD
  quests: Quest[];
}

const today = () => new Date().toISOString().slice(0, 10);

const DAILY_TEMPLATE: Omit<Quest, "progress" | "done" | "claimed">[] = [
  { id: "activity", label: "Complete 1 atividade", goal: 1, xp: 30, emoji: "🎯" },
  { id: "flashcards", label: "Revise 5 flashcards", goal: 5, xp: 25, emoji: "🧠" },
  { id: "chat", label: "Converse com AlegrIA", goal: 1, xp: 15, emoji: "💬" },
];

const fresh = (): QuestState => ({
  date: today(),
  quests: DAILY_TEMPLATE.map((q) => ({ ...q, progress: 0, done: false, claimed: false })),
});

const read = (): QuestState => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const parsed = JSON.parse(raw) as QuestState;
    if (parsed.date !== today()) return fresh();
    return parsed;
  } catch {
    return fresh();
  }
};

export const useQuests = () => {
  const [state, setState] = useState<QuestState>(fresh);

  useEffect(() => {
    setState(read());
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { toolId?: string; xp?: number };
      if (!detail?.toolId) return;
      const id = detail.toolId;
      // Ignore quest-claim awards to prevent recursion
      if (id.startsWith("quest_")) return;
      if (id.includes("flashcard") || id.includes("flashcards")) track("flashcards", 1);
      else if (id.includes("chat") || id.includes("alegria")) track("chat", 1);
      // Any award counts as activity progress
      track("activity", 1);
    };
    window.addEventListener("ift:award", handler as EventListener);
    return () => window.removeEventListener("ift:award", handler as EventListener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persist = (s: QuestState) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      // Ignore storage errors
    }
    return s;
  };

  const track = useCallback((questId: string, inc = 1) => {
    setState((prev) => {
      const quests = prev.quests.map((q) => {
        if (q.id !== questId || q.done) return q;
        const progress = Math.min(q.goal, q.progress + inc);
        return { ...q, progress, done: progress >= q.goal };
      });
      return persist({ ...prev, quests });
    });
  }, []);

  const claim = useCallback((questId: string) => {
    let claimedXp = 0;
    setState((prev) => {
      const quests = prev.quests.map((q) => {
        if (q.id !== questId || !q.done || q.claimed) return q;
        claimedXp = q.xp;
        return { ...q, claimed: true };
      });
      return persist({ ...prev, quests });
    });
    return claimedXp;
  }, []);

  return { quests: state.quests, track, claim };
};
