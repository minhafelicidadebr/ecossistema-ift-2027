/**
 * Pure Logic Engine for LAB 01 · Museu de Ilusões & Calibrador de Realidade (Pilar M).
 *
 * Scientific anchors:
 *  - Gilbert, D. (2006) — Stumbling on Happiness (Affective Forecasting & Miswanting)
 *  - Medvec, Madey & Gilovich (1995), JPSP — Olympic Silver vs. Bronze Counterfactual Thinking
 *  - Santos, L. & Gendler, T. (2014) — Knowing Is Half the Battle? (The G.I. Joe Fallacy)
 *  - Festinger (1954) / Vogel et al. (2014) — Social Comparison & Reference-Point Shifts
 *  - Wilson & Gilbert (2005) — Impact Bias in Affective Forecasting
 */

export type OlympicMedalChoice = "GOLD" | "SILVER" | "BRONZE";

export interface OlympicPodiumSimulation {
  medal: OlympicMedalChoice;
  title: string;
  rankLabel: string;
  counterfactualFrame: string;
  emotionalIndex: number; // 0..100 predicted immediate emotional joy
  headline: string;
  studyNote: string;
  teenParallel: string;
}

export interface FeedComparisonScenario {
  id: string;
  label: string;
  referencePoint: string;
  perceivedSelfScore: number; // 0..100
  actualLifeScore: number; // constant real baseline 76
  distortionGap: number;
  diagnosis: string;
  antidote: string;
}

export interface EnvironmentalLockProtocol {
  id: string;
  step: string;
  title: string;
  whyKnowingIsNotEnough: string;
  action: string;
}

export interface IllusionFlashcard {
  id: string;
  front: string;
  category: string;
  back: string;
  scienceRef: string;
}

export interface IllusionQuizQuestion {
  id: string;
  scenario: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
  studyRef: string;
}

export interface IllusionQuizArchetype {
  title: string;
  badge: string;
  summary: string;
  nextStep: string;
}

export interface IllusionStudyCitation {
  id: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  doi?: string;
  finding: string;
}

export function simulateOlympicCounterfactual(
  medal: OlympicMedalChoice,
  reframingActive: boolean,
): OlympicPodiumSimulation {
  if (medal === "GOLD") {
    return {
      medal,
      title: "Medalha de Ouro (1º Lugar)",
      rankLabel: "Topo do Pódio",
      counterfactualFrame: "Pensamento contrafactual: 'Eu cheguei ao auge do que treinei!'",
      emotionalIndex: 96,
      headline: "Euforia plena — referência alinhada com o objetivo máximo",
      studyNote:
        "Medvec, Madey & Gilovich (1995) analisaram expressões faciais reais de medalhistas olímpicos em Barcelona 1992 e confirmaram que o ouro gera alto afeto positivo imediato.",
      teenParallel:
        "É como tirar 10 na prova mais difícil do trimestre — o ponto de referência é o sucesso alcançado.",
    };
  }

  if (medal === "SILVER") {
    const score = reframingActive ? 81 : 54;
    return {
      medal,
      title: "Medalha de Prata (2º Lugar)",
      rankLabel: "O Paradoxo do 'Quase'",
      counterfactualFrame: reframingActive
        ? "Recalibração ativa: 'Sou o 2º melhor do mundo inteiro entre milhares de atletas!'"
        : "Contrafactual para CIMA (Upward): 'Por um centésimo eu perdi o ouro...'",
      emotionalIndex: score,
      headline: reframingActive
        ? "Ponto de referência recalibrado: orgulho real recupera +27 pts de bem-estar!"
        : "Mais objetivo que o bronze, mas menos feliz no pódio!",
      studyNote:
        "No estudo clássico de Medvec et al. (1995, JPSP), juízes cegos classificaram medalhistas de prata como visivelmente menos felizes que os de bronze, pois comparavam-se para cima ('quase fui ouro').",
      teenParallel:
        "Tirar 9,5 e ficar chateado por não ter tirado 10 — enquanto esquece todo o aprendizado real da matéria.",
    };
  }

  // BRONZE
  const score = reframingActive ? 91 : 86;
  return {
    medal,
    title: "Medalha de Bronze (3º Lugar)",
    rankLabel: "A Alegria do Pódio",
    counterfactualFrame: reframingActive
      ? "Duplo ganho: gratidão pelo pódio + reconhecimento do próprio esforço diário."
      : "Contrafactual para BAIXO (Downward): 'Ufa! Quase fiquei em 4º sem medalha nenhuma!'",
    emotionalIndex: score,
    headline: "Sorriso genuíno — o cérebro celebra o que conquistou em vez do que faltou",
    studyNote:
      "Medvec et al. (1995) mostraram que atletas de bronze tendem a comparar-se para baixo (com o 4º lugar sem medalha), gerando emoção positiva muito mais alta do que o 2º colocado.",
    teenParallel:
      "Quando você celebra passar bem numa apresentação que antes dava medo, em vez de se comparar ao colega mais experiente.",
  };
}

