import type { PermaDimension } from "../perma-assessment.ts";
import type { CourseModuleId } from "./permaHubsData.ts";

export type SimulationKind =
  | "somatic_body_map"
  | "cognitive_illusions"
  | "harvard_85_years"
  | "social_contagion_3d"
  | "happiness_formula"
  | "hedonic_treadmill"
  | "mind_wandering"
  | "woop_if_then";

export type BodyPartId =
  | "HEAD"
  | "CHEST"
  | "ARMS"
  | "HANDS"
  | "STOMACH"
  | "LEGS"
  | "FEET";

export type Sensation = "NEUTRAL" | "HEAT" | "COLD";

export interface SomaticEmotionLevel {
  id: string;
  name: string;
  scenario: string;
  scientificMap: Record<BodyPartId, Sensation>;
  scientificExplanation: string;
}

export const SOMATIC_EMOTION_LEVELS: SomaticEmotionLevel[] = [
  {
    id: "raiva",
    name: "Raiva",
    scenario: "Quando alguém desrespeita um limite importante seu na escola ou em casa.",
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "HEAT",
      HANDS: "HEAT",
      STOMACH: "NEUTRAL",
      LEGS: "NEUTRAL",
      FEET: "NEUTRAL",
    },
    scientificExplanation:
      "A raiva prepara o corpo para ação rápida (luta ou defesa): o fluxo sanguíneo e a tensão aumentam na cabeça, peito, braços e mãos. Reconhecer esse calor cedo ajuda a pausar antes de reagir.",
  },
  {
    id: "medo",
    name: "Medo / Ansiedade",
    scenario: "Minutos antes de apresentar um trabalho ou fazer uma prova surpresa.",
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "COLD",
      HANDS: "COLD",
      STOMACH: "NEUTRAL",
      LEGS: "COLD",
      FEET: "COLD",
    },
    scientificExplanation:
      "No medo, o sistema nervoso concentra energia no peito (coração acelerado) e reduz circulação nas extremidades, deixando mãos e pés frios. Respiração com expiração longa ajuda a frear esse alarme.",
  },
  {
    id: "felicidade",
    name: "Felicidade",
    scenario: "Rir de verdade com amigos depois de concluir um projeto difícil juntos.",
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "HEAT",
      HANDS: "HEAT",
      STOMACH: "HEAT",
      LEGS: "HEAT",
      FEET: "HEAT",
    },
    scientificExplanation:
      "No estudo de Nummenmaa et al. (2014), a felicidade foi a emoção com ativação corporal mais abrangente — da cabeça aos pés — associada à sensação de energia disponível e abertura.",
  },
  {
    id: "desconexao",
    name: "Tristeza Profunda / Desconexão",
    scenario: "Um dia de exaustão emocional em que parece faltar energia até para tarefas simples.",
    scientificMap: {
      HEAD: "COLD",
      CHEST: "COLD",
      ARMS: "COLD",
      HANDS: "COLD",
      STOMACH: "COLD",
      LEGS: "COLD",
      FEET: "COLD",
    },
    scientificExplanation:
      "Estados de desânimo intenso aparecem como redução generalizada de ativação corporal (azul/frio). Se essa sensação persistir por semanas, pedir apoio a um adulto de confiança ou profissional é fundamental.",
  },
  {
    id: "amor",
    name: "Amor & Conexão",
    scenario: "Sentir-se genuinamente acolhido e compreendido por alguém querido.",
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "NEUTRAL",
      HANDS: "NEUTRAL",
      STOMACH: "HEAT",
      LEGS: "NEUTRAL",
      FEET: "NEUTRAL",
    },
    scientificExplanation:
      "O afeto seguro ativa fortemente cabeça, peito e região abdominal ('frio na barriga' / calor no peito), sinalizando segurança social e regulação emocional.",
  },
];

