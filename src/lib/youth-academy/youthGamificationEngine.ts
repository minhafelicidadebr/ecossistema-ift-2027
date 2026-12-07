import type { PermaDimension } from "../perma-assessment";
import type { CourseModuleId, PermaSnapshot } from "./permaHubsData";
import type { StateKey } from "../tools-lab";

export type BadgeRarity = "COMMON" | "RARE" | "EPIC" | "LEGENDARY";

export interface YouthLevel {
  level: number;
  minXp: number;
  title: string;
  tagline: string;
  accentClass: string;
}

export const YOUTH_LEVELS: YouthLevel[] = [
  { level: 1, minXp: 0, title: "Explorador Iniciante", tagline: "Primeiros passos na ciência do bem-estar", accentClass: "text-slate-600 dark:text-slate-300" },
  { level: 2, minXp: 150, title: "Aprendiz do Bem-Estar", tagline: "Curiosidade científica em movimento", accentClass: "text-sky-700 dark:text-sky-300" },
  { level: 3, minXp: 350, title: "Guardião da Mente", tagline: "Reconhece vieses e pontos de referência", accentClass: "text-indigo-700 dark:text-indigo-300" },
  { level: 4, minXp: 650, title: "Praticante PERMA+V", tagline: "Transforma teoria em micro-hábitos", accentClass: "text-teal-700 dark:text-teal-300" },
  { level: 5, minXp: 1050, title: "Mestre do Flow", tagline: "Equilíbrio entre desafio, foco e calma", accentClass: "text-amber-700 dark:text-amber-300" },
  { level: 6, minXp: 1550, title: "Cientista da Alegria", tagline: "Domina experimentos somáticos e sociais", accentClass: "text-emerald-700 dark:text-emerald-300" },
  { level: 7, minXp: 2200, title: "Arquiteto de Vínculos", tagline: "Multiplica impacto positivo na turma", accentClass: "text-rose-700 dark:text-rose-300" },
  { level: 8, minXp: 3000, title: "Sábio do PERMA+V", tagline: "Consistência ética e autoconhecimento", accentClass: "text-violet-700 dark:text-violet-300" },
  { level: 9, minXp: 4000, title: "Embaixador Escolar", tagline: "Referência de gentileza baseada em ciência", accentClass: "text-orange-700 dark:text-orange-300" },
  { level: 10, minXp: 5200, title: "Lenda do Florescimento", tagline: "Jornada completa de ciência do bem-estar", accentClass: "text-amber-600 dark:text-amber-300" },
];

export function calculateYouthLevel(currentXp: number): {
  current: YouthLevel;
  next: YouthLevel | null;
  progressPercent: number;
  xpToNext: number;
} {
  const safeXp = Math.max(0, Math.floor(currentXp));
  const current =
    [...YOUTH_LEVELS].reverse().find((l) => safeXp >= l.minXp) ?? YOUTH_LEVELS[0];
  const nextIndex = YOUTH_LEVELS.findIndex((l) => l.level === current.level) + 1;
  const next = YOUTH_LEVELS[nextIndex] ?? null;

  if (!next) {
    return { current, next: null, progressPercent: 100, xpToNext: 0 };
  }

  const range = Math.max(1, next.minXp - current.minXp);
  const gained = safeXp - current.minXp;
  const progressPercent = Math.min(100, Math.round((gained / range) * 100));
  return {
    current,
    next,
    progressPercent,
    xpToNext: Math.max(0, next.minXp - safeXp),
  };
}

export interface YouthBadgeDefinition {
  id: string;
  name: string;
  description: string;
  category: "INICIO" | "PERMA" | "ACADEMIA" | "CONSISTENCIA" | "IMPACTO";
  rarity: BadgeRarity;
  requirementLabel: string;
  check: (state: YouthAcademyState) => boolean;
}

export interface YouthQuest {
  id: string;
  title: string;
  description: string;
  frequency: "DAILY" | "WEEKLY";
  permaPillar: PermaDimension;
  moduleId: CourseModuleId;
  xpReward: number;
  targetRoute: string;
  fibDimension: string;
}

