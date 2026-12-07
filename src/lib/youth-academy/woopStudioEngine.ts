/**
 * Pure Logic Engine for LAB 08 · Estúdio Arquiteto WOOP & Engenharia SE-ENTÃO (Pilar A).
 *
 * Scientific anchors:
 *  - Oettingen, G. (2014) — Rethinking Positive Thinking (MCII / WOOP: Wish, Outcome, Obstacle, Plan)
 *  - Oettingen, G., & Mayer, D. (2002), JPSP — Pure positive fantasies sap energy & lower execution
 *  - Gollwitzer, P. M., & Sheeran, P. (2006), Advances in Experimental Social Psychology — Implementation Intentions (d = 0.65 across 94 studies)
 *  - Wood, W., & Neal, D. T. (2007), Psychological Review — Context/Environment cues & friction design
 *  - Lally, P. et al. (2010), European Journal of Social Psychology — Habit automaticity median = 66 days (range 18–254)
 */

export interface WoopArchitectureConfig {
  clearWish: boolean;
  visualizedOutcome: boolean;
  namedObstacle: boolean;
  ifThenPlan: boolean;
  environmentNudge: boolean;
}

export interface WoopTrajectoryPoint {
  day: number;
  label: string;
  pureFantasy: number; // % execution probability
  willpowerOnly: number;
  userWoopArchitecture: number;
}

export interface WoopDominoSimulation {
  activePiecesCount: number;
  day21Probability: number;
  fantasyDay21: number;
  gainOverFantasy: number;
  stageTitle: string;
  scientificDiagnosis: string;
  trajectory: WoopTrajectoryPoint[];
}

export interface WoopTeenPreset {
  id: string;
  label: string;
  wish: string;
  outcome: string;
  obstacle: string;
  ifCue: string;
  thenAction: string;
  environmentTweak: string;
}

export interface EnvironmentFrictionOption {
  id: string;
  label: string;
  type: "reduce_good" | "add_bad";
  impactPoints: number;
  scienceWhy: string;
}

export interface WoopFlashcard {
  id: string;
  category: string;
  front: string;
  back: string;
  scienceRef: string;
}

export interface WoopQuizQuestion {
  id: string;
  scenario: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
  studyRef: string;
}

export interface WoopQuizArchetype {
  title: string;
  badge: string;
  summary: string;
  nextStep: string;
}

export interface WoopStudyCitation {
  id: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  doi?: string;
  finding: string;
}

const DAY_MARKERS = [
  { day: 1, label: "Dia 1" },
  { day: 4, label: "Dia 4" },
  { day: 7, label: "Dia 7" },
  { day: 14, label: "Dia 14" },
  { day: 21, label: "Dia 21" },
] as const;