export const FEED_CURATION_SCENARIOS: FeedComparisonScenario[] = [
  {
    id: "hyper_filtered",
    label: "Feed Hiper-Filtrado (Destaque de 1%)",
    referencePoint: "Rotinas editadas, corpos filtrados e notas perfeitas 24h",
    perceivedSelfScore: 44,
    actualLifeScore: 76,
    distortionGap: -32,
    diagnosis:
      "Ponto de referência deslocado para cima: sua vida real (76/100) parece pequena só porque o 'entorno visual' do feed é artificialmente gigante — exatamente como na Ilusão de Ebbinghaus!",
    antidote:
      "Silencie 5 contas que ativam comparação vazia e siga criadores que mostram bastidores reais e processo.",
  },
  {
    id: "mixed_feed",
    label: "Feed Misto (Sem Filtro Consciente)",
    referencePoint: "Mistura de amigos reais com anúncios aspiracionais e cortes editados",
    perceivedSelfScore: 61,
    actualLifeScore: 76,
    distortionGap: -15,
    diagnosis:
      "Oscilação perceptiva moderada: mesmo sabendo racionalmente que redes sociais são editadas (Falácia G.I. Joe), o cérebro automático continua recalibrando sua autoestima pelo que vê.",
    antidote:
      "Aplique a regra do 'Por que estou abrindo o app agora?' antes de rolar o feed no intervalo.",
  },
  {
    id: "curated_reality",
    label: "Feed Curado + Vida Offline Presente",
    referencePoint: "Amigos reais, aprendizado, humor leve e tempo sem tela no bairro/escola",
    perceivedSelfScore: 79,
    actualLifeScore: 76,
    distortionGap: 3,
    diagnosis:
      "Realidade calibrada! Quando você muda o ambiente de estímulos (em vez de confiar só na força de vontade), seu termômetro interno volta a medir o que realmente importa.",
    antidote:
      "Mantenha a trava ambiental: celular fora do alcance nos primeiros 30 min do dia e antes de dormir.",
  },
];

export function evaluateFeedComparison(
  scenarioId: string,
  activeLocksCount: number,
): {
  scenario: FeedComparisonScenario;
  calibratedPerceivedScore: number;
  residualDistortion: number;
  gijoeWarning: string;
} {
  const scenario =
    FEED_CURATION_SCENARIOS.find((s) => s.id === scenarioId) ?? FEED_CURATION_SCENARIOS[0];
  const lockBonus = Math.min(3, Math.max(0, activeLocksCount)) * 9;
  const calibratedPerceivedScore = Math.min(92, scenario.perceivedSelfScore + lockBonus);
  const residualDistortion = calibratedPerceivedScore - scenario.actualLifeScore;

  let gijoeWarning =
    "Apenas SABER que o feed é ilusão não corrige o viés (Falácia G.I. Joe · Santos & Gendler, 2014). Ative travas no ambiente!";
  if (activeLocksCount >= 2) {
    gijoeWarning =
      "Excelente! Você saiu da Falácia G.I. Joe: mudou o ambiente de exposição em vez de lutar só com força de vontade.";
  } else if (activeLocksCount === 1) {
    gijoeWarning =
      "Bom começo! 1 trava já alivia o ponto de referência — adicione mais travas para blindar sua percepção.";
  }

  return {
    scenario,
    calibratedPerceivedScore,
    residualDistortion,
    gijoeWarning,
  };
}

