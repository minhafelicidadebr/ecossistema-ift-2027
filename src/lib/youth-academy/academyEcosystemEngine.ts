import type { PermaDimension } from "../perma-assessment";
import type { CourseModuleId } from "./permaHubsData";
import type { StateKey } from "../tools-lab";
import type { YouthAcademyState } from "./youthGamificationEngine";

export type PracticalToolCategory = "corpo" | "cognitivo" | "reflexao" | "habito" | "social" | "avaliacao";

export interface AcademyPracticalTool {
  id: string;
  name: string;
  shortName: string;
  route: string;
  desc: string;
  science: string;
  durationLabel: string;
  xpReward: number;
  xpLabel: string;
  category: PracticalToolCategory;
  permaPillar: PermaDimension;
  moduleId: CourseModuleId;
  bnccCode: string;
  odsCode: string;
  hasInlineMicroPractice: boolean;
  tier: "core9" | "deep4";
  accentGradient: string;
  accentHex: string;
}

export const ACADEMY_PRACTICAL_TOOLS: AcademyPracticalTool[] = [
  {
    id: "breathing",
    name: "Respiração Consciente",
    shortName: "Respiração",
    route: "/breathing",
    desc: "3 técnicas guiadas com pacer visual para desacelerar o sistema nervoso.",
    science: "Ma et al. (2017) · Balban et al. (2023) — regulação autonômica",
    durationLabel: "60s",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "corpo",
    permaPillar: "V",
    moduleId: "hacks",
    bnccCode: "BNCC 8",
    odsCode: "ODS 3",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#0284C7] to-[#2563EB]",
    accentHex: "#0284C7",
  },
  {
    id: "lifewheel",
    name: "Roda da Vida",
    shortName: "Roda da Vida",
    route: "/lifewheel",
    desc: "8 dimensões de bem-estar mapeadas em radar interativo pessoal.",
    science: "8 drivers empíricos de equilíbrio e florescimento",
    durationLabel: "3 min",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "avaliacao",
    permaPillar: "M",
    moduleId: "expectativas",
    bnccCode: "BNCC 6",
    odsCode: "ODS 3",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#F59E0B] to-[#EA580C]",
    accentHex: "#D96B16",
  },
  {
    id: "gratitude",
    name: "Diário de Gratidão",
    shortName: "Gratidão",
    route: "/gratitude",
    desc: "Journaling estruturado com Fato + Porquê Causal, humor e streaks.",
    science: "Emmons & McCullough (2003) · Davis et al. (2016)",
    durationLabel: "2 min",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "reflexao",
    permaPillar: "P",
    moduleId: "expectativas",
    bnccCode: "BNCC 8",
    odsCode: "ODS 3",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#EC4899] to-[#E11D48]",
    accentHex: "#BE123C",
  },
  {
    id: "memory",
    name: "Jogo da Memória",
    shortName: "Memória",
    route: "/memory",
    desc: "Recuperação ativa pareando conceitos e evidências por módulo.",
    science: "Karpicke & Roediger (2008) — efeito de testagem",
    durationLabel: "3 min",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "cognitivo",
    permaPillar: "E",
    moduleId: "mentiras",
    bnccCode: "BNCC 2",
    odsCode: "ODS 4",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#059669] to-[#0D9488]",
    accentHex: "#0F766E",
  },
  {
    id: "mindmap",
    name: "Mapa Mental",
    shortName: "Mapa Mental",
    route: "/mindmap",
    desc: "Mapa conceitual expansível conectando estudos, vieses e práticas.",
    science: "Novak & Cañas (2008) — codificação visual",
    durationLabel: "4 min",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "cognitivo",
    permaPillar: "E",
    moduleId: "hacks",
    bnccCode: "BNCC 2",
    odsCode: "ODS 4",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#7C3AED] to-[#EC4899]",
    accentHex: "#6D28D9",
  },
  {
    id: "emotions",
    name: "Termômetro Emocional",
    shortName: "Emoções",
    route: "/emotions",
    desc: "Rotulagem afetiva granular com gráfico longitudinal de 7 dias.",
    science: "Lieberman et al. (2007) — nomear para regular",
    durationLabel: "60s",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "reflexao",
    permaPillar: "P",
    moduleId: "hacks",
    bnccCode: "BNCC 8",
    odsCode: "ODS 3",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#0891B2] to-[#06B6D4]",
    accentHex: "#0891B2",
  },
  {
    id: "challenge21",
    name: "Desafio 21 Dias",
    shortName: "21 Dias",
    route: "/challenge21",
    desc: "Micro-hábitos diários com rastreamento de constância sem culpa.",
    science: "Lally et al. (2010) — curva de automação (média 66 dias)",
    durationLabel: "Hábito",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "habito",
    permaPillar: "A",
    moduleId: "habitos",
    bnccCode: "BNCC 10",
    odsCode: "ODS 4",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#D97706] to-[#F59E0B]",
    accentHex: "#B45309",
  },
  {
    id: "hypothesis",
    name: "Lab de Hipóteses",
    shortName: "Hipóteses",
    route: "/hypothesis",
    desc: "Formule e teste hipóteses pessoais SE-ENTÃO com método científico.",
    science: "Popper · Gollwitzer & Sheeran (2006) — intenção de implementação",
    durationLabel: "3 min",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "cognitivo",
    permaPillar: "M",
    moduleId: "mentiras",
    bnccCode: "BNCC 2",
    odsCode: "ODS 4",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#16A34A] to-[#10B981]",
    accentHex: "#047857",
  },
  {
    id: "missions",
    name: "Missões Sociais",
    shortName: "Missões",
    route: "/missions",
    desc: "9 desafios pró-sociais colaborativos para multiplicar vínculos reais.",
    science: "Dunn et al. (2008) · WHR 2025 — atos pró-sociais",
    durationLabel: "Social",
    xpReward: 15,
    xpLabel: "+15 XP",
    category: "social",
    permaPillar: "R",
    moduleId: "rewirements",
    bnccCode: "BNCC 9",
    odsCode: "ODS 16",
    hasInlineMicroPractice: true,
    tier: "core9",
    accentGradient: "from-[#F43F5E] to-[#F97316]",
    accentHex: "#E11D48",
  },
  // 4 Deep Self-Knowledge Tools integrated into Academia da Felicidade
  {
    id: "constellation",
    name: "Constelação de Vínculos",
    shortName: "Constelação",
    route: "/constellation",
    desc: "Mapeie sua rede real de apoio e descubra conexões que protegem a saúde.",
    science: "Fowler & Christakis (2008) · Waldinger & Schulz (2023)",
    durationLabel: "4 min",
    xpReward: 20,
    xpLabel: "+20 XP",
    category: "social",
    permaPillar: "R",
    moduleId: "rewirements",
    bnccCode: "BNCC 9",
    odsCode: "ODS 16",
    hasInlineMicroPractice: false,
    tier: "deep4",
    accentGradient: "from-[#BE123C] to-[#7C3AED]",
    accentHex: "#BE123C",
  },
  {
    id: "mirror",
    name: "Espelho Cognitivo",
    shortName: "Espelho",
    route: "/mirror",
    desc: "Detecte distorções cognitivas e armadilhas de comparação social.",
    science: "Wilson & Gilbert (2005) · Santos & Gendler (2014)",
    durationLabel: "4 min",
    xpReward: 20,
    xpLabel: "+20 XP",
    category: "cognitivo",
    permaPillar: "M",
    moduleId: "mentiras",
    bnccCode: "BNCC 2",
    odsCode: "ODS 4",
    hasInlineMicroPractice: false,
    tier: "deep4",
    accentGradient: "from-[#6D28D9] to-[#2563EB]",
    accentHex: "#6D28D9",
  },
  {
    id: "future-self",
    name: "Carta ao Eu Futuro",
    shortName: "Eu Futuro",
    route: "/future-self",
    desc: "Construa continuidade temporal e alinhamento com seu Projeto de Vida.",
    science: "Hershfield et al. (2011) — continuidade do Eu Futuro",
    durationLabel: "5 min",
    xpReward: 20,
    xpLabel: "+20 XP",
    category: "habito",
    permaPillar: "A",
    moduleId: "habitos",
    bnccCode: "BNCC 6",
    odsCode: "ODS 4",
    hasInlineMicroPractice: false,
    tier: "deep4",
    accentGradient: "from-[#1D4ED8] to-[#0F766E]",
    accentHex: "#1D4ED8",
  },
  {
    id: "strengths",
    name: "Forças de Caráter VIA",
    shortName: "Forças VIA",
    route: "/strengths",
    desc: "Descubra suas forças assinatura e aplique uma delas de forma nova.",
    science: "Peterson & Seligman (2004) · Proctor et al. (2011)",
    durationLabel: "5 min",
    xpReward: 20,
    xpLabel: "+20 XP",
    category: "avaliacao",
    permaPillar: "E",
    moduleId: "rewirements",
    bnccCode: "BNCC 8",
    odsCode: "ODS 4",
    hasInlineMicroPractice: false,
    tier: "deep4",
    accentGradient: "from-[#0F766E] to-[#D96B16]",
    accentHex: "#0F766E",
  },
];