export function simulateWoopDominoTrajectory(
  cfg: WoopArchitectureConfig,
): WoopDominoSimulation {
  const activePiecesCount = Object.values(cfg).filter(Boolean).length;

  let targetDay21 = 16;
  if (cfg.clearWish) targetDay21 += 10;
  if (cfg.visualizedOutcome) targetDay21 += 8;
  if (cfg.namedObstacle) targetDay21 += 18;
  if (cfg.ifThenPlan) targetDay21 += 24;
  if (cfg.environmentNudge) targetDay21 += 14;
  // Pure fantasy penalty (Oettingen & Mayer, 2002): indulging in outcome without obstacle relaxes systolic effort
  if (cfg.visualizedOutcome && !cfg.namedObstacle && !cfg.ifThenPlan) {
    targetDay21 = Math.max(14, targetDay21 - 8);
  }
  const day21Probability = Math.min(90, Math.max(14, targetDay21));

  const fantasySeries = [74, 46, 31, 21, 16];
  const willpowerSeries = [78, 58, 46, 38, 34];

  // Interpolate smooth realistic trajectory for user's current domino architecture
  const startVal = 76 + (cfg.clearWish ? 6 : 0) + (cfg.environmentNudge ? 4 : 0);
  const trajectory: WoopTrajectoryPoint[] = DAY_MARKERS.map((m, idx) => {
    const progress = idx / (DAY_MARKERS.length - 1);
    const curveFactor = Math.pow(progress, 0.85);
    const val = Math.round(startVal + (day21Probability - startVal) * curveFactor);
    return {
      day: m.day,
      label: m.label,
      pureFantasy: fantasySeries[idx],
      willpowerOnly: willpowerSeries[idx],
      userWoopArchitecture: Math.max(12, Math.min(92, val)),
    };
  });

  const fantasyDay21 = fantasySeries[fantasySeries.length - 1];
  const gainOverFantasy = day21Probability - fantasyDay21;

  let stageTitle = "Apenas Fantasia Positiva (Armadilha do Relaxamento)";
  let scientificDiagnosis =
    "Oettingen & Mayer (2002) descobriram que só imaginar o final feliz faz a pressão cair e engana o cérebro, como se a meta já estivesse vencida. Nomeie o obstáculo interno!";

  if (day21Probability >= 82) {
    stageTitle = "Arquitetura Completa WOOP + SE-ENTÃO + Ambiente";
    scientificDiagnosis =
      "Todos os 5 dominós alinhados! Contraste Mental (Oettingen) + Intenção de Implementação (Gollwitzer, d=0.65) + Design de Ambiente (Wood & Neal) tiram a meta do papel no piloto automático.";
  } else if (day21Probability >= 64) {
    stageTitle = "Contraste Mental + Plano SE-ENTÃO Ativos";
    scientificDiagnosis =
      "Salto gigantesco de constância! Falta só reduzir a fricção física no ambiente (deixar o certo fácil e a distração longe) para blindar os dias cansados.";
  } else if (cfg.namedObstacle) {
    stageTitle = "Contraste Mental Iniciado (Falta o Gatilho SE-ENTÃO)";
    scientificDiagnosis =
      "Você já encarou o obstáculo real! Agora conecte esse obstáculo a uma resposta pré-programada SE-ENTÃO para não precisar decidir no cansaço.";
  }

  return {
    activePiecesCount,
    day21Probability,
    fantasyDay21,
    gainOverFantasy,
    stageTitle,
    scientificDiagnosis,
    trajectory,
  };
}

export const WOOP_TEEN_PRESETS: WoopTeenPreset[] = [
  {
    id: "study-focus",
    label: "Estudar 30 min sem procrastinar",
    wish: "Revisar a matéria difícil por 30 minutos hoje à tarde",
    outcome: "Sentir tranquilidade na aula amanhã e ter a noite livre sem culpa",
    obstacle: "Chegar cansado, abrir o celular 'só 2 minutos' e perder 1 hora rolando o feed",
    ifCue: "eu sentir vontade de pegar o celular ao sentar na mesa",
    thenAction: "vou colocar o aparelho na estante alta no modo avião e abrir o caderno na página marcada",
    environmentTweak: "Caderno já aberto na mesa + garrafa de água antes do almoço",
  },
  {
    id: "sleep-earlier",
    label: "Dormir 40 min mais cedo",
    wish: "Deitar sem telas às 22h30 durante esta semana escolar",
    outcome: "Acordar com muito mais energia, humor estável e foco nas primeiras aulas",
    obstacle: "Ficar assistindo mais um vídeo curto na cama no escuro",
    ifCue: "o alarme das 22h15 tocar",
    thenAction: "vou plugar o celular carregando fora do alcance da cama e ler 3 páginas ou respirar 4-6",
    environmentTweak: "Carregador movido para o outro lado do quarto",
  },
  {
    id: "move-body",
    label: "Mexer o corpo 20 min",
    wish: "Fazer 20 min de caminhada, esporte ou alongamento 3x esta semana",
    outcome: "Sentir o corpo mais leve, menos ansiedade e sono mais profundo",
    obstacle: "Pensar 'hoje estou sem clima, amanhã eu faço'",
    ifCue: "surgir a desculpa do cansaço às 17h",
    thenAction: "vou vestir o tênis por apenas 5 minutos (regra do micro-início) e dar a primeira volta",
    environmentTweak: "Tênis e roupa confortável já separados perto da porta",
  },
];

