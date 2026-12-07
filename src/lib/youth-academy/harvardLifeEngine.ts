export type HarvardStageId = "age18" | "age30" | "age50" | "age70";
export type HarvardChoiceStyle = "status" | "balanced" | "connection";

export interface HarvardStageChoice {
  id: string;
  style: HarvardChoiceStyle;
  label: string;
  shortTag: string;
  deltaWellbeing: number;
  deltaCognitive: number;
  deltaLonelinessRisk: number;
  harvardVerdictPt: string;
  humorNotePt: string;
  scienceRef: string;
}

export interface HarvardLifeStage {
  id: HarvardStageId;
  ageLabel: string;
  ageNumber: number;
  eraTitle: string;
  opportunityTitle: string;
  dilemmaPrompt: string;
  choices: HarvardStageChoice[];
}

export interface HarvardTrajectoryPoint {
  age: number;
  label: string;
  wellbeing: number;
  cognitiveHealth: number;
  lonelinessRisk: number;
}

export interface ThreeAmRole {
  id: string;
  label: string;
  description: string;
  pillarHint: string;
}

export interface WiserStep {
  letter: "W" | "I" | "S" | "E" | "R";
  english: string;
  portuguese: string;
  actionPrompt: string;
  teenExample: string;
}

export interface HarvardFlashcard {
  id: string;
  tag: string;
  frontMyth: string;
  backData: string;
  studyRef: string;
  socialFitnessTip: string;
}

export interface HarvardQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  studyRef: string;
  explanation: string;
}

