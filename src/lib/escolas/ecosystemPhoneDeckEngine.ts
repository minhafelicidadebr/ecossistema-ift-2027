/**
 * Motor puro do Carrossel 3D Coverflow em Smartphones Brancos do Ecossistema Escolar (`/escolas`).
 * Sem imports de imagem/DOM para permitir execução determinística em `node:test`.
 */

export type EcosystemTrackId = "adolescentes" | "educadores" | "apps";

export type EcosystemPhoneImageKey =
  | "mod1"
  | "mod2"
  | "mod3"
  | "mod4"
  | "mod5"
  | "eixo1"
  | "eixo2"
  | "eixo3"
  | "eixo4"
  | "eixo5"
  | "eixo6"
  | "eixo7"
  | "appMinhaFelicidade"
  | "appEstudioEducador"
  | "appObservatorioNr1"
  | "appProvinhaAlegria";

export interface EcosystemPhoneDeepDive {
  painTitle: string;
  painDescription: string;
  shiftTitle: string;
  shiftDescription: string;
  neuroMechanismTitle: string;
  neuroMechanismBody: string;
  brainFocus: string;
  classroomTransfer: string;
  metricHighlight: string;
  metricLabel: string;
  citations: readonly string[];
  deliverables: readonly string[];
  exploreRoute: {
    to: string;
    label: string;
  };
  pilotContext: string;
}

export interface EcosystemPhoneItem {
  id: string;
  trackId: EcosystemTrackId;
  orderLabel: string;
  kicker: string;
  title: string;
  hook: string;
  principles: readonly [string, string, string];
  ctaLabel: string;
  accentHex: string;
  accentSoftBg: string;
  imageKey: EcosystemPhoneImageKey;
  imageAlt: string;
  imagePosition?: string;
  deepDive: EcosystemPhoneDeepDive;
}

export interface EcosystemTrackMeta {
  id: EcosystemTrackId;
  label: string;
  shortLabel: string;
  countLabel: string;
  audience: string;
  description: string;
  accentHex: string;
}

