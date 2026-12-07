/**
 * Pure Logic Engine for LAB 07 · Radar de Presença & Laboratório da Mente que Divaga (Pilar E).
 *
 * Scientific anchors:
 *  - Killingsworth, M. A., & Gilbert, D. T. (2010), Science — "A Wandering Mind Is an Unhappy Mind" (46.9% baseline)
 *  - Mark, G., Gudith, D., & Klocke, U. (2008), ACM CHI — Cost of Interrupted Work (~23 min 15s recovery)
 *  - Csikszentmihalyi, M. (1990) — Flow: Challenge × Skill Quadrant Model
 *  - Smallwood & Schooler (2015), Annual Review of Psychology — Mind-Wandering & Default Mode Network (DMN) nuance
 */

export interface AttentionRadarTelemetry {
  wanderingPercent: number;
  presenceIndex: number; // 0..100
  dmnLoadPercent: number; // 0..100 Default Mode Network intrusion
  particleOrbitSpeed: number; // 0.35 (calm) .. 2.4 (chaotic)
  recoveryTaxMinutesPerHour: number;
  baselineDeltaFromScience: number; // vs 46.9%
  stateTitle: string;
  stateSummary: string;
  tone: "flow" | "balanced" | "scattered";
}

export interface ExperienceBeepPrompt {
  id: string;
  timeLabel: string;
  situation: string;
  question: string;
}

export interface ExperienceBeepSummary {
  completedCount: number;
  userWanderingPercent: number;
  scienceBaselinePercent: number;
  averageMoodPresent: number;
  averageMoodWandering: number;
  verdict: string;
}

export interface FlowQuadrantEvaluation {
  quadrant: "FLOW" | "ANXIETY" | "BOREDOM" | "APATHY";
  label: string;
  headline: string;
  guidance: string;
  colorHex: string;
}

export interface AttentionFlashcard {
  id: string;
  category: string;
  front: string;
  back: string;
  scienceRef: string;
}

export interface AttentionQuizQuestion {
  id: string;
  scenario: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
  studyRef: string;
}

export interface AttentionQuizArchetype {
  title: string;
  badge: string;
  summary: string;
  nextStep: string;
}

export interface AttentionStudyCitation {
  id: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  doi?: string;
  finding: string;
}

export const SCIENCE_2010_WANDERING_BASELINE = 46.9;

export function computeAttentionRadarTelemetry(
  notificationsPerHour: number,
  openTabsOrApps: number,
  anchorMinutesPerDay: number,
): AttentionRadarTelemetry {
  const notif = Math.max(0, Math.min(24, notificationsPerHour));
  const tabs = Math.max(1, Math.min(12, openTabsOrApps));
  const anchor = Math.max(0, Math.min(20, anchorMinutesPerDay));

  const rawWandering = 24 + notif * 1.85 + (tabs - 1) * 2.1 - anchor * 1.45;
  const wanderingPercent = Math.round(Math.max(12, Math.min(88, rawWandering)) * 10) / 10;
  const presenceIndex = Math.round(Math.max(14, Math.min(96, 100 - wanderingPercent * 0.92)));
  const dmnLoadPercent = Math.round(Math.max(15, Math.min(94, wanderingPercent * 1.04)));
  const particleOrbitSpeed = Number((0.4 + (wanderingPercent / 100) * 1.9).toFixed(2));
  // Mark et al. (2008) shows fragmented interruptions create heavy cognitive switching tax
  const recoveryTaxMinutesPerHour = Math.min(
    46,
    Math.round(notif * 1.65 + Math.max(0, tabs - 3) * 1.4),
  );
  const baselineDeltaFromScience = Number(
    (wanderingPercent - SCIENCE_2010_WANDERING_BASELINE).toFixed(1),
  );

  if (wanderingPercent <= 32) {
    return {
      wanderingPercent,
      presenceIndex,
      dmnLoadPercent,
      particleOrbitSpeed,
      recoveryTaxMinutesPerHour,
      baselineDeltaFromScience,
      stateTitle: "Zona de Presença Profunda (Piloto no Comando)",
      stateSummary:
        "Poucas interrupções + âncora consciente reduzem o ruído da DMN e abrem espaço para absorção real e humor mais sereno.",
      tone: "flow",
    };
  }
  if (wanderingPercent <= 52) {
    return {
      wanderingPercent,
      presenceIndex,
      dmnLoadPercent,
      particleOrbitSpeed,
      recoveryTaxMinutesPerHour,
      baselineDeltaFromScience,
      stateTitle: "Atenção Oscilante (Perto da Média Global de 46,9%)",
      stateSummary:
        "Você alterna entre foco e piloto automático. Silenciar alertas por 25 min já devolve clareza perceptível.",
      tone: "balanced",
    };
  }
  return {
    wanderingPercent,
    presenceIndex,
    dmnLoadPercent,
    particleOrbitSpeed,
    recoveryTaxMinutesPerHour,
    baselineDeltaFromScience,
    stateTitle: "Modo 12 Abas Abertas (Custo Alto de Alternância)",
    stateSummary:
      "Cada alerta cobra um 'pedágio cognitivo' (Mark et al., 2008). Sua mente gasta energia trocando de trilho em vez de viver o agora.",
    tone: "scattered",
  };
}

