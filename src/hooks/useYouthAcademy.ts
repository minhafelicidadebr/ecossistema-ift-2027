import { useCallback, useEffect, useMemo, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useProgress } from "@/hooks/useProgress";
import {
  applyAcademyEvent,
  calculateYouthLevel,
  computeEthicalComboMultiplier,
  computeNextBestAction,
  getTodayIsoDate,
  getUnlockedBadges,
  loadYouthAcademyState,
  persistYouthAcademyState,
  type AcademyActionEvent,
  type YouthAcademyState,
  type YouthBadgeDefinition,
  type YouthLevel,
} from "@/lib/youth-academy/youthGamificationEngine";
import type { PermaSnapshot } from "@/lib/youth-academy/permaHubsData";
import { computeAcademyAnalytics } from "@/lib/youth-academy/academyEcosystemEngine";
import { readLab, writeLab, type StateKey } from "@/lib/tools-lab";

export function useYouthAcademy() {
  const [state, setState] = useState<YouthAcademyState>(() => loadYouthAcademyState());
  const [recentLevelUp, setRecentLevelUp] = useState<YouthLevel | null>(null);
  const [recentBadges, setRecentBadges] = useState<YouthBadgeDefinition[]>([]);
  const { toast } = useToast();
  const { trackActivity } = useProgress();

  useEffect(() => {
    const sync = () => setState(loadYouthAcademyState());
    window.addEventListener("mf-youth-academy-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("mf-youth-academy-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const dispatchEvent = useCallback(
    (
      event: AcademyActionEvent,
      cloudMeta?: { moduleId: string; activityType: string; activityId: string; score?: number },
    ) => {
      const current = loadYouthAcademyState();
      const result = applyAcademyEvent(current, event);
      persistYouthAcademyState(result.nextState);
      setState(result.nextState);

      if (result.leveledUpTo) {
        setRecentLevelUp(result.leveledUpTo);
      }
      if (result.newlyUnlockedBadges.length > 0) {
        setRecentBadges(result.newlyUnlockedBadges);
        toast({
          title: `Conquista desbloqueada: ${result.newlyUnlockedBadges[0].name}`,
          description: result.newlyUnlockedBadges[0].description,
        });
      } else if (result.xpAwarded > 0) {
        toast({
          title: `+${result.xpAwarded} XP na Academia da Felicidade`,
          description:
            result.nextState.comboCount >= 2
              ? `Ritmo ativo (${computeEthicalComboMultiplier(result.nextState.comboCount)}x) · Progresso salvo.`
              : "Progresso salvo na sua jornada.",
        });
      }

      if (cloudMeta) {
        void trackActivity({
          moduleId: cloudMeta.moduleId,
          activityType: cloudMeta.activityType,
          activityId: cloudMeta.activityId,
          score: cloudMeta.score,
          completed: true,
        });
      }

      return result;
    },
    [toast, trackActivity],
  );

  const completeArticle = useCallback(
    (articleId: string, moduleId: string, baseXp = 30, score = 100) =>
      dispatchEvent(
        { type: "COMPLETE_ARTICLE", articleId, baseXp, dateIso: getTodayIsoDate() },
        { moduleId, activityType: "interactive_article", activityId: articleId, score },
      ),
    [dispatchEvent],
  );

  const completePermaTool = useCallback(
    (toolId: string, moduleId: string, baseXp = 20) =>
      dispatchEvent(
        { type: "COMPLETE_PERMA_TOOL", toolId, baseXp, dateIso: getTodayIsoDate() },
        { moduleId, activityType: "perma_hub", activityId: toolId },
      ),
    [dispatchEvent],
  );

  const completePracticalTool = useCallback(
    (toolId: string, moduleId = "rewirements", baseXp = 15) => {
      const lab = readLab();
      writeLab({ ...lab, tried: { ...lab.tried, [toolId]: Date.now() } });
      return dispatchEvent(
        { type: "COMPLETE_PRACTICAL_TOOL", toolId, baseXp, dateIso: getTodayIsoDate() },
        { moduleId, activityType: "practical_tool", activityId: toolId },
      );
    },
    [dispatchEvent],
  );

  const setEmotionalState = useCallback(
    (stateKey: StateKey | null) => {
      const lab = readLab();
      writeLab({ ...lab, state: stateKey ?? undefined });
      return dispatchEvent({ type: "SET_EMOTIONAL_STATE", stateKey });
    },
    [dispatchEvent],
  );

  const completeTedTalk = useCallback(
    (talkId: string, moduleId = "rewirements", baseXp = 25) =>
      dispatchEvent(
        { type: "COMPLETE_TED_TALK", talkId, baseXp, dateIso: getTodayIsoDate() },
        { moduleId, activityType: "ted_cinema", activityId: talkId },
      ),
    [dispatchEvent],
  );

  const completeSomaticEmotion = useCallback(
    (emotionId: string, accuracyPercent: number) =>
      dispatchEvent(
        { type: "COMPLETE_SOMATIC_EMOTION", emotionId, baseXp: 15, dateIso: getTodayIsoDate() },
        {
          moduleId: "hacks",
          activityType: "academy_lab",
          activityId: `somatic-${emotionId}`,
          score: accuracyPercent,
        },
      ),
    [dispatchEvent],
  );

  const completeQuest = useCallback(
    (questId: string, moduleId: string, baseXp = 30) =>
      dispatchEvent(
        { type: "COMPLETE_QUEST", questId, baseXp, dateIso: getTodayIsoDate() },
        { moduleId, activityType: "daily_quest", activityId: questId },
      ),
    [dispatchEvent],
  );

  const recordPermaSnapshot = useCallback(
    (snapshot: PermaSnapshot) =>
      dispatchEvent(
        { type: "RECORD_PERMA_SNAPSHOT", snapshot, baseXp: 35, dateIso: getTodayIsoDate() },
        {
          moduleId: "rewirements",
          activityType: "perma_hub",
          activityId: `perma-pulse-${snapshot.timestamp}`,
          score: Math.round(snapshot.overall * 10),
        },
      ),
    [dispatchEvent],
  );

  const activateStreakShield = useCallback(() => {
    const res = dispatchEvent({ type: "USE_STREAK_SHIELD", dateIso: getTodayIsoDate() });
    toast({
      title: "Escudo de Sequência ativado",
      description: "Sua jornada foi protegida sem culpa. Retome no seu ritmo!",
    });
    return res;
  }, [dispatchEvent, toast]);

  const dismissLevelUp = useCallback(() => setRecentLevelUp(null), []);
  const dismissRecentBadges = useCallback(() => setRecentBadges([]), []);

  const levelInfo = useMemo(() => calculateYouthLevel(state.xp), [state.xp]);
  const unlockedBadges = useMemo(() => getUnlockedBadges(state), [state]);
  const comboMultiplier = useMemo(
    () => computeEthicalComboMultiplier(state.comboCount),
    [state.comboCount],
  );
  const nextBestAction = useMemo(() => computeNextBestAction(state), [state]);
  const analytics = useMemo(() => computeAcademyAnalytics(state), [state]);

  return {
    state,
    levelInfo,
    unlockedBadges,
    comboMultiplier,
    nextBestAction,
    analytics,
    recentLevelUp,
    recentBadges,
    dismissLevelUp,
    dismissRecentBadges,
    completeArticle,
    completePermaTool,
    completePracticalTool,
    setEmotionalState,
    completeTedTalk,
    completeSomaticEmotion,
    completeQuest,
    recordPermaSnapshot,
    activateStreakShield,
  };
}
