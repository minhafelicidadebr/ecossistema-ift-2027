import {
  ECOSYSTEM_PHONE_ITEMS,
  type EcosystemPhoneItem,
} from "../escolas/ecosystemPhoneDeckEngine";

export type HomeV2PillarId =
  | "pilar_7_cursos"
  | "pilar_bem_estar_jovens"
  | "pilar_nr1_trabalho";

export type ExtraFeatureIconKey =
  | "articles"
  | "ted"
  | "diploma"
  | "roulette"
  | "studio"
  | "nr1";

export interface CrisisSolutionFlipCard {
  id: string;
  sectorLabel: string;
  accentHex: string;
  softBgHex: string;
  crisisMetric: string;
  crisisMetricContext: string;
  crisisHeadline: string;
  crisisSummary: string;
  solutionMetric: string;
  solutionHeadline: string;
  solutionSummary: string;
  solutionProofPoints: readonly [string, string, string];
  ctaLabel: string;
  ctaRoute: string;
}

export interface ExtraLearningFeature {
  id: string;
  pillarId: HomeV2PillarId;
  shortLabel: string;
  iconKey: ExtraFeatureIconKey;
  accentHex: string;
  modalTitle: string;
  modalTagline: string;
  neuroscienceWhy: string;
  practicalExample: string;
  evidenceAnchor: string;
  deliverables: readonly [string, string, string];
  ctaLabel: string;
  ctaRoute: string;
}

export interface HomeV2AccordionPillar {
  id: HomeV2PillarId;
  orderNumber: string;
  kicker: string;
  title: string;
  objectivePhrase: string;
  pedagogicalSubtitle: string;
  accentHex: string;
  softBgHex: string;
  countBadge: string;
  primaryCtaLabel: string;
  primaryCtaRoute: string;
  phoneItems: readonly EcosystemPhoneItem[];
  extraFeatures: readonly ExtraLearningFeature[];
}

export interface ImpactProfileV2 {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  highlights: readonly [string, string];
  ctaLabel: string;
  ctaRoute: string;
  accentHex: string;
}

export interface EcosystemNetworkItem {
  id: string;
  name: string;
  role: string;
  description: string;
}

export interface StrategicFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CRISIS_SOLUTION_FLIP_CARDS: readonly CrisisSolutionFlipCard[] = [
  {
    id: "flip-escolas",
    sectorLabel: "Escolas & Jovens",
    accentHex: "#0B6E75",
    softBgHex: "#E6F6F7",
    crisisMetric: "75%",
    crisisMetricContext: "das palavras ditas por jovens sobre a escola hoje são negativas (Yale CEI)",
    crisisHeadline: "Ansiedade, distração digital e desengajamento em sala",
    crisisSummary:
      "Sem método validado, a sobrecarga emocional derruba o clima escolar, o foco nos estudos e a permanência dos estudantes.",
    solutionMetric: "+11 pts",
    solutionHeadline: "Educação Positiva validada eleva desempenho e clima",
    solutionSummary:
      "Meta-análise CASEL (270.034 alunos) comprova ganhos simultâneos em aprendizagem acadêmica, vínculos e autorregulação.",
    solutionProofPoints: [
      "5 Módulos Gamificados + MindLab alinhados às 10 competências da BNCC",
      "Provinha da Alegria com nota na hora, Diplominha 3D e Roleta de Impacto",
      "Estúdio IA para Professores sem sobrecarga operacional (LGPD Art. 14)",
    ],
    ctaLabel: "Conhecer Proposta das 5 Escolas Piloto",
    ctaRoute: "/escolas",
  },
  {
    id: "flip-empresas",
    sectorLabel: "Empresas & NR-1",
    accentHex: "#D71765",
    softBgHex: "#FCE7F3",
    crisisMetric: "NR-1",
    crisisMetricContext: "Portaria MTE nº 1.419/2024 exige gestão formal de riscos psicossociais",
    crisisHeadline: "Burnout (CID-11), afastamentos e pressão regulatória",
    crisisSummary:
      "Organizações que tratam bem-estar com palestras isoladas acumulam passivo humano, rotatividade e vulnerabilidade no GRO/PGR.",
    solutionMetric: "+3.000",
    solutionHeadline: "Drivers científicos de bem-estar + Playbook GRO/PGR",
    solutionSummary:
      "Unimos COPSOQ II, FIB-T, PERMA+V e Formação em Ciência da Felicidade no Trabalho para prevenir exaustão com evidência.",
    solutionProofPoints: [
      "Playbook NR-1 com diagnóstico estruturado e plano de ação auditável",
      "Base curada de +3.000 estudos organizados em drivers de bem-estar",
      "Segurança psicológica e Capital Psicológico (HERO) para lideranças",
    ],
    ctaLabel: "Explorar Playbook NR-1 & Trabalho",
    ctaRoute: "/playbook-nr1",
  },
  {
    id: "flip-cidades",
    sectorLabel: "Sociedade & Cidades",
    accentHex: "#15803D",
    softBgHex: "#DCFCE7",
    crisisMetric: "14 anos",
    crisisMetricContext: "de dados do World Happiness Report (Oxford) alertam para solidão urbana",
    crisisHeadline: "Crescimento econômico sem progresso em bem-estar social",
    crisisSummary:
      "Indicadores puramente financeiros não capturam saúde mental comunitária, confiança social nem pertencimento cívico.",
    solutionMetric: "17 ODS",
    solutionHeadline: "Desenvolvimento sustentável com indicadores Além do PIB",
    solutionSummary:
      "Métricas FIB-T, ISO 37120 e programas comunitários transformam bairros, municípios e redes sociais em territórios de cuidado.",
    solutionProofPoints: [
      "Diagnósticos populacionais FIB-T integrados aos 17 ODS da ONU",
      "Estúdio Cidade Feliz e projetos como Brasília Cidade Feliz",
      "Articulação em rede com gestores públicos, ONGs e lideranças locais",
    ],
    ctaLabel: "Explorar Cidades & Sociedade Feliz",
    ctaRoute: "/sociedade-feliz",
  },
  {
    id: "flip-familias",
    sectorLabel: "Famílias & Educadores",
    accentHex: "#D97706",
    softBgHex: "#FEF3C7",
    crisisMetric: "47%",
    crisisMetricContext: "do tempo acordado a mente vaga em ruminação ou alerta (Harvard)",
    crisisHeadline: "Pais e docentes exaustos tentando ajudar sem bússola prática",
    crisisSummary:
      "Entre telas, cobranças e rotinas aceleradas, sobra culpa e faltam ferramentas simples para cultivar diálogo e afeto em casa.",
    solutionMetric: "85+ anos",
    solutionHeadline: "Vínculos acolhedores são o maior protetor da saúde humana",
    solutionSummary:
      "O estudo mais longo de Harvard comprova: rituais curtos de conexão diária na família e na escola mudam trajetórias inteiras.",
    solutionProofPoints: [
      "Portal da Família com palestras TED comentadas e guias de conversa à mesa",
      "Poemas ilustrados em PDF e cartões de gentileza enviados pelos estudantes",
      "Trilha de Ciência da Felicidade para o florescimento de quem cuida",
    ],
    ctaLabel: "Abrir Portal da Família",
    ctaRoute: "/familia",
  },
] as const;

