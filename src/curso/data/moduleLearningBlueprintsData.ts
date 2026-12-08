/**
 * Blueprints de Design Instrucional Gráfico (9 Inovações de Aprendizagem)
 * para a aba `01 · Aprender` da Formação 01 (m1-1 a m1-5) + gerador escalável
 * para todas as 7 Formações (35 módulos).
 */

export type LearningDepthLens = "essencial" | "completo" | "cientista";
export type LifeContextLens = "pessoal" | "trabalho" | "educacao";

export interface VisualDiagramNode {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly explanation: string;
  readonly practicalExample: string;
  readonly colorHex: string;
}

export interface MythScienceCard {
  readonly id: string;
  readonly myth: string;
  readonly science: string;
  readonly citation: string;
  readonly petalHex: string;
}

export interface GlossaryItem {
  readonly term: string;
  readonly etymology: string;
  readonly definition: string;
  readonly example: string;
}

export interface MicroExperimentSpec {
  readonly title: string;
  readonly durationSec: number;
  readonly whyItWorks: string;
  readonly steps: readonly [string, string, string];
  readonly promptLabel: string;
  readonly promptPlaceholder: string;
}

export interface InlineQuickCheckSpec {
  readonly question: string;
  readonly options: readonly [string, string, string];
  readonly correctIndex: 0 | 1 | 2;
  readonly feedback: string;
}

export type ConceptCardImageKey =
  | "filosofia"
  | "ted_stage"
  | "psicologia"
  | "perma"
  | "spire"
  | "vinculos"
  | "lab_perma"
  | "observatorio"
  | "educacao"
  | "pesquisa"
  | "florescimento"
  | "natureza"
  | "lideranca";

export type ConceptCardAction =
  | { readonly type: "ted"; readonly tedId: string; readonly label: string }
  | { readonly type: "dynamic"; readonly dynamicId: string; readonly label: string }
  | { readonly type: "diagram_node"; readonly nodeId: string; readonly label: string }
  | { readonly type: "alegria"; readonly prompt: string; readonly label: string };

export interface DepthConceptCard {
  readonly id: string;
  readonly indexLabel: "01" | "02" | "03";
  readonly kicker: string;
  readonly title: string;
  readonly lensCopy: Record<LearningDepthLens, string>;
  readonly imageKey: ConceptCardImageKey;
  readonly petalHex: string;
  readonly cta: ConceptCardAction;
}

export interface ModuleLearningBlueprint {
  readonly moduleId: string;
  readonly diagramKind:
    | "timeline"
    | "pillars_balance"
    | "perma_mandala"
    | "spire_pentagon"
    | "broaden_spiral";
  readonly diagramHeading: string;
  readonly diagramSubheading: string;
  readonly diagramNodes: readonly VisualDiagramNode[];
  readonly depthLenses: Record<
    LearningDepthLens,
    {
      readonly readingTime: string;
      readonly summary: string;
      readonly bullets: readonly string[];
    }
  >;
  readonly conceptCarousel: readonly [DepthConceptCard, DepthConceptCard, DepthConceptCard];
  readonly mythCards: readonly [MythScienceCard, MythScienceCard];
  readonly glossary: readonly GlossaryItem[];
  readonly lifeContexts: Record<
    LifeContextLens,
    {
      readonly headline: string;
      readonly actionNow: string;
      readonly indicator: string;
    }
  >;
  readonly microExperiment: MicroExperimentSpec;
  readonly quickCheck: InlineQuickCheckSpec;
  readonly anchorQuote: {
    readonly quote: string;
    readonly author: string;
    readonly work: string;
  };
}

