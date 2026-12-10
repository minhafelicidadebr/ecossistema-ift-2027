export type AudienceId =
  | "cidadao"
  | "escolas"
  | "empresas"
  | "governo"
  | "comunidades"
  | "oscs";

export interface FptPetalPalette {
  /** Exact sampled HEX from the official Instituto Felicidade para Todos logo */
  hex: string;
  /** WCAG AA (>= 4.5:1) accessible ink color on warm cream (#FAF9F5 / #FFFFFF) */
  inkHex: string;
  /** Subtle tint surface for active states on light mode */
  softBg: string;
  /** Subtle hairline border for active state */
  borderHex: string;
  /** Soft ambient glow rgba for warm prism aura */
  glowRgba: string;
  /** Official petal name */
  petalName: string;
}

export const FPT_LOGO_PETALS = {
  magenta: {
    hex: "#D71765",
    inkHex: "#A6114E",
    softBg: "#FDF2F7",
    borderHex: "#F5B8D2",
    glowRgba: "rgba(215, 23, 101, 0.14)",
    petalName: "Magenta FPT",
  },
  cyan: {
    hex: "#00C2CB",
    inkHex: "#0B6E75",
    softBg: "#EFFCFC",
    borderHex: "#A5E8EC",
    glowRgba: "rgba(0, 194, 203, 0.14)",
    petalName: "Ciano FPT",
  },
  sun: {
    hex: "#FFBD0C",
    inkHex: "#8A5A00",
    softBg: "#FFFBEB",
    borderHex: "#F7DC88",
    glowRgba: "rgba(255, 189, 12, 0.18)",
    petalName: "Sol FPT",
  },
  green: {
    hex: "#4EAD2B",
    inkHex: "#2A6B14",
    softBg: "#F2FAF0",
    borderHex: "#B4E0A4",
    glowRgba: "rgba(78, 173, 43, 0.14)",
    petalName: "Verde FPT",
  },
  amber: {
    hex: "#FEA917",
    inkHex: "#965400",
    softBg: "#FFF7EB",
    borderHex: "#FAD28C",
    glowRgba: "rgba(254, 169, 23, 0.16)",
    petalName: "Âmbar FPT",
  },
} as const satisfies Record<string, FptPetalPalette>;

export interface VerifiedProofMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const VERIFIED_FPT_PROOF_METRICS: readonly VerifiedProofMetric[] = [
  {
    id: "fib-world-record",
    value: "110.000+",
    label: "Pessoas pesquisadas",
    detail: "Recorde mundial na aplicação da Pesquisa FIB",
  },
  {
    id: "municipalities",
    value: "219+",
    label: "Municípios mapeados",
    detail: "Diagnóstico territorial de bem-estar no Brasil",
  },
  {
    id: "organizations",
    value: "700+",
    label: "Organizações atendidas",
    detail: "Empresas, escolas e instituições públicas",
  },
  {
    id: "ods-projects",
    value: "1.300+",
    label: "Projetos conectados aos ODS",
    detail: "Alinhados aos 17 Objetivos da Agenda 2030",
  },
];

export interface KineticEvidenceItem {
  id: string;
  track: "custos" | "beneficios";
  lead: string;
  quoteOrFact: string;
  source: string;
  isQuote?: boolean;
}

export const DUAL_KINETIC_EVIDENCE: readonly KineticEvidenceItem[] = [
  // Track 1: Custos reais de não promover saúde mental e bem-estar
  {
    id: "custo-oms-global",
    track: "custos",
    lead: "1 bilhão+",
    quoteOrFact:
      "de pessoas vivem com transtornos mentais no mundo — ansiedade e depressão lideram a carga global.",
    source: "OMS · World Mental Health Report",
  },
  {
    id: "custo-inss-brasil",
    track: "custos",
    lead: "472 mil+",
    quoteOrFact:
      "afastamentos trabalhistas por saúde mental registrados no Brasil em 2024 — recorde da década.",
    source: "MPS / INSS Brasil (2024)",
  },
  {
    id: "custo-adolescentes",
    track: "custos",
    lead: "1 em cada 7",
    quoteOrFact:
      "adolescentes (10 a 19 anos) convive com sofrimento emocional sem apoio preventivo estruturado.",
    source: "OMS / UNICEF",
  },
  {
    id: "custo-produtividade",
    track: "custos",
    lead: "US$ 1 trilhão/ano",
    quoteOrFact:
      "perdidos na economia global por queda de produtividade ligada à ansiedade e depressão.",
    source: "OMS · Mental Health at Work",
  },
  {
    id: "custo-nr1-nr28",
    track: "custos",
    lead: "NR-1 · GRO/PGR",
    quoteOrFact:
      "“Gestão de riscos psicossociais no trabalho é exigência legal vigente — sujeita a autuações da NR-28 e impacto cascata no FAP/INSS.”",
    source: "Portaria MTE nº 1.419/2024 · NR-28",
    isQuote: true,
  },

  // Track 2: Benefícios comprovados e citações científicas entre aspas
  {
    id: "beneficio-harvard-85",
    track: "beneficios",
    lead: "Estudo de Harvard (+85 anos)",
    quoteOrFact:
      "“Relacionamentos saudáveis e consistentes são o maior preditor de saúde duradoura, proteção cerebral e felicidade ao longo da vida.”",
    source: "Harvard Study of Adult Development · Waldinger & Schulz",
    isQuote: true,
  },
  {
    id: "beneficio-ciencia-habitos",
    track: "beneficios",
    lead: "Ciência do Bem-Estar",
    quoteOrFact:
      "“Felicidade não depende apenas do que acontece com você: micro-hábitos diários de 3 a 10 minutos treinam o cérebro para bem-estar real.”",
    source: "Literatura em Psicologia Positiva e Rewirements",
    isQuote: true,
  },
  {
    id: "beneficio-roi-oms",
    track: "beneficios",
    lead: "Retorno de 4 para 1",
    quoteOrFact:
      "“Cada US$ 1 investido em prevenção e cuidado em saúde mental retorna US$ 4 em saúde e produtividade.”",
    source: "OMS / The Lancet Psychiatry",
    isQuote: true,
  },
  {
    id: "beneficio-gallup-trabalho",
    track: "beneficios",
    lead: "+23% lucratividade",
    quoteOrFact:
      "“Equipes no quartil superior de engajamento registram, em média, +23% de lucratividade, +18% de produtividade em vendas, -78% de absenteísmo e -21% a -51% de rotatividade.”",
    source: "Gallup, meta-análise Q12 (11ª ed., 2024)",
    isQuote: true,
  },
  {
    id: "beneficio-casel-escolas",
    track: "beneficios",
    lead: "+11 pontos percentis",
    quoteOrFact:
      "“Programas socioemocionais estruturados na escola elevam o desempenho acadêmico e fortalecem empatia e convivência.”",
    source: "Meta-análise CASEL · Durlak et al. (213 escolas)",
    isQuote: true,
  },
  {
    id: "beneficio-natureza-120",
    track: "beneficios",
    lead: "120 min/semana",
    quoteOrFact:
      "“Duas horas semanais em contato com a natureza elevam de forma mensurável a saúde percebida e o bem-estar subjetivo.”",
    source: "White et al., Scientific Reports / Nature (n = 19.806)",
    isQuote: true,
  },
];

export interface RecommendedSolution {
  id: string;
  tag: string;
  title: string;
  summary: string;
  route: string;
  ctaLabel: string;
  isUniversalFoundation?: boolean;
}