export const NR1_WORKPLACE_PHONE_ITEMS: readonly EcosystemPhoneItem[] = [
  {
    id: "nr1-01-diagnostico",
    trackId: "apps",
    orderLabel: "Driver 01",
    kicker: "NR-1 · GRO/PGR",
    title: "Diagnóstico Psicossocial COPSOQ II & FIB-T",
    hook: "Mapeamento ético de riscos psicossociais com sigilo estatístico k ≥ 5 e leitura imediata para o PGR.",
    principles: [
      "Alinhado à Portaria MTE nº 1.419/2024 e ao Guia Oficial da NR-1",
      "Integra COPSOQ II, FIB-T, PERMA+V e 24 Forças VIA",
      "Protege anonimato individual com visão estratégica por equipe",
    ],
    ctaLabel: "Explorar Driver 01",
    accentHex: "#BE123C",
    accentSoftBg: "#FFE4E6",
    imageKey: "appObservatorioNr1",
    imageAlt: "Equipe de gestão acompanhando painel agregado de indicadores psicossociais NR-1",
    deepDive: {
      painTitle: "Empresas sem metodologia auditável para o Inventário de Riscos da NR-1",
      painDescription:
        "Questionários improvisados não atendem ao rigor técnico do GRO/PGR, geram desconfiança na equipe e não apontam onde agir primeiro.",
      shiftTitle: "Diagnóstico científico pronto para orientar decisões de RH e Liderança",
      shiftDescription:
        "A combinação de COPSOQ II, FIB-T e PERMA+V revela sobrecarga, autonomia, suporte social e sentido no trabalho com clareza executiva.",
      neuroMechanismTitle: "Segurança Psicológica & Transparência Agregada",
      neuroMechanismBody:
        "Quando colaboradores confiam no sigilo estatístico (k ≥ 5), o relato reflete a realidade operacional — permitindo intervenções preventivas antes do afastamento.",
      brainFocus: "Redução de ameaça social e ativação de cooperação organizacional",
      classroomTransfer:
        "Relatório de riscos psicossociais pronto para compor o PGR e guiar ciclos trimestrais de melhoria.",
      metricHighlight: "k ≥ 5",
      metricLabel: "anonimato estatístico garantido em todos os recortes de equipe e liderança",
      citations: [
        "Portaria MTE nº 1.419/2024 — Atualização da NR-1 (Riscos Psicossociais)",
        "Kristensen et al. — Copenhagen Psychosocial Questionnaire (COPSOQ II)",
        "Bakker & Demerouti — Modelo Job Demands-Resources (JD-R)",
      ],
      deliverables: [
        "Instrumentos científicos calibrados para o contexto brasileiro",
        "Mapa de calor de drivers psicossociais por área",
        "Checklist de evidências para governança GRO/PGR",
      ],
      exploreRoute: {
        to: "/playbook-nr1",
        label: "Abrir Playbook NR-1 Completo",
      },
      pilotContext:
        "Interesse no Diagnóstico Psicossocial NR-1 (COPSOQ II + FIB-T + PERMA+V)",
    },
  },
  {
    id: "nr1-02-drivers-ciencia",
    trackId: "apps",
    orderLabel: "Driver 02",
    kicker: "Base Oxford & JD-R",
    title: "Drivers de Bem-Estar (+3.000 Estudos)",
    hook: "Biblioteca viva conectando cada fator de risco psicossocial a intervenções científicas comprovadas.",
    principles: [
      "Autonomia, justiça, reconhecimento e carga de trabalho mapeados",
      "Curadoria baseada no Oxford Wellbeing Research Centre",
      "Planos práticos sem jargão clínico para gestores de linha",
    ],
    ctaLabel: "Explorar Driver 02",
    accentHex: "#0B6E75",
    accentSoftBg: "#E6F6F7",
    imageKey: "eixo6",
    imageAlt: "Profissionais em pausa restauradora ao ar livre em ambiente corporativo saudável",
    deepDive: {
      painTitle: "Relatórios que apontam problemas sem dizer o que fazer na segunda-feira",
      painDescription:
        "A maioria das pesquisas de clima termina em gráficos estáticos que não se traduzem em rituais de gestão nem em redução real de estresse.",
      shiftTitle: "Cada indicador conectado a micro-intervenções baseadas em evidência",
      shiftDescription:
        "Mais de 3.000 estudos organizados por drivers (pertencimento, clareza de papel, energia, propósito e liderança) entregam ações executáveis.",
      neuroMechanismTitle: "Equilíbrio Demandas-Recursos & Recuperação Alostática",
      neuroMechanismBody:
        "O esgotamento surge quando demandas crônicas excedem os recursos de autonomia e apoio. Calibrar esses drivers restaura energia cognitiva e previne Burnout (CID-11).",
      brainFocus: "Regulação do eixo HPA e preservação do córtex pré-frontal executivo",
      classroomTransfer:
        "Planos de ação trimestrais com metas mensuráveis por departamento e acompanhamento contínuo.",
      metricHighlight: "+3.000",
      metricLabel: "estudos científicos curados em drivers práticos de bem-estar organizacional",
      citations: [
        "De Neve & Ward (Oxford Wellbeing Research Centre) — Workplace Wellbeing & Performance",
        "OMS CID-11 (2019) — Definição ocupacional da Síndrome de Burnout",
      ],
      deliverables: [
        "Matriz de drivers ligando risco NR-1 à intervenção recomendada",
        "Guias rápidos de prevenção de sobrecarga para gestores",
        "Biblioteca de micro-práticas de 5 minutos para equipes",
      ],
      exploreRoute: {
        to: "/playbook-nr1",
        label: "Explorar Drivers Científicos NR-1",
      },
      pilotContext: "Interesse na Base de Drivers Científicos NR-1 (+3.000 estudos)",
    },
  },
  {
    id: "nr1-03-lideranca-hero",
    trackId: "apps",
    orderLabel: "Driver 03",
    kicker: "Segurança Psicológica",
    title: "Liderança Positiva & Capital HERO",
    hook: "Formação prática para líderes criarem times seguros, produtivos e emocionalmente sustentáveis.",
    principles: [
      "Desenvolve Esperança, Eficácia, Resiliência e Otimismo (HERO)",
      "Rituais de feedback construtivo e prevenção de assédio",
      "Aumenta retenção de talentos e engajamento real",
    ],
    ctaLabel: "Explorar Driver 03",
    accentHex: "#D97706",
    accentSoftBg: "#FEF3C7",
    imageKey: "eixo3",
    imageAlt: "Líderes em conversa colaborativa com foco em segurança psicológica e inovação",
    deepDive: {
      painTitle: "Líderes promovidos por mérito técnico sem preparo para gestão humana",
      painDescription:
        "Comunicação defensiva, metas ambíguas e microgerenciamento são algumas das maiores fontes de risco psicossocial nas organizações.",
      shiftTitle: "Lideranças capacitadas em ciência da felicidade no trabalho",
      shiftDescription:
        "Com protocolos de Segurança Psicológica (Amy Edmondson) e Capital Psicológico HERO, líderes elevam confiança e performance simultaneamente.",
      neuroMechanismTitle: "Co-Regulação em Equipe & Segurança Psicológica",
      neuroMechanismBody:
        "Equipes com alta segurança psicológica aprendem mais rápido com erros, reduzem conflitos silenciosos e apresentam menor nível basal de cortisol.",
      brainFocus: "Circuitos de confiança interpessoal e tomada de decisão criativa",
      classroomTransfer:
        "Reuniões 1:1 estruturadas, acordos de carga de trabalho claros e reconhecimento baseado em forças.",
      metricHighlight: "Fator #1",
      metricLabel: "Segurança Psicológica é o principal preditor de equipes de alta eficácia (Harvard/Google)",
      citations: [
        "Edmondson (2018) — The Fearless Organization (Harvard Business School)",
        "Luthans, Youssef & Avolio — Psychological Capital (PsyCap HERO)",
      ],
      deliverables: [
        "Trilha de Liderança Positiva ancorada em ciência",
        "Roteiros de conversas 1:1 e acordos de equipe saudáveis",
        "Painel de evolução do clima e segurança psicológica",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-3",
        label: "Conhecer Formação de Lideranças",
      },
      pilotContext: "Interesse em Formação de Lideranças & Segurança Psicológica NR-1",
    },
  },
  {
    id: "nr1-04-formacao-equipes",
    trackId: "apps",
    orderLabel: "Driver 04",
    kicker: "Educação Corporativa",
    title: "Formação em Bem-Estar no Trabalho",
    hook: "Trilhas curtas e envolventes que colocam a Ciência da Felicidade na rotina real dos colaboradores.",
    principles: [
      "Módulos aplicáveis em 15 minutos por semana no celular",
      "Desenvolve foco (Flow), pausas restauradoras e vínculos",
      "Certificação e Provinha da Alegria com reconhecimento",
    ],
    ctaLabel: "Explorar Driver 04",
    accentHex: "#15803D",
    accentSoftBg: "#DCFCE7",
    imageKey: "appEstudioEducador",
    imageAlt: "Profissional sorrindo enquanto acessa trilha de bem-estar no trabalho em ambiente iluminado",
    deepDive: {
      painTitle: "Treinamentos obrigatórios entediantes que ninguém aplica na rotina",
      painDescription:
        "Vídeos longos de compliance geram fadiga e não constroem hábitos reais de prevenção ao estresse nem fortalecem o espírito de equipe.",
      shiftTitle: "Micro-aprendizagem ativa que gera hábitos duradouros",
      shiftDescription:
        "A combinação de ciência acessível, laboratórios práticos e Provinha da Alegria transforma saúde ocupacional em cultura viva.",
      neuroMechanismTitle: "Neuroplasticidade por Micro-Hábitos & Reforço Positivo",
      neuroMechanismBody:
        "Pequenas práticas repetidas em contexto real consolidam circuitos de autorregulação muito melhor do que palestras anuais isoladas.",
      brainFocus: "Consolidação de hábitos no estriado dorsal e motivação intrínseca",
      classroomTransfer:
        "Maior adesão voluntária das equipes e documentação concreta de capacitação preventiva no PGR.",
      metricHighlight: "15 min/sem",
      metricLabel: "formato leve desenhado para a rotina real de equipes híbridas e presenciais",
      citations: [
        "Seligman (2011) — Modelo PERMA+V aplicado às organizações",
        "Csikszentmihalyi — Flow e engajamento sustentável no trabalho",
      ],
      deliverables: [
        "Trilha completa de Felicidade no Trabalho (Eixo 06 + Laboratório)",
        "Provinha da Alegria com certificados verificáveis para RH",
        "Campanhas internas de gentileza e reconhecimento entre pares",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-6",
        label: "Abrir Formação em Bem-Estar no Trabalho",
      },
      pilotContext: "Interesse em Formação em Bem-Estar no Trabalho & NR-1",
    },
  },
  {
    id: "nr1-05-governanca-evidencia",
    trackId: "apps",
    orderLabel: "Driver 05",
    kicker: "Relatórios & Compliance",
    title: "Governança Contínua GRO/PGR",
    hook: "Ciclo trimestral de mensuração, evidências documentais e evolução clara para diretoria e CIPA.",
    principles: [
      "Histórico comparativo de indicadores psicossociais",
      "Integração com SIPAT, CIPA e programas de saúde corporativa",
      "Evidências prontas para auditorias internas e externas",
    ],
    ctaLabel: "Explorar Driver 05",
    accentHex: "#0369A1",
    accentSoftBg: "#E0F2FE",
    imageKey: "eixo7",
    imageAlt: "Análise estratégica de dados de bem-estar organizacional e governança sustentável",
    deepDive: {
      painTitle: "Ações bem-intencionadas sem rastreabilidade nem comprovação de impacto",
      painDescription:
        "Sem linha de base e reavaliação periódica, o RH não consegue comprovar retorno à diretoria nem sustentar a conformidade da NR-1 ao longo do ano.",
      shiftTitle: "Governança psicossocial clara, contínua e orientada por evidências",
      shiftDescription:
        "Cada ciclo gera comparativo de evolução, plano de ação documentado e recomendações calibradas pelo ecossistema do Instituto.",
      neuroMechanismTitle: "Ciclo de Feedback Contínuo & Cultura de Aprendizagem",
      neuroMechanismBody:
        "Organizações que medem, escutam e devolvem melhorias visíveis fortalecem a percepção de justiça organizacional — fator-chave de saúde mental no trabalho.",
      brainFocus: "Percepção de justiça, pertencimento e previsibilidade segura",
      classroomTransfer:
        "Devolutivas executivas trimestrais para RH, Diretoria, SESMT e CIPA.",
      metricHighlight: "360°",
      metricLabel: "ciclo completo: diagnóstico, formação, intervenção prática e reavaliação auditável",
      citations: [
        "Norma Regulamentadora NR-1 (GRO/PGR) — Melhoria Contínua",
        "World Happiness Report — Indicadores de Bem-Estar no Trabalho (Gallup/Oxford)",
      ],
      deliverables: [
        "Linha de base + reavaliação comparativa de riscos psicossociais",
        "Dossiê documental das ações preventivas realizadas",
        "Acompanhamento consultivo com a metodologia do Instituto",
      ],
      exploreRoute: {
        to: "/playbook-nr1",
        label: "Ver Estrutura GRO/PGR",
      },
      pilotContext: "Interesse em Governança Contínua GRO/PGR e NR-1",
    },
  },
];