export const MODULE_LEARNING_BLUEPRINTS: Record<string, ModuleLearningBlueprint> = {
  "m1-1": {
    moduleId: "m1-1",
    diagramKind: "timeline",
    diagramHeading: "Linha do Tempo Viva: 2.400 Anos de Busca pela Felicidade",
    diagramSubheading:
      "Toque em cada marco histórico para ver como a filosofia clássica preparou o terreno para a ciência moderna do florescimento.",
    diagramNodes: [
      {
        id: "aristoteles",
        badge: "350 a.C.",
        title: "Aristóteles",
        subtitle: "Eudaimonia · Virtude em ação",
        explanation:
          "Na 'Ética a Nicômaco', Aristóteles propõe que felicidade não é um estado passivo de prazer, mas o florescimento alcançado ao praticar virtudes e propósito na comunidade.",
        practicalExample:
          "Escolher uma ação coerente com seus valores mesmo quando exige dedicação, em vez de buscar apenas alívio imediato.",
        colorHex: "#FEA917",
      },
      {
        id: "epicuro",
        badge: "300 a.C.",
        title: "Epicuro",
        subtitle: "Ataraxia · Serenidade & Amizade",
        explanation:
          "Defendeu que a boa vida nasce da moderação, da redução de medos desnecessários e do cultivo intencional de amizades verdadeiras no cotidiano.",
        practicalExample:
          "Proteger conversas presenciais sem pressa com amigos e reduzir excessos que geram ansiedade.",
        colorHex: "#00C2CB",
      },
      {
        id: "bentham",
        badge: "1789",
        title: "Jeremy Bentham",
        subtitle: "Utilitarismo · Bem-estar coletivo",
        explanation:
          "Trouxe a felicidades para a esfera das políticas públicas ao propor medir decisões coletivas pela 'maior felicidade para o maior número'.",
        practicalExample:
          "Avaliar um projeto escolar ou corporativo não só pelo custo financeiro, mas pelo impacto no bem-estar de todos.",
        colorHex: "#4EAD2B",
      },
      {
        id: "james",
        badge: "1890",
        title: "William James",
        subtitle: "Hábitos & Atenção Consciente",
        explanation:
          "Pioneiro da psicologia científica, mostrou que nossa experiência de vida é moldada por aquilo a que escolhemos prestar atenção e pelos hábitos repetidos.",
        practicalExample:
          "Começar o dia definindo intencionalmente onde colocar seu foco antes de abrir notificações.",
        colorHex: "#FFBD0C",
      },
      {
        id: "maslow_rogers",
        badge: "1943–1961",
        title: "Maslow & Rogers",
        subtitle: "Psicologia Humanista · Potencial",
        explanation:
          "Abraham Maslow (autorrealização) e Carl Rogers (tendência atualizante) abriram caminho ao estudar pessoas saudáveis em crescimento, não apenas sintomas.",
        practicalExample:
          "Criar ambientes de escuta empática onde estudantes e equipes se sintam seguros para desenvolver talentos.",
        colorHex: "#D71765",
      },
      {
        id: "seligman",
        badge: "1998",
        title: "Martin Seligman",
        subtitle: "Nascimento da Psicologia Positiva",
        explanation:
          "Em seu discurso presidencial na APA, Seligman convocou a psicologia a aplicar método empírico rigoroso ao estudo das forças, virtudes e condições do florescimento.",
        practicalExample:
          "Usar escalas validadas (como PERMA+V) e intervenções testadas em ensaios controlados para promover saúde emocional.",
        colorHex: "#0F766E",
      },
    ],
    depthLenses: {
      essencial: {
        readingTime: "2 min",
        summary:
          "A felicidade atravessou 2.400 anos de reflexão filosófica (de Aristóteles a Maslow) até ganhar método empírico em 1998 com a Psicologia Positiva de Martin Seligman.",
        bullets: [
          "Eudaimonia (Aristóteles): felicidade como vida com virtude, propósito e contribuição.",
          "Virada científica (1998): bem-estar passa a ser medido, testado e ensinado com evidências.",
          "Ciência não exclui dor: integra saúde emocional, sentido e ação prática.",
        ],
      },
      completo: {
        readingTime: "5 min",
        summary:
          "Entender a trajetória histórica evita modismos: a Ciência da Felicidade moderna une a sabedoria filosófica da vida boa ao rigor metodológico da psicologia, neurociência e economia do bem-estar.",
        bullets: [
          "Filosofia Antiga distinguiu prazer passageiro de florescimento duradouro (Eudaimonia e Ataraxia).",
          "Psicologia Humanista (Maslow e Rogers) trouxe o foco ao potencial humano, mas ainda carecia de forte validação empírica em larga escala.",
          "A partir de 1998, Seligman e Csikszentmihalyi estruturam pesquisas longitudinais, meta-análises e protocolos replicáveis.",
        ],
      },
      cientista: {
        readingTime: "4 min · Rigor",
        summary:
          "Epistemologicamente, o campo evoluiu da filosofia normativa (ética das virtudes) para a psicometria e ciência intervencionista, culminando na chamada 'Terceira Onda' da Psicologia Positiva (Lomas et al., 2021), que integra sistemas, cultura e complexidade.",
        bullets: [
          "Referência-âncora: Seligman, M. E. P., & Csikszentmihalyi, M. (2000). Positive Psychology: An Introduction. American Psychologist, 55(1), 5–14.",
          "Evolução de medidas: do hedonismo utilitarista de Bentham a construtos multidimensionais (SWB de Diener + Bem-Estar Psicológico de Ryff + PERMA).",
          "Guardrail PAA: rigor exige evitar reducionismo individualista — bem-estar depende de contextos sociais, institucionais e econômicos.",
        ],
      },
    },
    conceptCarousel: [
      {
        id: "m1-1-c1",
        indexLabel: "01",
        kicker: "Aristóteles · 350 a.C.",
        title: "Eudaimonia",
        lensCopy: {
          essencial:
            "Felicidade como vida com virtude, propósito e contribuição — não apenas euforia passageira, mas florescimento real construído pelas suas escolhas diárias.",
          completo:
            "Na Filosofia Antiga, Aristóteles (Eudaimonia) e Epicuro (Ataraxia) já diferenciavam prazer imediato de florescimento duradouro — plantando a semente ética da ciência contemporânea.",
          cientista:
            "A evolução psicométrica moderna operacionalizou a intuição aristotélica em construtos validados como o Bem-Estar Psicológico de Carol Ryff e os pilares Meaning e Engagement do PERMA.",
        },
        imageKey: "filosofia",
        petalHex: "#FEA917",
        cta: {
          type: "diagram_node",
          nodeId: "aristoteles",
          label: "Ver Aristóteles na Linha do Tempo",
        },
      },
      {
        id: "m1-1-c2",
        indexLabel: "02",
        kicker: "Martin Seligman · APA 1998",
        title: "A Virada Científica",
        lensCopy: {
          essencial:
            "Em 1998, o bem-estar deixou de ser apenas intuição filosófica para ser medido, testado em laboratório e ensinado com evidências científicas replicáveis.",
          completo:
            "A partir do discurso presidencial de Martin Seligman na APA (1998), ao lado de Mihaly Csikszentmihalyi, surgiram pesquisas longitudinais, meta-análises e protocolos aplicados em escolas e empresas.",
          cientista:
            "Referência-âncora: Seligman & Csikszentmihalyi (2000), American Psychologist, 55(1), 5–14 — marco que integrou escalas validadas, ensaios controlados e neurociência do florescimento.",
        },
        imageKey: "ted_stage",
        petalHex: "#00C2CB",
        cta: {
          type: "ted",
          tedId: "TED-001",
          label: "Assistir TED de Martin Seligman aqui",
        },
      },
      {
        id: "m1-1-c3",
        indexLabel: "03",
        kicker: "Zero Positividade Tóxica · Rigor",
        title: "Ciência não exclui dor",
        lensCopy: {
          essencial:
            "Estudar felicidade não significa negar tristeza ou problemas reais — a ciência integra saúde emocional honesta, sentido e ação prática na vida real.",
          completo:
            "A Psicologia Positiva complementa o cuidado clínico sem jamais substituí-lo, reconhecendo vulnerabilidades, contexto social e a coragem emocional diante das adversidades.",
          cientista:
            "Guardrail científico (Terceira Onda · Lomas et al., 2021): bem-estar autêntico evita reducionismo individualista e acolhe emoções difíceis em interação com sistemas sociais e econômicos.",
        },
        imageKey: "psicologia",
        petalHex: "#D71765",
        cta: {
          type: "ted",
          tedId: "TED-016",
          label: "Ver TED de Susan David (Agilidade Emocional)",
        },
      },
    ],
    mythCards: [
      {
        id: "m1-1-myth-1",
        myth: "“Felicidade é um tema puramente subjetivo ou de autoajuda, impossível de medir com ciência.”",
        science:
          "Desde 1998, milhares de estudos revisados por pares, neuroimagem e pesquisas longitudinais (como Harvard e World Happiness Report) medem indicadores confiáveis de bem-estar subjetivo e eudaimônico.",
        citation: "Diener et al. (2018) · Seligman & Csikszentmihalyi (2000)",
        petalHex: "#FEA917",
      },
      {
        id: "m1-1-myth-2",
        myth: "“Para Aristóteles, ser feliz significava buscar o máximo de prazer e conforto todos os dias.”",
        science:
          "Aristóteles chamou de Eudaimonia o florescimento que emerge ao desenvolver virtudes, caráter e contribuição para o bem comum — algo muito mais profundo que prazer momentâneo.",
        citation: "Aristóteles · Ética a Nicômaco (c. 350 a.C.)",
        petalHex: "#00C2CB",
      },
    ],
    glossary: [
      {
        term: "Eudaimonia",
        etymology: "Do grego eu (bom) + daimon (espírito/potencial interior)",
        definition:
          "Florescimento humano alcançado ao viver de acordo com virtudes, propósito e realização do próprio potencial em benefício coletivo.",
        example:
          "Sentir profunda satisfação ao mentorar um colega ou concluir um projeto com impacto social.",
      },
      {
        term: "Ataraxia",
        etymology: "Do grego a- (sem) + tarache (perturbação)",
        definition:
          "Estado de serenidade lúcida e equilíbrio emocional cultivado pela moderação, amizade e clareza mental (Epicuro).",
        example:
          "Manter calma e clareza diante de um imprevisto no trabalho sem reagir impulsivamente.",
      },
      {
        term: "Tendência Atualizante",
        etymology: "Conceito de Carl Rogers (1961)",
        definition:
          "Propensão natural do ser humano a crescer, aprender e se desenvolver quando inserido em ambientes seguros e empáticos.",
        example:
          "Um estudante que desabrocha academicamente quando passa a receber escuta genuína e feedback construtivo.",
      },
    ],
    lifeContexts: {
      pessoal: {
        headline: "Troque a busca por 'euforia constante' por escolhas eudaimônicas",
        actionNow:
          "Hoje, reserve 15 minutos para uma atividade alinhada a um valor seu (aprender, criar ou cuidar de alguém) sem olhar o celular.",
        indicator: "Sensação de coerência e paz ao final do dia, não apenas distração rápida.",
      },
      trabalho: {
        headline: "Traga o diálogo sobre propósito para além das metas numéricas",
        actionNow:
          "Na próxima reunião de equipe, abra com 2 minutos destacando quem foi beneficiado na prática pelo trabalho recente do time.",
        indicator: "Mais engajamento genuíno e clareza de sentido coletivo.",
      },
      educacao: {
        headline: "Conecte o conteúdo curricular à curiosidade e ao caráter",
        actionNow:
          "Convide os estudantes a responderem: 'Qual virtude ou talento este tema ajuda a desenvolver para o mundo?'",
        indicator: "Aumento de participação reflexiva e senso de pertencimento na turma.",
      },
    },
    microExperiment: {
      title: "Experimento de 90 Segundos · Sua Bússola Eudaimônica",
      durationSec: 90,
      whyItWorks:
        "Articular explicitamente um valor em ação ativa circuitos de propósito no córtex pré-frontal e aumenta a clareza motivacional.",
      steps: [
        "Respire devagar por 10 segundos e lembre de um momento recente em que você se sentiu verdadeiramente útil ou inteiro.",
        "Identifique qual virtude estava presente (ex.: coragem, generosidade, curiosidade, justiça, cuidado).",
        "Escreva em 1 frase como praticar uma versão de 5 minutos dessa virtude ainda hoje.",
      ],
      promptLabel: "Minha micro-ação eudaimônica de hoje:",
      promptPlaceholder:
        "Ex.: Hoje vou praticar escuta genuína perguntando a um colega como ele realmente está...",
    },
    quickCheck: {
      question:
        "Qual foi a grande ruptura proposta por Martin Seligman em 1998 na Associação Americana de Psicologia (APA)?",
      options: [
        "Substituir completamente a psicologia clínica por mensagens motivacionais",
        "Ampliar a ciência psicológica para investigar empiricamente forças, virtudes e condições do florescimento humano",
        "Provar que a filosofia antiga não tinha relevância para o bem-estar moderno",
      ],
      correctIndex: 1,
      feedback:
        "Exato! Seligman não descartou o tratamento do sofrimento — ele completou a equação da psicologia ao aplicar método científico rigoroso também ao que faz a vida florescer.",
    },
    anchorQuote: {
      quote:
        "A felicidade não é algo pronto. Ela nasce das suas próprias ações alinhadas à virtude e ao florescimento.",
      author: "Aristóteles (síntese eudaimônica)",
      work: "Ética a Nicômaco · diálogo com Seligman (2002)",
    },
  },

  "m1-2": {
    moduleId: "m1-2",
    diagramKind: "pillars_balance",
    diagramHeading: "A Balança Paradigmática & Os 3 Pilares da Psicologia Positiva",
    diagramSubheading:
      "Compare o foco exclusivo no déficit com a visão integral de florescimento e toque nos 3 pilares empíricos.",
    diagramNodes: [
      {
        id: "deficit_to_flourish",
        badge: "Paradigma",
        title: "De -10 → 0 até 0 → +10",
        subtitle: "Complementaridade, não negação",
        explanation:
          "A psicologia tradicional domina a redução de sintomas (-10 até 0). A Psicologia Positiva complementa esse cuidado estudando como cultivar vitalidade, sentido e resiliência (0 até +10).",
        practicalExample:
          "Em uma empresa ou escola, acolher quem está sofrendo ao mesmo tempo em que se constroem rotinas de reconhecimento e autonomia.",
        colorHex: "#00C2CB",
      },
      {
        id: "pilar_1",
        badge: "Pilar 01",
        title: "Experiências Positivas",
        subtitle: "Gratidão, Flow, Esperança & Serenidade",
        explanation:
          "Estuda como estados emocionais nutritivos — passados (satisfação), presentes (flow, alegria) e futuros (otimismo realista) — protegem a saúde mental.",
        practicalExample:
          "Criar um ritual de fechamento da semana celebrando aprendizados concretos em grupo.",
        colorHex: "#FEA917",
      },
      {
        id: "pilar_2",
        badge: "Pilar 02",
        title: "Traços & Forças de Caráter",
        subtitle: "Classificação VIA · 24 Forças Universais",
        explanation:
          "Mapeia qualidades positivas treináveis (curiosidade, bondade, perseverança, criatividade, justiça) que aumentam engajamento quando aplicadas no cotidiano.",
        practicalExample:
          "Mapear uma força de assinatura de cada membro da equipe e delegar desafios que ativem esse talento.",
        colorHex: "#4EAD2B",
      },
      {
        id: "pilar_3",
        badge: "Pilar 03",
        title: "Instituições Positivas",
        subtitle: "Escolas, Empresas & Comunidades Saudáveis",
        explanation:
          "Investiga como políticas, lideranças, cultura escolar e justiça organizacional criam o solo fértil onde pessoas conseguem florescer coletivamente.",
        practicalExample:
          "Garantir segurança psicológica e carga de trabalho justa antes de pedir 'alta performance'.",
        colorHex: "#D71765",
      },
    ],
    depthLenses: {
      essencial: {
        readingTime: "2 min",
        summary:
          "A Psicologia Positiva estuda cientificamente o que faz indivíduos e instituições florescerem — complementando (jamais substituindo) o cuidado clínico com o sofrimento.",
        bullets: [
          "3 Pilares: Experiências Positivas, Forças de Caráter e Instituições Positivas.",
          "Não é positividade tóxica: acolhe emoções difíceis como parte legítima da vida.",
          "Foco em forças gera maior engajamento e resiliência do que corrigir apenas fraquezas.",
        ],
      },
      completo: {
        readingTime: "5 min",
        summary:
          "Fundada por Seligman e Csikszentmihalyi, a disciplina equilibrou o olhar histórico da psicologia, desenvolvendo intervenções baseadas em evidências (PPIs) testadas em escolas, hospitais e organizações.",
        bullets: [
          "Classificação VIA (Peterson & Seligman, 2004): 6 virtudes e 24 forças de caráter pesquisadas interculturalmente.",
          "O terceiro pilar (Instituições Positivas) impede que a felicidade seja vista como culpa individual.",
          "Meta-análises (Sin & Lyubomirsky; Bolier et al.; Carr et al.) comprovam ganhos consistentes em bem-estar e redução de sintomas depressivos.",
        ],
      },
      cientista: {
        readingTime: "4 min · Rigor",
        summary:
          "A Psicologia Positiva evoluiu da 1ª Onda (foco no positivo) para a 2ª Onda (dialética entre luz e sombra, Wong & Ivtzan) e 3ª Onda (sistemas complexos, multiculturalismo e ecologia do bem-estar, Lomas et al., 2021).",
        bullets: [
          "Referência: Peterson, C., & Seligman, M. E. P. (2004). Character Strengths and Virtues. Oxford University Press.",
          "Meta-análise recente: Carr et al. (2021), The Journal of Positive Psychology — efeitos pequenos a moderados sustentados em seguimento.",
          "Cuidado metodológico: intervenções positivas funcionam melhor quando adaptadas ao ajuste pessoa-atividade (Lyubomirsky & Layous, 2013).",
        ],
      },
    },
    conceptCarousel: [
      {
        id: "m1-2-c1",
        indexLabel: "01",
        kicker: "Arquitetura Empírica · 3 Pilares",
        title: "Experiências, Forças & Instituições",
        lensCopy: {
          essencial:
            "A disciplina se apoia em três pilares inseparáveis: Experiências Positivas, Forças de Caráter e Instituições Positivas (escolas, empresas e comunidades saudáveis).",
          completo:
            "O terceiro pilar (Instituições Positivas) impede que a felicidade seja vista como culpa individual, conectando saúde mental a ambientes justos e psicologicamente seguros.",
          cientista:
            "Meta-análises robustas (Sin & Lyubomirsky; Bolier et al.; Carr et al., 2021) demonstram ganhos sustentados em bem-estar quando intervenções respeitam pessoa e contexto.",
        },
        imageKey: "ted_stage",
        petalHex: "#00C2CB",
        cta: {
          type: "ted",
          tedId: "TED-001",
          label: "Assistir TED de Martin Seligman aqui",
        },
      },
      {
        id: "m1-2-c2",
        indexLabel: "02",
        kicker: "Segunda Onda · Realismo Emocional",
        title: "Sem Positividade Tóxica",
        lensCopy: {
          essencial:
            "Não é sobre forçar sorrisos: a ciência acolhe tristeza, raiva e cansaço como sinais legítimos que orientam escolhas mais sábias.",
          completo:
            "A Psicologia Positiva vai de 0 a +10 sem jamais apagar o cuidado clínico de -10 a 0 — construindo resiliência honesta diante de perdas e pressões reais.",
          cientista:
            "A 2ª Onda (Ivtzan & Wong) integra a dialética entre luz e sombra emocional, validando que o crescimento pós-traumático nasce da aceitação lúcida, não da supressão.",
        },
        imageKey: "psicologia",
        petalHex: "#D71765",
        cta: {
          type: "ted",
          tedId: "TED-016",
          label: "Assistir TED de Susan David aqui",
        },
      },
      {
        id: "m1-2-c3",
        indexLabel: "03",
        kicker: "Classificação VIA · 24 Forças",
        title: "Foco em Forças de Caráter",
        lensCopy: {
          essencial:
            "Usar suas forças naturais (curiosidade, bondade, coragem, criatividade) gera muito mais engajamento e energia do que focar apenas em corrigir defeitos.",
          completo:
            "Mapeadas interculturalmente por Peterson & Seligman (2004), as 24 forças organizadas em 6 virtudes são treináveis em qualquer idade.",
          cientista:
            "Ensaios randomizados (Seligman et al., 2005) comprovaram que aplicar uma força de assinatura de modo inédito por 1 semana eleva bem-estar por até 6 meses.",
        },
        imageKey: "florescimento",
        petalHex: "#4EAD2B",
        cta: {
          type: "dynamic",
          dynamicId: "flashcards",
          label: "Praticar nos Flashcards 3D",
        },
      },
    ],
    mythCards: [
      {
        id: "m1-2-myth-1",
        myth: "“Psicologia Positiva manda ignorar tristeza, raiva e problemas reais para pensar só positivo.”",
        science:
          "Isso é positividade tóxica — o oposto da ciência! A Psicologia Positiva valida emoções difíceis como sinais informativos essenciais e integra resiliência realista.",
        citation: "Ivtzan et al. (2015) · Second Wave Positive Psychology",
        petalHex: "#00C2CB",
      },
      {
        id: "m1-2-myth-2",
        myth: "“Trabalhar só nos pontos fracos é o caminho mais rápido para evoluir.”",
        science:
          "Estudos com forças de caráter (VIA) mostram que usar forças de assinatura de formas novas eleva engajamento, autoeficácia e energia para lidar melhor inclusive com limitações.",
        citation: "Seligman et al. (2005) · American Psychologist",
        petalHex: "#4EAD2B",
      },
    ],
    glossary: [
      {
        term: "Forças de Caráter (VIA)",
        etymology: "Values in Action · Peterson & Seligman (2004)",
        definition:
          "24 qualidades psicológicas positivas observáveis em pensamentos, sentimentos e comportamentos (como curiosidade, bondade, integridade e gratidão).",
        example:
          "Usar a força da criatividade para transformar uma reunião cansativa em oficina visual colaborativa.",
      },
      {
        term: "Instituições Positivas",
        etymology: "3º Pilar da Psicologia Positiva",
        definition:
          "Famílias, escolas, empresas e políticas públicas estruturadas para promover justiça, segurança psicológica, dignidade e desenvolvimento humano.",
        example:
          "Uma escola que cuida da saúde emocional dos professores e alunos de forma sistêmica.",
      },
      {
        term: "Positividade Tóxica",
        etymology: "Distorsão cultural combatida pela ciência",
        definition:
          "Pressão artificial para suprimir emoções desconfortáveis, gerando culpa, isolamento e piora do estresse.",
        example:
          "Dizer 'não fique triste, sorria!' para alguém em luto, em vez de oferecer acolhimento honesto.",
      },
    ],
    lifeContexts: {
      pessoal: {
        headline: "Ative uma força de assinatura de um jeito novo hoje",
        actionNow:
          "Escolha uma qualidade natural sua (ex.: curiosidade, humor, cuidado) e aplique-a deliberadamente em uma tarefa rotineira.",
        indicator: "Mais energia e senso de autenticidade durante a atividade.",
      },
      trabalho: {
        headline: "Construa reconhecimento específico baseado em forças",
        actionNow:
          "Elogie um colega nomeando explicitamente a força de caráter que ele colocou em prática e o impacto gerado.",
        indicator: "Clima de segurança psicológica e confiança fortalecida na equipe.",
      },
      educacao: {
        headline: "Enxergue talentos além da nota da prova",
        actionNow:
          "Crie um 'Mural de Forças da Turma' destacando colaboração, perseverança e empatia observadas durante a semana.",
        indicator: "Estudantes antes retraídos passam a reconhecer seu valor no grupo.",
      },
    },
    microExperiment: {
      title: "Experimento de 90 Segundos · Radar de Forças",
      durationSec: 90,
      whyItWorks:
        "Intervenção clássica validada por Seligman et al. (2005): usar uma força de assinatura de modo inédito por 1 semana aumentou bem-estar por meses.",
      steps: [
        "Escolha 1 força que dá energia a você: Curiosidade, Bondade, Coragem, Criatividade, Gratidão ou Perseverança.",
        "Pense em um desafio real das próximas 24 horas.",
        "Anote como você vai usar essa força de um jeito novo para atravessar esse desafio.",
      ],
      promptLabel: "Minha força escolhida + uso inédito em 24h:",
      promptPlaceholder:
        "Ex.: Vou usar minha força da curiosidade para fazer 2 perguntas abertas antes de julgar...",
    },
    quickCheck: {
      question:
        "Por que o 3º pilar ('Instituições Positivas') é indispensável na Psicologia Positiva científica?",
      options: [
        "Porque o florescimento não depende só de esforço individual, mas de escolas, empresas e comunidades saudáveis",
        "Porque substitui completamente a necessidade de forças individuais",
        "Porque aplica-se apenas a grandes corporações privadas",
      ],
      correctIndex: 0,
      feedback:
        "Perfeito! O bem-estar é sempre relacional e contextual: cuidar das estruturas organizacionais e sociais evita responsabilizar apenas o indivíduo.",
    },
    anchorQuote: {
      quote:
        "O tratamento não é apenas consertar o que está quebrado; é também nutrir o que existe de melhor em nós.",
      author: "Martin E. P. Seligman",
      work: "Positive Psychology: An Introduction (2000)",
    },
  },

  "m1-3": {
    moduleId: "m1-3",
    diagramKind: "perma_mandala",
    diagramHeading: "Mandala Interativa PERMA+V · As 6 Dimensões do Florescimento",
    diagramSubheading:
      "Clique em cada pétala do modelo de Martin Seligman (+ Vitalidade) para revelar mecanismo e micro-hábito prático.",
    diagramNodes: [
      {
        id: "P",
        badge: "P",
        title: "Emoções Positivas",
        subtitle: "Positive Emotion · Saborear o bem",
        explanation:
          "Cultivar alegria, gratidão, serenidade, interesse, esperança e admiração de forma genuína — ampliando repertórios mentais e proteção contra o estresse.",
        practicalExample:
          "Praticar 'savoring': pausar 30 segundos para saborear conscientemente um café, uma música ou uma conquista.",
        colorHex: "#FEA917",
      },
      {
        id: "E",
        badge: "E",
        title: "Engajamento (Flow)",
        subtitle: "Engagement · Presença absorvente",
        explanation:
          "Estado de imersão profunda (Mihaly Csikszentmihalyi) quando um desafio estimulante encontra o nível adequado das nossas habilidades.",
        practicalExample:
          "Criar um bloco de 45 minutos sem notificações para uma atividade criativa ou analítica desafiadora.",
        colorHex: "#00C2CB",
      },
      {
        id: "R",
        badge: "R",
        title: "Relacionamentos",
        subtitle: "Relationships · Vínculos nutritivos",
        explanation:
          "Conexões de confiança, apoio mútuo e pertencimento — consistentemente o preditor mais robusto de longevidade e felicidade (Estudo de Harvard).",
        practicalExample:
          "Responder de forma ativa e construtiva quando alguém compartilha uma boa notícia com você.",
        colorHex: "#D71765",
      },
      {
        id: "M",
        badge: "M",
        title: "Sentido & Propósito",
        subtitle: "Meaning · Servir algo maior",
        explanation:
          "Sentir que sua vida e suas ações têm coerência, valor e contribuem para pessoas, causas ou gerações além de si mesmo.",
        practicalExample:
          "Conectar uma tarefa administrativa ao benefício humano real que ela torna possível na ponta.",
        colorHex: "#4EAD2B",
      },
      {
        id: "A",
        badge: "A",
        title: "Realização",
        subtitle: "Accomplishment · Maestria & Autonomia",
        explanation:
          "Senso de competência, progresso visível e conquista de metas significativas com autonomia e celebração do caminho.",
        practicalExample:
          "Quebrar uma meta grande em 3 micro-entregas semanais e celebrar cada avanço concluído.",
        colorHex: "#FFBD0C",
      },
      {
        id: "V",
        badge: "+V",
        title: "Vitalidade",
        subtitle: "Vitality · Sono, Movimento & Energia",
        explanation:
          "Extensão contemporânea do PERMA: reconhece que biologia e mente são inseparáveis — sono reparador, alimentação, movimento e pausas sustentam os outros 5 pilares.",
        practicalExample:
          "Caminhar 10 minutos à luz natural entre blocos intensos de trabalho ou estudo.",
        colorHex: "#0F766E",
      },
    ],
    depthLenses: {
      essencial: {
        readingTime: "2 min",
        summary:
          "PERMA+V transforma 'bem-estar' em 6 alavancas concretas e mensuráveis: Emoções Positivas, Engajamento, Relacionamentos, Propósito, Realização e Vitalidade.",
        bullets: [
          "Cada dimensão é escolhida pelo seu valor intrínseco e pode ser desenvolvida de forma independente.",
          "Você não precisa ter nota 10 em tudo ao mesmo tempo — o perfil PERMA+V funciona como painel de equilíbrio.",
          "O '+V' (Vitalidade) integra sono, movimento e saúde física ao bem-estar psicológico.",
        ],
      },
      completo: {
        readingTime: "5 min",
        summary:
          "Apresentado por Seligman em 'Florescer' (2011) e expandido com Vitalidade (PERMA+V / PERMA+4), o modelo supera a ideia simplista de 'felicidade = sorriso' ao integrar prazer, flow, pertencimento, sentido, maestria e energia biológica.",
        bullets: [
          "Escala PERMA-Profiler (Butler & Kern, 2016) permite mensuração confiável em adultos, equipes e ambientes educacionais.",
          "Relacionamentos (R) e Propósito (M) costumam funcionar como âncoras protetoras em fases de crise.",
          "A integração do PERMA+V com a Autoavaliação desta plataforma permite acompanhar sua evolução pessoal ao longo do curso.",
        ],
      },
      cientista: {
        readingTime: "4 min · Rigor",
        summary:
          "Embora alguns estudos psicométricos debatam a sobreposição fatorial entre dimensões do PERMA e bem-estar subjetivo geral (Goodman et al., 2018), sua utilidade aplicada como taxonomia de intervenção e diagnóstico multidimensional é amplamente validada (Kern, 2022; Donaldson et al., 2022).",
        bullets: [
          "Referência: Seligman, M. E. P. (2011). Flourish. Free Press; Butler, J., & Kern, M. L. (2016). The PERMA-Profiler.",
          "PERMA+4 no trabalho (Donaldson et al., 2022) acrescenta saúde física, mindset, ambiente físico e segurança econômica.",
          "Boa prática de uso: interpretar escores PERMA+V como bússola formativa e coletiva, jamais como rótulo fixo.",
        ],
      },
    },
    conceptCarousel: [
      {
        id: "m1-3-c1",
        indexLabel: "01",
        kicker: "Modelo Multidimensional · Seligman",
        title: "6 Alavancas do PERMA+V",
        lensCopy: {
          essencial:
            "PERMA+V transforma bem-estar em 6 pilares práticos: Emoções Positivas, Engajamento, Relacionamentos, Propósito, Realização e Vitalidade.",
          completo:
            "Você não precisa tirar nota 10 em tudo ao mesmo tempo: cada pilar funciona como uma alavanca independente no seu painel pessoal de equilíbrio.",
          cientista:
            "Validado pela escala PERMA-Profiler (Butler & Kern, 2016) e expandido para o trabalho no PERMA+4 (Donaldson et al., 2022), serve como bússola diagnóstica formativa.",
        },
        imageKey: "perma",
        petalHex: "#FEA917",
        cta: {
          type: "ted",
          tedId: "TED-001",
          label: "Assistir TED de Martin Seligman aqui",
        },
      },
      {
        id: "m1-3-c2",
        indexLabel: "02",
        kicker: "Pilar E · Mihaly Csikszentmihalyi",
        title: "Engajamento & Flow",
        lensCopy: {
          essencial:
            "O estado de Flow acontece quando um desafio envolvente encontra suas habilidades e faz você mergulhar com foco pleno e leveza.",
          completo:
            "Pesquisas de Csikszentmihalyi mostram que experimentamos Flow com mais frequência em atividades estruturadas com meta clara e feedback do que em ócio passivo.",
          cientista:
            "No modelo de fluxo (Csikszentmihalyi, 1990), o equilíbrio dinâmico entre desafio e competência reduz ruminação na rede de modo padrão e eleva satisfação intrínseca.",
        },
        imageKey: "ted_stage",
        petalHex: "#00C2CB",
        cta: {
          type: "ted",
          tedId: "TED-002",
          label: "Assistir TED sobre Flow (Csikszentmihalyi)",
        },
      },
      {
        id: "m1-3-c3",
        indexLabel: "03",
        kicker: "Pilar R + Vitalidade · Harvard",
        title: "Vínculos & Energia Vital (+V)",
        lensCopy: {
          essencial:
            "Relacionamentos de confiança e cuidado com sono, movimento e pausas (+V) formam a base biológica e afetiva que sustenta todo o florescimento.",
          completo:
            "O estudo longitudinal de Harvard (85+ anos) confirma que a qualidade dos vínculos humanos é o preditor mais robusto de saúde e felicidade ao longo da vida.",
          cientista:
            "A integração do +V (Vitalidade) e dos laços sociais (Waldinger & Schulz, 2023) protege contra declínio cognitivo, inflamação crônica e esgotamento ocupacional.",
        },
        imageKey: "vinculos",
        petalHex: "#D71765",
        cta: {
          type: "ted",
          tedId: "TED-003",
          label: "Assistir TED de Robert Waldinger (Harvard)",
        },
      },
    ],
    mythCards: [
      {
        id: "m1-3-myth-1",
        myth: "“Para florescer no PERMA+V, preciso estar sempre sentindo alegria intensa (P).”",
        science:
          "Não! Muitas conquistas de Propósito (M), Flow (E) e Realização (A) envolvem concentração, esforço e até desconforto temporário — e ainda assim geram profundo bem-estar duradouro.",
        citation: "Seligman (2011) · Flourish",
        petalHex: "#D71765",
      },
      {
        id: "m1-3-myth-2",
        myth: "“Flow (Engajamento) só acontece em férias ou hobbies relaxantes.”",
        science:
          "Pesquisas de Csikszentmihalyi revelam que pessoas experimentam Flow com mais frequência em atividades estruturadas de trabalho ou estudo que combinam meta clara, feedback e desafio proporcional.",
        citation: "Csikszentmihalyi (1990) · Flow",
        petalHex: "#00C2CB",
      },
    ],
    glossary: [
      {
        term: "Flow (Estado de Fluxo)",
        etymology: "Mihaly Csikszentmihalyi (1975/1990)",
        definition:
          "Imersão completa em uma tarefa desafiadora na qual a noção de tempo se dissolve e a ação flui com foco pleno.",
        example:
          "Ficar totalmente absorvido preparando uma aula, tocando um instrumento ou resolvendo um problema complexo.",
      },
      {
        term: "Resposta Ativo-Construtiva",
        etymology: "Shelly Gable et al. (2004) · Pilar R",
        definition:
          "Celebrar genuinamente e fazer perguntas interessadas quando alguém compartilha uma boa notícia — um dos maiores fortalecedores de vínculos.",
        example:
          "Em vez de dizer 'que legal' olhando o celular, responder: 'Que notícia incrível! Conta como você conseguiu isso!'",
      },
      {
        term: "Savoring (Saborear)",
        etymology: "Bryant & Veroff (2007) · Pilar P",
        definition:
          "Habilidade de notar, prolongar e intensificar conscientemente experiências positivas no presente.",
        example:
          "Parar por 30 segundos para sentir a luz da manhã e agradecer antes de iniciar as tarefas.",
      },
    ],
    lifeContexts: {
      pessoal: {
        headline: "Nutra hoje o pilar mais baixo do seu PERMA+V",
        actionNow:
          "Escolha 1 das 6 letras que andou esquecida esta semana e dedique 15 minutos protegidos a ela hoje.",
        indicator: "Sensação imediata de reequilíbrio emocional e energia renovada.",
      },
      trabalho: {
        headline: "Use o PERMA+V como pauta de check-in mensal de equipe",
        actionNow:
          "Pergunte ao time: 'Qual dimensão do PERMA+V está forte este mês e qual precisa de mais cuidado coletivo?'",
        indicator: "Conversas preventivas de bem-estar antes de sinais de esgotamento.",
      },
      educacao: {
        headline: "Desenhe aulas que ativem mais de uma pétala do PERMA+V",
        actionNow:
          "Combine desafio em grupo (E + R) com uma pergunta de impacto real na comunidade (M).",
        indicator: "Mais engajamento espontâneo e redução de apatia em sala.",
      },
    },
    microExperiment: {
      title: "Experimento de 90 Segundos · Check-in da Mandala PERMA+V",
      durationSec: 90,
      whyItWorks:
        "A metacognição rápida sobre qual dimensão está com bateria baixa direciona micro-hábitos com precisão cirúrgica.",
      steps: [
        "Passe o olhar pelas 6 pétalas acima (P, E, R, M, A, +V) e perceba qual está mais forte hoje.",
        "Identifique qual pétala está pedindo mais cuidado nesta semana.",
        "Registre 1 gesto simples de até 10 minutos para nutrir essa pétala nas próximas 24 horas.",
      ],
      promptLabel: "Pétala prioritária + meu micro-gesto de 10 minutos:",
      promptPlaceholder:
        "Ex.: Pétala R (Relacionamentos) — vou mandar um áudio afetuoso para um amigo querido hoje à noite...",
    },
    quickCheck: {
      question:
        "O que diferencia o modelo PERMA+V de uma visão simplista de felicidade baseada apenas em prazer momentâneo?",
      options: [
        "Ele exige que todas as pessoas tenham exatamente o mesmo perfil de personalidade",
        "Ele combina 6 dimensões mensuráveis — incluindo engajamento, vínculos, propósito, realização e vitalidade",
        "Ele considera que emoções positivas não importam para a saúde mental",
      ],
      correctIndex: 1,
      feedback:
        "Brilhante! O PERMA+V oferece uma arquitetura multidimensional onde prazer, sentido, conexões, flow, conquistas e saúde física se fortalecem mutuamente.",
    },
    anchorQuote: {
      quote:
        "O florescimento humano nasce quando combinamos emoções nutritivas, engajamento profundo, vínculos reais, sentido, realização e vitalidade.",
      author: "Martin Seligman (síntese PERMA+V)",
      work: "Florescer (Flourish, 2011)",
    },
  },

  "m1-4": {
    moduleId: "m1-4",
    diagramKind: "spire_pentagon",
    diagramHeading: "Pentágono Interativo SPIRE · Bem-Estar Integral (Tal Ben-Shahar)",
    diagramSubheading:
      "Toque em cada uma das 5 dimensões para compreender como o cuidado integral transforma rotina em vitalidade.",
    diagramNodes: [
      {
        id: "S",
        badge: "S",
        title: "Espiritual (Spiritual)",
        subtitle: "Propósito, Presença & Conexão",
        explanation:
          "No SPIRE, 'espiritual' significa viver com propósito claro, presença consciente no momento atual e senso de conexão com algo maior — com ou sem religião.",
        practicalExample:
          "Fazer 3 respirações conscientes antes de uma conversa importante para estar inteiro no presente.",
        colorHex: "#4EAD2B",
      },
      {
        id: "P",
        badge: "P",
        title: "Físico (Physical)",
        subtitle: "Corpo em Movimento, Sono & Pausa",
        explanation:
          "Exercício físico regular, sono de qualidade, nutrição e recuperação ativa são antidepressivos naturais e base bioquímica da clareza mental.",
        practicalExample:
          "Intercalar períodos de foco intenso com pausas de 5 minutos de alongamento e hidratação.",
        colorHex: "#00C2CB",
      },
      {
        id: "I",
        badge: "I",
        title: "Intelectual (Intellectual)",
        subtitle: "Curiosidade & Aprendizagem Profunda",
        explanation:
          "Manter a mente aberta, fazer perguntas genuínas e aprender continuamente mantém a neuroplasticidade ativa e o entusiasmo vivo.",
        practicalExample:
          "Dedicar 20 minutos semanais para aprender algo novo fora da sua área técnica habitual.",
        colorHex: "#FEA917",
      },
      {
        id: "R",
        badge: "R",
        title: "Relacional (Relational)",
        subtitle: "Qualidade de Vínculos & Compaixão",
        explanation:
          "Investir tempo real em relações saudáveis — consigo mesmo (autocompaixão) e com os outros — cria a rede de proteção mais forte do ser humano.",
        practicalExample:
          "Guardar o celular durante as refeições para praticar presença afetiva com família ou colegas.",
        colorHex: "#D71765",
      },
      {
        id: "E",
        badge: "E",
        title: "Emocional (Emotional)",
        subtitle: "Permissão para Ser Humano",
        explanation:
          "Acolher emoções dolorosas sem culpa enquanto se cultiva gratidão e alegria — quebrando o ciclo da autocrítica rígida.",
        practicalExample:
          "Nomear uma emoção difícil ('estou sobrecarregado agora') com gentileza em vez de se cobrar perfeição.",
        colorHex: "#FFBD0C",
      },
    ],
    depthLenses: {
      essencial: {
        readingTime: "2 min",
        summary:
          "O método SPIRE (Tal Ben-Shahar) integra cinco pilares inseparáveis — Espiritual, Físico, Intelectual, Relacional e Emocional — para cultivar o que o autor chama de 'felicidade integral'.",
        bullets: [
          "Corpo e mente são um sistema único: cuidar do sono e do movimento melhora diretamente o humor.",
          "Permissão para ser humano: rejeitar emoções difíceis só as intensifica; acolhê-las permite atravessá-las.",
          "Pequenos rituais repetidos geram mais transformação do que grandes promessas isoladas.",
        ],
      },
      completo: {
        readingTime: "5 min",
        summary:
          "Baseado nos cursos recordistas de Harvard ministrados por Tal Ben-Shahar, o SPIRE traduz a ciência da felicidade em um modelo holístico de cinco camadas interconectadas, focado em rituais sustentáveis de longo prazo.",
        bullets: [
          "O pilar Espiritual enfatiza sentido no ordinário — transformar tarefas comuns em atos de cuidado.",
          "O pilar Intelectual valoriza a aprendizagem profunda (deep learning) em contraste com consumo frenético de informação superficial.",
          "O pilar Emocional integra gratidão ativa com autocompaixão diante de erros e vulnerabilidades.",
        ],
      },
      cientista: {
        readingTime: "4 min · Rigor",
        summary:
          "O SPIRE sintetiza evidências convergentes da neurociência do exercício (Ratey), teoria da autocompaixão (Kristin Neff), mindfulness (Kabat-Zinn) e psicologia do desenvolvimento adulto em uma arquitetura prática de educação para o bem-estar.",
        bullets: [
          "Referência: Ben-Shahar, T. (2021). Happier, No Matter What. McGraw-Hill; Happiness Studies Academy.",
          "Evidência bio-psico-social: atividade física aeróbica regular apresenta tamanho de efeito comparável a intervenções de primeira linha na regulação do humor leve a moderado (Singh et al., 2023, BJSM).",
          "Princípio da transferência: rituais pequenos (< 10 min) vinculados a gatilhos diários superam mudanças drásticas em aderência.",
        ],
      },
    },
    conceptCarousel: [
      {
        id: "m1-4-c1",
        indexLabel: "01",
        kicker: "Pilar Físico · Neurociência do Corpo",
        title: "Corpo e Mente são um Sistema",
        lensCopy: {
          essencial:
            "Movimento, sono reparador e pausas conscientes funcionam como antidepressivos naturais e base bioquímica para clareza mental e bom humor.",
          completo:
            "No método SPIRE de Tal Ben-Shahar, cuidar do corpo não é vaidade estética: é o alicerce fisiológico que potencializa foco, paciência e vitalidade.",
          cientista:
            "Revisões guarda-chuva (Singh et al., 2023, BJSM) e pesquisas de neuroplasticidade (Wendy Suzuki) comprovam impacto direto do exercício no hipocampo e na regulação do humor.",
        },
        imageKey: "spire",
        petalHex: "#00C2CB",
        cta: {
          type: "ted",
          tedId: "TED-009",
          label: "Assistir TED de Wendy Suzuki (Cérebro & Movimento)",
        },
      },
      {
        id: "m1-4-c2",
        indexLabel: "02",
        kicker: "Pilar Emocional · Tal Ben-Shahar",
        title: "Permissão para Ser Humano",
        lensCopy: {
          essencial:
            "Rejeitar emoções difíceis só as intensifica; acolher vulnerabilidade sem culpa permite atravessar momentos duros com coragem e autocompaixão.",
          completo:
            "Ao integrar gratidão ativa com permissão para sentir medo, tristeza ou cansaço, você rompe o ciclo exaustivo da autocrítica perfeccionista.",
          cientista:
            "Acolher o desconforto emocional ativa redes pré-frontais de autorregulação (Neff, 2011; Brown, 2010), reduzindo o sofrimento secundário e fortalecendo a resiliência.",
        },
        imageKey: "psicologia",
        petalHex: "#D71765",
        cta: {
          type: "ted",
          tedId: "TED-005",
          label: "Assistir TED de Brené Brown (Vulnerabilidade)",
        },
      },
      {
        id: "m1-4-c3",
        indexLabel: "03",
        kicker: "Transferência Prática · Constância",
        title: "Micro-Rituais que Transformam",
        lensCopy: {
          essencial:
            "Pequenos rituais repetidos todos os dias geram muito mais transformação duradoura do que grandes promessas isoladas de segunda-feira.",
          completo:
            "Ancorar práticas de 2 a 5 minutos em hábitos que já existem transforma o cuidado integral (SPIRE) em algo leve e automático.",
          cientista:
            "A ciência do comportamento (BJ Fogg · Tiny Habits; Ben-Shahar, 2021) demonstra aderência superior quando micro-hábitos têm baixa fricção e gatilho claro.",
        },
        imageKey: "natureza",
        petalHex: "#4EAD2B",
        cta: {
          type: "ted",
          tedId: "TED-029",
          label: "Assistir TED de BJ Fogg (Pequenos Hábitos)",
        },
      },
    ],
    mythCards: [
      {
        id: "m1-4-myth-1",
        myth: "“Espiritualidade no modelo SPIRE significa seguir uma religião específica.”",
        science:
          "No SPIRE, o pilar Espiritual é inclusivo e laico: refere-se a viver com propósito, atenção plena ao presente e senso de conexão ética com a vida e o bem comum.",
        citation: "Tal Ben-Shahar · Happiness Studies (2021)",
        petalHex: "#4EAD2B",
      },
      {
        id: "m1-4-myth-2",
        myth: "“Pessoas emocionalmente inteligentes nunca sentem medo, inveja ou frustração.”",
        science:
          "Tal Ben-Shahar destaca que apenas dois tipos de pessoas não sentem emoções dolorosas: psicopatas e pessoas falecidas. Saúde emocional é dar-se 'permissão para ser humano' e escolher respostas sábias.",
        citation: "Ben-Shahar (2007/2021) · Neff (2011)",
        petalHex: "#FFBD0C",
      },
    ],
    glossary: [
      {
        term: "Permissão para Ser Humano",
        etymology: "Conceito central de Tal Ben-Shahar",
        definition:
          "Postura de aceitação ativa das emoções desconfortáveis como parte natural da experiência humana, reduzindo o sofrimento secundário causado pela culpa.",
        example:
          "Reconhecer 'hoje estou cansado e frustrado, e tudo bem sentir isso antes de decidir meu próximo passo'.",
      },
      {
        term: "Ritual de Bem-Estar",
        etymology: "Hábito intencional com horário e gatilho fixos",
        definition:
          "Prática curta repetida com constância até deixar de exigir força de vontade exaustiva.",
        example:
          "Escrever 3 coisas pelas quais sou grato sempre logo após escovar os dentes à noite.",
      },
      {
        term: "Bem-Estar Integral (Wholebeing)",
        etymology: "Whole (todo) + Being (ser)",
        definition:
          "Visão sistêmica de que saúde física, clareza mental, afeto, curiosidade e propósito são vasos comunicantes.",
        example:
          "Perceber que melhorar o sono (P) também melhora a paciência nas relações (R).",
      },
    ],
    lifeContexts: {
      pessoal: {
        headline: "Escolha 1 micro-ritual SPIRE para repetir por 7 dias",
        actionNow:
          "Associe um gesto de 2 minutos a um hábito já existente (ex.: 3 respirações profundas toda vez que sentar para trabalhar).",
        indicator: "Menor sensação de pressa automática e maior vitalidade ao fim do dia.",
      },
      trabalho: {
        headline: "Proteja energia física e emocional como ativos estratégicos",
        actionNow:
          "Encerre reuniões 5 minutos antes da hora cheia para permitir pausas reais de respiração e movimento.",
        indicator: "Queda na fadiga de reuniões e maior qualidade nas decisões.",
      },
      educacao: {
        headline: "Integre corpo, curiosidade e acolhimento na rotina escolar",
        actionNow:
          "Antes de iniciar um tema denso, faça 60 segundos de espreguiçamento + uma pergunta instigante de curiosidade.",
        indicator: "Turma mais desperta, focada e emocionalmente receptiva.",
      },
    },
    microExperiment: {
      title: "Experimento de 90 Segundos · Check-in Integral SPIRE",
      durationSec: 90,
      whyItWorks:
        "Dar 'permissão para ser humano' reduz imediatamente a ativação de autocrítica na amígdala e libera energia para um cuidado prático.",
      steps: [
        "Solte os ombros e perceba como está seu corpo agora (Físico) e qual emoção está presente sem julgá-la (Emocional).",
        "Agradeça mentalmente por 1 pessoa ou aprendizado desta semana (Relacional / Intelectual).",
        "Escreva 1 micro-ritual gentil que você vai cumprir hoje para cuidar do seu equilíbrio integral.",
      ],
      promptLabel: "Meu micro-ritual SPIRE de hoje:",
      promptPlaceholder:
        "Ex.: Hoje às 17h vou fazer uma pausa de 10 minutos sem telas para caminhar e respirar...",
    },
    quickCheck: {
      question:
        "O que significa o princípio da 'Permissão para Ser Humano' no pilar Emocional do método SPIRE?",
      options: [
        "Aceitar que emoções difíceis fazem parte da vida, acolhendo-as sem culpa para agir com sabedoria",
        "Evitar qualquer responsabilidade ou meta desafiadora",
        "Reprimir tristeza e frustração para manter a imagem positiva diante dos outros",
      ],
      correctIndex: 0,
      feedback:
        "Isso mesmo! Quando paramos de brigar contra o fato de sentir emoções humanas difíceis, abrimos espaço real para a regulação emocional e a alegria genuína.",
    },
    anchorQuote: {
      quote:
        "A felicidade integral não é um destino distante — é um caminho construído por pequenos rituais que honram mente, corpo, vínculos e propósito.",
      author: "Tal Ben-Shahar",
      work: "Happier, No Matter What · Método SPIRE",
    },
  },

  "m1-5": {
    moduleId: "m1-5",
    diagramKind: "broaden_spiral",
    diagramHeading: "Espiral Ascendente Broaden-and-Build + Hedonia vs. Eudaimonia",
    diagramSubheading:
      "Explore como emoções positivas ampliam repertórios (Barbara Fredrickson) e como prazer e propósito se equilibram.",
    diagramNodes: [
      {
        id: "broaden",
        badge: "Fase 01 · Ampliar",
        title: "Broaden (Expansão Cognitiva)",
        subtitle: "Mais criatividade, visão ampla e abertura",
        explanation:
          "Enquanto o medo estreita o foco para luta-ou-fuga, emoções positivas (alegria, interesse, serenidade, gratidão) expandem a atenção visual, o pensamento criativo e a empatia.",
        practicalExample:
          "Abrir uma sessão de resolução de problemas celebrando um pequeno acerto ajuda o grupo a enxergar mais soluções.",
        colorHex: "#FFBD0C",
      },
      {
        id: "build",
        badge: "Fase 02 · Construir",
        title: "Build (Recursos Duradouros)",
        subtitle: "Resiliência, saúde e vínculos permanentes",
        explanation:
          "Os momentos positivos passam, mas os recursos construídos durante eles — amizades, conhecimentos, saúde cardiovascular e resiliência — permanecem disponíveis para futuras crises.",
        practicalExample:
          "Cultivar gratidão e cooperação em semanas tranquilas cria o 'colchão emocional' que sustenta a equipe em momentos difíceis.",
        colorHex: "#4EAD2B",
      },
      {
        id: "undoing",
        badge: "Fase 03 · Recuperar",
        title: "Efeito Desfazer (Undoing Effect)",
        subtitle: "Recuperação acelerada do estresse",
        explanation:
          "Experimentos de Fredrickson & Levenson mostram que emoções positivas genuínas aceleram o retorno da frequência cardíaca e pressão arterial ao equilíbrio após um evento estressante.",
        practicalExample:
          "Após uma conversa tensa, fazer uma pausa breve de humor leve, natureza ou respiração serena.",
        colorHex: "#00C2CB",
      },
      {
        id: "hedonia",
        badge: "Eixo A · Prazer",
        title: "Bem-Estar Hedônico",
        subtitle: "Conforto, leveza e deleite no presente",
        explanation:
          "Ligado ao prazer, diversão e alívio imediato. É saudável e saboroso, mas sozinho sofre rápida adaptação hedônica ('acostumamos' rápido).",
        practicalExample:
          "Curtir um bom filme, uma comida saborosa ou um momento de descanso merecido.",
        colorHex: "#FEA917",
      },
      {
        id: "eudaimonia",
        badge: "Eixo B · Propósito",
        title: "Bem-Estar Eudaimônico",
        subtitle: "Significado, crescimento e contribuição",
        explanation:
          "Ligado a propósito, virtude e desenvolvimento profundo. Resiste muito melhor à adaptação hedônica e está associado a perfis imunológicos mais favoráveis (Fredrickson et al., 2013).",
        practicalExample:
          "Dedicar tempo a um projeto educativo, voluntariado ou vínculo que transforma vidas — unindo leveza e sentido.",
        colorHex: "#D71765",
      },
    ],
    depthLenses: {
      essencial: {
        readingTime: "2 min",
        summary:
          "A Teoria Broaden-and-Build (Barbara Fredrickson) prova que emoções positivas não são luxo: elas ampliam nossa inteligência criativa, aceleram a recuperação do estresse e constroem resiliência duradoura — especialmente quando equilibramos Hedonia (prazer) e Eudaimonia (propósito).",
        bullets: [
          "Ampliar (Broaden): emoções positivas abrem o campo mental e criativo.",
          "Construir (Build): criam recursos físicos, intelectuais e sociais que ficam para a vida toda.",
          "Equilíbrio ouro: prazer consciente no presente + propósito que transcende o momento.",
        ],
      },
      completo: {
        readingTime: "5 min",
        summary:
          "Barbara Fredrickson revolucionou a ciência das emoções ao responder 'para que servem as emoções positivas na evolução humana?'. Em paralelo, a pesquisa contemporânea mostra que a combinação equilibrada de Hedonia e Eudaimonia gera a chamada 'vida plena' (Huta & Ryan, 2010).",
        bullets: [
          "As 10 emoções positivas-chave de Fredrickson: Alegria, Gratidão, Serenidade, Interesse, Esperança, Orgulho saudável, Diversão, Inspiração, Admiração (Awe) e Amor.",
          "Undoing Effect: emoções positivas ajudam o sistema cardiovascular a se recuperar mais rápido após estresse agudo.",
          "Adaptação hedônica explica por que compras e prazeres isolados perdem brilho rápido, enquanto experiências e propósito continuam nutrindo.",
        ],
      },
      cientista: {
        readingTime: "4 min · Rigor",
        summary:
          "Fredrickson (2001, 2013) estruturou a teoria Broaden-and-Build com experimentos psicofisiológicos e intervenções longitudinais (como meditação de bondade amorosa). Nota de rigor: a antiga razão matemática rígida '3:1' de Losada foi revisada cientificamente (Brown, Sokal & Friedman, 2013) — o que permanece amplamente validado é o mecanismo qualitativo da espiral ascendente.",
        bullets: [
          "Referência: Fredrickson, B. L. (2001). The role of positive emotions in positive psychology. American Psychologist, 56(3), 218–226.",
          "Hedonia vs. Eudaimonia: Huta, V., & Ryan, R. M. (2010). Pursuing pleasure or virtue: The differential and overlapping well-being benefits of hedonic and eudaimonic motives. Journal of Happiness Studies.",
          "Transparência científica (PAA): ensinar ciência inclui atualizar conceitos superados e manter foco nas evidências replicadas.",
        ],
      },
    },
    conceptCarousel: [
      {
        id: "m1-5-c1",
        indexLabel: "01",
        kicker: "Barbara Fredrickson · Fase Ampliar",
        title: "Broaden: Mente Aberta & Criativa",
        lensCopy: {
          essencial:
            "Enquanto o medo fecha o foco para sobreviver, emoções como gratidão, interesse e admiração ampliam seu campo visual, criatividade e empatia.",
          completo:
            "As 10 emoções positivas-chave de Fredrickson expandem o repertório de pensamentos e ações, destravando soluções inovadoras em grupo.",
          cientista:
            "Experimentos de rastreamento ocular e cognição (Fredrickson & Branigan, 2005) evidenciam ampliação mensurável da atenção global sob afeto positivo genuíno.",
        },
        imageKey: "florescimento",
        petalHex: "#FFBD0C",
        cta: {
          type: "ted",
          tedId: "TED-010",
          label: "Assistir TED de David Steindl-Rast (Gratidão)",
        },
      },
      {
        id: "m1-5-c2",
        indexLabel: "02",
        kicker: "Fase Construir · Undoing Effect",
        title: "Build: Recursos para a Vida Toda",
        lensCopy: {
          essencial:
            "Os momentos positivos passam, mas os recursos que eles constroem — saúde, amizades e resiliência — ficam com você para atravessar futuras crises.",
          completo:
            "O Efeito Desfazer (Undoing Effect) comprova que micro-momentos positivos aceleram a recuperação cardiovascular após episódios intensos de estresse.",
          cientista:
            "Fredrickson & Levenson (1998) e estudos longitudinais (Fredrickson et al., 2008) documentam ganhos cumulativos em tônus vagal, resiliência e suporte social.",
        },
        imageKey: "vinculos",
        petalHex: "#4EAD2B",
        cta: {
          type: "ted",
          tedId: "TED-003",
          label: "Assistir TED de Robert Waldinger aqui",
        },
      },
      {
        id: "m1-5-c3",
        indexLabel: "03",
        kicker: "Equilíbrio Ouro · Huta & Ryan",
        title: "Hedonia + Eudaimonia",
        lensCopy: {
          essencial:
            "A vida plena não escolhe entre prazer OU propósito: ela combina a leveza do presente (Hedonia) com significado duradouro (Eudaimonia).",
          completo:
            "A adaptação hedônica explica por que compras isoladas perdem o brilho rápido, enquanto vínculos, aprendizado e contribuição continuam nutrindo.",
          cientista:
            "Huta & Ryan (2010) demonstram que a combinação sinérgica de motivos hedônicos e eudaimônicos produz os escores mais elevados de vitalidade e satisfação global.",
        },
        imageKey: "ted_stage",
        petalHex: "#D71765",
        cta: {
          type: "ted",
          tedId: "TED-004",
          label: "Assistir TED de Dan Gilbert (Ciência da Felicidade)",
        },
      },
    ],
    mythCards: [
      {
        id: "m1-5-myth-1",
        myth: "“Hedonia (prazer) é ruim e devemos buscar apenas sacrifício e Eudaimonia.”",
        science:
          "Pesquisas de Huta & Ryan (2010) mostram que pessoas que cultivam AMBOS — prazer saudável (Hedonia) e propósito (Eudaimonia) — apresentam os níveis mais altos de bem-estar global.",
        citation: "Huta & Ryan (2010) · Journal of Happiness Studies",
        petalHex: "#FEA917",
      },
      {
        id: "m1-5-myth-2",
        myth: "“Emoções positivas são apenas 'enfeite' emocional sem efeito prático na performance ou saúde.”",
        science:
          "A teoria Broaden-and-Build demonstra ganhos mensuráveis em criatividade, flexibilidade cognitiva, recuperação cardiovascular do estresse e construção de vínculos protetores.",
        citation: "Fredrickson (2001, 2013) · American Psychologist",
        petalHex: "#D71765",
      },
    ],
    glossary: [
      {
        term: "Adaptação Hedônica",
        etymology: "Brickman & Campbell (1971) · 'Esteira Hedônica'",
        definition:
          "Tendência natural de nos acostumarmos rapidamente a novos bens ou confortos, fazendo o pico de prazer voltar ao patamar anterior.",
        example:
          "A euforia por um celular novo dura poucos dias, mas uma amizade cultivada ou um aprendizado continua gerando bem-estar por anos.",
      },
      {
        term: "Efeito Desfazer (Undoing Effect)",
        etymology: "Fredrickson & Levenson (1998)",
        definition:
          "Capacidade das emoções positivas genuínas de acelerar a recuperação fisiológica do corpo após episódios de estresse ou ansiedade.",
        example:
          "Sentir alívio físico real ao rir de forma acolhedora com alguém querido depois de um dia tenso.",
      },
      {
        term: "Admiração (Awe)",
        etymology: "Uma das 10 emoções positivas de Fredrickson & Keltner",
        definition:
          "Sensação de maravilhamento diante da natureza, da arte ou da generosidade humana que reduz o foco egocêntrico e amplia a generosidade.",
        example:
          "Parar para contemplar o pôr do sol ou uma obra musical com atenção plena.",
      },
    ],
    lifeContexts: {
      pessoal: {
        headline: "Combine 1 gesto hedônico + 1 gesto eudaimônico no seu fim de semana",
        actionNow:
          "Planeje algo gostoso e leve (Hedonia) junto com algo que contribua ou conecte você a alguém importante (Eudaimonia).",
        indicator: "Sensação simultânea de leveza e profundidade ao fechar a semana.",
      },
      trabalho: {
        headline: "Ative micro-momentos de curiosidade e admiração antes de criar",
        actionNow:
          "Antes de sessões de inovação, compartilhe um exemplo inspirador por 2 minutos para acionar o efeito 'Broaden' no grupo.",
        indicator: "Mais ideias originais e menor rigidez defensiva nas discussões.",
      },
      educacao: {
        headline: "Use admiração e interesse para potencializar a memória dos alunos",
        actionNow:
          "Inicie a aula com um fenômeno surpreendente ou história real que desperte assombro positivo (Awe).",
        indicator: "Retenção mais longa e curiosidade espontânea após a aula.",
      },
    },
    microExperiment: {
      title: "Experimento de 90 Segundos · Acionando a Espiral Ascendente",
      durationSec: 90,
      whyItWorks:
        "Micro-momentos de gratidão ou admiração (Awe) ampliam imediatamente o repertório cognitivo e reduzem a reatividade ao estresse.",
      steps: [
        "Escolha uma das 10 emoções de Fredrickson para notar hoje: Gratidão, Serenidade, Interesse, Esperança ou Admiração.",
        "Lembre-se de 1 cena concreta recente que despertou essa emoção em você — visualize detalhes por 20 segundos.",
        "Registre abaixo como esse recurso pode ajudar você a enfrentar um desafio desta semana com mais leveza.",
      ],
      promptLabel: "Emoção positiva escolhida + recurso que ela fortalece em mim:",
      promptPlaceholder:
        "Ex.: Admiração pela natureza — me ajuda a lembrar que meus problemas cabem em uma perspectiva maior...",
    },
    quickCheck: {
      question:
        "Segundo a Teoria Broaden-and-Build de Barbara Fredrickson, qual é a função evolutiva central das emoções positivas?",
      options: [
        "Eliminar completamente o estresse para que nunca sintamos medo",
        "Ampliar repertórios de pensamento e ação no presente para construir recursos duradouros de saúde, criatividade e vínculos",
        "Substituir o propósito de vida por buscas puramente hedônicas",
      ],
      correctIndex: 1,
      feedback:
        "Excelente! Emoções positivas abrem nossa mente no curto prazo ('Broaden') e constroem recursos duradouros de resiliência e conexão no longo prazo ('Build').",
    },
    anchorQuote: {
      quote:
        "As emoções positivas abrem nosso coração e nossa mente, permitindo-nos descobrir e construir novas habilidades, novos laços e novas formas de florescer.",
      author: "Barbara L. Fredrickson",
      work: "Positivity · Teoria Broaden-and-Build (2001/2009)",
    },
  },
};