export interface WelcomeVideoChapter {
  id: string;
  timecode: string;
  heading: string;
  caption: string;
}

export interface NeuroMicroOption {
  id: string;
  label: string;
  neuroscienceInsight: string;
  microPractice60s: string;
  recommendedRoute: string;
  recommendedLabel: string;
}

export interface NeuroMicroExercise {
  prompt: string;
  helper: string;
  options: readonly NeuroMicroOption[];
}

export interface SubTriageOption {
  id: string;
  label: string;
  shortDesc: string;
  alegriaOpening: string;
  highlightQuote?: {
    quote: string;
    attribution: string;
  };
  specializedSolutions: readonly RecommendedSolution[];
  alegriaChatPrompt: string;
}

export interface AudienceDoor {
  id: AudienceId;
  shortTitle: string;
  fullTitle: string;
  doorSubtitle: string;
  freePromise: string;
  petal: FptPetalPalette;
  defaultSubTriageId: string;
  subTriages: readonly SubTriageOption[];
  welcomeVideoChapters: readonly WelcomeVideoChapter[];
  neuroExercise: NeuroMicroExercise;
  complementaryActions: readonly {
    label: string;
    detail: string;
    route: string;
  }[];
}

export const UNIVERSAL_MODULE_1_FOUNDATION: RecommendedSolution = {
  id: "modulo-1-introducao",
  tag: "Base gratuita para todos",
  title: "7 Formações em Ciência da Felicidade · Comece pela Formação 01",
  summary:
    "Porta de entrada universal para cidadãos, estudantes, educadores e gestores: conheça as 7 Formações científicas e inicie gratuitamente pela Formação 01 (Introdutória).",
  route: "/ciencia-da-felicidade",
  ctaLabel: "Conhecer as 7 Formações",
  isUniversalFoundation: true,
};