export const THREE_ENVIRONMENTAL_LOCKS: EnvironmentalLockProtocol[] = [
  {
    id: "lock-unfollow",
    step: "Trava 01",
    title: "Curadoria do Entorno Visual (Anti-Ebbinghaus)",
    whyKnowingIsNotEnough:
      "Mesmo sabendo que os círculos de Ebbinghaus são iguais, seus olhos continuam vendo diferente enquanto os círculos gigantes estão lá.",
    action: "Silencie ou deixe de seguir perfis que só mostram ostentação sem processo real.",
  },
  {
    id: "lock-grayscale",
    step: "Trava 02",
    title: "Fricção na Tela & Limite de Notificações",
    whyKnowingIsNotEnough:
      "Seu cérebro automático abre o feed no piloto antes de o córtex pré-frontal lembrar que era só 5 minutinhos.",
    action: "Tire apps de rolagem infinita da 1ª tela e desative alertas não-humanos.",
  },
  {
    id: "lock-compare-self",
    step: "Trava 03",
    title: "Régua Interna (Você vs. Você de 30 dias atrás)",
    whyKnowingIsNotEnough:
      "Comparação social lateral/ascendente rouba alegria mesmo quando você está evoluindo muito.",
    action: "Anote 1 habilidade ou hábito seu que está melhor hoje do que no mês passado.",
  },
];

export const ILLUSION_FLASHCARDS: IllusionFlashcard[] = [
  {
    id: "il-fc-1",
    category: "Previsão Afetiva",
    front: "O que é 'Miswanting' (desejar errado) na Ciência da Felicidade?",
    back: "É o erro sistemático de prever que certas conquistas externas (fama, objeto caro, nota perfeita isolada) vão nos deixar felizes por muito mais tempo e intensidade do que realmente deixam.",
    scienceRef: "Gilbert & Wilson (2000); Gilbert (2006)",
  },
  {
    id: "il-fc-2",
    category: "Ilusão Óptica & Social",
    front: "Por que a Ilusão de Ebbinghaus explica a tristeza após rolar o feed?",
    back: "Porque o cérebro não julga em valores absolutos — ele julga por pontos de referência. Ao cercar sua vida real de recortes extremos de luxo e perfeição, o que você já tem parece menor.",
    scienceRef: "Vogel et al. (2014); Festinger (1954)",
  },
  {
    id: "il-fc-3",
    category: "Pódio Olímpico",
    front: "Por que medalhistas de bronze sorriem mais que os de prata?",
    back: "Pelo pensamento contrafactual: quem ganha prata pensa 'quase fui ouro' (comparação para cima); quem ganha bronze pensa 'quase fiquei sem medalha' (comparação para baixo).",
    scienceRef: "Medvec, Madey & Gilovich (1995, JPSP)",
  },
  {
    id: "il-fc-4",
    category: "Falácia G.I. Joe",
    front: "Por que apenas SABER sobre um viés cognitivo não basta para vencê-lo?",
    back: "Porque nossos vieses operam em sistemas rápidos e automáticos (como ilusões ópticas). Conhecimento é só 10% — mudar hábitos e o ambiente é o que recalibra a mente.",
    scienceRef: "Santos & Gendler (2014)",
  },
  {
    id: "il-fc-5",
    category: "Viés de Impacto",
    front: "O que é o 'Impact Bias' (Viés de Impacto) ao prever o futuro?",
    back: "Tendemos a superestimar tanto a duração quanto a intensidade emocional de eventos futuros — tanto os muito bons quanto os frustrantes — porque esquecemos nossa capacidade de adaptação.",
    scienceRef: "Wilson & Gilbert (2005)",
  },
  {
    id: "il-fc-6",
    category: "Nuance PAA v2.0",
    front: "Desejar melhorar de vida ou ter conforto financeiro é 'miswanting'?",
    back: "Não! A ciência mostra que segurança material, saúde e dignidade importam de verdade (Killingsworth et al., 2023). O erro está em achar que status infinito substitui vínculos e propósito.",
    scienceRef: "Killingsworth, Kahneman & Mellers (2023, PNAS)",
  },
];