export const HARVARD_LIFE_STAGES: HarvardLifeStage[] = [
  {
    id: "age18",
    ageLabel: "18–22 anos",
    ageNumber: 18,
    eraTitle: "Juventude & Primeiras Escolhas",
    opportunityTitle: "A Bolsa dos Sonhos vs. O Isolamento Total",
    dilemmaPrompt:
      "Você passa em um programa/estágio concorrido que promete muito prestígio. Todo mundo diz para 'sumir do mapa por 3 anos' e focar só em currículo e aparência de sucesso. O que você decide?",
    choices: [
      {
        id: "18_status",
        style: "status",
        label: "Cortar todos os encontros e viver 100% para status e notas.",
        shortTag: "Modo Ilha de Status",
        deltaWellbeing: -8,
        deltaCognitive: -5,
        deltaLonelinessRisk: +16,
        harvardVerdictPt:
          "Os dados de Harvard mostram que jovens que trocam todos os vínculos por status puro chegam aos 30 com estresse crônico elevado e menos rede de proteção.",
        humorNotePt: "Spoiler: ninguém coloca 'sumiu de todos os aniversários' no troféu da vida.",
        scienceRef: "Waldinger & Schulz (2023)",
      },
      {
        id: "18_balanced",
        style: "balanced",
        label: "Estudar firme, mas proteger 1 encontro presencial fixo por semana com 2 amigos.",
        shortTag: "Ambição + Âncoras",
        deltaWellbeing: +9,
        deltaCognitive: +8,
        deltaLonelinessRisk: -10,
        harvardVerdictPt:
          "Excelente equilíbrio! Você não precisa escolher entre sonhar grande e ter vínculos — proteger rituais curtos e reais já regula o sistema nervoso.",
        humorNotePt: "Dá pra mandar bem na prova e ainda ter com quem rir do meme depois.",
        scienceRef: "Waldinger & Schulz (2023) · Social Fitness",
      },
      {
        id: "18_connection",
        style: "connection",
        label: "Montar grupo de estudo colaborativo + cultivar 2 amizades sem telas nos intervalos.",
        shortTag: "Aliança de Crescimento",
        deltaWellbeing: +13,
        deltaCognitive: +11,
        deltaLonelinessRisk: -14,
        harvardVerdictPt:
          "Escolha padrão ouro! Aprender em comunidade une competência e pertencimento — reduzindo cortisol e acelerando memória.",
        humorNotePt: "Amizade real + estudo junto = bônus duplo sem burnout.",
        scienceRef: "Vaillant (2012); Holt-Lunstad et al. (2010)",
      },
    ],
  },
  {
    id: "age30",
    ageLabel: "30–40 anos",
    ageNumber: 35,
    eraTitle: "Carreira & Encruzilhada do Tempo",
    opportunityTitle: "Promoção Relâmpago vs. Mesa Compartilhada",
    dilemmaPrompt:
      "Aos 35 anos surge uma promoção que paga 30% a mais, mas exige morar longe de toda a sua rede e trabalhar 70h/semana sem tempo para jantar com família ou amigos. Qual caminho você escolhe?",
    choices: [
      {
        id: "30_status",
        style: "status",
        label: "Aceitar no automático pelo salário e deixar os vínculos 'para quando sobrar tempo'.",
        shortTag: "Só Dinheiro, Zero Tempo",
        deltaWellbeing: -9,
        deltaCognitive: -6,
        deltaLonelinessRisk: +18,
        harvardVerdictPt:
          "No Estudo de Harvard, renda além das necessidades básicas teve impacto muito menor na felicidade do que a qualidade das relações cotidianas.",
        humorNotePt: "Spoiler dos 85 anos: o 'quando sobrar tempo' quase nunca manda convite na agenda.",
        scienceRef: "Waldinger & Schulz (2023)",
      },
      {
        id: "30_balanced",
        style: "balanced",
        label: "Negociar formato híbrido ou vaga sólida que preserve jantares e fins de semana reais.",
        shortTag: "Carreira Sustentável",
        deltaWellbeing: +10,
        deltaCognitive: +9,
        deltaLonelinessRisk: -11,
        harvardVerdictPt:
          "Decisão estratégica! Vínculos seguros amortecem o estresse profissional e protegem o coração e o sono na meia-idade.",
        humorNotePt: "Salário paga as contas; gente confiável à mesa paga a paz mental.",
        scienceRef: "Holt-Lunstad et al. (2010 · PLOS Medicine)",
      },
      {
        id: "30_connection",
        style: "connection",
        label: "Priorizar cidade/rotina perto da rede de apoio e criar tradição mensal com amigos antigos.",
        shortTag: "Raízes Profundas",
        deltaWellbeing: +13,
        deltaCognitive: +12,
        deltaLonelinessRisk: -15,
        harvardVerdictPt:
          "Os participantes mais felizes de Harvard tratavam relacionamentos como 'Aptidão Social' — mantidos com intenção ativa, como academia.",
        humorNotePt: "Jantar simples com risada sincera vale mais que sala VIP vazia.",
        scienceRef: "Waldinger & Schulz (2023 · The Good Life)",
      },
    ],
  },
  {
    id: "age50",
    ageLabel: "50 anos",
    ageNumber: 50,
    eraTitle: "O Ponto de Virada de Harvard",
    opportunityTitle: "Colesterol Perfeito ou Vínculos Aquecidos?",
    dilemmaPrompt:
      "Você chegou aos 50 anos — a idade-chave do Estudo de Harvard! Os exames de sangue estão razoáveis, mas vários amigos se afastaram e um desentendimento familiar ficou sem conversa. O que você faz?",
    choices: [
      {
        id: "50_status",
        style: "status",
        label: "Ignorar os afastamentos ('orgulho é mais importante') e focar só em exames e rotina solitária.",
        shortTag: "Orgulho Blindado",
        deltaWellbeing: -10,
        deltaCognitive: -9,
        deltaLonelinessRisk: +17,
        harvardVerdictPt:
          "Descoberta mais famosa de Harvard: aos 50 anos, a satisfação nos relacionamentos previu saúde física e lucidez aos 80 MELHOR do que o colesterol!",
        humorNotePt: "Guardar mágoa por 20 anos sai bem mais caro para o cérebro do que pedir um café de conversa.",
        scienceRef: "Vaillant (2012); Waldinger & Schulz (2023)",
      },
      {
        id: "50_balanced",
        style: "balanced",
        label: "Mandar mensagem sincera para 2 amigos antigos e praticar reparo com o método WISER.",
        shortTag: "Reparo Consciente",
        deltaWellbeing: +11,
        deltaCognitive: +11,
        deltaLonelinessRisk: -13,
        harvardVerdictPt:
          "Relações saudáveis aos 50 não são livres de conflito — são aquelas onde existe confiança de que o outro estará lá nos dias difíceis.",
        humorNotePt: "Uma mensagem de 2 linhas às vezes salva 15 anos de amizade.",
        scienceRef: "Waldinger & Schulz (2023 · WISER)",
      },
      {
        id: "50_connection",
        style: "connection",
        label: "Reativar amizades + abrir espaço para novos vínculos na comunidade ou esporte.",
        shortTag: "Aptidão Social Ativa",
        deltaWellbeing: +14,
        deltaCognitive: +14,
        deltaLonelinessRisk: -16,
        harvardVerdictPt:
          "A coorte Glueck provou que nunca é tarde: pessoas que investiram em calor humano aos 50 tiveram cérebros mais protegidos aos 80.",
        humorNotePt: "Plot twist científico: amigos são o melhor plano de saúde para o cérebro.",
        scienceRef: "Vaillant (2012); Holt-Lunstad et al. (2015)",
      },
    ],
  },
  {
    id: "age70",
    ageLabel: "70–85 anos",
    ageNumber: 70,
    eraTitle: "Maturidade, Lucidez & Legado",
    opportunityTitle: "Aposentadoria: Fechar a Porta ou Passar o Bastão?",
    dilemmaPrompt:
      "Aos 70 anos você se aposenta e muitos colegas de trabalho somem da rotina. Você precisa decidir como viver a reta rumo aos 85 anos.",
    choices: [
      {
        id: "70_status",
        style: "status",
        label: "Ficar em casa lamentando o cargo antigo e esperar que as pessoas venham visitar.",
        shortTag: "Isolamento Passivo",
        deltaWellbeing: -9,
        deltaCognitive: -10,
        deltaLonelinessRisk: +18,
        harvardVerdictPt:
          "Holt-Lunstad et al. (2015, 3,4M pessoas) mostraram que isolamento crônico (+29%) e solidão (+26%) aceleram declínio físico e cognitivo.",
        humorNotePt: "O sofá é confortável por 2 horas, mas péssimo conselheiro por 15 anos.",
        scienceRef: "Holt-Lunstad et al. (2015 · Persp. Psych. Sci.)",
      },
      {
        id: "70_balanced",
        style: "balanced",
        label: "Substituir colegas de trabalho por novos círculos (caminhada, clube, vizinhança).",
        shortTag: "Novos Círculos",
        deltaWellbeing: +10,
        deltaCognitive: +11,
        deltaLonelinessRisk: -12,
        harvardVerdictPt:
          "Um achado clássico de Harvard: aposentados mais felizes substituíram ativamente colegas de trabalho por novos amigos de convivência.",
        humorNotePt: "Fazer amigos aos 70 é literalmente hack de neuroplasticidade.",
        scienceRef: "Vaillant (2012); Waldinger & Schulz (2023)",
      },
      {
        id: "70_connection",
        style: "connection",
        label: "Praticar Generatividade: mentorar jovens, ouvir netos/estudantes e compartilhar histórias.",
        shortTag: "Legado Vivo",
        deltaWellbeing: +14,
        deltaCognitive: +15,
        deltaLonelinessRisk: -16,
        harvardVerdictPt:
          "George Vaillant descobriu que a generatividade — cuidar e inspirar a próxima geração — triplicou as chances de envelhecimento feliz e lúcido.",
        humorNotePt: "Passar adiante o que você aprendeu mantém a memória afiada e o coração jovem.",
        scienceRef: "Vaillant (2012 · Triumphs of Experience)",
      },
    ],
  },
];