export const CORE_9_PRACTICAL_TOOL_IDS = ACADEMY_PRACTICAL_TOOLS.filter((t) => t.tier === "core9").map(
  (t) => t.id,
);

export function getPracticalToolById(toolId: string): AcademyPracticalTool | undefined {
  return ACADEMY_PRACTICAL_TOOLS.find((t) => t.id === toolId);
}

export interface AdaptiveLightningPath {
  stateKey: StateKey;
  headline: string;
  step1ToolId: string;
  step2LabId: string;
  step2LabTitle: string;
  step3Pillar: PermaDimension;
  step3TedId: string;
  step3TedLabel: string;
}

const ADAPTIVE_PATHS: Record<StateKey, AdaptiveLightningPath> = {
  ansioso: {
    stateKey: "ansioso",
    headline: "Freio fisiológico em 60s + mapa corporal + regulação da energia",
    step1ToolId: "breathing",
    step2LabId: "somatic-emotion-map",
    step2LabTitle: "Laboratório do Corpo (PNAS · 14 Emoções)",
    step3Pillar: "V",
    step3TedId: "ted-011",
    step3TedLabel: "TED-011 · Kelly McGonigal (Como fazer do estresse seu amigo)",
  },
  disperso: {
    stateKey: "disperso",
    headline: "Recuperação ativa rápida + radar de foco + canal do Flow",
    step1ToolId: "memory",
    step2LabId: "wandering-mind-attention",
    step2LabTitle: "Radar de Atenção Plena (Science · 46,9%)",
    step3Pillar: "E",
    step3TedId: "ted-002",
    step3TedLabel: "TED-002 · Mihaly Csikszentmihalyi (Flow, o segredo da felicidade)",
  },
  desanimado: {
    stateKey: "desanimado",
    headline: "Micro-gratidão específica + força dos vínculos + Savoring",
    step1ToolId: "gratitude",
    step2LabId: "harvard-85-years-life-sim",
    step2LabTitle: "Estudo de Harvard (85 Anos · O Segredo da Vida)",
    step3Pillar: "R",
    step3TedId: "ted-003",
    step3TedLabel: "TED-003 · Robert Waldinger (Do que é feita uma vida boa?)",
  },
  sobrecarregado: {
    stateKey: "sobrecarregado",
    headline: "Visão de conjunto + contraste mental WOOP + primeiro dominó",
    step1ToolId: "lifewheel",
    step2LabId: "woop-if-then-architecture",
    step2LabTitle: "Estúdio Arquiteto WOOP & SE-ENTÃO",
    step3Pillar: "A",
    step3TedId: "ted-039",
    step3TedLabel: "TED-039 · BJ Fogg (Esqueça grandes mudanças, comece pequeno)",
  },
  curioso: {
    stateKey: "curioso",
    headline: "Hipótese científica pessoal + Museu de Ilusões + ciência da felicidade",
    step1ToolId: "hypothesis",
    step2LabId: "cognitive-illusions-miswanting",
    step2LabTitle: "Museu de Ilusões Cognitivas & Miswanting",
    step3Pillar: "M",
    step3TedId: "ted-001",
    step3TedLabel: "TED-001 · Martin Seligman (A nova era da Psicologia Positiva)",
  },
};