export const ILLUSION_QUIZ_QUESTIONS: IllusionQuizQuestion[] = [
  {
    id: "il-q1",
    scenario:
      "Você tirou 9,0 numa prova super difícil, mas ficou mal ao ver que 2 colegas tiraram 10. Qual fenômeno de Medvec et al. (1995) acabou de acontecer?",
    options: [
      "Efeito Medalhista de Prata: comparação contrafactual para cima distorcendo uma grande conquista.",
      "Falta de inteligência emocional permanente que não pode ser treinada.",
      "Adaptação hedônica reversa causada por excesso de estudo.",
    ],
    correctIndex: 0,
    explanation:
      "Assim como o 2º colocado olímpico foca no 'quase ouro', focar só no ponto que faltou apaga o valor real do 9,0.",
    studyRef: "Medvec, Madey & Gilovich (1995)",
  },
  {
    id: "il-q2",
    scenario:
      "Um amigo diz: 'Eu já sei que Instagram é tudo filtro, então não me afeta mais!' O que Santos & Gendler (2014) respondem?",
    options: [
      "Ele está certo: depois que você entende o filtro, o cérebro fica 100% imune.",
      "É a Falácia G.I. Joe: saber conscientemente não desliga o recalibramento automático do cérebro sem mudança de hábito/ambiente.",
      "Redes sociais só afetam crianças menores de 10 anos.",
    ],
    correctIndex: 1,
    explanation:
      "Mesmo sabendo que as linhas de Müller-Lyer têm o mesmo tamanho, continuamos vendo diferentes. É preciso alterar o estímulo no ambiente.",
    studyRef: "Santos & Gendler (2014)",
  },
  {
    id: "il-q3",
    scenario:
      "Você acredita que comprar o tênis mais caro da moda vai te deixar super feliz o semestre inteiro. Qual viés está atuando?",
    options: [
      "Viés de Impacto + Miswanting: superestimar a duração da alegria de um bem externo.",
      "Efeito Protégé: aprender ensinando os outros.",
      "Fluxo (Flow): desafio alto equilibrado com habilidade.",
    ],
    correctIndex: 0,
    explanation:
      "Wilson & Gilbert (2005) mostraram que superestimamos quanto tempo bens materiais sustentam nosso humor após a novidade passar.",
    studyRef: "Wilson & Gilbert (2005)",
  },
  {
    id: "il-q4",
    scenario:
      "Qual estratégia muda de verdade o ponto de referência (como remover os círculos gigantes em Ebbinghaus)?",
    options: [
      "Repetir na frente do espelho 'não vou me comparar' enquanto continua seguindo 100 perfis de ostentação.",
      "Curar o feed para perfis reais, reduzir notificações e comparar seu progresso consigo mesmo de 1 mês atrás.",
      "Desistir de ter metas pessoais para nunca se frustrar.",
    ],
    correctIndex: 1,
    explanation:
      "Alterar os estímulos de referência no ambiente corrige a percepção de forma muito mais eficaz do que apenas tentar ignorá-los.",
    studyRef: "Santos & Gendler (2014); Vogel et al. (2014)",
  },
  {
    id: "il-q5",
    scenario:
      "Com rigor científico (PAA v2.0), qual frase sobre dinheiro, metas e miswanting está correta?",
    options: [
      "Dinheiro e estabilidade nunca importam para o bem-estar.",
      "Segurança básica e dignidade importam muito, mas depois delas o 'miswanting' nos faz superestimar status e subestimar tempo, saúde e vínculos.",
      "Basta pensar positivo que todas as ilusões cognitivas desaparecem na hora.",
    ],
    correctIndex: 1,
    explanation:
      "A ciência contemporânea (Killingsworth et al., 2023) rejeita simplificações: necessidades reais importam, mas status puro entrega muito menos felicidade do que nossa mente prevê.",
    studyRef: "Killingsworth et al. (2023, PNAS)",
  },
];