export const EXPERIENCE_SAMPLING_BEEPS: ExperienceBeepPrompt[] = [
  {
    id: "beep-1",
    timeLabel: "08:40 · Sala de aula",
    situation: "O professor está explicando um assunto novo no quadro.",
    question: "Na maior parte desse momento hoje, onde sua mente estaria?",
  },
  {
    id: "beep-2",
    timeLabel: "13:15 · Almoço",
    situation: "Você está comendo sua refeição e o celular vibra na mesa.",
    question: "Você saboreia a comida/conversa ou viaja em notificações e preocupações?",
  },
  {
    id: "beep-3",
    timeLabel: "16:30 · Estudo ou tarefa",
    situation: "Você abriu o caderno para uma atividade de 30 minutos.",
    question: "Sua mente permanece na tarefa ou fica pulando para o futuro/redes?",
  },
  {
    id: "beep-4",
    timeLabel: "21:10 · Conversa com alguém próximo",
    situation: "Um amigo ou familiar está te contando como foi o dia dele.",
    question: "Você escuta por inteiro ou já está pensando na próxima coisa?",
  },
];

export type BeepChoice = "PRESENT" | "WANDERING_PLEASANT" | "WANDERING_WORRY";

export function summarizeExperienceSampling(
  answers: Record<string, BeepChoice>,
): ExperienceBeepSummary {
  const entries = Object.values(answers);
  const completedCount = entries.length;
  if (completedCount === 0) {
    return {
      completedCount: 0,
      userWanderingPercent: 0,
      scienceBaselinePercent: SCIENCE_2010_WANDERING_BASELINE,
      averageMoodPresent: 78,
      averageMoodWandering: 54,
      verdict: "Responda aos 4 bipes simulados (método Track Your Happiness) para comparar seu índice com os 46,9% da Science.",
    };
  }

  const wanderingCount = entries.filter((v) => v !== "PRESENT").length;
  const userWanderingPercent = Math.round((wanderingCount / completedCount) * 100);
  const worryCount = entries.filter((v) => v === "WANDERING_WORRY").length;
  const averageMoodPresent = 82;
  const averageMoodWandering = worryCount > 0 ? 48 : 63;

  let verdict =
    "Seu radar está bem próximo da descoberta de Killingsworth & Gilbert (2010): passamos quase metade do tempo fora do agora!";
  if (userWanderingPercent <= 25) {
    verdict =
      "Presença acima da média global! Mesmo assim, proteger blocos sem celular mantém esse superpoder ativo.";
  } else if (userWanderingPercent >= 75) {
    verdict =
      "Alerta de Piloto Automático: sua mente está viajando na maior parte do dia — treine a Âncora 3-2-1 na Aba 2!";
  }

  return {
    completedCount,
    userWanderingPercent,
    scienceBaselinePercent: SCIENCE_2010_WANDERING_BASELINE,
    averageMoodPresent,
    averageMoodWandering,
    verdict,
  };
}