export const YOUTH_QUESTS: YouthQuest[] = [
  {
    id: "q_daily_illusion_or_article",
    title: "Explorar 1 Artigo Científico Animado",
    description: "Interaja com uma simulação da Academia e acerte o micro-quiz de fixação.",
    frequency: "DAILY",
    permaPillar: "M",
    moduleId: "mentiras",
    xpReward: 30,
    targetRoute: "/artigos-interativos",
    fibDimension: "Educação & Alfabetização Científica",
  },
  {
    id: "q_daily_perma_tool",
    title: "Concluir 1 Prática no Estúdio PERMA+V",
    description: "Escolha qualquer pilar (P, E, R, M, A ou V) e registre 1 micro-prática de 2–4 min.",
    frequency: "DAILY",
    permaPillar: "P",
    moduleId: "rewirements",
    xpReward: 25,
    targetRoute: "/perma",
    fibDimension: "Bem-Estar Psicológico",
  },
  {
    id: "q_daily_somatic_breath",
    title: "Pausa Somática ou Respiração 4-6",
    description: "Mapeie 1 emoção no Laboratório do Corpo ou complete a Respiração Freio Biológico.",
    frequency: "DAILY",
    permaPillar: "V",
    moduleId: "hacks",
    xpReward: 25,
    targetRoute: "/artigos-interativos/somatic-emotion-map",
    fibDimension: "Saúde & Vitalidade",
  },
  {
    id: "q_weekly_harvard_connections",
    title: "Missão Semanal: Vínculo Real (Harvard)",
    description: "Explore o Simulador de 85 Anos ou o Contágio Social e pratique 1 ferramenta do pilar R.",
    frequency: "WEEKLY",
    permaPillar: "R",
    moduleId: "rewirements",
    xpReward: 50,
    targetRoute: "/artigos-interativos/harvard-85-years-life-sim",
    fibDimension: "Vitalidade Comunitária",
  },
  {
    id: "q_weekly_woop_habit",
    title: "Missão Semanal: Arquitetura WOOP",
    description: "Desenhe 1 plano SE-ENTÃO para proteger um hábito saudável nesta semana.",
    frequency: "WEEKLY",
    permaPillar: "A",
    moduleId: "habitos",
    xpReward: 50,
    targetRoute: "/artigos-interativos/woop-if-then-architecture",
    fibDimension: "Uso Equilibrado do Tempo",
  },
];

export interface ImpactMatrixEntry {
  id: string;
  fibDimension: string;
  permaPillar: PermaDimension;
  odsCode: string;
  bnccCompetency: string;
  studentPractice: string;
  measurableOutcome: string;
}

export const YOUTH_IMPACT_MATRIX: ImpactMatrixEntry[] = [
  {
    id: "imp_psy",
    fibDimension: "Bem-Estar Psicológico",
    permaPillar: "P",
    odsCode: "ODS 3 · Saúde e Bem-Estar",
    bnccCompetency: "BNCC 8 · Autoconhecimento e Autocuidado",
    studentPractice: "Diário das 3 Coisas Boas + Savoring + Atlas Somático",
    measurableOutcome: "Maior granularidade emocional e redução de ruminação.",
  },
  {
    id: "imp_edu",
    fibDimension: "Educação & Pensamento Crítico",
    permaPillar: "E",
    odsCode: "ODS 4 · Educação de Qualidade",
    bnccCompetency: "BNCC 2 · Pensamento Científico e Crítico",
    studentPractice: "Museu de Ilusões + Artigos Animados com Nuance PAA",
    measurableOutcome: "Alfabetização científica sobre vieses e foco sustentado.",
  },
  {
    id: "imp_com",
    fibDimension: "Vitalidade Comunitária",
    permaPillar: "R",
    odsCode: "ODS 16 · Paz, Justiça e Convivência",
    bnccCompetency: "BNCC 9 · Empatia e Cooperação",
    studentPractice: "Arquiteto CNV + Escuta 90/10 + Simulador de Harvard",
    measurableOutcome: "Clima escolar mais seguro e pertencimento entre pares.",
  },
  {
    id: "imp_pur",
    fibDimension: "Cultura & Propósito Cívico",
    permaPillar: "M",
    odsCode: "ODS 10 · Redução das Desigualdades",
    bnccCompetency: "BNCC 6 · Trabalho e Projeto de Vida",
    studentPractice: "Efeito Onda de Impacto + Serviço Secreto de Gentileza",
    measurableOutcome: "Senso de contribuição significativa sem pressão precoce.",
  },
  {
    id: "imp_time",
    fibDimension: "Uso Equilibrado do Tempo",
    permaPillar: "A",
    odsCode: "ODS 4 · Aprendizagem ao Longo da Vida",
    bnccCompetency: "BNCC 10 · Responsabilidade e Autonomia",
    studentPractice: "Método WOOP + Primeiro Dominó + Regra dos 2 Minutos",
    measurableOutcome: "Autonomia nos estudos com menos procrastinação ansiosa.",
  },
  {
    id: "imp_health",
    fibDimension: "Saúde Integral & Vitalidade",
    permaPillar: "V",
    odsCode: "ODS 3 · Saúde Física e Mental",
    bnccCompetency: "BNCC 8 · Saúde Física e Emocional",
    studentPractice: "Respiração 4-6 + Protocolo Solar + Higiene do Sono",
    measurableOutcome: "Melhor regulação fisiológica e energia cotidiana.",
  },
];