export const AUDIENCE_DOORS: readonly AudienceDoor[] = [
  {
    id: "cidadao",
    shortTitle: "Cidadão & Famílias",
    fullTitle: "Felicidade para Todos · Cidadão & Famílias",
    doorSubtitle:
      "Diagnósticos de bem-estar, formações gamificadas com premiações e trilhas para adolescentes e famílias",
    freePromise: "Formações gratuitas e gamificadas em bem-estar com premiações e diagnósticos",
    petal: FPT_LOGO_PETALS.sun,
    defaultSubTriageId: "jovem",
    subTriages: [
      {
        id: "jovem",
        label: "Sou Jovem ou Adolescente",
        shortDesc: "Trilha interativa, laboratório e Provinha da Alegria",
        alegriaOpening:
          "Olá! Eu sou a Sra. AlegrIA. Separei a trilha de Ciência do Bem-Estar para Jovens com práticas rápidas de 5 minutos, laboratório interativo e o Módulo 1 gratuito para você começar sem pressão.",
        highlightQuote: {
          quote:
            "“A felicidade não é resultado automático de notas perfeitas ou curtidas: o cérebro aprende bem-estar com micro-hábitos diários de atenção, gratidão e vínculos reais.”",
          attribution: "Síntese em Psicologia Positiva e Ciência do Bem-Estar",
        },
        specializedSolutions: [
          {
            id: "trilha-jovens-bem-estar",
            tag: "Especial para jovens",
            title: "Ciência do Bem-Estar para Jovens e Adolescentes",
            summary:
              "5 módulos práticos sobre mente, expectativas, ansiedade digital, propósito e hábitos — com jogos cognitivos e Provinha da Alegria.",
            route: "/ciencia-do-bem-estar",
            ctaLabel: "Entrar na trilha jovem",
          },
          {
            id: "diagnostico-perma-jovem",
            tag: "3 minutos",
            title: "Meu Radar de Bem-Estar (PERMA+V) & Laboratório",
            summary:
              "Mapeie suas 6 dimensões de florescimento e teste ferramentas de respiração, forças pessoais e desafio de 21 dias.",
            route: "/perma",
            ctaLabel: "Fazer meu radar gratuito",
          },
        ],
        alegriaChatPrompt:
          "Sou jovem/adolescente e quero começar na Ciência do Bem-Estar gratuita. Qual micro-prática de 5 minutos você recomenda para hoje?",
      },
      {
        id: "familia-adulto",
        label: "Sou Pai, Mãe ou Adulto",
        shortDesc: "Bem-estar pessoal, rotina familiar e 7 Eixos",
        alegriaOpening:
          "Que alegria receber você! Para adultos e famílias, recomendo iniciar pelo Módulo 1 de Introdução à Ciência da Felicidade, conhecer o Diagnóstico PERMA+V e acompanhar o guia prático para dialogar com filhos e jovens em casa.",
        highlightQuote: {
          quote:
            "“Relacionamentos saudáveis e conversas de qualidade dentro de casa são o maior fator de proteção para a saúde emocional ao longo de toda a vida.”",
          attribution: "Estudo de Harvard sobre Desenvolvimento Adulto (+85 anos)",
        },
        specializedSolutions: [
          {
            id: "perma-familia",
            tag: "Autoconhecimento",
            title: "Diagnóstico Científico de Bem-Estar (PERMA+V)",
            summary:
              "Avalie Emoções Positivas, Engajamento, Relacionamentos, Significado, Realização e Vitalidade com plano prático de 7 dias.",
            route: "/perma",
            ctaLabel: "Fazer diagnóstico PERMA+V",
          },
          {
            id: "jornada-cidadao-familia",
            tag: "Famílias e sociedade",
            title: "Trilha Jovens para Compartilhar em Família",
            summary:
              "Acesse gratuitamente o conteúdo juvenil com proteção LGPD Art. 14 para praticar em casa junto com filhos e sobrinhos.",
            route: "/ciencia-do-bem-estar",
            ctaLabel: "Ver trilha para famílias",
          },
        ],
        alegriaChatPrompt:
          "Sou pai/mãe/adulto e quero aplicar a Ciência da Felicidade na minha rotina e na minha família. Por onde começo gratuitamente?",
      },
    ],
    welcomeVideoChapters: [
      {
        id: "cid-1",
        timecode: "0:00",
        heading: "Boas-vindas da Sra. AlegrIA",
        caption:
          "“Felicidade é uma habilidade treinável — e aqui você aprende com ciência real, de graça e no seu ritmo.”",
      },
      {
        id: "cid-2",
        timecode: "0:12",
        heading: "Base comum + trilha certa",
        caption:
          "“O Módulo 1 abre as portas para todo adulto e família; jovens entram direto em laboratórios interativos e na Provinha da Alegria.”",
      },
      {
        id: "cid-3",
        timecode: "0:24",
        heading: "3 a 10 minutos por dia",
        caption:
          "“Micro-práticas consistentes ativam neuroplasticidade e fortalecem vínculos reais — sem fórmulas mágicas e sem cobrança.”",
      },
    ],
    neuroExercise: {
      prompt: "Qual é o maior ladrão de energia emocional na sua semana hoje?",
      helper:
        "Escolha 1 opção para ver como a ciência da felicidade se transforma em uma ação prática de 60 segundos:",
      options: [
        {
          id: "comparacao-telas",
          label: "Excesso de telas e comparação",
          neuroscienceInsight:
            "A comparação social contínua hiperativa circuitos de ameaça e reduz a satisfação com conquistas reais (efeito de referência distorcida).",
          microPractice60s:
            "Regra 1-1-1 agora: desligue notificações por 20 minutos e escreva 1 experiência real pela qual você se sente grato hoje.",
          recommendedRoute: "/ciencia-do-bem-estar",
          recommendedLabel: "Explorar módulo de hábitos saudáveis",
        },
        {
          id: "rotina-ansiosa",
          label: "Mente acelerada e cansaço mental",
          neuroscienceInsight:
            "Estresse sustentado reduz a eficiência do córtex pré-frontal. A expiração prolongada aciona o nervo vago e reduz o cortisol rapidamente.",
          microPractice60s:
            "Faça 3 ciclos agora: inspire em 4 segundos e expire devagar em 6 segundos antes de continuar sua tarefa.",
          recommendedRoute: "/breathing",
          recommendedLabel: "Abrir laboratório de respiração",
        },
        {
          id: "falta-conexao",
          label: "Pouco tempo de conexão verdadeira",
          neuroscienceInsight:
            "O Estudo de Harvard (+85 anos) mostra que micro-momentos de atenção plena com alguém importante protegem saúde física e emocional.",
          microPractice60s:
            "Envie hoje uma mensagem genuína de 2 linhas para alguém que faz diferença na sua vida agradecendo por algo específico.",
          recommendedRoute: "/gratitude",
          recommendedLabel: "Abrir diário de gratidão",
        },
      ],
    },
    complementaryActions: [
      {
        label: "Provinha da Alegria & Diplominha",
        detail: "Teste seus conhecimentos com nota na hora e certificado simbólico em PDF.",
        route: "/provinha-da-alegria",
      },
      {
        label: "Sociedade Mais Feliz",
        detail: "Conheça o movimento gratuito que conecta bem-estar cidadão a experiências culturais.",
        route: "/sociedade-feliz",
      },
    ],
  },
  {
    id: "escolas",
    shortTitle: "Escolas & Educadores",
    fullTitle: "Felicidade para Todos · Escolas & Educadores",
    doorSubtitle:
      "Formações educacionais para professores e estudantes com o Estúdio Educador com IA",
    freePromise: "Formações docentes e estudantis + Estúdio Educador com IA gratuitos",
    petal: FPT_LOGO_PETALS.cyan,
    defaultSubTriageId: "gestao-escolar",
    subTriages: [
      {
        id: "gestao-escolar",
        label: "Gestão Escolar ou Rede",
        shortDesc: "Implantação gratuita na escola com LGPD Art. 14",
        alegriaOpening:
          "Bem-vindos! Qualquer escola pode adotar nosso aplicativo gratuitamente com apoio da Inteligência Artificial, criação de mídias educativas e proteção total aos dados de menores (LGPD Art. 14, sem ranking individual).",
        highlightQuote: {
          quote:
            "“Escolas que integram educação socioemocional estruturada registram ganho médio de +11 pontos percentis no desempenho acadêmico e melhora concreta no clima escolar.”",
          attribution: "Meta-análise CASEL · Durlak et al. (213 escolas)",
        },
        specializedSolutions: [
          {
            id: "portal-escolas-gratuito",
            tag: "Implantação escolar",
            title: "Portal para Escolas & Trilha Estudantil (BNCC)",
            summary:
              "Adote Ciência do Bem-Estar na rotina escolar com consentimento parental (LGPD Art. 14), Game da Felicidade e indicadores agregados.",
            route: "/escolas",
            ctaLabel: "Conhecer adoção para escolas",
          },
          {
            id: "estudio-educador-ia",
            tag: "Suporte de IA & Mídias",
            title: "Estúdio Educador IA (Planos, Slides e Roteiros)",
            summary:
              "Ferramenta com IA que ajuda professores a gerar planos de aula de 50 min alinhados à BNCC, slides e mídias pedagógicas em minutos.",
            route: "/estudio-educador-ia",
            ctaLabel: "Abrir Estúdio Educador IA",
          },
        ],
        alegriaChatPrompt:
          "Represento uma escola e quero adotar as soluções gratuitas de Ciência da Felicidade com suporte de IA e alinhamento à BNCC. Como começamos?",
      },
      {
        id: "professor",
        label: "Sou Professor ou Educador",
        shortDesc: "Aulas prontas com IA e bem-estar docente",
        alegriaOpening:
          "Que bom ter você aqui, educador! Antes de cuidar dos estudantes, cuidamos de quem ensina: você tem acesso livre ao Módulo 1, ao Estúdio Educador IA para economizar horas de preparo e aos laboratórios prontos para sala de aula.",
        highlightQuote: {
          quote:
            "“Cérebros em estresse crônico bloqueiam a memória de trabalho: promover segurança emocional na sala é pré-condição para aprender melhor.”",
          attribution: "Neurociência Educacional · Formação FPT 7 Eixos",
        },
        specializedSolutions: [
          {
            id: "estudio-docente-pratico",
            tag: "Economiza tempo",
            title: "Estúdio Educador IA para Sala de Aula",
            summary:
              "Crie aulas interativas, roteiros de áudio/mídia e dinâmicas de 10 minutos alinhadas às Competências 8, 9 e 10 da BNCC.",
            route: "/estudio-educador-ia",
            ctaLabel: "Gerar minha primeira aula",
          },
          {
            id: "eixo4-educacao-positiva",
            tag: "Formação docente",
            title: "Eixo 4 · Educação Positiva e Aprendizagem Socioemocional",
            summary:
              "Aprofunde metodologias ativas de bem-estar, escuta empática e prevenção ao esgotamento docente.",
            route: "/ciencia-da-felicidade/eixo-4",
            ctaLabel: "Explorar Educação Positiva",
          },
        ],
        alegriaChatPrompt:
          "Sou professor e quero usar o Estúdio Educador IA e micro-práticas de 5 minutos com minha turma. Pode sugerir uma dinâmica para amanhã?",
      },
    ],
    welcomeVideoChapters: [
      {
        id: "esc-1",
        timecode: "0:00",
        heading: "Escola como ecossistema de florescimento",
        caption:
          "“Sua escola pode incorporar Ciência da Felicidade gratuitamente, sem sobrecarregar professores e sem custo de implantação inicial.”",
      },
      {
        id: "esc-2",
        timecode: "0:12",
        heading: "IA a favor do professor",
        caption:
          "“Com o Estúdio Educador IA, docentes geram roteiros, slides e mídias alinhados à BNCC em poucos minutos.”",
      },
      {
        id: "esc-3",
        timecode: "0:24",
        heading: "Ética e privacidade escolar",
        caption:
          "“Seguimos a LGPD Art. 14 com consentimento parental e painéis exclusivamente agregados — zero exposição individual de alunos.”",
      },
    ],
    neuroExercise: {
      prompt: "Qual desafio mais pesa hoje na rotina da sua escola ou sala de aula?",
      helper: "Toque em 1 cenário para ver uma prática escolar imediata baseada em evidências:",
      options: [
        {
          id: "foco-disperso",
          label: "Ansiedade e dificuldade de foco dos alunos",
          neuroscienceInsight:
            "Rituais curtos de transição (2 minutos de respiração ou check-in emocional) diminuem a reatividade da amígdala e liberam memória de trabalho.",
          microPractice60s:
            "Abertura de aula em 90 segundos: peça à turma 3 respirações lentas e uma palavra sobre como chegam hoje — sem julgamento.",
          recommendedRoute: "/estudio-educador-ia",
          recommendedLabel: "Criar dinâmica no Estúdio Educador IA",
        },
        {
          id: "sobrecarga-docente",
          label: "Sobrecarga de planejamento dos professores",
          neuroscienceInsight:
            "Reduzir carga cognitiva burocrática devolve ao educador energia para vínculo humano, principal preditor de engajamento estudantil.",
          microPractice60s:
            "Use o Estúdio Educador IA para gerar em 1 minuto uma sequência didática BNCC pronta para adaptar ao seu estilo.",
          recommendedRoute: "/estudio-educador-ia",
          recommendedLabel: "Testar Estúdio Educador IA agora",
        },
        {
          id: "clima-convivencia",
          label: "Conflitos de convivência e empatia",
          neuroscienceInsight:
            "Reconhecer forças de caráter nos colegas ativa empatia cognitiva e reduz comportamentos defensivos em grupo.",
          microPractice60s:
            "Dinâmica da Força Oculta: em duplas, cada aluno nomeia 1 qualidade positiva observada no colega durante a semana.",
          recommendedRoute: "/strengths",
          recommendedLabel: "Explorar 24 Forças Pessoais",
        },
      ],
    },
    complementaryActions: [
      {
        label: "Laboratório Educacional (9 ferramentas)",
        detail: "Atividades prontas para projetar em sala ou enviar para casa.",
        route: "/ciencia-da-felicidade/lab",
      },
      {
        label: "Cinema TED & PERMA+V",
        detail: "Curadoria de palestras curtas com roteiro pedagógico para debate.",
        route: "/ciencia-da-felicidade/ted",
      },
    ],
  },
  {
    id: "empresas",
    shortTitle: "Empresas",
    fullTitle: "Felicidade para Todos · Empresas & Organizações",
    doorSubtitle:
      "Gestão de NR-1 humanizada com base em +3.000 artigos científicos revisados por Oxford sobre bem-estar no trabalho",
    freePromise: "Módulos estruturados NR-1 com base científica de +3.000 artigos (Oxford)",
    petal: FPT_LOGO_PETALS.magenta,
    defaultSubTriageId: "nr1-conformidade",
    subTriages: [
      {
        id: "nr1-conformidade",
        label: "NR-1 & Riscos Psicossociais",
        shortDesc: "Reduzir risco de multas NR-28 com apoio de IA",
        alegriaOpening:
          "Olá! Para empresas, combinamos cultura humana com segurança jurídica: liberamos o Módulo 1 gratuito para todos os colaboradores e conduzimos sua equipe no Hub NR-1 com IA para estruturar diagnóstico COPSOQ-II, matriz de risco e plano GRO/PGR.",
        highlightQuote: {
          quote:
            "“NR-1 (Portaria MTE nº 1.419/2024): não gerir riscos psicossociais no PGR expõe a empresa a multas da NR-28 e ao efeito cascata no FAP/INSS — nossa IA facilita cada etapa da coleta anônima à documentação auditável.”",
          attribution: "Base Normativa MTE · NR-1 Cap. 1.5 · NR-28 · ISO 45003",
        },
        specializedSolutions: [
          {
            id: "hub-nr1-ia",
            tag: "Exigência legal + IA",
            title: "NR-1 da Felicidade · Playbook GRO/PGR com IA",
            summary:
              "Simulador de custos e faixas NR-28, diagnóstico COPSOQ-II com anonimato coletivo (k ≥ 5), Drivers de Oxford e assistente EstratégIA.",
            route: "/playbook-nr1",
            ctaLabel: "Acessar Hub NR-1 gratuito",
          },
          {
            id: "eixo6-trabalho",
            tag: "Ciência no trabalho",
            title: "Eixo 6 · Bem-Estar no Trabalho e Segurança Psicológica",
            summary:
              "Formação prática para RH, CIPA e lideranças integrarem prevenção ao burnout e alta performance sustentável.",
            route: "/ciencia-da-felicidade/eixo-6",
            ctaLabel: "Abrir Eixo 6",
          },
        ],
        alegriaChatPrompt:
          "Represento uma empresa e preciso entender como a IA facilita todas as demandas da NR-1 (riscos psicossociais, NR-28, COPSOQ-II e GRO/PGR).",
      },
      {
        id: "clima-burnout",
        label: "Estresse, Burnout & Afastamentos",
        shortDesc: "Prevenção estrutural de desgaste e absenteísmo",
        alegriaOpening:
          "Entendo a urgência: em 2024 o Brasil registrou mais de 472 mil afastamentos trabalhistas por saúde mental. Nossa abordagem combina formação gratuita para cada colaborador com diagnóstico coletivo sem exposição individual.",
        highlightQuote: {
          quote:
            "“Organizações que tratam bem-estar na fonte reduzem em média 37% do absenteísmo e 51% da rotatividade, enquanto elevam a produtividade em 21%.”",
          attribution: "Gallup Q12 Meta-Analysis · OMS / OIT",
        },
        specializedSolutions: [
          {
            id: "nr1-simulador-custos",
            tag: "Diagnóstico de impacto",
            title: "Simulador de Custos Invisíveis & Plano de 90 Dias (NR-1)",
            summary:
              "Calcule o impacto financeiro de afastamentos e rotatividade e receba um roteiro estruturado com intervenções baseadas no Playbook 2.0 de Oxford.",
            route: "/playbook-nr1",
            ctaLabel: "Abrir Simulador e Playbook NR-1",
          },
          {
            id: "lab-equipes",
            tag: "Micro-hábitos no expediente",
            title: "Laboratório de Regulação Emocional para Equipes",
            summary:
              "Ferramentas gratuitas de 3 a 5 minutos (respiração, termômetro emocional e gratidão) para reduzir fadiga em reuniões.",
            route: "/ciencia-da-felicidade/lab",
            ctaLabel: "Explorar Laboratório",
          },
        ],
        alegriaChatPrompt:
          "Nossa empresa enfrenta sinais de estresse, cansaço e afastamentos. Como combinar o Módulo 1 gratuito com o Playbook NR-1?",
      },
      {
        id: "lideranca-cultura",
        label: "Liderança & Produtividade",
        shortDesc: "Engajamento sustentável sem toxicidade",
        alegriaOpening:
          "Lideranças emocionalmente inteligentes multiplicam resultados sustentáveis. Comece compartilhando o Módulo 1 com toda a equipe e usando os 12 Drivers científicos de bem-estar no trabalho para transformar reuniões em espaços de segurança psicológica.",
        highlightQuote: {
          quote:
            "“Cada US$ 1 investido em prevenção e cultura saudável no trabalho retorna em média US$ 4 em saúde e produtividade.”",
          attribution: "OMS / The Lancet Psychiatry",
        },
        specializedSolutions: [
          {
            id: "nr1-drivers-oxford",
            tag: "Gestão baseada em ciência",
            title: "Drivers de Bem-Estar Corporativo & Console Piloto NR-1",
            summary:
              "Veja na prática como mensurar clima e segurança psicológica com privacidade agregada e gerar planos de ação rastreáveis.",
            route: "/playbook-nr1/demo",
            ctaLabel: "Ver Console Piloto NR-1",
          },
          {
            id: "eixo6-lideranca",
            tag: "Formação para líderes",
            title: "Trilha de Liderança Positiva e Trabalho com Significado",
            summary:
              "Módulos curtos sobre autonomia, clareza de papéis, reconhecimento justo e prevenção de sobrecarga.",
            route: "/ciencia-da-felicidade/eixo-6",
            ctaLabel: "Iniciar trilha de liderança",
          },
        ],
        alegriaChatPrompt:
          "Quero desenvolver lideranças mais humanas e elevar produtividade sustentável na minha empresa usando as ferramentas gratuitas do FPT.",
      },
    ],
    welcomeVideoChapters: [
      {
        id: "emp-1",
        timecode: "0:00",
        heading: "Produtividade saudável + conformidade NR-1",
        caption:
          "“Cuidar das pessoas deixou de ser apenas diferencial humano: com a NR-1 vigente, é também governança essencial para qualquer empresa.”",
      },
      {
        id: "emp-2",
        timecode: "0:12",
        heading: "IA que desburocratiza a NR-1",
        caption:
          "“Nossa Inteligência Artificial apoia sua equipe na leitura de riscos psicossociais, matriz 5×5 e plano de ação GRO/PGR com sigilo coletivo.”",
      },
      {
        id: "emp-3",
        timecode: "0:24",
        heading: "Módulo 1 aberto para todos os colaboradores",
        caption:
          "“Cada pessoa da sua equipe pode iniciar hoje gratuitamente na Ciência da Felicidade — fortalecendo clima, foco e retenção.”",
      },
    ],
    neuroExercise: {
      prompt: "Qual ponto merece atenção prioritária na sua organização esta semana?",
      helper: "Selecione 1 frente para receber uma síntese neurocientífica + normativa na hora:",
      options: [
        {
          id: "adequacao-nr1",
          label: "Organizar o inventário de riscos psicossociais (NR-1)",
          neuroscienceInsight:
            "Clareza de processo reduz a ansiedade gerencial e protege o anonimato psicológico dos colaboradores, elevando a taxa de resposta honesta.",
          microPractice60s:
            "Mapeie hoje 3 setores prioritários e rode o Simulador NR-1 × NR-28 para visualizar exposição e próximos passos em 90 dias.",
          recommendedRoute: "/playbook-nr1",
          recommendedLabel: "Abrir Hub NR-1 da Felicidade",
        },
        {
          id: "reunioes-exaustivas",
          label: "Excesso de reuniões e fadiga de atenção",
          neuroscienceInsight:
            "Trocas constantes de contexto esgotam o controle executivo do cérebro; pausas de 5 minutos entre blocos restauram a precisão decisória.",
          microPractice60s:
            "Teste reuniões de 25 ou 50 minutos esta semana, reservando os 5 minutos finais para silêncio e registro claro de responsáveis.",
          recommendedRoute: "/ciencia-da-felicidade/eixo-6",
          recommendedLabel: "Ver práticas do Eixo 6",
        },
        {
          id: "reconhecimento-equipe",
          label: "Baixo reconhecimento e desalinhamento de propósito",
          neuroscienceInsight:
            "Reconhecimento específico (focado no esforço e impacto real) ativa dopamina sustentada e segurança psicológica na equipe.",
          microPractice60s:
            "Na próxima reunião semanal, abra com 2 minutos de reconhecimento concreto de 1 entrega que ajudou outro colega.",
          recommendedRoute: "/playbook-nr1/demo",
          recommendedLabel: "Explorar Console Piloto NR-1",
        },
      ],
    },
    complementaryActions: [
      {
        label: "Console Piloto NR-1 (Demonstração)",
        detail: "Navegue pelo painel corporativo com dados demonstrativos sem cadastro.",
        route: "/playbook-nr1/demo",
      },
      {
        label: "Portal White-Label para sua Empresa",
        detail: "Veja como personalizar o ecossistema com a marca da sua organização.",
        route: "/cidade-feliz-studio",
      },
    ],
  },
  {
    id: "governo",
    shortTitle: "Governo & Cidades",
    fullTitle: "Felicidade para Todos · Governo & Gestores Públicos",
    doorSubtitle:
      "Programa de Desenvolvimento Feliz Cidades Sustentável: apps para toda a sociedade com FIB, 17 ODS e ISO 37120",
    freePromise: "Ecossistema gratuito para toda a cidade guiado por FIB, 17 ODS e ISO 37120",
    petal: FPT_LOGO_PETALS.green,
    defaultSubTriageId: "prefeitura-rede",
    subTriages: [
      {
        id: "prefeitura-rede",
        label: "Prefeitura & Gestão Integrada",
        shortDesc: "Cidades Felizes + Escolas + Empresas locais + Cidadão",
        alegriaOpening:
          "Para um gestor público, a maior força está na integração territorial! Eu indico o Programa Cidades Felizes unindo todas as frentes gratuitas em rede: escolas municipais, apoio à NR-1 para o setor produtivo local e trilha aberta para cada cidadão.",
        highlightQuote: {
          quote:
            "“Mais de 219 municípios brasileiros já mapearam indicadores de Felicidade Interna Bruta (FIB) com o FPT — transformando bem-estar coletivo em política pública mensurável além do PIB.”",
          attribution: "Histórico Institucional FPT · Alinhado à Resolução 65/309 da ONU e aos 17 ODS",
        },
        specializedSolutions: [
          {
            id: "cidades-felizes-programa",
            tag: "Eixo territorial 360º",
            title: "Programa Cidades Felizes & Observatório (Modelo Brasília-DF)",
            summary:
              "Arquitetura municipal que conecta FIB-Cidades, diagnóstico por bairro/região, Banco de Soluções e guia de implantação 30/60/90 dias.",
            route: "/brasilia",
            ctaLabel: "Explorar Cidades Felizes",
          },
          {
            id: "pacote-rede-escolas-nr1",
            tag: "Rede completa do município",
            title: "Escolas Municipais + Apoio NR-1 para Empresas Locais",
            summary:
              "Ative gratuitamente Ciência do Bem-Estar na rede escolar (com Estúdio Educador IA) e ofereça o Hub NR-1 para fortalecer empresas da cidade.",
            route: "/sociedade-feliz",
            ctaLabel: "Ver modelo Sociedade Mais Feliz",
          },
          {
            id: "portal-marca-municipio",
            tag: "Identidade do município",
            title: "Portal com a Marca da Sua Cidade (White-Label Studio)",
            summary:
              "Simule agora como o portal de bem-estar cidadão ganha as cores, o brasão e os programas do seu município em segundos.",
            route: "/cidade-feliz-studio",
            ctaLabel: "Testar estúdio White-Label",
          },
        ],
        alegriaChatPrompt:
          "Sou gestor público e quero promover Cidades Felizes integrando escolas municipais, apoio à NR-1 para empresas locais e acesso aberto aos cidadãos.",
      },
      {
        id: "secretaria-setorial",
        label: "Secretaria de Educação, Saúde ou Desenvolvimento",
        shortDesc: "Implantação rápida por secretaria com dados agregados",
        alegriaOpening:
          "Excelente! Cada secretaria pode ativar imediatamente as soluções gratuitas — desde o Estúdio Educador IA para docentes da rede até o Módulo 1 para servidores públicos e a política de bem-estar baseada em evidências (Eixo 5).",
        highlightQuote: {
          quote:
            "“Políticas públicas orientadas por indicadores de bem-estar (FIB e ISO 37120/37122) direcionam recursos com precisão para os territórios que mais precisam.”",
          attribution: "Eixo 5 · Direito, Governança e Políticas Públicas do Bem-Estar",
        },
        specializedSolutions: [
          {
            id: "eixo5-politicas-publicas",
            tag: "Base técnica e jurídica",
            title: "Eixo 5 · Direito à Felicidade e Políticas Públicas",
            summary:
              "Fundamentos constitucionais, indicadores internacionais (ONU/OCDE) e desenho de programas públicos auditáveis.",
            route: "/ciencia-da-felicidade/eixo-5",
            ctaLabel: "Abrir Eixo 5",
          },
          {
            id: "escolas-rede-publica",
            tag: "Educação pública",
            title: "Rede de Escolas + Estúdio Educador IA",
            summary:
              "Capacitação rápida para professores e trilhas socioemocionais gratuitas alinhadas à BNCC e à LGPD Art. 14.",
            route: "/escolas",
            ctaLabel: "Ver solução para redes escolares",
          },
        ],
        alegriaChatPrompt:
          "Atuo em uma secretaria municipal/estadual e quero estruturar um piloto gratuito com o Instituto Felicidade para Todos.",
      },
    ],
    welcomeVideoChapters: [
      {
        id: "gov-1",
        timecode: "0:00",
        heading: "Uma cidade inteira cuidando de pessoas",
        caption:
          "“Gestores públicos conseguem ativar, de uma só vez, soluções gratuitas para cidadãos, rede escolar e setor produtivo local.”",
      },
      {
        id: "gov-2",
        timecode: "0:12",
        heading: "Dados territoriais com privacidade",
        caption:
          "“A metodologia FIB-Cidades e nossos observatórios geram leitura agregada por região para decisões públicas sem achismo.”",
      },
      {
        id: "gov-3",
        timecode: "0:24",
        heading: "Implantação em ciclos de 30, 60 e 90 dias",
        caption:
          "“Comece com escolas piloto, servidores no Módulo 1 e engajamento cidadão com a identidade visual do seu município.”",
      },
    ],
    neuroExercise: {
      prompt: "Qual impacto territorial você gostaria de ativar primeiro na sua cidade?",
      helper: "Toque em 1 prioridade pública para ver o primeiro passo prático sem burocracia:",
      options: [
        {
          id: "rede-escolar-publica",
          label: "Fortalecer a rede municipal de escolas",
          neuroscienceInsight:
            "Apoiar professores com ferramentas práticas de IA e bem-estar reduz afastamentos docentes e eleva a aprendizagem dos estudantes.",
          microPractice60s:
            "Selecione 3 escolas piloto e libere o Estúdio Educador IA + Módulo 1 gratuito na próxima formação pedagógica.",
          recommendedRoute: "/escolas",
          recommendedLabel: "Ver roteiro para rede escolar",
        },
        {
          id: "observatorio-cidade",
          label: "Criar um Observatório de Bem-Estar da Cidade",
          neuroscienceInsight:
            "Gestão orientada por indicadores claros substitui ações fragmentadas por decisões transparentes e engajamento cívico.",
          microPractice60s:
            "Explore o modelo de Brasília (35 regiões) para visualizar como mapear prioridades locais em 9 domínios da FIB.",
          recommendedRoute: "/brasilia",
          recommendedLabel: "Abrir modelo Cidades Felizes",
        },
        {
          id: "setor-produtivo-nr1",
          label: "Apoiar empresas locais na adequação à NR-1",
          neuroscienceInsight:
            "Municípios que apoiam pequenas e médias empresas em saúde psicossocial reduzem pressão na rede pública de saúde.",
          microPractice60s:
            "Disponibilize o Hub NR-1 gratuito em parceria com associações comerciais e secretarias de desenvolvimento econômico.",
          recommendedRoute: "/playbook-nr1",
          recommendedLabel: "Conhecer Hub NR-1",
        },
      ],
    },
    complementaryActions: [
      {
        label: "Modelo Brasília Cidade Feliz",
        detail: "Veja o painel territorial completo estruturado por regiões administrativas.",
        route: "/brasilia",
      },
      {
        label: "Simulador Portal da Sua Cidade",
        detail: "Personalize cores e logotipo do município em tempo real.",
        route: "/cidade-feliz-studio",
      },
    ],
  },
  {
    id: "comunidades",
    shortTitle: "Comunidades & Condomínios",
    fullTitle: "Felicidade para Todos · Comunidades & Condomínios",
    doorSubtitle:
      "Aplicativos e formações para todas as idades, como Introdução à Ciência da Felicidade, no bairro ou condomínio",
    freePromise: "Apps abertos e conteúdos formativos para todas as idades na comunidade",
    petal: FPT_LOGO_PETALS.amber,
    defaultSubTriageId: "condominio",
    subTriages: [
      {
        id: "condominio",
        label: "Condomínio ou Síndico",
        shortDesc: "Reduzir conflitos e fortalecer boa vizinhança",
        alegriaOpening:
          "Que iniciativa inspiradora! Condomínios são pequenas cidades. Compartilhando gratuitamente o Módulo 1 e micro-práticas de convivência, vocês transformam grupos tensos em espaços de respeito, empatia e apoio mútuo.",
        highlightQuote: {
          quote:
            "“O senso de confiança na vizinhança e pertencimento comunitário é um dos pilares que mais elevam o bem-estar subjetivo nos relatórios globais de felicidade.”",
          attribution: "World Happiness Report · Eixo 7 da Formação FPT",
        },
        specializedSolutions: [
          {
            id: "missoes-sociais-vizinhanca",
            tag: "Ação prática imediata",
            title: "Missões Sociais & Convivência Positiva",
            summary:
              "Desafios leves de empatia, gentileza cotidiana e cuidado com áreas comuns que engajam crianças, jovens e adultos do condomínio.",
            route: "/missions",
            ctaLabel: "Abrir Missões de Convivência",
          },
          {
            id: "sociedade-comunidade",
            tag: "Rede gratuita",
            title: "Movimento Sociedade Mais Feliz para Moradores",
            summary:
              "Convide famílias do condomínio para o PERMA+V Express gratuito e acompanhe a evolução coletiva de bem-estar.",
            route: "/sociedade-feliz",
            ctaLabel: "Conhecer jornada comunitária",
          },
        ],
        alegriaChatPrompt:
          "Sou síndico/morador de um condomínio e quero promover convivência saudável e bem-estar gratuito entre vizinhos. O que você sugere?",
      },
      {
        id: "associacao-bairro",
        label: "Liderança de Bairro ou Coletivo",
        shortDesc: "Rodas de conversa, jovens e cuidado coletivo",
        alegriaOpening:
          "Lideranças comunitárias multiplicam impacto real! Vocês podem usar gratuitamente o Módulo 1, a trilha para jovens do bairro e o Cinema TED PERMA+V para promover encontros presenciais ou online com zero custo.",
        highlightQuote: {
          quote:
            "“Conexões presenciais regulares protegem contra a solidão crônica — hoje reconhecida pela OMS como fator crítico de saúde pública.”",
          attribution: "OMS · Comissão sobre Conexão Social & Estudo de Harvard",
        },
        specializedSolutions: [
          {
            id: "cinema-ted-comunidade",
            tag: "Encontros no bairro",
            title: "Cinema TED PERMA+V para Rodas de Conversa",
            summary:
              "Use vídeos curtos e roteiros guiados para conduzir encontros quinzenais inspiradores na associação ou centro comunitário.",
            route: "/ciencia-da-felicidade/ted",
            ctaLabel: "Abrir Cinema TED",
          },
          {
            id: "trilha-jovens-bairro",
            tag: "Juventude local",
            title: "Ciência do Bem-Estar para Jovens da Comunidade",
            summary:
              "Ofereça gratuitamente aos adolescentes do bairro laboratórios práticos e Provinha da Alegria com certificado.",
            route: "/ciencia-do-bem-estar",
            ctaLabel: "Compartilhar trilha jovem",
          },
        ],
        alegriaChatPrompt:
          "Coordeno uma comunidade/associação de bairro e quero criar rodas gratuitas de Ciência da Felicidade. Pode montar um roteiro inicial?",
      },
    ],
    welcomeVideoChapters: [
      {
        id: "com-1",
        timecode: "0:00",
        heading: "Onde vivemos molda como sentimos",
        caption:
          "“Condomínios e bairros acolhedores reduzem estresse cotidiano e criam redes reais de proteção para crianças, famílias e idosos.”",
      },
      {
        id: "com-2",
        timecode: "0:12",
        heading: "Ferramentas gratuitas para engajar vizinhos",
        caption:
          "“Use o Módulo 1, o Cinema TED e as Missões de Convivência para criar encontros leves e produtivos sem custo de licença.”",
      },
      {
        id: "com-3",
        timecode: "0:24",
        heading: "Pequenos gestos, cultura duradoura",
        caption:
          "“Uma cultura de paz começa com conversas simples, escuta respeitosa e celebração de iniciativas positivas da comunidade.”",
      },
    ],
    neuroExercise: {
      prompt: "O que mais aproxima pessoas hoje no seu condomínio ou comunidade?",
      helper: "Escolha 1 porta para receber uma micro-ação comunitária baseada em ciência social:",
      options: [
        {
          id: "comunicacao-gentil",
          label: "Melhorar o tom das mensagens e assembleias",
          neuroscienceInsight:
            "Mensagens puramente corretivas ativam defesa imediata; iniciar com reconhecimento concreto reduz escalada de conflito.",
          microPractice60s:
            "No próximo comunicado aos moradores, abra agradecendo 1 gesto positivo real ocorrido na semana antes de tratar avisos operacionais.",
          recommendedRoute: "/missions",
          recommendedLabel: "Ver Missões de Convivência",
        },
        {
          id: "encontros-vizinhos",
          label: "Criar encontros presenciais sem constrangimento",
          neuroscienceInsight:
            "Atividades compartilhadas de baixa pressão (como um café ou roda de vídeo curto) liberam ocitocina e reduzem o isolamento urbano.",
          microPractice60s:
            "Convide vizinhos para um encontro de 30 minutos com 1 vídeo curto do Cinema TED PERMA+V e uma pergunta aberta leve.",
          recommendedRoute: "/ciencia-da-felicidade/ted",
          recommendedLabel: "Escolher vídeo no Cinema TED",
        },
        {
          id: "cuidado-jovens-idosos",
          label: "Integrar gerações (jovens, famílias e idosos)",
          neuroscienceInsight:
            "Trocas intergeracionais ampliam o senso de significado (dimensão M do PERMA) para ambos os grupos.",
          microPractice60s:
            "Proponha uma manhã de sábado no salão ou praça usando o jogo de Forças Pessoais entre crianças, pais e avós.",
          recommendedRoute: "/strengths",
          recommendedLabel: "Abrir 24 Forças Pessoais",
        },
      ],
    },
    complementaryActions: [
      {
        label: "Desafio de 21 Dias em Grupo",
        detail: "Um micro-hábito por dia para compartilhar no grupo da comunidade.",
        route: "/challenge21",
      },
      {
        label: "Sustentabilidade & Biofilia (Eixo 2)",
        detail: "Ideias científicas de áreas verdes e hortas comunitárias.",
        route: "/ciencia-da-felicidade/eixo-2",
      },
    ],
  },
  {
    id: "oscs",
    shortTitle: "ONGs, OSCs & Projetos Sociais",
    fullTitle: "Felicidade para Todos · ONGs, OSCs & Projetos Sociais",
    doorSubtitle:
      "Aplicativos e formações para todas as idades, como Introdução à Ciência da Felicidade, nos seus projetos",
    freePromise: "Apps gratuitos, formações abertas para todas as idades e conexão aos 17 ODS",
    petal: {
      hex: "#D71765",
      inkHex: "#0B6E75",
      softBg: "#F4FBF9",
      borderHex: "#B7E3DC",
      glowRgba: "rgba(0, 194, 203, 0.14)",
      petalName: "Prisma FPT",
    },
    defaultSubTriageId: "projetos-ods",
    subTriages: [
      {
        id: "projetos-ods",
        label: "Projetos Sociais & 17 ODS",
        shortDesc: "Integrar Ciência da Felicidade e impacto mensurável",
        alegriaOpening:
          "Seja bem-vinda, organização parceira! O FPT já conectou mais de 1.300 projetos aos 17 ODS. Sua OSC pode utilizar gratuitamente nossa formação em 7 Eixos, a trilha para jovens atendidos e instrumentos científicos para fortalecer o impacto social.",
        highlightQuote: {
          quote:
            "“Mais de 1.300 projetos conectados aos 17 ODS mostram que bem-estar humano e sustentabilidade socioambiental caminham juntos no território.”",
          attribution: "Ecossistema Instituto Felicidade para Todos · Agenda 2030 ONU",
        },
        specializedSolutions: [
          {
            id: "formacao-7-eixos-osc",
            tag: "Currículo completo",
            title: "Formação Ciência da Felicidade (7 Eixos & 17 ODS)",
            summary:
              "Acesse gratuitamente os 7 Eixos — incluindo Sustentabilidade/Biofilia (Eixo 2), Socioeconomia (Eixo 3) e World Happiness Report (Eixo 7).",
            route: "/ciencia-da-felicidade",
            ctaLabel: "Explorar Formação 7 Eixos",
          },
          {
            id: "trilha-beneficiarios-osc",
            tag: "Atendimento direto",
            title: "Trilha Jovens & Laboratórios para Beneficiários",
            summary:
              "Aplique oficinas práticas de autoconhecimento, propósito e forças de caráter com jovens e famílias atendidos pela sua OSC.",
            route: "/ciencia-do-bem-estar",
            ctaLabel: "Abrir trilha para beneficiários",
          },
        ],
        alegriaChatPrompt:
          "Atuo em uma OSC / instituição do terceiro setor e quero integrar a Ciência da Felicidade e os 17 ODS aos nossos projetos sociais gratuitamente.",
      },
      {
        id: "multiplicadores",
        label: "Formação de Voluntários & Equipe",
        shortDesc: "Cuidar de quem cuida e formar facilitadores locais",
        alegriaOpening:
          "Quem cuida da sociedade também precisa de cuidado científico! Comece com o Módulo 1 para toda a equipe e voluntários, somado ao Laboratório prático e ao Estúdio Educador IA para preparar oficinas comunitárias em minutos.",
        highlightQuote: {
          quote:
            "“O voluntariado com propósito e apoio emocional contínuo reduz a exaustão por compaixão e multiplica a permanência de voluntários.”",
          attribution: "Psicologia Positiva Aplicada ao Terceiro Setor",
        },
        specializedSolutions: [
          {
            id: "estudio-oficinas-osc",
            tag: "Apoio com IA",
            title: "Estúdio Educador IA para Oficinas Comunitárias",
            summary:
              "Gere roteiros, apresentações e materiais didáticos prontos para facilitar oficinas gratuitas no território.",
            route: "/estudio-educador-ia",
            ctaLabel: "Criar oficina com IA",
          },
          {
            id: "provinha-voluntarios",
            tag: "Reconhecimento",
            title: "Provinha da Alegria & Certificação Simbólica",
            summary:
              "Valide a aprendizagem da equipe e voluntários com avaliação interativa instantânea e Diplominha em PDF.",
            route: "/provinha-da-alegria",
            ctaLabel: "Conhecer Provinha da Alegria",
          },
        ],
        alegriaChatPrompt:
          "Quero capacitar voluntários e equipe técnica da nossa OSC usando as trilhas gratuitas do Instituto Felicidade para Todos.",
      },
    ],
    welcomeVideoChapters: [
      {
        id: "osc-1",
        timecode: "0:00",
        heading: "Ciência aberta para multiplicar impacto social",
        caption:
          "“OSCs e projetos sociais têm acesso livre à nossa base científica para cuidar das equipes e transformar comunidades.”",
      },
      {
        id: "osc-2",
        timecode: "0:12",
        heading: "Conexão direta com os 17 ODS",
        caption:
          "“Integre bem-estar emocional, sustentabilidade, educação positiva e indicadores auditáveis nos relatórios da sua instituição.”",
      },
      {
        id: "osc-3",
        timecode: "0:24",
        heading: "Oficinas prontas com apoio da IA",
        caption:
          "“Combine o Módulo 1, o Estúdio Educador IA e os laboratórios práticos para levar ciência da felicidade a quem mais precisa.”",
      },
    ],
    neuroExercise: {
      prompt: "Qual é hoje o maior multiplicador para o trabalho da sua OSC?",
      helper: "Toque em 1 frente para receber uma aplicação prática imediata:",
      options: [
        {
          id: "cuidado-equipe-social",
          label: "Prevenir fadiga por compaixão da equipe",
          neuroscienceInsight:
            "Trabalhadores sociais expostos a dor constante precisam de rituais regulares de celebração de pequenas vitórias para preservar motivação intrínseca.",
          microPractice60s:
            "Institua um fechamento de sexta-feira de 5 minutos: cada pessoa compartilha 1 pequena história de avanço observada na semana.",
          recommendedRoute: "/gratitude",
          recommendedLabel: "Abrir prática de reconhecimento",
        },
        {
          id: "engajar-jovens-osc",
          label: "Engajar jovens atendidos com linguagem atual",
          neuroscienceInsight:
            "Desafios gamificados com feedback imediato e autonomia (Teoria da Autodeterminação) superam palestras expositivas tradicionais.",
          microPractice60s:
            "Aplique o Radar PERMA+V em oficina de 15 minutos e deixe cada jovem escolher sua própria missão da semana.",
          recommendedRoute: "/perma",
          recommendedLabel: "Testar Radar PERMA+V",
        },
        {
          id: "evidenciar-impacto",
          label: "Demonstrar impacto com base científica e ODS",
          neuroscienceInsight:
            "Narrativas combinadas com métricas claras fortalecem a credibilidade institucional junto a parceiros e comunidade.",
          microPractice60s:
            "Conecte o próximo projeto da sua OSC a um dos 7 Eixos da Formação FPT e registre a evolução de bem-estar dos participantes.",
          recommendedRoute: "/ciencia-da-felicidade/eixo-2",
          recommendedLabel: "Explorar Eixo 2 (ODS & Sustentabilidade)",
        },
      ],
    },
    complementaryActions: [
      {
        label: "Artigos Científicos Interativos",
        detail: "Leituras guiadas com rigor científico para fundamentar projetos.",
        route: "/ciencia-da-felicidade/artigos",
      },
      {
        label: "World Happiness Report (Eixo 7)",
        detail: "Dados globais comparados para embasar propostas e editais.",
        route: "/ciencia-da-felicidade/eixo-7",
      },
    ],
  },
];