export function evaluateFlowQuadrant(
  challengeLevel: number, // 1..10
  skillLevel: number, // 1..10
): FlowQuadrantEvaluation {
  const ch = Math.max(1, Math.min(10, challengeLevel));
  const sk = Math.max(1, Math.min(10, skillLevel));
  const gap = ch - sk;

  if (ch >= 5 && sk >= 5 && Math.abs(gap) <= 2) {
    return {
      quadrant: "FLOW",
      label: "Canal do Flow (Imersão Plena)",
      headline: "Desafio e habilidade em equilíbrio vivo — o tempo 'desaparece'!",
      guidance:
        "Nesse canal (Csikszentmihalyi, 1990), a Rede de Modo Padrão silencia naturalmente e a concentração gera energia em vez de exaustão.",
      colorHex: "#0F766E",
    };
  }
  if (gap > 2) {
    return {
      quadrant: "ANXIETY",
      label: "Zona de Ansiedade / Sobrecarga",
      headline: "O desafio está muito acima do seu recurso atual.",
      guidance:
        "Fatie a tarefa em um micro-passo de 10 minutos ou peça ajuda específica para trazer o desafio de volta ao alcance.",
      colorHex: "#D96B16",
    };
  }
  if (gap < -2 && sk >= 5) {
    return {
      quadrant: "BOREDOM",
      label: "Zona de Tédio (Piloto Automático)",
      headline: "Habilidade sobrando, desafio baixo — a mente foge para o celular.",
      guidance:
        "Adicione uma pequena restrição criativa (ex.: explicar o tema em 60s ou resolver sem consulta) para reativar o interesse.",
      colorHex: "#0284C7",
    };
  }
  return {
    quadrant: "APATHY",
    label: "Zona de Apatia / Desconexão",
    headline: "Baixo desafio e baixo engajamento ao mesmo tempo.",
    guidance:
      "Comece mudando o corpo primeiro: levante, beba água, faça a Âncora 3-2-1 e escolha uma meta pequena que tenha sentido pessoal.",
    colorHex: "#64748B",
  };
}

export const ATTENTION_FLASHCARDS: AttentionFlashcard[] = [
  {
    id: "at-fc-1",
    category: "Science 2010",
    front: "Qual porcentagem do tempo acordado a mente humana divaga, segundo Killingsworth & Gilbert (2010)?",
    back: "46,9% do tempo! O estudo coletou 250.000+ amostras em tempo real via app (Experience Sampling) em 2.250 adultos.",
    scienceRef: "Killingsworth & Gilbert (2010, Science)",
  },
  {
    id: "at-fc-2",
    category: "Direção Causal",
    front: "Ficamos tristes e por isso divagamos, ou divagar causa a queda de humor?",
    back: "As análises temporais do estudo na Science mostraram que a divagação mental costuma ANTECEDER a queda de humor — ou seja, costuma ser causa, não só consequência.",
    scienceRef: "Killingsworth & Gilbert (2010, Science)",
  },
  {
    id: "at-fc-3",
    category: "Custo de Interrupção",
    front: "Quanto tempo o cérebro leva em média para retomar o foco profundo após uma interrupção?",
    back: "Cerca de 23 minutos e 15 segundos (Mark, Gudith & Klocke, 2008), além de aumentar estresse percebido e sensação de pressa.",
    scienceRef: "Mark, Gudith & Klocke (2008, ACM CHI)",
  },
  {
    id: "at-fc-4",
    category: "Neurociência (DMN)",
    front: "O que é a Rede de Modo Padrão (Default Mode Network — DMN)?",
    back: "É o circuito cerebral ativado quando não estamos focados em uma tarefa externa — ela simula passado, futuro e autocrítica. Útil para planejar, mas desgastante quando vira ruminação.",
    scienceRef: "Smallwood & Schooler (2015)",
  },
  {
    id: "at-fc-5",
    category: "Psicologia do Flow",
    front: "Quais são as 2 coordenadas que colocam alguém no Canal do Flow?",
    back: "Desafio elevado (que exige presença) equilibrado com Habilidade compatível — nem fácil demais (tédio), nem impossível (ansiedade).",
    scienceRef: "Csikszentmihalyi (1990)",
  },
  {
    id: "at-fc-6",
    category: "Nuance PAA v2.0",
    front: "Toda divagação mental é ruim? Devemos 'zerar' a mente?",
    back: "Não! Smallwood & Schooler (2015) mostram que a divagação deliberada (sonhar acordado criativo, planejar o futuro) ajuda na criatividade. O problema é a divagação involuntária e ruminativa.",
    scienceRef: "Smallwood & Schooler (2015, Annu. Rev. Psychol.)",
  },
];