export const ENVIRONMENT_FRICTION_OPTIONS: EnvironmentFrictionOption[] = [
  {
    id: "phone-shelf",
    label: "Colocar celular na estante/outro cômodo (+20s de fricção)",
    type: "add_bad",
    impactPoints: 18,
    scienceWhy: "Aumentar em apenas 20 segundos o esforço para acessar a distração derruba impulsos automáticos (Wood & Neal, 2007).",
  },
  {
    id: "desk-ready",
    label: "Deixar caderno, caneta e água prontos antes da hora (-fricção)",
    type: "reduce_good",
    impactPoints: 15,
    scienceWhy: "Pistas visuais claras reduzem o custo de iniciação quando a energia mental está baixa.",
  },
  {
    id: "buddy-ping",
    label: "Combinar check-in de 1 frase com amigo ou grupo de estudo",
    type: "reduce_good",
    impactPoints: 12,
    scienceWhy: "Compromisso social leve ativa responsabilidade positiva e prazer compartilhado (Pilar R + A).",
  },
];

export function evaluateWoopCardStrength(
  wish: string,
  outcome: string,
  obstacle: string,
  ifCue: string,
  thenAction: string,
  selectedFrictionIds: string[],
): {
  score: number;
  isComplete: boolean;
  verdict: string;
  formattedIfThen: string;
} {
  let score = 0;
  if (wish.trim().length >= 8) score += 16;
  if (outcome.trim().length >= 8) score += 16;
  if (obstacle.trim().length >= 8) score += 20;
  if (ifCue.trim().length >= 6) score += 18;
  if (thenAction.trim().length >= 6) score += 18;
  const frictionBonus = Math.min(12, selectedFrictionIds.length * 6);
  score = Math.min(100, score + frictionBonus);

  const isComplete = score >= 80;
  const formattedIfThen = `SE ${ifCue.trim() || "..."}, ENTÃO ${thenAction.trim() || "..."}.`;

  let verdict = "Preencha as 4 etapas (W-O-O-P) para transformar desejo em ação automática.";
  if (score >= 92) {
    verdict = "Cartão WOOP Nível Arquiteto! Específico, realista e protegido por design de ambiente.";
  } else if (score >= 80) {
    verdict = "Excelente plano WOOP! Adicione um ajuste de ambiente para blindar os dias corridos.";
  } else if (score >= 50) {
    verdict = "Falta fechar o gatilho SE-ENTÃO para que o cérebro saiba exatamente o que fazer no obstáculo.";
  }

  return { score, isComplete, verdict, formattedIfThen };
}

export const WOOP_FLASHCARDS: WoopFlashcard[] = [
  {
    id: "wp-fc-1",
    category: "Oettingen (2014)",
    front: "O que significa cada letra do método científico WOOP?",
    back: "Wish (Desejo realista), Outcome (Melhor resultado sentido), Obstacle (Obstáculo INTERNO principal) e Plan (Plano automático SE-ENTÃO).",
    scienceRef: "Oettingen (2014)",
  },
  {
    id: "wp-fc-2",
    category: "Paradoxo da Fantasia",
    front: "Por que SÓ visualizar o sucesso ('pensamento positivo puro') pode sabotar sua meta?",
    back: "Oettingen & Mayer (2002) mostraram que fantasiar só o resultado gera relaxamento fisiológico prematuro — o cérebro sente como se já tivesse conseguido e libera menos energia para agir.",
    scienceRef: "Oettingen & Mayer (2002, JPSP)",
  },
  {
    id: "wp-fc-3",
    category: "Gollwitzer (2006)",
    front: "Qual foi o tamanho de efeito dos planos SE-ENTÃO na meta-análise de 94 estudos?",
    back: "Um tamanho de efeito médio-alto (d = 0,65), aumentando drasticamente o cumprimento de metas de saúde, estudo e hábitos em comparação a apenas 'ter boa intenção'.",
    scienceRef: "Gollwitzer & Sheeran (2006)",
  },
  {
    id: "wp-fc-4",
    category: "Obstáculo Interno",
    front: "No WOOP, por que o 'O' de Obstáculo foca primeiro no obstáculo INTERNO?",
    back: "Porque você não controla o clima nem todas as provas, mas pode mapear seu próprio padrão interno (cansaço, perfeccionismo, impulso do celular) e criar um plano direto para ele.",
    scienceRef: "Oettingen (2014)",
  },
  {
    id: "wp-fc-5",
    category: "Design de Ambiente",
    front: "Por que mexer no ambiente vence a força de vontade nos dias cansados?",
    back: "Wood & Neal (2007) demonstraram que hábitos são disparados por pistas do contexto. Facilitar o hábito certo e dificultar a distração protege sua meta sem esgotar autocontrole.",
    scienceRef: "Wood & Neal (2007, Psychol. Rev.)",
  },
  {
    id: "wp-fc-6",
    category: "Nuance PAA v2.0",
    front: "É verdade que qualquer hábito vira automático em exatamente 21 dias?",
    back: "Mito popular! Lally et al. (2010) encontraram mediana real de 66 dias (variando de 18 a 254 dias). E a ótima notícia: falhar 1 dia isolado NÃO zera seu progresso se você retomar no seguinte!",
    scienceRef: "Lally et al. (2010, Eur. J. Soc. Psychol.)",
  },
];