const EDUCADORES_7_ITEMS = ECOSYSTEM_PHONE_ITEMS.filter(
  (item) => item.trackId === "educadores",
);
const ADOLESCENTES_5_ITEMS = ECOSYSTEM_PHONE_ITEMS.filter(
  (item) => item.trackId === "adolescentes",
);

export const HOME_V2_ACCORDION_PILLARS: readonly HomeV2AccordionPillar[] = [
  {
    id: "pilar_7_cursos",
    orderNumber: "01",
    kicker: "Ecossistema Formativo Principal · 7 Cursos & 35 Módulos",
    title: "Formação em Ciência da Felicidade",
    objectivePhrase:
      "Domine os 7 cursos científicos do florescimento humano para transformar educação, liderança, saúde emocional e impacto social.",
    pedagogicalSubtitle:
      "35 módulos completos baseados em Harvard, Oxford, Seligman (PERMA+V), SPIRE e 14 edições do Relatório Mundial da Felicidade — com aulas narradas, laboratórios interativos e certificação.",
    accentHex: "#0B6E75",
    softBgHex: "#E6F6F7",
    countBadge: "7 cursos · 35 módulos",
    primaryCtaLabel: "Explorar os 7 Cursos",
    primaryCtaRoute: "/ciencia-da-felicidade",
    phoneItems: EDUCADORES_7_ITEMS,
    extraFeatures: [
      {
        id: "feat-7c-articles",
        pillarId: "pilar_7_cursos",
        shortLabel: "Artigos Científicos",
        iconKey: "articles",
        accentHex: "#0B6E75",
        modalTitle: "Artigos Científicos Interativos da Formação",
        modalTagline: "Pesquisa de Harvard, Oxford e Yale traduzida em leitura viva e aplicável",
        neuroscienceWhy:
          "Ler evidências conectadas a perguntas reflexivas ativa o processamento profundo (elaborative encoding), transformando teoria acadêmica em repertório prático imediato.",
        practicalExample:
          "Cada eixo traz estudos-chave comentados — como os 85 anos de Harvard sobre vínculos, a meta-análise CASEL e o modelo JD-R — com síntese clara e aplicação para a rotina.",
        evidenceAnchor: "Protocolo Anti-Alucinação PAA v4.0 · Fontes primárias auditadas",
        deliverables: [
          "Artigos interativos com destaques guiados e glossário humano",
          "Conexão direta entre estudo científico e prática semanal",
          "Referências verificadas para apresentações e projetos institucionais",
        ],
        ctaLabel: "Abrir Artigos Científicos",
        ctaRoute: "/ciencia-da-felicidade/artigos",
      },
      {
        id: "feat-7c-ted",
        pillarId: "pilar_7_cursos",
        shortLabel: "Palestras TED",
        iconKey: "ted",
        accentHex: "#D71765",
        modalTitle: "Estúdio de Palestras TED Comentadas",
        modalTagline: "Curadoria das maiores palestras mundiais sobre felicidade e sentido",
        neuroscienceWhy:
          "A combinação de narrativa humana emocional com guia estruturado de reflexão ativa codificação dual e aumenta a retenção de longo prazo em adultos e educadores.",
        practicalExample:
          "Assista a Robert Waldinger, Shawn Achor, Martin Seligman e Laurie Santos com perguntas orientadoras prontas para debates em equipe ou sala de aula.",
        evidenceAnchor: "Curadoria pedagógica alinhada aos 7 Eixos da Ciência da Felicidade",
        deliverables: [
          "Seleção comentada de palestras TED por tema e objetivo",
          "Perguntas disparadoras para rodas de conversa em 15 minutos",
          "Ponte direta entre o vídeo e a prática do módulo",
        ],
        ctaLabel: "Explorar Estúdio TED",
        ctaRoute: "/ciencia-da-felicidade/ted",
      },
      {
        id: "feat-7c-diploma",
        pillarId: "pilar_7_cursos",
        shortLabel: "Provinha & Diplominha 3D",
        iconKey: "diploma",
        accentHex: "#D97706",
        modalTitle: "Provinha da Alegria & Diplominha 3D em Pergaminho",
        modalTagline: "Avaliação leve com nota na hora e reconhecimento imediato de conquista",
        neuroscienceWhy:
          "A prática de recuperação (retrieval practice — Roediger & Karpicke) associada a feedback instantâneo positivo consolida a memória sem gerar ansiedade punitiva.",
        practicalExample:
          "Ao concluir cada módulo, o participante faz a Provinha da Alegria, recebe sua nota na hora e baixa o Diplominha em alta resolução (300 DPI) com selo dourado 3D.",
        evidenceAnchor: "Efeito Teste + Reforço de Autoeficácia (Bandura)",
        deliverables: [
          "Provinha interativa nos 35 módulos da Formação",
          "Diplominha em pergaminho 300 DPI pronto para compartilhar ou imprimir",
          "Selo 3D de reconhecimento institucional e parceiro da educação",
        ],
        ctaLabel: "Experimentar Provinha da Alegria",
        ctaRoute: "/provinha-da-alegria",
      },
      {
        id: "feat-7c-roulette",
        pillarId: "pilar_7_cursos",
        shortLabel: "Roleta 3D de Prêmios",
        iconKey: "roulette",
        accentHex: "#7C3AED",
        modalTitle: "Roleta 3D do Bem-Estar & Clube de Experiências",
        modalTagline: "Cada avanço na aprendizagem gera presentes para você, família e comunidade",
        neuroscienceWhy:
          "A recompensa pró-social (fazer o bem ao outro após aprender) ativa o sistema de recompensa dopaminérgico e oxitocinérgico, multiplicando engajamento sustentável.",
        practicalExample:
          "Aprovou na Provinha? Gire a Roleta 3D para desbloquear poemas em PDF para a família, cartões de gratidão para professores, TEDs exclusivos e benefícios de parceiros.",
        evidenceAnchor: "Ciência de Fazer o Bem (Aknin, Dunn & Norton)",
        deliverables: [
          "Roleta 3D interativa com 5 dimensões de impacto (PERMA)",
          "Presentes prontos em PDF que conectam aluno, família e educadores",
          "Clube de Experiências incentivando a continuidade dos estudos",
        ],
        ctaLabel: "Girar a Roleta 3D Agora",
        ctaRoute: "/provinha-da-alegria",
      },
      {
        id: "feat-7c-studio",
        pillarId: "pilar_7_cursos",
        shortLabel: "Estúdio IA do Educador",
        iconKey: "studio",
        accentHex: "#0F766E",
        modalTitle: "Estúdio IA do Educador 6.0 (30 Super Prompts + 6 Estilos)",
        modalTagline: "Crie slides, podcasts-aula em 2 vozes e infográficos luminosos em segundos",
        neuroscienceWhy:
          "Reduz a carga cognitiva de preparação docente (Sweller) enquanto aplica princípios de neuroaprendizagem em todos os materiais gerados a partir do RAG oficial.",
        practicalExample:
          "Escolha qualquer módulo, use o Prompt Criativo Livre ou um dos 30 Super Prompts campeões e gere 15 slides (.pptx/.pdf), Podcast-Aula (.wav) ou pôster ilustrado (.png).",
        evidenceAnchor: "100% ancorado no RAG oficial PAA v4.0 e LGPD Art. 14",
        deliverables: [
          "Gerador de 15 slides com exportação real em PowerPoint e PDF",
          "Infográficos luminosos em 6 estilos editoriais com assinatura do Instituto",
          "Podcast-Aula criativo em 2 vozes brasileiras naturais",
        ],
        ctaLabel: "Conhecer Estúdio IA do Educador",
        ctaRoute: "/estudio-educador-ia",
      },
    ],
  },
  {
    id: "pilar_bem_estar_jovens",
    orderNumber: "02",
    kicker: "Jornada Escolar Gamificada · 5 Módulos Interativos",
    title: "Formação em Ciência do Bem-Estar para Estudantes",
    objectivePhrase:
      "A jornada juvenil que desarma a comparação nas redes, reduz a ansiedade de provas e transforma hábitos em foco, vínculos e alegria de aprender.",
    pedagogicalSubtitle:
      "Desenhada para Ensino Fundamental II e Médio em 5 módulos envolventes com MindLab, Rewirements de 7 dias, método WOOP, alinhamento BNCC e ponte afetiva com a família.",
    accentHex: "#D71765",
    softBgHex: "#FCE7F3",
    countBadge: "5 módulos · Estudantes",
    primaryCtaLabel: "Abrir Jornada do Estudante",
    primaryCtaRoute: "/ciencia-do-bem-estar",
    phoneItems: ADOLESCENTES_5_ITEMS,
    extraFeatures: [
      {
        id: "feat-juv-articles",
        pillarId: "pilar_bem_estar_jovens",
        shortLabel: "Artigos Científicos Jovens",
        iconKey: "articles",
        accentHex: "#0B6E75",
        modalTitle: "Artigos Interativos em Linguagem Jovem",
        modalTagline: "Ciência real sobre sono, redes sociais, amizade e foco sem cara de apostila chata",
        neuroscienceWhy:
          "Curiosidade ativa e exemplos reais do cotidiano adolescente elevam a liberação de dopamina de descoberta, facilitando a retenção e o pensamento crítico.",
        practicalExample:
          "Estudantes exploram estudos sobre adaptação hedônica, mente vagando (47%) e poder das amizades verdadeiras em formato interativo de leitura rápida.",
        evidenceAnchor: "Adaptado de Yale, Harvard e CASEL para linguagem juvenil",
        deliverables: [
          "Leituras curtas com descobertas surpreendentes e verificadas",
          "Desafios práticos ao final de cada artigo para testar na semana",
          "Integração com Projeto de Vida e Orientação Educacional",
        ],
        ctaLabel: "Ler Artigos Interativos",
        ctaRoute: "/artigos-interativos",
      },
      {
        id: "feat-juv-ted",
        pillarId: "pilar_bem_estar_jovens",
        shortLabel: "Palestras TED & Família",
        iconKey: "ted",
        accentHex: "#D71765",
        modalTitle: "Palestras TED & Ponte Viva com a Família",
        modalTagline: "O que o estudante aprende na escola chega à mesa de casa com leveza",
        neuroscienceWhy:
          "Quando a família participa com linguagem comum, o novo hábito deixa de ficar isolado na sala de aula e se consolida no ambiente cotidiano do jovem.",
        practicalExample:
          "O jovem gera um poema ilustrado da aula com QR Code para um TED de 12 minutos + 3 perguntas leves para conversar com pais e responsáveis em casa.",
        evidenceAnchor: "Envolvimento Familiar como Fator Protetor (CASEL / Harvard)",
        deliverables: [
          "Portal da Família aberto sem barreiras técnicas",
          "Vídeos TED selecionados com roteiro de conversa à mesa",
          "Integração segura sob proteção de menores (LGPD Art. 14)",
        ],
        ctaLabel: "Abrir Portal da Família",
        ctaRoute: "/familia",
      },
      {
        id: "feat-juv-diploma",
        pillarId: "pilar_bem_estar_jovens",
        shortLabel: "Provinha & Diplominha 3D",
        iconKey: "diploma",
        accentHex: "#D97706",
        modalTitle: "Provinha da Alegria com Nota na Hora & Diplominha 3D",
        modalTagline: "O jovem vê seu progresso imediatamente e celebra cada módulo concluído",
        neuroscienceWhy:
          "Feedback instantâneo construtivo transforma a avaliação em experiência de autonomia e competência (Teoria da Autodeterminação — Ryan & Deci).",
        practicalExample:
          "Concluiu o Módulo 01 (As Grandes Mentiras Sobre Ser Feliz)? Em 3 minutos o estudante conclui a Provinha, ganha XP e baixa seu Diplominha em pergaminho 3D.",
        evidenceAnchor: "Gamificação ética sem vício de tela · Foco em domínio real",
        deliverables: [
          "5 Provinhas divertidas com explicação científica de cada questão",
          "Diplominha personalizado com selo dourado 3D em alta definição",
          "Destaque de vínculo com a escola e família",
        ],
        ctaLabel: "Testar Provinha da Alegria",
        ctaRoute: "/provinha-da-alegria",
      },
      {
        id: "feat-juv-roulette",
        pillarId: "pilar_bem_estar_jovens",
        shortLabel: "Roleta 3D & Mural Kudos",
        iconKey: "roulette",
        accentHex: "#7C3AED",
        modalTitle: "Roleta 3D de Presentes & Mural de Gentilezas",
        modalTagline: "Aprender bem-estar se transforma em gestos concretos de carinho na escola",
        neuroscienceWhy:
          "Praticar gentileza deliberada e gratidão entre colegas eleva a razão de positividade da turma e reduz significativamente conflitos e isolamento social.",
        practicalExample:
          "Depois de girar a Roleta 3D, o estudante pode enviar um Cartão de Gentileza (Kudos) em PDF para um colega, professor ou familiar — fortalecendo o clima escolar.",
        evidenceAnchor: "Broaden-and-Build (Fredrickson) & Práticas Pró-Sociais",
        deliverables: [
          "Roleta 3D premiando aprendizado com experiências significativas",
          "Mural de Gentilezas com cartões em PDF prontos para entregar",
          "Fortalecimento visível do senso de pertencimento na turma",
        ],
        ctaLabel: "Conhecer Mural de Gentilezas",
        ctaRoute: "/mural-gentilezas",
      },
    ],
  },
  {
    id: "pilar_nr1_trabalho",
    orderNumber: "03",
    kicker: "Gestão Psicossocial & Bem-Estar Corporativo · NR-1",
    title: "App de Promoção da NR-1 & Drivers de Bem-Estar no Trabalho",
    objectivePhrase:
      "Transforme a nova exigência da NR-1 em cultura de alto desempenho humano: diagnóstico psicossocial auditável, prevenção de burnout e lideranças preparadas.",
    pedagogicalSubtitle:
      "Playbook GRO/PGR completo ancorado na Portaria MTE nº 1.419/2024, combinando COPSOQ II, FIB-T, PERMA+V, Forças VIA e +3.000 estudos científicos organizados em drivers.",
    accentHex: "#BE123C",
    softBgHex: "#FFE4E6",
    countBadge: "5 drivers · GRO/PGR",
    primaryCtaLabel: "Abrir Playbook NR-1",
    primaryCtaRoute: "/playbook-nr1",
    phoneItems: NR1_WORKPLACE_PHONE_ITEMS,
    extraFeatures: [
      {
        id: "feat-nr1-diagnostics",
        pillarId: "pilar_nr1_trabalho",
        shortLabel: "Diagnósticos (COPSOQ II · FIB-T · PERMA · VIA)",
        iconKey: "nr1",
        accentHex: "#BE123C",
        modalTitle: "Bateria Científica de Diagnósticos de Bem-Estar no Trabalho",
        modalTagline: "Quatro instrumentos reconhecidos internacionalmente sob sigilo estatístico k ≥ 5",
        neuroscienceWhy:
          "Mensurar riscos psicossociais junto com forças e fatores protetores evita a visão puramente corretiva e orienta intervenções que realmente restauram energia da equipe.",
        practicalExample:
          "RH e lideranças visualizam indicadores agregados de carga de trabalho, autonomia, segurança psicológica e sentido — sem nunca expor respostas individuais.",
        evidenceAnchor: "COPSOQ II + FIB-T + PERMA+V + VIA · Conformidade LGPD",
        deliverables: [
          "Aplicação rápida online para equipes presenciais e híbridas",
          "Relatório comparativo pronto para alimentar o GRO/PGR",
          "Proteção rigorosa de anonimato com corte mínimo k ≥ 5",
        ],
        ctaLabel: "Ver Diagnósticos no Playbook NR-1",
        ctaRoute: "/playbook-nr1",
      },
      {
        id: "feat-nr1-studies",
        pillarId: "pilar_nr1_trabalho",
        shortLabel: "Base de +3.000 Estudos",
        iconKey: "articles",
        accentHex: "#0B6E75",
        modalTitle: "Curadoria de +3.000 Artigos em Drivers de Bem-Estar",
        modalTagline: "Evidência de Oxford e psicologia organizacional traduzida em plano de ação",
        neuroscienceWhy:
          "Decisões de pessoas ancoradas em evidência reduzem iniciativas genéricas e direcionam investimento para os fatores que comprovadamente derrubam absenteísmo e burnout.",
        practicalExample:
          "Para cada ponto crítico identificado no diagnóstico NR-1, o gestor acessa o driver correspondente com práticas testadas para aplicar com a equipe.",
        evidenceAnchor: "Oxford Wellbeing Research Centre & Modelo Demandas-Recursos (JD-R)",
        deliverables: [
          "Drivers mapeados: autonomia, reconhecimento, propósito, carga e apoio",
          "Ações preventivas documentáveis para auditorias de NR-1",
          "Linguagem executiva clara para RH, SESMT, CIPA e Diretoria",
        ],
        ctaLabel: "Explorar Drivers NR-1",
        ctaRoute: "/playbook-nr1",
      },
      {
        id: "feat-nr1-training",
        pillarId: "pilar_nr1_trabalho",
        shortLabel: "Formação NR-1 & Lideranças",
        iconKey: "studio",
        accentHex: "#D97706",
        modalTitle: "Formação em Bem-Estar no Trabalho & Liderança Positiva",
        modalTagline: "Capacitação prática para prevenir riscos psicossociais no dia a dia da gestão",
        neuroscienceWhy:
          "A qualidade da liderança direta é um dos maiores moduladores do estresse ocupacional; capacitar líderes multiplica o efeito preventivo por toda a organização.",
        practicalExample:
          "Equipes e gestores cursam o Módulo Formativo 06 (Felicidade no Trabalho) com dinâmicas de segurança psicológica, rituais de pausa e gestão de energia.",
        evidenceAnchor: "Alinhado à NR-1 (Portaria MTE nº 1.419/2024) e OMS CID-11",
        deliverables: [
          "Trilhas formativas para colaboradores e lideranças",
          "Certificação e registro documental para o plano de ação do PGR",
          "Palestras TED comentadas e guias rápidos de reunião saudável",
        ],
        ctaLabel: "Abrir Formação no Trabalho",
        ctaRoute: "/ciencia-da-felicidade/eixo-6",
      },
    ],
  },
] as const;