export const ATTENTION_QUIZ_QUESTIONS: AttentionQuizQuestion[] = [
  {
    id: "at-q1",
    scenario:
      "Você está fazendo uma tarefa chata, mas decide deixar o celular vibrando a cada 4 minutos para 'dar uma espiadinha'. O que Mark et al. (2008) mostram sobre isso?",
    options: [
      "Checar rápido não custa nada porque você volta em 2 segundos.",
      "Cada interrupção cobra alto custo de retomada de contexto e eleva estresse e fadiga mental.",
      "Alternar tarefas a cada 4 minutos dobra a velocidade de aprendizagem.",
    ],
    correctIndex: 1,
    explanation:
      "O cérebro não faz multitarefa simultânea em tarefas cognitivas — ele alterna trilhos e paga um pedágio de atenção a cada troca.",
    studyRef: "Mark, Gudith & Klocke (2008)",
  },
  {
    id: "at-q2",
    scenario:
      "No estudo de Killingsworth & Gilbert (2010), quando as pessoas relataram maior bem-estar momentâneo?",
    options: [
      "Quando estavam presentes no que faziam — mesmo em atividades cotidianas comuns.",
      "Quando pensavam em viagens futuras enquanto ignoravam a atividade atual.",
      "Apenas quando não tinham nenhuma responsabilidade escolar ou profissional.",
    ],
    correctIndex: 0,
    explanation:
      "Estar presente no agora superou até a divagação sobre temas neutros e empatou ou superou pensamentos agradáveis desconectados da ação.",
    studyRef: "Killingsworth & Gilbert (2010, Science)",
  },
  {
    id: "at-q3",
    scenario:
      "Você senta para estudar Matemática, mas o exercício parece difícil demais e sua mente começa a travar de ansiedade. Como entrar no Canal do Flow?",
    options: [
      "Abrir 3 redes sociais ao mesmo tempo para relaxar enquanto estuda.",
      "Quebrar o problema em um passo menor compatível com sua habilidade atual e focar por 15 min sem alertas.",
      "Esperar a inspiração perfeita aparecer sozinha na noite anterior à prova.",
    ],
    correctIndex: 1,
    explanation:
      "Ajustar o tamanho do desafio ao nível atual de habilidade tira você da zona de ansiedade e aproxima do Canal do Flow.",
    studyRef: "Csikszentmihalyi (1990)",
  },
  {
    id: "at-q4",
    scenario:
      "Qual a forma cientificamente mais honesta (PAA v2.0) de enxergar a divagação mental (Rede de Modo Padrão)?",
    options: [
      "Divagar é sempre defeito cerebral que precisa ser eliminado.",
      "Divagação criativa intencional tem valor, mas ruminação involuntária fragmentada derruba humor e foco.",
      "A DMN só existe em pessoas que praticam meditação avançada.",
    ],
    correctIndex: 1,
    explanation:
      "Smallwood & Schooler (2015) distinguem divagação deliberada (criatividade/planejamento) de divagação espontânea ruminativa.",
    studyRef: "Smallwood & Schooler (2015)",
  },
  {
    id: "at-q5",
    scenario:
      "Você percebe no meio da aula que sua mente viajou longe. Qual é a reação mais eficaz da neuroaprendizagem?",
    options: [
      "Se xingar mentalmente por ser distraído.",
      "Notar sem julgamento e usar uma âncora sensorial rápida (3 sons, 2 apoios físicos, 1 expiração longa) para voltar.",
      "Desistir de prestar atenção no restante da aula.",
    ],
    correctIndex: 1,
    explanation:
      "O 'músculo da atenção' não é nunca se distrair — é o gesto gentil e repetido de perceber o desvio e retornar ao agora.",
    studyRef: "Killingsworth & Gilbert (2010); Kral et al. (2022)",
  },
];