export const THREE_AM_ROLES: ThreeAmRole[] = [
  {
    id: "friend",
    label: "Amigo(a) de Confiança",
    description: "Alguém com quem você pode ser 100% você mesmo(a), sem filtro de rede social.",
    pillarHint: "Vínculo de paridade & humor",
  },
  {
    id: "family",
    label: "Alguém em Casa / Família",
    description: "Mãe, pai, avós, irmão(ã) ou primo(a) que acolhe quando o dia aperta.",
    pillarHint: "Base segura cotidiana",
  },
  {
    id: "mentor",
    label: "Professor(a) / Mentor(a)",
    description: "Um adulto de referência na escola ou comunidade que escuta sem julgar.",
    pillarHint: "Proteção na adolescência",
  },
  {
    id: "squad",
    label: "Grupo / Turma / Time",
    description: "Equipe de esporte, música, igreja, projeto ou clube onde você pertence.",
    pillarHint: "Senso de comunidade",
  },
  {
    id: "neighbor",
    label: "Contato Caloroso do Dia a Dia",
    description: "Pessoas da rotina (porteiro, merendeira, vizinho) com quem você troca gentileza real.",
    pillarHint: "Micro-conexões que reduzem solidão",
  },
];

export const SOLITUDE_STATES = [
  {
    id: "solitude",
    title: "Solitude Saudável (Por Escolha)",
    badge: "Regeneradora",
    riskLabel: "Baixo estresse",
    summary:
      "Estar sozinho(a) lendo, ouvindo música ou descansando porque você escolheu recarregar. O sistema nervoso fica calmo.",
    scienceFact:
      "Waldinger & Schulz (2023): até introvertidos prosperam quando combinam solitude voluntária com 2 ou 3 vínculos realmente profundos.",
  },
  {
    id: "crowd_loneliness",
    title: "Solidão na Multidão / Feed",
    badge: "Alerta Sutil",
    riskLabel: "Desconexão subjetiva",
    summary:
      "Estar cercado de colegas ou com milhares de seguidores, mas sentir que ninguém te conhece de verdade.",
    scienceFact:
      "Holt-Lunstad et al. (2015, N=3,4M): solidão subjetiva (+26% risco) depende da qualidade percebida da conexão, não do número de contatos.",
  },
  {
    id: "chronic_isolation",
    title: "Isolamento Persistente",
    badge: "Pedir Apoio",
    riskLabel: "Estressor biológico",
    summary:
      "Ficar semanas evitando conversas reais e guardando tudo sozinho(a). Eleva cortisol e desgaste emocional.",
    scienceFact:
      "Holt-Lunstad et al. (2010, 148 estudos): reconstruir mesmo 1 ou 2 vínculos confiáveis aumenta significativamente a proteção à saúde.",
  },
] as const;