export interface YouthAcademyState {
  xp: number;
  streakDays: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  streakShieldsAvailable: number;
  streakNeedsRecovery: boolean;
  comboCount: number; // consecutive actions today (max ethical multiplier 1.5x)
  completedArticleIds: string[];
  completedPermaToolIds: string[];
  completedPracticalToolIds: string[];
  completedTedTalkIds: string[];
  completedQuestIds: string[];
  completedSomaticEmotions: string[];
  permaSnapshots: PermaSnapshot[];
  lastEmotionalState: StateKey | null;
  completedActionKeys: string[]; // idempotency ledger
  lastLevelSeen: number;
}

export const INITIAL_YOUTH_ACADEMY_STATE: YouthAcademyState = {
  xp: 0,
  streakDays: 0,
  lastActiveDate: null,
  streakShieldsAvailable: 1,
  streakNeedsRecovery: false,
  comboCount: 0,
  completedArticleIds: [],
  completedPermaToolIds: [],
  completedPracticalToolIds: [],
  completedTedTalkIds: [],
  completedQuestIds: [],
  completedSomaticEmotions: [],
  permaSnapshots: [],
  lastEmotionalState: null,
  completedActionKeys: [],
  lastLevelSeen: 1,
};

export const YOUTH_BADGES: YouthBadgeDefinition[] = [
  {
    id: "b_first_spark",
    name: "Primeira Centelha",
    description: "Concluiu sua primeira prática ou laboratório na Academia da Felicidade.",
    category: "INICIO",
    rarity: "COMMON",
    requirementLabel: "1 atividade concluída",
    check: (s) =>
      s.completedArticleIds.length +
        s.completedPermaToolIds.length +
        (s.completedPracticalToolIds?.length ?? 0) +
        (s.completedTedTalkIds?.length ?? 0) >=
      1,
  },
  {
    id: "b_illusion_breaker",
    name: "Caçador de Ilusões",
    description: "Desmascarou o Miswanting no Museu de Ilusões Cognitivas.",
    category: "ACADEMIA",
    rarity: "COMMON",
    requirementLabel: "Concluir Lab Museu de Ilusões",
    check: (s) => s.completedArticleIds.includes("cognitive-illusions-miswanting"),
  },
  {
    id: "b_somatic_explorer",
    name: "Explorador Somático",
    description: "Mapeou emoções no Laboratório do Corpo (Atlas de Nummenmaa).",
    category: "ACADEMIA",
    rarity: "RARE",
    requirementLabel: "Concluir Laboratório do Corpo",
    check: (s) =>
      s.completedArticleIds.includes("somatic-emotion-map") ||
      s.completedSomaticEmotions.length >= 2,
  },
  {
    id: "b_harvard_navigator",
    name: "Navegador dos 85 Anos",
    description: "Completou a simulação longitudinal do Estudo de Harvard.",
    category: "ACADEMIA",
    rarity: "RARE",
    requirementLabel: "Concluir Lab Harvard 85 Anos",
    check: (s) => s.completedArticleIds.includes("harvard-85-years-life-sim"),
  },
  {
    id: "b_social_ripple",
    name: "Onda de 3 Graus",
    description: "Explorou o contágio emocional positivo de Christakis & Fowler.",
    category: "ACADEMIA",
    rarity: "RARE",
    requirementLabel: "Concluir Lab Contágio 3 Graus",
    check: (s) => s.completedArticleIds.includes("christakis-social-contagion"),
  },
  {
    id: "b_perma_pulse",
    name: "Pulso PERMA+V",
    description: "Realizou seu diagnóstico interativo nos 6 pilares do florescimento.",
    category: "PERMA",
    rarity: "COMMON",
    requirementLabel: "1 check-in PERMA+V",
    check: (s) => s.permaSnapshots.length >= 1,
  },
  {
    id: "b_perma_p",
    name: "Guardião do Savoring (P)",
    description: "Praticou ferramentas de Emoções Positivas no Estúdio PERMA+V.",
    category: "PERMA",
    rarity: "RARE",
    requirementLabel: "2 ferramentas do pilar P",
    check: (s) =>
      ["three_good_things", "savoring_hunt", "gratitude_stretch"].filter((id) =>
        s.completedPermaToolIds.includes(id),
      ).length >= 2,
  },
  {
    id: "b_perma_e",
    name: "Arquiteto do Flow (E)",
    description: "Calibrou desafio e foco no pilar de Engajamento.",
    category: "PERMA",
    rarity: "RARE",
    requirementLabel: "2 ferramentas do pilar E",
    check: (s) =>
      ["flow_calibrator", "focus_sprint", "strengths_spotlight"].filter((id) =>
        s.completedPermaToolIds.includes(id),
      ).length >= 2,
  },
  {
    id: "b_perma_r",
    name: "Conector Genuíno (R)",
    description: "Treinou CNV, escuta ativa ou celebração de vitórias.",
    category: "PERMA",
    rarity: "RARE",
    requirementLabel: "2 ferramentas do pilar R",
    check: (s) =>
      ["nvc_builder", "active_listening", "acr_celebration"].filter((id) =>
        s.completedPermaToolIds.includes(id),
      ).length >= 2,
  },
  {
    id: "b_perma_m",
    name: "Bússola de Propósito (M)",
    description: "Conectou escolhas diárias a valores e gentileza silenciosa.",
    category: "PERMA",
    rarity: "RARE",
    requirementLabel: "2 ferramentas do pilar M",
    check: (s) =>
      ["impact_ripple", "mission_builder", "secret_kindness"].filter((id) =>
        s.completedPermaToolIds.includes(id),
      ).length >= 2,
  },
  {
    id: "b_perma_a",
    name: "Mestre do Primeiro Dominó (A)",
    description: "Aplicou Meta Única, WOOP ou Checklist Feito!",
    category: "PERMA",
    rarity: "RARE",
    requirementLabel: "2 ferramentas do pilar A",
    check: (s) =>
      ["one_thing_rule", "woop_domino", "done_list"].filter((id) =>
        s.completedPermaToolIds.includes(id),
      ).length >= 2,
  },
  {
    id: "b_perma_v",
    name: "Sentinela da Vitalidade (V)",
    description: "Ativou respiração regulatória, sono ou pausa ativa.",
    category: "PERMA",
    rarity: "RARE",
    requirementLabel: "2 ferramentas do pilar V",
    check: (s) =>
      ["breath_4_6", "sunlight_protocol", "energy_hydration"].filter((id) =>
        s.completedPermaToolIds.includes(id),
      ).length >= 2,
  },
  {
    id: "b_perma_constellation",
    name: "Constelação PERMA+V",
    description: "Experimentou pelo menos 1 ferramenta em cada um dos 6 pilares.",
    category: "PERMA",
    rarity: "EPIC",
    requirementLabel: "6 pilares experimentados",
    check: (s) => {
      const groups = [
        ["three_good_things", "savoring_hunt", "gratitude_stretch"],
        ["flow_calibrator", "focus_sprint", "strengths_spotlight"],
        ["nvc_builder", "active_listening", "acr_celebration"],
        ["impact_ripple", "mission_builder", "secret_kindness"],
        ["one_thing_rule", "woop_domino", "done_list"],
        ["breath_4_6", "sunlight_protocol", "energy_hydration"],
      ];
      return groups.every((g) => g.some((id) => s.completedPermaToolIds.includes(id)));
    },
  },
  {
    id: "b_streak_3",
    name: "Ritmo Saudável (3 dias)",
    description: "Manteve sua prática gentil por 3 dias consecutivos.",
    category: "CONSISTENCIA",
    rarity: "COMMON",
    requirementLabel: "Sequência de 3 dias",
    check: (s) => s.streakDays >= 3,
  },
  {
    id: "b_streak_7",
    name: "Semana Fluida (7 dias)",
    description: "7 dias de constância consciente (com ou sem Escudo de Sequência).",
    category: "CONSISTENCIA",
    rarity: "EPIC",
    requirementLabel: "Sequência de 7 dias",
    check: (s) => s.streakDays >= 7,
  },
  {
    id: "b_scientist_all",
    name: "Cientista da Felicidade",
    description: "Concluiu 6 ou mais Artigos Científicos Animados da Academia.",
    category: "ACADEMIA",
    rarity: "LEGENDARY",
    requirementLabel: "6+ artigos animados",
    check: (s) => s.completedArticleIds.length >= 6,
  },
  {
    id: "b_quest_champion",
    name: "Guardião das Missões Éticas",
    description: "Completou 3 missões da matriz FIB · ODS · BNCC.",
    category: "IMPACTO",
    rarity: "EPIC",
    requirementLabel: "3 missões concluídas",
    check: (s) => s.completedQuestIds.length >= 3,
  },
  {
    id: "b_longitudinal_growth",
    name: "Evolução Longitudinal",
    description: "Registrou 2+ pulsos PERMA+V para acompanhar sua própria jornada.",
    category: "IMPACTO",
    rarity: "LEGENDARY",
    requirementLabel: "2+ snapshots PERMA+V",
    check: (s) => s.permaSnapshots.length >= 2,
  },
  {
    id: "b_ted_curator",
    name: "Curador TED PERMA+V",
    description: "Concluiu 3+ palestras TED com prática ativa no Cinema PERMA+V.",
    category: "ACADEMIA",
    rarity: "RARE",
    requirementLabel: "3+ palestras TED concluídas",
    check: (s) => (s.completedTedTalkIds?.length ?? 0) >= 3,
  },
  {
    id: "b_ted_cinephile",
    name: "Cineasta do Florescimento",
    description: "Concluiu 10+ palestras do Ecossistema TED conectando ciência, FIB e ODS.",
    category: "IMPACTO",
    rarity: "EPIC",
    requirementLabel: "10+ palestras TED concluídas",
    check: (s) => (s.completedTedTalkIds?.length ?? 0) >= 10,
  },
  {
    id: "b_practical_alchemist",
    name: "Alquimista das Práticas",
    description: "Experimentou 3 ou mais Ferramentas Práticas integradas à Academia da Felicidade.",
    category: "ACADEMIA",
    rarity: "RARE",
    requirementLabel: "3+ ferramentas práticas",
    check: (s) => (s.completedPracticalToolIds?.length ?? 0) >= 3,
  },
  {
    id: "b_ritual_architect",
    name: "Arquiteto do Ritual 7 Dias",
    description: "Praticou 5 ou mais ferramentas de autocuidado e foco da Academia da Felicidade.",
    category: "CONSISTENCIA",
    rarity: "EPIC",
    requirementLabel: "5+ ferramentas práticas",
    check: (s) => (s.completedPracticalToolIds?.length ?? 0) >= 5,
  },
  {
    id: "b_ecosystem_master",
    name: "Mestre do Ecossistema",
    description:
      "Integrou as 4 estações: 1 Ferramenta Prática + 1 GameLab + 1 Pilar PERMA+V + 1 Palestra TED.",
    category: "IMPACTO",
    rarity: "LEGENDARY",
    requirementLabel: "4 estações integradas",
    check: (s) =>
      (s.completedPracticalToolIds?.length ?? 0) >= 1 &&
      s.completedArticleIds.length >= 1 &&
      s.completedPermaToolIds.length >= 1 &&
      (s.completedTedTalkIds?.length ?? 0) >= 1,
  },
];