export function getAdaptiveEcosystemPath(stateKey: StateKey): AdaptiveLightningPath {
  return ADAPTIVE_PATHS[stateKey];
}

export interface ModuleAcademyArsenal {
  moduleId: CourseModuleId;
  featuredLabId: string;
  featuredPillar: PermaDimension;
  practicalToolIds: [string, string];
  featuredTedId: string;
  featuredTedTitle: string;
  featuredTedSpeaker: string;
}

const MODULE_ARSENALS: Record<CourseModuleId, ModuleAcademyArsenal> = {
  mentiras: {
    moduleId: "mentiras",
    featuredLabId: "cognitive-illusions-miswanting",
    featuredPillar: "M",
    practicalToolIds: ["mirror", "hypothesis"],
    featuredTedId: "ted-012",
    featuredTedTitle: "O enigma da experiência vs. memória",
    featuredTedSpeaker: "Daniel Kahneman",
  },
  expectativas: {
    moduleId: "expectativas",
    featuredLabId: "hedonic-treadmill-savoring",
    featuredPillar: "P",
    practicalToolIds: ["gratitude", "lifewheel"],
    featuredTedId: "ted-007",
    featuredTedTitle: "A ciência surpreendente da felicidade",
    featuredTedSpeaker: "Dan Gilbert",
  },
  rewirements: {
    moduleId: "rewirements",
    featuredLabId: "harvard-85-years-life-sim",
    featuredPillar: "R",
    practicalToolIds: ["missions", "strengths"],
    featuredTedId: "ted-003",
    featuredTedTitle: "Do que é feita uma vida boa?",
    featuredTedSpeaker: "Robert Waldinger",
  },
  hacks: {
    moduleId: "hacks",
    featuredLabId: "somatic-emotion-map",
    featuredPillar: "V",
    practicalToolIds: ["breathing", "emotions"],
    featuredTedId: "ted-002",
    featuredTedTitle: "Flow, o segredo da felicidade",
    featuredTedSpeaker: "Mihaly Csikszentmihalyi",
  },
  habitos: {
    moduleId: "habitos",
    featuredLabId: "woop-if-then-architecture",
    featuredPillar: "A",
    practicalToolIds: ["challenge21", "future-self"],
    featuredTedId: "ted-039",
    featuredTedTitle: "Esqueça grandes mudanças, comece com um hábito minúsculo",
    featuredTedSpeaker: "BJ Fogg",
  },
};

