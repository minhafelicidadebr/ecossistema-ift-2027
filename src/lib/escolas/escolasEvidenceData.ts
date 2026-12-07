export interface CrisisMetric {
  id: string;
  value: string;
  headline: string;
  detail: string;
  source: string;
  accentHex: string;
}

export interface ScientificCaseStudy {
  id: "butao_seligman" | "durlak_sel" | "yale_ruler";
  shortLabel: string;
  eyebrow: string;
  title: string;
  leadMetric: string;
  leadMetricCaption: string;
  summary: string;
  keyStats: readonly {
    value: string;
    label: string;
    detail: string;
  }[];
  takeawayForPrincipal: string;
  citation: string;
  complianceNote?: string;
}

export interface EcosystemPillar {
  id: "estudantes" | "educadores" | "gestao_nr1";
  indexLabel: string;
  tabLabel: string;
  audience: string;
  title: string;
  subtitle: string;
  highlights: readonly string[];
  deliverables: readonly {
    label: string;
    detail: string;
  }[];
  accentHex: string;
  accentSoftBg: string;
  internalRoute?: {
    to: string;
    label: string;
  };
}

export type PilotPlanId = "essencial" | "escola_viva" | "ecossistema_360";

export interface PilotPlan {
  id: PilotPlanId;
  name: string;
  tag: string;
  recommended?: boolean;
  audienceSummary: string;
  duration: string;
  description: string;
  features: readonly string[];
  ctaLabel: string;
  accentHex: string;
}