export interface SubtleInstituteService {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  route?: string;
  whatsappTopic?: string;
}

export const SUBTLE_INSTITUTE_SERVICES: readonly SubtleInstituteService[] = [
  {
    id: "consultoria",
    title: "Consultoria Institucional",
    description:
      "Desenho sob medida de cultura de bem-estar, governança NR-1 e programas corporativos ou públicos.",
    actionLabel: "Conversar sobre consultoria",
    whatsappTopic: "Consultoria Institucional em Ciência da Felicidade",
  },
  {
    id: "mentoria",
    title: "Mentoria para Lideranças e Educadores",
    description:
      "Acompanhamento próximo com especialistas do FPT para gestores, diretores escolares e facilitadores.",
    actionLabel: "Conhecer mentoria",
    whatsappTopic: "Mentoria para Lideranças e Educadores",
  },
  {
    id: "pesquisa-fib",
    title: "Pesquisa FIB Oficial (Cidades e Empresas)",
    description:
      "Aplicação metodológica da Felicidade Interna Bruta e FIB-T com relatório científico completo.",
    actionLabel: "Solicitar escopo FIB",
    whatsappTopic: "Aplicação oficial da Pesquisa FIB / FIB-T",
  },
  {
    id: "white-label",
    title: "Portal com a Sua Marca & Conferência Nacional",
    description:
      "Personalize todo o ecossistema para sua prefeitura, rede ou empresa e participe da Conferência Nacional.",
    actionLabel: "Explorar Portal White-Label",
    route: "/cidade-feliz-studio",
  },
];