export const WISER_STEPS: WiserStep[] = [
  {
    letter: "W",
    english: "Watch",
    portuguese: "Observar",
    actionPrompt: "Pause por 5 segundos e observe o fato sem inventar roteiro catastrófico.",
    teenExample: "Fato real: 'Meu amigo respondeu seco hoje' (não 'ele me odeia para sempre').",
  },
  {
    letter: "I",
    english: "Interpret",
    portuguese: "Interpretar",
    actionPrompt: "Liste 2 hipóteses alternativas mais gentis antes de reagir no impulso.",
    teenExample: "Talvez ele esteja estressado com uma prova ou cansado em casa — nem tudo é sobre mim.",
  },
  {
    letter: "S",
    english: "Select",
    portuguese: "Selecionar",
    actionPrompt: "Escolha a resposta alinhada ao vínculo que você quer manter (não ao orgulho).",
    teenExample: "Em vez de mandar indireta nos stories, escolho perguntar direto com calma.",
  },
  {
    letter: "E",
    english: "Engage",
    portuguese: "Engajar",
    actionPrompt: "Aja com curiosidade genuína e linguagem em primeira pessoa.",
    teenExample: "'Ei, te senti mais quieto hoje, tá tudo bem por aí? Se quiser conversar, tô aqui.'",
  },
  {
    letter: "R",
    english: "Reflect",
    portuguese: "Refletir",
    actionPrompt: "Depois da conversa, note o que funcionou e o que fortaleceu a confiança.",
    teenExample: "Ele agradeceu e desabafou! Reparar uma tensão aumentou a confiança entre nós.",
  },
];

export const SIXTY_SEC_SCRIPTS = [
  {
    id: "script_memory",
    title: "Lembrei de Você",
    durationSec: 60,
    template:
      "Ei! Vi uma coisa hoje que me fez lembrar daquele dia que a gente riu muito. Só passando pra dizer que torço muito por você!",
    whyItWorks: "Pequenas mensagens inesperadas geram impacto emocional muito maior do que imaginamos (Liu et al., 2022; Waldinger, 2023).",
  },
  {
    id: "script_thanks",
    title: "Obrigado Específico",
    durationSec: 60,
    template:
      "Queria te agradecer por me ouvir / me ajudar recentemente. Fez uma diferença real na minha semana!",
    whyItWorks: "Gratidão específica fortalece reciprocidade e aquece vínculos existentes em menos de 1 minuto.",
  },
  {
    id: "script_invite",
    title: "Convite Sem Pressão",
    durationSec: 60,
    template:
      "Faz um tempão que a gente não conversa sem pressa! Bora tomar um suco / caminhar 15 min essa semana?",
    whyItWorks: "Aptidão Social exige pequenos convites ativos — esperar que o outro chame sempre enfraquece a rede.",
  },
] as const;