export function evaluateIllusionQuizArchetype(
  correctCount: number,
  total: number,
): IllusionQuizArchetype {
  const ratio = total > 0 ? correctCount / total : 0;
  if (ratio >= 0.8) {
    return {
      title: "Detector(a) de Ilusões Nível Cinema",
      badge: "Olhar Calibrado · Pilar M",
      summary:
        "Você enxerga por trás das lentes distorcidas do cérebro: identifica contrafactuais, desmonta a Falácia G.I. Joe e usa travas ambientais inteligentes.",
      nextStep: "Compartilhe a Ilusão de Ebbinghaus + Pódio Olímpico com um colega hoje!",
    };
  }
  if (ratio >= 0.5) {
    return {
      title: "Calibrador(a) de Realidade em Evolução",
      badge: "Percepção Ativa · Pilar M",
      summary:
        "Você já flagra vários truques do cérebro, mas alguns vieses automáticos ainda tentam enganar sua previsão de felicidade.",
      nextStep: "Revise os 6 Flashcards e ative pelo menos 2 das 3 Travas Ambientais esta semana.",
    };
  }
  return {
    title: "Explorador(a) do Museu da Mente",
    badge: "Despertar Crítico · Pilar M",
    summary:
      "Nosso cérebro evoluiu para cair nessas ilusões — reconhecer que elas existem já é o primeiro grande passo da neuroaprendizagem!",
    nextStep: "Teste novamente o Pódio Olímpico (Prata vs. Bronze) e refaça o Quiz para fixar.",
  };
}

export const ILLUSION_VERIFIED_STUDIES: IllusionStudyCitation[] = [
  {
    id: "medvec-1995",
    authors: "Medvec, V. H., Madey, S. F., & Gilovich, T.",
    year: 1995,
    title: "When less is more: Counterfactual thinking and satisfaction among Olympic medalists",
    journal: "Journal of Personality and Social Psychology, 69(4), 603–610",
    doi: "10.1037/0022-3514.69.4.603",
    finding: "Medalhistas de bronze demonstram mais felicidade imediata que os de prata devido à direção da comparação contrafactual.",
  },
  {
    id: "wilson-gilbert-2005",
    authors: "Wilson, T. D., & Gilbert, D. T.",
    year: 2005,
    title: "Affective forecasting: Knowing what to want",
    journal: "Current Directions in Psychological Science, 14(3), 131–134",
    doi: "10.1111/j.0963-7214.2005.00355.x",
    finding: "Documenta o Viés de Impacto e o miswanting na previsão de quanto eventos futuros alterarão nosso bem-estar.",
  },
  {
    id: "santos-gendler-2014",
    authors: "Santos, L. R., & Gendler, T. S.",
    year: 2014,
    title: "Knowing is half the battle? Edge.org / Yale Cognitive Science Essay on the G.I. Joe Fallacy",
    journal: "Edge Annual Question / Yale University",
    finding: "Demonstra por que apenas conhecer um viés não basta para superá-lo sem mudança de hábito e contexto.",
  },
  {
    id: "vogel-2014",
    authors: "Vogel, E. A., Rose, J. P., Roberts, L. R., & Eckles, K.",
    year: 2014,
    title: "Social comparison, social media, and self-esteem",
    journal: "Psychology of Popular Media Culture, 3(4), 206–222",
    doi: "10.1037/ppm0000047",
    finding: "Exposição frequente a perfis idealizados em redes sociais desloca o ponto de referência e reduz a autoavaliação momentânea.",
  },
];