/**
 * Ethical combo multiplier: rewards focused session momentum while capping at
 * 1.5x so gamification never pushes compulsive marathon usage (SDT aligned).
 */
export function computeEthicalComboMultiplier(comboCount: number): number {
  if (comboCount >= 3) return 1.5;
  if (comboCount === 2) return 1.25;
  return 1.0;
}

export function getUnlockedBadges(state: YouthAcademyState): YouthBadgeDefinition[] {
  return YOUTH_BADGES.filter((b) => b.check(state));
}

export type AcademyActionEvent =
  | { type: "COMPLETE_ARTICLE"; articleId: string; baseXp: number; dateIso: string }
  | { type: "COMPLETE_PERMA_TOOL"; toolId: string; baseXp: number; dateIso: string }
  | { type: "COMPLETE_PRACTICAL_TOOL"; toolId: string; baseXp: number; dateIso: string }
  | { type: "SET_EMOTIONAL_STATE"; stateKey: StateKey | null }
  | { type: "COMPLETE_TED_TALK"; talkId: string; baseXp: number; dateIso: string }
  | { type: "COMPLETE_SOMATIC_EMOTION"; emotionId: string; baseXp: number; dateIso: string }
  | { type: "COMPLETE_QUEST"; questId: string; baseXp: number; dateIso: string }
  | { type: "RECORD_PERMA_SNAPSHOT"; snapshot: PermaSnapshot; baseXp: number; dateIso: string }
  | { type: "USE_STREAK_SHIELD"; dateIso: string };