export const HARVARD_FLASHCARDS: HarvardFlashcard[] = [
  {
    id: "hfc-cholesterol",
    tag: "Ponto de Virada (50 anos)",
    frontMyth: "Aos 50 anos, o que previu melhor saúde aos 80 no Estudo de Harvard: colesterol ou vínculos?",
    backData:
      "A satisfação com os relacionamentos aos 50 anos foi um preditor mais forte de saúde física aos 80 do que os níveis de colesterol!",
    studyRef: "Waldinger & Schulz (2023) · Harvard Study",
    socialFitnessTip: "Trate suas amizades como treino de academia: um contato sincero por semana já mantém o músculo social forte.",
  },
  {
    id: "hfc-perfect",
    tag: "Mito da Perfeição",
    frontMyth: "Os casais e amigos mais felizes aos 80 anos em Harvard nunca brigavam?",
    backData:
      "Mito! Eles discutiam de vez em quando — mas mantinham segurança afetiva: sabiam que podiam contar um com o outro quando a vida apertava.",
    studyRef: "Waldinger & Schulz (2023)",
    socialFitnessTip: "Conflito bem reparado (método WISER) fortalece o vínculo; silêncio rancoroso desgasta.",
  },
  {
    id: "hfc-followers",
    tag: "Qualidade vs. Quantidade",
    frontMyth: "Ter 5.000 seguidores ou centenas de contatos garante proteção contra solidão?",
    backData:
      "Não. A pesquisa mostra que a qualidade e a confiança de 2 ou 3 vínculos reais protegem muito mais do que centenas de interações superficiais.",
    studyRef: "Holt-Lunstad et al. (2010 · PLOS Medicine)",
    socialFitnessTip: "Invista 10 minutos reais em 1 pessoa confiável antes de rolar 1 hora de feed.",
  },
  {
    id: "hfc-glueck",
    tag: "Esperança Científica",
    frontMyth: "Quem teve infância difícil está condenado à infelicidade na vida adulta?",
    backData:
      "Falso! A coorte Glueck (jovens de bairros vulneráveis de Boston) provou que construir vínculos seguros e mentores ao longo da vida transforma completamente a trajetória.",
    studyRef: "Vaillant (2012 · Triumphs of Experience)",
    socialFitnessTip: "Sua história não é sentença: cada fase da vida permite criar novos vínculos protetores.",
  },
  {
    id: "hfc-biology",
    tag: "Corpo & Cérebro",
    frontMyth: "Por que a solidão crônica afeta o coração e a memória, e não apenas o humor?",
    backData:
      "A solidão persistente mantém o corpo em estado de alerta de baixo grau (cortisol e inflamação), desgastando artérias e acelerando perda de memória.",
    studyRef: "Holt-Lunstad et al. (2015 · 3,4M pessoas)",
    socialFitnessTip: "Compartilhar uma preocupação com alguém de confiança literalmente baixa sua frequência cardíaca.",
  },
  {
    id: "hfc-nuance",
    tag: "Auditoria PAA v2.0",
    frontMyth: "Qual é a limitação histórica do Estudo de Harvard que a ciência honestamente aponta?",
    backData:
      "A coorte original de 1938 começou só com homens em Boston (universitários + jovens do Glueck Study). Depois foi expandida para parceiras e 1.300+ descendentes, e os achados se replicam globalmente.",
    studyRef: "Transparência PAA v2.0 · Holt-Lunstad (2010/2015)",
    socialFitnessTip: "Ciência de verdade sempre mostra o tamanho da amostra, quem participou e como foi replicada.",
  },
];

