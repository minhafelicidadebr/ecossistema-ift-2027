import { FPT_LOGO_PETALS, type FptPetalPalette } from "./knowledgeTreeEngine";

export type InstitutionalServiceId =
  | "consultoria"
  | "mentoria"
  | "gamificacao"
  | "pd"
  | "compliance";

export interface InstitutionalServiceFeature {
  title: string;
  description: string;
}

export interface InstitutionalServiceProofPoint {
  metric: string;
  label: string;
}

export interface InstitutionalServiceItem {
  id: InstitutionalServiceId;
  index: string;
  title: string;
  cardSubtitle: string;
  cardDescription: string;
  cardHighlights: readonly [string, string, string];
  cardCtaLabel: string;
  petal: FptPetalPalette;
  modalSubtitle: string;
  modalHeadline: string;
  modalSubheadline: string;
  longDescription: string;
  features: readonly InstitutionalServiceFeature[];
  benefits: readonly string[];
  proofPoints?: readonly InstitutionalServiceProofPoint[];
  ctaPrimaryLabel: string;
  ctaPrimaryTopic: string;
  ctaSecondaryLabel: string;
  ctaSecondaryTopic: string;
  /** Optional internal platform route offered directly inside the modal */
  internalRoute?: {
    to: string;
    label: string;
  };
}

export interface InstitutionalCinemaScene {
  id: string;
  caption: string;
  alt: string;
  kenBurns: {
    fromScale: number;
    toScale: number;
    fromX: number;
    toX: number;
    fromY: number;
    toY: number;
  };
  objectPosition: string;
}

export const INSTITUTIONAL_CINEMA_SCENES: readonly InstitutionalCinemaScene[] = [
  {
    id: "liderancas",
    caption: "Consultoria, Mentoria e Governança de Bem-Estar",
    alt: "Lideranças brasileiras diversas sorrindo em reunião estratégica iluminada por luz solar cinematográfica em pavilhão envidraçado",
    kenBurns: {
      fromScale: 1.02,
      toScale: 1.1,
      fromX: -0.6,
      toX: 1.1,
      fromY: 0,
      toY: -0.6,
    },
    objectPosition: "72% 35%",
  },
  {
    id: "educacao",
    caption: "Cultura Humana, Escolas e Transformação Comunitária",
    alt: "Educadores e lideranças comunitárias brasileiras celebrando aprendizados em estúdio luminoso sob luz dourada de estúdio",
    kenBurns: {
      fromScale: 1.1,
      toScale: 1.02,
      fromX: 0.9,
      toX: -0.7,
      fromY: -0.4,
      toY: 0.4,
    },
    objectPosition: "74% 38%",
  },
  {
    id: "pesquisa",
    caption: "Ciência Aplicada, Pesquisa FIB e Inovação Social",
    alt: "Pesquisadores e especialistas em bem-estar sorrindo em colaboração sob luz solar prismática em estúdio contemporâneo",
    kenBurns: {
      fromScale: 1.01,
      toScale: 1.09,
      fromX: -0.5,
      toX: 0.9,
      fromY: 0.3,
      toY: -0.5,
    },
    objectPosition: "70% 36%",
  },
];