export function getModuleAcademyArsenal(moduleId: string): ModuleAcademyArsenal {
  if (moduleId in MODULE_ARSENALS) {
    return MODULE_ARSENALS[moduleId as CourseModuleId];
  }
  return MODULE_ARSENALS.mentiras;
}

export interface StationProgress {
  completed: number;
  total: number;
  percent: number;
}

export interface BnccCoverageItem {
  code: string;
  label: string;
  evidenceCount: number;
  percent: number;
}

export interface AcademyEcosystemAnalytics {
  overallCoveragePercent: number;
  totalActionsCompleted: number;
  stations: {
    tools: StationProgress;
    labs: StationProgress;
    perma: StationProgress;
    ted: StationProgress;
  };
  pillarPracticeCounts: Record<PermaDimension, number>;
  bnccCoverage: BnccCoverageItem[];
  odsCoverage: { code: string; label: string; evidenceCount: number }[];
  strongestStation: "tools" | "labs" | "perma" | "ted";
  recommendedStation: "tools" | "labs" | "perma" | "ted";
}

const PERMA_TOOL_PILLAR_MAP: Record<string, PermaDimension> = {
  three_good_things: "P",
  savoring_hunt: "P",
  gratitude_stretch: "P",
  flow_calibrator: "E",
  focus_sprint: "E",
  strengths_spotlight: "E",
  nvc_builder: "R",
  active_listening: "R",
  acr_celebration: "R",
  impact_ripple: "M",
  mission_builder: "M",
  secret_kindness: "M",
  one_thing_rule: "A",
  woop_domino: "A",
  done_list: "A",
  breath_4_6: "V",
  sunlight_protocol: "V",
  energy_hydration: "V",
};