function diffDaysIso(prevDate: string, nextDate: string): number {
  const a = new Date(`${prevDate}T12:00:00Z`).getTime();
  const b = new Date(`${nextDate}T12:00:00Z`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / 86400000);
}

function updateStreak(
  state: YouthAcademyState,
  dateIso: string,
): {
  streakDays: number;
  lastActiveDate: string;
  streakNeedsRecovery: boolean;
  comboCount: number;
} {
  if (!state.lastActiveDate) {
    return {
      streakDays: 1,
      lastActiveDate: dateIso,
      streakNeedsRecovery: false,
      comboCount: 1,
    };
  }
  const gap = diffDaysIso(state.lastActiveDate, dateIso);
  if (gap <= 0) {
    return {
      streakDays: Math.max(1, state.streakDays),
      lastActiveDate: state.lastActiveDate,
      streakNeedsRecovery: false,
      comboCount: Math.min(5, state.comboCount + 1),
    };
  }
  if (gap === 1) {
    return {
      streakDays: state.streakDays + 1,
      lastActiveDate: dateIso,
      streakNeedsRecovery: false,
      comboCount: 1,
    };
  }
  if (gap === 2) {
    // 1 missed day -> offer compassionate recovery instead of harsh reset to 0
    return {
      streakDays: Math.max(1, state.streakDays),
      lastActiveDate: dateIso,
      streakNeedsRecovery: true,
      comboCount: 1,
    };
  }
  return {
    streakDays: 1,
    lastActiveDate: dateIso,
    streakNeedsRecovery: false,
    comboCount: 1,
  };
}