export const WOOP_QUIZ_QUESTIONS: WoopQuizQuestion[] = [
  {
    id: "wp-q1",
    scenario:
      "Léo passa 20 minutos sonhando acordado com a nota 10 no vestibular, mas não lista nenhum obstáculo nem plano. Segundo Oettingen & Mayer (2002), o que tende a ocorrer?",
    options: [
      "Ele ficará automaticamente mais disciplinado por semanas.",
      "A fantasia pura relaxa o sistema de esforço, reduzindo a energia real para sentar e estudar.",
      "Visualizar sem obstáculo dobra a velocidade de leitura.",
    ],
    correctIndex: 1,
    explanation:
      "Sem o contraste com o obstáculo real, a fantasia positiva antecipa a sensação de recompensa e diminui a mobilização de energia.",
    studyRef: "Oettingen & Mayer (2002)",
  },
  {
    id: "wp-q2",
    scenario:
      "Qual exemplo abaixo é uma verdadeira Intenção de Implementação (SE-ENTÃO) no padrão Gollwitzer & Sheeran (2006)?",
    options: [
      "'Vou me esforçar mais para estudar toda semana.'",
      "'SE eu chegar da escola às 14h e bater preguiça, ENTÃO vou beber um copo d'água e fazer 10 min do exercício 1 com o celular na estante.'",
      "'Vou ter mais foco porque foco é importante.'",
    ],
    correctIndex: 1,
    explanation:
      "Um plano SE-ENTÃO vincula uma pista situacional concreta (SE...) a uma micro-ação específica (ENTÃO...), automatizando a decisão.",
    studyRef: "Gollwitzer & Sheeran (2006)",
  },
  {
    id: "wp-q3",
    scenario:
      "Você está seguindo seu plano WOOP há 12 dias, mas na quinta-feira teve um imprevisto e falhou 1 dia. O que Lally et al. (2010) comprovam?",
    options: [
      "Todo o hábito foi destruído e você voltou ao dia zero.",
      "Uma falha isolada não prejudica a curva de automatização do hábito — o segredo é retomar no dia seguinte sem culpa paralisante.",
      "Significa que o método WOOP não funciona para você.",
    ],
    correctIndex: 1,
    explanation:
      "O estudo clássico dos 66 dias mostrou que perder uma oportunidade isolada tem efeito mínimo na consolidação do hábito quando há retomada.",
    studyRef: "Lally et al. (2010)",
  },
  {
    id: "wp-q4",
    scenario:
      "Qual ajuste de ambiente aplica melhor a regra de fricção de Wood & Neal (2007) para estudar melhor?",
    options: [
      "Deixar o celular ao lado do caderno com som ligado para 'treinar autocontrole'.",
      "Aumentar a fricção da distração (celular fora do alcance) e zerar a fricção do estudo (caderno aberto na mesa).",
      "Trocar de meta toda semana para manter adrenalina.",
    ],
    correctIndex: 1,
    explanation:
      "Pessoas com hábitos consistentes não têm força de vontade infinita — elas desenham o ambiente para enfrentar menos tentações.",
    studyRef: "Wood & Neal (2007)",
  },
  {
    id: "wp-q5",
    scenario:
      "No WOOP, qual é o melhor tipo de 'Obstáculo' para escolher no passo 3?",
    options: [
      "Algo 100% fora do seu controle, como 'os professores passam muita matéria'.",
      "Seu principal obstáculo interno controlável (ex.: 'abrir vídeos curtos quando trava numa questão').",
      "Pular o obstáculo para não atrair energia negativa.",
    ],
    correctIndex: 1,
    explanation:
      "Nomear o obstáculo interno permite acoplar diretamente uma ação SE-ENTÃO sob o seu controle real.",
    studyRef: "Oettingen (2014)",
  },
];