const ARTICLE_PILLAR_MAP: Record<string, PermaDimension> = {
  "cognitive-illusions-miswanting": "M",
  "hedonic-treadmill-savoring": "P",
  "happiness-formula-nuance": "P",
  "harvard-85-years-life-sim": "R",
  "christakis-social-contagion": "R",
  "somatic-emotion-map": "V",
  "wandering-mind-attention": "E",
  "woop-if-then-architecture": "A",
};

export function computeAcademyAnalytics(state: YouthAcademyState): AcademyEcosystemAnalytics {
  const toolsDone = state.completedPracticalToolIds?.length ?? 0;
  const labsDone = state.completedArticleIds?.length ?? 0;
  const permaDone = state.completedPermaToolIds?.length ?? 0;
  const tedDone = state.completedTedTalkIds?.length ?? 0;

  const toolsTotal = ACADEMY_PRACTICAL_TOOLS.length; // 13
  const labsTotal = 8;
  const permaTotal = 18;
  const tedTotal = 45;

  const stations = {
    tools: {
      completed: toolsDone,
      total: toolsTotal,
      percent: Math.min(100, Math.round((toolsDone / toolsTotal) * 100)),
    },
    labs: {
      completed: labsDone,
      total: labsTotal,
      percent: Math.min(100, Math.round((labsDone / labsTotal) * 100)),
    },
    perma: {
      completed: permaDone,
      total: permaTotal,
      percent: Math.min(100, Math.round((permaDone / permaTotal) * 100)),
    },
    ted: {
      completed: tedDone,
      total: tedTotal,
      percent: Math.min(100, Math.round((tedDone / tedTotal) * 100)),
    },
  };

  // Weighted mastery coverage: realistic milestone targets (5 tools, 4 labs, 6 PERMA, 5 TED = 100% foundational mastery, capped at 100%)
  const toolsScore = Math.min(1, toolsDone / 5);
  const labsScore = Math.min(1, labsDone / 4);
  const permaScore = Math.min(1, permaDone / 6);
  const tedScore = Math.min(1, tedDone / 5);
  const overallCoveragePercent = Math.round(((toolsScore + labsScore + permaScore + tedScore) / 4) * 100);

  const pillarPracticeCounts: Record<PermaDimension, number> = {
    P: 0,
    E: 0,
    R: 0,
    M: 0,
    A: 0,
    V: 0,
  };

  for (const id of state.completedPracticalToolIds ?? []) {
    const tool = getPracticalToolById(id);
    if (tool) pillarPracticeCounts[tool.permaPillar] += 1;
  }
  for (const id of state.completedPermaToolIds ?? []) {
    const p = PERMA_TOOL_PILLAR_MAP[id];
    if (p) pillarPracticeCounts[p] += 1;
  }
  for (const id of state.completedArticleIds ?? []) {
    const p = ARTICLE_PILLAR_MAP[id];
    if (p) pillarPracticeCounts[p] += 1;
  }

  const bncc2 = pillarPracticeCounts.E + pillarPracticeCounts.M;
  const bncc6 = pillarPracticeCounts.M + pillarPracticeCounts.A;
  const bncc8 = pillarPracticeCounts.P + pillarPracticeCounts.V;
  const bncc9 = pillarPracticeCounts.R;
  const bncc10 = pillarPracticeCounts.A + (state.completedQuestIds?.length ?? 0);

  const bnccCoverage: BnccCoverageItem[] = [
    { code: "BNCC 2", label: "Pensamento Científico e Crítico", evidenceCount: bncc2, percent: Math.min(100, bncc2 * 25) },
    { code: "BNCC 6", label: "Trabalho e Projeto de Vida", evidenceCount: bncc6, percent: Math.min(100, bncc6 * 25) },
    { code: "BNCC 8", label: "Autoconhecimento e Autocuidado", evidenceCount: bncc8, percent: Math.min(100, bncc8 * 20) },
    { code: "BNCC 9", label: "Empatia e Cooperação", evidenceCount: bncc9, percent: Math.min(100, bncc9 * 30) },
    { code: "BNCC 10", label: "Responsabilidade e Autonomia", evidenceCount: bncc10, percent: Math.min(100, bncc10 * 25) },
  ];

  const odsCoverage = [
    { code: "ODS 3", label: "Saúde e Bem-Estar", evidenceCount: pillarPracticeCounts.P + pillarPracticeCounts.V },
    { code: "ODS 4", label: "Educação de Qualidade", evidenceCount: pillarPracticeCounts.E + pillarPracticeCounts.A + tedDone },
    { code: "ODS 10", label: "Redução das Desigualdades", evidenceCount: pillarPracticeCounts.M },
    { code: "ODS 16", label: "Paz, Justiça e Convivência", evidenceCount: pillarPracticeCounts.R },
  ];

  const stationEntries: Array<{ key: "tools" | "labs" | "perma" | "ted"; ratio: number }> = [
    { key: "tools", ratio: toolsScore },
    { key: "labs", ratio: labsScore },
    { key: "perma", ratio: permaScore },
    { key: "ted", ratio: tedScore },
  ];
  const strongestStation = [...stationEntries].sort((a, b) => b.ratio - a.ratio)[0].key;
  const recommendedStation = [...stationEntries].sort((a, b) => a.ratio - b.ratio)[0].key;

  return {
    overallCoveragePercent,
    totalActionsCompleted: toolsDone + labsDone + permaDone + tedDone,
    stations,
    pillarPracticeCounts,
    bnccCoverage,
    odsCoverage,
    strongestStation,
    recommendedStation,
  };
}