export interface ArticleMicroQuiz {
  tierLabel?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InteractiveScientificArticle {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  moduleId: CourseModuleId;
  permaPillar: PermaDimension;
  academyLabBadge: string;
  readingMinutes: number;
  evidenceLevel: "Alto" | "Moderado" | "Heurístico (com nuance)";
  authors: string;
  year: number;
  journal: string;
  doiOrRef: string;
  simulationKind: SimulationKind;
  narrativeIntro: string;
  keyTakeaways: string[];
  paaNuance: string;
  interactivePrompt: string;
  microQuiz: ArticleMicroQuiz;
  microQuizzes: ArticleMicroQuiz[];
  xpReward: number;
}

export const INTERACTIVE_ARTICLES: InteractiveScientificArticle[] = [
  {
    id: "cognitive-illusions-miswanting",
    code: "LAB 01 · MUSEU DE ILUSÕES",
    title: "Por que sua intuição mente sobre o que traz felicidade",
    subtitle: "Calibrador óptico a laser, Paradoxo Olímpico Prata vs. Bronze, Feed & 3 Travas Ambientais, Flashcards e Quiz",
    moduleId: "mentiras",
    permaPillar: "M",
    academyLabBadge: "Museu de Ilusões (MindLab)",
    readingMinutes: 5,
    evidenceLevel: "Alto",
    authors: "Gilbert & Wilson (2000); Medvec, Madey & Gilovich (1995); Santos & Gendler (2014)",
    year: 2000,
    journal: "JPSP / Current Directions / Yale Cognitive Science",
    doiOrRef: "10.1037/0022-3514.69.4.603",
    simulationKind: "cognitive_illusions",
    narrativeIntro:
      "Antes de falar de notas, seguidores ou dinheiro, experimente calibrar figuras ópticas com laser, testar o Paradoxo do Pódio Olímpico (Prata vs. Bronze) e ativar as 3 Travas Ambientais contra a Falácia G.I. Joe.",
    keyTakeaways: [
      "O cérebro avalia conquistas de forma relativa (contra um ponto de referência), não absoluta.",
      "Saber intelectualmente que algo é uma ilusão não desliga o viés automaticamente (Falácia G.I. Joe).",
      "Medalhistas de bronze tendem a expressar mais satisfação do que os de prata por mudarem seu ponto de comparação.",
    ],
    paaNuance:
      "A Falácia G.I. Joe explica por que apenas assistir aulas não muda o bem-estar: a redução do viés exige práticas comportamentais repetidas (rewirements) e ajuste intencional dos ambientes de comparação.",
    interactivePrompt:
      "Calibre a ilusão a laser, simule o Pódio Prata vs. Bronze, ative as 3 Travas Ambientais, vire os 6 Flashcards e vença o Quiz Detector de Vieses.",
    microQuiz: {
      tierLabel: "Conceito-Chave",
      question: "O que a ilusão de Ebbinghaus demonstra sobre a comparação social na adolescência?",
      options: [
        "Que quanto mais comparamos nas redes, mais objetivos ficamos.",
        "Que o contexto ao redor altera nossa percepção mesmo quando o valor real não mudou.",
        "Que basta ler sobre o viés uma vez para nunca mais cair nele.",
      ],
      correctIndex: 1,
      explanation:
        "Assim como os círculos externos distorcem o círculo central, os perfis que seguimos mudam nosso ponto de referência interno — mudando como sentimos nossa própria vida.",
    },
    microQuizzes: [
      {
        tierLabel: "Conceito-Chave",
        question: "O que a ilusão de Ebbinghaus demonstra sobre a comparação social na adolescência?",
        options: [
          "Que quanto mais comparamos nas redes, mais objetivos ficamos.",
          "Que o contexto ao redor altera nossa percepção mesmo quando o valor real não mudou.",
          "Que basta ler sobre o viés uma vez para nunca mais cair nele.",
        ],
        correctIndex: 1,
        explanation:
          "Assim como os círculos externos distorcem o círculo central, os perfis que seguimos mudam nosso ponto de referência interno — mudando como sentimos nossa própria vida.",
      },
      {
        tierLabel: "Vida Real",
        question: "Por que medalhistas de bronze costumam sorrir mais no pódio do que medalhistas de prata (Medvec et al., 1995)?",
        options: [
          "Porque a medalha de bronze vale mais pontos no ranking olímpico.",
          "Porque atletas de bronze comparam com 'quase ficar sem medalha', enquanto os de prata comparam com 'quase ganhar o ouro'.",
          "Porque quem ganha prata nunca treina controle emocional.",
        ],
        correctIndex: 1,
        explanation:
          "O ponto de referência contrafactual muda completamente a emoção: a mesma conquista pode parecer vitória gigante ou frustração dependendo da régua escolhida.",
      },
      {
        tierLabel: "Nuance Científica",
        question: "Segundo a Falácia G.I. Joe, qual estratégia realmente reduz a comparação social destrutiva?",
        options: [
          "Apenas assistir a um vídeo explicando que redes sociais têm filtros.",
          "Ajustar o ambiente (silenciar gatilhos de comparação) e treinar práticas repetidas (rewirements).",
          "Parar de ter qualquer objetivo ou sonho pessoal.",
        ],
        correctIndex: 1,
        explanation:
          "Saber na teoria não desliga o viés perceptivo; recalibrar referências exige mudanças práticas no ambiente e repetição comportamental.",
      },
    ],
    xpReward: 30,
  },
  {
    id: "happiness-formula-nuance",
    code: "ARTIGO ANIMADO 02 · FÓRMULA DO BEM-ESTAR",
    title: "O que realmente pesa na felicidade: genética, circunstâncias e ações intencionais",
    subtitle: "Simulação interativa da heurística 50/40/10 de Lyubomirsky e a atualização científica moderna",
    moduleId: "mentiras",
    permaPillar: "P",
    academyLabBadge: "Fórmula da Felicidade",
    readingMinutes: 4,
    evidenceLevel: "Heurístico (com nuance)",
    authors: "Lyubomirsky, Sheldon & Schkade (2005); Brown & Rohrer (2019)",
    year: 2005,
    journal: "Review of General Psychology / Journal of Happiness Studies",
    doiOrRef: "10.1037/1089-2680.9.2.111",
    simulationKind: "happiness_formula",
    narrativeIntro:
      "Você já viu o gráfico de pizza dizendo que 50% da felicidade é genética, 10% circunstâncias e 40% escolhas? Explore a simulação interativa para entender o que esse modelo acerta — e o que a ciência mais recente corrigiu.",
    keyTakeaways: [
      "Ações intencionais (hábitos, vínculos, sono, gratidão) têm grande margem prática mesmo quando não controlamos tudo.",
      "Brown & Rohrer (2019) mostraram que 50/40/10 não são fatias matemáticas rígidas: genética, ambiente e hábitos interagem entre si.",
      "Condições dignas de vida (segurança, moradia, saúde) importam muito — especialmente quando estão ausentes.",
    ],
    paaNuance:
      "Transparência PAA v2.0: tratamos 50/40/10 como modelo didático histórico, não como regra fixa. Circunstâncias estruturais e saúde mental têm peso real; hábitos atuam como alavanca prática complementar.",
    interactivePrompt:
      "Viaje pelas 3 eras científicas (2005 · 2019 · 2021+), teste builds de rotina no radar holográfico e calibre os 6 vetores dos 40% intencionais para vencer a adaptação hedônica.",
    microQuiz: {
      tierLabel: "Conceito-Chave",
      question: "Qual é a leitura cientificamente mais honesta sobre a fórmula 50/40/10?",
      options: [
        "Ela prova que condições de vida nunca importam para adolescentes.",
        "É uma heurística útil para mostrar que hábitos importam, mas genética, contexto e ações interagem de forma dinâmica.",
        "Significa que 100% da felicidade depende apenas de força de vontade.",
      ],
      correctIndex: 1,
      explanation:
        "A pesquisa contemporânea confirma que ações intencionais são uma alavanca poderosa, mas reconhece a interação real entre biologia, ambiente social e hábitos.",
    },
    microQuizzes: [
      {
        tierLabel: "Conceito-Chave",
        question: "Qual é a leitura cientificamente mais honesta sobre a fórmula 50/40/10?",
        options: [
          "Ela prova que condições de vida nunca importam para adolescentes.",
          "É uma heurística útil para mostrar que hábitos importam, mas genética, contexto e ações interagem de forma dinâmica.",
          "Significa que 100% da felicidade depende apenas de força de vontade.",
        ],
        correctIndex: 1,
        explanation:
          "A pesquisa contemporânea confirma que ações intencionais são uma alavanca poderosa, mas reconhece a interação real entre biologia, ambiente social e hábitos.",
      },
      {
        tierLabel: "Vida Real",
        question: "Um estudante faz exatamente o mesmo exercício de gratidão mecanicamente há meses e parou de sentir efeito. O que sugere o Modelo HAP (Sheldon & Lyubomirsky)?",
        options: [
          "Que gratidão não funciona para ninguém.",
          "Introduzir variedade e apreciação genuína na prática para evitar adaptação hedônica.",
          "Dobrar a quantidade de frases copiadas no piloto automático.",
        ],
        correctIndex: 1,
        explanation:
          "No Modelo HAP (Hedonic Adaptation Prevention), variedade e atenção consciente mantêm hábitos positivos vivos e eficazes ao longo do tempo.",
      },
      {
        tierLabel: "Nuance Científica",
        question: "O que Brown & Rohrer (2019) corrigiram sobre a interpretação popular dos '10% de circunstâncias'?",
        options: [
          "Mostraram que circunstâncias dignas (segurança, saúde, apoio) têm peso real e interagem diretamente com os hábitos.",
          "Provaram que o número real de circunstâncias é 0%.",
          "Concluíram que genética explica 95% de toda emoção diária.",
        ],
        correctIndex: 0,
        explanation:
          "A ciência moderna rejeita culpar o indivíduo por fatores estruturais: contexto importa muito, e ações intencionais atuam como alavanca prática complementar.",
      },
    ],
    xpReward: 30,
  },
  {
    id: "hedonic-treadmill-savoring",
    code: "ARTIGO ANIMADO 03 · ADAPTAÇÃO HEDÔNICA",
    title: "A Esteira Hedônica: por que o celular novo perde a graça em semanas",
    subtitle: "Arena cinematográfica com 4 duelos reais, 4 Power-Ups científicos, Neuro-Flashcards e Quiz Relâmpago",
    moduleId: "expectativas",
    permaPillar: "P",
    academyLabBadge: "Simulador Hedônico",
    readingMinutes: 5,
    evidenceLevel: "Alto",
    authors: "Brickman & Campbell (1971); Van Boven & Gilovich (2003); Quoidbach & Dunn (2013); Kumar et al. (2014)",
    year: 2014,
    journal: "Psychological Science / JPSP / SPPS",
    doiOrRef: "10.1177/0956797614546556",
    simulationKind: "hedonic_treadmill",
    narrativeIntro:
      "Quando desejamos muito um objeto novo, nosso cérebro prevê que o pico de alegria vai durar meses. Na prática, a adaptação hedônica nos puxa rapidamente de volta à linha de base — a menos que mudemos o tipo de investimento e ativemos os 4 Power-Ups validados pela ciência.",
    keyTakeaways: [
      "Bens materiais geram pico rápido e queda acelerada pela adaptação sensorial e comparação social.",
      "Experiências compartilhadas geram antecipação positiva (Kumar et al., 2014), memórias identitárias e menos comparação destrutiva.",
      "Savoring 3×, variedade (Modelo HAP) e Reset de Contraste de 48h (Quoidbach & Dunn, 2013) freiam a esteira hedônica.",
    ],
    paaNuance:
      "A adaptação hedônica é um mecanismo evolutivo útil (ajuda na recuperação após perdas), mas pede contramedidas conscientes (variedade, gratidão, saboreio e pausas curtas) para não anestesiar conquistas boas.",
    interactivePrompt:
      "Escolha 1 dos 4 duelos reais, ative os 4 Power-Ups científicos (com Trilha Anterior na curva), vire os 6 Neuro-Flashcards e vença o Quiz Relâmpago.",
    microQuiz: {
      tierLabel: "Conceito-Chave",
      question: "Por que experiências costumam gerar satisfação mais duradoura do que compras materiais?",
      options: [
        "Porque são sempre mais caras.",
        "Porque se tornam parte da nossa identidade, fortalecem vínculos e resistem melhor à adaptação hedônica.",
        "Porque eliminam completamente qualquer ponto de referência.",
      ],
      correctIndex: 1,
      explanation:
        "Pesquisas de Gilovich e colaboradores mostram que experiências alimentam antecipação positiva, conexão social e histórias que melhoram na memória.",
    },
    microQuizzes: [
      {
        tierLabel: "Conceito-Chave",
        question: "Por que experiências costumam gerar satisfação mais duradoura do que compras materiais?",
        options: [
          "Porque são sempre mais caras.",
          "Porque se tornam parte da nossa identidade, fortalecem vínculos e resistem melhor à adaptação hedônica.",
          "Porque eliminam completamente qualquer ponto de referência.",
        ],
        correctIndex: 1,
        explanation:
          "Pesquisas de Gilovich e colaboradores mostram que experiências alimentam antecipação positiva, conexão social e histórias que melhoram na memória.",
      },
      {
        tierLabel: "Vida Real",
        question: "Um jovem ganhou o celular dos sonhos, mas na Semana 8 já sente que é 'normal'. Qual combinação científica reacende o bem-estar sem entrar em compras compulsivas?",
        options: [
          "Trocar de modelo de celular a cada 2 meses para manter a dopamina alta.",
          "Usar o aparelho como ponte para experiências compartilhadas, praticar Savoring 3× e fazer um Reset de Contraste de 48h.",
          "Evitar qualquer momento de lazer para não criar expectativa.",
        ],
        correctIndex: 1,
        explanation:
          "Quoidbach & Dunn (2013) e Bryant & Veroff (2007) demonstram que pausas temporárias (contraste) e saboreio sensorial ativo freiam a esteira hedônica.",
      },
      {
        tierLabel: "Nuance Científica",
        question: "Qual é a função evolutiva positiva da adaptação hedônica segundo a psicologia científica (PAA v2.0)?",
        options: [
          "Ela ajuda o cérebro a se recuperar após frustrações e perdas, evitando sofrimento constante no pico máximo.",
          "Ela serve apenas para incentivar consumo infinito.",
          "Ela só ocorre em adultos acima de 40 anos.",
        ],
        correctIndex: 0,
        explanation:
          "A adaptação hedônica funciona nos dois sentidos: ela amortece dores ao longo do tempo, mas exige contramedidas conscientes para não anestesiar conquistas boas.",
      },
    ],
    xpReward: 30,
  },
  {
    id: "harvard-85-years-life-sim",
    code: "LAB 04 · ESTUDO DE HARVARD (85 ANOS)",
    title: "O Segredo da Vida: o que 85 anos de pesquisa longitudinal revelam",
    subtitle: "Simulador de decisões (18 → 85 anos), Matriz 3h da Manhã, Protocolo WISER, Neuro-Flashcards e Quiz",
    moduleId: "rewirements",
    permaPillar: "R",
    academyLabBadge: "Lab Social · Estudo de Harvard",
    readingMinutes: 6,
    evidenceLevel: "Alto",
    authors: "Waldinger & Schulz (2023); Vaillant (2012); Holt-Lunstad et al. (2010/2015)",
    year: 2023,
    journal: "The Good Life / Harvard Medical School & PLOS Medicine",
    doiOrRef: "10.1371/journal.pmed.1000316",
    simulationKind: "harvard_85_years",
    narrativeIntro:
      "Desde 1938, pesquisadores acompanharam gerações inteiras por mais de oito décadas — exames de sangue, entrevistas, carreiras e relacionamentos. Viva as encruzilhadas dos 18 aos 85 anos e treine sua Aptidão Social nas 9 dinâmicas interativas abaixo.",
    keyTakeaways: [
      "A qualidade dos relacionamentos aos 50 anos foi um preditor mais forte de saúde aos 80 do que níveis de colesterol.",
      "Solidão crônica atua como estressor fisiológico persistente (+26% risco; Holt-Lunstad et al., 2015 — 3,4M pessoas).",
      "Relacionamentos não precisam ser perfeitos: Aptidão Social e reparo WISER constroem confiança que protege o cérebro.",
    ],
    paaNuance:
      "A coorte inicial de 1938 começou majoritariamente masculina em Boston e foi depois expandida para incluir parceiras, famílias e 1.300+ descendentes. Resultados replicam-se amplamente em metanálises globais (Holt-Lunstad et al., 2010/2015).",
    interactivePrompt:
      "Jogue as 4 encruzilhadas da vida (18 → 85 anos) para gerar seu Cartão de Legado, mapeie sua Matriz 3h da Manhã, simule o Protocolo WISER e complete os Flashcards e Quiz.",
    microQuiz: {
      tierLabel: "Conceito-Chave",
      question: "Qual foi a conclusão central dos mais de 85 anos do Estudo de Harvard?",
      options: [
        "Fama e acúmulo máximo de dinheiro garantem proteção emocional na velhice.",
        "Relacionamentos calorosos e confiáveis são o principal protetor de bem-estar e longevidade saudável.",
        "Ter centenas de contatos superficiais vale mais do que 2 ou 3 amigos confiáveis.",
      ],
      correctIndex: 1,
      explanation:
        "Vínculos seguros regulam o estresse diário e protegem tanto a saúde mental quanto a saúde física ao longo das décadas.",
    },
    microQuizzes: [
      {
        tierLabel: "Conceito-Chave",
        question: "Qual foi a conclusão central dos mais de 85 anos do Estudo de Harvard?",
        options: [
          "Fama e acúmulo máximo de dinheiro garantem proteção emocional na velhice.",
          "Relacionamentos calorosos e confiáveis são o principal protetor de bem-estar e longevidade saudável.",
          "Ter centenas de contatos superficiais vale mais do que 2 ou 3 amigos confiáveis.",
        ],
        correctIndex: 1,
        explanation:
          "Vínculos seguros regulam o estresse diário e protegem tanto a saúde mental quanto a saúde física ao longo das décadas.",
      },
      {
        tierLabel: "Vida Real",
        question: "Na prática de 'Aptidão Social', qual passo do Protocolo WISER vem primeiro quando surge um atrito tenso com um amigo?",
        options: [
          "Responder na hora no impulso para vencer a discussão.",
          "W (Watch / Observar): pausar alguns segundos para perceber a emoção antes de reagir.",
          "Bloquear a pessoa para nunca mais ter desacordos.",
        ],
        correctIndex: 1,
        explanation:
          "No modelo WISER (Waldinger & Schulz, 2023), observar com pausa antes de interpretar evita escalar conflitos e protege a confiança do vínculo.",
      },
      {
        tierLabel: "Nuance Científica",
        question: "Qual é a diferença científica entre 'solitude' e 'solidão crônica' destacada nas pesquisas sobre vínculos?",
        options: [
          "São exatamente a mesma coisa — ficar sozinho 1 hora sempre faz mal.",
          "Solitude é um tempo a sós escolhido e restaurador; solidão é o desconforto subjetivo de sentir falta de conexão, mesmo em meio à multidão.",
          "Solidão só existe para quem tem poucos seguidores online.",
        ],
        correctIndex: 1,
        explanation:
          "Estar sozinho por escolha recarrega a mente; já a solidão crônica indesejada atua como estressor fisiológico persistente (+26% de risco em Holt-Lunstad et al., 2015).",
      },
    ],
    xpReward: 35,
  },
  {
    id: "christakis-social-contagion",
    code: "LAB 05 · REDES & CONTÁGIO SOCIAL",
    title: "O Poder das Conexões: como um hábito positivo viaja até 3 graus de separação",
    subtitle: "Grafo animado do efeito onda em redes escolares (Fowler & Christakis, BMJ)",
    moduleId: "rewirements",
    permaPillar: "R",
    academyLabBadge: "Lab Social · Contágio 3 Graus",
    readingMinutes: 4,
    evidenceLevel: "Moderado",
    authors: "Fowler & Christakis (2008)",
    year: 2008,
    journal: "British Medical Journal (BMJ)",
    doiOrRef: "10.1136/bmj.a2338",
    simulationKind: "social_contagion_3d",
    narrativeIntro:
      "Sua alegria e gentileza não terminam em você. Ao analisar 4.739 pessoas por 20 anos (Framingham Heart Study), Fowler e Christakis observaram que estados emocionais se propagam em ondas pela rede social.",
    keyTakeaways: [
      "1º grau (amigo próximo que fica feliz): associação de ~+15% na probabilidade de melhora do bem-estar.",
      "2º grau (amigo do amigo): associação aproximada de +10%, mesmo sem convivência direta.",
      "3º grau (amigo do amigo do amigo): associação residual de ~+6% — o clima da turma é coletivo.",
    ],
    paaNuance:
      "Estudos observacionais em redes sociais mostram associações estatísticas robustas, mas parte do efeito também envolve seleção de amigos parecidos (homofilia) e ambiente compartilhado — não é 'magia', mas influência social real.",
    interactivePrompt:
      "Escolha um gesto real de gentileza, dispare a onda luminosa pela escola e família e passe o mouse ou toque em cada personagem (Bia, Dona Cida, Seu João, Helena e Prof. Marina).",
    microQuiz: {
      tierLabel: "Conceito-Chave",
      question: "O que significa a regra dos '3 graus de influência' nas redes humanas?",
      options: [
        "Que só conseguimos ter 3 amigos verdadeiros na escola.",
        "Que nossos gestos e estados emocionais podem influenciar amigos, amigos de amigos e até um terceiro círculo.",
        "Que redes digitais substituem totalmente o encontro presencial.",
      ],
      correctIndex: 1,
      explanation:
        "O efeito onda mostra que cuidar do seu bem-estar e praticar gentileza na turma beneficia pessoas que você talvez nem imagine.",
    },
    microQuizzes: [
      {
        tierLabel: "Conceito-Chave",
        question: "O que significa a regra dos '3 graus de influência' nas redes humanas?",
        options: [
          "Que só conseguimos ter 3 amigos verdadeiros na escola.",
          "Que nossos gestos e estados emocionais podem influenciar amigos, amigos de amigos e até um terceiro círculo.",
          "Que redes digitais substituem totalmente o encontro presencial.",
        ],
        correctIndex: 1,
        explanation:
          "O efeito onda mostra que cuidar do seu bem-estar e praticar gentileza na turma beneficia pessoas que você talvez nem imagine.",
      },
      {
        tierLabel: "Vida Real",
        question: "Na comunidade escolar (porteiro, merendeira, colegas, família), qual fator mais fortaleceu o efeito positivo no estudo de Framingham?",
        options: [
          "Convivência presencial e proximidade geográfica frequente.",
          "Apenas reagir com emojis à distância sem conversar.",
          "Evitar interagir com pessoas fora do próprio grupinho.",
        ],
        correctIndex: 0,
        explanation:
          "Fowler & Christakis (2008) observaram que amigos próximos em contato regular apresentavam os maiores ganhos de bem-estar em rede (~+15% no 1º grau).",
      },
      {
        tierLabel: "Nuance Científica",
        question: "Por que o estudo de contágio social precisa ser lido com a nuance metodológica de 'homofilia'?",
        options: [
          "Porque parte da semelhança entre amigos vem de escolhermos pessoas parecidas e dividirmos o mesmo ambiente — não é 'mágica', mas influência social real.",
          "Porque o estudo foi feito apenas com 10 pessoas.",
          "Porque emoções nunca influenciam ninguém ao redor.",
        ],
        correctIndex: 0,
        explanation:
          "A leitura científica honesta combina contágio social, contexto compartilhado e seleção de vínculos — valorizando gestos concretos sem promessas mágicas.",
      },
    ],
    xpReward: 30,
  },
  {
    id: "somatic-emotion-map",
    code: "LAB 06 · LABORATÓRIO DO CORPO (NEURO-CSI)",
    title: "Onde as emoções moram no corpo: o Atlas Somático de Nummenmaa",
    subtitle: "Pinte o corpo humano e compare sua hipótese com o mapa térmico científico",
    moduleId: "hacks",
    permaPillar: "V",
    academyLabBadge: "Laboratório Somático (SomaticLab)",
    readingMinutes: 5,
    evidenceLevel: "Alto",
    authors: "Nummenmaa, Glerean, Hari & Hietanen (2014)",
    year: 2014,
    journal: "Proceedings of the National Academy of Sciences (PNAS)",
    doiOrRef: "10.1073/pnas.1321664111",
    simulationKind: "somatic_body_map",
    narrativeIntro:
      "Antes mesmo de darmos nome a uma emoção, nosso corpo já emitiu sinais físicos — calor no peito, frio nas mãos, leveza ou peso. Pesquisadores mapearam 701 participantes de diferentes culturas e descobriram assinaturas corporais surpreendentemente consistentes.",
    keyTakeaways: [
      "Emoções não são só 'coisa da cabeça': cada estado ativa padrões distintos no sistema nervoso autônomo.",
      "Interocepção (perceber sinais do corpo cedo) aumenta a granularidade emocional e reduz reações impulsivas.",
      "Regular o corpo (respiração 4-6, alongamento, água) ajuda a modular a emoção de baixo para cima.",
    ],
    paaNuance:
      "Os mapas térmicos representam médias estatísticas autorrelatadas; cada jovem pode sentir variações individuais — o valor educativo está em treinar escuta corporal curiosa e sem julgamento.",
    interactivePrompt:
      "Passe o mouse ou toque em cada uma das 14 silhuetas para abrir o Raio-X das Cores em português, veja o mapa original da PNAS ou teste sua hipótese no Desafio emBODY.",
    microQuiz: {
      tierLabel: "Conceito-Chave",
      question: "Por que treinar a percepção corporal (interocepção) ajuda adolescentes a lidar com ansiedade?",
      options: [
        "Porque elimina qualquer sensação de medo para sempre.",
        "Porque permite notar o alarme físico cedo e aplicar regulação (como respiração 4-6) antes da sobrecarga.",
        "Porque prova que emoções não têm relação com o corpo.",
      ],
      correctIndex: 1,
      explanation:
        "Perceber peito acelerado ou mãos frias como um sinal biológico normal tira o susto e abre espaço para estratégias práticas de regulação.",
    },
    microQuizzes: [
      {
        tierLabel: "Conceito-Chave",
        question: "Por que treinar a percepção corporal (interocepção) ajuda adolescentes a lidar com ansiedade?",
        options: [
          "Porque elimina qualquer sensação de medo para sempre.",
          "Porque permite notar o alarme físico cedo e aplicar regulação (como respiração 4-6) antes da sobrecarga.",
          "Porque prova que emoções não têm relação com o corpo.",
        ],
        correctIndex: 1,
        explanation:
          "Perceber peito acelerado ou mãos frias como um sinal biológico normal tira o susto e abre espaço para estratégias práticas de regulação.",
      },
      {
        tierLabel: "Vida Real",
        question: "Antes de apresentar um seminário, você percebe coração disparado e mãos geladas. Segundo o Atlas Somático de Nummenmaa (2014), o que está acontecendo?",
        options: [
          "Sinal fisiológico clássico do medo/ansiedade concentrando energia no tronco e reduzindo fluxo nas extremidades.",
          "Prova de que você não estudou nada para o trabalho.",
          "Uma reação que só acontece em pessoas sem talento.",
        ],
        correctIndex: 0,
        explanation:
          "Reconhecer o padrão corporal do medo reduz o pânico secundário e permite acionar uma regulação bottom-up (expiração longa 4-6).",
      },
      {
        tierLabel: "Nuance Científica",
        question: "Como interpretar corretamente os mapas térmicos da PNAS (2014) no autoconhecimento juvenil?",
        options: [
          "Como médias estatísticas úteis para treinar escuta corporal curiosa, respeitando variações individuais.",
          "Como um exame médico obrigatório idêntico para todas as pessoas.",
          "Como substituto de acompanhamento psicológico em crises persistentes.",
        ],
        correctIndex: 0,
        explanation:
          "Cada jovem pode sentir variações próprias; o objetivo é aumentar a granularidade emocional — e buscar apoio humano quando sinais de exaustão persistirem.",
      },
    ],
    xpReward: 35,
  },
  {
    id: "wandering-mind-attention",
    code: "ARTIGO ANIMADO 07 · ATENÇÃO & PRESENÇA",
    title: "A mente que divaga: por que viver no piloto automático custa caro ao humor",
    subtitle: "Radar orbital de atenção, 4 bipes (Science 46,9%), Âncora 3-2-1 de 60s, Canal do Flow, Flashcards e Quiz",
    moduleId: "hacks",
    permaPillar: "E",
    academyLabBadge: "Radar de Atenção Plena",
    readingMinutes: 5,
    evidenceLevel: "Alto",
    authors: "Killingsworth & Gilbert (2010); Mark et al. (2008); Csikszentmihalyi (1990)",
    year: 2010,
    journal: "Science / ACM CHI / Annual Review of Psychology",
    doiOrRef: "10.1126/science.1192439",
    simulationKind: "mind_wandering",
    narrativeIntro:
      "Usando um aplicativo que fazia perguntas aleatórias ao longo do dia para mais de 2.250 pessoas, pesquisadores descobriram que a mente humana passa quase metade do tempo (46,9%) fora do agora. Explore o Radar Vivo, responda aos 4 bipes e calibre seu Canal do Flow.",
    keyTakeaways: [
      "Em média, a mente divaga em ~46,9% das horas acordadas (e pelo menos 30% em quase toda atividade).",
      "As pessoas relataram menor felicidade quando a mente vagava, especialmente em ruminações neutras ou negativas.",
      "Âncoras breves de 60 segundos (respiração, savoring, monotarefa) trazem a atenção de volta sem rigidez.",
    ],
    paaNuance:
      "Divagação criativa intencional (sonhar acordado sobre um projeto prazeroso) difere da ruminação ansiosa involuntária. O foco aqui é reconhecer quando o piloto automático está drenando seu bem-estar.",
    interactivePrompt:
      "Calibre o Radar de Presença, responda aos 4 bipes simulados (Science 2010), faça a Âncora 3-2-1 de 60s, explore o Mapa do Flow e complete Flashcards e Quiz.",
    microQuiz: {
      tierLabel: "Conceito-Chave",
      question: "Segundo Killingsworth & Gilbert (2010), aproximadamente quanto tempo nossa mente passa divagando fora do presente?",
      options: [
        "Apenas cerca de 5% do dia.",
        "Quase metade do tempo acordado (~46,9%).",
        "Somente quando estamos entediados na escola.",
      ],
      correctIndex: 1,
      explanation:
        "Quase metade do tempo estamos mentalmente longe da tarefa atual — por isso treinar pequenas âncoras de presença faz diferença real no bem-estar.",
    },
    microQuizzes: [
      {
        tierLabel: "Conceito-Chave",
        question: "Segundo Killingsworth & Gilbert (2010), aproximadamente quanto tempo nossa mente passa divagando fora do presente?",
        options: [
          "Apenas cerca de 5% do dia.",
          "Quase metade do tempo acordado (~46,9%).",
          "Somente quando estamos entediados na escola.",
        ],
        correctIndex: 1,
        explanation:
          "Quase metade do tempo estamos mentalmente longe da tarefa atual — por isso treinar pequenas âncoras de presença faz diferença real no bem-estar.",
      },
      {
        tierLabel: "Vida Real",
        question: "Qual ajuste simples de rotina mais reduz a divagação ansiosa durante os estudos ou conversas?",
        options: [
          "Manter 4 chats abertos para não perder nenhuma notificação.",
          "Silenciar alertas por blocos curtos e usar âncoras sensoriais de 60 segundos.",
          "Tentar nunca ter nenhum pensamento espontâneo à força.",
        ],
        correctIndex: 1,
        explanation:
          "Menos interrupções digitais e retornos gentis ao presente diminuem a fragmentação da atenção sem exigir perfeição.",
      },
      {
        tierLabel: "Nuance Científica",
        question: "Todo tipo de 'sonhar acordado' prejudica o bem-estar segundo a ciência?",
        options: [
          "Não: divagação criativa intencional difere da ruminação ansiosa involuntária no piloto automático.",
          "Sim: imaginar qualquer projeto futuro sempre causa infelicidade.",
          "Sim: apenas tarefas matemáticas mantêm a mente saudável.",
        ],
        correctIndex: 0,
        explanation:
          "Imaginar projetos criativos com intenção é útil; o custo emocional documentado na Science vem da mente que escapa sem querer para preocupações repetitivas.",
      },
    ],
    xpReward: 30,
  },
  {
    id: "woop-if-then-architecture",
    code: "ARTIGO ANIMADO 08 · DESIGN DE HÁBITOS",
    title: "WOOP & Intenções SE-ENTÃO: por que sonhar sem plano trava a mudança",
    subtitle: "Curva 21 dias (Fantasia vs. WOOP), Cascata de 5 Dominós, Cartão WOOP real + Fricção Ambiental, Flashcards e Quiz",
    moduleId: "habitos",
    permaPillar: "A",
    academyLabBadge: "Arquiteto WOOP",
    readingMinutes: 5,
    evidenceLevel: "Alto",
    authors: "Oettingen (2014); Gollwitzer & Sheeran (2006); Wood & Neal (2007); Lally et al. (2010)",
    year: 2006,
    journal: "Advances in Experimental Social Psychology / JPSP",
    doiOrRef: "10.1016/S0065-2601(06)38002-1",
    simulationKind: "woop_if_then",
    narrativeIntro:
      "Fantasias puramente positivas relaxam o cérebro como se a meta já tivesse sido cumprida, reduzindo a energia para agir. Compare as curvas de 21 dias, alinhe os 5 dominós e construa seu Cartão WOOP real salvo para esta semana.",
    keyTakeaways: [
      "Meta-análise de 94 estudos (Gollwitzer & Sheeran, 2006) encontrou efeito médio-grande (d = 0,65) das intenções SE-ENTÃO.",
      "Nomear o obstáculo interno ANTES que ele aconteça cria um atalho neural de resposta automática.",
      "Reduzir fricção do ambiente (deixar livro visível, afastar o celular) economiza força de vontade.",
    ],
    paaNuance:
      "WOOP é uma técnica de autorregulação comportamental testada inclusive em escolas com adolescentes (Duckworth et al., 2013), mas metas precisam ser realistas e escolhidas com autonomia pelo jovem.",
    interactivePrompt:
      "Compare Fantasia Pura vs. WOOP na curva de 21 dias, alinhe os 5 Dominós, salve seu Cartão WOOP + Fricção Ambiental e vença Flashcards e Quiz.",
    microQuiz: {
      tierLabel: "Conceito-Chave",
      question: "Por que incluir o 'O' (Obstáculo interno) no método WOOP melhora os resultados?",
      options: [
        "Para deixar o estudante pessimista e desistir rápido.",
        "Porque prepara o cérebro com uma resposta concreta ('SE X acontecer, ENTÃO faço Y') para o momento crítico.",
        "Porque substitui a necessidade de ter qualquer meta.",
      ],
      correctIndex: 1,
      explanation:
        "O contraste mental une o desejo positivo ao obstáculo real e transforma a intenção em ação concreta quando o gatilho aparece.",
    },
    microQuizzes: [
      {
        tierLabel: "Conceito-Chave",
        question: "Por que incluir o 'O' (Obstáculo interno) no método WOOP melhora os resultados?",
        options: [
          "Para deixar o estudante pessimista e desistir rápido.",
          "Porque prepara o cérebro com uma resposta concreta ('SE X acontecer, ENTÃO faço Y') para o momento crítico.",
          "Porque substitui a necessidade de ter qualquer meta.",
        ],
        correctIndex: 1,
        explanation:
          "O contraste mental une o desejo positivo ao obstáculo real e transforma a intenção em ação concreta quando o gatilho aparece.",
      },
      {
        tierLabel: "Vida Real",
        question: "Qual destes exemplos representa uma verdadeira intenção de implementação SE-ENTÃO (Gollwitzer & Sheeran, 2006)?",
        options: [
          "'Vou tentar ser mais disciplinado este mês.'",
          "'SE eu sentir vontade de abrir redes sociais às 19h, ENTÃO vou deixar o celular na sala e ler 2 páginas.'",
          "'Vou sonhar com a nota máxima antes de dormir.'",
        ],
        correctIndex: 1,
        explanation:
          "Planos SE-ENTÃO ligam um gatilho específico a uma ação concreta de baixa fricção, automatizando o primeiro passo.",
      },
      {
        tierLabel: "Nuance Científica",
        question: "Por que apenas fantasiar sobre o sucesso pode paradoxalmente reduzir o esforço real (Oettingen, 2014)?",
        options: [
          "Porque fantasias puramente positivas relaxam a pressão arterial e sinalizam ao cérebro que a meta já foi alcançada.",
          "Porque desejar coisas boas é proibido pela psicologia.",
          "Porque metas só funcionam quando são impostas por outras pessoas.",
        ],
        correctIndex: 0,
        explanation:
          "O Contraste Mental mantém a inspiração viva, mas aciona energia prática ao confrontar o desejo com o obstáculo real do dia a dia.",
      },
    ],
    xpReward: 30,
  },
];

export interface ModuleNarrativeBrief {
  moduleId: CourseModuleId;
  chapterTag: string;
  narrativeTitle: string;
  narrativeStory: string;
  learningSciencePrinciple: string;
  featuredPermaPillar: PermaDimension;
  featuredArticleId: string;
  moduleQuestTitle: string;
  moduleQuestAction: string;
}

export const MODULE_NARRATIVE_BRIEFS: Record<CourseModuleId, ModuleNarrativeBrief> = {
  mentiras: {
    moduleId: "mentiras",
    chapterTag: "Narrativa de Aprendizagem · Capítulo 01",
    narrativeTitle: "Desativando a lente distorcida do Miswanting",
    narrativeStory:
      "A ciência da aprendizagem mostra que crenças intuitivas só mudam quando você experimenta o erro em primeira mão. Antes de memorizar teorias, teste sua própria percepção no Museu de Ilusões e calibre sua bússola no pilar de Propósito (M).",
    learningSciencePrinciple: "Conflito Cognitivo Construtivo + Evidência Experiencial",
    featuredPermaPillar: "M",
    featuredArticleId: "cognitive-illusions-miswanting",
    moduleQuestTitle: "Caçador de Ilusões",
    moduleQuestAction: "Calibre 1 ilusão óptica no laboratório animado e complete o micro-quiz (+30 XP).",
  },
  expectativas: {
    moduleId: "expectativas",
    chapterTag: "Narrativa de Aprendizagem · Capítulo 02",
    narrativeTitle: "Saindo do piloto automático da Esteira Hedônica",
    narrativeStory:
      "Seu cérebro foi projetado para se acostumar rápido — tanto com uma conquista quanto com um objeto novo. Explore o simulador da Esteira Hedônica para ver como experiências e Savoring quebram o ciclo da comparação.",
    learningSciencePrinciple: "Visualização Dinâmica de Curvas + Transferência para o Cotidiano",
    featuredPermaPillar: "P",
    featuredArticleId: "hedonic-treadmill-savoring",
    moduleQuestTitle: "Freio na Esteira",
    moduleQuestAction: "Simule a curva hedônica e registre 1 momento de Savoring no Estúdio PERMA+V.",
  },
  rewirements: {
    moduleId: "rewirements",
    chapterTag: "Narrativa de Aprendizagem · Capítulo 03",
    narrativeTitle: "Testando no laboratório o que realmente sustenta o bem-estar",
    narrativeStory:
      "Não acredite apenas em frases motivacionais: rode a simulação de 85 anos do Estudo de Harvard e observe o efeito onda de 3 graus nas redes sociais. Depois, transforme o aprendizado em 1 gesto real de vínculo no pilar R.",
    learningSciencePrinciple: "Aprendizagem Baseada em Simulação + Prática Pró-Social",
    featuredPermaPillar: "R",
    featuredArticleId: "harvard-85-years-life-sim",
    moduleQuestTitle: "Arquiteto de Vínculos",
    moduleQuestAction: "Execute a simulação de Harvard (85 anos) e pratique 1 ferramenta do pilar R.",
  },
  hacks: {
    moduleId: "hacks",
    chapterTag: "Narrativa de Aprendizagem · Capítulo 04",
    narrativeTitle: "Ouvindo o corpo e ancorando a mente que divaga",
    narrativeStory:
      "Quando a ansiedade aperta ou a mente foge para mil abas abertas, o corpo avisa antes. Entre no Laboratório Somático para mapear emoções no corpo e pratique o Freio Biológico 4-6 no pilar de Vitalidade (V).",
    learningSciencePrinciple: "Interocepção Guiada + Regulação Somática Bottom-Up",
    featuredPermaPillar: "V",
    featuredArticleId: "somatic-emotion-map",
    moduleQuestTitle: "Explorador Somático",
    moduleQuestAction: "Mapeie 1 emoção no Laboratório do Corpo e faça a Respiração 4-6 no pilar V.",
  },
  habitos: {
    moduleId: "habitos",
    chapterTag: "Narrativa de Aprendizagem · Capítulo 05",
    narrativeTitle: "De intenção bonita a arquitetura real de hábitos",
    narrativeStory:
      "Conhecimento sem ambiente favorável vira apenas boa intenção. Teste o simulador WOOP + SE-ENTÃO para ver por que antecipar obstáculos dobra a consistência, e grave seu Primeiro Dominó no pilar de Realizações (A).",
    learningSciencePrinciple: "Contraste Mental + Intenções de Implementação (SE-ENTÃO)",
    featuredPermaPillar: "A",
    featuredArticleId: "woop-if-then-architecture",
    moduleQuestTitle: "Engenheiro do Primeiro Dominó",
    moduleQuestAction: "Monte seu plano SE-ENTÃO no simulador WOOP e conclua 1 ferramenta do pilar A.",
  },
};

export function getInteractiveArticleById(
  id: string | undefined,
): InteractiveScientificArticle {
  return (
    INTERACTIVE_ARTICLES.find((a) => a.id === id) ?? INTERACTIVE_ARTICLES[0]
  );
}

export function getInteractiveArticlesForModule(
  moduleId: string,
): InteractiveScientificArticle[] {
  const matched = INTERACTIVE_ARTICLES.filter((a) => a.moduleId === moduleId);
  return matched.length > 0 ? matched : INTERACTIVE_ARTICLES.slice(0, 2);
}

export function getModuleNarrativeBrief(moduleId: string): ModuleNarrativeBrief {
  return (
    MODULE_NARRATIVE_BRIEFS[moduleId as CourseModuleId] ??
    MODULE_NARRATIVE_BRIEFS.mentiras
  );
}