export function applyAcademyEvent(
  state: YouthAcademyState,
  event: AcademyActionEvent,
): {
  nextState: YouthAcademyState;
  xpAwarded: number;
  leveledUpTo: YouthLevel | null;
  newlyUnlockedBadges: YouthBadgeDefinition[];
} {
  const prevLevel = calculateYouthLevel(state.xp).current.level;
  const prevUnlockedIds = new Set(getUnlockedBadges(state).map((b) => b.id));

  if (event.type === "SET_EMOTIONAL_STATE") {
    return {
      nextState: { ...state, lastEmotionalState: event.stateKey },
      xpAwarded: 0,
      leveledUpTo: null,
      newlyUnlockedBadges: [],
    };
  }

  if (event.type === "USE_STREAK_SHIELD") {
    if (state.streakShieldsAvailable <= 0) {
      return { nextState: state, xpAwarded: 0, leveledUpTo: null, newlyUnlockedBadges: [] };
    }
    const nextState: YouthAcademyState = {
      ...state,
      streakShieldsAvailable: state.streakShieldsAvailable - 1,
      streakNeedsRecovery: false,
      lastActiveDate: event.dateIso,
      streakDays: Math.max(1, state.streakDays),
    };
    return { nextState, xpAwarded: 0, leveledUpTo: null, newlyUnlockedBadges: [] };
  }

  const streakUpdate = updateStreak(state, event.dateIso);
  const multiplier = computeEthicalComboMultiplier(streakUpdate.comboCount);
  let nextState: YouthAcademyState = { ...state, ...streakUpdate };
  let actionKey = "";
  let xpAwarded = 0;

  switch (event.type) {
    case "COMPLETE_ARTICLE": {
      actionKey = `article:${event.articleId}`;
      const isNew = !state.completedActionKeys.includes(actionKey);
      xpAwarded = isNew ? Math.round(event.baseXp * multiplier) : 5;
      nextState = {
        ...nextState,
        xp: state.xp + xpAwarded,
        completedArticleIds: state.completedArticleIds.includes(event.articleId)
          ? state.completedArticleIds
          : [...state.completedArticleIds, event.articleId],
        completedActionKeys: isNew
          ? [...state.completedActionKeys, actionKey]
          : state.completedActionKeys,
      };
      break;
    }
    case "COMPLETE_PERMA_TOOL": {
      actionKey = `perma:${event.toolId}:${event.dateIso}`;
      const isNewToday = !state.completedActionKeys.includes(actionKey);
      xpAwarded = isNewToday ? Math.round(event.baseXp * multiplier) : 5;
      nextState = {
        ...nextState,
        xp: state.xp + xpAwarded,
        completedPermaToolIds: state.completedPermaToolIds.includes(event.toolId)
          ? state.completedPermaToolIds
          : [...state.completedPermaToolIds, event.toolId],
        completedActionKeys: isNewToday
          ? [...state.completedActionKeys, actionKey]
          : state.completedActionKeys,
      };
      break;
    }
    case "COMPLETE_PRACTICAL_TOOL": {
      actionKey = `practical:${event.toolId}:${event.dateIso}`;
      const isNewToday = !state.completedActionKeys.includes(actionKey);
      xpAwarded = isNewToday ? Math.round(event.baseXp * multiplier) : 5;
      const existingPractical = state.completedPracticalToolIds ?? [];
      nextState = {
        ...nextState,
        xp: state.xp + xpAwarded,
        completedPracticalToolIds: existingPractical.includes(event.toolId)
          ? existingPractical
          : [...existingPractical, event.toolId],
        completedActionKeys: isNewToday
          ? [...state.completedActionKeys, actionKey]
          : state.completedActionKeys,
      };
      break;
    }
    case "COMPLETE_TED_TALK": {
      actionKey = `ted:${event.talkId}`;
      const isNew = !state.completedActionKeys.includes(actionKey);
      xpAwarded = isNew ? Math.round(event.baseXp * multiplier) : 5;
      const existingTedIds = state.completedTedTalkIds ?? [];
      nextState = {
        ...nextState,
        xp: state.xp + xpAwarded,
        completedTedTalkIds: existingTedIds.includes(event.talkId)
          ? existingTedIds
          : [...existingTedIds, event.talkId],
        completedActionKeys: isNew
          ? [...state.completedActionKeys, actionKey]
          : state.completedActionKeys,
      };
      break;
    }
    case "COMPLETE_SOMATIC_EMOTION": {
      actionKey = `somatic:${event.emotionId}`;
      const isNew = !state.completedActionKeys.includes(actionKey);
      xpAwarded = isNew ? Math.round(event.baseXp * multiplier) : 5;
      nextState = {
        ...nextState,
        xp: state.xp + xpAwarded,
        completedSomaticEmotions: state.completedSomaticEmotions.includes(event.emotionId)
          ? state.completedSomaticEmotions
          : [...state.completedSomaticEmotions, event.emotionId],
        completedActionKeys: isNew
          ? [...state.completedActionKeys, actionKey]
          : state.completedActionKeys,
      };
      break;
    }
    case "COMPLETE_QUEST": {
      actionKey = `quest:${event.questId}:${event.dateIso}`;
      const isNew = !state.completedActionKeys.includes(actionKey);
      xpAwarded = isNew ? Math.round(event.baseXp * multiplier) : 0;
      nextState = {
        ...nextState,
        xp: state.xp + xpAwarded,
        completedQuestIds: state.completedQuestIds.includes(event.questId)
          ? state.completedQuestIds
          : [...state.completedQuestIds, event.questId],
        completedActionKeys: isNew
          ? [...state.completedActionKeys, actionKey]
          : state.completedActionKeys,
      };
      break;
    }
    case "RECORD_PERMA_SNAPSHOT": {
      actionKey = `perma_snapshot:${event.dateIso}:${state.permaSnapshots.length}`;
      xpAwarded = Math.round(event.baseXp * multiplier);
      nextState = {
        ...nextState,
        xp: state.xp + xpAwarded,
        permaSnapshots: [...state.permaSnapshots, event.snapshot].slice(-12),
        completedActionKeys: [...state.completedActionKeys, actionKey],
      };
      break;
    }
  }

  // Auto-earn an extra streak shield on 7-day milestones (capped at 2)
  if (nextState.streakDays > 0 && nextState.streakDays % 7 === 0 && nextState.streakDays !== state.streakDays) {
    nextState.streakShieldsAvailable = Math.min(2, nextState.streakShieldsAvailable + 1);
  }

  const nextLevelInfo = calculateYouthLevel(nextState.xp).current;
  const leveledUpTo = nextLevelInfo.level > prevLevel ? nextLevelInfo : null;
  if (leveledUpTo) {
    nextState.lastLevelSeen = leveledUpTo.level;
  }

  const newlyUnlockedBadges = getUnlockedBadges(nextState).filter(
    (b) => !prevUnlockedIds.has(b.id),
  );

  return { nextState, xpAwarded, leveledUpTo, newlyUnlockedBadges };
}