export const IMPACT_PROFILES_V2: readonly ImpactProfileV2[] = [
  {
    id: "profile-individuo",
    kicker: "Desenvolvimento Pessoal & Família",
    title: "Indivíduos & Famílias",
    summary:
      "Formações ancoradas em ciência da felicidade, diagnósticos de bem-estar e guias práticos para cultivar hábitos saudáveis e vínculos fortes em casa.",
    highlights: [
      "Diagnósticos FIB-T, PERMA+V e 24 Forças VIA",
      "Portal da Família com TEDs comentados e poemas educativos",
    ],
    ctaLabel: "Começar Jornada Pessoal",
    ctaRoute: "/ciencia-da-felicidade",
    accentHex: "#0B6E75",
  },
  {
    id: "profile-escolas",
    kicker: "Educação Básica · Proposta 5 Pilotos",
    title: "Escolas & Educadores",
    summary:
      "Ecossistema completo para estudantes e docentes: 5 módulos juvenis, formação docente, Estúdio IA do Educador e Provinha da Alegria sob LGPD Art. 14.",
    highlights: [
      "Alinhado às 10 Competências Gerais da BNCC",
      "Proposta estruturada para 5 Escolas Piloto 2027",
    ],
    ctaLabel: "Ver Proposta para Escolas",
    ctaRoute: "/escolas",
    accentHex: "#D71765",
  },
  {
    id: "profile-empresas",
    kicker: "NR-1 & Gestão Psicossocial",
    title: "Empresas & Organizações",
    summary:
      "Formações em bem-estar no trabalho com Ciência da Felicidade e Playbook NR-1 para gestão de riscos psicossociais (GRO/PGR) baseada em evidências.",
    highlights: [
      "Diagnósticos COPSOQ II, FIB-T e +3.000 estudos em drivers",
      "Liderança positiva, segurança psicológica e prevenção de burnout",
    ],
    ctaLabel: "Conhecer Solução NR-1",
    ctaRoute: "/playbook-nr1",
    accentHex: "#BE123C",
  },
  {
    id: "profile-cidades",
    kicker: "Impacto Territorial & Terceiro Setor",
    title: "Cidades, Governos & ONGs",
    summary:
      "Desenvolvimento sustentável com bem-estar social: indicadores Além do PIB (FIB-T, 17 ODS e ISO 37120) e projetos comunitários de florescimento.",
    highlights: [
      "Estúdio Cidade Feliz e iniciativas como Brasília Cidade Feliz",
      "Formações acessíveis para multiplicadores e redes sociais",
    ],
    ctaLabel: "Explorar Cidades & Impacto",
    ctaRoute: "/sociedade-feliz",
    accentHex: "#15803D",
  },
] as const;