/**
 * Retorna o blueprint de 9 inovações instrucionais para qualquer módulo das 7 Formações.
 * Módulos m1-1 a m1-5 possuem curadoria autoral completa; módulos das Formações 02 a 07
 * geram automaticamente uma estrutura consistente com base nos metadados do módulo.
 */
export function getModuleLearningBlueprint(
  moduleId: string,
  fallbackMeta?: {
    title?: string;
    subtitle?: string;
    keyInsight?: string;
    scientist?: string;
    reference?: string;
  },
): ModuleLearningBlueprint {
  const normalized = moduleId.trim().toLowerCase();
  const exact = MODULE_LEARNING_BLUEPRINTS[normalized];
  if (exact) return exact;

  const title = fallbackMeta?.title || "Ciência da Felicidade Aplicada";
  const subtitle =
    fallbackMeta?.subtitle || "Da evidência científica à transformação prática cotidiana";
  const keyInsight =
    fallbackMeta?.keyInsight ||
    "Conectar evidências científicas a micro-ações cotidianas gera bem-estar sustentável.";
  const scientist = fallbackMeta?.scientist || "Pesquisa em Ciência da Felicidade";
  const reference = fallbackMeta?.reference || "Referências auditadas do ecossistema FPT";

  return {
    moduleId: normalized || "m1-1",
    diagramKind: "pillars_balance",
    diagramHeading: `Mapa Visual do Módulo · ${title}`,
    diagramSubheading:
      "Explore os 3 movimentos essenciais para compreender e aplicar este tema com clareza.",
    diagramNodes: [
      {
        id: "fundamento",
        badge: "01 · Base",
        title: "Fundamento Científico",
        subtitle: scientist,
        explanation: keyInsight,
        practicalExample:
          "Use o conceito central como lente para observar uma situação real da sua semana.",
        colorHex: "#FEA917",
      },
      {
        id: "mecanismo",
        badge: "02 · Mecanismo",
        title: "Como Funciona na Prática",
        subtitle: subtitle,
        explanation:
          "A transformação acontece quando teoria encontra repetição gentil em contextos reais — pessoais, educativos ou organizacionais.",
        practicalExample:
          "Escolha um ritual simples de 5 minutos vinculado a uma rotina já existente.",
        colorHex: "#00C2CB",
      },
      {
        id: "impacto",
        badge: "03 · Impacto",
        title: "Efeito Coletivo & Sustentável",
        subtitle: "Bem-estar individual + sistêmico",
        explanation:
          "Cuidar de si fortalece a qualidade das relações e inspira ambientes mais seguros, éticos e criativos.",
        practicalExample:
          "Compartilhe uma descoberta deste módulo com alguém da sua equipe ou família hoje.",
        colorHex: "#4EAD2B",
      },
    ],
    depthLenses: {
      essencial: {
        readingTime: "2 min",
        summary: keyInsight,
        bullets: [
          `Tema central: ${title}.`,
          `Referência científica principal: ${scientist}.`,
          "Foco em aplicação prática imediata sem perder rigor.",
        ],
      },
      completo: {
        readingTime: "5 min",
        summary: `${subtitle}. ${keyInsight}`,
        bullets: [
          "Integra reflexão conceitual, exemplos reais e exercícios de fixação.",
          "Conectado às 10 dinâmicas ativas e ao Estúdio TED com diploma.",
          `Fonte de referência: ${reference}.`,
        ],
      },
      cientista: {
        readingTime: "4 min · Rigor",
        summary: `Análise ancorada em ${scientist} (${reference}), respeitando o Protocolo Anti-Alucinação (PAA) e contextualização sociocultural.`,
        bullets: [
          `Citação-âncora: ${reference}.`,
          "Recomenda-se observar sempre fatores individuais, relacionais e institucionais em conjunto.",
        ],
      },
    },
    conceptCarousel: [
      {
        id: `${normalized}-c1`,
        indexLabel: "01",
        kicker: `Fundamento · ${scientist}`,
        title: title.split(":")[0].trim(),
        lensCopy: {
          essencial: keyInsight,
          completo: `${subtitle}. ${keyInsight}`,
          cientista: `Evidência ancorada em ${scientist} (${reference}), integrando rigor metodológico e aplicabilidade prática.`,
        },
        imageKey: "observatorio",
        petalHex: "#FEA917",
        cta: {
          type: "diagram_node",
          nodeId: "fundamento",
          label: "Explorar no Mapa Interativo",
        },
      },
      {
        id: `${normalized}-c2`,
        indexLabel: "02",
        kicker: "Evidência em Vídeo · Estúdio TED",
        title: "Da Ciência à Vida Real",
        lensCopy: {
          essencial:
            "Conecte a pesquisa deste módulo a palestras TED curadas com legenda PT-BR, atividades e Diploma do Bem-Estar na própria página.",
          completo:
            "Assistir a cientistas de referência explicando suas descobertas acelera a compreensão e gera repertório para aplicar em casa, na escola e no trabalho.",
          cientista:
            "Curadoria auditada de 45 TED Talks com notas de rigor científico (PAA) e avaliação de recuperação ativa integrada.",
        },
        imageKey: "ted_stage",
        petalHex: "#00C2CB",
        cta: {
          type: "dynamic",
          dynamicId: "videolab",
          label: "Abrir VideoLab TED + Diploma",
        },
      },
      {
        id: `${normalized}-c3`,
        indexLabel: "03",
        kicker: "Consolidação Ativa · +30 FTs",
        title: "Prática & Transferência",
        lensCopy: {
          essencial:
            "Transforme leitura em memória de longo prazo alternando flashcards 3D, micro-experimentos e diálogo com a Mentora AlegrIA.",
          completo:
            "A ciência da aprendizagem comprova que testar o próprio entendimento multiplica a retenção em comparação à leitura passiva.",
          cientista:
            "Efeito de testagem (Roediger & Karpicke, 2006): recuperação ativa + aplicação contextual consolidam circuitos duradouros de mudança de hábito.",
        },
        imageKey: "florescimento",
        petalHex: "#4EAD2B",
        cta: {
          type: "dynamic",
          dynamicId: "flashcards",
          label: "Praticar Flashcards 3D agora",
        },
      },
    ],
    mythCards: [
      {
        id: `${normalized}-myth-1`,
        myth: "“Basta ler a teoria uma vez para mudar hábitos de bem-estar.”",
        science:
          "A neurociência da aprendizagem mostra que a retenção e a mudança real dependem de recuperação ativa (flashcards, quiz) e micro-experimentos aplicados no cotidiano.",
        citation: "Roediger & Karpicke (2006) · Fiorella & Mayer (2015)",
        petalHex: "#00C2CB",
      },
      {
        id: `${normalized}-myth-2`,
        myth: "“Bem-estar é uma responsabilidade isolada do indivíduo, independente do ambiente.”",
        science:
          "Estudos contemporâneos comprovam que contextos sociais, escolares e organizacionais saudáveis potencializam dramaticamente as práticas individuais.",
        citation: "Lomas et al. (2021) · Third Wave Positive Psychology",
        petalHex: "#4EAD2B",
      },
    ],
    glossary: [
      {
        term: "Florescimento",
        etymology: "Flourishing · Keyes & Seligman",
        definition:
          "Estado de alto bem-estar emocional, psicológico e social, indo além da mera ausência de doença.",
        example:
          "Sentir vitalidade, propósito e conexão genuína nas atividades da semana.",
      },
      {
        term: "Recuperação Ativa",
        etymology: "Active Recall · Ciência da Aprendizagem",
        definition:
          "Esforço de lembrar e aplicar um conceito com suas próprias palavras, multiplicando a consolidação na memória.",
        example:
          "Responder a um flashcard ou explicar a ideia principal do módulo para um colega.",
      },
    ],
    lifeContexts: {
      pessoal: {
        headline: "Traga este aprendizado para um gesto concreto hoje",
        actionNow: "Escolha 1 ideia deste módulo e aplique em uma decisão simples nas próximas 24h.",
        indicator: "Maior clareza e sensação de coerência pessoal.",
      },
      trabalho: {
        headline: "Transforme conceito em cultura prática de equipe",
        actionNow: "Leve 1 pergunta deste módulo para abrir a próxima conversa com seu time.",
        indicator: "Diálogos mais humanos, claros e produtivos.",
      },
      educacao: {
        headline: "Estimule curiosidade e aplicação com estudantes",
        actionNow: "Convide a turma a dar um exemplo real do conceito na própria rotina.",
        indicator: "Aprendizagem significativa com engajamento ativo.",
      },
    },
    microExperiment: {
      title: "Experimento de 90 Segundos · Ponte da Teoria à Ação",
      durationSec: 90,
      whyItWorks:
        "Traduzir um conceito em intenção concreta aumenta significativamente a chance de aplicação real.",
      steps: [
        "Releia a síntese central deste módulo com calma.",
        "Pense em uma situação real que você vai viver nas próximas 48 horas.",
        "Registre em 1 frase como aplicará este aprendizado nessa situação.",
      ],
      promptLabel: "Minha micro-aplicação nas próximas 48h:",
      promptPlaceholder: "Ex.: Na minha próxima reunião/aula, vou aplicar...",
    },
    quickCheck: {
      question: "Qual prática mais acelera a transformação deste conhecimento em bem-estar vivido?",
      options: [
        "Decorar definições sem conectá-las à rotina",
        "Combinar compreensão conceitual com micro-experimentos, recuperação ativa e reflexão contextual",
        "Esperar condições perfeitas para começar a praticar",
      ],
      correctIndex: 1,
      feedback:
        "Exato! Ciência da felicidade ganha vida quando une entendimento claro, prática pequena e constância gentil.",
    },
    anchorQuote: {
      quote: keyInsight,
      author: scientist,
      work: reference,
    },
  };
}