export function evaluateWoopQuizArchetype(
  correctCount: number,
  total: number,
): WoopQuizArchetype {
  const ratio = total > 0 ? correctCount / total : 0;
  if (ratio >= 0.8) {
    return {
      title: "Arquiteto(a) de Constância WOOP",
      badge: "Engenharia Comportamental · Pilar A",
      summary:
        "Você trocou promessas vagas por ciência comportamental: combina Contraste Mental, gatilhos SE-ENTÃO e design inteligente de ambiente!",
      nextStep: "Coloque seu Cartão WOOP salvo (Aba 2) em prática hoje mesmo nas próximas 24h.",
    };
  }
  if (ratio >= 0.5) {
    return {
      title: "Construtor(a) de Hábitos em Evolução",
      badge: "Plano Ativo · Pilar A",
      summary:
        "Você já entendeu que boas intenções precisam de estrutura — refine seus gatilhos SE-ENTÃO e sua tolerância à retomada (regra dos 66 dias).",
      nextStep: "Revise os 6 Flashcards e teste os 5 dominós na Aba 1.",
    };
  }
  return {
    title: "Aprendiz de Engenharia de Hábitos",
    badge: "Primeiro Passo · Pilar A",
    summary:
      "A boa notícia: constância não é questão de 'nascer disciplinado', é design! Testar o WOOP já muda o jogo.",
    nextStep: "Use um dos presets na Aba 2 para montar seu primeiro Cartão WOOP e refaça o Quiz!",
  };
}

export const WOOP_VERIFIED_STUDIES: WoopStudyCitation[] = [
  {
    id: "oettingen-mayer-2002",
    authors: "Oettingen, G., & Mayer, D.",
    year: 2002,
    title: "The motivating function of thinking about the future: Expectations versus fantasies",
    journal: "Journal of Personality and Social Psychology, 83(5), 1198–1212",
    doi: "10.1037/0022-3514.83.5.1198",
    finding: "Fantasias positivas puras reduzem energia mobilizada e desempenho real comparado ao contraste mental.",
  },
  {
    id: "gollwitzer-sheeran-2006",
    authors: "Gollwitzer, P. M., & Sheeran, P.",
    year: 2006,
    title: "Implementation intentions and goal achievement: A meta-analysis of effects and processes",
    journal: "Advances in Experimental Social Psychology, 38, 69–119",
    doi: "10.1016/S0065-2601(06)38002-1",
    finding: "Meta-análise de 94 estudos comprovando efeito médio-alto (d = 0,65) dos planos SE-ENTÃO na execução de metas.",
  },
  {
    id: "wood-neal-2007",
    authors: "Wood, W., & Neal, D. T.",
    year: 2007,
    title: "A new look at habits and the habit-goal interface",
    journal: "Psychological Review, 114(4), 843–863",
    doi: "10.1037/0033-295X.114.4.843",
    finding: "Pistas contextuais e design de fricção no ambiente sustentam hábitos melhor do que depender só de força de vontade.",
  },
  {
    id: "lally-2010",
    authors: "Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J.",
    year: 2010,
    title: "How are habits formed: Modelling habit formation in the real world",
    journal: "European Journal of Social Psychology, 40(6), 998–1009",
    doi: "10.1002/ejsp.674",
    finding: "Automatização de hábitos leva mediana de 66 dias (18–254 dias), e 1 dia perdido não anula o progresso.",
  },
];
