export type ConfidenceLevel = "guess" | "unsure" | "certain";

export interface MetacognitiveEvaluation {
  label: string;
  insight: string;
  isHypercorrection: boolean;
}

export interface NeuroPredictionChallenge {
  prompt: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultGuess: number;
  actualValue: number;
  actualLabel: string;
  studyRef: string;
  whyBrainMisses: string;
}

export interface DualCodingNode {
  id: "trigger" | "mechanism" | "trap" | "countermeasure";
  stepLabel: string;
  title: string;
  shortGraphicLabel: string;
  explanation: string;
  accent: "teal" | "amber" | "rose" | "emerald";
}

export interface FeynmanBuilderConfig {
  targetAudience: string;
  promptQuestion: string;
  starterChips: string[];
  conceptKeywords: string[];
  modelAnswer: string;
}

export interface MythBusterItem {
  id: string;
  statement: string;
  isMyth: boolean;
  verdictTitle: string;
  refutation: string;
  studyRef: string;
}

export interface SpacedReviewCheckpoint {
  id: "d1" | "d3" | "d7";
  dayOffset: number;
  label: string;
  durationLabel: string;
  microPrompt: string;
}

export interface IfThenBridgeConfig {
  triggers: string[];
  actions: string[];
  scienceNote: string;
}

export interface ArticleNeuroPack {
  articleId: string;
  prediction: NeuroPredictionChallenge;
  dualCodingNodes: DualCodingNode[];
  feynman: FeynmanBuilderConfig;
  myths: MythBusterItem[];
  spacedReviews: SpacedReviewCheckpoint[];
  ifThenBridge: IfThenBridgeConfig;
}

export interface PredictionResult {
  guess: number;
  actual: number;
  absoluteDelta: number;
  relativeAccuracy: number;
  verdictTitle: string;
  encodingNote: string;
}

export interface FeynmanEvaluation {
  wordCount: number;
  hasSimpleLength: boolean;
  hasScientificConcept: boolean;
  hasPracticalCue: boolean;
  scorePercent: number;
  feedback: string;
}

export interface SpacedCurvePoint {
  day: number;
  label: string;
  baselineRetention: number;
  spacedRetention: number;
}

export interface SpacedCurveResult {
  points: SpacedCurvePoint[];
  day30Baseline: number;
  day30Spaced: number;
  gainPercent: number;
}

export function evaluateMetacognitiveCalibration(
  confidence: ConfidenceLevel,
  isCorrect: boolean,
): MetacognitiveEvaluation {
  if (isCorrect && confidence === "certain") {
    return {
      label: "Calibração de Mestre",
      insight:
        "Sua confiança bateu com a evidência científica — sinal de memória sólida e bem calibrada.",
      isHypercorrection: false,
    };
  }
  if (isCorrect && confidence !== "certain") {
    return {
      label: "Intuição Certeira",
      insight:
        "Você acertou mesmo com cautela! Revisar essa lógica uma vez amanhã transforma o acerto em domínio permanente.",
      isHypercorrection: false,
    };
  }
  if (!isCorrect && confidence === "certain") {
    return {
      label: "Efeito Hipercorreção Ativado",
      insight:
        "Butterfield & Metcalfe (2001) descobriram que errar algo em que tínhamos certeza gera o maior pico de correção na memória de longo prazo. Esse erro vale ouro!",
      isHypercorrection: true,
    };
  }
  return {
    label: "Zona de Descoberta",
    insight:
      "Reconhecer que ainda havia dúvida é excelente metacognição: seu cérebro já estava aberto para atualizar o modelo mental.",
    isHypercorrection: false,
  };
}

export function evaluatePredictionError(
  pack: NeuroPredictionChallenge,
  guess: number,
): PredictionResult {
  const clampedGuess = Math.max(pack.min, Math.min(pack.max, guess));
  const absoluteDelta = Math.round(Math.abs(clampedGuess - pack.actualValue) * 10) / 10;
  const span = Math.max(1, pack.max - pack.min);
  const relativeAccuracy = Math.max(0, Math.round((1 - absoluteDelta / span) * 100));

  if (relativeAccuracy >= 85) {
    return {
      guess: clampedGuess,
      actual: pack.actualValue,
      absoluteDelta,
      relativeAccuracy,
      verdictTitle: "Intuição Científica Afiada",
      encodingNote:
        "Você chegou muito perto do dado real! Comparar sua estimativa com o estudo consolida o número na memória episódica (Richland et al., 2009).",
    };
  }

  return {
    guess: clampedGuess,
    actual: pack.actualValue,
    absoluteDelta,
    relativeAccuracy,
    verdictTitle: "Sinal de Surpresa Cognitiva (Erro Produtivo)",
    encodingNote:
      "O desvio entre sua intuição e o estudo cria um 'erro de predição' dopaminérgico — é exatamente esse choque suave que faz o cérebro gravar o aprendizado por meses.",
  };
}

const PRACTICAL_CUES = [
  "paus",
  "respir",
  "amig",
  "convers",
  "sabore",
  "savor",
  "experi",
  "se ",
  "então",
  "entao",
  "pratic",
  "mensag",
  "corpo",
  "reset",
  "48h",
  "foco",
  "plano",
  "obst",
  "víncul",
  "vincul",
  "gentil",
  "compara",
  "gratid",
  "hábit",
  "habit",
];

export function evaluateFeynmanDraft(
  draft: string,
  conceptKeywords: string[],
): FeynmanEvaluation {
  const normalized = draft
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const words = normalized.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const hasSimpleLength = wordCount >= 8 && wordCount <= 55;

  const hasScientificConcept = conceptKeywords.some((kw) => {
    const cleanKw = kw
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return normalized.includes(cleanKw);
  });

  const hasPracticalCue = PRACTICAL_CUES.some((cue) => {
    const cleanCue = cue
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return normalized.includes(cleanCue);
  });

  const checksPassed = [hasSimpleLength, hasScientificConcept, hasPracticalCue].filter(Boolean).length;
  const scorePercent = Math.round((checksPassed / 3) * 100);

  let feedback =
    "Escreva ou combine os blocos acima para explicar a ideia com suas próprias palavras (mínimo de 8 palavras).";
  if (checksPassed === 3) {
    feedback =
      "Explicação nível Feynman! Clara, conectada ao mecanismo científico e com aplicação real (Efeito Geração · Slamecka & Graf, 1978).";
  } else if (wordCount > 0 && checksPassed === 2) {
    feedback = !hasPracticalCue
      ? "Quase lá! Adicione 1 micro-ação prática (ex.: pausar, conversar, saborear ou montar um plano) para fechar o ciclo."
      : !hasScientificConcept
        ? "Boa clareza! Conecte sua frase ao conceito-chave do estudo para fortalecer a memória semântica."
        : "Ótima ideia! Deixe a frase entre 8 e 55 palavras para ficar fácil de explicar a um amigo.";
  } else if (wordCount > 0) {
    feedback =
      "Continue lapidando: use palavras do dia a dia, cite o porquê científico e diga o que fazer na prática.";
  }

  return {
    wordCount,
    hasSimpleLength,
    hasScientificConcept,
    hasPracticalCue,
    scorePercent,
    feedback,
  };
}