export interface ResolvedAudienceBundle {
  door: AudienceDoor;
  subTriage: SubTriageOption;
  recommendations: readonly RecommendedSolution[];
}

/**
 * Resolves the active Touch Knowledge Tree branch deterministically.
 * Guarantees that Module 1 ("Introdução à Ciência da Felicidade") is always
 * included as the universal free entry point alongside specialized solutions.
 */
export function resolveAudienceRecommendation(
  audienceId: AudienceId,
  subTriageId?: string,
): ResolvedAudienceBundle {
  const door = AUDIENCE_DOORS.find((item) => item.id === audienceId) ?? AUDIENCE_DOORS[0];
  const subTriage =
    door.subTriages.find((item) => item.id === subTriageId) ??
    door.subTriages.find((item) => item.id === door.defaultSubTriageId) ??
    door.subTriages[0];

  const recommendations: RecommendedSolution[] = [
    UNIVERSAL_MODULE_1_FOUNDATION,
    ...subTriage.specializedSolutions,
  ];

  return { door, subTriage, recommendations };
}

/**
 * Evaluates a user's choice in the 45-second interactive neurolearning micro-practice.
 */
export function evaluateNeuroMicroPractice(
  audienceId: AudienceId,
  optionId: string,
): NeuroMicroOption | null {
  const door = AUDIENCE_DOORS.find((item) => item.id === audienceId);
  if (!door) return null;
  return door.neuroExercise.options.find((opt) => opt.id === optionId) ?? null;
}

/**
 * Returns the two kinetic tracks (Custos × Benefícios & Citações) separated cleanly.
 */
export function getDualKineticEvidenceTracks(): {
  custos: readonly KineticEvidenceItem[];
  beneficios: readonly KineticEvidenceItem[];
} {
  return {
    custos: DUAL_KINETIC_EVIDENCE.filter((item) => item.track === "custos"),
    beneficios: DUAL_KINETIC_EVIDENCE.filter((item) => item.track === "beneficios"),
  };
}

/**
 * Parses URL query param (?perfil=empresas or ?autostart=1) to safely pre-open a Touch Tree branch.
 */
export function parseAudienceQueryParam(search: string): AudienceId | null {
  const params = new URLSearchParams(search);
  const raw = params.get("perfil")?.toLowerCase().trim();
  const validIds: readonly AudienceId[] = [
    "cidadao",
    "escolas",
    "empresas",
    "governo",
    "comunidades",
    "oscs",
  ];
  if (raw && (validIds as readonly string[]).includes(raw)) {
    return raw as AudienceId;
  }
  if (params.get("autostart") === "1") {
    return "cidadao";
  }
  return null;
}