export const OFFICIAL_INSTITUTIONAL_SERVICES: readonly InstitutionalServiceItem[] = [
  {
    id: "consultoria",
    index: "01",
    title: "Consultoria",
    cardSubtitle: "Estratégia, Compliance & Implementação",
    cardDescription:
      "Desenhamos e implementamos programas de bem-estar, estratégias ESG, planos de compliance e políticas públicas com metodologia própria, base científica e foco em resultado institucional.",
    cardHighlights: [
      "NR-1 e riscos psicossociais",
      "Estratégia ESG",
      "Arquitetura de implementação",
    ],
    cardCtaLabel: "Ver soluções estratégicas",
    petal: FPT_LOGO_PETALS.amber,
    modalSubtitle: "Estratégia & Implementação",
    modalHeadline: "Estratégia de Bem-Estar com Rigor Científico",
    modalSubheadline:
      "Consultoria especializada que transforma diagnósticos em estratégias acionáveis de felicidade, compliance e impacto ESG.",
    longDescription:
      "Nossa consultoria integra os maiores especialistas do Brasil em ciência da felicidade via Rede de Pesquisa Científica da Felicidade (RPCF). Atuamos desde o diagnóstico até a implementação completa de programas de bem-estar: desenhamos políticas, treinamos equipes, implementamos sistemas e mensuramos resultados.",
    features: [
      {
        title: "Diagnóstico Estratégico",
        description:
          "Mapeamento profundo de cultura, clima e riscos com ferramentas científicas exclusivas.",
      },
      {
        title: "Design de Programas",
        description:
          "Arquitetura de programas de bem-estar sob medida, alinhados à estratégia do negócio.",
      },
      {
        title: "Compliance NR-1 & ESG",
        description:
          "Adequação regulatória completa com documentação estruturada para auditorias e certificações.",
      },
      {
        title: "Mensuração de Impacto",
        description:
          "Dashboard de KPIs e relatórios de ROI para comprovar resultados ao conselho e à diretoria.",
      },
    ],
    benefits: [
      "Conformidade garantida com NR-1 e Lei 14.831/2024",
      "Relatórios executivos para stakeholders e conselhos de administração",
      "Suporte contínuo pós-implementação com especialistas da RPCF",
    ],
    ctaPrimaryLabel: "Solicitar proposta de consultoria",
    ctaPrimaryTopic: "Proposta de Consultoria Estratégica e ESG",
    ctaSecondaryLabel: "Agendar diagnóstico gratuito",
    ctaSecondaryTopic: "Agendamento de Diagnóstico Estratégico Gratuito",
  },
  {
    id: "mentoria",
    index: "02",
    title: "Mentoria",
    cardSubtitle: "Lideranças que Geram Bem-Estar",
    cardDescription:
      "Mentorias individuais e coletivas para líderes, gestores, educadores e implementadores que precisam conduzir mudança cultural, fortalecer times e traduzir propósito em prática.",
    cardHighlights: ["Lideranças", "Gestores", "Educadores"],
    cardCtaLabel: "Desenvolver lideranças",
    petal: FPT_LOGO_PETALS.magenta,
    modalSubtitle: "Desenvolvimento de Lideranças",
    modalHeadline: "Lideranças que Transformam Culturas",
    modalSubheadline:
      "Mentoria individual e coletiva para líderes, gestores e educadores que querem dominar a ciência da felicidade e aplicá-la com excelência.",
    longDescription:
      "Nosso programa de mentoria conecta líderes a especialistas de referência em ciência da felicidade, psicologia positiva e gestão humanizada. Com sessões individuais, mastermind groups e projetos aplicados, desenvolvemos a capacidade de lideranças transformarem culturas organizacionais a partir de evidências científicas.",
    features: [
      {
        title: "Sessões 1:1",
        description:
          "Encontros individuais com mentores especializados, adaptados ao contexto real do líder.",
      },
      {
        title: "Mastermind Groups",
        description:
          "Grupos de líderes que compartilham desafios e soluções práticas em sessões facilitadas.",
      },
      {
        title: "Projeto Aplicado",
        description:
          "Implementação de um programa de bem-estar real, mentoreado do desenho ao resultado.",
      },
      {
        title: "Certificação FPT",
        description:
          "Certificação reconhecida que atesta domínio prático da metodologia Felicidade para Todos.",
      },
    ],
    benefits: [
      "Projeto aplicado com resultados mensuráveis na sua organização ou escola",
      "Acesso à comunidade exclusiva de alumni do Instituto",
      "Acompanhamento contínuo por 12 meses",
    ],
    ctaPrimaryLabel: "Quero ser mentorado",
    ctaPrimaryTopic: "Programa de Mentoria para Lideranças, Gestores e Educadores",
    ctaSecondaryLabel: "Conhecer os mentores",
    ctaSecondaryTopic: "Informações sobre o corpo de mentores do Instituto FPT",
  },
  {
    id: "gamificacao",
    index: "03",
    title: "Gamificação",
    cardSubtitle: "Engajamento que Move Comportamentos",
    cardDescription:
      "Criamos missões, desafios e jornadas gamificadas que aumentam adesão, reforçam aprendizagem e transformam mudança comportamental em experiência envolvente, contínua e mensurável.",
    cardHighlights: ["Missões", "Desafios", "Jornadas"],
    cardCtaLabel: "Ver jornadas gamificadas",
    petal: FPT_LOGO_PETALS.sun,
    modalSubtitle: "Engajamento Inteligente",
    modalHeadline: "Engajamento que Gera Transformação Real",
    modalSubheadline:
      "Missões, desafios e jornadas gamificadas que convertem aprendizagem e mudança comportamental em experiências envolventes e mensuráveis.",
    longDescription:
      "Cada elemento — missões, badges, rankings, desafios — é calibrado cientificamente para maximizar engajamento, retenção e mudança comportamental duradoura. Não é jogo por jogo: é transformação comportamental com propósito e acompanhamento de métricas reais.",
    features: [
      {
        title: "Missões Personalizadas",
        description:
          "Desafios adaptados ao perfil e nível de cada participante com progressão motivadora.",
      },
      {
        title: "Badges & Conquistas",
        description:
          "Sistema de reconhecimentos e premiações que celebram evolução e sustentam a jornada.",
      },
      {
        title: "Rankings & Ligas",
        description:
          "Competição saudável entre equipes, turmas e departamentos com painéis dinâmicos.",
      },
      {
        title: "Jornadas Narrativas",
        description:
          "Storytelling imersivo que conecta cada prática diária a um propósito coletivo maior.",
      },
    ],
    benefits: [
      "Personalização por perfil PERMA+V e forças de caráter VIA",
      "Integração com plataformas de RH, educação e LMS existentes",
      "Analytics detalhado de adesão, progresso e impacto",
      "Framework replicável para empresas, escolas, cidades e comunidades",
    ],
    ctaPrimaryLabel: "Gamificar minha organização",
    ctaPrimaryTopic: "Projeto de Gamificação e Jornadas de Bem-Estar",
    ctaSecondaryLabel: "Ver casos de sucesso",
    ctaSecondaryTopic: "Casos de sucesso em Gamificação do Instituto FPT",
  },
  {
    id: "pd",
    index: "04",
    title: "Pesquisa & Desenvolvimento",
    cardSubtitle: "Ciência Aplicada à Inovação Social",
    cardDescription:
      "Desenvolvemos pesquisas, validações metodológicas, benchmarking internacional e produção de conhecimento aplicado para fortalecer decisões, políticas e soluções de alto impacto.",
    cardHighlights: ["Pesquisa", "Benchmarking", "Inovação"],
    cardCtaLabel: "Explorar pesquisas",
    petal: FPT_LOGO_PETALS.green,
    modalSubtitle: "Pesquisa & Desenvolvimento",
    modalHeadline: "Ciência na Fronteira do Bem-Estar",
    modalSubheadline:
      "Pesquisas robustas, validação de instrumentos, benchmarking global e produção de conhecimento que molda o futuro da felicidade organizacional e territorial.",
    longDescription:
      "Nosso departamento de P&D é referência em pesquisa aplicada à ciência da felicidade no Brasil. Com parcerias universitárias e o maior banco de dados de bem-estar da América Latina (+110.000 respondentes), produzimos instrumentos validados, publicações científicas, benchmarks setoriais e inovações metodológicas que avançam o campo globalmente.",
    features: [
      {
        title: "Pesquisa Aplicada",
        description:
          "Estudos customizados (incluindo FIB e FIB-T) que respondem às perguntas estratégicas da sua organização ou cidade.",
      },
      {
        title: "Benchmarking Global",
        description:
          "Comparação do seu índice de bem-estar com referências setoriais nacionais e internacionais.",
      },
      {
        title: "Validação de Instrumentos",
        description:
          "Adaptação e validação psicométrica de escalas científicas para o contexto brasileiro.",
      },
      {
        title: "Produção Científica",
        description:
          "Artigos, white papers e relatórios que posicionam sua instituição como referência em impacto.",
      },
    ],
    benefits: [
      "Instrumentos validados com rigor psicométrico internacional",
      "Benchmarking setorial exclusivo para seu segmento ou município",
      "Publicações em periódicos revisados por pares e parcerias universitárias",
      "Inovação contínua em métodos, indicadores ODS e ISO 37120",
    ],
    proofPoints: [
      { metric: "+110.000", label: "Recorde Mundial — Pesquisa FIB" },
      { metric: "+219", label: "Municípios impactados" },
      { metric: "+700", label: "Organizações atendidas" },
      { metric: "+1.300", label: "Projetos por ODS" },
    ],
    ctaPrimaryLabel: "Solicitar pesquisa customizada",
    ctaPrimaryTopic: "Pesquisa Customizada / FIB / P&D Institucional",
    ctaSecondaryLabel: "Agendar conversa",
    ctaSecondaryTopic: "Conversa técnica com o núcleo de Pesquisa & Desenvolvimento",
  },
  {
    id: "compliance",
    index: "05",
    title: "Compliance",
    cardSubtitle: "Bem-Estar, Risco e Regulação",
    cardDescription:
      "Apoiamos organizações na adequação à NR-1, Lei 14.831/2024 e gestão de riscos psicossociais, conectando cuidado, prevenção, auditoria e reputação institucional em uma mesma estratégia.",
    cardHighlights: ["NR-1", "Lei 14.831", "Auditoria e evidências"],
    cardCtaLabel: "Ver aderência regulatória",
    petal: FPT_LOGO_PETALS.cyan,
    modalSubtitle: "Bem-Estar & Regulatório",
    modalHeadline: "Conformidade que Protege e Transforma",
    modalSubheadline:
      "Adequação completa à NR-1, Lei 14.831/2024, gestão de riscos psicossociais e certificação institucional — com a credibilidade de quem lidera o campo.",
    longDescription:
      "Nosso serviço de Compliance vai além da adequação burocrática: transformamos obrigações regulatórias em oportunidades estratégicas de bem-estar. Mapeamos riscos psicossociais com o protocolo COPSOQ, adequamos sua organização à NR-1 e à Lei 14.831/2024, conduzimos auditorias de bem-estar e preparamos sua instituição para certificações nacionais e internacionais.",
    features: [
      {
        title: "Mapeamento de Riscos",
        description:
          "Diagnóstico psicossocial COPSOQ completo com identificação de riscos por área e função.",
      },
      {
        title: "Adequação NR-1",
        description:
          "Plano de adequação completo com cronograma, responsáveis, GRO/PGR e evidências documentais.",
      },
      {
        title: "Auditoria de Bem-Estar",
        description:
          "Auditoria independente com checklist de conformidade e plano de ação preventivo e corretivo.",
      },
      {
        title: "Certificação Institucional",
        description:
          "Preparação e acompanhamento para obtenção do Selo Empresa Promotora de Saúde Mental.",
      },
    ],
    benefits: [
      "Conformidade completa com NR-1 e Lei 14.831/2024",
      "Mapeamento estruturado de riscos psicossociais com redução de passivos",
      "Relatórios prontos para auditorias, fiscalizações e certificações",
      "Preparação para o Selo Empresa Promotora de Saúde Mental",
    ],
    ctaPrimaryLabel: "Avaliar minha conformidade",
    ctaPrimaryTopic: "Avaliação de Conformidade NR-1 e Lei 14.831/2024",
    ctaSecondaryLabel: "Falar com especialista NR-1",
    ctaSecondaryTopic: "Falar com especialista em Compliance NR-1 e Riscos Psicossociais",
    internalRoute: {
      to: "/playbook-nr1/app",
      label: "Abrir Playbook NR-1 gratuito",
    },
  },
];