export function evaluateAttentionQuizArchetype(
  correctCount: number,
  total: number,
): AttentionQuizArchetype {
  const ratio = total > 0 ? correctCount / total : 0;
  if (ratio >= 0.8) {
    return {
      title: "Piloto(a) de Presença & Flow",
      badge: "Atenção Blindada · Pilar E",
      summary:
        "Você domina o radar da atenção: entende o custo real das interrupções, diferencia ruminação de criatividade e sabe calibrar o Canal do Flow.",
      nextStep: "Experimente hoje 1 bloco de 25 min sem notificações usando a Âncora 3-2-1 antes de começar.",
    };
  }
  if (ratio >= 0.5) {
    return {
      title: "Navegador(a) em Treinamento de Foco",
      badge: "Radar Ativo · Pilar E",
      summary:
        "Você já identifica os ladrões de atenção, mas ainda vale fortalecer a transição rápida quando a mente abre 12 abas.",
      nextStep: "Revise os 6 Flashcards e faça a prática guiada de 60s da Âncora 3-2-1.",
    };
  }
  return {
    title: "Desbravador(a) do Agora",
    badge: "Primeiro Ciclo · Pilar E",
    summary:
      "Atenção não é um dom fixo — é uma habilidade treinável. Descobrir como a DMN funciona já tira você do piloto automático!",
    nextStep: "Teste o Mapa do Flow (Aba 2) ajustando desafio e habilidade, depois refaça o Quiz.",
  };
}

export const ATTENTION_VERIFIED_STUDIES: AttentionStudyCitation[] = [
  {
    id: "killingsworth-2010",
    authors: "Killingsworth, M. A., & Gilbert, D. T.",
    year: 2010,
    title: "A Wandering Mind Is an Unhappy Mind",
    journal: "Science, 330(6006), 932",
    doi: "10.1126/science.1192439",
    finding: "A mente humana divaga em 46,9% das amostras diárias e estar presente prevê maior bem-estar momentâneo.",
  },
  {
    id: "mark-2008",
    authors: "Mark, G., Gudith, D., & Klocke, U.",
    year: 2008,
    title: "The Cost of Interrupted Work: More Speed and Stress",
    journal: "Proceedings of ACM CHI 2008, 107–110",
    doi: "10.1145/1357054.1357072",
    finding: "Interrupções digitais elevam estresse, frustração e cobram média de ~23 minutos para retorno total ao foco original.",
  },
  {
    id: "smallwood-2015",
    authors: "Smallwood, J., & Schooler, J. W.",
    year: 2015,
    title: "The Science of Mind Wandering: Empirically Navigating the Stream of Consciousness",
    journal: "Annual Review of Psychology, 66, 487–518",
    doi: "10.1146/annurev-psych-010814-015331",
    finding: "Diferencia divagação deliberada (planejamento criativo) de divagação espontânea e ruminação ligada à DMN.",
  },
  {
    id: "csikszentmihalyi-1990",
    authors: "Csikszentmihalyi, M.",
    year: 1990,
    title: "Flow: The Psychology of Optimal Experience",
    journal: "Harper & Row",
    finding: "Descreve o estado de imersão profunda quando desafio alto encontra habilidade compatível com metas claras.",
  },
];