export interface InstitutionalAcademyInput {
  sampleSize: number;
  minimumSample?: number;
  activityDistribution?: Record<string, number>;
}

export interface InstitutionalAcademySummary {
  suppressed: boolean;
  minimumSample: number;
  suppressionNotice?: string;
  stationBreakdown: Array<{
    id: "tools" | "labs" | "perma" | "ted";
    label: string;
    count: number;
    sharePercent: number;
  }>;
  recommendedClassroomScript: {
    title: string;
    duration: string;
    bnccFocus: string;
    actionRoute: string;
    rationale: string;
  };
}

/**
 * Computes aggregated institutional metrics for Educator, School Manager, Network & Admin dashboards.
 * Strictly enforces LGPD Art. 14 k-anonymity suppression when sampleSize < minimumSample (default 5).
 */
export function computeInstitutionalAcademySummary(
  input: InstitutionalAcademyInput,
): InstitutionalAcademySummary {
  const minimumSample = input.minimumSample ?? 5;
  const dist = input.activityDistribution ?? {};

  if (input.sampleSize < minimumSample) {
    return {
      suppressed: true,
      minimumSample,
      suppressionNotice: `Indicadores da Academia suprimidos por privacidade (LGPD Art. 14): mínimo de ${minimumSample} estudantes ativos necessário para exibir médias agregadas.`,
      stationBreakdown: [],
      recommendedClassroomScript: {
        title: "Roteiro Inicial de 10 min · Pulso PERMA+V + Respiração 4-6",
        duration: "10 min",
        bnccFocus: "BNCC 8 · Autoconhecimento e Autocuidado",
        actionRoute: "/academia-felicidade?tab=ferramentas",
        rationale:
          "Excelente porta de entrada coletiva para ativar os primeiros registros agregados da turma sem expor nenhum estudante.",
      },
    };
  }

  const toolsCount =
    (dist.practical_tool ?? 0) +
    (dist.breathing ?? 0) +
    (dist.gratitude ?? 0) +
    (dist.emotions ?? 0) +
    (dist.lifewheel ?? 0);
  const labsCount =
    (dist.interactive_article ?? 0) + (dist.academy_lab ?? 0) + (dist.simulator ?? 0);
  const permaCount = (dist.perma_hub ?? 0) + (dist.daily_quest ?? 0);
  const tedCount = (dist.ted_cinema ?? 0) + (dist.video ?? 0);

  const total = Math.max(1, toolsCount + labsCount + permaCount + tedCount);

  const stationBreakdown: InstitutionalAcademySummary["stationBreakdown"] = [
    { id: "tools", label: "Ferramentas Práticas (60s)", count: toolsCount, sharePercent: Math.round((toolsCount / total) * 100) },
    { id: "labs", label: "GameLabs Científicos", count: labsCount, sharePercent: Math.round((labsCount / total) * 100) },
    { id: "perma", label: "Arena PERMA+V", count: permaCount, sharePercent: Math.round((permaCount / total) * 100) },
    { id: "ted", label: "Cinema TED PT-BR", count: tedCount, sharePercent: Math.round((tedCount / total) * 100) },
  ];

  const lowest = [...stationBreakdown].sort((a, b) => a.count - b.count)[0];
  const scriptByLowest: Record<
    "tools" | "labs" | "perma" | "ted",
    InstitutionalAcademySummary["recommendedClassroomScript"]
  > = {
    tools: {
      title: "Dinâmica 10 min · Pausa Somática + Diário das 3 Boas Coisas",
      duration: "10 min",
      bnccFocus: "BNCC 8 · Autoconhecimento e Autocuidado",
      actionRoute: "/academia-felicidade?tab=ferramentas",
      rationale: "Baixo uso relativo de micro-práticas de regulação: ativar 60s de respiração e gratidão eleva a adesão diária.",
    },
    labs: {
      title: "Debate Científico 10 min · Museu de Ilusões & Viés de Comparação",
      duration: "10 min",
      bnccFocus: "BNCC 2 · Pensamento Científico e Crítico",
      actionRoute: "/artigos-interativos/cognitive-illusions-miswanting",
      rationale: "Projetar a ilusão de Ebbinghaus e o paradoxo olímpico gera engajamento imediato em sala.",
    },
    perma: {
      title: "Desafio Coletivo 10 min · Boss Cotidiano na Arena PERMA+V",
      duration: "10 min",
      bnccFocus: "BNCC 9 & 10 · Cooperação e Autonomia",
      actionRoute: "/perma",
      rationale: "Convidar a turma a derrotar 1 Boss (ex.: Procrastinossauro) converte teoria em micro-hábito concreto.",
    },
    ted: {
      title: "Cine-Debate 10 min · TED-003 (Harvard 85 Anos) + Quiz Rápido",
      duration: "10 min",
      bnccFocus: "BNCC 9 · Empatia e Convivência (ODS 16)",
      actionRoute: "/perma?view=ted&talk=ted-003",
      rationale: "Exibir trecho legendado em PT-BR e resolver o quiz em grupo fortalece o clima escolar.",
    },
  };

  return {
    suppressed: false,
    minimumSample,
    stationBreakdown,
    recommendedClassroomScript: scriptByLowest[lowest.id],
  };
}