export const HARVARD_QUIZ_QUESTIONS: HarvardQuizQuestion[] = [
  {
    id: "hq-harv-1",
    question:
      "Segundo os 85+ anos do Estudo de Harvard, qual fator aos 50 anos melhor previu saúde física e bem-estar aos 80?",
    options: [
      "Nível de colesterol isolado.",
      "Satisfação e segurança nos relacionamentos próximos.",
      "Fama e número de conquistas materiais exibidas.",
    ],
    correctIndex: 1,
    studyRef: "Waldinger & Schulz (2023)",
    explanation:
      "O calor e a confiança nos relacionamentos aos 50 anos superaram biomarcadores isolados como o colesterol na predição de envelhecimento saudável.",
  },
  {
    id: "hq-harv-2",
    question:
      "Na meta-análise de Holt-Lunstad et al. (2010, PLOS Medicine, 148 estudos / ~308 mil pessoas), qual foi o efeito de ter vínculos sociais fortes?",
    options: [
      "+50% de probabilidade de sobrevivência comparado a quem tinha vínculos fracos.",
      "Efeito irrelevante sobre a saúde física.",
      "Proteção válida apenas para pessoas extrovertidas.",
    ],
    correctIndex: 0,
    studyRef: "Holt-Lunstad et al. (2010 · DOI 10.1371/journal.pmed.1000316)",
    explanation:
      "A força da integração social teve magnitude protetora comparável a grandes fatores clássicos de saúde pública.",
  },
  {
    id: "hq-harv-3",
    question:
      "O que significa 'Aptidão Social' (Social Fitness) cunhada por Waldinger & Schulz?",
    options: [
      "Ter o maior número possível de amigos nas redes sociais.",
      "Cuidar dos relacionamentos de forma ativa e contínua, como quem exercita o corpo.",
      "Nunca discordar de ninguém para evitar conflitos.",
    ],
    correctIndex: 1,
    studyRef: "Waldinger & Schulz (2023 · The Good Life)",
    explanation:
      "Amizades não se mantêm sozinhas no piloto automático: pequenas ações frequentes mantêm os vínculos vivos por décadas.",
  },
  {
    id: "hq-harv-4",
    question:
      "No protocolo WISER de Harvard para lidar com conflitos emocionais, qual é o primeiro passo ('W' — Watch)?",
    options: [
      "Responder na hora com raiva para não levar desaforo.",
      "Pausar, observar o que realmente aconteceu e separar fato de suposição.",
      "Bloquear a pessoa imediatamente sem conversar.",
    ],
    correctIndex: 1,
    studyRef: "Waldinger & Schulz (2023 · WISER)",
    explanation:
      "Observar antes de reagir interrompe o ciclo automático de ataque/defesa e abre espaço para empatia e reparo.",
  },
  {
    id: "hq-harv-5",
    question:
      "Qual foi a grande lição da aposentadoria encontrada por George Vaillant nos dados de Harvard?",
    options: [
      "Pessoas felizes após os 70 substituíram ativamente colegas de trabalho por novos amigos e propósitos.",
      "É impossível fazer novos amigos depois dos 40 anos.",
      "Isolar-se para descansar completamente protege melhor a memória.",
    ],
    correctIndex: 0,
    studyRef: "Vaillant (2012 · Triumphs of Experience)",
    explanation:
      "Manter curiosidade social, novos círculos e generatividade (apoiar gerações mais novas) protege a memória e o sentido de vida.",
  },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export interface HarvardJourneyResult {
  points: HarvardTrajectoryPoint[];
  finalWellbeing: number;
  finalCognitive: number;
  finalLonelinessRisk: number;
  completedCount: number;
  legacyTitle: string;
  legacySummary: string;
  cholesterolComparisonPt: string;
}

export function computeHarvardJourney(
  selectedChoiceIds: Partial<Record<HarvardStageId, string>>,
): HarvardJourneyResult {
  let wellbeing = 62;
  let cognitive = 68;
  let loneliness = 34;

  const points: HarvardTrajectoryPoint[] = [
    {
      age: 18,
      label: "18a",
      wellbeing,
      cognitiveHealth: cognitive,
      lonelinessRisk: loneliness,
    },
  ];

  let completedCount = 0;

  for (const stage of HARVARD_LIFE_STAGES) {
    const chosenId = selectedChoiceIds[stage.id];
    const choice = stage.choices.find((c) => c.id === chosenId);
    if (choice) {
      completedCount += 1;
      wellbeing = clamp(wellbeing + choice.deltaWellbeing, 24, 98);
      cognitive = clamp(cognitive + choice.deltaCognitive, 28, 98);
      loneliness = clamp(loneliness + choice.deltaLonelinessRisk, 6, 86);
    } else {
      // Neutral baseline projection if stage not yet answered
      wellbeing = clamp(wellbeing + 1, 24, 98);
      cognitive = clamp(cognitive - 1, 28, 98);
      loneliness = clamp(loneliness + 2, 6, 86);
    }

    const nextAge =
      stage.id === "age18"
        ? 30
        : stage.id === "age30"
          ? 50
          : stage.id === "age50"
            ? 70
            : 85;

    points.push({
      age: nextAge,
      label: `${nextAge}a`,
      wellbeing,
      cognitiveHealth: cognitive,
      lonelinessRisk: loneliness,
    });
  }

  const last = points[points.length - 1];
  let legacyTitle = "Guardião da Boa Vida";
  let legacySummary =
    "Suas escolhas protegeram o maior ativo comprovado pelos 85 anos de Harvard: vínculos confiáveis, memória lúcida e generatividade.";
  let cholesterolComparisonPt =
    "Aos 50→80 anos, sua rede afetiva atuou como escudo biológico mais forte que biomarcadores isolados.";

  if (last.wellbeing < 58) {
    legacyTitle = "Alerta da Ilha de Status";
    legacySummary =
      "O foco excessivo em status ou isolamento elevou o desgaste emocional — mas o Estudo de Harvard prova que é possível recalibrar a rota em qualquer década!";
    cholesterolComparisonPt =
      "Mesmo com metas externas cumpridas, a solidão crônica corroeu bem-estar e proteção cognitiva rumo aos 85.";
  } else if (last.wellbeing < 80) {
    legacyTitle = "Arquiteto do Equilíbrio";
    legacySummary =
      "Você equilibrou carreira, sonhos e relações confiáveis. Um passo extra em Aptidão Social ativa multiplica ainda mais sua saúde cognitiva aos 85.";
    cholesterolComparisonPt =
      "Vínculos estáveis mantiveram o estresse controlado e preservaram clareza mental na maturidade.";
  }

  return {
    points,
    finalWellbeing: last.wellbeing,
    finalCognitive: last.cognitiveHealth,
    finalLonelinessRisk: last.lonelinessRisk,
    completedCount,
    legacyTitle,
    legacySummary,
    cholesterolComparisonPt,
  };
}

export function computeSafetyNetScore(selectedRoleIds: string[]): {
  count: number;
  percent: number;
  statusLabel: string;
  guidancePt: string;
} {
  const unique = new Set(
    selectedRoleIds.filter((id) => THREE_AM_ROLES.some((r) => r.id === id)),
  );
  const count = unique.size;
  const percent = Math.round((count / THREE_AM_ROLES.length) * 100);

  if (count >= 4) {
    return {
      count,
      percent,
      statusLabel: "Rede de Proteção Robusta",
      guidancePt:
        "Você conta com múltiplos círculos de segurança afetiva — continue nutrindo esses laços com pequenos gestos de Aptidão Social.",
    };
  }
  if (count >= 2) {
    return {
      count,
      percent,
      statusLabel: "Base Segura em Construção",
      guidancePt:
        "Ter 2 ou 3 âncoras confiáveis já faz enorme diferença! Vale expandir 1 novo círculo (escola, projeto ou esporte).",
    };
  }
  return {
    count,
    percent,
    statusLabel: "Hora de Ativar Aptidão Social",
    guidancePt:
      "Muita gente passa por fases assim — comece pequeno hoje com 1 mensagem de 60 segundos para alguém que você admira ou confia.",
  };
}

export function evaluateHarvardQuiz(answers: Record<string, number>): {
  correctCount: number;
  total: number;
  percent: number;
  archetypeTitle: string;
  archetypeSummary: string;
} {
  const total = HARVARD_QUIZ_QUESTIONS.length;
  let correctCount = 0;
  for (const q of HARVARD_QUIZ_QUESTIONS) {
    if (answers[q.id] === q.correctIndex) correctCount += 1;
  }
  const percent = Math.round((correctCount / total) * 100);

  if (percent >= 80) {
    return {
      correctCount,
      total,
      percent,
      archetypeTitle: "Cientista da Boa Vida",
      archetypeSummary:
        "Você dominou os achados longitudinais de Harvard (1938–2025) e as meta-análises de Holt-Lunstad com rigor científico!",
    };
  }
  if (percent >= 60) {
    return {
      correctCount,
      total,
      percent,
      archetypeTitle: "Arquiteto de Vínculos",
      archetypeSummary:
        "Ótima base sobre Aptidão Social e método WISER — revise os 6 Neuro-Flashcards para gabaritar os dados longitudinais.",
    };
  }
  return {
    correctCount,
    total,
    percent,
    archetypeTitle: "Explorador de 85 Anos",
    archetypeSummary:
      "Os achados de Harvard costumam surpreender nossa intuição — jogue as Encruzilhadas da Vida e tente novamente!",
  };
}