export interface CoverflowSlotMetrics {
  offset: number;
  visible: boolean;
  isCenter: boolean;
  interactive: boolean;
  translateXPercent: number;
  translateYPercent: number;
  translateZPx: number;
  rotateYDeg: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

export const ECOSYSTEM_TRACKS: readonly EcosystemTrackMeta[] = [
  {
    id: "adolescentes",
    label: "Adolescentes · 5 Módulos",
    shortLabel: "5 Módulos · Alunos",
    countLabel: "5 módulos",
    audience: "Estudantes do Ensino Fundamental II e Médio",
    description:
      "Jornada gamificada em Ciência do Bem-Estar: da desconstrução do Miswanting à consolidação de hábitos científicos com a Provinha da Alegria.",
    accentHex: "#0B6E75",
  },
  {
    id: "educadores",
    label: "Educadores · 7 Módulos Formativos",
    shortLabel: "7 Módulos · Educadores",
    countLabel: "7 módulos formativos",
    audience: "Professores, coordenação pedagógica e colaboradores",
    description:
      "Os 7 módulos formativos oficiais de Ciência da Felicidade: Florescimento, Sustentabilidade, Progresso Socioeconômico, Educação, Direitos, Trabalho e Relatório Mundial.",
    accentHex: "#D71765",
  },
  {
    id: "apps",
    label: "Apps & Governança · 4 Soluções",
    shortLabel: "4 Apps · Gestão",
    countLabel: "4 soluções",
    audience: "Direção escolar, professores, estudantes e famílias",
    description:
      "Tecnologia educacional brasileira que une prática diária do aluno, Agentes do Estúdio IA treinados em Ciência do Bem-Estar e mensuração 4×4 sob a LGPD Art. 14.",
    accentHex: "#0B6E75",
  },
] as const;

export const ECOSYSTEM_PHONE_ITEMS: readonly EcosystemPhoneItem[] = [
  // =========================================================================
  // TRILHA 1 · CIÊNCIA DO BEM-ESTAR PARA ADOLESCENTES (5 MÓDULOS)
  // =========================================================================
  {
    id: "mod-01-mentiras",
    trackId: "adolescentes",
    orderLabel: "Módulo 01",
    kicker: "Adolescentes",
    title: "As Grandes Mentiras Sobre Ser Feliz",
    hook: "Por que a intuição adolescente erra ao prever o que realmente gera bem-estar duradouro.",
    principles: [
      "Desativa a lente do Miswanting e da comparação",
      "Supera a Falácia G.I. Joe: saber não basta, é preciso agir",
      "Aplica a Fórmula 50-40-10 com 40% treináveis",
    ],
    ctaLabel: "Explorar Módulo 01",
    accentHex: "#0B6E75",
    accentSoftBg: "#E6F6F7",
    imageKey: "mod1",
    imageAlt: "Estudantes adolescentes sorrindo em roda de diálogo luminosa na sala de aula",
    imagePosition: "50% 62%",
    deepDive: {
      painTitle: "A armadilha invisível da geração conectada",
      painDescription:
        "Jovens perseguem notas perfeitas, validação em redes e consumo acreditando que isso trará paz — e colhem exaustão, ansiedade e frustração crônica.",
      shiftTitle: "Clima de clareza científica desde a 1ª semana",
      shiftDescription:
        "Ao testar os próprios vieses no Museu de Ilusões (MindLab), o adolescente abandona a autocrítica tóxica e reconhece o que realmente sustenta sua energia emocional.",
      neuroMechanismTitle: "Conflito Cognitivo Construtivo & Erro de Previsão",
      neuroMechanismBody:
        "A neurociência da aprendizagem demonstra que crenças intuitivas só se reorganizam quando o cérebro vivencia um erro de previsão em ambiente seguro. As atividades experienciais desmontam a previsão afetiva distorcida (affective forecasting) sem tom moralista.",
      brainFocus: "Córtex pré-frontal ventromedial e sistema dopaminérgico de recompensa",
      classroomTransfer:
        "Estudantes passam a nomear gatilhos de comparação social e iniciam a prática semanal de Savoring e Gratidão sem celular.",
      metricHighlight: "40%",
      metricLabel: "da variação do bem-estar pode ser treinada por ações intencionais (Lyubomirsky)",
      citations: [
        "Gilbert & Wilson (2007) — Affective Forecasting & Miswanting",
        "Lyubomirsky, Sheldon & Schkade (2005) — Arquitetura do Bem-Estar Sustentável",
        "Santos / Yale Science of Well-Being — Transferência para juventude",
      ],
      deliverables: [
        "7 aulas curtas narradas + Museu de Ilusões (MindLab)",
        "Desafio Rewirement de 7 dias com registro gamificado",
        "Provinha da Alegria com Diplominha de prestígio em PDF",
      ],
      exploreRoute: {
        to: "/ciencia-do-bem-estar/modulo/mentiras",
        label: "Experimentar Módulo 01 aberto",
      },
      pilotContext:
        "Interesse a partir do Módulo 01 (As Grandes Mentiras Sobre Ser Feliz) — Piloto 2027 para Adolescentes e Comunidade Escolar",
    },
  },
  {
    id: "mod-02-expectativas",
    trackId: "adolescentes",
    orderLabel: "Módulo 02",
    kicker: "Adolescentes",
    title: "O Bug das Expectativas",
    hook: "Como a adaptação hedônica e o feed infinito sequestram a satisfação no cotidiano escolar.",
    principles: [
      "Identifica a Esteira Hedônica em escolhas diárias",
      "Recalibra pontos de referência frente às redes sociais",
      "Treina pausas de reset para renovar o prazer de aprender",
    ],
    ctaLabel: "Explorar Módulo 02",
    accentHex: "#D97706",
    accentSoftBg: "#FEF3C7",
    imageKey: "mod2",
    imageAlt: "Adolescentes refletindo sobre expectativas e equilíbrio emocional em ambiente escolar iluminado",
    deepDive: {
      painTitle: "Tédio constante mesmo cercado de estímulos",
      painDescription:
        "Quanto maior a exposição a estímulos hiper-rápidos e comparações irreais, menor a paciência para aulas, vínculos reais e conquistas graduais.",
      shiftTitle: "Autonomia diante da comparação social",
      shiftDescription:
        "O aluno aprende mecanismos concretos para interromper a comparação ascendente, reduzir a fadiga de tela e recuperar o entusiasmo por metas reais.",
      neuroMechanismTitle: "Dessensibilização Hedônica & Recalibração de Referência",
      neuroMechanismBody:
        "O cérebro humano evoluiu para se acostumar rápido a ganhos repetitivos (adaptação hedônica). Quando o jovem compreende esse mecanismo biológico, troca culpa por estratégia: usa interrupções conscientes e diversidade de experiências para reativar a sensibilidade ao positivo.",
      brainFocus: "Circuitos de habituação sensorial e regulação da amígdala",
      classroomTransfer:
        "Redução de comparação destrutiva entre pares e aumento de disposição para tarefas de médio prazo.",
      metricHighlight: "75%",
      metricLabel: "das palavras ditas por jovens sobre a escola hoje são negativas — revertê-las exige método (Yale CEI)",
      citations: [
        "Brickman & Campbell (1971) — Adaptação Hedônica",
        "Festinger (1954) & Vogel et al. (2014) — Comparação Social em Redes",
        "Yale Center for Emotional Intelligence — Pesquisa com 22.000 estudantes",
      ],
      deliverables: [
        "Simulador interativo da Esteira Hedônica",
        "Protocolo prático de Reset de Expectativas e higiene digital",
        "Guia rápido para roda de conversa com o professor",
      ],
      exploreRoute: {
        to: "/ciencia-do-bem-estar/modulo/expectativas",
        label: "Conhecer Módulo 02 na plataforma",
      },
      pilotContext:
        "Interesse a partir do Módulo 02 (O Bug das Expectativas) — Combate à comparação social e desengajamento no Piloto 2027",
    },
  },
  {
    id: "mod-03-rewirements",
    trackId: "adolescentes",
    orderLabel: "Módulo 03",
    kicker: "Adolescentes",
    title: "O Que Realmente Funciona",
    hook: "Os 6 Rewirements validados pela ciência que elevam energia, vínculos e rendimento.",
    principles: [
      "Sono, movimento e gentileza como combustível cerebral",
      "Conexões sociais reais no pátio e na família",
      "Gratidão ativa e Savoring traduzidos em rotina",
    ],
    ctaLabel: "Explorar Módulo 03",
    accentHex: "#15803D",
    accentSoftBg: "#DCFCE7",
    imageKey: "mod3",
    imageAlt: "Jovens praticando hábitos saudáveis, conexão social e gratidão em jardim escolar ao sol",
    deepDive: {
      painTitle: "Adolescentes sem ferramentas práticas de autorregulação",
      painDescription:
        "Falar sobre saúde mental sem entregar hábitos simples e executáveis gera sensação de impotência tanto nos alunos quanto nos educadores.",
      shiftTitle: "Pequenas ações de 5 minutos que transformam o clima da turma",
      shiftDescription:
        "Os 6 Rewirements transformam ciência de ponta em desafios concretos de gentileza, sono restaurador, movimento e escuta genuína entre colegas e famílias.",
      neuroMechanismTitle: "Neuroplasticidade Dependente de Uso & Contágio Emocional",
      neuroMechanismBody:
        "Atos intencionais de conexão social e gratidão ativam ocitocina, serotonina e a teoria Broaden-and-Build de Barbara Fredrickson: emoções positivas ampliam o repertório cognitivo e facilitam memória, criatividade e resolução de problemas.",
      brainFocus: "Sistema de recompensa pró-social, hipocampo e tônus vagal",
      classroomTransfer:
        "Aumento palpável de cooperação, acolhimento entre colegas e disposição física nas primeiras aulas da manhã.",
      metricHighlight: "3:1",
      metricLabel: "razão de positividade associada ao florescimento e resiliência escolar (Fredrickson)",
      citations: [
        "Fredrickson (2001/2013) — Broaden-and-Build Theory of Positive Emotions",
        "Waldinger & Schulz (Harvard Study of Adult Development, +85 anos)",
        "Emmons & McCullough (2003) — Intervenções Experimentais de Gratidão",
      ],
      deliverables: [
        "Mapa interativo dos 6 Rewirements com trilha de 7 dias",
        "Missões colaborativas envolvendo colegas, escola e família",
        "Registro de evolução pessoal sem exposição individual ao gestor",
      ],
      exploreRoute: {
        to: "/ciencia-do-bem-estar/modulo/rewirements",
        label: "Conhecer Módulo 03 na plataforma",
      },
      pilotContext:
        "Interesse a partir do Módulo 03 (Os 6 Rewirements) — Implantação de hábitos científicos de bem-estar no Piloto 2027",
    },
  },
  {
    id: "mod-04-hacks",
    trackId: "adolescentes",
    orderLabel: "Módulo 04",
    kicker: "Adolescentes",
    title: "Hackeando o Cérebro",
    hook: "Estratégias neurocientíficas para domar a distração, reduzir ansiedade e entrar em Flow.",
    principles: [
      "Desativa o piloto automático do Mind-Wandering",
      "Respiração e foco atencional antes de provas",
      "Arquitetura do estado de Flow nos estudos",
    ],
    ctaLabel: "Explorar Módulo 04",
    accentHex: "#2563EB",
    accentSoftBg: "#DBEAFE",
    imageKey: "mod4",
    imageAlt: "Estudante focado em estado de Flow com caderno e luz natural dourada em biblioteca escolar",
    deepDive: {
      painTitle: "Mentes fragmentadas por notificações e ansiedade de prova",
      painDescription:
        "A rede de modo padrão (DMN) hiperativa prende o estudante em ruminação sobre o passado e medo do futuro — derrubando foco e desempenho acadêmico.",
      shiftTitle: "Atenção treinada e calma ativa dentro da sala",
      shiftDescription:
        "Com protocolos de 2 a 5 minutos de foco e equilíbrio desafio-habilidade, o aluno aprende a sair do modo pânico e entrar em concentração profunda.",
      neuroMechanismTitle: "Modulação da Rede de Modo Padrão (DMN) & Estado de Flow",
      neuroMechanismBody:
        "Estudos de Killingsworth & Gilbert (Harvard) mostram que passamos 47% do tempo com a mente vagando — o que correlaciona diretamente com menor bem-estar. Treinar atenção plena e micro-metas de Flow reduz ruído da DMN e fortalece a rede executiva central.",
      brainFocus: "Rede Executiva Central (CEN) vs. Rede de Modo Padrão (DMN)",
      classroomTransfer:
        "Protocolo de 3 minutos de foco que qualquer professor pode usar antes de avaliações ou projetos complexos.",
      metricHighlight: "47%",
      metricLabel: "do tempo acordado a mente vaga — treinar atenção recupera foco e calma (Harvard)",
      citations: [
        "Killingsworth & Gilbert (2010, Science) — A Wandering Mind Is an Unhappy Mind",
        "Csikszentmihalyi (1990) — Flow: The Psychology of Optimal Experience",
        "Durlak et al. (2011, Child Development) — +11 pontos percentis em desempenho acadêmico",
      ],
      deliverables: [
        "Radar da Atenção + práticas guiadas de 3 minutos",
        "Oficina prática de Flow aplicada à rotina de estudos",
        "Estratégias anti-ruminação antes de provas e apresentações",
      ],
      exploreRoute: {
        to: "/ciencia-do-bem-estar/modulo/hacks",
        label: "Conhecer Módulo 04 na plataforma",
      },
      pilotContext:
        "Interesse a partir do Módulo 04 (Hackeando o Cérebro — Foco e Flow) — Redução de ansiedade de prova no Piloto 2027",
    },
  },
  {
    id: "mod-05-habitos",
    trackId: "adolescentes",
    orderLabel: "Módulo 05",
    kicker: "Ciência do Bem-Estar · Jovens",
    title: "Virando o Jogo da Vida Real",
    hook: "Do conhecimento à ação permanente com o método WOOP, metas reais e resiliência.",
    principles: [
      "Aplica o método WOOP (Desejo, Resultado, Obstáculo, Plano)",
      "Constrói um ecossistema pessoal de hábitos duradouros",
      "Celebra a conquista com Provinha da Alegria e família",
    ],
    ctaLabel: "Explorar Módulo 05",
    accentHex: "#D71765",
    accentSoftBg: "#FCE7F3",
    imageKey: "mod5",
    imageAlt: "Estudante brasileira escrevendo plano de metas WOOP em pátio ensolarado com amigos ao fundo",
    imagePosition: "50% 56%",
    deepDive: {
      painTitle: "Projetos inspiradores que perdem força em duas semanas",
      painDescription:
        "Palestras isoladas motivam por um dia, mas sem engenharia de ambiente e plano para obstáculos reais, os antigos hábitos retornam rapidamente.",
      shiftTitle: "Autonomia real que permanece após o término das 5 semanas",
      shiftDescription:
        "Os estudantes fecham o ciclo criando seu próprio protocolo WOOP de resiliência, validando o aprendizado na Provinha da Alegria e celebrando com a família.",
      neuroMechanismTitle: "Intenções de Implementação (Se–Então) & Consolidação de Hábito",
      neuroMechanismBody:
        "O contraste mental do método WOOP (Gabriele Oettingen) cria pontes automáticas no córtex pré-frontal: quando o obstáculo aparece, o cérebro já possui uma resposta pronta ('Se X acontecer, então farei Y'), multiplicando a taxa de execução real.",
      brainFocus: "Estriado dorsal (automatização de hábitos) e planejamento executivo",
      classroomTransfer:
        "Estudantes entregam um projeto pessoal de florescimento e encerram o piloto com rito de celebração e reconhecimento comunitário.",
      metricHighlight: "2×",
      metricLabel: "maior taxa de cumprimento de metas com Contraste Mental + Plano Se–Então (Oettingen)",
      citations: [
        "Oettingen (2014) — Rethinking Positive Thinking & Método WOOP",
        "Gollwitzer (1999) — Implementation Intentions",
        "Instituto Felicidade para Todos — Provinha da Alegria & Clube de Experiências",
      ],
      deliverables: [
        "Arquiteto interativo de metas WOOP para estudos e vida",
        "Provinha da Alegria 2.0 + Diplominha em alta definição",
        "Roleta de Impacto com benefícios para aluno, família e escola",
      ],
      exploreRoute: {
        to: "/ciencia-do-bem-estar/modulo/habitos",
        label: "Conhecer Módulo 05 na plataforma",
      },
      pilotContext:
        "Interesse a partir do Módulo 05 (Virando o Jogo — WOOP & Hábitos) — Fechamento com impacto duradouro no Piloto 2027",
    },
  },

  // =========================================================================
  // TRILHA 2 · FORMAÇÃO EM CIÊNCIA DA FELICIDADE (7 MÓDULOS FORMATIVOS OFICIAIS)
  // =========================================================================
  {
    id: "eixo-01-florescimento",
    trackId: "educadores",
    orderLabel: "Módulo Formativo 01",
    kicker: "Ciência da Felicidade",
    title: "A Ciência da Felicidade como Ferramenta do Florescimento Humano",
    hook: "Fundamentos históricos, métodos científicos e as dimensões do bem-estar nos modelos PERMA+V e SPIRE.",
    principles: [
      "Domina os frameworks PERMA+V e SPIRE com rigor",
      "Conecta neurociência afetiva à prática docente diária",
      "Integra evidências de Harvard sobre vínculos protetores",
    ],
    ctaLabel: "Explorar Módulo Formativo 01",
    accentHex: "#0B6E75",
    accentSoftBg: "#E6F6F7",
    imageKey: "eixo1",
    imageAlt: "Educadores e lideranças em círculo luminoso de formação em Ciência da Felicidade",
    deepDive: {
      painTitle: "Bem-estar tratado como discurso superficial ou autoajuda",
      painDescription:
        "Sem fundamentação científica clara, projetos socioemocionais encontram resistência pedagógica e não se conectam ao projeto político-pedagógico da escola.",
      shiftTitle: "Equipe docente falando a mesma língua científica do bem-estar",
      shiftDescription:
        "Professores e coordenadores passam a dominar os pilares de florescimento humano e aplicam micro-rituais com segurança, leveza e credibilidade acadêmica.",
      neuroMechanismTitle: "Aprendizagem Transformadora & Co-Regulação Emocional",
      neuroMechanismBody:
        "Educadores emocionalmente regulados atuam como âncoras neurobiológicas para a turma via neurônios-espelho e co-regulação autonômica. Cuidar primeiro da clareza do docente multiplica o impacto sobre centenas de alunos.",
      brainFocus: "Sistemas de co-regulação social, ínsula anterior e neuroplasticidade adulta",
      classroomTransfer:
        "Vocabulário comum PERMA+V nas reuniões pedagógicas, conselhos de classe e acolhimento de famílias.",
      metricHighlight: "85+ anos",
      metricLabel: "de evidência longitudinal de Harvard provando que vínculos saudáveis são o maior preditor de longevidade e bem-estar",
      citations: [
        "Seligman (2011) — Flourish & Modelo PERMA+V",
        "Ben-Shahar — Modelo SPIRE de Bem-Estar Integral",
        "Waldinger & Schulz — Harvard Study of Adult Development",
      ],
      deliverables: [
        "5 aulas completas com 10 dinâmicas ativas no Módulo Formativo 01",
        "Diagnóstico pessoal PERMA+V para educadores",
        "Certificação institucional pelo Instituto Felicidade para Todos",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-1",
        label: "Abrir Módulo Formativo 01",
      },
      pilotContext:
        "Interesse a partir do Módulo Formativo 01 (A Ciência da Felicidade como Ferramenta do Florescimento Humano) — Piloto 2027",
    },
  },
  {
    id: "eixo-02-sustentabilidade",
    trackId: "educadores",
    orderLabel: "Módulo Formativo 02",
    kicker: "Ciência da Felicidade",
    title: "A Ciência da Felicidade como Vetor do Desenvolvimento Sustentável",
    hook: "Correlações entre bem-estar humano, os 17 ODS da ONU, biofilia e indicadores Além do PIB.",
    principles: [
      "Aplica a Prescrição Verde para reduzir cortisol docente",
      "Integra biofilia e ODS 3, 4 e 16 a projetos escolares",
      "Constrói visão sistêmica de prosperidade Além do PIB",
    ],
    ctaLabel: "Explorar Módulo Formativo 02",
    accentHex: "#15803D",
    accentSoftBg: "#DCFCE7",
    imageKey: "eixo2",
    imageAlt: "Ambiente escolar com integração biofílica, luz natural e educação sustentável",
    deepDive: {
      painTitle: "Rotina escolar confinada, acelerada e desconectada do ambiente",
      painDescription:
        "Ambientes fechados e jornadas sem respiro elevam fadiga mental, irritabilidade e perda de criatividade em professores e estudantes.",
      shiftTitle: "Escola viva, biofílica e conectada ao futuro sustentável",
      shiftDescription:
        "A escola transforma pátios, pausas e projetos interdisciplinares em espaços restauradores de atenção, conectando bem-estar humano e cuidado planetário.",
      neuroMechanismTitle: "Teoria da Restauração da Atenção (ART) & Biofilia",
      neuroMechanismBody:
        "A exposição intencional a elementos naturais reduz o cortisol salivar em cerca de 20 minutos e restaura a atenção dirigida exaurida por telas e sobrecarga cognitiva (Kaplan & Kaplan; Hunter et al.).",
      brainFocus: "Restauração da atenção dirigida e redução da resposta de estresse HPA",
      classroomTransfer:
        "Criação de micro-pausas verdes para a equipe e projetos interdisciplinares conectando ecologia e saúde emocional.",
      metricHighlight: "20 min",
      metricLabel: "de contato intencional com natureza já reduzem significativamente marcadores de cortisol (Frontiers in Psychology)",
      citations: [
        "Hunter, Gillespie & Chen (2019) — Nature Pill & Redução de Cortisol",
        "Kaplan & Kaplan (1989) — Attention Restoration Theory",
        "Agenda ONU ODS 3 (Saúde e Bem-Estar) e ODS 4 (Educação de Qualidade)",
      ],
      deliverables: [
        "Protocolo de Prescrição Verde semanal para educadores",
        "Roteiros de projetos escolares interdisciplinares (ODS 3, 4 e 16)",
        "Laboratório de indicadores Além do PIB aplicados à comunidade",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-2",
        label: "Abrir Módulo Formativo 02",
      },
      pilotContext:
        "Interesse a partir do Módulo Formativo 02 (A Ciência da Felicidade como Vetor do Desenvolvimento Sustentável) — Piloto 2027",
    },
  },
  {
    id: "eixo-03-progresso-flow",
    trackId: "educadores",
    orderLabel: "Módulo Formativo 03",
    kicker: "Ciência da Felicidade",
    title: "A Ciência da Felicidade e o Progresso Socioeconômico",
    hook: "Evidências sobre como a felicidade amplifica performance, Flow, Capital Psicológico HERO e inovação.",
    principles: [
      "Ativa Esperança, Eficácia, Resiliência e Otimismo (HERO)",
      "Constrói Segurança Psicológica na sala dos professores",
      "Desenha rituais de Flow para gestão e coordenação",
    ],
    ctaLabel: "Explorar Módulo Formativo 03",
    accentHex: "#D97706",
    accentSoftBg: "#FEF3C7",
    imageKey: "eixo3",
    imageAlt: "Equipe pedagógica em diálogo construtivo de liderança e segurança psicológica",
    deepDive: {
      painTitle: "Reuniões tensas, medo de errar e desgaste entre gestão e docentes",
      painDescription:
        "Sem segurança psicológica, boas ideias são silenciadas, conflitos se acumulam nos bastidores e a inovação pedagógica trava.",
      shiftTitle: "Cultura de confiança, protagonismo e excelência sustentável",
      shiftDescription:
        "Coordenação e docentes adotam rituais simples de feedback construtivo, clareza de propósito e fortalecimento do Capital Psicológico (HERO).",
      neuroMechanismTitle: "Segurança Psicológica & Desbloqueio do Córtex Pré-Frontal",
      neuroMechanismBody:
        "Pesquisas de Amy Edmondson (Harvard) e do Projeto Aristóteles (Google) comprovam que segurança psicológica é o fator nº 1 de equipes eficazes: quando o cérebro não está em modo de defesa social, libera energia total para criatividade e colaboração.",
      brainFocus: "Redução de ameaça social (amígdala) e ativação de cognição criativa",
      classroomTransfer:
        "Reuniões pedagógicas mais objetivas, menor rotatividade docente e maior engajamento nos projetos da escola.",
      metricHighlight: "Fator #1",
      metricLabel: "Segurança Psicológica identificada como principal preditor de equipes de alta performance",
      citations: [
        "Edmondson (1999/2018) — The Fearless Organization (Harvard)",
        "Luthans, Youssef & Avolio — Psychological Capital (PsyCap HERO)",
        "De Neve & Ward (Oxford Wellbeing Research Centre) — Bem-estar e Produtividade",
      ],
      deliverables: [
        "Diagnóstico de Capital Psicológico (HERO) para a equipe",
        "Guia de rituais de Segurança Psicológica para reuniões docentes",
        "Simulador de decisões estratégicas em liderança escolar positiva",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-3",
        label: "Abrir Módulo Formativo 03",
      },
      pilotContext:
        "Interesse a partir do Módulo Formativo 03 (A Ciência da Felicidade e o Progresso Socioeconômico) — Piloto 2027",
    },
  },
  {
    id: "eixo-04-educacao-positiva",
    trackId: "educadores",
    orderLabel: "Módulo Formativo 04",
    kicker: "Ciência da Felicidade",
    title: "Educação para a Felicidade",
    hook: "Integração da Ciência da Felicidade nos sistemas educacionais: Geelong Grammar, CASEL, MindUP e 24 Forças VIA.",
    principles: [
      "Integra as 24 Forças de Caráter VIA à sala de aula",
      "Aplica diretrizes CASEL e Geelong Grammar à BNCC",
      "Fomenta Mentalidade de Crescimento sem sobrecarga",
    ],
    ctaLabel: "Explorar Módulo Formativo 04",
    accentHex: "#2D7A18",
    accentSoftBg: "#ECFDF5",
    imageKey: "eixo4",
    imageAlt: "Professora brasileira orientando adolescentes em atividade de Educação Positiva com notas coloridas",
    imagePosition: "50% 56%",
    deepDive: {
      painTitle: "Professores pressionados a 'ensinar socioemocional' sem método pronto",
      painDescription:
        "A BNCC exige competências socioemocionais, mas raramente o docente recebe ferramentas testadas, rápidas e conectadas à aprendizagem acadêmica.",
      shiftTitle: "Educação Positiva incorporada ao cotidiano com prazer e rigor",
      shiftDescription:
        "O educador aprende a reconhecer as forças de caráter de cada estudante, transformar erros em aprendizado (Growth Mindset) e elevar o clima da turma.",
      neuroMechanismTitle: "Aprendizagem Baseada em Forças & Mentalidade de Crescimento",
      neuroMechanismBody:
        "Meta-análise de Durlak et al. (270.034 estudantes) comprova que programas estruturados de aprendizagem socioemocional elevam o desempenho acadêmico em +11 pontos percentis enquanto reduzem sofrimento emocional e conflitos disciplinares.",
      brainFocus: "Circuitos de autoeficácia, dopamina de domínio e plasticidade sináptica",
      classroomTransfer:
        "Dinâmicas aplicáveis em 10 a 15 minutos em qualquer disciplina, do Ensino Fundamental II ao Ensino Médio.",
      metricHighlight: "+11 pts",
      metricLabel: "ganho médio em percentis de desempenho acadêmico com SEL estruturado (Durlak et al.)",
      citations: [
        "Durlak et al. (2011) — Meta-análise CASEL com 270.034 estudantes",
        "Peterson & Seligman (2004) — Classificação das 24 Forças de Caráter VIA",
        "Geelong Grammar School & Carol Dweck — Educação Positiva e Growth Mindset",
      ],
      deliverables: [
        "Kit prático das 24 Forças VIA para sala de aula",
        "Matriz de alinhamento direto às Competências Gerais da BNCC",
        "10 dinâmicas ativas prontas para uso imediato pelos professores",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-4",
        label: "Abrir Módulo Formativo 04",
      },
      pilotContext:
        "Interesse a partir do Módulo Formativo 04 (Educação para a Felicidade) — Piloto 2027",
    },
  },
  {
    id: "eixo-05-direito-humano",
    trackId: "educadores",
    orderLabel: "Módulo Formativo 05",
    kicker: "Ciência da Felicidade",
    title: "Felicidade como Direito Constitucional e Humano",
    hook: "Fundamentos jurídicos e políticos para o reconhecimento da felicidade como direito fundamental.",
    principles: [
      "Conecta dignidade humana, direitos e clima escolar",
      "Estuda marcos globais como FNB e políticas de bem-estar",
      "Fortalece protagonismo cidadão e inclusão na escola",
    ],
    ctaLabel: "Explorar Módulo Formativo 05",
    accentHex: "#0B6E75",
    accentSoftBg: "#EFFCFC",
    imageKey: "eixo5",
    imageAlt: "Representação editorial de cidadania, direitos humanos e educação transformadora no Brasil",
    deepDive: {
      painTitle: "Sentimento de desconexão entre a escola, a ética pública e a comunidade",
      painDescription:
        "Jovens e educadores sentem que a rotina escolar responde apenas a provas, perdendo o senso de pertencimento cívico e propósito coletivo.",
      shiftTitle: "Escola reconhecida como espaço de dignidade, ética e pertencimento",
      shiftDescription:
        "A formação instrumentaliza professores e gestores a ancorar o projeto escolar em direitos humanos, cultura de paz e indicadores modernos de bem-estar comunitário.",
      neuroMechanismTitle: "Propósito Transcendental & Identidade Cívica Positiva",
      neuroMechanismBody:
        "Estudos de Yeager et al. demonstram que estudantes que conectam seus estudos a um propósito além de si mesmos apresentam maior persistência em tarefas difíceis e melhor autorregulação diante de adversidades.",
      brainFocus: "Rede de valoração de significado e empatia cognitiva",
      classroomTransfer:
        "Projetos de cidadania ativa, assembleias estudantis construtivas e fortalecimento da reputação institucional da escola.",
      metricHighlight: "9 domínios",
      metricLabel: "da Felicidade Interna Bruta (FNB) traduzidos em leitura cidadã e governança escolar",
      citations: [
        "ONU Resolução 65/309 — Felicidade: rumo a uma abordagem holística do desenvolvimento",
        "Constituição Federal de 1988 & Direitos Sociais na Educação",
        "Yeager et al. (2014) — Boring but Important: A Self-Transcendent Purpose for Learning",
      ],
      deliverables: [
        "Marcos éticos e legais para projetos de Cultura de Paz na escola",
        "Oficinas de cidadania positiva para o Ensino Médio",
        "Diretrizes de governança participativa envolvendo famílias",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-5",
        label: "Abrir Módulo Formativo 05",
      },
      pilotContext:
        "Interesse a partir do Módulo Formativo 05 (Felicidade como Direito Constitucional e Humano) — Piloto 2027",
    },
  },
  {
    id: "eixo-06-trabalho-nr1",
    trackId: "educadores",
    orderLabel: "Módulo Formativo 06",
    kicker: "NR-1 & Saúde Docente",
    title: "Felicidade no Trabalho e Bem-estar Organizacional",
    hook: "Práticas de bem-estar que previnem burnout, apoiam a NR-1 e transformam culturas escolares.",
    principles: [
      "Prepara a escola para o novo marco da NR-1 (GRO/PGR)",
      "Acesso à base científica com +3.000 artigos em drivers",
      "Previne exaustão e afastamentos na equipe docente",
    ],
    ctaLabel: "Explorar Módulo Formativo 06",
    accentHex: "#BE123C",
    accentSoftBg: "#FFE4E6",
    imageKey: "eixo6",
    imageAlt: "Gestores escolares e professores sorrindo em pausa saudável ao ar livre em terraço arborizado",
    imagePosition: "50% 62%",
    deepDive: {
      painTitle: "Burnout docente e exigência legal da NR-1 batendo à porta",
      painDescription:
        "Educadores relatam sobrecarga e estresse no topo da rotina, enquanto escolas empregadoras passam a responder pela gestão formal de riscos psicossociais (GRO/PGR).",
      shiftTitle: "Proteção real ao educador + segurança jurídica com evidência",
      shiftDescription:
        "A escola transforma uma obrigação regulatória em diferencial cultural: cuida da equipe com método, reduz absenteísmo e documenta ações baseadas em +3.000 estudos científicos.",
      neuroMechanismTitle: "Recuperação Alostática & Gestão de Demandas-Recursos (JD-R)",
      neuroMechanismBody:
        "O modelo Demandas-Recursos no Trabalho (Bakker & Demerouti) demonstra que ampliar autonomia, reconhecimento e suporte social neutraliza o custo neurobiológico do estresse crônico antes que evolua para esgotamento (CID-11).",
      brainFocus: "Redução de carga alostática e preservação de energia executiva docente",
      classroomTransfer:
        "Professores menos exaustos, menor índice de faltas e documentação estruturada de prevenção psicossocial para a direção.",
      metricHighlight: "+3.000",
      metricLabel: "artigos científicos organizados em drivers de bem-estar no trabalho para apoiar sua gestão NR-1",
      citations: [
        "Guia Oficial MTE — Gestão de Riscos Psicossociais na NR-1 (GRO/PGR)",
        "OMS CID-11 (2019) — Reconhecimento ocupacional da Síndrome de Burnout",
        "Yale CEI (6.000+ docentes) & Modelo Job Demands-Resources (Bakker & Demerouti)",
      ],
      deliverables: [
        "Acesso à base científica NR-1 dividida em drivers de bem-estar",
        "Roteiro prático de prevenção psicossocial para equipe escolar",
        "Indicadores agregados para apoiar o plano de ação da direção",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-6",
        label: "Abrir Módulo Formativo 06",
      },
      pilotContext:
        "Interesse a partir do Módulo Formativo 06 (Felicidade no Trabalho e Bem-estar Organizacional + NR-1) — Piloto 2027",
    },
  },
  {
    id: "eixo-07-whr",
    trackId: "educadores",
    orderLabel: "Módulo Formativo 07",
    kicker: "Ciência da Felicidade",
    title: "Relatório Mundial da Felicidade (2012–2026)",
    hook: "14 edições oficiais de Oxford: cuidado, partilha, amizade, confiança social e futuro Além do PIB.",
    principles: [
      "Analisa a série histórica global do WHR (2012–2026)",
      "Aplica o eixo Care, Share & Connect na comunidade",
      "Traduz dados internacionais em decisões locais da escola",
    ],
    ctaLabel: "Explorar Módulo Formativo 07",
    accentHex: "#0369A1",
    accentSoftBg: "#E0F2FE",
    imageKey: "eixo7",
    imageAlt: "Análise colaborativa de dados globais de bem-estar e conexões humanas em comunidade",
    deepDive: {
      painTitle: "Decisões educacionais guiadas por achismos diante de uma crise global",
      painDescription:
        "Sem leitura comparada dos dados internacionais de juventude, a escola subestima o peso do isolamento social e superestima medidas puramente punitivas.",
      shiftTitle: "Gestão escolar orientada por dados globais de classe mundial",
      shiftDescription:
        "Educadores e direção compreendem por que refeições compartilhadas, confiança mútua e atos de generosidade são alavancas estatisticamente gigantes para o bem-estar jovem.",
      neuroMechanismTitle: "Capital Social & Reciprocidade Pró-Social",
      neuroMechanismBody:
        "O World Happiness Report (Oxford / Gallup / ONU) revela que esperar benevolência das pessoas ao redor prediz felicidade mais fortemente do que fatores materiais isolados. Culturas escolares de cuidado mútuo reprogramam a percepção de segurança do cérebro adolescente.",
      brainFocus: "Circuitos de confiança interpessoal e pertencimento grupal",
      classroomTransfer:
        "Ações práticas de convivência (Care, Share, Connect) envolvendo estudantes, professores, funcionários e famílias.",
      metricHighlight: "2012–2026",
      metricLabel: "série científica completa do World Happiness Report traduzida para a prática escolar brasileira",
      citations: [
        "World Happiness Report 2025/2026 — Caring and Sharing (Oxford Wellbeing Research Centre)",
        "Gallup World Poll — Indicadores globais de suporte social e benevolência",
        "Helliwell, Layard, Sachs & De Neve — Economia do Bem-Estar",
      ],
      deliverables: [
        "Curadoria comentada dos achados mais relevantes para escolas",
        "Dinâmica comunitária Care, Share & Connect para a escola piloto",
        "Painel de leitura de tendências para reuniões com famílias",
      ],
      exploreRoute: {
        to: "/ciencia-da-felicidade/eixo-7",
        label: "Abrir Módulo Formativo 07",
      },
      pilotContext:
        "Interesse a partir do Módulo Formativo 07 (Relatório Mundial da Felicidade 2012–2026) — Piloto 2027",
    },
  },

  // =========================================================================
  // TRILHA 3 · APPS & GOVERNANÇA ESCOLAR (4 SOLUÇÕES INTEGRADAS)
  // =========================================================================
  {
    id: "app-minha-felicidade",
    trackId: "apps",
    orderLabel: "Solução 01",
    kicker: "App Estudantil · Gamificado",
    title: "App Minha Felicidade & MindLab",
    hook: "Experiência mobile envolvente que faz o adolescente querer voltar todos os dias.",
    principles: [
      "Funciona em celular, tablet e computador sem instalar nada",
      "Laboratórios interativos, vídeos narrados e missões de 5 min",
      "Clube de Experiências e XP pedagógico positivo",
    ],
    ctaLabel: "Explorar App Estudantil",
    accentHex: "#0B6E75",
    accentSoftBg: "#E6F6F7",
    imageKey: "appMinhaFelicidade",
    imageAlt: "Estudantes engajados utilizando a plataforma interativa Minha Felicidade",
    deepDive: {
      painTitle: "Plataformas escolares com cara de formulário que o jovem abandona",
      painDescription:
        "Conteúdos longos, estáticos e desconectados da linguagem atual perdem a atenção do estudante em menos de 30 segundos.",
      shiftTitle: "Design de classe mundial que compete pela atenção a favor do bem-estar",
      shiftDescription:
        "Com vídeos curtos envolventes, laboratórios experienciais e micro-desafios, o adolescente vivencia a ciência da felicidade com autonomia e prazer genuíno.",
      neuroMechanismTitle: "Ciclo Dopaminérgico Saudável & Feedback Imediato",
      neuroMechanismBody:
        "Ao recompensar micro-avanços reais (reflexão, prática de hábito, empatia) em vez de curtidas vazias, a plataforma redireciona a arquitetura de engajamento digital para hábitos que fortalecem o bem-estar offline.",
      brainFocus: "Circuito de motivação intrínseca e consolidação experiencial",
      classroomTransfer:
        "Alta taxa de adesão voluntária em 5 semanas (2 a 3h/semana), sem exigir infraestrutura especial da escola.",
      metricHighlight: "5 semanas",
      metricLabel: "jornada completa pronta para rodar em celular, tablet ou laboratório escolar",
      citations: [
        "Ryan & Deci — Teoria da Autodeterminação (Autonomia, Competência e Vínculo)",
        "Arquitetura pedagógica validada pelo Instituto Felicidade para Todos",
      ],
      deliverables: [
        "Acesso completo aos 5 Módulos + MindLab + Rewirements",
        "Vídeos de boas-vindas narrados em linguagem jovem",
        "Painel de progresso individual motivacional com XP e selos",
      ],
      exploreRoute: {
        to: "/ciencia-do-bem-estar",
        label: "Abrir jornada do estudante",
      },
      pilotContext:
        "Interesse no App Minha Felicidade & MindLab — Piloto 2027 para turmas de adolescentes",
    },
  },
  {
    id: "app-estudio-educador",
    trackId: "apps",
    orderLabel: "Solução 02",
    kicker: "Agentes de IA · Dados + Pedagogia",
    title: "Estúdio Educador IA & Sra. AlegrIA",
    hook: "Agentes de IA treinados em Ciência do Bem-Estar analisam pesquisas da escola e geram roteiros prontos.",
    principles: [
      "Agentes IA cruzam dados agregados (FIB, PERMA+V, NR-1, VIA)",
      "Gera dinâmicas de 15 min alinhadas às 10 Competências BNCC",
      "Apoia professores e lideranças sem sobrecarga operacional",
    ],
    ctaLabel: "Explorar Estúdio IA",
    accentHex: "#D71765",
    accentSoftBg: "#FCE7F3",
    imageKey: "appEstudioEducador",
    imageAlt: "Educadora sorrindo enquanto prepara aula com o Estúdio Educador IA em sala iluminada",
    deepDive: {
      painTitle: "Professores sobrecarregados e pesquisas escolares que viram relatórios parados na gaveta",
      painDescription:
        "Mesmo quando a escola aplica questionários socioemocionais ou climáticos, falta tempo e inteligência pedagógica para transformar indicadores em dinâmicas práticas na semana seguinte.",
      shiftTitle: "Agentes de IA que lêem o pulso da escola (4×4) e entregam ação em minutos",
      shiftDescription:
        "Os Agentes do Estúdio Educador IA — treinados exclusivamente na ciência do Instituto — interpretam resultados agregados de FIB Escolar, PERMA+V, NR-1 e Forças VIA sob as 4 lentes (O Eu, O Nós, Lideranças e Organização) para criar aulas, dinâmicas e planos de cuidado sob medida.",
      neuroMechanismTitle: "Redução de Carga Cognitiva + Intervenção Orientada por Dados",
      neuroMechanismBody:
        "Ao automatizar o cruzamento de evidências e a curadoria didática em alinhamento com a direção escolar, o professor preserva energia executiva para presença humana, vínculo afetivo e mediação qualificada em sala.",
      brainFocus: "Preservação de recursos executivos, precisão pedagógica e criatividade relacional",
      classroomTransfer:
        "Implementação imediata em Projeto de Vida, Orientação Educacional, reuniões docentes e disciplinas regulares.",
      metricHighlight: "4×4 IA",
      metricLabel: "4 instrumentos científicos × 4 lentes (Eu, Nós, Lideranças, Organização) traduzidos em planos práticos",
      citations: [
        "Base Nacional Comum Curricular (BNCC) — Todas as 10 Competências Gerais",
        "Sweller — Teoria da Carga Cognitiva aplicada à prática docente",
      ],
      deliverables: [
        "Estúdio Educador IA com 3 Agentes treinados em Ciência do Bem-Estar",
        "Tutora científica Sra. AlegrIA integrada às trilhas de alunos e docentes",
        "Roteiros práticos de 15 min calibrados pelos indicadores da própria escola",
      ],
      exploreRoute: {
        to: "/estudio-educador-ia",
        label: "Conhecer Estúdio Educador IA",
      },
      pilotContext:
        "Interesse no Estúdio Educador IA & Agentes 4×4 — Apoio prático aos professores no Piloto 2027",
    },
  },
  {
    id: "app-observatorio-nr1",
    trackId: "apps",
    orderLabel: "Solução 03",
    kicker: "Matriz 4×4 · LGPD Art. 14 & NR-1",
    title: "Observatório 4×4 & NR-1",
    hook: "FIB Escolar, PERMA+V, NR-1 e VIA analisados em 4 lentes sob sigilo k ≥ 5 para a direção.",
    principles: [
      "4 lentes: O Eu, O Nós, As Lideranças e A Organização",
      "Sigilo estatístico k ≥ 5 e consentimento LGPD Art. 14",
      "Relatório de devolutiva + base científica NR-1 (+3.000 artigos)",
    ],
    ctaLabel: "Explorar Governança",
    accentHex: "#0B6E75",
    accentSoftBg: "#EFFCFC",
    imageKey: "appObservatorioNr1",
    imageAlt: "Direção escolar acompanhando painel agregado de clima e bem-estar com privacidade",
    deepDive: {
      painTitle: "Gestão escolar operando no escuro — ou com medo de riscos legais",
      painDescription:
        "Sem indicadores éticos, a direção só descobre crises quando viram evasão, conflito grave ou afastamento docente; e ferramentas amadoras violam a LGPD de menores.",
      shiftTitle: "Visibilidade estratégica 4×4 com blindagem ética e legal",
      shiftDescription:
        "A gestão combina FIB Escolar, PERMA+V, NR-1 e Forças VIA nas 4 dimensões institucionais (O Eu, O Nós, As Lideranças e A Organização), sempre em alinhamento estratégico com a direção escolar e sob proteção k ≥ 5.",
      neuroMechanismTitle: "Decisão Orientada por Evidência & Confiança Institucional",
      neuroMechanismBody:
        "Quando estudantes e professores sabem que suas respostas individuais são estritamente protegidas (anonimato agregado k ≥ 5), a honestidade dos indicadores sobe drasticamente e o clima de confiança escolar se fortalece.",
      brainFocus: "Segurança psicológica sistêmica e governança baseada em evidência",
      classroomTransfer:
        "Devolutiva executiva ao final das 5 semanas para apoiar reuniões de mantenedora, conselho escolar e famílias.",
      metricHighlight: "k ≥ 5",
      metricLabel: "regra estrita de sigilo agregado + consentimento parental digital conforme LGPD Art. 14",
      citations: [
        "Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018, Art. 14)",
        "MTE NR-1 (Portaria 1.419/2024) — Gestão de Riscos Psicossociais",
      ],
      deliverables: [
        "Fluxo digital de consentimento parental (LGPD Art. 14)",
        "Painel agregado por turma com proteção de anonimato k ≥ 5",
        "Reunião executiva de devolutiva com a equipe do Instituto",
      ],
      exploreRoute: {
        to: "/playbook-nr1",
        label: "Explorar Playbook NR-1",
      },
      pilotContext:
        "Interesse no Observatório de Clima, LGPD Art. 14 e Base Científica NR-1 — Piloto 2027",
    },
  },
  {
    id: "app-provinha-alegria",
    trackId: "apps",
    orderLabel: "Solução 04",
    kicker: "Família & Celebração",
    title: "Provinha da Alegria & Roleta",
    hook: "Diplominha de prestígio em tempo real e presentes que conectam aluno, família e professor.",
    principles: [
      "Diplominha ilustrado em alta definição com nome ao vivo",
      "Roleta de Impacto com prêmios para aluno, família e escola",
      "Transforma a escola em palco de celebração comunitária",
    ],
    ctaLabel: "Explorar Celebração",
    accentHex: "#D71765",
    accentSoftBg: "#FCE7F3",
    imageKey: "appProvinhaAlegria",
    imageAlt: "Estudantes brasileiros e professora celebrando com certificado dourado em auditório ensolarado",
    imagePosition: "50% 44%",
    deepDive: {
      painTitle: "Famílias distantes e baixa visibilidade das conquistas socioemocionais",
      painDescription:
        "Muitas escolas fazem esforços reais pelo bem-estar, mas pais e responsáveis raramente veem e celebram essa evolução em casa.",
      shiftTitle: "Orgulho compartilhado que fortalece a reputação da escola",
      shiftDescription:
        "Ao concluir o módulo, o estudante faz a Provinha da Alegria, gera seu Diplominha de prestígio em tempo real e gira a Roleta de Impacto — levando poemas, vouchers e reconhecimento direto para a família e para seus professores.",
      neuroMechanismTitle: "Regra do Pico–Fim & Memória Afetiva Comunitária",
      neuroMechanismBody:
        "Daniel Kahneman demonstrou que o cérebro avalia experiências pelo seu pico emocional e pelo seu desfecho (Peak–End Rule). Encerrar cada ciclo com celebração estética, diploma personalizado e gratidão à família fixa a aprendizagem na memória de longo prazo.",
      brainFocus: "Consolidação de memória episódica positiva e vínculo família-escola",
      classroomTransfer:
        "Aumento espontâneo de engajamento das famílias e fortalecimento da percepção de valor da escola na comunidade.",
      metricHighlight: "5 dimensões",
      metricLabel: "Roleta de Impacto premiando Aluno, Família, Professor, Escola e Sociedade (PERMA)",
      citations: [
        "Kahneman et al. (1993) — Peak–End Rule na Memória Emocional",
        "Seligman — Celebração ativa e capitalização de conquistas positivas",
      ],
      deliverables: [
        "Provinha da Alegria interativa com revisão lúdica por módulo",
        "Diplominha de Participação em PDF de alta resolução (300 DPI)",
        "Cartões-presente ilustrados em PDF para Família e Professor",
      ],
      exploreRoute: {
        to: "/ciencia-do-bem-estar/modulo/mentiras",
        label: "Ver Provinha da Alegria no Módulo 01",
      },
      pilotContext:
        "Interesse na Provinha da Alegria, Diplominha e Engajamento de Famílias — Piloto 2027",
    },
  },
] as const;

export function getItemsByTrack(trackId: EcosystemTrackId): EcosystemPhoneItem[] {
  return ECOSYSTEM_PHONE_ITEMS.filter((item) => item.trackId === trackId);
}

/**
 * Avança ou retrocede circularmente o índice dentro do deck.
 */
export function stepCircularIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (((current + delta) % length) + length) % length;
}