export const ECOSYSTEM_NETWORKS_V2: readonly EcosystemNetworkItem[] = [
  {
    id: "net-coalizao",
    name: "Coalizão pelo Impacto",
    role: "Ecossistema de Impacto Socioambiental",
    description:
      "Articulação nacional fortalecendo negócios e iniciativas de impacto positivo nos territórios brasileiros.",
  },
  {
    id: "net-amigos-do-bem",
    name: "Rede Amigos do Bem",
    role: "Aliança de Solidariedade & Transformação",
    description:
      "Conexão com iniciativas de cuidado humano, educação e mobilização social contínua.",
  },
  {
    id: "net-pesquisa",
    name: "Rede de Pesquisa Científica de Felicidade",
    role: "Ciência & Evidência Aplicada",
    description:
      "Intercâmbio contínuo com pesquisadores e referências internacionais em psicologia positiva e bem-estar.",
  },
  {
    id: "net-transforma-df",
    name: "Transforma DF",
    role: "Voluntariado & Cidadania Ativa",
    description:
      "Integração com projetos comunitários, escolas e ações cidadãs de bem-estar no Distrito Federal.",
  },
] as const;

export const STRATEGIC_FAQ_V2: readonly StrategicFaqItem[] = [
  {
    id: "faq-ciencia",
    question: "Qual é a base científica real por trás das formações e ferramentas?",
    answer:
      "Todo o ecossistema segue o Protocolo Anti-Alucinação (PAA v4.0), ancorado em evidências verificadas de Harvard (Estudo de 85+ anos), Oxford (World Happiness Report 2012–2026 e Drivers de Bem-Estar), meta-análises CASEL (270.034 estudantes), Martin Seligman (PERMA+V), Gabriele Oettingen (WOOP), COPSOQ II e FIB-T.",
  },
  {
    id: "faq-lgpd",
    question: "Como funciona a proteção de dados de estudantes, professores e equipes?",
    answer:
      "Seguimos rigorosamente a LGPD e o Art. 14 para proteção de crianças e adolescentes. Diagnósticos institucionais aplicam sigilo estatístico (k ≥ 5): gestores e diretores enxergam apenas tendências agregadas por turma ou equipe, nunca respostas individuais.",
  },
  {
    id: "faq-nr1",
    question: "Como o Instituto ajuda empresas na atualização da NR-1 (Riscos Psicossociais)?",
    answer:
      "Nosso Playbook NR-1 une diagnósticos validados (COPSOQ II, FIB-T, PERMA+V e VIA), curadoria de +3.000 estudos em drivers de bem-estar no trabalho e trilhas formativas para lideranças e colaboradores — entregando diagnóstico, plano de ação e evidências documentais para o GRO/PGR.",
  },
  {
    id: "faq-escolas",
    question: "O que está incluído na proposta para as 5 Escolas Piloto?",
    answer:
      "A proposta integra os 5 módulos gamificados para estudantes, a formação de 7 cursos para educadores, acesso ao Estúdio IA do Educador 6.0 (slides, podcasts-aula e infográficos em segundos), Provinha da Alegria com Diplominha 3D, Roleta de Impacto e Portal da Família.",
  },
  {
    id: "faq-gratis",
    question: "Posso experimentar as ferramentas antes de levar para minha escola ou empresa?",
    answer:
      "Sim. Você pode explorar módulos abertos, testar a Provinha da Alegria, girar a Roleta 3D, ler artigos científicos interativos e conhecer o Playbook NR-1 diretamente na plataforma antes de agendar uma implantação institucional.",
  },
] as const;

