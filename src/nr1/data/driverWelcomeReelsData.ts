/**
 * Banco Unificado de Narrativas Cinematográficas de Boas-Vindas, Lentes de Papel,
 * Revisão Relâmpago 60s e Conexões Sinérgicas para os 16 Drivers Ativos
 * do Work Wellbeing Playbook 2.0 (Regier et al., 2025 · Univ. of Oxford / WWM).
 *
 * IMPORTANTE: Arquivo 100% TypeScript puro (sem imports de imagem `.jpg`) para ser
 * consumido tanto pelo Frontend (Vite) quanto pelo Backend (`tsx server.ts`) no TTS neural.
 */

export type DriverWelcomeSceneId = "scene-1" | "scene-2" | "scene-3" | "scene-4";

export type DriverPersonaLensId =
  | "geral"
  | "lideranca"
  | "rh_sesmt"
  | "cipa"
  | "equipe";

export interface DriverWelcomeScene {
  readonly id: DriverWelcomeSceneId;
  readonly sceneNumber: 1 | 2 | 3 | 4;
  readonly shortLabel: string;
  readonly kicker: string;
  readonly title: string;
  readonly highlightStat: string;
  readonly highlightLabel: string;
  readonly durationSec: number;
  readonly cameraMotion: "zoom-in" | "pan-right" | "zoom-out" | "pan-left";
  readonly narrationPtBr: string;
}

export interface DriverScientificAnchor {
  readonly authors: string;
  readonly focusPt: string;
  readonly scopeLabel: "Organizacional" | "Liderança" | "Equipe" | "Individual";
}

export interface DriverQuickRecall {
  readonly keyPoints: readonly [string, string, string];
  readonly question: string;
  readonly options: readonly [string, string, string];
  readonly correctIndex: 0 | 1 | 2;
  readonly feedback: string;
}

export interface DriverSynergyLink {
  readonly slug: string;
  readonly namePt: string;
  readonly reasonPt: string;
}

export interface DriverWelcomeReelConfig {
  readonly slug: string;
  readonly driverNamePt: string;
  readonly pillarCode: "D" | "R" | "I" | "V" | "E" | "R_RISK";
  readonly pillarLabelPt: string;
  readonly accentHex: string;
  readonly durationLabel: string;
  readonly scenes: readonly [
    DriverWelcomeScene,
    DriverWelcomeScene,
    DriverWelcomeScene,
    DriverWelcomeScene,
  ];
  readonly scientificAnchors: readonly DriverScientificAnchor[];
  readonly personaTips: Record<DriverPersonaLensId, string>;
  readonly quickRecall: DriverQuickRecall;
  readonly synergies: readonly [DriverSynergyLink, DriverSynergyLink];
  readonly woopPlaceholder: {
    readonly trigger: string;
    readonly action: string;
  };
}

export const DRIVER_PERSONA_LENSES: readonly {
  readonly id: DriverPersonaLensId;
  readonly label: string;
}[] = [
  { id: "geral", label: "Visão Geral" },
  { id: "lideranca", label: "Liderança" },
  { id: "rh_sesmt", label: "RH / SESMT" },
  { id: "cipa", label: "CIPA" },
  { id: "equipe", label: "Equipe" },
];

const DRIVER_REEL_SLUG_ALIASES: Record<string, string> = {
  "workload-absorbers": "workload_pressures",
  "workload-pressures": "workload_pressures",
  "safety-stability": "job_security",
  "job-security": "job_security",
  "trust-psychological-safety": "trust",
  "worker-voice": "employee_voice",
  "employee-voice": "employee_voice",
  "respect-inclusion": "inclusion_belonging",
  "inclusion-belonging": "inclusion_belonging",
  "health-recovery": "energy",
  "clear-expectations": "management",
  "recognition-appreciation": "appreciation",
  "fairness-equity": "compensation",
  "physical-emotional-safety": "support",
  "purpose-meaning": "purpose",
  "belonging-community": "inclusion_belonging",
  "open-communication": "trust",
  "flexibility-autonomy": "flexibility",
};