export interface ImplementationStep {
  stepNumber: string;
  timing: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface EscolasFaqItem {
  q: string;
  a: string;
}

export const HERO_ANCHOR_METRICS = [
  {
    value: "+11 pts",
    label: "ganho percentil em desempenho acadêmico",
    source: "Meta-análise Durlak et al. · 270.034 alunos",
  },
  {
    value: "8.385",
    label: "alunos no Estudo do Butão (Seligman & Adler)",
    source: "Maiores notas nacionais mantidas após 12 meses",
  },
  {
    value: "110.000+",
    label: "pessoas pesquisadas pelo Instituto FPT",
    source: "700+ organizações e 219+ municípios no Brasil",
  },
] as const;

export const SCHOOL_CRISIS_METRICS: readonly CrisisMetric[] = [
  {
    id: "yale-negative-words",
    value: "75%",
    headline: "das palavras sobre a escola são negativas",
    detail:
      "Em levantamento com mais de 22.000 estudantes do Ensino Médio, as três emoções mais citadas foram cansaço (39%), estresse (29%) e tédio (26%).",
    source: "Yale Center for Emotional Intelligence (pesquisa de linha de base escolar)",
    accentHex: "#D71765",
  },
  {
    id: "teen-distress",
    value: "37–40%",
    headline: "dos adolescentes relatam tristeza persistente",
    detail:
      "Indicadores internacionais de saúde pública adolescente mostram escalada de ansiedade, esgotamento e perda de sentido que impactam diretamente foco e frequência.",
    source: "CDC / Pew Research · literatura de Ciência do Bem-Estar para Jovens",
    accentHex: "#FEA917",
  },
  {
    id: "teacher-nr1",
    value: "NR-1 · 2026",
    headline: "sobrecarga docente e novo marco regulatório",
    detail:
      "Educadores relatam frustração, sobrecarga e estresse no topo da rotina — e escolas empregadoras passam a responder pela gestão formal de riscos psicossociais (GRO/PGR).",
    source: "Yale Center for Emotional Intelligence (6.000+ docentes) · Guia Oficial MTE NR-1",
    accentHex: "#0B6E75",
  },
];

export const SCIENTIFIC_CASE_STUDIES: readonly ScientificCaseStudy[] = [
  {
    id: "butao_seligman",
    shortLabel: "Estudo do Butão (Seligman)",
    eyebrow: "Ensaio Clínico Randomizado · Educação Positiva em Escala",
    title: "O marco de Martin Seligman & Alejandro Adler: bem-estar eleva notas reais",
    leadMetric: "771.000+",
    leadMetricCaption: "estudantes avaliados entre Butão, México e Peru",
    summary:
      "Conduzido inicialmente no Butão por Alejandro Adler sob orientação de Martin E. P. Seligman (pai da Psicologia Positiva), o estudo randomizou escolas inteiras para receber 15 meses de currículo de Educação Positiva focado em 10 habilidades de vida (regulação emocional, atenção plena, pensamento crítico e vínculos). O resultado rompeu o mito de que bem-estar 'tira tempo' do conteúdo acadêmico.",
    keyStats: [
      {
        value: "18 escolas · 8.385 alunos",
        label: "Estudo original no Butão",
        detail:
          "Escolas do grupo de intervenção tiveram notas significativamente superiores nos exames nacionais padronizados — e os ganhos seguiram ativos 12 meses após o fim do programa.",
      },
      {
        value: "16,3%",
        label: "do ganho acadêmico explicado por vínculos",
        detail:
          "Análises estatísticas de mediação comprovaram que conexão/relacionamentos saudáveis, perseverança e engajamento foram os motores diretos da melhora nas notas.",
      },
      {
        value: "68.762 (México) + 694.153 (Peru)",
        label: "Replicação em larga escala",
        detail:
          "Confirmado em 70 escolas no México e 694 escolas no Peru: ensinar habilidades socioemocionais gera dividendos acadêmicos replicáveis em diferentes contextos socioeconômicos.",
      },
    ],
    takeawayForPrincipal:
      "Para a diretoria e mantenedores: investir 2h semanais em bem-estar científico não reduz desempenho em vestibulares ou avaliações externas — atua como acelerador comprovado de aprendizagem e engajamento.",
    citation:
      "Adler, A., & Seligman, M. E. P. (2016/2018). Teaching Well-Being Increases Academic Performance: Evidence from Bhutan, Mexico, and Peru. University of Pennsylvania.",
  },
  {
    id: "durlak_sel",
    shortLabel: "Meta-Análise SEL (+11 pts)",
    eyebrow: "Síntese Histórica · Child Development",
    title: "213 escolas e 270 mil alunos: +11 pontos percentis no desempenho acadêmico",
    leadMetric: "+11 pts",
    leadMetricCaption: "ganho médio em percentis acadêmicos frente a grupos controle",
    summary:
      "A meta-análise de Joseph A. Durlak, Roger P. Weissberg e colaboradores é uma das maiores revisões científicas já publicadas sobre programas escolares universais de aprendizagem socioemocional (SEL), abrangendo da Educação Infantil ao Ensino Médio.",
    keyStats: [
      {
        value: "213 programas",
        label: "270.034 estudantes analisados",
        detail:
          "Comparação sistemática entre escolas com programas estruturados e grupos de controle equivalentes.",
      },
      {
        value: "+11 pontos percentis",
        label: "Desempenho escolar mensurável",
        detail:
          "Melhora estatisticamente significativa em notas escolares e testes padronizados sem necessidade de ampliar a carga horária letiva.",
      },
      {
        value: "Menos sofrimento & conflito",
        label: "Clima escolar mais seguro",
        detail:
          "Redução consistente de problemas de conduta e angústia emocional, acompanhada de fortalecimento de comportamentos pró-sociais.",
      },
    ],
    takeawayForPrincipal:
      "Quando o programa segue método estruturado (sequenciado, ativo, focado e explícito — critério SAFE), o retorno aparece simultaneamente no clima disciplinar e nos indicadores pedagógicos.",
    citation:
      "Durlak, J. A., Weissberg, R. P., Dymnicki, A. B., Taylor, R. D., & Schellinger, K. B. (2011). The Impact of Enhancing Students' Social and Emotional Learning. Child Development, 82(1), 405–432.",
  },
  {
    id: "yale_ruler",
    shortLabel: "Pesquisas de Yale (RULER & Bem-Estar)",
    eyebrow: "Literatura Internacional de Referência · Inteligência Emocional",
    title: "Evidências do Centro de Inteligência Emocional de Yale e da Ciência do Bem-Estar",
    leadMetric: "RULER",
    leadMetricCaption: "menos ansiedade, menor burnout docente e melhor foco em sala",
    summary:
      "Pesquisas controladas conduzidas na Universidade de Yale — tanto na abordagem sistêmica RULER (Dr. Marc Brackett) quanto em estudos sobre cursos psicoeducacionais de Ciência do Bem-Estar (Dra. Laurie Santos / Bruce Hood) — demonstram que habilidades emocionais e hábitos de felicidade podem ser ensinados de forma prática para jovens e adultos.",
    keyStats: [
      {
        value: "Clima & Vínculo",
        label: "Ensaios randomizados RULER",
        detail:
          "Salas que aplicam inteligência emocional estruturada exibem maior calor pedagógico, mais autonomia estudantil, menos problemas de atenção e melhores notas.",
      },
      {
        value: "Proteção Docente",
        label: "Menos estresse e burnout",
        detail:
          "Quando educadores também recebem formação em regulação emocional, caem os índices de esgotamento e melhora a qualidade das interações diárias.",
      },
      {
        value: "Resiliência sob Pressão",
        label: "Cursos de Ciência do Bem-Estar",
        detail:
          "Estudos controlados mostram ganhos estatisticamente significativos de bem-estar mental e proteção emocional em períodos de alta pressão acadêmica.",
      },
    ],
    takeawayForPrincipal:
      "Por isso o nosso piloto não atua só no estudante: inclui a formação completa de educadores e colaboradores para transformar a cultura inteira da escola.",
    citation:
      "Brackett, M. A. et al. (Yale Center for Emotional Intelligence · CASEL SELect RULER); Santos, L. & Hood, B. (estudos controlados sobre cursos de Ciência do Bem-Estar).",
    complianceNote:
      "Nota de transparência: referências públicas da literatura científica internacional. O Instituto Felicidade para Todos é uma plataforma brasileira independente, sem afiliação, certificação ou endosso de Yale University.",
  },
];

export const ECOSYSTEM_PILLARS: readonly EcosystemPillar[] = [
  {
    id: "estudantes",
    indexLabel: "01",
    tabLabel: "Estudantes & Jovens",
    audience: "Ensino Médio & Anos Finais · 5 semanas (2–3h/sem)",
    title: "Ciência do Bem-Estar Educacional + PERMA Lab + Tutora AlegrIA",
    subtitle:
      "Uma jornada leve, gamificada e na linguagem do adolescente brasileiro — unindo microaulas práticas, mapa Mini PERMA+V e acompanhamento contínuo sem exposição individual.",
    highlights: [
      "5 módulos autorais com base científica verificável (emoções, atenção, conexões, propósito e vitalidade)",
      "PERMA Lab interativo com desafios semanais e diário de práticas baseadas em evidência",
      "Tutora AlegrIA com respostas ancoradas em ciência (acolhimento educativo sem diagnóstico clínico)",
      "LGPD Art. 14 nativa: consentimento parental digital obrigatório e total sigilo dos relatos individuais",
    ],
    deliverables: [
      { label: "Diagnóstico Inicial", detail: "Mini PERMA+V (24 itens) com devolutiva educativa instantânea ao jovem" },
      { label: "Engajamento Contínuo", detail: "Trilhas curtas em celular, tablet ou computador sem exigir infraestrutura extra" },
      { label: "Segurança Jurídica", detail: "Separação rígida entre dado individual protegido e painel agregado da turma" },
    ],
    accentHex: "#0B6E75",
    accentSoftBg: "#EFFCFC",
    internalRoute: {
      to: "/ciencia-do-bem-estar",
      label: "Explorar trilha estudantil",
    },
  },
  {
    id: "educadores",
    indexLabel: "02",
    tabLabel: "Educadores & Colaboradores",
    audience: "Docentes, Coordenação & Equipe Administrativa",
    title: "Curso Completo de Ciência da Felicidade (7 Eixos) para quem ensina",
    subtitle:
      "Nenhum programa escolar se sustenta com professores esgotados. No piloto, sua escola pode incluir a formação completa em Ciência da Felicidade para docentes e equipe interna.",
    highlights: [
      "Formação estruturada nos 7 Eixos da Ciência da Felicidade aplicada à vida e ao trabalho",
      "Ferramentas de autocuidado, regulação do estresse e fortalecimento de vínculos da equipe pedagógica",
      "Estúdio Educador IA e roteiros prontos para facilitar rodas de conversa sem sobrecarregar o planejamento",
      "Reconhecimento e certificação emitida pelo Instituto Felicidade para Todos para desenvolvimento docente",
    ],
    deliverables: [
      { label: "7 Eixos Científicos", detail: "Conteúdo prático com vídeo, leituras curtas, exercícios e fórum orientado" },
      { label: "Apoio Pedagógico", detail: "Onboarding assistido para coordenadores conduzirem o piloto com segurança" },
      { label: "Clima de Equipe", detail: "Redução do desgaste emocional e linguagem comum entre professores e alunos" },
    ],
    accentHex: "#D71765",
    accentSoftBg: "#FDF2F7",
    internalRoute: {
      to: "/ciencia-da-felicidade",
      label: "Ver curso dos 7 Eixos",
    },
  },
  {
    id: "gestao_nr1",
    indexLabel: "03",
    tabLabel: "Gestão Escolar & NR-1",
    audience: "Direção, Mantenedores, RH Escolar & Secretarias",
    title: "Painel Agregado (k ≥ 5) + Base Científica NR-1 (+3.000 artigos)",
    subtitle:
      "Transforme cuidado humano em governança demonstrável para famílias, conselhos mantenedores e exigências da NR-1 (GRO/PGR) apoiadas por mais de 3.000 artigos científicos divididos em drivers de bem-estar no trabalho.",
    highlights: [
      "Painel institucional com adesão, conclusão e evolução agregada por turma ou setor (sigilo mínimo k ≥ 5)",
      "Base científica com +3.000 artigos organizados em drivers de bem-estar no trabalho para mapear riscos psicossociais (FIB-T / COPSOQ II)",
      "Matriz científica de recomendações orientadas por dados para priorizar ações coletivas (Hierarquia de Controles)",
      "Relatório executivo de fechamento do piloto pronto para apresentar a famílias, mantenedores ou secretarias",
    ],
    deliverables: [
      { label: "Conformidade NR-1", detail: "Fluxo estruturado para inventário de riscos psicossociais e plano de ação (PGR)" },
      { label: "Privacidade Auditável", detail: "Supressão automática para grupos com menos de 5 respondentes" },
      { label: "Devolutiva Assistida", detail: "Reunião estratégica de encerramento com leitura dos indicadores do piloto" },
    ],
    accentHex: "#8A5A00",
    accentSoftBg: "#FFFBEB",
    internalRoute: {
      to: "/playbook-nr1",
      label: "Conhecer Base Científica NR-1",
    },
  },
];

export const PILOT_PLANS: readonly PilotPlan[] = [
  {
    id: "essencial",
    name: "Piloto Essencial",
    tag: "Foco Estudantes",
    audienceSummary: "Ideal para iniciar com 2 a 6 turmas do Ensino Médio ou Anos Finais",
    duration: "Ciclo assistido de 5 semanas",
    description:
      "Implantação ágil da jornada científica de bem-estar para adolescentes com acompanhamento institucional completo.",
    features: [
      "Jornada Ciência do Bem-Estar Educacional (5 módulos) + PERMA Lab",
      "Diagnóstico inicial Mini PERMA+V com devolutiva educativa para cada jovem",
      "Tutora AlegrIA + fluxo completo de consentimento parental (LGPD Art. 14)",
      "Painel agregado por turma (sigilo k ≥ 5) + relatório executivo do piloto",
    ],
    ctaLabel: "Selecionar Piloto Essencial",
    accentHex: "#0B6E75",
  },
  {
    id: "escola_viva",
    name: "Piloto Escola Viva",
    tag: "Mais Recomendado",
    recommended: true,
    audienceSummary: "Alunos + Educadores & Colaboradores evoluindo na mesma linguagem",
    duration: "Ciclo assistido de 5 a 8 semanas",
    description:
      "Combina a transformação estudantil com o cuidado real da equipe docente por meio do Curso de Ciência da Felicidade.",
    features: [
      "Tudo do Piloto Essencial para estudantes e turmas selecionadas",
      "Acesso ao Curso Ciência da Felicidade (7 Eixos) para educadores e colaboradores",
      "Onboarding pedagógico ao vivo + guia de mediação para coordenação",
      "Reunião executiva de devolutiva com recomendações para expansão anual",
    ],
    ctaLabel: "Selecionar Escola Viva",
    accentHex: "#D71765",
  },
  {
    id: "ecossistema_360",
    name: "Ecossistema 360° + NR-1",
    tag: "Governança Completa",
    audienceSummary: "Escolas privadas, grupos educacionais, redes municipais e ONGs",
    duration: "Piloto estruturado + trilha NR-1",
    description:
      "Unifica bem-estar estudantil, formação da equipe e adequação estratégica aos riscos psicossociais da NR-1 (GRO/PGR).",
    features: [
      "Tudo do Piloto Escola Viva (Estudantes + Curso 7 Eixos para colaboradores)",
      "Base científica NR-1 (+3.000 artigos em drivers de bem-estar no trabalho) com diagnóstico e plano GRO/PGR",
      "Mentorias do Instituto, palestras e indicadores executivos para mantenedores e famílias",
      "Condições institucionais diferenciadas para redes públicas e organizações sociais",
    ],
    ctaLabel: "Selecionar Ecossistema 360°",
    accentHex: "#162033",
  },
];

export const IMPLEMENTATION_STEPS: readonly ImplementationStep[] = [
  {
    stepNumber: "01",
    timing: "Semana 0 · 30 min",
    title: "Diagnóstico & Alinhamento do Piloto",
    description:
      "Reunião de demonstração com nossa equipe para mapear o perfil da escola, definir as turmas piloto e decidir se educadores e NR-1 entram já na primeira onda.",
    deliverable: "Escopo sob medida + proposta personalizada",
  },
  {
    stepNumber: "02",
    timing: "Semana 1",
    title: "Configuração, LGPD & Onboarding da Equipe",
    description:
      "Criamos a organização, turmas e convites. Disparos prontos para consentimento parental digital (LGPD Art. 14) e encontro rápido de alinhamento com coordenadores.",
    deliverable: "Ambiente ativo + kit de comunicação para famílias",
  },
  {
    stepNumber: "03",
    timing: "Semanas 2 a 5",
    title: "Jornada Assistida (Alunos + Educadores)",
    description:
      "Estudantes avançam 2–3h por semana no próprio ritmo com a Tutora AlegrIA e o PERMA Lab, enquanto professores podem cursar os 7 Eixos da Ciência da Felicidade.",
    deliverable: "Acompanhamento semanal de adesão agregada",
  },
  {
    stepNumber: "04",
    timing: "Semana 6",
    title: "Relatório Executivo & Decisão de Escala",
    description:
      "Apresentação dos indicadores agregados por turma (respeitando privacidade k ≥ 5), aprendizados do piloto e plano claro para adoção permanente ou expansão na rede.",
    deliverable: "Relatório institucional + plano de continuidade",
  },
];

export const ESCOLAS_FAQ: readonly EscolasFaqItem[] = [
  {
    q: "Preciso de infraestrutura de TI ou laboratório especial?",
    a: "Não. Basta acesso à internet e um navegador comum. A plataforma funciona em celular, tablet e computador, tanto no horário escolar quanto em casa, com implantação sem fricção.",
  },
  {
    q: "Educadores e colaboradores também podem participar do piloto?",
    a: "Sim. Além da jornada para adolescentes, a escola pode incluir o Curso completo de Ciência da Felicidade (7 Eixos) para professores, coordenação e equipe administrativa, além da nossa base científica NR-1 com mais de 3.000 artigos divididos em drivers de bem-estar no trabalho para gestão preventiva de riscos psicossociais.",
  },
  {
    q: "Como funciona a proteção de dados de menores (LGPD Art. 14)?",
    a: "O fluxo exige consentimento parental digital para menores de 18 anos e coleta apenas o mínimo necessário. Conversas com a Tutora AlegrIA e relatos pessoais nunca são exibidos ao gestor — o painel escolar mostra somente indicadores agregados com supressão automática para grupos com menos de 5 respondentes (k ≥ 5).",
  },
  {
    q: "A plataforma tem vínculo oficial com a Universidade de Yale?",
    a: "Não. Somos uma plataforma educacional brasileira independente desenvolvida pelo Instituto Felicidade para Todos. Utilizamos referências públicas da literatura científica internacional (como Seligman/Adler, Durlak et al. e pesquisas de Yale sobre inteligência emocional e bem-estar), sem afiliação, certificação ou endosso de Yale University.",
  },
  {
    q: "Quanto custa o piloto e existem condições para escolas públicas ou ONGs?",
    a: "O investimento é dimensionado conforme o número de estudantes, a inclusão da formação docente (7 Eixos) e o módulo NR-1. Temos condições especiais de fomento e parceria para escolas públicas, secretarias de educação e ONGs — solicite uma proposta no formulário abaixo.",
  },
];

export interface PilotScopeInput {
  students: number;
  educators: number;
  includeEducatorsCourse: boolean;
  includeNr1: boolean;
}

export interface PilotScopeRecommendation {
  recommendedPlanId: PilotPlanId;
  recommendedPlanName: string;
  estimatedClasses: number;
  durationWeeks: number;
  highlights: string[];
  summaryText: string;
}

export function computePilotRecommendation(input: PilotScopeInput): PilotScopeRecommendation {
  const safeStudents = Math.max(25, Math.min(2000, input.students));
  const safeEducators = Math.max(5, Math.min(300, input.educators));
  const estimatedClasses = Math.max(1, Math.round(safeStudents / 32));

  let recommendedPlanId: PilotPlanId = "essencial";
  let recommendedPlanName = "Piloto Essencial (Estudantes)";
  let durationWeeks = 5;

  if (input.includeNr1) {
    recommendedPlanId = "ecossistema_360";
    recommendedPlanName = "Ecossistema 360° + NR-1";
    durationWeeks = 8;
  } else if (input.includeEducatorsCourse) {
    recommendedPlanId = "escola_viva";
    recommendedPlanName = "Piloto Escola Viva (Alunos + Educadores)";
    durationWeeks = 6;
  }

  const highlights: string[] = [
    `${safeStudents} estudantes (~${estimatedClasses} ${estimatedClasses === 1 ? "turma" : "turmas"}) com Mini PERMA+V, PERMA Lab e Tutora AlegrIA`,
    "Painel institucional agregado com sigilo automático k ≥ 5 e consentimento LGPD Art. 14",
  ];

  if (input.includeEducatorsCourse || input.includeNr1) {
    highlights.push(
      `${safeEducators} educadores/colaboradores no Curso Ciência da Felicidade (7 Eixos) + onboarding pedagógico`,
    );
  }

  if (input.includeNr1) {
    highlights.push(
      "Base Científica NR-1 (+3.000 artigos em drivers de bem-estar no trabalho) aplicada à equipe escolar com plano GRO/PGR",
    );
  }

  const summaryText = `Modalidade sugerida: ${recommendedPlanName} | ~${safeStudents} alunos (${estimatedClasses} turmas) | ${safeEducators} educadores | Curso 7 Eixos equipe: ${
    input.includeEducatorsCourse || input.includeNr1 ? "Sim" : "Não"
  } | Base Científica NR-1: ${input.includeNr1 ? "Sim" : "Não"}`;

  return {
    recommendedPlanId,
    recommendedPlanName,
    estimatedClasses,
    durationWeeks,
    highlights,
    summaryText,
  };
}