/**
 * Calcula a menor distância circular assinada entre `index` e `activeIndex`.
 * Garante simetria 3D (ex.: item 0 no centro mostra o último item em `-1` à esquerda).
 */
export function normalizeCircularOffset(index: number, activeIndex: number, length: number): number {
  if (length <= 0) return 0;
  let diff = (index - activeIndex) % length;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  // Desempate determinístico para coleções com número par (ex.: 4 itens -> +2 à direita)
  if (length % 2 === 0 && Math.abs(diff) === length / 2) {
    return length / 2;
  }
  return diff;
}

/**
 * Calcula geometria determinística de perspectiva 3D Coverflow para até 5 smartphones visíveis (-2..+2).
 */
export function computeCoverflowSlot(offset: number, compact = false): CoverflowSlotMetrics {
  const abs = Math.abs(offset);
  const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;

  if (abs === 0) {
    return {
      offset: 0,
      visible: true,
      isCenter: true,
      interactive: true,
      translateXPercent: 0,
      translateYPercent: 0,
      translateZPx: 0,
      rotateYDeg: 0,
      scale: 1,
      opacity: 1,
      zIndex: 30,
    };
  }

  if (abs === 1) {
    return {
      offset,
      visible: true,
      isCenter: false,
      interactive: true,
      translateXPercent: sign * (compact ? 76 : 102),
      translateYPercent: 3.5,
      translateZPx: -90,
      rotateYDeg: -sign * (compact ? 14 : 16),
      scale: compact ? 0.84 : 0.86,
      opacity: compact ? 0.72 : 0.9,
      zIndex: 20,
    };
  }

  if (abs === 2) {
    return {
      offset,
      visible: !compact,
      isCenter: false,
      interactive: !compact,
      translateXPercent: sign * 184,
      translateYPercent: 7.5,
      translateZPx: -190,
      rotateYDeg: -sign * 26,
      scale: 0.72,
      opacity: compact ? 0 : 0.56,
      zIndex: 10,
    };
  }

  return {
    offset,
    visible: false,
    isCenter: false,
    interactive: false,
    translateXPercent: sign * 210,
    translateYPercent: 10,
    translateZPx: -260,
    rotateYDeg: -sign * 42,
    scale: 0.62,
    opacity: 0,
    zIndex: 1,
  };
}