export interface NextBestAction {
  title: string;
  reason: string;
  route: string;
  ctaLabel: string;
  xpHint: string;
}

export function computeNextBestAction(state: YouthAcademyState): NextBestAction {
  if (state.permaSnapshots.length === 0) {
    return {
      title: "Mapeie seu Pulso PERMA+V inicial",
      reason:
        "Em 90 segundos você descobre qual dos 6 pilares merece carinho primeiro nesta semana.",
      route: "/perma",
      ctaLabel: "Abrir Estúdio PERMA+V",
      xpHint: "+35 XP",
    };
  }
  if (!state.completedArticleIds.includes("cognitive-illusions-miswanting")) {
    return {
      title: "Desmascare o Miswanting no Museu de Ilusões",
      reason:
        "Experimente por que a comparação social distorce sua percepção mesmo quando você sabe da armadilha.",
      route: "/artigos-interativos/cognitive-illusions-miswanting",
      ctaLabel: "Iniciar Laboratório",
      xpHint: "+30 XP",
    };
  }
  if (!state.completedArticleIds.includes("somatic-emotion-map")) {
    return {
      title: "Explore o Atlas Corporal das Emoções",
      reason:
        "Pinte onde raiva, medo e alegria aparecem no corpo e compare com a pesquisa de Nummenmaa.",
      route: "/artigos-interativos/somatic-emotion-map",
      ctaLabel: "Abrir Lab do Corpo",
      xpHint: "+35 XP",
    };
  }
  if (state.completedPermaToolIds.length < 3) {
    return {
      title: "Experimente uma nova prática no Estúdio PERMA+V",
      reason:
        "Diversificar práticas entre pilares fortalece sua Constelação PERMA+V e desbloqueia novas insígnias.",
      route: "/perma",
      ctaLabel: "Praticar 3 minutos",
      xpHint: "+20 XP",
    };
  }
  return {
    title: "Rode a Simulação de 85 Anos do Estudo de Harvard",
    reason:
      "Veja na prática como vínculos, corpo e status moldam a curva de bem-estar até os 85 anos.",
    route: "/artigos-interativos/harvard-85-years-life-sim",
    ctaLabel: "Abrir Simulador",
    xpHint: "+35 XP",
  };
}