export function computeSpacedRetentionCurve(
  activeReviewIds: Array<"d1" | "d3" | "d7">,
): SpacedCurveResult {
  const hasD1 = activeReviewIds.includes("d1");
  const hasD3 = activeReviewIds.includes("d3");
  const hasD7 = activeReviewIds.includes("d7");

  const baselineValues = [100, 58, 41, 31, 25, 21];
  const days = [
    { day: 0, label: "Hoje" },
    { day: 1, label: "Dia 1" },
    { day: 3, label: "Dia 3" },
    { day: 7, label: "Dia 7" },
    { day: 14, label: "Dia 14" },
    { day: 30, label: "Dia 30" },
  ];

  // Ebbinghaus / Cepeda et al. (2006) spaced retrieval boosts retention decay slope
  const spacedValues = [
    100,
    hasD1 ? 92 : 58,
    hasD3 ? (hasD1 ? 90 : 76) : hasD1 ? 68 : 41,
    hasD7 ? (hasD1 && hasD3 ? 91 : 78) : hasD3 ? 66 : hasD1 ? 52 : 31,
    hasD7 ? (hasD1 && hasD3 ? 88 : 72) : hasD3 ? 54 : hasD1 ? 41 : 25,
    hasD7 ? (hasD1 && hasD3 ? 86 : 66) : hasD3 ? 46 : hasD1 ? 34 : 21,
  ];

  const points: SpacedCurvePoint[] = days.map((d, idx) => ({
    day: d.day,
    label: d.label,
    baselineRetention: baselineValues[idx],
    spacedRetention: spacedValues[idx],
  }));

  const day30Baseline = baselineValues[baselineValues.length - 1];
  const day30Spaced = spacedValues[spacedValues.length - 1];

  return {
    points,
    day30Baseline,
    day30Spaced,
    gainPercent: day30Spaced - day30Baseline,
  };
}