export function getHomeV2PillarById(
  pillarId: HomeV2PillarId,
): HomeV2AccordionPillar | undefined {
  return HOME_V2_ACCORDION_PILLARS.find((p) => p.id === pillarId);
}

export function getHomeV2ExtraFeatureById(
  featureId: string,
): ExtraLearningFeature | undefined {
  for (const pillar of HOME_V2_ACCORDION_PILLARS) {
    const found = pillar.extraFeatures.find((f) => f.id === featureId);
    if (found) return found;
  }
  return undefined;
}

export function resolveNextAccordionPillar(
  currentOpenId: HomeV2PillarId | null,
  clickedId: HomeV2PillarId,
): HomeV2PillarId | null {
  return currentOpenId === clickedId ? null : clickedId;
}

export function resolveActiveStagePillar(
  _currentId: HomeV2PillarId,
  clickedId: HomeV2PillarId,
): HomeV2PillarId {
  return clickedId;
}

export type RecommendedHomeAudienceId = "cidadao" | "escolas" | "empresas";

export interface PillarHomeMeta {
  shortTabTitle: string;
  shortTabSubtitle: string;
  recommendedAudienceId: RecommendedHomeAudienceId;
  bridgeCtaLabel: string;
}

export const PILLAR_HOME_STAGE_META: Record<HomeV2PillarId, PillarHomeMeta> = {
  pilar_7_cursos: {
    shortTabTitle: "Formação Ciência da Felicidade",
    shortTabSubtitle: "7 cursos · 35 módulos",
    recommendedAudienceId: "cidadao",
    bridgeCtaLabel: "Abrir trilha para Cidadãos & Educadores",
  },
  pilar_bem_estar_jovens: {
    shortTabTitle: "Ciência do Bem-Estar · Estudantes",
    shortTabSubtitle: "5 módulos · Jovens & Escolas",
    recommendedAudienceId: "escolas",
    bridgeCtaLabel: "Abrir trilha para Escolas & Estudantes",
  },
  pilar_nr1_trabalho: {
    shortTabTitle: "NR-1 & Bem-Estar no Trabalho",
    shortTabSubtitle: "5 drivers · GRO/PGR",
    recommendedAudienceId: "empresas",
    bridgeCtaLabel: "Abrir trilha para Empresas & RH",
  },
};

export function resolveRecommendedAudienceForPillar(
  pillarId: HomeV2PillarId,
): PillarHomeMeta {
  return PILLAR_HOME_STAGE_META[pillarId];
}