export const YOUTH_ACADEMY_STORAGE_KEY = "mf_youth_academy_v1";

export function mergeLegacyToolsLab(
  base: YouthAcademyState,
  legacyRaw: { tried?: Record<string, number>; state?: StateKey } | null | undefined,
): YouthAcademyState {
  if (!legacyRaw) return base;
  const legacyTriedIds = legacyRaw.tried ? Object.keys(legacyRaw.tried) : [];
  const mergedTools = Array.from(
    new Set([...(base.completedPracticalToolIds ?? []), ...legacyTriedIds]),
  );
  return {
    ...base,
    completedPracticalToolIds: mergedTools,
    lastEmotionalState: base.lastEmotionalState ?? legacyRaw.state ?? null,
  };
}

export function loadYouthAcademyState(): YouthAcademyState {
  if (typeof window === "undefined") return INITIAL_YOUTH_ACADEMY_STATE;
  try {
    const raw = window.localStorage.getItem(YOUTH_ACADEMY_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<YouthAcademyState>) : {};
    const legacyStr = window.localStorage.getItem("mf.tools.lab.v1");
    const legacyParsed = legacyStr
      ? (JSON.parse(legacyStr) as { tried?: Record<string, number>; state?: StateKey })
      : null;

    const hydrated: YouthAcademyState = {
      ...INITIAL_YOUTH_ACADEMY_STATE,
      ...parsed,
      completedArticleIds: Array.isArray(parsed.completedArticleIds)
        ? parsed.completedArticleIds
        : [],
      completedPermaToolIds: Array.isArray(parsed.completedPermaToolIds)
        ? parsed.completedPermaToolIds
        : [],
      completedPracticalToolIds: Array.isArray(parsed.completedPracticalToolIds)
        ? parsed.completedPracticalToolIds
        : [],
      completedTedTalkIds: Array.isArray(parsed.completedTedTalkIds)
        ? parsed.completedTedTalkIds
        : [],
      completedQuestIds: Array.isArray(parsed.completedQuestIds)
        ? parsed.completedQuestIds
        : [],
      completedSomaticEmotions: Array.isArray(parsed.completedSomaticEmotions)
        ? parsed.completedSomaticEmotions
        : [],
      permaSnapshots: Array.isArray(parsed.permaSnapshots)
        ? parsed.permaSnapshots
        : [],
      lastEmotionalState: parsed.lastEmotionalState ?? null,
      completedActionKeys: Array.isArray(parsed.completedActionKeys)
        ? parsed.completedActionKeys
        : [],
    };
    return mergeLegacyToolsLab(hydrated, legacyParsed);
  } catch {
    return INITIAL_YOUTH_ACADEMY_STATE;
  }
}

export function persistYouthAcademyState(state: YouthAcademyState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(YOUTH_ACADEMY_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent("mf-youth-academy-change"));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().split("T")[0];
}