export const ARTICLE_NEURO_PACKS: Record<string, ArticleNeuroPack> = {
  "hedonic-treadmill-savoring": {
    articleId: "hedonic-treadmill-savoring",
    prediction: {
      prompt:
        "No experimento do chocolate de Quoidbach & Dunn (2013), qual foi o aumento aproximado no prazer de quem fez uma pausa de 1 semana comparado a quem comeu todo dia?",
      unit: "%",
      min: 0,
      max: 60,
      step: 5,
      defaultGuess: 15,
      actualValue: 35,
      actualLabel: "~35% mais prazer percebido após pausa temporária",
      studyRef: "Quoidbach & Dunn (2013), Social Psychological and Personality Science",
      whyBrainMisses:
        "Nossa intuição acha que 'quanto mais acesso ininterrupto, mais prazer'. Mas receptores neurais se acostumam à abundância — a pausa curta devolve o contraste sensorial.",
    },
    dualCodingNodes: [
      {
        id: "trigger",
        stepLabel: "01 · Gatilho",
        title: "Novidade & Desejo",
        shortGraphicLabel: "Novo estímulo",
        explanation:
          "Ao comprar um gadget ou receber curtidas, a dopamina dispara na expectativa — criando a ilusão de que o pico vai durar meses.",
        accent: "amber",
      },
      {
        id: "mechanism",
        stepLabel: "02 · Cérebro",
        title: "Adaptação Hedônica",
        shortGraphicLabel: "Linha de base",
        explanation:
          "Em semanas, o cérebro rebaixa o novo item a 'cenário normal' para economizar energia de atenção (Brickman & Campbell, 1971).",
        accent: "teal",
      },
      {
        id: "trap",
        stepLabel: "03 · Armadilha",
        title: "Escalada de Comparação",
        shortGraphicLabel: "Sempre falta algo",
        explanation:
          "Bens materiais convidam comparação imediata ('o do outro é mais novo'), acelerando a esteira sem elevar o bem-estar real.",
        accent: "rose",
      },
      {
        id: "countermeasure",
        stepLabel: "04 · Freio",
        title: "Experiências + Savoring + Reset",
        shortGraphicLabel: "Prazer sustentável",
        explanation:
          "Investir em vivências compartilhadas, saborear 3 detalhes sensoriais e fazer pausas de 48h reacende o prazer de forma duradoura.",
        accent: "emerald",
      },
    ],
    feynman: {
      targetAudience: "um amigo de 14 anos que acha que trocar de celular vai resolver o tédio",
      promptQuestion:
        "Como você explicaria a Esteira Hedônica e como freá-la em uma frase simples?",
      starterChips: [
        "Nosso cérebro se acostuma rápido com coisas novas (adaptação hedônica),",
        "por isso o celular novo perde a graça em semanas,",
        "mas experiências com amigos, savoring e pausas de 48h mantêm a alegria viva.",
      ],
      conceptKeywords: ["esteira", "adapta", "experi", "savor", "contraste", "pausa", "acostum"],
      modelAnswer:
        "Seu cérebro se acostuma rápido com qualquer objeto novo por causa da adaptação hedônica, então em vez de correr atrás da próxima compra, vale criar experiências com amigos e saborear os detalhes.",
    },
    myths: [
      {
        id: "hed-m1",
        statement: "Quanto mais caro for um objeto, mais tempo o cérebro leva para se acostumar a ele.",
        isMyth: true,
        verdictTitle: "Mito — O preço não trava a adaptação",
        refutation:
          "Estudos de Van Boven & Gilovich (2003) mostram que a adaptação hedônica depende do tipo de estímulo (objeto estático vs. experiência dinâmica), não da etiqueta de preço.",
        studyRef: "Van Boven & Gilovich (2003), JPSP",
      },
      {
        id: "hed-m2",
        statement: "A espera por uma viagem ou evento com amigos costuma ser mais prazerosa do que esperar um pacote chegar.",
        isMyth: false,
        verdictTitle: "Verdade — Antecipação Experiencial",
        refutation:
          "Kumar, Killingsworth & Gilovich (2014) comprovaram em 4 estudos que esperar experiências gera mais empolgação positiva e menos impaciência do que esperar bens materiais.",
        studyRef: "Kumar et al. (2014), Psychological Science",
      },
      {
        id: "hed-m3",
        statement: "A adaptação hedônica é um defeito do cérebro humano que só atrapalha a vida.",
        isMyth: true,
        verdictTitle: "Mito — Ela também nos protege nas perdas",
        refutation:
          "A mesma adaptação que faz o celular perder a graça é o mecanismo que nos ajuda a recuperar o equilíbrio emocional após frustrações e dias difíceis (Nuance PAA v2.0).",
        studyRef: "Sheldon & Lyubomirsky (2012), Modelo HAP",
      },
    ],
    spacedReviews: [
      {
        id: "d1",
        dayOffset: 1,
        label: "Amanhã",
        durationLabel: "30 seg",
        microPrompt: "Observe 1 coisa que você usa todo dia sem notar e nomeie 2 detalhes bons dela (Savoring).",
      },
      {
        id: "d3",
        dayOffset: 3,
        label: "Em 3 dias",
        durationLabel: "1 min",
        microPrompt: "Antes de desejar comprar algo por impulso, pergunte: 'Como vou me sentir com isso na Semana 8?'",
      },
      {
        id: "d7",
        dayOffset: 7,
        label: "Em 7 dias",
        durationLabel: "Reset 48h",
        microPrompt: "Teste 1 pequena pausa de 48h de um prazer automático (série, doce ou rede) e observe o retorno.",
      },
    ],
    ifThenBridge: {
      triggers: [
        "eu sentir vontade de comprar algo só porque está no hype das redes",
        "eu estiver com amigos e puxar o celular no piloto automático",
        "um hábito legal da minha semana começar a parecer sem graça",
      ],
      actions: [
        "vou guardar o celular por 15 minutos e fazer Savoring de 3 detalhes do momento",
        "vou aplicar a regra das 48h de pausa de contraste antes de decidir",
        "vou investir o tempo em uma experiência compartilhada em vez de rolar o feed",
      ],
      scienceNote:
        "Intenções SE-ENTÃO (Gollwitzer & Sheeran, 2006) criam um atalho automático entre o gatilho do ambiente e o freio anti-esteira.",
    },
  },

  "harvard-85-years-life-sim": {
    articleId: "harvard-85-years-life-sim",
    prediction: {
      prompt:
        "Na metanálise global de Holt-Lunstad et al. (2010, 308.849 pessoas), vínculos sociais fortes aumentaram a probabilidade de sobrevida em aproximadamente quanto?",
      unit: "%",
      min: 5,
      max: 80,
      step: 5,
      defaultGuess: 20,
      actualValue: 50,
      actualLabel: "+50% maior probabilidade de sobrevida (efeito comparável a parar de fumar)",
      studyRef: "Holt-Lunstad, Smith & Layton (2010), PLOS Medicine",
      whyBrainMisses:
        "A maioria dos jovens subestima o peso biológico das relações e acha que saúde é só dieta ou exames. Na prática, vínculos seguros regulam cortisol, inflamação e pressão arterial.",
    },
    dualCodingNodes: [
      {
        id: "trigger",
        stepLabel: "01 · Estresse",
        title: "Sobrecarga Cotidiana",
        shortGraphicLabel: "Cortisol alto",
        explanation:
          "Provas, pressão profissional e conflitos ativam o sistema de estresse — o corpo fica em estado de alerta prolongado.",
        accent: "amber",
      },
      {
        id: "mechanism",
        stepLabel: "02 · Regulação",
        title: "Co-Regulação Social",
        shortGraphicLabel: "Segurança neural",
        explanation:
          "Ter com quem contar às 3h da manhã envia um sinal biológico de segurança que desacelera o estresse crônico e protege a memória.",
        accent: "teal",
      },
      {
        id: "trap",
        stepLabel: "03 · Armadilha",
        title: "Atrofia por Piloto Automático",
        shortGraphicLabel: "Isolamento silencioso",
        explanation:
          "Adiar encontros 'para quando sobrar tempo' enfraquece a Aptidão Social — solidão crônica eleva o risco de saúde em +26%.",
        accent: "rose",
      },
      {
        id: "countermeasure",
        stepLabel: "04 · Treino",
        title: "Aptidão Social + WISER",
        shortGraphicLabel: "Micro-investimentos",
        explanation:
          "Pequenos gestos frequentes (mensagem de 60s, escuta ativa, reparo WISER em conflitos) mantêm vínculos vivos por décadas.",
        accent: "emerald",
      },
    ],
    feynman: {
      targetAudience: "um colega que diz que só vai cuidar das amizades depois de ficar rico",
      promptQuestion:
        "Como você resumiria os 85 anos do Estudo de Harvard em uma frase impossível de esquecer?",
      starterChips: [
        "Em 85 anos acompanhando vidas reais, Harvard mostrou que vínculos seguros protegem corpo e memória,",
        "mais até do que colesterol ou fama,",
        "por isso vale treinar Aptidão Social com pequenos gestos hoje mesmo.",
      ],
      conceptKeywords: ["víncul", "vincul", "relaç", "relac", "amiz", "aptid", "solid", "harvard", "saúde", "saude"],
      modelAnswer:
        "O Estudo de Harvard provou em 85 anos que relacionamentos calorosos protegem o cérebro e a saúde mais do que fama ou colesterol — e precisam ser treinados toda semana como um músculo.",
    },
    myths: [
      {
        id: "harv-m1",
        statement: "Para ter os benefícios do Estudo de Harvard, você precisa ser extrovertido e ter dezenas de amigos.",
        isMyth: true,
        verdictTitle: "Mito — Qualidade vence quantidade",
        refutation:
          "Waldinger & Schulz (2023) mostram que introvertidos com 2 ou 3 vínculos realmente confiáveis têm a mesma proteção de saúde que pessoas super sociáveis.",
        studyRef: "Waldinger & Schulz (2023), The Good Life",
      },
      {
        id: "harv-m2",
        statement: "A satisfação nos relacionamentos aos 50 anos previu melhor a saúde aos 80 do que os níveis de colesterol.",
        isMyth: false,
        verdictTitle: "Verdade — Achado clássico de Harvard",
        refutation:
          "Entre os participantes acompanhados por décadas, estar satisfeito nos vínculos na meia-idade foi o preditor mais robusto de envelhecimento saudável aos 80 anos.",
        studyRef: "Harvard Study of Adult Development",
      },
      {
        id: "harv-m3",
        statement: "Relacionamentos saudáveis são aqueles em que as pessoas nunca brigam ou discordam.",
        isMyth: true,
        verdictTitle: "Mito — O segredo está na confiança e no reparo",
        refutation:
          "Mesmo casais e amigos de 80 anos super saudáveis discutiam no dia a dia; o fator protetor era saber que podiam contar um com o outro e reparar atritos (Protocolo WISER).",
        studyRef: "Waldinger & Schulz (2023), Modelo WISER",
      },
    ],
    spacedReviews: [
      {
        id: "d1",
        dayOffset: 1,
        label: "Amanhã",
        durationLabel: "60 seg",
        microPrompt: "Envie 1 mensagem genuína de 60 segundos para alguém da sua Matriz 3h da Manhã.",
      },
      {
        id: "d3",
        dayOffset: 3,
        label: "Em 3 dias",
        durationLabel: "1 min",
        microPrompt: "Em um momento de atrito, pratique o 'W' (Watch — pausar 3s) do Protocolo WISER antes de responder.",
      },
      {
        id: "d7",
        dayOffset: 7,
        label: "Em 7 dias",
        durationLabel: "Encontro real",
        microPrompt: "Troque 15 minutos de tela por uma conversa olho no olho (sem notificações) com amigo ou familiar.",
      },
    ],
    ifThenBridge: {
      triggers: [
        "eu pensar em cancelar um encontro presencial só por preguiça de sair",
        "surgir um mal-entendido com um amigo ou familiar no WhatsApp",
        "eu perceber que faz semanas que não falo com alguém importante",
      ],
      actions: [
        "vou aplicar o W-I-S-E-R: pausar 3 segundos e perguntar o que o outro está sentindo",
        "vou mandar uma mensagem de 60 segundos lembrando uma memória boa juntos",
        "vou confirmar 20 minutos presenciais de qualidade, sem celular na mesa",
      ],
      scienceNote:
        "Aptidão Social não depende de grandes eventos: micro-planos SE-ENTÃO transformam intenções afetivas em constância.",
    },
  },

  "cognitive-illusions-miswanting": {
    articleId: "cognitive-illusions-miswanting",
    prediction: {
      prompt:
        "Na análise de medalhistas olímpicos de Medvec, Madey & Gilovich (1995), quem demonstrou expressões faciais mais felizes no pódio: prata ou bronze (em % de superioridade na escala de felicidade)?",
      unit: "%",
      min: 0,
      max: 60,
      step: 5,
      defaultGuess: 10,
      actualValue: 35,
      actualLabel: "Bronze pontuou ~35% acima da prata (ponto de referência: 'quase perdi' vs 'quase ganhei ouro')",
      studyRef: "Medvec, Madey & Gilovich (1995), JPSP",
      whyBrainMisses:
        "Logicamente a prata é objetivamente melhor que o bronze, mas nosso cérebro sente a diferença contra o ponto de comparação imaginado — não o valor absoluto.",
    },
    dualCodingNodes: [
      {
        id: "trigger",
        stepLabel: "01 · Contexto",
        title: "Ponto de Referência",
        shortGraphicLabel: "Régua invisível",
        explanation:
          "Círculos ao redor ou perfis editados nas redes mudam a régua com que você mede sua própria vida.",
        accent: "amber",
      },
      {
        id: "mechanism",
        stepLabel: "02 · Cérebro",
        title: "Miswanting",
        shortGraphicLabel: "Previsão distorcida",
        explanation:
          "Gilbert & Wilson (2000) mostraram que erramos ao prever quanto notas, status ou compras vão nos fazer felizes.",
        accent: "teal",
      },
      {
        id: "trap",
        stepLabel: "03 · Armadilha",
        title: "Falácia G.I. Joe",
        shortGraphicLabel: "Saber ≠ mudar",
        explanation:
          "Conhecer o viés na teoria não desliga a ilusão automaticamente — exatamente como na figura de Ebbinghaus.",
        accent: "rose",
      },
      {
        id: "countermeasure",
        stepLabel: "04 · Ajuste",
        title: "Curadoria de Referências",
        shortGraphicLabel: "Mudar o ambiente",
        explanation:
          "Silenciar gatilhos de comparação tóxica e praticar rewirements diários recalibra o ponto de referência.",
        accent: "emerald",
      },
    ],
    feynman: {
      targetAudience: "um colega que fica mal toda vez que abre o Instagram",
      promptQuestion: "Como explicar a Falácia G.I. Joe e os Pontos de Referência em 1 frase simples?",
      starterChips: [
        "Nosso cérebro julga a vida por comparação com o ambiente (ponto de referência),",
        "e só saber disso não desliga a ilusão,",
        "então precisamos mudar o que seguimos e praticar hábitos reais.",
      ],
      conceptKeywords: ["refer", "compara", "ilus", "miswant", "ambiente", "gi joe"],
      modelAnswer:
        "Seu cérebro mede conquistas pela régua de quem está ao redor, e só saber disso não basta — é preciso ajustar o ambiente e as referências que você consome.",
    },
    myths: [
      {
        id: "cog-m1",
        statement: "Depois de entender como uma ilusão cognitiva funciona, nosso cérebro para de cair nela.",
        isMyth: true,
        verdictTitle: "Mito — Falácia G.I. Joe",
        refutation:
          "Mesmo sabendo que os círculos de Ebbinghaus são idênticos, continuamos enxergando tamanhos diferentes. Mudar hábitos exige treino comportamental.",
        studyRef: "Santos (2018), Science of Well-Being",
      },
      {
        id: "cog-m2",
        statement: "Comparar-se com versões editadas nas redes distorce o quanto valorizamos nossas conquistas reais.",
        isMyth: false,
        verdictTitle: "Verdade — Deslocamento de Referência",
        refutation:
          "Pontos de referência irreais elevam artificialmente a barra interna e reduzem a satisfação mesmo quando vamos bem.",
        studyRef: "Medvec et al. (1995); Gilbert & Wilson (2000)",
      },
      {
        id: "cog-m3",
        statement: "Miswanting significa nunca mais ter metas ou ambições na vida.",
        isMyth: true,
        verdictTitle: "Mito — Significa calibrar metas melhores",
        refutation:
          "Ter metas ligadas a propósito, aprendizado e vínculos gera satisfação genuína; miswanting é apenas perseguir metas que não entregam o bem-estar prometido.",
        studyRef: "Gilbert & Wilson (2000)",
      },
    ],
    spacedReviews: [
      {
        id: "d1",
        dayOffset: 1,
        label: "Amanhã",
        durationLabel: "30 seg",
        microPrompt: "Ao sentir inveja no feed, pergunte: 'Qual é o círculo externo distorcendo minha visão agora?'",
      },
      {
        id: "d3",
        dayOffset: 3,
        label: "Em 3 dias",
        durationLabel: "2 min",
        microPrompt: "Silencie ou deixe de seguir 2 perfis que disparam comparação social automática.",
      },
      {
        id: "d7",
        dayOffset: 7,
        label: "Em 7 dias",
        durationLabel: "1 min",
        microPrompt: "Compare sua evolução de hoje apenas com quem você era 3 meses atrás (referência interna).",
      },
    ],
    ifThenBridge: {
      triggers: [
        "eu abrir uma rede social e me sentir insuficiente em 2 minutos",
        "eu tirar uma nota boa, mas ficar mal comparando com a maior nota da sala",
      ],
      actions: [
        "vou fechar o app e nomear 1 progresso concreto que tive esta semana",
        "vou trocar a régua externa pela minha própria evolução (ponto de referência interno)",
      ],
      scienceNote:
        "Combater a Falácia G.I. Joe exige trocar o ambiente e automatizar uma resposta concreta.",
    },
  },

  "happiness-formula-nuance": {
    articleId: "happiness-formula-nuance",
    prediction: {
      prompt:
        "No modelo clássico de Lyubomirsky et al. (2005), qual porcentagem era atribuída às 'ações intencionais' antes da atualização crítica de Brown & Rohrer (2019)?",
      unit: "%",
      min: 10,
      max: 80,
      step: 5,
      defaultGuess: 25,
      actualValue: 40,
      actualLabel: "40% (heurística didática hoje entendida como interação dinâmica, não fatias rígidas)",
      studyRef: "Lyubomirsky et al. (2005) & Brown & Rohrer (2019)",
      whyBrainMisses:
        "Gráficos de pizza parecem exatos, mas genética, condições dignas de vida e hábitos se influenciam mutuamente o tempo todo.",
    },
    dualCodingNodes: [
      {
        id: "trigger",
        stepLabel: "01 · Origem",
        title: "Heurística 50/40/10",
        shortGraphicLabel: "Modelo 2005",
        explanation:
          "Popularizou a ideia de que hábitos intencionais oferecem margem prática relevante de bem-estar.",
        accent: "amber",
      },
      {
        id: "mechanism",
        stepLabel: "02 · Ciência Atual",
        title: "Interação Dinâmica",
        shortGraphicLabel: "Revisão 2019",
        explanation:
          "Brown & Rohrer (2019) mostraram que biologia, contexto social e hábitos não são fatias separadas, mas sistemas interligados.",
        accent: "teal",
      },
      {
        id: "trap",
        stepLabel: "03 · Armadilha",
        title: "Culpa Individual",
        shortGraphicLabel: "Positividade tóxica",
        explanation:
          "Usar '40%' para dizer que circunstâncias não importam ignora desigualdades e saúde mental real.",
        accent: "rose",
      },
      {
        id: "countermeasure",
        stepLabel: "04 · Alavanca",
        title: "Rotina Variada (HAP)",
        shortGraphicLabel: "6 vetores reais",
        explanation:
          "Combinar sono, vínculos, movimento, gratidão e variedade sustenta o bem-estar sem cair em rigidez.",
        accent: "emerald",
      },
    ],
    feynman: {
      targetAudience: "alguém que viu o gráfico 50/40/10 no TikTok e achou que era uma lei exata",
      promptQuestion: "Como explicar a atualização científica da Fórmula da Felicidade em 1 frase?",
      starterChips: [
        "A fórmula 50/40/10 é um mapa educativo, não matemática fixa:",
        "condições de vida e biologia importam de verdade,",
        "mas nossos hábitos diários e vínculos funcionam como alavanca real.",
      ],
      conceptKeywords: ["heur", "hábit", "habit", "interag", "circunst", "alavanc", "50/40/10"],
      modelAnswer:
        "50/40/10 não são fatias fixas: genética, condições de vida e hábitos interagem juntos, mas nossas ações intencionais continuam sendo uma alavanca prática poderosa.",
    },
    myths: [
      {
        id: "hap-m1",
        statement: "A ciência prova que condições materiais e segurança respondem por exatamente 10% para todo mundo.",
        isMyth: true,
        verdictTitle: "Mito — Condições básicas pesam muito quando faltam",
        refutation:
          "Brown & Rohrer (2019) demonstraram que 10% era uma estimativa média em amostras específicas; quando faltam segurança, moradia ou apoio, o impacto é muito maior.",
        studyRef: "Brown & Rohrer (2019), J. Happiness Studies",
      },
      {
        id: "hap-m2",
        statement: "Repetir exatamente a mesma prática de gratidão no piloto automático perde força ao longo do tempo.",
        isMyth: false,
        verdictTitle: "Verdade — Modelo HAP pede variedade",
        refutation:
          "Sheldon & Lyubomirsky (2012) mostraram que variedade e apreciação mantêm as ações intencionais vivas contra a adaptação hedônica.",
        studyRef: "Sheldon & Lyubomirsky (2012)",
      },
      {
        id: "hap-m3",
        statement: "Se genética tem influência, mudar hábitos não adianta nada.",
        isMyth: true,
        verdictTitle: "Mito — Genética não é destino fixo",
        refutation:
          "Genes influenciam predisposições, mas sono, amizades, movimento e propósito mudam significativamente a trajetória real de bem-estar.",
        studyRef: "Lyubomirsky et al. (2005); Sheldon (2021)",
      },
    ],
    spacedReviews: [
      {
        id: "d1",
        dayOffset: 1,
        label: "Amanhã",
        durationLabel: "30 seg",
        microPrompt: "Escolha 1 dos 6 vetores intencionais (sono, conexão ou movimento) para reforçar hoje.",
      },
      {
        id: "d3",
        dayOffset: 3,
        label: "Em 3 dias",
        durationLabel: "1 min",
        microPrompt: "Varie a forma como pratica gratidão ou lazer para ativar o fator Variedade do Modelo HAP.",
      },
      {
        id: "d7",
        dayOffset: 7,
        label: "Em 7 dias",
        durationLabel: "Check-in",
        microPrompt: "Revise sua semana perguntando: qual pequeno hábito me deu mais energia sustentável?",
      },
    ],
    ifThenBridge: {
      triggers: [
        "eu ouvir que felicidade é só questão de querer",
        "minha rotina de bem-estar começar a parecer repetitiva e mecânica",
      ],
      actions: [
        "vou lembrar da nuance PAA v2.0 e focar em 1 hábito possível hoje sem autocrítica",
        "vou variar o formato da prática (ex.: caminhar com um amigo em vez de fazer sozinho)",
      ],
      scienceNote:
        "Unir variedade (HAP) com gatilhos concretos evita que o hábito vire obrigação sem graça.",
    },
  },

  "christakis-social-contagion": {
    articleId: "christakis-social-contagion",
    prediction: {
      prompt:
        "No estudo de Framingham (Fowler & Christakis, 2008), qual foi o aumento aproximado na chance de felicidade em amigos de 1º grau (morando próximos) quando alguém melhora seu bem-estar?",
      unit: "%",
      min: 0,
      max: 45,
      step: 5,
      defaultGuess: 5,
      actualValue: 15,
      actualLabel: "~15% no 1º grau (e ~10% no 2º grau, ~6% no 3º grau)",
      studyRef: "Fowler & Christakis (2008), British Medical Journal",
      whyBrainMisses:
        "Achamos que emoções moram apenas dentro de cada indivíduo, mas redes escolares e familiares funcionam como ecossistemas de ondas emocionais.",
    },
    dualCodingNodes: [
      {
        id: "trigger",
        stepLabel: "01 · Origem",
        title: "Micro-Gesto Real",
        shortGraphicLabel: "1º pulso",
        explanation:
          "Um 'bom dia' atento à merendeira, ao porteiro ou a um amigo cria um pulso emocional concreto.",
        accent: "amber",
      },
      {
        id: "mechanism",
        stepLabel: "02 · Propagação",
        title: "Onda em 3 Graus",
        shortGraphicLabel: "+15% · +10% · +6%",
        explanation:
          "O estado positivo altera micro-interações e alcança até amigos de amigos de amigos na comunidade.",
        accent: "teal",
      },
      {
        id: "trap",
        stepLabel: "03 · Nuance",
        title: "Homofilia & Contexto",
        shortGraphicLabel: "Não é mágica",
        explanation:
          "Parte do padrão também vem de escolhermos amigos parecidos e dividirmos o mesmo ambiente escolar.",
        accent: "rose",
      },
      {
        id: "countermeasure",
        stepLabel: "04 · Cultura",
        title: "Clima Coletivo",
        shortGraphicLabel: "Rede mais leve",
        explanation:
          "Cuidar do próprio equilíbrio e praticar gentileza presencial melhora o clima de toda a turma.",
        accent: "emerald",
      },
    ],
    feynman: {
      targetAudience: "um colega que acha que um gesto pequeno não muda nada na escola",
      promptQuestion: "Como explicar a regra dos 3 graus de influência em 1 frase clara?",
      starterChips: [
        "Nossas emoções e gestos viajam em ondas pela rede escolar até 3 graus de distância,",
        "alcançando até pessoas que não conhecemos diretamente,",
        "por isso um gesto de gentileza muda o clima da turma inteira.",
      ],
      conceptKeywords: ["3 graus", "onda", "rede", "gentil", "contág", "contag", "influ"],
      modelAnswer:
        "O bem-estar e a gentileza se espalham como ondas até 3 graus de separação — então cuidar de como tratamos quem está perto transforma o clima da escola inteira.",
    },
    myths: [
      {
        id: "soc-m1",
        statement: "O efeito onda só funciona em grandes redes online com milhares de seguidores.",
        isMyth: true,
        verdictTitle: "Mito — Proximidade presencial amplifica o efeito",
        refutation:
          "Fowler & Christakis (2008) observaram efeitos mais fortes justamente em amigos e familiares geograficamente próximos, em convivência real.",
        studyRef: "Fowler & Christakis (2008), BMJ",
      },
      {
        id: "soc-m2",
        statement: "O clima emocional de uma pessoa pode alcançar até o amigo do amigo do seu amigo (3º grau).",
        isMyth: false,
        verdictTitle: "Verdade — Regra dos 3 Graus",
        refutation:
          "A associação estatística foi observada até 3 graus de separação (+15%, +10% e ~+6%), dissipando-se no 4º grau.",
        studyRef: "Framingham Heart Study (4.739 pessoas)",
      },
      {
        id: "soc-m3",
        statement: "O contágio social significa que somos 100% responsáveis pelo humor de todo mundo.",
        isMyth: true,
        verdictTitle: "Mito — Influenciamos sem carregar o peso sozinhos",
        refutation:
          "Trata-se de influência probabilística em rede, não controle absoluto. Cada pessoa também tem sua história, contexto e autonomia.",
        studyRef: "Nuance PAA v2.0",
      },
    ],
    spacedReviews: [
      {
        id: "d1",
        dayOffset: 1,
        label: "Amanhã",
        durationLabel: "15 seg",
        microPrompt: "Cumprimente pelo nome e com sorriso genuíno alguém da rotina escolar (porteiro, merendeira ou colega).",
      },
      {
        id: "d3",
        dayOffset: 3,
        label: "Em 3 dias",
        durationLabel: "1 min",
        microPrompt: "Reconheça em voz alta 1 qualidade real de um colega de turma.",
      },
      {
        id: "d7",
        dayOffset: 7,
        label: "Em 7 dias",
        durationLabel: "Reflexão",
        microPrompt: "Observe como pequenas gentilezas mudaram o clima da sua semana na escola ou em casa.",
      },
    ],
    ifThenBridge: {
      triggers: [
        "eu chegar na escola e encontrar alguém trabalhando na portaria ou cozinha",
        "o clima do grupo da turma ficar pesado ou cheio de reclamação",
      ],
      actions: [
        "vou olhar nos olhos e mandar um 'bom dia' caloroso pelo nome",
        "vou disparar 1 micro-gesto de reconhecimento para virar o pulso da conversa",
      ],
      scienceNote:
        "Pequenos gatilhos de gentileza presencial multiplicam seu alcance até o 3º grau da comunidade.",
    },
  },

  "somatic-emotion-map": {
    articleId: "somatic-emotion-map",
    prediction: {
      prompt:
        "Quantos participantes de culturas diferentes Nummenmaa et al. (2014, PNAS) mapearam para construir o Atlas Somático das 14 emoções?",
      unit: " pessoas",
      min: 100,
      max: 1000,
      step: 50,
      defaultGuess: 250,
      actualValue: 700,
      actualLabel: "701 participantes (Finlândia, Suécia e Taiwan — padrões consistentes entre culturas!)",
      studyRef: "Nummenmaa et al. (2014), PNAS",
      whyBrainMisses:
        "Muitos acham que sentir emoções no corpo é 'coisa da cabeça' ou cultural, mas a biologia do sistema nervoso autônomo cria mapas surpreendentemente parecidos no mundo inteiro.",
    },
    dualCodingNodes: [
      {
        id: "trigger",
        stepLabel: "01 · Sinal",
        title: "Alarme Corporal",
        shortGraphicLabel: "Calor / Frio",
        explanation:
          "Antes de virar pensamento, a emoção muda batimentos, tensão muscular e fluxo sanguíneo nas mãos e no peito.",
        accent: "amber",
      },
      {
        id: "mechanism",
        stepLabel: "02 · Leitura",
        title: "Interocepção",
        shortGraphicLabel: "Scanner interno",
        explanation:
          "Perceber onde o corpo esquenta ou esfria aumenta a granularidade emocional — você entende o que sente mais cedo.",
        accent: "teal",
      },
      {
        id: "trap",
        stepLabel: "03 · Armadilha",
        title: "Reagir no Susto",
        shortGraphicLabel: "Piloto reativo",
        explanation:
          "Ignorar o sinal físico até explodir ou achar que coração acelerado significa perigo imediato amplia a ansiedade.",
        accent: "rose",
      },
      {
        id: "countermeasure",
        stepLabel: "04 · Regulação",
        title: "Freio Bottom-Up (4-6)",
        shortGraphicLabel: "Corpo → Cérebro",
        explanation:
          "Expirar mais longo que inspirar (4s in / 6s out), beber água e soltar os ombros acalma a emoção de baixo para cima.",
        accent: "emerald",
      },
    ],
    feynman: {
      targetAudience: "um amigo que ficou com mãos geladas e coração acelerado antes de apresentar um trabalho",
      promptQuestion: "Como explicar o Atlas Somático e a Interocepção em 1 frase simples?",
      starterChips: [
        "Emoções moram no corpo antes de virarem palavras (como calor no peito ou mãos frias),",
        "e perceber esses sinais cedo (interocepção)",
        "ajuda a usar a respiração 4-6 para acalmar o corpo antes de reagir.",
      ],
      conceptKeywords: ["corpo", "interocep", "sinal", "respir", "calor", "frio", "somát", "somat"],
      modelAnswer:
        "Cada emoção deixa uma assinatura física no corpo; notar esses sinais cedo permite usar a respiração 4-6 para acalmar o sistema nervoso antes da sobrecarga.",
    },
    myths: [
      {
        id: "som-m1",
        statement: "Sentir o coração disparar e as mãos frias antes de uma prova significa que você está fraco ou despreparado.",
        isMyth: true,
        verdictTitle: "Mito — É biologia normal de alerta",
        refutation:
          "O mapa de Nummenmaa mostra que o medo/ansiedade concentra sangue no tronco e reduz nas extremidades em qualquer ser humano — é preparação fisiológica, não fraqueza.",
        studyRef: "Nummenmaa et al. (2014), PNAS",
      },
      {
        id: "som-m2",
        statement: "Na pesquisa da PNAS, a felicidade foi a emoção com ativação corporal mais abrangente da cabeça aos pés.",
        isMyth: false,
        verdictTitle: "Verdade — Ativação de corpo inteiro",
        refutation:
          "Diferente da tristeza (redução fria nas extremidades), a felicidade apareceu como energia quente espalhada por todo o corpo.",
        studyRef: "Nummenmaa et al. (2014), Fig. 1",
      },
      {
        id: "som-m3",
        statement: "Todo mundo precisa sentir exatamente o mesmo desenho térmico no corpo.",
        isMyth: true,
        verdictTitle: "Mito — Os mapas são médias estatísticas",
        refutation:
          "Cada jovem tem variações próprias; o objetivo da interocepção é observar o seu corpo com curiosidade e sem julgamento (PAA v2.0).",
        studyRef: "Nuance PAA v2.0",
      },
    ],
    spacedReviews: [
      {
        id: "d1",
        dayOffset: 1,
        label: "Amanhã",
        durationLabel: "20 seg",
        microPrompt: "Faça 1 escaneamento rápido: 'Onde sinto calor, tensão ou leveza no meu corpo agora?'",
      },
      {
        id: "d3",
        dayOffset: 3,
        label: "Em 3 dias",
        durationLabel: "1 min",
        microPrompt: "Antes de responder uma mensagem tensa, faça 3 ciclos de respiração 4-6.",
      },
      {
        id: "d7",
        dayOffset: 7,
        label: "Em 7 dias",
        durationLabel: "Mapa pessoal",
        microPrompt: "Note qual sinal físico avisa primeiro quando você está cansado ou ansioso na semana.",
      },
    ],
    ifThenBridge: {
      triggers: [
        "eu notar meu peito apertado ou mãos geladas antes de falar em público",
        "eu sentir calor subir na cabeça e nos braços durante uma discussão",
      ],
      actions: [
        "vou nomear o sinal físico ('meu corpo ativou alerta') e fazer 3 respirações 4-6",
        "vou soltar os ombros e beber um gole de água antes de responder",
      ],
      scienceNote:
        "Regular o corpo primeiro (bottom-up) reduz a reatividade antes mesmo de tentar 'pensar positivo'.",
    },
  },

  "wandering-mind-attention": {
    articleId: "wandering-mind-attention",
    prediction: {
      prompt:
        "No estudo da revista Science (Killingsworth & Gilbert, 2010), que porcentagem do tempo acordado a mente humana passa divagando fora do que está fazendo?",
      unit: "%",
      min: 5,
      max: 80,
      step: 5,
      defaultGuess: 20,
      actualValue: 47,
      actualLabel: "46,9% do tempo acordado (quase metade da vida no piloto automático!)",
      studyRef: "Killingsworth & Gilbert (2010), Science",
      whyBrainMisses:
        "Como o piloto automático é silencioso, raramente percebemos que passamos quase metade do dia mentalmente longe da atividade atual.",
    },
    dualCodingNodes: [
      {
        id: "trigger",
        stepLabel: "01 · Estímulo",
        title: "Notificações & Abas",
        shortGraphicLabel: "Atenção picotada",
        explanation:
          "Alertas constantes fragmentam o foco e convidam a mente a saltar para preocupações passadas ou futuras.",
        accent: "amber",
      },
      {
        id: "mechanism",
        stepLabel: "02 · Rede Padrão",
        title: "Divagação (46,9%)",
        shortGraphicLabel: "Piloto automático",
        explanation:
          "Quando a mente vagueia em ruminação neutra ou negativa, o humor cai — mesmo em atividades agradáveis.",
        accent: "teal",
      },
      {
        id: "trap",
        stepLabel: "03 · Armadilha",
        title: "Ruminação Ansiosa",
        shortGraphicLabel: "Loop mental",
        explanation:
          "Ficar preso em 'e se der errado?' drena energia emocional sem resolver o problema real.",
        accent: "rose",
      },
      {
        id: "countermeasure",
        stepLabel: "04 · Âncora",
        title: "Presença de 60 Segundos",
        shortGraphicLabel: "Monotarefa",
        explanation:
          "Silenciar alertas por blocos curtos e voltar aos sentidos por 60s devolve clareza e melhora o humor.",
        accent: "emerald",
      },
    ],
    feynman: {
      targetAudience: "um amigo que estuda com 15 abas e notificações apitando a cada minuto",
      promptQuestion: "Por que uma mente que divaga tende a ficar menos feliz, em 1 frase simples?",
      starterChips: [
        "Passamos quase metade do dia com a mente longe do presente (46,9%),",
        "e ficar no piloto automático piora o humor,",
        "mas pequenas âncoras de 60 segundos e menos notificações trazem foco e leveza.",
      ],
      conceptKeywords: ["divag", "46,9", "presente", "piloto", "atenç", "atenc", "âncora", "ancora"],
      modelAnswer:
        "Nossa mente passa quase metade do dia fora do presente, e essa ruminação derruba o humor — por isso micro-âncoras de presença e menos notificações protegem o bem-estar.",
    },
    myths: [
      {
        id: "mw-m1",
        statement: "Só divagamos quando estamos fazendo tarefas muito chatas.",
        isMyth: true,
        verdictTitle: "Mito — Acontece em pelo menos 30% de quase toda atividade",
        refutation:
          "Killingsworth & Gilbert (2010) registraram divagação frequente durante praticamente todas as atividades diárias, inclusive momentos de lazer.",
        studyRef: "Killingsworth & Gilbert (2010), Science",
      },
      {
        id: "mw-m2",
        statement: "Estar presente na atividade atual previu mais felicidade do que qual atividade a pessoa estava fazendo.",
        isMyth: false,
        verdictTitle: "Verdade — Presença pesa mais que o cenário",
        refutation:
          "Onde a mente estava focada teve um impacto ainda maior no humor do momento do que a própria atividade realizada.",
        studyRef: "Science (2010), 2.250 participantes",
      },
      {
        id: "mw-m3",
        statement: "Todo pensamento fora do presente é ruim, inclusive imaginar projetos criativos.",
        isMyth: true,
        verdictTitle: "Mito — Criatividade ≠ Ruminação ansiosa",
        refutation:
          "Sonhar acordado de forma intencional sobre projetos criativos é saudável; o desgaste vem da ruminação involuntária no piloto automático (PAA v2.0).",
        studyRef: "Nuance PAA v2.0",
      },
    ],
    spacedReviews: [
      {
        id: "d1",
        dayOffset: 1,
        label: "Amanhã",
        durationLabel: "60 seg",
        microPrompt: "Faça 1 bloco de 15 minutos em monotarefa com celular no modo Não Perturbe.",
      },
      {
        id: "d3",
        dayOffset: 3,
        label: "Em 3 dias",
        durationLabel: "30 seg",
        microPrompt: "Ao notar a mente viajando, traga a atenção gentilmente para 3 sons ao seu redor.",
      },
      {
        id: "d7",
        dayOffset: 7,
        label: "Em 7 dias",
        durationLabel: "Auditoria",
        microPrompt: "Desative notificações não humanas de 2 apps que mais roubam sua presença.",
      },
    ],
    ifThenBridge: {
      triggers: [
        "eu perceber que li o mesmo parágrafo 3 vezes sem lembrar de nada",
        "o celular vibrar enquanto estou conversando com alguém ou estudando",
      ],
      actions: [
        "vou fazer 1 âncora de 60 segundos focando na respiração e voltar em monotarefa",
        "vou virar o celular com a tela para baixo por 20 minutos",
      ],
      scienceNote:
        "Reduzir interrupções e usar âncoras curtas recupera a presença sem exigir meditação longa.",
    },
  },

  "woop-if-then-architecture": {
    articleId: "woop-if-then-architecture",
    prediction: {
      prompt:
        "Na meta-análise de Gollwitzer & Sheeran (2006) com 94 estudos, planos SE-ENTÃO tiveram tamanho de efeito d = 0,65. Quanto isso eleva aproximadamente a chance de execução comparado a só 'querer muito'?",
      unit: "%",
      min: 5,
      max: 60,
      step: 5,
      defaultGuess: 15,
      actualValue: 35,
      actualLabel: "Até +30% a +35% de ganho prático na constância (efeito médio-grande d = 0,65)",
      studyRef: "Gollwitzer & Sheeran (2006), Adv. Exp. Social Psychology",
      whyBrainMisses:
        "Fantasias puramente positivas enganam o cérebro como se a meta já estivesse pronta; mapear o obstáculo interno antes cria um reflexo automático de execução.",
    },
    dualCodingNodes: [
      {
        id: "trigger",
        stepLabel: "01 · W + O",
        title: "Desejo & Resultado",
        shortGraphicLabel: "Direção clara",
        explanation:
          "Definir um desejo específico e sentir o melhor resultado acende a motivação inicial.",
        accent: "amber",
      },
      {
        id: "mechanism",
        stepLabel: "02 · O (Chave)",
        title: "Obstáculo Interno",
        shortGraphicLabel: "Contraste mental",
        explanation:
          "Nomear o sabotador real dentro de você (cansaço, celular, perfeccionismo) mobiliza energia para agir (Oettingen, 2014).",
        accent: "teal",
      },
      {
        id: "trap",
        stepLabel: "03 · Armadilha",
        title: "Só Sonhar Positivo",
        shortGraphicLabel: "Queda de energia",
        explanation:
          "Visualizar o sucesso sem prever obstáculos relaxa o corpo e reduz a chance real de começar.",
        accent: "rose",
      },
      {
        id: "countermeasure",
        stepLabel: "04 · P + Ambiente",
        title: "Plano SE-ENTÃO",
        shortGraphicLabel: "Atalho neural",
        explanation:
          "Conectar gatilho → ação ('SE X, ENTÃO Y') e facilitar o ambiente economiza força de vontade.",
        accent: "emerald",
      },
    ],
    feynman: {
      targetAudience: "um amigo que promete começar a estudar toda segunda e desiste na terça",
      promptQuestion: "Como explicar por que o método WOOP funciona melhor que força de vontade em 1 frase?",
      starterChips: [
        "Só sonhar positivo engana o cérebro,",
        "mas o WOOP une desejo com o obstáculo real",
        "e cria um plano SE-ENTÃO pronto para agir na hora crítica.",
      ],
      conceptKeywords: ["woop", "obst", "se-ent", "se ent", "plano", "contraste", "ambiente"],
      modelAnswer:
        "O WOOP funciona porque antecipa o obstáculo interno real e grava um plano automático SE-ENTÃO para o momento em que a preguiça ou distração aparecer.",
    },
    myths: [
      {
        id: "woop-m1",
        statement: "Pensar nos obstáculos que podem atrapalhar deixa você pessimista e diminui a motivação.",
        isMyth: true,
        verdictTitle: "Mito — O Contraste Mental aumenta a energia",
        refutation:
          "Gabriele Oettingen (2014) provou que imaginar o desejo e logo depois o obstáculo interno real mobiliza mais esforço prático do que só fantasiar.",
        studyRef: "Oettingen (2014), Rethinking Positive Thinking",
      },
      {
        id: "woop-m2",
        statement: "O método WOOP já foi testado com sucesso diretamente com adolescentes em escolas.",
        isMyth: false,
        verdictTitle: "Verdade — Validado com estudantes",
        refutation:
          "Estudos com adolescentes (Duckworth et al., 2013) encontraram melhora real em hábitos de estudo, frequência e autorregulação.",
        studyRef: "Duckworth et al. (2013)",
      },
      {
        id: "woop-m3",
        statement: "Para um hábito durar 21 dias, o segredo é depender apenas de força de vontade extrema.",
        isMyth: true,
        verdictTitle: "Mito — Design de ambiente economiza energia",
        refutation:
          "Reduzir fricção física (deixar o caderno aberto, tirar o celular da mesa) multiplica o efeito do plano SE-ENTÃO sem esgotar a mente.",
        studyRef: "Gollwitzer & Sheeran (2006)",
      },
    ],
    spacedReviews: [
      {
        id: "d1",
        dayOffset: 1,
        label: "Amanhã",
        durationLabel: "1 min",
        microPrompt: "Teste seu plano SE-ENTÃO uma única vez hoje e celebre o primeiro passo.",
      },
      {
        id: "d3",
        dayOffset: 3,
        label: "Em 3 dias",
        durationLabel: "1 min",
        microPrompt: "Se o plano travou, ajuste o ambiente físico (reduza 1 passo de fricção).",
      },
      {
        id: "d7",
        dayOffset: 7,
        label: "Em 7 dias",
        durationLabel: "Revisão",
        microPrompt: "Veja quantos dias seu plano disparou no automático e mantenha a meta realista.",
      },
    ],
    ifThenBridge: {
      triggers: [
        "eu sentir preguiça de começar uma tarefa importante às 19h",
        "eu pegar o celular antes de terminar meus primeiros 15 minutos de estudo",
      ],
      actions: [
        "vou fazer apenas o 'Primeiro Dominó' de 5 minutos com o celular em outro cômodo",
        "vou abrir o material já deixado pronto na mesa e começar pela parte mais simples",
      ],
      scienceNote:
        "Quanto menor o Primeiro Dominó dentro do plano SE-ENTÃO, maior a constância real.",
    },
  },
};

export function getNeuroPackForArticle(articleId: string): ArticleNeuroPack {
  return (
    ARTICLE_NEURO_PACKS[articleId] ??
    ARTICLE_NEURO_PACKS["hedonic-treadmill-savoring"]
  );
}