export const DRIVER_WELCOME_REELS: Record<string, DriverWelcomeReelConfig> = {
  // -------------------------------------------------------------------------
  // 1. GESTÃO & LIDERANÇA (management)
  // -------------------------------------------------------------------------
  management: {
    slug: "management",
    driverNamePt: "Gestão & Liderança",
    pillarCode: "R",
    pillarLabelPt: "R · Relações e Liderança",
    accentHex: "#00C2CB",
    durationLabel: "0:56",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Propósito",
        title: "Cuidar de quem lidera transforma toda a equipe",
        highlightStat: "Pilar R",
        highlightLabel: "Relações e Liderança · Playbook 2.0",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Que alegria receber você na trilha de Gestão e Liderança. Antes de mergulhar no conteúdo, um princípio essencial: desenvolver líderes preparados começa cuidando também de quem lidera. Aqui você transforma boas intenções em rotina saudável e clara.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências dos Artigos Científicos",
        title: "O que as meta-análises de Oxford comprovam",
        highlightStat: "3 eixos",
        highlightLabel: "Capacitação, proteção gerencial e inteligência emocional",
        durationSec: 16,
        cameraMotion: "pan-right",
        narrationPtBr:
          "Os estudos sistematizados por Slemp, Nielsen, Stansfeld e Kotsou no Work Wellbeing Playbook 2.0 mostram que capacitar gestores em escuta, clareza de prioridades e inteligência emocional reduz o estresse coletivo e multiplica o engajamento de forma mensurável.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Método de Aprendizagem Ativa",
        title: "Quatro estações para aprender e aplicar hoje",
        highlightStat: "4 etapas",
        highlightLabel: "Práticas · Assistente · Quiz & Flashcards · Simulações",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Logo abaixo você explora quatro estações práticas: matriz de práticas recomendadas, assistente de aprendizagem para adaptar soluções à sua realidade, quiz com flashcards para fixar a ciência e simulações com roteiro em PDF pronto para usar.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Do Estudo à Prevenção NR-1",
        title: "Pequenos ajustes de gestão geram evidência real",
        highlightStat: "GRO / PGR",
        highlightLabel: "Apoio educativo ao ciclo preventivo da NR-1",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Lembre-se: esta página é um espaço educativo que apoia o ciclo preventivo da NR-1 sem substituir o responsável técnico. Escolha uma estação abaixo e dê o primeiro passo prático com sua equipe agora mesmo.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Slemp et al. (2018) · Meta-análise",
        focusPt: "Liderança que apoia autonomia eleva motivação intrínseca, bem-estar e desempenho.",
        scopeLabel: "Liderança",
      },
      {
        authors: "Stansfeld et al. (2015) & Hammer et al. (2011)",
        focusPt: "Treinamento estruturado de gestores em saúde mental e proteção contra sobrecarga gerencial.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Kotsou et al. (2019) & Hodzic et al. (2018)",
        focusPt: "Intervenções de Inteligência Emocional aprimoram regulação afetiva e qualidade relacional.",
        scopeLabel: "Liderança",
      },
    ],
    personaTips: {
      geral: "Observe como a combinação de metas claras, feedback humano e proteção da carga do gestor sustenta toda a equipe.",
      lideranca: "Comece revisando 1 ritual semanal de alinhamento: troque cobranças fragmentadas por prioridades explícitas e escuta 1:1.",
      rh_sesmt: "Priorize formação contínua de lideranças e monitore indicadores de sobrecarga gerencial no inventário GRO/PGR.",
      cipa: "Leve para a pauta da comissão se os líderes têm tempo protegido e suporte real para acolher demandas psicossociais.",
      equipe: "Use o Assistente de Aprendizagem para estruturar pedidos claros de prioridade e feedback construtivo com sua liderança.",
    },
    quickRecall: {
      keyPoints: [
        "Líderes sobrecarregados transferem tensão para a equipe — proteger a carga gerencial é prevenção primária.",
        "Capacitação prática em saúde mental e inteligência emocional supera treinamentos puramente teóricos.",
        "Clareza de prioridades e reuniões 1:1 estruturadas reduzem ambiguidade de papel no dia a dia.",
      ],
      question: "Segundo o Work Wellbeing Playbook 2.0, qual medida fortalece de forma mais sustentável o driver Gestão & Liderança?",
      options: [
        "Aumentar controles individuais sem revisar a carga do gestor",
        "Combinar capacitação gerencial em escuta/clareza com redução da sobrecarga administrativa do líder",
        "Substituir conversas 1:1 apenas por comunicados escritos",
      ],
      correctIndex: 1,
      feedback: "Exato! A evidência mostra que treinar líderes só gera impacto duradouro quando aliado a condições reais de trabalho e carga gerencial sustentável.",
    },
    synergies: [
      {
        slug: "trust",
        namePt: "Confiança",
        reasonPt: "Lideranças preparadas constroem segurança psicológica para que problemas apareçam antes de virar crise.",
      },
      {
        slug: "workload_pressures",
        namePt: "Pressões de Carga",
        reasonPt: "Priorização clara da gestão é o principal antídoto contra urgências artificiais e sobrecarga crônica.",
      },
    ],
    woopPlaceholder: {
      trigger: "Na próxima reunião semanal de prioridades da equipe",
      action: "Abrir 10 minutos para alinhar o que sai da fila antes de adicionar novas demandas",
    },
  },

  // -------------------------------------------------------------------------
  // 2. CONFIANÇA (trust)
  // -------------------------------------------------------------------------
  trust: {
    slug: "trust",
    driverNamePt: "Confiança",
    pillarCode: "R",
    pillarLabelPt: "R · Relações e Liderança",
    accentHex: "#6366F1",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Segurança Psicológica",
        title: "Onde existe confiança, erros viram aprendizado — não medo",
        highlightStat: "Pilar R",
        highlightLabel: "Segurança Psicológica & Transparência",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Seja muito bem-vindo à jornada do driver Confiança. Quando as pessoas sentem segurança para perguntar, discordar com respeito e sinalizar riscos sem medo de retaliação, o trabalho flui com mais leveza, inovação e proteção emocional.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências Científicas",
        title: "O que Amy Edmondson e Oxford demonstram na prática",
        highlightStat: "1:1 ativo",
        highlightLabel: "Segurança psicológica + transparência decisória",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "As pesquisas de Amy Edmondson e os estudos do Playbook 2.0 comprovam que equipes com alta segurança psicológica detectam falhas mais cedo, aprendem mais rápido e apresentam menores índices de desgaste emocional do que ambientes baseados no silêncio.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Seu Percurso Interativo",
        title: "Da teoria à conversa real em quatro estações",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Diálogo · Fixação · Simulação",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Abaixo, você encontra práticas recomendadas prontas para aplicar, um assistente interativo para ensaiar conversas difíceis, quiz com flashcards para fixar os fundamentos e simulações de decisão com roteiro exportável em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Confiança & Ciclo NR-1",
        title: "Sem confiança, o risco psicossocial fica invisível",
        highlightStat: "NR-1",
        highlightLabel: "Escuta segura como alicerce preventivo",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Na prevenção da NR-1, confiança é o que permite enxergar gargalos reais antes do afastamento. Comece escolhendo uma estação abaixo e construa micro-acordos de transparência com seu time ainda esta semana.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Edmondson (1999; 2019) · Harvard Business School",
        focusPt: "Segurança psicológica permite assumir riscos interpessoais, reportar erros e aprender coletivamente.",
        scopeLabel: "Equipe",
      },
      {
        authors: "Work Wellbeing Playbook 2.0 (Regier et al., 2025)",
        focusPt: "Múltiplos canais transparentes de comunicação e reuniões 1:1 orientadas à melhoria contínua.",
        scopeLabel: "Organizacional",
      },
    ],
    personaTips: {
      geral: "Confiança nasce da coerência entre discurso e prática: comunicar critérios claros e responder sem punição a alertas.",
      lideranca: "Experimente agradecer explicitamente quando alguém apontar um risco ou erro em reunião — isso redefine a norma do grupo.",
      rh_sesmt: "Assegure sigilo rigoroso e devolutiva transparente nos levantamentos psicossociais para evitar ceticismo organizacional.",
      cipa: "Atue como ponte de confiança divulgando o que mudou após cada ciclo de escuta dos trabalhadores.",
      equipe: "Adote acordos de equipe claros: criticar processos e ideias com respeito, nunca atacar pessoas.",
    },
    quickRecall: {
      keyPoints: [
        "Segurança psicológica não é ausência de cobrança, mas clareza de padrão combinada a respeito humano.",
        "Transparência sobre o porquê das decisões reduz boatos e ansiedade organizacional.",
        "Responder bem ao primeiro alerta de erro define se o grupo continuará falando a verdade.",
      ],
      question: "O que melhor caracteriza um ambiente com alta segurança psicológica?",
      options: [
        "Evitar qualquer feedback difícil para não gerar desconforto",
        "Permitir que pessoas façam perguntas, admitam erros e tragam alertas sem medo de punição ou humilhação",
        "Manter decisões estratégicas fechadas para poupar a equipe",
      ],
      correctIndex: 1,
      feedback: "Perfeito! Segurança psicológica une alto padrão de trabalho com liberdade real para aprender e sinalizar riscos.",
    },
    synergies: [
      {
        slug: "employee_voice",
        namePt: "Voz do Trabalhador",
        reasonPt: "Canais de participação só funcionam quando há confiança genuína de que falar é seguro e gera retorno.",
      },
      {
        slug: "management",
        namePt: "Gestão & Liderança",
        reasonPt: "A consistência cotidiana da liderança imediata é o maior acelerador ou bloqueador da confiança.",
      },
    ],
    woopPlaceholder: {
      trigger: "Quando surgir um imprevisto ou erro em projeto esta semana",
      action: "Perguntar 'o que no processo nos levou até aqui?' antes de buscar culpados",
    },
  },

  // -------------------------------------------------------------------------
  // 3. ESTRESSE & CARGA (stress)
  // -------------------------------------------------------------------------
  stress: {
    slug: "stress",
    driverNamePt: "Estresse & Carga",
    pillarCode: "R_RISK",
    pillarLabelPt: "R · Risco, Saúde e Segurança",
    accentHex: "#E11D48",
    durationLabel: "0:56",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Prevenção na Raiz",
        title: "Reduzir o estresse começa no desenho do trabalho",
        highlightStat: "Pilar R",
        highlightLabel: "Risco, Saúde e Segurança · Prevenção Primária",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Bem-vindo à trilha de Estresse e Carga. Falar de estresse no trabalho com seriedade científica significa ir além de dicas individuais: é entender como a organização das demandas protege — ou esgota — quem entrega resultados todo dia.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · O Que a Ciência Comprova",
        title: "Prevenção multinível supera ações isoladas",
        highlightStat: "3 níveis",
        highlightLabel: "Organizacional + Liderança + Enfrentamento",
        durationSec: 16,
        cameraMotion: "pan-right",
        narrationPtBr:
          "As revisões sistemáticas do Playbook 2.0 demonstram que intervenções multinível — unindo redesenho de tarefas, liderança preparada e recursos reais de recuperação — reduzem o esgotamento ocupacional muito mais do que palestras isoladas de manejo de estresse.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Dinâmica de Estudo",
        title: "Diagnostique causas e ensaie soluções seguras",
        highlightStat: "4 estações",
        highlightLabel: "Matriz · Assistente · Quiz/Cards · Simulador",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Nas quatro estações abaixo, você compara práticas de prevenção primária, conversa com o assistente sobre gargalos reais, fixa conceitos-chave com quiz e flashcards e cria um roteiro prático de controle de estresse para sua área.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Conexão Direta com a NR-1",
        title: "Transforme sinais precoces em proteção concreta",
        highlightStat: "GRO / PGR",
        highlightLabel: "Hierarquia de controle de riscos psicossociais",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Seguindo a hierarquia de prevenção da NR-1, eliminar estressores na fonte sempre vem primeiro. Escolha sua estação abaixo e leve hipóteses consistentes para construir um ritmo de trabalho mais humano e sustentável.",
      },
    ],
    scientificAnchors: [
      {
        authors: "LaMontagne et al. (2007) & Nielsen et al. (2017)",
        focusPt: "Abordagens integradas que atuam na causa organizacional do estresse têm impacto mais duradouro.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Work Wellbeing Playbook 2.0 · Pilar Risco e Saúde",
        focusPt: "Combinação de redesenho do trabalho, capacitação gerencial e suporte psicossocial acessível.",
        scopeLabel: "Organizacional",
      },
    ],
    personaTips: {
      geral: "Diferencie estresse agudo pontual de estresse crônico estrutural: o segundo exige revisão de processo e recursos.",
      lideranca: "Mapeie os 3 maiores ladrões de energia da semana (retrabalho, urgências sem critério, interrupções) com sua equipe.",
      rh_sesmt: "Priorize medidas organizacionais no plano de ação do PGR antes de depender apenas de ações individuais paliativas.",
      cipa: "Registre sinais coletivos de exaustão por setor/GHE preservando sempre o anonimato dos trabalhadores.",
      equipe: "Alinhe combinados claros de pausa, foco e escalonamento quando duas demandas urgentes competirem entre si.",
    },
    quickRecall: {
      keyPoints: [
        "A prevenção primária (ajustar o desenho do trabalho) tem maior eficácia do que ações apenas paliativas.",
        "Estresse crônico nasce do desequilíbrio prolongado entre altas demandas e baixos recursos/controle.",
        "Intervenções multinível (organização + liderança + indivíduo) geram proteção sustentada.",
      ],
      question: "Qual estratégia apresenta maior evidência de eficácia sustentada contra o estresse ocupacional?",
      options: [
        "Oferecer apenas um aplicativo de meditação sem alterar metas irreais",
        "Combinar redesenho das demandas organizacionais com apoio gerencial e recursos de recuperação",
        "Aguardar pedidos de afastamento para então atuar individualmente",
      ],
      correctIndex: 1,
      feedback: "Correto! Reduzir estressores na fonte e fortalecer recursos organizacionais é o padrão-ouro da ciência do bem-estar e da NR-1.",
    },
    synergies: [
      {
        slug: "workload_pressures",
        namePt: "Pressões de Carga",
        reasonPt: "Calibrar volume, prazos e reuniões ataca diretamente a causa mais frequente do estresse crônico.",
      },
      {
        slug: "energy",
        namePt: "Energia & Recuperação",
        reasonPt: "Sem ciclos reais de recuperação física e mental, o estresse acumulado evolui rapidamente para esgotamento.",
      },
    ],
    woopPlaceholder: {
      trigger: "Quando o time entrar em semana de pico operacional",
      action: "Pausar tarefas de baixa prioridade e definir uma janela diária protegida sem interrupções",
    },
  },

  // -------------------------------------------------------------------------
  // 4. SUPORTE & RECURSOS (support)
  // -------------------------------------------------------------------------
  support: {
    slug: "support",
    driverNamePt: "Suporte & Recursos",
    pillarCode: "R",
    pillarLabelPt: "R · Relações e Liderança",
    accentHex: "#0EA5E9",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Apoio Real",
        title: "Ninguém sustenta alta performance trabalhando sozinho",
        highlightStat: "Pilar R",
        highlightLabel: "Liderança Pró-Social & Apoio Entre Pares",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Que bom receber você no driver Suporte e Recursos. Quando metas crescem sem o acompanhamento de apoio humano, ferramentas adequadas e rede de pares, o trabalho adoece. Aqui você aprende a construir suporte estruturado e palpável.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências dos Estudos Científicos",
        title: "Liderança pró-social e suporte família-trabalho (FSSB)",
        highlightStat: "Alan 2023",
        highlightLabel: "Redes de pares + FSSB elevam retenção e saúde",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "Estudos de campo como o de Alan e colegas em 2023 e a literatura de comportamentos suportivos à família mostram que líderes pró-sociais e redes ativas entre colegas amortecem o estresse, reduzem a rotatividade e melhoram o clima de cooperação.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Jornada Prática na Página",
        title: "Explore práticas, converse e teste decisões reais",
        highlightStat: "4 estações",
        highlightLabel: "Guia Prático · Assistente · Quiz · Roteiro PDF",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Logo abaixo você acessa práticas recomendadas testadas em campo, conversa com o assistente para adaptar o apoio à sua equipe, consolida o aprendizado no quiz e flashcards e ainda simula situações de suporte com roteiro em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Suporte como Fator de Proteção",
        title: "Transforme apoio social em rotina organizacional",
        highlightStat: "Proteção",
        highlightLabel: "Fator amortecedor chave no modelo Demanda-Recursos",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Na ciência do trabalho, suporte social e recursos adequados são o grande amortecedor contra riscos psicossociais. Escolha uma estação abaixo e desenhe uma melhoria prática de apoio para o seu grupo hoje.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Alan, Corekcioglu & Sutter (2023) · Quarterly Journal of Economics",
        focusPt: "Treinamento em liderança relacional e pró-social melhora clima de equipe e reduz rotatividade.",
        scopeLabel: "Liderança",
      },
      {
        authors: "Hammer et al. (2011; 2016) · FSSB",
        focusPt: "Comportamentos gerenciais de suporte à família-trabalho elevam saúde percebida e engajamento.",
        scopeLabel: "Liderança",
      },
    ],
    personaTips: {
      geral: "Suporte efetivo tem duas faces: apoio instrumental (ferramentas e remoção de bloqueios) e apoio emocional genuíno.",
      lideranca: "Pergunte nas conversas 1:1: 'Qual obstáculo está travando sua semana e como posso ajudar a removê-lo?'",
      rh_sesmt: "Estruture programas de onboarding com padrinhos/pares e garanta recursos compatíveis antes de ampliar metas.",
      cipa: "Identifique áreas onde trabalhadores enfrentam demandas de alto desgaste sem rede de retaguarda ou apoio técnico.",
      equipe: "Crie rituais curtos de ajuda mútua (como check-in de bloqueios de 5 minutos) para ninguém carregar sobrecarga em silêncio.",
    },
    quickRecall: {
      keyPoints: [
        "Suporte organizacional envolve recursos técnicos adequados e apoio relacional de líderes e pares.",
        "Comportamentos gerenciais suportivos à vida familiar (FSSB) melhoram saúde e reduzem absenteísmo.",
        "Redes estruturadas de pares aceleram integração e amortecem picos de pressão emocional.",
      ],
      question: "No modelo Demandas-Recursos do trabalho, qual o papel central do driver Suporte & Recursos?",
      options: [
        "Substituir metas claras por regras informais",
        "Amortecer o impacto das demandas elevadas por meio de apoio instrumental, liderança pró-social e rede de pares",
        "Transferir toda a responsabilidade de apoio para o departamento médico",
      ],
      correctIndex: 1,
      feedback: "Isso mesmo! Suporte instrumental e relacional atua como um poderoso amortecedor contra o desgaste ocupacional.",
    },
    synergies: [
      {
        slug: "stress",
        namePt: "Estresse & Carga",
        reasonPt: "Altas demandas só se tornam sustentáveis quando acompanhadas de recursos e suporte proporcionais.",
      },
      {
        slug: "inclusion_belonging",
        namePt: "Inclusão & Pertencimento",
        reasonPt: "Redes de pares e mentoria fortalecem simultaneamente o suporte técnico e o senso de pertencimento.",
      },
    ],
    woopPlaceholder: {
      trigger: "Quando um colega ou liderado assumir uma entrega complexa",
      action: "Agendar um check-in rápido de 10 minutos na metade do prazo para remover bloqueios cedo",
    },
  },

  // -------------------------------------------------------------------------
  // 5. ENERGIA & RECUPERAÇÃO (energy)
  // -------------------------------------------------------------------------
  energy: {
    slug: "energy",
    driverNamePt: "Energia & Recuperação",
    pillarCode: "V",
    pillarLabelPt: "V · Variedade e Realização",
    accentHex: "#10B981",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Vitalidade",
        title: "Energia sustentável depende de pausa real, não só de esforço",
        highlightStat: "Pilar V",
        highlightLabel: "Vitalidade & Recuperação Biopsicossocial",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Que bom ter você na trilha de Energia e Recuperação. Nenhuma equipe mantém clareza criativa em modo de corrida infinita. Aqui você descobre como unir condições saudáveis de trabalho a ciclos reais de restauração física e mental.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · O Que os Artigos Comprovam",
        title: "Condições reais de trabalho vêm antes de programas isolados",
        highlightStat: "Fleming 2024",
        highlightLabel: "Job crafting + pausas restauradoras + saúde integral",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "O influente estudo de William Fleming em Oxford em 2024 mostrou um alerta decisivo: aplicativos individuais de bem-estar têm efeito limitado se a rotina não permite pausa. Já o job crafting e a melhoria das condições reais elevam energia e saúde de verdade.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Estações Interativas",
        title: "Práticas, diálogo guiado, quiz e simulações",
        highlightStat: "4 estações",
        highlightLabel: "Ações estruturais + micro-hábitos de recuperação",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Abaixo você encontra práticas organizacionais de recuperação, o assistente para desenhar pausas viáveis no seu turno, quiz com flashcards para fixar a evidência de Oxford e um gerador de roteiro em PDF para levar ao time.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Vitalidade Sustentável",
        title: "Recuperação protegida previne fadiga e acidentes",
        highlightStat: "Ritmo",
        highlightLabel: "Pausas respeitadas protegem foco e segurança",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Proteger pausas, sono e desconexão fora do expediente reduz erros, melhora o humor e fortalece a segurança do trabalho. Escolha uma estação abaixo e comece a renovar a energia coletiva com método.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Fleming (2024) · Industrial Relations Journal (Oxford)",
        focusPt: "Análise com 46 mil trabalhadores: intervenções estruturais de trabalho superam ações individuais isoladas.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Sonnentag et al. (2017; 2022) · Recovery Paradox",
        focusPt: "Desligamento psicológico pós-expediente e micro-pausas são vitais para restaurar atenção e vigor.",
        scopeLabel: "Equipe",
      },
    ],
    personaTips: {
      geral: "Energia renovável nasce de ciclos alternados de foco e pausa real — sem culpa ao desconectar.",
      lideranca: "Dê o exemplo: respeite horários de almoço, evite mensagens fora do expediente e programe intervalos entre reuniões.",
      rh_sesmt: "Combine ações de saúde integral com revisão de turnos, jornadas e direito efetivo à desconexão.",
      cipa: "Monitore áreas com supressão frequente de pausas ou acúmulo de horas extras como sinal precoce de fadiga.",
      equipe: "Pratique micro-pausas de 3 a 5 minutos longe da tela a cada bloco de 90 minutos para preservar clareza mental.",
    },
    quickRecall: {
      keyPoints: [
        "Fleming (2024) demonstrou que melhorar condições reais de trabalho gera impacto muito superior a ações isoladas.",
        "O 'paradoxo da recuperação' mostra que quando mais precisamos descansar é quando tendemos a pular pausas.",
        "Desconexão psicológica fora do expediente restaura cognição, humor e prevenção de falhas.",
      ],
      question: "Qual achado central de William Fleming (2024) orienta o driver Energia & Recuperação no Playbook 2.0?",
      options: [
        "Programas individuais isolados resolvem sozinhos a fadiga de jornadas excessivas",
        "Melhorias estruturais nas condições de trabalho e job crafting são indispensáveis antes ou junto de ações individuais",
        "Pausas durante o expediente diminuem a produtividade diária",
      ],
      correctIndex: 1,
      feedback: "Exato! Cuidar da energia exige condições reais de trabalho que permitam pausas e recuperação genuína.",
    },
    synergies: [
      {
        slug: "flexibility",
        namePt: "Flexibilidade",
        reasonPt: "Acordos claros de flexibilidade e desconexão digital protegem o tempo real de recuperação.",
      },
      {
        slug: "stress",
        namePt: "Estresse & Carga",
        reasonPt: "Controlar estressores na origem impede que a reserva de energia seja drenada diariamente.",
      },
    ],
    woopPlaceholder: {
      trigger: "Ao encerrar blocos de reuniões consecutivas",
      action: "Terminar encontros 5 minutos antes da hora cheia para garantir respiro real antes da próxima tarefa",
    },
  },

  // -------------------------------------------------------------------------
  // 6. INCLUSÃO & PERTENCIMENTO (inclusion_belonging)
  // -------------------------------------------------------------------------
  inclusion_belonging: {
    slug: "inclusion_belonging",
    driverNamePt: "Inclusão & Pertencimento",
    pillarCode: "R",
    pillarLabelPt: "R · Relações e Liderança",
    accentHex: "#F43F5E",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Pertencimento",
        title: "Diversidade convida; inclusão dá voz; pertencimento acolhe",
        highlightStat: "Pilar R",
        highlightLabel: "Equidade Relacional & Pertencimento Autêntico",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Seja muito bem-vindo ao driver Inclusão e Pertencimento. Sentir-se verdadeiramente respeitado, ouvido e valorizado por quem você é reduz drasticamente o desgaste emocional e libera o melhor da inteligência coletiva.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências do Playbook 2.0",
        title: "Critérios estruturados, mentoria e voz nas decisões",
        highlightStat: "3 pilares",
        highlightLabel: "Inclusão decisória · Mitigação de vieses · Sponsorship",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "A literatura científica reunida por Oxford mostra que treinamentos pontuais contra preconceito raramente mudam comportamentos sozinhos. O que transforma a cultura são processos estruturados sem vieses, patrocínio ativo de carreiras e participação real nas decisões.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Estações de Prática",
        title: "Aprenda a traduzir inclusão em rituais cotidianos",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Simulações",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Nas quatro estações abaixo, você acessa práticas organizacionais de pertencimento, tira dúvidas com o assistente sobre situações reais do dia a dia, testa seu repertório no quiz e flashcards e gera roteiros práticos para reuniões inclusivas.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Respeito & Prevenção ao Assédio",
        title: "Pertencimento ativo previne isolamento e conflitos",
        highlightStat: "NR-1 · CIPA",
        highlightLabel: "Ambiente respeitoso, digno e psicologicamente seguro",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Promover inclusão real é também cumprir a missão preventiva da NR-1 e da CIPA contra isolamento e violências no trabalho. Explore as estações abaixo e fortaleça um ambiente onde todas as pessoas pertencem.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Dobbin & Kalev (2016; 2022) · Harvard / Tel Aviv",
        focusPt: "Mentoria estruturada, grupos de engajamento e transparência processual superam treinamentos obrigatórios isolados.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Shore et al. (2011; 2018) · Inclusion Framework",
        focusPt: "Inclusão combina dois pilares simultâneos: alto senso de pertencimento e valorização genuína da singularidade.",
        scopeLabel: "Equipe",
      },
    ],
    personaTips: {
      geral: "Inclusão acontece nos detalhes: quem tem voz nas reuniões, quem recebe projetos de visibilidade e como celebramos diferenças.",
      lideranca: "Faça rodadas estruturadas de escuta em reuniões para garantir que perfis mais reservados também participem das decisões.",
      rh_sesmt: "Adote critérios objetivos e transparentes em recrutamento, promoção e programas de patrocínio (sponsorship).",
      cipa: "Integre ações educativas de respeito e prevenção ao assédio com escuta ativa de grupos sub-representados.",
      equipe: "Pratique escuta curiosa e amplifique boas ideias de colegas que foram interrompidos em discussões de grupo.",
    },
    quickRecall: {
      keyPoints: [
        "Inclusão une pertencimento coletivo com respeito à singularidade de cada pessoa.",
        "Processos estruturados e mentoria/patrocínio geram mais mudança real do que palestras isoladas.",
        "Dar voz efetiva nas decisões protege contra isolamento e fortalece inovação.",
      ],
      question: "Segundo os estudos do Playbook 2.0, o que gera impacto mais duradouro em Inclusão & Pertencimento?",
      options: [
        "Apenas uma palestra anual obrigatória sem revisão de processos",
        "Combinar processos transparentes, mentoria/patrocínio ativo e participação real nas decisões",
        "Tratar todas as pessoas de modo idêntico ignorando barreiras reais de acesso",
      ],
      correctIndex: 1,
      feedback: "Excelente! Mudanças nos processos de decisão, mentoria e patrocínio constroem inclusão real e sustentável.",
    },
    synergies: [
      {
        slug: "trust",
        namePt: "Confiança",
        reasonPt: "Segurança psicológica permite que cada pessoa traga sua autenticidade sem medo de julgamento.",
      },
      {
        slug: "employee_voice",
        namePt: "Voz do Trabalhador",
        reasonPt: "Participação democrática garante que a diversidade esteja representada nas escolhas que afetam o trabalho.",
      },
    ],
    woopPlaceholder: {
      trigger: "Na próxima reunião de tomada de decisão da equipe",
      action: "Convidar explicitamente quem ainda não falou a compartilhar sua perspectiva antes de fechar o encaminhamento",
    },
  },

  // -------------------------------------------------------------------------
  // 7. REMUNERAÇÃO & JUSTIÇA (compensation)
  // -------------------------------------------------------------------------
  compensation: {
    slug: "compensation",
    driverNamePt: "Remuneração & Justiça",
    pillarCode: "E",
    pillarLabelPt: "E · Remuneração e Benefícios",
    accentHex: "#F59E0B",
    durationLabel: "0:54",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Dignidade",
        title: "Justiça remuneratória é base de tranquilidade e confiança",
        highlightStat: "Pilar E",
        highlightLabel: "Salário Digno, Equidade & Transparência",
        durationSec: 13,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Bem-vindo à trilha de Remuneração e Justiça. O bem-estar no trabalho não existe desconectado da segurança material: quando as regras de remuneração e benefícios são dignas e claras, a ansiedade financeira diminui e a confiança cresce.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências Científicas",
        title: "Living wage, transparência e justiça processual",
        highlightStat: "3 fatores",
        highlightLabel: "Salário digno · Equidade interna · Critérios claros",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "As evidências do Work Wellbeing Playbook 2.0 revelam que o impacto da remuneração na saúde mental depende tanto da dignidade salarial quanto da justiça percebida: critérios transparentes de progressão reduzem disparidades e ressentimentos ocultos.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Método Interativo",
        title: "Estude critérios justos e simule diálogos claros",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Roteiro PDF",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Abaixo você explora a matriz de práticas recomendadas, conversa com o assistente sobre comunicação transparente de faixas e benefícios, fixa os conceitos no quiz e flashcards e prepara roteiros objetivos em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Justiça Organizacional",
        title: "Regras claras protegem o clima e a retenção",
        highlightStat: "Equidade",
        highlightLabel: "Justiça processual reduz desgaste e rotatividade",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "A percepção de injustiça organizacional é um forte estressor psicossocial reconhecido na literatura. Comece pela estação que fizer mais sentido agora e avance com critério e transparência.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Colquitt et al. (2013) · Organizational Justice Meta-Analysis",
        focusPt: "Justiça distributiva e processual correlacionam-se fortemente com confiança, saúde e menor rotatividade.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Work Wellbeing Playbook 2.0 · Living Wage & Pay Transparency",
        focusPt: "Transparência de critérios salariais reduz disparidades injustificadas e fortalece percepção de equidade.",
        scopeLabel: "Organizacional",
      },
    ],
    personaTips: {
      geral: "Justiça remuneratória combina remuneração digna, benefícios úteis à vida real e clareza sobre como evoluir.",
      lideranca: "Explique com clareza os critérios de avaliação e evolução de carreira — silêncio sobre regras alimenta desconfiança.",
      rh_sesmt: "Audite equidade salarial interna, divulgue faixas/critérios transparentes e alinhe benefícios às necessidades reais das pessoas.",
      cipa: "Observe se modelos de premiação ou metas variáveis estão estimulando sobrecarga excessiva ou riscos à segurança.",
      equipe: "Use o Assistente para preparar conversas objetivas e baseadas em entregas sobre desenvolvimento e reconhecimento.",
    },
    quickRecall: {
      keyPoints: [
        "Justiça processual (como decisões de remuneração e promoção são tomadas) pesa tanto quanto o valor final.",
        "Transparência de critérios reduz disparidades e ansiedade comparativa na equipe.",
        "Metas variáveis mal calibradas podem gerar estresse crônico e comportamentos inseguros.",
      ],
      question: "Por que a transparência nos critérios de remuneração e progressão impacta o bem-estar no trabalho?",
      options: [
        "Porque elimina a necessidade de avaliar entregas",
        "Porque fortalece a justiça processual percebida, reduz disparidades e amplia a confiança organizacional",
        "Porque substitui completamente o diálogo entre líder e equipe",
      ],
      correctIndex: 1,
      feedback: "Certo! Critérios claros e equitativos reduzem sensação de arbitrariedade e fortalecem a confiança coletiva.",
    },
    synergies: [
      {
        slug: "appreciation",
        namePt: "Reconhecimento",
        reasonPt: "Reconhecimento simbólico só é visto como genuíno quando caminha junto de remuneração e tratamento justos.",
      },
      {
        slug: "job_security",
        namePt: "Segurança no Trabalho",
        reasonPt: "Estabilidade financeira e previsibilidade contratual formam juntas a base de tranquilidade do trabalhador.",
      },
    ],
    woopPlaceholder: {
      trigger: "No próximo ciclo de conversa sobre desenvolvimento e carreira",
      action: "Compartilhar por escrito os critérios claros de crescimento e tirar dúvidas sobre benefícios disponíveis",
    },
  },

  // -------------------------------------------------------------------------
  // 8. FLEXIBILIDADE (flexibility)
  // -------------------------------------------------------------------------
  flexibility: {
    slug: "flexibility",
    driverNamePt: "Flexibilidade",
    pillarCode: "I",
    pillarLabelPt: "I · Independência e Flexibilidade",
    accentHex: "#06B6D4",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Equilíbrio Real",
        title: "Flexibilidade com acordos claros liberta tempo e foco",
        highlightStat: "Pilar I",
        highlightLabel: "Controle de Tempo, Lugar & Desconexão",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Seja bem-vindo ao driver Flexibilidade. Ter margem real para equilibrar trabalho e vida pessoal — seja em modelos presenciais, híbridos ou remotos — é um dos maiores motores modernos de saúde mental e lealdade das equipes.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · O Que os Estudos Mostram",
        title: "Flexibilidade exige ergonomia, colaboração e desconexão",
        highlightStat: "Bloom 2024",
        highlightLabel: "Híbrido estruturado reduz turnover sem perda produtiva",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "Experimentos controlados como os de Nicholas Bloom e o Playbook 2.0 demonstram que flexibilidade bem desenhada reduz drasticamente a rotatividade sem perder produtividade — desde que acompanhada de ergonomia, momentos presenciais intencionais e direito à desconexão.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Estações Práticas",
        title: "Desenhe combinados que funcionam para todos os turnos",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Roteiro PDF",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Nas quatro estações abaixo, você descobre modelos de flexibilidade inclusive para operações presenciais, conversa com o assistente sobre acordos de equipe, fixa os fundamentos no quiz e flashcards e exporta um guia prático em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Prevenção ao Hiperconectado",
        title: "Flexibilidade sem limite vira disponibilidade infinita",
        highlightStat: "Acordos",
        highlightLabel: "Fronteiras saudáveis protegem sono e foco",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "O segredo da flexibilidade saudável está nos combinados claros de horário e resposta. Escolha uma estação abaixo e construa acordos justos e transparentes com seu time hoje.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Bloom, Han & Liang (2024) · Nature",
        focusPt: "Ensaio randomizado mostra que trabalho híbrido estruturado reduz rotatividade em 33% mantendo produtividade.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Work Wellbeing Playbook 2.0 · Flexibility & Disconnect",
        focusPt: "Opções flexíveis de turno/local combinadas a ergonomia e política explícita de desconexão digital.",
        scopeLabel: "Equipe",
      },
    ],
    personaTips: {
      geral: "Flexibilidade vai além do home office: inclui previsibilidade de escalas, janelas de foco e respeito à desconexão.",
      lideranca: "Estabeleça acordos explícitos de tempo de resposta e evite enviar mensagens fora do expediente (use envio agendado).",
      rh_sesmt: "Inclua orientações ergonômicas para trabalho remoto/híbrido e opções de flexibilidade equitativas para times presenciais.",
      cipa: "Verifique se o modelo híbrido ou remoto está gerando jornadas invisíveis prolongadas ou isolamento social.",
      equipe: "Combine janelas síncronas de colaboração e blocos assíncronos de concentração profunda.",
    },
    quickRecall: {
      keyPoints: [
        "Estudo publicado na Nature (Bloom et al., 2024) mostrou queda expressiva na rotatividade com modelo híbrido estruturado.",
        "Flexibilidade sem política de desconexão pode gerar o 'paradoxo da disponibilidade constante'.",
        "Times presenciais também se beneficiam de flexibilidade via previsibilidade de escalas e troca assistida de turnos.",
      ],
      question: "Qual cuidado é essencial para que a flexibilidade não aumente o esgotamento da equipe?",
      options: [
        "Esperar respostas imediatas a qualquer hora em troca do trabalho remoto",
        "Combinar controle de tempo/local com acordos explícitos de desconexão, ergonomia e colaboração intencional",
        "Eliminar completamente momentos de encontro síncrono",
      ],
      correctIndex: 1,
      feedback: "Perfeito! Fronteiras claras garantem que a flexibilidade gere liberdade e recuperação, e não trabalho sem fim.",
    },
    synergies: [
      {
        slug: "autonomy",
        namePt: "Autonomia",
        reasonPt: "Flexibilidade de horário e lugar se multiplica quando acompanhada de confiança sobre como executar tarefas.",
      },
      {
        slug: "energy",
        namePt: "Energia & Recuperação",
        reasonPt: "Políticas reais de desconexão protegem o descanso noturno e a energia mental no dia seguinte.",
      },
    ],
    woopPlaceholder: {
      trigger: "Ao precisar enviar uma mensagem após o fim do expediente",
      action: "Usar o recurso de envio agendado para as 9h do dia útil seguinte",
    },
  },

  // -------------------------------------------------------------------------
  // 9. APRENDIZAGEM (learning)
  // -------------------------------------------------------------------------
  learning: {
    slug: "learning",
    driverNamePt: "Aprendizagem",
    pillarCode: "D",
    pillarLabelPt: "D · Desenvolvimento e Segurança",
    accentHex: "#3B82F6",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Crescimento Vivo",
        title: "Aprender no ritmo real do trabalho renova o entusiasmo",
        highlightStat: "Pilar D",
        highlightLabel: "Desenvolvimento Contínuo & Transferência Prática",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Que alegria receber você no driver Aprendizagem. Quando o aprendizado deixa de ser uma cobrança fora do horário e passa a acontecer dentro da rotina com tempo protegido, as pessoas ganham confiança, autonomia e sentido de evolução.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Ciência da Aprendizagem no Trabalho",
        title: "Tempo protegido e transferência superam cursos de prateleira",
        highlightStat: "Transferência",
        highlightLabel: "Análise de necessidades + prática apoiada no trabalho",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "As evidências do Work Wellbeing Playbook 2.0 destacam que programas de desenvolvimento só aumentam o bem-estar quando partem de necessidades reais, oferecem tempo protegido na jornada e dão autonomia para aplicar o que foi aprendido.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Experimente na Própria Página",
        title: "Micro-práticas, evocação ativa e aplicação guiada",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz/Flashcards · Simulações",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Esta própria página aplica ciência da aprendizagem: abaixo você combina leitura estruturada de práticas recomendadas, diálogo com o assistente, evocação ativa em quiz e flashcards e um roteiro concreto para transferir conhecimento à equipe.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Capacitação Sem Sobrecarga",
        title: "Aprender fortalece adaptabilidade e proteção emocional",
        highlightStat: "Evolução",
        highlightLabel: "Competência percebida reduz ansiedade diante de mudanças",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Sentir-se preparado para novas tecnologias e demandas reduz o medo da mudança e fortalece a saúde mental. Escolha uma estação abaixo e desenhe rituais leves de aprendizagem para seu time.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Salas et al. (2012) · The Science of Training & Development",
        focusPt: "Análise de necessidades, prática ativa e suporte do gestor para transferência determinam o impacto real.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Roediger & Karpicke (2006) · Active Recall & Spacing",
        focusPt: "Evocação ativa (quiz/flashcards) e revisão espaçada multiplicam a retenção de longo prazo.",
        scopeLabel: "Individual",
      },
    ],
    personaTips: {
      geral: "Aprender sem tempo protegido vira mais uma fonte de pressão — reserve janelas reais dentro da semana de trabalho.",
      lideranca: "Após cada curso ou treinamento, pergunte em 1:1: 'Qual 1 prática você quer testar esta semana e como posso apoiar?'",
      rh_sesmt: "Substitua catálogos genéricos por trilhas curtas ancoradas em desafios reais de trabalho e avaliação de transferência.",
      cipa: "Verifique se novas ferramentas ou mudanças de processo vêm acompanhadas de capacitação prática adequada.",
      equipe: "Compartilhe 1 aprendizado útil de 5 minutos nas reuniões semanais para criar cultura viva de troca entre pares.",
    },
    quickRecall: {
      keyPoints: [
        "Aprendizagem efetiva precisa de tempo protegido dentro da jornada, nunca como sobrecarga extra.",
        "Suporte da liderança para aplicar o novo conhecimento é o fator decisivo da transferência prática.",
        "Evocação ativa (quiz e flashcards) fixa muito mais do que apenas releitura passiva.",
      ],
      question: "O que mais diferencia uma aprendizagem saudável no trabalho de um treinamento que gera frustração?",
      options: [
        "Aumentar a quantidade de horas obrigatórias fora do expediente",
        "Oferecer tempo protegido, conexão com desafios reais e autonomia para aplicar na prática",
        "Avaliar apenas cliques em vídeo sem espaço para aplicar",
      ],
      correctIndex: 1,
      feedback: "Isso mesmo! Tempo protegido + relevância prática + apoio para transferência transformam aprendizagem em bem-estar.",
    },
    synergies: [
      {
        slug: "job_security",
        namePt: "Segurança no Trabalho",
        reasonPt: "Desenvolvimento contínuo e requalificação protegem a empregabilidade e reduzem ansiedade diante da IA.",
      },
      {
        slug: "achievement",
        namePt: "Realização",
        reasonPt: "Aprender habilidades novas amplia o senso de domínio e progresso tangível no dia a dia.",
      },
    ],
    woopPlaceholder: {
      trigger: "Toda sexta-feira antes de encerrar a semana",
      action: "Reservar 30 minutos protegidos no calendário para aplicar ou compartilhar 1 novo aprendizado",
    },
  },

  // -------------------------------------------------------------------------
  // 10. PROPÓSITO & SENTIDO (purpose)
  // -------------------------------------------------------------------------
  purpose: {
    slug: "purpose",
    driverNamePt: "Propósito & Sentido",
    pillarCode: "V",
    pillarLabelPt: "V · Variedade e Realização",
    accentHex: "#8B5CF6",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Significado Real",
        title: "Quando vemos quem nosso trabalho ajuda, tudo ganha sentido",
        highlightStat: "Pilar V",
        highlightLabel: "Conexão Tangível Entre Tarefa & Impacto",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Que alegria receber você no driver Propósito e Sentido. Propósito no trabalho não é uma frase bonita na parede: é enxergar com clareza como o esforço de hoje melhora a vida de alguém real do outro lado.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências de Carton & Grant",
        title: "Marcos concretos e contato com beneficiários reais",
        highlightStat: "Carton 2018",
        highlightLabel: "Traduzir missão abstrata em passos tangíveis",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "Pesquisas marcantes como as de Andrew Carton em 2018 e Adam Grant mostram que traduzir grandes missões em marcos concretos — e aproximar a equipe dos beneficiários finais — eleva profundamente o engajamento, a persistência e a satisfação.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Estações de Descoberta",
        title: "Conecte ciência do sentido à rotina da sua equipe",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Simulações",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Abaixo você acessa práticas recomendadas para tornar o impacto visível, dialoga com o assistente para reconectar áreas operacionais ao propósito, fixa a teoria no quiz e flashcards e cria roteiros inspiradores em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Sentido Sem Romantizar Sobrecarga",
        title: "Propósito genuíno cuida das pessoas — nunca as explora",
        highlightStat: "Ética",
        highlightLabel: "Significado real caminha junto de condições dignas",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Um ponto ético fundamental: propósito nunca substitui condições dignas de trabalho e carga justa. Escolha uma estação abaixo e fortaleça um senso de significado autêntico e saudável na sua rotina.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Carton (2018) · Administrative Science Quarterly (NASA Study)",
        focusPt: "Líderes transformam missões amplas em sentido vivo quando conectam tarefas diárias a marcos concretos.",
        scopeLabel: "Liderança",
      },
      {
        authors: "Grant (2008; 2012) · Prosocial Impact",
        focusPt: "Contato direto com quem se beneficia do trabalho aumenta motivação, sentido e desempenho sustentado.",
        scopeLabel: "Equipe",
      },
    ],
    personaTips: {
      geral: "Sentido nasce quando entendemos o 'para quem' e o 'por quê' de cada entrega, sem perder o respeito aos limites humanos.",
      lideranca: "Abra reuniões mensais compartilhando 1 história real de cliente, cidadão ou colega beneficiado pelo trabalho do time.",
      rh_sesmt: "Alinhe o discurso de propósito institucional com práticas reais de cuidado para evitar cinismo organizacional.",
      cipa: "Valorize o papel social da CIPA mostrando como cada prevenção realizada protege vidas e famílias reais.",
      equipe: "Conecte tarefas administrativas repetitivas ao resultado concreto que elas destravam para outras pessoas.",
    },
    quickRecall: {
      keyPoints: [
        "Segundo Carton (2018), propósito só engaja quando traduzido em marcos cotidianos tangíveis.",
        "Ver o impacto real nos beneficiários (Grant) eleva motivação pró-social e sentido no trabalho.",
        "Propósito nunca deve ser usado para justificar sobrecarga ou condições indignas.",
      ],
      question: "Qual prática tem forte evidência científica para tornar o propósito tangível no cotidiano da equipe?",
      options: [
        "Repetir slogans abstratos sem explicar o impacto das entregas",
        "Conectar tarefas diárias a marcos concretos e compartilhar relatos reais dos beneficiários do trabalho",
        "Pedir horas extras em nome da missão institucional",
      ],
      correctIndex: 1,
      feedback: "Exato! Aproximar a equipe do impacto humano real transforma propósito em energia saudável.",
    },
    synergies: [
      {
        slug: "achievement",
        namePt: "Realização",
        reasonPt: "Marcos claros de progresso dão forma concreta ao propósito no dia a dia.",
      },
      {
        slug: "appreciation",
        namePt: "Reconhecimento",
        reasonPt: "Reconhecer o impacto humano das entregas reforça o valor social do trabalho.",
      },
    ],
    woopPlaceholder: {
      trigger: "Na próxima reunião de resultados da equipe",
      action: "Trazer 1 depoimento ou exemplo concreto de quem foi positivamente impactado pelo trabalho recente",
    },
  },

  // -------------------------------------------------------------------------
  // 11. RECONHECIMENTO (appreciation)
  // -------------------------------------------------------------------------
  appreciation: {
    slug: "appreciation",
    driverNamePt: "Reconhecimento",
    pillarCode: "R",
    pillarLabelPt: "R · Relações e Liderança",
    accentHex: "#F59E0B",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Valorização Humana",
        title: "Ser visto e valorizado muda a química emocional do dia",
        highlightStat: "Pilar R",
        highlightLabel: "Protocolo SAGE & Quociente de Decência",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Bem-vindo ao driver Reconhecimento. Poucas coisas esgotam tanto uma equipe quanto o esforço invisível. Quando o reconhecimento é genuíno, específico e justo, ele fortalece vínculos, autoestima profissional e vontade de cooperar.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências Científicas",
        title: "Protocolo SAGE e Quociente de Decência (DQ)",
        highlightStat: "S·A·G·E",
        highlightLabel: "Específico · Apropriado · Genuíno · Equitativo",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "O Work Wellbeing Playbook 2.0 sintetiza o reconhecimento eficaz no protocolo SAGE: Específico sobre o que foi feito, Apropriado ao perfil de quem recebe, Genuíno na intenção e Equitativo entre toda a equipe — aliado ao respeito cotidiano do Quociente de Decência.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Prática em 4 Estações",
        title: "Transforme elogios vagos em reconhecimento memorável",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Roteiro PDF",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Logo abaixo você explora exemplos prontos do protocolo SAGE, treina feedbacks de reconhecimento com o assistente, fixa os critérios no quiz e flashcards e leva um roteiro prático em PDF para implementar na sua rotina.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Cultura de Valorização Justa",
        title: "Reconhecer esforços invisíveis fortalece toda a rede",
        highlightStat: "Equidade",
        highlightLabel: "Reconhecimento entre pares e lideranças",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Um reconhecimento específico de trinta segundos pode mudar a semana inteira de um colega. Escolha uma estação abaixo e experimente aplicar o protocolo SAGE ainda hoje.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Work Wellbeing Playbook 2.0 · SAGE Protocol",
        focusPt: "Reconhecimento Específico, Apropriado, Genuíno e Equitativo supera elogios genéricos ou competições excludentes.",
        scopeLabel: "Liderança",
      },
      {
        authors: "Siegrist (1996; 2016) · Effort-Reward Imbalance",
        focusPt: "Desequilíbrio crônico entre alto esforço e baixa recompensa/reconhecimento eleva risco de adoecimento.",
        scopeLabel: "Organizacional",
      },
    ],
    personaTips: {
      geral: "Troque o 'parabéns pelo trabalho' genérico por: o que a pessoa fez, como fez e qual impacto positivo isso gerou.",
      lideranca: "Observe quem sustenta trabalhos de bastidores (prevenção, organização, apoio a colegas) para garantir reconhecimento equitativo.",
      rh_sesmt: "Desenhe programas de reconhecimento entre pares que valorizem colaboração e segurança, não apenas volume individual.",
      cipa: "Reconheça publicamente boas práticas de cuidado e prevenção propostas pelos próprios trabalhadores.",
      equipe: "Pratique o hábito de enviar 1 agradecimento específico por semana a um colega cujo apoio facilitou sua entrega.",
    },
    quickRecall: {
      keyPoints: [
        "O protocolo SAGE define reconhecimento eficaz: Específico, Apropriado, Genuíno e Equitativo.",
        "Desequilíbrio entre alto esforço e falta de reconhecimento é um clássico fator de estresse ocupacional.",
        "Reconhecimento precisa respeitar a preferência de cada pessoa (em público ou em privado).",
      ],
      question: "O que significa o 'E' de Equitativo no protocolo SAGE de reconhecimento?",
      options: [
        "Reconhecer apenas os maiores vendedores do mês",
        "Garantir que contribuições visíveis e de bastidores sejam valorizadas com justiça em toda a equipe",
        "Enviar mensagens automáticas idênticas para todo mundo",
      ],
      correctIndex: 1,
      feedback: "Perfeito! Equidade evita favoritismos e garante que o trabalho essencial de bastidores também seja valorizado.",
    },
    synergies: [
      {
        slug: "compensation",
        namePt: "Remuneração & Justiça",
        reasonPt: "Reconhecimento genuíno se fortalece quando apoiado por recompensas justas e transparentes.",
      },
      {
        slug: "support",
        namePt: "Suporte & Recursos",
        reasonPt: "Culturas que agradecem e reconhecem estimulam ajuda mútua espontânea entre colegas.",
      },
    ],
    woopPlaceholder: {
      trigger: "Ao perceber um colega resolvendo um problema de bastidores",
      action: "Fazer um reconhecimento SAGE em 30 segundos citando exatamente a ação e o impacto gerado",
    },
  },

  // -------------------------------------------------------------------------
  // 12. REALIZAÇÃO (achievement)
  // -------------------------------------------------------------------------
  achievement: {
    slug: "achievement",
    driverNamePt: "Realização",
    pillarCode: "D",
    pillarLabelPt: "D · Desenvolvimento e Segurança",
    accentHex: "#10B981",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Boas-Vindas & Progresso Real",
        title: "Sentir progresso no trabalho significativo nutre motivação",
        highlightStat: "Pilar D",
        highlightLabel: "Metas Cooperativas & Progresso Diário",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Seja muito bem-vindo ao driver Realização. Terminar a semana sentindo que seu esforço gerou avanços concretos — sem competir de forma predatória com colegas — é uma das fontes mais poderosas de bem-estar psicológico no trabalho.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Princípio do Progresso & Co-design",
        title: "Metas cooperativas e visibilidade de pequenas vitórias",
        highlightStat: "Amabile",
        highlightLabel: "Princípio do Progresso + avaliação co-desenhada",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "Estudos de Teresa Amabile e a síntese do Playbook 2.0 demonstram que o maior motivador diário é perceber progresso em trabalho significativo — e que metas cooperativas co-desenhadas com a equipe elevam tanto o desempenho quanto a saúde emocional.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Estações Práticas",
        title: "Construa metas claras, humanas e celebráveis",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Roteiro PDF",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Abaixo você acessa a matriz de práticas de realização sustentável, conversa com o assistente para calibrar metas sem gerar competição tóxica, testa os conceitos no quiz e flashcards e exporta um plano prático em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Metas Saudáveis & Prevenção",
        title: "Metas realistas geram orgulho; metas impossíveis adoecem",
        highlightStat: "Equilíbrio",
        highlightLabel: "Co-design de avaliação protege saúde e entrega",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "No contexto da NR-1, calibrar metas alcançáveis e transparentes é cuidado direto com a saúde mental. Escolha uma estação abaixo e dê visibilidade aos avanços reais da sua equipe.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Amabile & Kramer (2011) · The Progress Principle (Harvard)",
        focusPt: "De todos os fatores diários no trabalho, o que mais eleva emoções positivas e motivação é fazer progresso significativo.",
        scopeLabel: "Equipe",
      },
      {
        authors: "Locke & Latham · Goal-Setting & Cooperative Goals",
        focusPt: "Metas específicas, desafiadoras porém alcançáveis e cooperativas fortalecem autoeficácia e colaboração.",
        scopeLabel: "Organizacional",
      },
    ],
    personaTips: {
      geral: "Divida projetos longos em marcos visíveis de 1 a 2 semanas para que o cérebro registre senso real de avanço.",
      lideranca: "Co-desenhe critérios de sucesso junto com a equipe e remova pequenos entraves que roubam o senso de progresso diário.",
      rh_sesmt: "Revise sistemas de avaliação que incentivam competição predatória e adote indicadores compartilhados de equipe.",
      cipa: "Acompanhe se metas agressivas sem recursos estão levando a atalhos de segurança ou sofrimento psíquico.",
      equipe: "Encerre a semana listando 3 avanços concretos alcançados pelo grupo — celebrar o progresso sustenta energia.",
    },
    quickRecall: {
      keyPoints: [
        "O Princípio do Progresso (Amabile) mostra que pequenos avanços diários em trabalho relevante impulsionam bem-estar.",
        "Metas cooperativas e participação no desenho da avaliação fortalecem justiça e engajamento.",
        "Metas inatingíveis ou contraditórias geram impotência aprendida e risco psicossocial.",
      ],
      question: "De acordo com o Princípio do Progresso (Amabile & Kramer), qual fator diário mais fortalece o bem-estar e a motivação?",
      options: [
        "Apenas bonificações anuais distantes",
        "Perceber progresso concreto em um trabalho com significado, apoiado pela remoção de obstáculos",
        "Criar rankings individuais diários de competição",
      ],
      correctIndex: 1,
      feedback: "Exato! Progresso visível no dia a dia alimenta motivação intrínseca, orgulho e bem-estar sustentável.",
    },
    synergies: [
      {
        slug: "purpose",
        namePt: "Propósito & Sentido",
        reasonPt: "Progresso só gera realização profunda quando conectado a um propósito que faz sentido para a equipe.",
      },
      {
        slug: "learning",
        namePt: "Aprendizagem",
        reasonPt: "Desenvolver novas competências alimenta o senso contínuo de maestria e realização.",
      },
    ],
    woopPlaceholder: {
      trigger: "No encerramento das sextas-feiras",
      action: "Dedicar 5 minutos para registrar 3 progressos concretos da semana e 1 obstáculo a remover na segunda",
    },
  },

  // -------------------------------------------------------------------------
  // 13. SEGURANÇA NO TRABALHO (job_security) — NOVO PLAYBOOK 2.0
  // -------------------------------------------------------------------------
  job_security: {
    slug: "job_security",
    driverNamePt: "Segurança no Trabalho",
    pillarCode: "D",
    pillarLabelPt: "D · Desenvolvimento e Segurança",
    accentHex: "#00C2CB",
    durationLabel: "0:56",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Novo no Playbook 2.0",
        title: "Estabilidade e transparência protegem a mente em tempos de mudança",
        highlightStat: "Novo 2.0",
        highlightLabel: "60 referências científicas no Playbook 2.0",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Bem-vindo a um dos grandes destaques do Work Wellbeing Playbook 2.0: Segurança no Trabalho. Viver sob incerteza constante sobre o próprio futuro paralisa a criatividade e consome a saúde emocional muito antes de qualquer mudança acontecer.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · 60 Estudos Sistematizados",
        title: "Segurança real vs. percebida e transição ética com IA",
        highlightStat: "60 estudos",
        highlightLabel: "Mobilidade interna · Gestão de mudança · Proteção em IA",
        durationSec: 16,
        cameraMotion: "pan-right",
        narrationPtBr:
          "Baseado em sessenta referências científicas, este capítulo mostra que insegurança percebida no emprego tem impacto comparável à perda real do posto. A ciência aponta caminhos claros: mobilidade interna, requalificação diante da inteligência artificial e comunicação honesta em mudanças.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · Estações Práticas",
        title: "Explore práticas de previsibilidade e gestão humana de mudanças",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Roteiro PDF",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Logo abaixo você explora práticas concretas de segurança e transição, dialoga com o assistente sobre comunicação transparente de mudanças, fixa os achados no quiz e flashcards e gera um roteiro estruturado em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Previsibilidade & Saúde Mental",
        title: "Comunicação honesta reduz o medo e fortalece a confiança",
        highlightStat: "NR-1 · GRO",
        highlightLabel: "Prevenção de riscos em reestruturações e novas tecnologias",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Mesmo quando o mercado muda, a forma como a organização comunica, requalifica e cuida das pessoas faz toda a diferença na saúde mental. Escolha uma estação abaixo e comece agora.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Sverke, Hellgren & Näswall · Job Insecurity Meta-Analysis",
        focusPt: "Insegurança percebida no emprego deteriora saúde mental, sono, confiança e engajamento.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Work Wellbeing Playbook 2.0 (60 referências · 2025)",
        focusPt: "Mercados internos de talentos, retorno saudável ao trabalho e governança humana na adoção de IA.",
        scopeLabel: "Organizacional",
      },
    ],
    personaTips: {
      geral: "Segurança psicológica no emprego nasce de clareza de rumo, transparência em mudanças e caminhos reais de requalificação.",
      lideranca: "Evite silêncios prolongados durante mudanças: diga claramente o que já está decidido, o que ainda está em análise e quando haverá nova atualização.",
      rh_sesmt: "Crie caminhos de mobilidade interna, planos de requalificação em IA e protocolos acolhedores de retorno ao trabalho.",
      cipa: "Acompanhe impactos emocionais em momentos de mudança tecnológica, reestruturação ou troca de contratos.",
      equipe: "Mapeie competências complementares junto à liderança para transformar mudanças tecnológicas em oportunidade de evolução.",
    },
    quickRecall: {
      keyPoints: [
        "A insegurança percebida no emprego já gera impactos mensuráveis na saúde mental mesmo sem demissão efetiva.",
        "Mercados internos de mobilidade e requalificação reduzem ansiedade diante da automação e IA.",
        "Comunicação honesta e previsível durante mudanças mitiga boatos e sofrimento coletivo.",
      ],
      question: "Segundo as 60 referências do Playbook 2.0, como organizações protegem a saúde mental em períodos de transformação tecnológica?",
      options: [
        "Omitindo informações até o dia da mudança",
        "Investindo em transparência de comunicação, requalificação contínua e mobilidade interna",
        "Deixando cada trabalhador descobrir sozinho se sua função continuará existindo",
      ],
      correctIndex: 1,
      feedback: "Excelente! Previsibilidade, transparência e requalificação protegem pessoas e fortalecem confiança organizacional.",
    },
    synergies: [
      {
        slug: "learning",
        namePt: "Aprendizagem",
        reasonPt: "Requalificação contínua transforma ansiedade tecnológica em autonomia e segurança de carreira.",
      },
      {
        slug: "trust",
        namePt: "Confiança",
        reasonPt: "Comunicação honesta durante incertezas preserva o vínculo de confiança entre empresa e equipes.",
      },
    ],
    woopPlaceholder: {
      trigger: "Sempre que houver uma mudança de sistema, processo ou estrutura",
      action: "Publicar uma nota clara explicando o porquê, o que muda, o que permanece igual e qual apoio de capacitação será oferecido",
    },
  },

  // -------------------------------------------------------------------------
  // 14. VOZ DO TRABALHADOR (employee_voice) — NOVO PLAYBOOK 2.0
  // -------------------------------------------------------------------------
  employee_voice: {
    slug: "employee_voice",
    driverNamePt: "Voz do Trabalhador",
    pillarCode: "I",
    pillarLabelPt: "I · Independência e Flexibilidade",
    accentHex: "#0284C7",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Novo no Playbook 2.0 · Participação Real",
        title: "Quem realiza o trabalho conhece os riscos melhor do que ninguém",
        highlightStat: "Novo 2.0",
        highlightLabel: "Escuta Ativa · HaWCs · Diálogo CIPA",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Seja muito bem-vindo à trilha Voz do Trabalhador. Ouvir quem está na linha de frente não é apenas gentileza: é inteligência preventiva. Quando trabalhadores participam das decisões sobre o próprio trabalho, soluções deixam o papel e viram realidade.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Comitês de Bem-Estar & Escuta Sem Silenciamento",
        title: "Ouvir sem agir gera ceticismo; ouvir e dar retorno transforma",
        highlightStat: "HaWCs",
        highlightLabel: "Comitês de Saúde e Bem-Estar + devolutiva transparente",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "As evidências do Work Wellbeing Playbook 2.0 destacam o papel dos Comitês de Saúde e Bem-Estar e de canais seguros de participação. A ciência mostra que dar voz só gera engajamento quando há fechamento de ciclo: escutar, decidir em conjunto e mostrar o que mudou.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · 4 Estações de Participação",
        title: "Práticas de escuta, diálogo com assistente, quiz e roteiro",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Roteiro PDF",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Nas estações abaixo, você encontra modelos práticos de escuta ativa, tira dúvidas com o assistente sobre como conduzir rodas de diálogo seguras, fixa os princípios no quiz e flashcards e gera um roteiro de escuta em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Os 4 Momentos da Participação na NR-1",
        title: "Participação dos trabalhadores é pilar legal e humano da NR-1",
        highlightStat: "NR-1 · 1.5",
        highlightLabel: "Consulta ativa no mapeamento e no plano de ação",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "A própria NR-1 reforça a consulta aos trabalhadores na identificação de perigos e nas medidas de prevenção. Escolha uma estação abaixo e fortaleça canais vivos e respeitosos de voz na sua organização.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Morrison (2014; 2023) · Employee Voice & Silence",
        focusPt: "Voz construtiva melhora qualidade decisória e segurança, enquanto silêncio organizacional amplifica riscos ocultos.",
        scopeLabel: "Organizacional",
      },
      {
        authors: "Work Wellbeing Playbook 2.0 · HaWCs (Health & Wellbeing Committees)",
        focusPt: "Comitês participativos de bem-estar e devolutiva estruturada conectam escuta a melhorias reais.",
        scopeLabel: "Equipe",
      },
    ],
    personaTips: {
      geral: "Voz real exige três passos: espaço seguro para falar, escuta sem defensividade e retorno claro sobre o que será feito.",
      lideranca: "Implemente a regra 'Você falou, nós fizemos (ou explicamos por que ainda não foi possível)' após toda escuta.",
      rh_sesmt: "Integre pesquisas de percepção a rodas presenciais com CIPA e trabalhadores para confrontar trabalho prescrito vs. real.",
      cipa: "Use este driver para estruturar consultas periódicas representativas e rastrear o andamento das sugestões coletivas.",
      equipe: "Traga propostas concretas junto com os alertas de risco — descrever o gargalo real acelera soluções coletivas.",
    },
    quickRecall: {
      keyPoints: [
        "Escuta sem devolutiva gera fadiga de pesquisa e silêncio organizacional.",
        "Comitês participativos (HaWCs) e diálogo CIPA aproximam o plano de prevenção do trabalho real.",
        "Consultar trabalhadores na identificação de riscos e nas ações preventivas é pilar da NR-1.",
      ],
      question: "Qual prática evita o ceticismo organizacional após uma pesquisa ou roda de escuta dos trabalhadores?",
      options: [
        "Guardar os resultados apenas na diretoria",
        "Fechar o ciclo com devolutiva transparente mostrando o que mudou e explicando claramente eventuais limites",
        "Repetir a mesma pesquisa todos os meses sem plano de ação",
      ],
      correctIndex: 1,
      feedback: "Perfeito! Fechar o ciclo com devolutiva honesta prova que a voz das pessoas realmente importa.",
    },
    synergies: [
      {
        slug: "trust",
        namePt: "Confiança",
        reasonPt: "Sem segurança psicológica, canais formais de escuta permanecem vazios ou superficiais.",
      },
      {
        slug: "autonomy",
        namePt: "Autonomia",
        reasonPt: "Dar voz sobre o desenho das tarefas amplia o controle coletivo e a qualidade das soluções.",
      },
    ],
    woopPlaceholder: {
      trigger: "Após coletar sugestões ou alertas da equipe em reunião ou pesquisa",
      action: "Publicar em até 7 dias um resumo curto com 'o que ouvimos, o que vamos testar e qual o prazo'",
    },
  },

  // -------------------------------------------------------------------------
  // 15. AUTONOMIA (autonomy) — NOVO PLAYBOOK 2.0
  // -------------------------------------------------------------------------
  autonomy: {
    slug: "autonomy",
    driverNamePt: "Autonomia",
    pillarCode: "I",
    pillarLabelPt: "I · Independência e Flexibilidade",
    accentHex: "#10B981",
    durationLabel: "0:55",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Novo no Playbook 2.0 · Margem de Decisão",
        title: "Autonomia com direção clara libera inteligência e reduz tensão",
        highlightStat: "Novo 2.0",
        highlightLabel: "Margem de Decisão & Redesenho Participativo",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Seja muito bem-vindo à trilha do driver Autonomia. Microgerenciamento drena energia e bloqueia iniciativa. Quando cada pessoa tem clareza do objetivo e margem real para escolher o melhor caminho de execução, o trabalho fica mais leve e eficaz.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências de Kobayashi & Karasek",
        title: "Controle sobre o trabalho protege contra o esgotamento",
        highlightStat: "Karasek",
        highlightLabel: "Modelo Demanda-Controle + Redesenho Participativo",
        durationSec: 15,
        cameraMotion: "pan-right",
        narrationPtBr:
          "Desde o clássico modelo Demanda-Controle de Karasek até estudos participativos como o de Kobayashi e colegas, a ciência comprova: altas demandas sem margem de decisão geram desgaste severo; ampliar autonomia reduz estresse e eleva o bem-estar.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · 4 Estações de Prática",
        title: "Aprenda a delegar com clareza sem abandonar a equipe",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Simulações",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Abaixo você descobre práticas de autonomia responsável, conversa com o assistente para equilibrar liberdade e suporte, fixa os fundamentos científicos no quiz e flashcards e cria um roteiro participativo em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Autonomia Não é Abandono",
        title: "Combine direção explícita, recursos e liberdade de método",
        highlightStat: "Equilíbrio",
        highlightLabel: "Autonomia apoiada fortalece saúde mental na NR-1",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Autonomia saudável nunca é largar ninguém sem apoio: é alinhar o resultado esperado e confiar na inteligência de quem executa. Escolha sua estação abaixo e comece agora.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Kobayashi et al. (2008) · Participatory Workplace Improvement",
        focusPt: "Oficinas participativas de redesenho de processos elevam controle percebido e bem-estar mental.",
        scopeLabel: "Equipe",
      },
      {
        authors: "Deci & Ryan (Self-Determination Theory) & Karasek (Demand-Control)",
        focusPt: "Autonomia é necessidade psicológica básica e fator protetor decisivo contra tensão ocupacional.",
        scopeLabel: "Organizacional",
      },
    ],
    personaTips: {
      geral: "Autonomia equilibrada = objetivo cristalino + limites claros + liberdade real sobre o método e a ordem das tarefas.",
      lideranca: "Alinhe 'o quê' e 'por quê' com precisão, e deixe o 'como' nas mãos de quem executa, oferecendo apoio quando pedido.",
      rh_sesmt: "Mapeie excesso de aprovações burocráticas e controles rígidos desnecessários que reduzem a margem de decisão.",
      cipa: "Observe postos com ritmo rigidamente imposto sem autonomia para pausas curtas ou ajuste de método.",
      equipe: "Proponha melhorias no fluxo diário testando pequenos experimentos combinados com a liderança.",
    },
    quickRecall: {
      keyPoints: [
        "No modelo Demanda-Controle, baixa autonomia sob alta pressão é o cenário de maior risco de estresse.",
        "Autonomia saudável exige objetivos claros e suporte disponível — nunca significa abandono.",
        "Redesenho participativo (Kobayashi et al.) permite que a própria equipe otimize seu modo de trabalhar.",
      ],
      question: "Qual combinação define autonomia saudável segundo a Teoria da Autodeterminação e o Playbook 2.0?",
      options: [
        "Ausência total de metas e acompanhamento",
        "Objetivos claros, suporte acessível e margem real de decisão sobre métodos e organização das tarefas",
        "Controlar cada minuto da execução para garantir qualidade",
      ],
      correctIndex: 1,
      feedback: "Exato! Clareza de direção + confiança no método gera engajamento, aprendizado e proteção emocional.",
    },
    synergies: [
      {
        slug: "flexibility",
        namePt: "Flexibilidade",
        reasonPt: "Autonomia de método soma-se à flexibilidade de tempo e lugar para multiplicar bem-estar.",
      },
      {
        slug: "employee_voice",
        namePt: "Voz do Trabalhador",
        reasonPt: "Participar das decisões de processo transforma autonomia individual em inteligência coletiva.",
      },
    ],
    woopPlaceholder: {
      trigger: "Ao delegar a próxima demanda importante",
      action: "Definir claramente o resultado esperado e o prazo, perguntando à pessoa como ela prefere estruturar a execução",
    },
  },

  // -------------------------------------------------------------------------
  // 16. PRESSÕES DE CARGA (workload_pressures) — NOVO PLAYBOOK 2.0
  // -------------------------------------------------------------------------
  workload_pressures: {
    slug: "workload_pressures",
    driverNamePt: "Pressões de Carga",
    pillarCode: "R_RISK",
    pillarLabelPt: "R · Risco, Saúde e Segurança",
    accentHex: "#EA580C",
    durationLabel: "0:56",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Cena 01 · Novo no Playbook 2.0 · Ritmo Sustentável",
        title: "Quando tudo é urgente, o esgotamento vira rotina",
        highlightStat: "Novo 2.0",
        highlightLabel: "Dimensionamento Realista & Higiene de Reuniões",
        durationSec: 14,
        cameraMotion: "zoom-in",
        narrationPtBr:
          "Olá! Seja muito bem-vindo ao driver Pressões de Carga. Sobrecarga crônica, agendas lotadas de reuniões e prazos desconectados da capacidade real estão entre os principais gatilhos de afastamento por saúde mental no Brasil hoje.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Ciência",
        kicker: "Cena 02 · Evidências de Bennett & Oxford",
        title: "Higiene de reuniões, blocos de foco e priorização honesta",
        highlightStat: "Bennett 2021",
        highlightLabel: "Reuniões mais curtas e intencionais reduzem fadiga",
        durationSec: 16,
        cameraMotion: "pan-right",
        narrationPtBr:
          "Pesquisas como as de Andrew Bennett em 2021 e a revisão do Playbook 2.0 provam que reduzir reuniões desnecessárias, proteger blocos de foco profundo e calibrar metas conforme a capacidade real diminui drasticamente a fadiga mental sem sacrificar resultados.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Como Aprender",
        kicker: "Cena 03 · 4 Estações Práticas",
        title: "Recupere clareza e ritmo com ferramentas práticas",
        highlightStat: "4 estações",
        highlightLabel: "Práticas · Assistente · Quiz · Roteiro PDF",
        durationSec: 14,
        cameraMotion: "zoom-out",
        narrationPtBr:
          "Nas quatro estações abaixo, você encontra práticas de calibração de carga, conversa com o assistente para renegociar prioridades com dados, consolida a ciência no quiz e flashcards e gera um plano de ritmo sustentável em PDF.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Ação NR-1",
        kicker: "Cena 04 · Alavanca Central do GRO/PGR",
        title: "Dimensionar carga com realismo protege pessoas e entregas",
        highlightStat: "NR-1 · GRO",
        highlightLabel: "Controle direto do principal risco psicossocial",
        durationSec: 12,
        cameraMotion: "pan-left",
        narrationPtBr:
          "Na gestão preventiva da NR-1, revisar carga e ritmo é uma das intervenções de maior retorno humano e operacional. Escolha uma estação abaixo e comece a liberar espaço para o que realmente importa.",
      },
    ],
    scientificAnchors: [
      {
        authors: "Bennett et al. (2021) · Journal of Applied Psychology",
        focusPt: "Fadiga de videoconferências e reuniões excessivas cai drasticamente com encontros mais curtos e pausas.",
        scopeLabel: "Equipe",
      },
      {
        authors: "Work Wellbeing Playbook 2.0 · Workload Pressures",
        focusPt: "Dimensionamento realista de equipe, higiene de reuniões, blocos de foco e revisão explícita de prioridades.",
        scopeLabel: "Organizacional",
      },
    ],
    personaTips: {
      geral: "Toda nova prioridade precisa responder a uma pergunta honesta: o que sai da fila ou muda de prazo para abrir espaço?",
      lideranca: "Faça uma auditoria mensal de reuniões recorrentes: cancele ou transforme em atualização assíncrona tudo o que não exige decisão conjunta.",
      rh_sesmt: "Cruze indicadores de sobrecarga percebida com horas extras, vacâncias não preenchidas e retrabalho no GRO/PGR.",
      cipa: "Mapeie períodos críticos de pico operacional e proponha reforço temporário ou redistribuição preventiva de tarefas.",
      equipe: "Bloqueie janelas diárias de foco profundo no calendário e comunique sua capacidade real antes do prazo estourar.",
    },
    quickRecall: {
      keyPoints: [
        "Sobrecarga crônica nasce quando novas metas se acumulam sem retirada de tarefas ou reforço de recursos.",
        "Higiene de reuniões (encontros menores, pauta clara, dias sem reunião) reduz fadiga cognitiva (Bennett et al., 2021).",
        "Calibração transparente de carga é uma das medidas mais efetivas no PGR da NR-1.",
      ],
      question: "Qual prática reduz diretamente a sobrecarga cognitiva e a fadiga semanal segundo o Playbook 2.0?",
      options: [
        "Adicionar mais reuniões de status para acompanhar entregas atrasadas",
        "Praticar higiene de reuniões, proteger blocos de foco e explicitar o que sai da fila quando entra nova urgência",
        "Transferir o planejamento de prioridades apenas para o fim do mês",
      ],
      correctIndex: 1,
      feedback: "Exato! Higiene de reuniões e priorização realista devolvem foco, qualidade e fôlego à equipe.",
    },
    synergies: [
      {
        slug: "stress",
        namePt: "Estresse & Carga",
        reasonPt: "Calibrar volume e ritmo de demandas ataca a principal origem do estresse ocupacional crônico.",
      },
      {
        slug: "management",
        namePt: "Gestão & Liderança",
        reasonPt: "Lideranças alinhadas em priorização impedem que urgências concorrentes sobrecarreguem o time.",
      },
    ],
    woopPlaceholder: {
      trigger: "Na próxima revisão da agenda semanal do time",
      action: "Encurtar reuniões de 60 para 45 minutos e reservar um período fixo sem reuniões para trabalho focado",
    },
  },
};

export function resolveDriverWelcomeSlug(rawSlug?: string): string {
  if (!rawSlug) return "management";
  const normalized = DRIVER_REEL_SLUG_ALIASES[rawSlug] ?? rawSlug.replace(/-/g, "_");
  return DRIVER_WELCOME_REELS[normalized] ? normalized : "management";
}

export function getDriverWelcomeReel(rawSlug?: string): DriverWelcomeReelConfig {
  return DRIVER_WELCOME_REELS[resolveDriverWelcomeSlug(rawSlug)];
}

export function getDriverWelcomeScene(
  rawSlug: string | undefined,
  sceneId: string | undefined,
): { reel: DriverWelcomeReelConfig; scene: DriverWelcomeScene } | null {
  if (!rawSlug || !sceneId) return null;
  const normalized = DRIVER_REEL_SLUG_ALIASES[rawSlug] ?? rawSlug.replace(/-/g, "_");
  const reel = DRIVER_WELCOME_REELS[normalized];
  if (!reel) return null;
  const scene = reel.scenes.find((s) => s.id === sceneId);
  if (!scene) return null;
  return { reel, scene };
}
