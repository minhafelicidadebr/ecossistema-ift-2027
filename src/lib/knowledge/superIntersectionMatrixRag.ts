/**
 * Super Matriz de Intersecção Orientada por Dados, RAG Canônico & Ledger Federado (v4.0)
 *
 * Conecta de forma auditável e determinística:
 * - Os 6 instrumentos oficiais (Mini PERMA+V, FIB-T, FIB Cidades, COPSOQ II, VIA/EFC, NR-1 5×5)
 *   + intervenções Oxford Work Wellbeing Playbook 2.0 (DRIVER);
 * - Projeção completa nas 4 faixas padronizadas (Fraco, Médio, Bom, Muito Bom);
 * - Prescrições em 4 camadas acionáveis (Micro-prática 1–10 min, Conteúdo Científico,
 *   Trilha SaaS APP-01/APP-02/APP-03 e Medida Coletiva NR-1/DRIVER);
 * - Cenários fictícios ilustrativos de aplicação com proteção real de privacidade (k ≥ 5);
 * - Avaliador Federado de Eventos de Aprendizagem (xAPI) sem conflito entre SaaS.
 *
 * Módulo 100% isomórfico (Express backend + React + Vitest).
 */

import {
  BENCHMARK_METHODOLOGIES_9,
  SCIENTIFIC_BIBLIOGRAPHY_REGISTRY,
  getReferencesByCodes,
  type AssessmentInstrumentId,
  type ScientificReferenceRecord,
} from "./scientificBibliographyRegistry.ts";
import {
  ASSESSMENT_PLUGIN_REGISTRY,
  CANONICAL_4_TIERS,
  classifyCanonicalTier,
  evaluateCohortPrivacyGuard,
  normalizeCopsoqSubscale,
  normalizeFibCidadesScore,
  normalizeFibTScore,
  normalizeMiniPermaDimension,
  normalizeNr1RiskMatrix,
  normalizeViaStrength,
  type CanonicalScoreTier,
  type CohortPrivacyGuardResult,
  type EcosystemTargetApp,
  type NormalizedScoreResult,
  type ParticipantAudienceProfile,
} from "./psychometricNormalizer.ts";

export interface TierPrescriptionBlueprint {
  readonly tier: CanonicalScoreTier;
  readonly diagnosticNarrativePtBr: string;
  readonly layer1MicroPractice: {
    readonly titlePtBr: string;
    readonly durationLabel: string;
    readonly hubPath: string;
    readonly actionPtBr: string;
  };
  readonly layer2ScientificContent: {
    readonly interactiveArticleId: string;
    readonly interactiveArticleTitle: string;
    readonly tedCode: string;
    readonly tedTitlePtBr: string;
  };
  readonly layer3SaasTrack: {
    readonly app01Module: string;
    readonly app02Module: string;
    readonly app03Action: string;
  };
  readonly layer4CollectiveNr1Driver: {
    readonly oxfordDriverPillar: string;
    readonly collectiveInterventionPtBr: string;
    readonly nr1HierarchyLevel: string;
    readonly suggestedDeadlinePtBr: string;
  };
  readonly viaCatalystStrength: string;
  readonly safetyGuardrailPtBr: string;
  readonly evidenceCodes: readonly string[];
}

export interface MatrixIndicatorNode {
  readonly id: string;
  readonly code: string;
  readonly instrumentId: AssessmentInstrumentId;
  readonly instrumentShortLabel: string;
  readonly indicatorNamePtBr: string;
  readonly domainGroupPtBr: string;
  readonly polarity: "protective" | "risk_exposure";
  readonly nativeScaleHintPtBr: string;
  readonly plainExplanationPtBr: string;
  readonly crosswalkSummaryPtBr: string;
  readonly targetAudiences: readonly ParticipantAudienceProfile[];
  readonly tiers: Record<CanonicalScoreTier, TierPrescriptionBlueprint>;
}

function buildFourTiers(config: {
  indicatorLabel: string;
  fracoDiag: string;
  medioDiag: string;
  bomDiag: string;
  muitoBomDiag: string;
  microFraco: TierPrescriptionBlueprint["layer1MicroPractice"];
  microMedio: TierPrescriptionBlueprint["layer1MicroPractice"];
  microBom: TierPrescriptionBlueprint["layer1MicroPractice"];
  microMuitoBom: TierPrescriptionBlueprint["layer1MicroPractice"];
  contentLow: TierPrescriptionBlueprint["layer2ScientificContent"];
  contentHigh: TierPrescriptionBlueprint["layer2ScientificContent"];
  saasLow: TierPrescriptionBlueprint["layer3SaasTrack"];
  saasHigh: TierPrescriptionBlueprint["layer3SaasTrack"];
  driverPillar: string;
  collectiveFraco: string;
  collectiveMedio: string;
  collectiveBom: string;
  collectiveMuitoBom: string;
  viaCatalyst: string;
  guardrailFraco: string;
  guardrailStandard: string;
  evidenceCodes: readonly string[];
}): Record<CanonicalScoreTier, TierPrescriptionBlueprint> {
  return {
    fraco: {
      tier: "fraco",
      diagnosticNarrativePtBr: config.fracoDiag,
      layer1MicroPractice: config.microFraco,
      layer2ScientificContent: config.contentLow,
      layer3SaasTrack: config.saasLow,
      layer4CollectiveNr1Driver: {
        oxfordDriverPillar: config.driverPillar,
        collectiveInterventionPtBr: config.collectiveFraco,
        nr1HierarchyLevel: "Nível 1–2 · Eliminar/Substituir perigo e Proteção Coletiva",
        suggestedDeadlinePtBr: "Ação imediata (ou < 3 meses em Risco Alto)",
      },
      viaCatalystStrength: config.viaCatalyst,
      safetyGuardrailPtBr: config.guardrailFraco,
      evidenceCodes: config.evidenceCodes,
    },
    medio: {
      tier: "medio",
      diagnosticNarrativePtBr: config.medioDiag,
      layer1MicroPractice: config.microMedio,
      layer2ScientificContent: config.contentLow,
      layer3SaasTrack: config.saasLow,
      layer4CollectiveNr1Driver: {
        oxfordDriverPillar: config.driverPillar,
        collectiveInterventionPtBr: config.collectiveMedio,
        nr1HierarchyLevel: "Nível 3 · Organização do Trabalho e Medidas Administrativas",
        suggestedDeadlinePtBr: "Plano de ação estruturado (< 9 meses)",
      },
      viaCatalystStrength: config.viaCatalyst,
      safetyGuardrailPtBr: config.guardrailStandard,
      evidenceCodes: config.evidenceCodes,
    },
    bom: {
      tier: "bom",
      diagnosticNarrativePtBr: config.bomDiag,
      layer1MicroPractice: config.microBom,
      layer2ScientificContent: config.contentHigh,
      layer3SaasTrack: config.saasHigh,
      layer4CollectiveNr1Driver: {
        oxfordDriverPillar: config.driverPillar,
        collectiveInterventionPtBr: config.collectiveBom,
        nr1HierarchyLevel: "Nível 4 · Manutenção Preventiva e Educação Continuada",
        suggestedDeadlinePtBr: "Monitoramento periódico (até 12 meses)",
      },
      viaCatalystStrength: config.viaCatalyst,
      safetyGuardrailPtBr: config.guardrailStandard,
      evidenceCodes: config.evidenceCodes,
    },
    muito_bom: {
      tier: "muito_bom",
      diagnosticNarrativePtBr: config.muitoBomDiag,
      layer1MicroPractice: config.microMuitoBom,
      layer2ScientificContent: config.contentHigh,
      layer3SaasTrack: config.saasHigh,
      layer4CollectiveNr1Driver: {
        oxfordDriverPillar: config.driverPillar,
        collectiveInterventionPtBr: config.collectiveMuitoBom,
        nr1HierarchyLevel: "Fator Protetor Ativo · Boas Práticas PGR e Cultura Multiplicadora",
        suggestedDeadlinePtBr: "Registro de boas práticas + revisão bienal NR-1",
      },
      viaCatalystStrength: config.viaCatalyst,
      safetyGuardrailPtBr:
        `Preservar equilíbrio em ${config.indicatorLabel} para evitar sobreuso ou fadiga silenciosa de quem sustenta o grupo.`,
      evidenceCodes: config.evidenceCodes,
    },
  };
}

export const SUPER_INTERSECTION_MATRIX: readonly MatrixIndicatorNode[] = [
  // ─── 1. MINI PERMA+V (6 DIMENSÕES) ────────────────────────────────────────
  {
    id: "perma_p",
    code: "PERMA-P",
    instrumentId: "mini_perma_v2",
    instrumentShortLabel: "Mini PERMA+V",
    indicatorNamePtBr: "Emoções Positivas (P)",
    domainGroupPtBr: "Florescer Emocional · PERMA+V",
    polarity: "protective",
    nativeScaleHintPtBr: "Soma 4–20 (4 itens Likert 1–5) → Score 0–100",
    plainExplanationPtBr:
      "Frequência de leveza, alegria, apreciação cotidiana e gratidão mesmo diante de dias desafiadores.",
    crosswalkSummaryPtBr:
      "Conecta-se a FIB-T Bem-Estar Psicológico (itens 7, 10, 14), VIA Gratidão/Humor e COPSOQ Sintomas Depressivos (inverso).",
    targetAudiences: ["estudante", "educador", "trabalhador"],
    tiers: buildFourTiers({
      indicatorLabel: "Emoções Positivas (P)",
      fracoDiag:
        "Sinal de baixa reserva emocional recente, frequentemente ligada a cansaço acumulado ou excesso de cobrança. Não representa falha pessoal.",
      medioDiag:
        "Presença alternada de momentos positivos; há espaço para ampliar micro-pausas de apreciação e gratidão específica.",
      bomDiag:
        "Boa frequência de emoções construtivas que amortecem o estresse cotidiano e favorecem aprendizagem e relações.",
      muitoBomDiag:
        "Alta vitalidade afetiva cotidiana, capaz de irradiar clima emocional seguro para colegas, turma ou equipe.",
      microFraco: {
        titlePtBr: "Respiração Fisiológica + 1 Coisa Boa Concreta",
        durationLabel: "3 min",
        hubPath: "/perma",
        actionPtBr: "Faça 5 ciclos de suspiro fisiológico e registre 1 único evento pequeno que trouxe alívio hoje.",
      },
      microMedio: {
        titlePtBr: "Diário das 3 Coisas Boas com Causa",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Anote 3 acontecimentos positivos específicos das últimas 24h e o que tornou cada um possível.",
      },
      microBom: {
        titlePtBr: "Caça ao Tesouro da Beleza (Savoring)",
        durationLabel: "4 min",
        hubPath: "/perma",
        actionPtBr: "Reserve 4 minutos sem telas para saborear deliberadamente uma paisagem, música ou conversa.",
      },
      microMuitoBom: {
        titlePtBr: "Carta-Relâmpago de Gratidão Ativa",
        durationLabel: "6 min",
        hubPath: "/perma",
        actionPtBr: "Envie um agradecimento específico a alguém cujo esforço costuma passar despercebido.",
      },
      contentLow: {
        interactiveArticleId: "happiness-formula-nuance",
        interactiveArticleTitle: "O que realmente move a felicidade (além do mito 50/40/10)",
        tedCode: "TED-004",
        tedTitlePtBr: "Martin Seligman · A nova era da psicologia positiva",
      },
      contentHigh: {
        interactiveArticleId: "cognitive-illusions-miswanting",
        interactiveArticleTitle: "Ilusões cognitivas e adaptação hedônica",
        tedCode: "TED-044",
        tedTitlePtBr: "Shawn Achor · O segredo da felicidade para trabalhar melhor (com ressalva PAA)",
      },
      saasLow: {
        app01Module: "APP-01 · Módulo 1: Ciência das Emoções & Regulação Suave",
        app02Module: "APP-02 · Eixo 1 (m1-2): Psicologia Positiva e Agência Intencional",
        app03Action: "APP-03 · Verificar carga emocional do setor e abrir rituais de reconhecimento (SAGE)",
      },
      saasHigh: {
        app01Module: "APP-01 · Desafio 21 Dias de Savoring e Gratidão",
        app02Module: "APP-02 · Eixo 2 (m2-1): Neuroplasticidade do Afeto Positivo",
        app03Action: "APP-03 · Documentar práticas positivas da equipe como fator protetor no PGR",
      },
      driverPillar: "R · Relationships (Appreciation — Modelo SAGE)",
      collectiveFraco:
        "Reduzir pressão imediata de entregas/provas, criar pausas protegidas na rotina e instituir escuta acolhedora sem julgamento.",
      collectiveMedio:
        "Adotar rituais semanais de reconhecimento específico (modelo SAGE: Sincero, Autêntico, Generoso, Empático) em turmas e equipes.",
      collectiveBom:
        "Consolidar celebrações de aprendizados e marcos coletivos integrados ao calendário escolar ou corporativo.",
      collectiveMuitoBom:
        "Formar embaixadores de clima positivo para compartilhar rituais saudáveis com áreas em transição.",
      viaCatalyst: "Gratidão e Humor (proteção direta contra afeto negativo, r = -0,28 · Alves & Ambiel, 2018)",
      guardrailFraco:
        "Triagem educativa, não diagnóstico clínico. Se tristeza ou desânimo persistirem por semanas, orientar busca por adulto de confiança, psicólogo escolar ou UBS.",
      guardrailStandard:
        "Evitar 'positividade tóxica': validar emoções difíceis enquanto se constroem micro-fontes reais de alívio.",
      evidenceCodes: ["SEL2005", "KERN2015", "BALB2023", "ALVE2018"],
    }),
  },
  {
    id: "perma_e",
    code: "PERMA-E",
    instrumentId: "mini_perma_v2",
    instrumentShortLabel: "Mini PERMA+V",
    indicatorNamePtBr: "Engajamento e Flow (E)",
    domainGroupPtBr: "Foco & Imersão · PERMA+V",
    polarity: "protective",
    nativeScaleHintPtBr: "Soma 4–20 (4 itens Likert 1–5) → Score 0–100",
    plainExplanationPtBr:
      "Capacidade de concentrar-se profundamente, persistir diante de desafios e entrar em estado de fluxo (Flow).",
    crosswalkSummaryPtBr:
      "Cruza com COPSOQ Possibilidades de Desenvolvimento, Oxford DRIVER Autonomia/Job Crafting e VIA Perseverança (r = 0,58).",
    targetAudiences: ["estudante", "educador", "trabalhador"],
    tiers: buildFourTiers({
      indicatorLabel: "Engajamento e Flow (E)",
      fracoDiag:
        "Dificuldade acentuada de concentração, fragmentação atencional ou sensação de desconexão das tarefas atuais.",
      medioDiag:
        "Alternância entre blocos produtivos e dispersão; estrutura simples e blocos curtos tendem a gerar ganho rápido.",
      bomDiag:
        "Boa capacidade de imersão e persistência; ambiente favorável para desafios calibrados e projetos autorais.",
      muitoBomDiag:
        "Alto estado de fluxo e dedicação constante; cuidar para equilibrar imersão profunda com pausas restauradoras.",
      microFraco: {
        titlePtBr: "Bloco Protegido de 15 Minutos (Modo Monotarefa)",
        durationLabel: "15 min",
        hubPath: "/perma",
        actionPtBr: "Escolha 1 micro-tarefa clara, silencie notificações por 15 minutos e celebre o término imediato.",
      },
      microMedio: {
        titlePtBr: "Calibragem Desafio × Habilidade (WOOP)",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Divida uma tarefa travada em um passo de 20 minutos e defina o plano 'Se obstáculo X, então ação Y'.",
      },
      microBom: {
        titlePtBr: "Sessão de Job / Study Crafting com Forças VIA",
        durationLabel: "8 min",
        hubPath: "/perma",
        actionPtBr: "Redesenhe uma atividade rotineira incorporando intencionalmente sua principal força de caráter.",
      },
      microMuitoBom: {
        titlePtBr: "Mentoria de Foco e Proteção de Descanso",
        durationLabel: "6 min",
        hubPath: "/perma",
        actionPtBr: "Compartilhe sua rotina de foco com um colega e agende um intervalo sem telas após o bloco intenso.",
      },
      contentLow: {
        interactiveArticleId: "attention-dopamine-focus",
        interactiveArticleTitle: "Radar da Atenção: por que notificações fragmentam o aprendizado",
        tedCode: "TED-003",
        tedTitlePtBr: "Mihaly Csikszentmihalyi · Flow, o segredo da felicidade",
      },
      contentHigh: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Intenções de implementação (WOOP) e metas sustentáveis",
        tedCode: "TED-003",
        tedTitlePtBr: "Mihaly Csikszentmihalyi · Flow, o segredo da felicidade",
      },
      saasLow: {
        app01Module: "APP-01 · Laboratório Radar da Atenção + Micro-metas de Estudo",
        app02Module: "APP-02 · Eixo 3 (m3-2): Neurociência da Atenção e Flow",
        app03Action: "APP-03 · Auditar interrupções excessivas, reuniões fragmentadas e múltiplas demandas (NR-1)",
      },
      saasHigh: {
        app01Module: "APP-01 · Projeto Co-Design com Forças Assinatura",
        app02Module: "APP-02 · Eixo 4 (m4-3): Job Crafting e Autonomia Criativa",
        app03Action: "APP-03 · Instituir blocos protegidos sem reuniões ('Deep Work Hours') na equipe",
      },
      driverPillar: "I · Independence & Flexibility (Autonomy) + V · Operational Design",
      collectiveFraco:
        "Eliminar multitarefa simultânea imposta, reduzir reuniões improdutivas e definir prioridades claras por turno/semana.",
      collectiveMedio:
        "Implementar blocos de foco protegido e metodologias ativas de aprendizagem/trabalho com feedback rápido.",
      collectiveBom:
        "Estimular oficinas de Job Crafting / autonomia pedagógica para alinhar tarefas às forças de cada pessoa.",
      collectiveMuitoBom:
        "Estabelecer políticas explícitas de pausa para prevenir hiperengajamento exaustivo (workaholism).",
      viaCatalyst: "Perseverança (r = 0,58 com Afeto Positivo) e Curiosidade · Alves & Ambiel (2018)",
      guardrailFraco:
        "Investigar se a falta de foco deriva de privação de sono, sobrecarga externa ou ansiedade antes de sugerir técnicas de produtividade.",
      guardrailStandard:
        "Flow exige equilíbrio real entre desafio e recurso; excesso de cobrança produz ansiedade, não engajamento.",
      evidenceCodes: ["DECI2000", "KERN2015", "BAKK2017", "ALVE2018"],
    }),
  },
  {
    id: "perma_r",
    code: "PERMA-R",
    instrumentId: "mini_perma_v2",
    instrumentShortLabel: "Mini PERMA+V",
    indicatorNamePtBr: "Relacionamentos Positivos (R)",
    domainGroupPtBr: "Vínculos & Pertencimento · PERMA+V",
    polarity: "protective",
    nativeScaleHintPtBr: "Soma 4–20 (4 itens Likert 1–5) → Score 0–100",
    plainExplanationPtBr:
      "Sensação de ser compreendido, contar com apoio em momentos difíceis e pertencer a uma rede segura.",
    crosswalkSummaryPtBr:
      "Cruza com FIB Vitalidade Comunitária, COPSOQ Apoio Social/Comunidade Social e Oxford DRIVER Inclusion & Psychological Safety.",
    targetAudiences: ["estudante", "educador", "trabalhador", "cidadao_gestor"],
    tiers: buildFourTiers({
      indicatorLabel: "Relacionamentos Positivos (R)",
      fracoDiag:
        "Sinal de isolamento percebido ou ausência de rede de apoio próxima. Vínculos seguros são um dos maiores fatores de proteção à saúde.",
      medioDiag:
        "Existem alguns apoios, mas falta constância, escuta profunda ou tempo protegido de convivência sem telas.",
      bomDiag:
        "Rede de apoio ativa e senso de pertencimento consolidado, sustentando coragem e aprendizagem colaborativa.",
      muitoBomDiag:
        "Alto capital social e cuidado recíproco; perfil natural para mediar inclusão e acolher novos integrantes.",
      microFraco: {
        titlePtBr: "Ponte de 1 Mensagem Honesta",
        durationLabel: "3 min",
        hubPath: "/perma",
        actionPtBr: "Envie uma mensagem curta a 1 pessoa de confiança convidando para um café, caminhada ou conversa breve.",
      },
      microMedio: {
        titlePtBr: "Escuta Ativa Construtiva (Sem Tela)",
        durationLabel: "7 min",
        hubPath: "/perma",
        actionPtBr: "Ao ouvir uma boa notícia de alguém hoje, faça 2 perguntas curiosas celebrando o momento antes de mudar de assunto.",
      },
      microBom: {
        titlePtBr: "Micro-Ato de Bondade e Apoio Deliberado",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Ofereça ajuda prática ou reconhecimento genuíno a alguém do seu grupo de estudo ou trabalho.",
      },
      microMuitoBom: {
        titlePtBr: "Anfitrião de Pertencimento (Onboarding Afetivo)",
        durationLabel: "10 min",
        hubPath: "/perma",
        actionPtBr: "Convide alguém recém-chegado ou mais quieto do grupo para participar de uma conversa ou atividade coletiva.",
      },
      contentLow: {
        interactiveArticleId: "harvard-grant-study-relationships",
        interactiveArticleTitle: "Estudo de Harvard (85+ anos): por que bons vínculos protegem corpo e mente",
        tedCode: "TED-001",
        tedTitlePtBr: "Robert Waldinger · O que faz uma boa vida? Lições do estudo mais longo sobre felicidade",
      },
      contentHigh: {
        interactiveArticleId: "harvard-grant-study-relationships",
        interactiveArticleTitle: "Estudo de Harvard: capital social, longevidade e segurança psicológica",
        tedCode: "TED-001",
        tedTitlePtBr: "Robert Waldinger · O que faz uma boa vida?",
      },
      saasLow: {
        app01Module: "APP-01 · Missões Sociais & Rede de Apoio Segura",
        app02Module: "APP-02 · Eixo 5 (m5-1): Ciência dos Vínculos e Segurança Psicológica",
        app03Action: "APP-03 · Investigar isolamento, conflitos interpessoais e clima relacional (Alan et al., 2023)",
      },
      saasHigh: {
        app01Module: "APP-01 · Círculos de Pertencimento e Liderança Juvenil",
        app02Module: "APP-02 · Eixo 5 (m5-4): Culturas Colaborativas e Comunicação Não-Violenta",
        app03Action: "APP-03 · Programa estruturado de mentoria entre pares e rituais de integração",
      },
      driverPillar: "R · Relationships (Inclusion, Belonging, Support & Psychological Safety)",
      collectiveFraco:
        "Criar grupos de acolhimento/mentoria, mapear sinais de exclusão ou assédio e capacitar líderes/docentes em escuta segura.",
      collectiveMedio:
        "Instituir check-ins relacionais breves no início das reuniões/aulas e dinâmicas estruturadas de integração de pares.",
      collectiveBom:
        "Sustentar espaços regulares de troca entre áreas/turmas e rituais inclusivos de reconhecimento coletivo.",
      collectiveMuitoBom:
        "Mobilizar pares experientes como mentores de acolhimento para novos colaboradores ou estudantes ingressantes.",
      viaCatalyst: "Amor (r = 0,47), Inteligência Social (r = 0,43) e Bondade · Alves & Ambiel (2018)",
      guardrailFraco:
        "Em contexto escolar (LGPD Art. 14), incentivar conversa com adulto de confiança/orientação educacional; em empresas, verificar canais sigilosos contra assédio.",
      guardrailStandard:
        "Respeitar perfis introvertidos: pertencimento mede qualidade e segurança do vínculo, não quantidade de eventos sociais.",
      evidenceCodes: ["KERN2015", "ALAN2023", "EDMO2018", "ALVE2018"],
    }),
  },
  {
    id: "perma_m",
    code: "PERMA-M",
    instrumentId: "mini_perma_v2",
    instrumentShortLabel: "Mini PERMA+V",
    indicatorNamePtBr: "Significado e Propósito (M)",
    domainGroupPtBr: "Direção & Contribuição · PERMA+V",
    polarity: "protective",
    nativeScaleHintPtBr: "Soma 4–20 (4 itens Likert 1–5) → Score 0–100",
    plainExplanationPtBr:
      "Clareza sobre valores pessoais e percepção de que estudos, trabalho ou projetos contribuem para algo maior.",
    crosswalkSummaryPtBr:
      "Cruza diretamente com COPSOQ Significado do Trabalho, FIB-T Propósito (item 31), Oxford DRIVER Purpose e VIA Esperança.",
    targetAudiences: ["estudante", "educador", "trabalhador", "cidadao_gestor"],
    tiers: buildFourTiers({
      indicatorLabel: "Significado e Propósito (M)",
      fracoDiag:
        "Sensação de 'piloto automático' ou desconexão entre a rotina diária e aquilo que a pessoa valoriza de verdade.",
      medioDiag:
        "Propósito aparece em momentos pontuais, mas precisa de maior alinhamento prático nas decisões cotidianas.",
      bomDiag:
        "Direção de sentido nítida que funciona como bússola para escolhas, persistência e integridade.",
      muitoBomDiag:
        "Propósito enraizado e senso claro de contribuição coletiva; cuidar para não assumir causas acima da própria energia.",
      microFraco: {
        titlePtBr: "Bússola de 3 Valores Essenciais",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Liste 3 valores inegociáveis para você e identifique 1 pequena escolha amanhã que honre um deles.",
      },
      microMedio: {
        titlePtBr: "Linha de Impacto Beneficiário",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Escreva em 2 frases quem é beneficiado direta ou indiretamente por algo que você aprende ou realiza.",
      },
      microBom: {
        titlePtBr: "Carta do Eu do Futuro (12 Meses)",
        durationLabel: "8 min",
        hubPath: "/future-self",
        actionPtBr: "Visualize onde seus valores terão gerado impacto real daqui a 1 ano e marque o próximo passo concreto.",
      },
      microMuitoBom: {
        titlePtBr: "Projeto de Micro-Contribuição Comunitária",
        durationLabel: "10 min",
        hubPath: "/codesign",
        actionPtBr: "Desenhe uma iniciativa simples que conecte seu propósito a uma necessidade real da escola, equipe ou bairro.",
      },
      contentLow: {
        interactiveArticleId: "cognitive-illusions-miswanting",
        interactiveArticleTitle: "Hedonia vs. Eudaimonia: por que sentido sustenta o bem-estar no longo prazo",
        tedCode: "TED-004",
        tedTitlePtBr: "Martin Seligman · A nova era da psicologia positiva",
      },
      contentHigh: {
        interactiveArticleId: "happiness-formula-nuance",
        interactiveArticleTitle: "Agência intencional, propósito e florescimento sustentável",
        tedCode: "TED-001",
        tedTitlePtBr: "Robert Waldinger · O que faz uma boa vida?",
      },
      saasLow: {
        app01Module: "APP-01 · Estúdio Eu do Futuro & Projeto de Vida",
        app02Module: "APP-02 · Eixo 1 (m1-1): Eudaimonia e Ciência do Propósito",
        app03Action: "APP-03 · Conectar tarefas operacionais ao impacto humano real e revisar metas sem sentido",
      },
      saasHigh: {
        app01Module: "APP-01 · Co-Design de Impacto Escolar e Cidadão",
        app02Module: "APP-02 · Eixo 6 (m6-2): Propósito Organizacional e Teoria U",
        app03Action: "APP-03 · Vincular indicadores de impacto social/ESG aos rituais de equipe",
      },
      driverPillar: "V · Variety & Fulfilment (Purpose)",
      collectiveFraco:
        "Explicitar o porquê de projetos e processos, eliminando retrabalho burocrático que destrói senso de utilidade.",
      collectiveMedio:
        "Promover encontros de conexão com beneficiários finais (clientes, alunos, cidadãos) para tornar o impacto visível.",
      collectiveBom:
        "Alinhar metas setoriais aos valores declarados da instituição com coerência prática da liderança.",
      collectiveMuitoBom:
        "Apoiar programas de voluntariado qualificado e inovação social com proteção de carga horária.",
      viaCatalyst: "Esperança (r = 0,51 com Afeto Positivo) e Espiritualidade/Propósito · Alves & Ambiel (2018)",
      guardrailFraco:
        "Em caso de desesperança intensa ou perda generalizada de sentido, acionar acolhimento humano qualificado e rede de saúde.",
      guardrailStandard:
        "Propósito não deve ser usado como justificativa para horas extras não remuneradas ou sobrecarga emocional.",
      evidenceCodes: ["KERN2015", "REGI2025", "DECI2000", "ALVE2018"],
    }),
  },
  {
    id: "perma_a",
    code: "PERMA-A",
    instrumentId: "mini_perma_v2",
    instrumentShortLabel: "Mini PERMA+V",
    indicatorNamePtBr: "Realização e Autoeficácia (A)",
    domainGroupPtBr: "Progresso & Competência · PERMA+V",
    polarity: "protective",
    nativeScaleHintPtBr: "Soma 4–20 (4 itens Likert 1–5) → Score 0–100",
    plainExplanationPtBr:
      "Clareza de metas, percepção de avanço contínuo e reconhecimento saudável das próprias conquistas.",
    crosswalkSummaryPtBr:
      "Cruza com COPSOQ Autoeficácia e Transparência de Papel, Oxford DRIVER Achievement (Kleingeld et al., 2011) e FIB-T item 2.",
    targetAudiences: ["estudante", "educador", "trabalhador"],
    tiers: buildFourTiers({
      indicatorLabel: "Realização e Autoeficácia (A)",
      fracoDiag:
        "Sensação de estagnação ou metas confusas/desproporcionais que geram autocrítica e paralisia.",
      medioDiag:
        "Há avanços reais, mas falta visibilidade do progresso ou hábito de celebrar pequenas entregas concluídas.",
      bomDiag:
        "Boa capacidade de estruturar metas, acompanhar evolução e construir autoconfiança prática.",
      muitoBomDiag:
        "Forte domínio de execução e progresso; cuidar para não cair em perfeccionismo rígido ou hiperexigência.",
      microFraco: {
        titlePtBr: "Regra da Micro-Vitória de 10 Minutos",
        durationLabel: "10 min",
        hubPath: "/perma",
        actionPtBr: "Reduza uma meta assustadora ao menor passo verificável (ex.: 3 exercícios ou 1 parágrafo) e marque como concluído.",
      },
      microMedio: {
        titlePtBr: "Checklist Visível de Progresso Diário",
        durationLabel: "4 min",
        hubPath: "/perma",
        actionPtBr: "Ao final do dia, registre 2 avanços concretos — mesmo incompletos — antes de listar pendências.",
      },
      microBom: {
        titlePtBr: "Ciclo WOOP Semanal com Revisão de Evidências",
        durationLabel: "6 min",
        hubPath: "/perma",
        actionPtBr: "Defina 1 objetivo semanal claro, antecipe o principal obstáculo e meça o avanço na sexta-feira.",
      },
      microMuitoBom: {
        titlePtBr: "Celebração Coletiva e Calibragem de Perfeccionismo",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Reconheça o esforço de alguém da equipe e pratique encerrar uma tarefa 'bem-feita' sem perfeccionismo excessivo.",
      },
      contentLow: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Ciência das metas realistas: por que quebrar objetivos ativa dopamina saudável",
        tedCode: "TED-004",
        tedTitlePtBr: "Martin Seligman · Florescimento e competência",
      },
      contentHigh: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Metas de equipe e feedback transparente (Kleingeld et al., 2011)",
        tedCode: "TED-003",
        tedTitlePtBr: "Mihaly Csikszentmihalyi · Flow e maestria",
      },
      saasLow: {
        app01Module: "APP-01 · Laboratório WOOP & Trilhas de Pequenas Vitórias",
        app02Module: "APP-02 · Eixo 4 (m4-1): Autoeficácia e Metas Baseadas em Evidência",
        app03Action: "APP-03 · Revisar clareza de papéis, critérios de entrega e feedback de progresso (NR-1)",
      },
      saasHigh: {
        app01Module: "APP-01 · Portfólio de Conquistas & Desafio 21 Dias",
        app02Module: "APP-02 · Eixo 4 (m4-4): Liderança por Objetivos Claros e Reconhecimento",
        app03Action: "APP-03 · Consolidar cadência quinzenal de feedback construtivo e metas transparentes",
      },
      driverPillar: "D · Development & Security (Achievement & Learning)",
      collectiveFraco:
        "Clarificar expectativas de papel, eliminar metas contraditórias e instituir critérios objetivos e justos de acompanhamento.",
      collectiveMedio:
        "Estabelecer rituais curtos de feedback de progresso (não apenas cobrança final) e visibilidade de entregas.",
      collectiveBom:
        "Oferecer trilhas de aprendizagem contínua e planos transparentes de desenvolvimento de competências.",
      collectiveMuitoBom:
        "Reconhecer conquistas coletivas e evitar culturas de competição interna predatória.",
      viaCatalyst: "Perseverança (r = 0,58) e Prudência · Alves & Ambiel (2018)",
      guardrailFraco:
        "Reforçar que desempenho pontual não define valor pessoal; metas inalcançáveis precisam ser revistas pela gestão/escola.",
      guardrailStandard:
        "Equilibrar ambição saudável com capacidade real de execução e descanso.",
      evidenceCodes: ["KLEI2011", "KERN2015", "DECI2000", "ALVE2018"],
    }),
  },
  {
    id: "perma_v",
    code: "PERMA-V",
    instrumentId: "mini_perma_v2",
    instrumentShortLabel: "Mini PERMA+V",
    indicatorNamePtBr: "Vitalidade Física e Energia (V)",
    domainGroupPtBr: "Base Biológica · PERMA+V",
    polarity: "protective",
    nativeScaleHintPtBr: "Soma 4–20 (sono, energia, movimento, alimentação) → Score 0–100",
    plainExplanationPtBr:
      "Qualidade do sono, disposição física diária, movimento acessível, exposição à natureza e regulação do organismo.",
    crosswalkSummaryPtBr:
      "Cruza com FIB-T Saúde & Sono (itens 9, 15, 24, 28, 30), COPSOQ Problemas de Sono/Burnout, Oxford DRIVER Energy e VIA Vitalidade (r = 0,61).",
    targetAudiences: ["estudante", "educador", "trabalhador", "cidadao_gestor"],
    tiers: buildFourTiers({
      indicatorLabel: "Vitalidade Física e Energia (V)",
      fracoDiag:
        "Alerta de exaustão física, sono irregular ou baixa energia basal — impactando diretamente humor, memória e concentração.",
      medioDiag:
        "Alguns hábitos saudáveis presentes, mas com oscilações na semana; ajustar 1 alavanca por vez gera ganho cumulativo.",
      bomDiag:
        "Boa base biológica de sono, movimento e energia que protege contra picos de pressão cotidiana.",
      muitoBomDiag:
        "Alta vitalidade e rotina fisiológica restauradora — o indicador com maior correlação com afeto positivo (r = 0,61).",
      microFraco: {
        titlePtBr: "Protocolo de 7 Dias · Dia 1: Suspiro Cíclico + Luz Natural",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Exponha-se a 10 min de luz natural pela manhã e faça 5 min de suspiro cíclico (Balban et al., 2023).",
      },
      microMedio: {
        titlePtBr: "Caminhada Verde de 20 Minutos + Higiene do Sono",
        durationLabel: "10 min",
        hubPath: "/perma",
        actionPtBr: "Desligue telas 40 min antes de dormir hoje e acumule 120 min semanais em área verde (White et al., 2019).",
      },
      microBom: {
        titlePtBr: "Micro-Pausa Ativa de Movimento (Singh et al., 2023)",
        durationLabel: "10 min",
        hubPath: "/perma",
        actionPtBr: "Inclua 3 blocos semanais de movimento acessível para manter humor estável e foco cognitivo.",
      },
      microMuitoBom: {
        titlePtBr: "Desafio Coletivo de Vitalidade e Prescrição Verde",
        durationLabel: "10 min",
        hubPath: "/perma",
        actionPtBr: "Convide amigos, família ou colegas para uma caminhada ao ar livre sem celular no fim de semana.",
      },
      contentLow: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Sono, luz natural, 120 min na natureza e suspiro fisiológico",
        tedCode: "TED-006",
        tedTitlePtBr: "Neurociência do corpo e autorregulação fisiológica",
      },
      contentHigh: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Protocolo científico de 7 dias de Vitalidade (Walker, White, Singh, Balban)",
        tedCode: "TED-001",
        tedTitlePtBr: "Saúde preventiva e longevidade",
      },
      saasLow: {
        app01Module: "APP-01 · Protocolo de 7 Dias de Ativação de Vitalidade + Atlas Somático",
        app02Module: "APP-02 · Eixo 2 (m2-4): Neurobiologia do Sono, Movimento e Estresse",
        app03Action: "APP-03 · Revisar turnos, horas extras, ergonomia (NR-17) e acordos de desconexão noturna",
      },
      saasHigh: {
        app01Module: "APP-01 · Hábitos Circadianos & Prescrição Verde Escolar",
        app02Module: "APP-02 · Eixo 2 (m2-5): Energia Sustentável e Longevidade",
        app03Action: "APP-03 · Promover pausas ativas, espaços arborizados e cultura de respeito ao descanso",
      },
      driverPillar: "V · Variety & Fulfilment (Energy) + R · Risk, Health & Safety",
      collectiveFraco:
        "Auditar jornadas excessivas, mensagens fora do expediente e condições ergonômicas (NR-17) que impedem recuperação biológica.",
      collectiveMedio:
        "Garantir pausas reais durante o expediente/aulas, hidratação e acordos explícitos de desconexão após o horário.",
      collectiveBom:
        "Integrar caminhadas rápidas, iluminação natural e ergonomia ativa na rotina da escola ou empresa.",
      collectiveMuitoBom:
        "Manter programas comunitários de movimento e áreas verdes acessíveis como padrão institucional.",
      viaCatalyst: "Vitalidade (maior correlação com Afeto Positivo, r = 0,61) e Autorregulação (r = -0,43) · Alves & Ambiel (2018)",
      guardrailFraco:
        "Fadiga persistente, insônia crônica ou dor física frequente exigem encaminhamento para avaliação médica/UBS.",
      guardrailStandard:
        "Adaptar qualquer meta de movimento às condições físicas e de acessibilidade de cada pessoa.",
      evidenceCodes: ["WALK2017", "WHIT2019", "SING2023", "BALB2023", "ALVE2018"],
    }),
  },

  // ─── 2. FIB-T (3 FATORES / 9 DOMÍNIOS — FURTADO, 2020) ────────────────────
  {
    id: "fibt_padrao_educacao_cultura",
    code: "FIBT-F1",
    instrumentId: "fib_t_2020",
    instrumentShortLabel: "FIB-T",
    indicatorNamePtBr: "Fator 1 · Padrão de Vida, Educação e Cultura",
    domainGroupPtBr: "FIB no Trabalho · 12 itens (Furtado, 2020)",
    polarity: "protective",
    nativeScaleHintPtBr: "Média 0,00–4,00 (itens 1, 2, 6, 8, 16, 17, 18, 21, 23, 25, 27, 32) → Score 0–100",
    plainExplanationPtBr:
      "Mede se a renda permite viver com dignidade, planejar projetos futuros e manter acesso à educação contínua e vida cultural.",
    crosswalkSummaryPtBr:
      "Cruza com Oxford DRIVER Compensation & Learning, FIB Cidades Padrão de Vida/Educação/Cultura e ODS 1, 4 e 8.",
    targetAudiences: ["trabalhador", "lider_rh_sst", "educador"],
    tiers: buildFourTiers({
      indicatorLabel: "Padrão de Vida, Educação e Cultura (FIB-T)",
      fracoDiag:
        "Sinal de vulnerabilidade financeira percebida ou restrição severa de acesso a formação contínua, lazer e cultura.",
      medioDiag:
        "Necessidades básicas atendidas com margem estreita; oportunidades de capacitação e acesso cultural ainda irregulares.",
      bomDiag:
        "Estabilidade material funcional associada a engajamento em aprendizagem contínua e experiências culturais.",
      muitoBomDiag:
        "Alta dignidade material, investimento consistente em educação, cultura e participação em ações voluntárias sociais.",
      microFraco: {
        titlePtBr: "Mapa de Recursos Gratuitos & Micro-Aprendizado",
        durationLabel: "5 min",
        hubPath: "/artigos-interativos",
        actionPtBr: "Acesse 1 recurso cultural ou educativo gratuito da plataforma e mapeie benefícios institucionais disponíveis.",
      },
      microMedio: {
        titlePtBr: "Ritual Cultural Mensal (Livro, Filme ou Arte)",
        durationLabel: "6 min",
        hubPath: "/perma",
        actionPtBr: "Agende 1 experiência cultural acessível neste mês e compartilhe uma descoberta com colegas ou família.",
      },
      microBom: {
        titlePtBr: "Plano Pessoal de Educação Continuada",
        durationLabel: "8 min",
        hubPath: "/curso",
        actionPtBr: "Escolha 1 habilidade para aprofundar nos próximos 30 dias usando trilhas estruturadas do ecossistema.",
      },
      microMuitoBom: {
        titlePtBr: "Ação Voluntária ou Mentoria Educativa",
        durationLabel: "10 min",
        hubPath: "/codesign",
        actionPtBr: "Dedique tempo a uma ação voluntária social ou compartilhe livros e aprendizados em rede.",
      },
      contentLow: {
        interactiveArticleId: "happiness-formula-nuance",
        interactiveArticleTitle: "Renda, dignidade material e bem-estar (atualização Kahneman & Killingsworth)",
        tedCode: "TED-012",
        tedTitlePtBr: "Daniel Kahneman · Experiência, memória e bem-estar (com nota PAA)",
      },
      contentHigh: {
        interactiveArticleId: "happiness-formula-nuance",
        interactiveArticleTitle: "Educação ao longo da vida e repertório cultural como fatores de florescimento",
        tedCode: "TED-004",
        tedTitlePtBr: "Martin Seligman · Florescimento humano",
      },
      saasLow: {
        app01Module: "APP-01 · Educação Financeira Positiva e Acesso Cultural Aberto",
        app02Module: "APP-02 · Eixo 7 (m7-1): Economia da Felicidade e Dignidade Material",
        app03Action: "APP-03 · Revisar equidade salarial, benefícios essenciais e subsídio de educação/cultura (DRIVER E)",
      },
      saasHigh: {
        app01Module: "APP-01 · Clube de Leitura, Cinema e Voluntariado Juvenil",
        app02Module: "APP-02 · Eixo 7 (m7-3): Cultura, Educação Permanente e Impacto Social",
        app03Action: "APP-03 · Expandir bolsas de formação, licença cultural e programas de voluntariado corporativo",
      },
      driverPillar: "E · Earnings & Benefits (Compensation) + D · Learning",
      collectiveFraco:
        "Auditar piso de dignidade salarial, benefícios básicos e barreiras financeiras à capacitação — sem substituir remuneração justa por benefícios cosméticos.",
      collectiveMedio:
        "Criar trilha clara de desenvolvimento profissional, convênios culturais e educação financeira sem viés comercial.",
      collectiveBom:
        "Fomentar grupos de estudo, acesso cultural coletivo e incentivos a formação técnica ou superior.",
      collectiveMuitoBom:
        "Estruturar programas de voluntariado apoiado e compartilhamento de conhecimento com a comunidade local.",
      viaCatalyst: "Amor ao Aprendizado e Apreciação da Beleza · Peterson & Seligman (2004)",
      guardrailFraco:
        "Estresse financeiro estrutural exige políticas reais de remuneração e benefícios; evitar responsabilizar o trabalhador individualmente.",
      guardrailStandard:
        "Respeitar privacidade absoluta das respostas individuais na Escala FIB-T (questionário estritamente anônimo).",
      evidenceCodes: ["FURT2020", "REGI2025", "PETE2004"],
    }),
  },
  {
    id: "fibt_bem_estar_tempo",
    code: "FIBT-F2",
    instrumentId: "fib_t_2020",
    instrumentShortLabel: "FIB-T",
    indicatorNamePtBr: "Fator 2 · Bem-Estar, Saúde, Uso do Tempo e Meio Ambiente",
    domainGroupPtBr: "FIB no Trabalho · 12 itens (Furtado, 2020)",
    polarity: "protective",
    nativeScaleHintPtBr: "Média 0,00–4,00 (itens 7, 9, 10, 11, 14, 15, 19, 22, 24, 28, 30, 31) → Score 0–100",
    plainExplanationPtBr:
      "Integra felicidade subjetiva, saúde emocional, sono suficiente, administração equilibrada do tempo, amigos e responsabilidade ambiental.",
    crosswalkSummaryPtBr:
      "Ponte direta entre PERMA (P, R, M, V), COPSOQ Conflito Trabalho-Família/Estresse e Oxford DRIVER Flexibility (STAR).",
    targetAudiences: ["trabalhador", "lider_rh_sst", "educador"],
    tiers: buildFourTiers({
      indicatorLabel: "Bem-Estar, Saúde e Uso do Tempo (FIB-T)",
      fracoDiag:
        "Desequilíbrio severo entre tempo de trabalho e vida pessoal, estresse comprometendo o bem-estar e sono/amizades comprimidos.",
      medioDiag:
        "Rotina parcialmente equilibrada, porém vulnerável a picos de demanda que sacrificam sono, exercício e lazer social.",
      bomDiag:
        "Boa gestão do tempo, estresse sob controle e espaço preservado para saúde física, vínculos e práticas sustentáveis.",
      muitoBomDiag:
        "Equilíbrio integral de tempo, saúde emocional, propósito e responsabilidade socioambiental cotidiana.",
      microFraco: {
        titlePtBr: "Auditoria de 3 Minutos do Tempo Restaurador",
        durationLabel: "3 min",
        hubPath: "/perma",
        actionPtBr: "Bloqueie na agenda 1 janela inegociável de descanso ou conversa com amigos nesta semana.",
      },
      microMedio: {
        titlePtBr: "Protocolo de Desconexão + Pausa Verde",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Defina um ritual de encerramento do expediente e faça uma pausa de 10 min ao ar livre.",
      },
      microBom: {
        titlePtBr: "Hábito Duplo: Movimento + Sustentabilidade",
        durationLabel: "8 min",
        hubPath: "/perma",
        actionPtBr: "Combine deslocamento ativo ou caminhada em parque com 1 prática diária de cuidado ambiental.",
      },
      microMuitoBom: {
        titlePtBr: "Acordo de Equipe de Tempo Saudável",
        durationLabel: "8 min",
        hubPath: "/perma",
        actionPtBr: "Ajude a desenhar normas coletivas que respeitem horários de descanso e reduzam urgências artificiais.",
      },
      contentLow: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Estresse, sono e flexibilidade STAR (Kelly et al., 2014)",
        tedCode: "TED-001",
        tedTitlePtBr: "Robert Waldinger · Relacionamentos e saúde ao longo da vida",
      },
      contentHigh: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Prescrição verde de 120 min/semana e bem-estar sustentável",
        tedCode: "TED-004",
        tedTitlePtBr: "Martin Seligman · Florescimento multidimensional",
      },
      saasLow: {
        app01Module: "APP-01 · Roda da Vida & Protocolo de Vitalidade 7 Dias",
        app02Module: "APP-02 · Eixo 2 (m2-3): Gestão de Energia, Tempo e Regulação do Estresse",
        app03Action: "APP-03 · Implementar flexibilidade estruturada (modelo STAR) e limites de comunicação pós-horário",
      },
      saasHigh: {
        app01Module: "APP-01 · Missões Eco-Positivas e Equilíbrio Digital",
        app02Module: "APP-02 · Eixo 6 (m6-4): Sustentabilidade Pessoal e Socioambiental",
        app03Action: "APP-03 · Integrar metas de uso saudável do tempo e práticas ambientais aos indicadores ESG",
      },
      driverPillar: "I · Independence & Flexibility (STAR Flexibility) + R · Stress",
      collectiveFraco:
        "Redesenhar carga de trabalho e adotar política formal de desconexão e previsibilidade de escalas (Kelly et al., 2014).",
      collectiveMedio:
        "Capacitar gestores em apoio à conciliação trabalho-família e flexibilização de emergências (item 13 FIB-T).",
      collectiveBom:
        "Manter acordos híbridos/flexíveis claros e iniciativas ecológicas participativas no ambiente de trabalho.",
      collectiveMuitoBom:
        "Publicar indicadores de equilíbrio de tempo e bem-estar no relatório anual de sustentabilidade ESG.",
      viaCatalyst: "Autorregulação (r = -0,43 contra Afeto Negativo) e Vitalidade (r = 0,61) · Alves & Ambiel (2018)",
      guardrailFraco:
        "Quando o item 24 ('o estresse não compromete meu bem-estar') pontuar muito baixo no coletivo, abrir investigação NR-1 imediata.",
      guardrailStandard:
        "Flexibilidade só reduz estresse quando acompanhada de limites claros de disponibilidade.",
      evidenceCodes: ["FURT2020", "KELL2014", "WALK2017", "WHIT2019", "SING2023"],
    }),
  },
  {
    id: "fibt_governanca_empresa",
    code: "FIBT-F3",
    instrumentId: "fib_t_2020",
    instrumentShortLabel: "FIB-T",
    indicatorNamePtBr: "Fator 3 · Satisfação com a Empresa e Governança",
    domainGroupPtBr: "FIB no Trabalho · 8 itens (Furtado, 2020)",
    polarity: "protective",
    nativeScaleHintPtBr: "Média 0,00–4,00 (itens 3, 4, 5, 12, 13, 20, 26, 29) → Score 0–100",
    plainExplanationPtBr:
      "Avalia ética organizacional, confiança nos gestores, comunicação interna, transparência de metas, flexibilidade e liberdade de expressão.",
    crosswalkSummaryPtBr:
      "Cruza com COPSOQ Confiança Vertical/Justiça/Liderança, Oxford DRIVER Trust & Employee Voice e NR-1 Participação CIPA.",
    targetAudiences: ["trabalhador", "lider_rh_sst"],
    tiers: buildFourTiers({
      indicatorLabel: "Governança e Confiança Organizacional (FIB-T)",
      fracoDiag:
        "Baixa confiança na liderança, ruído na comunicação interna ou receio de expressar opiniões sem retaliação.",
      medioDiag:
        "Confiança moderada com lacunas de transparência sobre metas, critérios éticos ou acesso igualitário a treinamentos.",
      bomDiag:
        "Ambiente ético, comunicação clara e gestores acessíveis que compartilham estratégias e ouvem a equipe.",
      muitoBomDiag:
        "Alta segurança psicológica, transparência exemplar e participação ativa dos trabalhadores nas decisões.",
      microFraco: {
        titlePtBr: "Checklist de Segurança Psicológica para Reuniões",
        durationLabel: "4 min",
        hubPath: "/perma",
        actionPtBr: "Inicie a reunião convidando explicitamente divergências construtivas e agradecendo quem aponta riscos.",
      },
      microMedio: {
        titlePtBr: "Ritual de Transparência de Metas (5 Minutos)",
        durationLabel: "5 min",
        hubPath: "/curso",
        actionPtBr: "Compartilhe em linguagem simples o 'porquê' das prioridades da semana e abra espaço para dúvidas reais.",
      },
      microBom: {
        titlePtBr: "Ciclo de Escuta Bidirecional (Employee Voice)",
        durationLabel: "8 min",
        hubPath: "/curso",
        actionPtBr: "Recolha 1 sugestão de melhoria de processo da equipe e dê retorno objetivo em até 7 dias.",
      },
      microMuitoBom: {
        titlePtBr: "Governança Participativa com CIPA e Pares",
        durationLabel: "10 min",
        hubPath: "/nr1",
        actionPtBr: "Co-desenhe melhorias de rotina com representantes dos trabalhadores e registre lições aprendidas.",
      },
      contentLow: {
        interactiveArticleId: "harvard-grant-study-relationships",
        interactiveArticleTitle: "Segurança psicológica e comunicação de liderança (Edmondson; Zohar & Polachek)",
        tedCode: "TED-001",
        tedTitlePtBr: "Confiança relacional e clima humano",
      },
      contentHigh: {
        interactiveArticleId: "happiness-formula-nuance",
        interactiveArticleTitle: "Governança transparente e clima corporativo (Alan et al., 2023, QJE)",
        tedCode: "TED-004",
        tedTitlePtBr: "Culturas organizacionais de florescimento",
      },
      saasLow: {
        app01Module: "APP-01 · Comunicação Empática e Escuta Ativa (versão escolar/equipes)",
        app02Module: "APP-02 · Eixo 5 (m5-3): Liderança Ética, Confiança e Segurança Psicológica",
        app03Action: "APP-03 · Programa obrigatório de formação de gestores + canal de escuta protegido (CIPA/NR-1)",
      },
      saasHigh: {
        app01Module: "APP-01 · Conselhos Participativos e Voz Estudantil",
        app02Module: "APP-02 · Eixo 6 (m6-3): Governança Transparente e Cultura de Voz",
        app03Action: "APP-03 · Comitês contínuos de escuta e prestação de contas trimestral do Plano de Ação PGR",
      },
      driverPillar: "R · Trust & Leadership + I · Employee Voice",
      collectiveFraco:
        "Formar lideranças em comunicação de segurança psicológica (Zohar & Polachek, 2014) e auditar canais de escuta anônima.",
      collectiveMedio:
        "Padronizar rituais mensais de alinhamento estratégico transparente e feedback de retorno sobre sugestões recebidas.",
      collectiveBom:
        "Fortalecer a participação da CIPA e grupos de trabalho na avaliação contínua de processos (NR-1).",
      collectiveMuitoBom:
        "Compartilhar práticas de governança transparente como benchmark institucional e de relatório ESG.",
      viaCatalyst: "Honestidade, Imparcialidade e Liderança (r = 0,46) · Alves & Ambiel (2018)",
      guardrailFraco:
        "Baixa liberdade de expressão exige garantia real de anonimato (k ≥ 5) e proteção rigorosa contra retaliação.",
      guardrailStandard:
        "Ouvir sem dar retorno reduz a confiança; toda pesquisa coletiva deve gerar devolutiva transparente.",
      evidenceCodes: ["FURT2020", "EDMO2018", "ALAN2023", "MTE2026"],
    }),
  },

  // ─── 3. FIB CIDADES / BRASÍLIA 2024 (TERRITORIAL, ESCOLAR & ESG) ──────────
  {
    id: "fibc_vitalidade_comunitaria_esg",
    code: "FIBC-COM",
    instrumentId: "fib_cidades_2024",
    instrumentShortLabel: "FIB Cidades",
    indicatorNamePtBr: "Vitalidade Comunitária, Cultura e Meio Ambiente (ODS/ESG)",
    domainGroupPtBr: "FIB Cidades Brasília 2024 · Dimensões Territoriais",
    polarity: "protective",
    nativeScaleHintPtBr: "Média 1,00–5,00 (9 Dimensões × ODS / CODESE / ESG / Teoria U) → Score 0–100",
    plainExplanationPtBr:
      "Mede confiança na vizinhança, segurança percebida, acesso à cultura local, cuidado ambiental e participação cidadã.",
    crosswalkSummaryPtBr:
      "Conecta PERMA Relacionamentos/Significado, FIB-T Cultura/Meio Ambiente e indicadores territoriais ODS 3, 11 e 16.",
    targetAudiences: ["cidadao_gestor", "estudante", "educador"],
    tiers: buildFourTiers({
      indicatorLabel: "Vitalidade Comunitária e Território (FIB Cidades)",
      fracoDiag:
        "Fragilidade de laços comunitários, baixa confiança territorial ou percepção de carência de espaços seguros de convivência.",
      medioDiag:
        "Ativos culturais e comunitários existem, mas participam poucos moradores e faltam pontes regulares entre escola e bairro.",
      bomDiag:
        "Comunidade conectada, senso de pertencimento territorial e engajamento em práticas culturais e ecológicas.",
      muitoBomDiag:
        "Alto capital social territorial com redes solidárias ativas e protagonismo cidadão alinhado aos ODS.",
      microFraco: {
        titlePtBr: "Mapeamento de 1 Espaço Seguro de Convivência",
        durationLabel: "5 min",
        hubPath: "/brasilia",
        actionPtBr: "Identifique 1 equipamento público, parque ou grupo comunitário próximo para reconexão segura.",
      },
      microMedio: {
        titlePtBr: "Micro-Ação de Cuidado de Bairro ou Escola",
        durationLabel: "10 min",
        hubPath: "/codesign",
        actionPtBr: "Participe de uma ação coletiva simples (horta, leitura comunitária, praça limpa) com vizinhos ou colegas.",
      },
      microBom: {
        titlePtBr: "Roda de Escuta Territorial (Teoria U)",
        durationLabel: "10 min",
        hubPath: "/cidade-feliz-studio",
        actionPtBr: "Conduza um diálogo apreciativo ouvindo o que já funciona bem no território antes de propor projetos.",
      },
      microMuitoBom: {
        titlePtBr: "Consórcio Cidadão Escola–Comunidade–ODS",
        durationLabel: "10 min",
        hubPath: "/sociedade-feliz",
        actionPtBr: "Documente boas práticas comunitárias e replique o modelo em bairros ou escolas vizinhas.",
      },
      contentLow: {
        interactiveArticleId: "harvard-grant-study-relationships",
        interactiveArticleTitle: "Capital social, confiança comunitária e saúde coletiva",
        tedCode: "TED-001",
        tedTitlePtBr: "Robert Waldinger · Conexões humanas que sustentam comunidades",
      },
      contentHigh: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Áreas verdes urbanas (120 min/sem) e felicidade nas cidades",
        tedCode: "TED-004",
        tedTitlePtBr: "Martin Seligman · Bem-estar em escala populacional",
      },
      saasLow: {
        app01Module: "APP-01 · Missões Comunitárias & Mapa de Pertencimento Escolar",
        app02Module: "APP-02 · Eixo 7 (m7-4): Felicidade Interna Bruta e Políticas Públicas",
        app03Action: "APP-03 · Parcerias ESG locais para revitalização de espaços de convivência e voluntariado",
      },
      saasHigh: {
        app01Module: "APP-01 · Co-Design Cidadão (ODS & Juventude)",
        app02Module: "APP-02 · Eixo 7 (m7-5): Indicadores Territoriais, CODESE e Teoria U",
        app03Action: "APP-03 · Integrar resultados comunitários ao balanço de impacto socioambiental",
      },
      driverPillar: "R · Inclusion & Belonging + Impacto Comunitário ESG",
      collectiveFraco:
        "Articular rede intersetorial (escola, CRAS, cultura, esporte e áreas verdes) para recompor espaços seguros de convivência.",
      collectiveMedio:
        "Ativar agenda mensal de cultura, esporte e diálogo cidadão conectando escolas, associações e comércio local.",
      collectiveBom:
        "Consolidar conselhos comunitários participativos monitorando as 9 dimensões da FIB semestralmente.",
      collectiveMuitoBom:
        "Transformar o território em laboratório-referência de cidade feliz com troca de metodologias abertas.",
      viaCatalyst: "Trabalho em Equipe (Cidadania · r = 0,42) e Bondade · Alves & Ambiel (2018)",
      guardrailFraco:
        "Respeitar k-anonimato por região administrativa ou turma; nunca expor famílias ou jovens em situação socioeducativa.",
      guardrailStandard:
        "Apresentar indicadores territoriais com foco em oportunidades de investimento público/social, nunca para estigmatizar bairros.",
      evidenceCodes: ["FIBC2024", "WHIT2019", "ALVE2018"],
    }),
  },
  {
    id: "fibc_sofrimento_desconexao",
    code: "FIBC-ALERT",
    instrumentId: "fib_cidades_2024",
    instrumentShortLabel: "FIB Cidades",
    indicatorNamePtBr: "Sinais de Estresse, Ansiedade e Desconexão Social",
    domainGroupPtBr: "FIB Cidades Brasília 2024 · Marcadores Protetivos (Invertido)",
    polarity: "risk_exposure",
    nativeScaleHintPtBr: "Média 1,00–5,00 (polaridade invertida: quanto maior a frequência, menor o score protetivo 0–100)",
    plainExplanationPtBr:
      "Captura sinais precoces de sobrecarga emocional, ansiedade cotidiana e sensação de desconexão em estudantes, adultos e territórios.",
    crosswalkSummaryPtBr:
      "Conecta COPSOQ Stress/Sintomas Depressivos, Mini PERMA+V Zona de Atenção e protocolos de proteção LGPD Art. 14.",
    targetAudiences: ["estudante", "educador", "cidadao_gestor"],
    tiers: buildFourTiers({
      indicatorLabel: "Proteção contra Estresse e Desconexão (FIB Cidades)",
      fracoDiag:
        "Alta prevalência agregada de estresse percebido ou desconexão social. Exige resposta institucional rápida e rede de cuidado visível.",
      medioDiag:
        "Sinais moderados de tensão emocional na coorte; momento ideal para prevenção ativa antes de cronificação.",
      bomDiag:
        "Baixa frequência de desconexão e boa capacidade coletiva de lidar com pressões do dia a dia.",
      muitoBomDiag:
        "Ambiente altamente protetor com vínculos ativos e baixos indicadores de sofrimento emocional.",
      microFraco: {
        titlePtBr: "Acalmia Fisiológica 2 Minutos + Rede de Apoio Visível",
        durationLabel: "3 min",
        hubPath: "/breathing",
        actionPtBr: "Pratique expiração prolongada (4s inspira, 6s solta) e mantenha visíveis os canais humanos de acolhimento.",
      },
      microMedio: {
        titlePtBr: "Check-in Emocional Semanal + Pausa de Descompressão",
        durationLabel: "4 min",
        hubPath: "/emotions",
        actionPtBr: "Nomeie a emoção predominante sem autocrítica e escolha 1 recurso protetor (sono, conversa ou caminhada).",
      },
      microBom: {
        titlePtBr: "Rotina Preventiva de Higiene Emocional",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Mantenha pausas semanais sem telas e conversas de apoio mútuo para preservar a estabilidade.",
      },
      microMuitoBom: {
        titlePtBr: "Rede de Apoio entre Pares (Escuta Solidária)",
        durationLabel: "8 min",
        hubPath: "/missions",
        actionPtBr: "Fortaleça grupos de acolhimento preventivo sem sobrecarregar nenhum participante isolado.",
      },
      contentLow: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Regulação fisiológica do estresse baseada em ensaios clínicos (Balban et al., 2023)",
        tedCode: "TED-006",
        tedTitlePtBr: "Compreendendo respostas emocionais e neurociência do estresse",
      },
      contentHigh: {
        interactiveArticleId: "harvard-grant-study-relationships",
        interactiveArticleTitle: "Como redes de apoio amortecem o estresse cotidiano",
        tedCode: "TED-001",
        tedTitlePtBr: "Robert Waldinger · Vínculos como proteção",
      },
      saasLow: {
        app01Module: "APP-01 · Estúdio de Respiração, Rastreador Emocional e Rede de Proteção",
        app02Module: "APP-02 · Eixo 2 (m2-2): Ciência do Estresse e Prevenção do Esgotamento",
        app03Action: "APP-03 · Ativar protocolo de acolhimento psicossocial coletivo e revisão de fatores estressores (NR-1)",
      },
      saasHigh: {
        app01Module: "APP-01 · Cultura de Cuidado Preventivo e Fortalecimento de Vínculos",
        app02Module: "APP-02 · Eixo 3 (m3-4): Resiliência Contextual e Autocuidado Sustentável",
        app03Action: "APP-03 · Manter monitoramento semestral anônimo com divulgação de canais de apoio",
      },
      driverPillar: "R · Risk, Health & Safety (Stress) + Support",
      collectiveFraco:
        "Acionar rede escolar/territorial de psicologia e saúde pública (UBS/CAPS/orientação) e reduzir fontes imediatas de pressão coletiva.",
      collectiveMedio:
        "Oferecer oficinas de regulação emocional, escuta docente/gerencial e divulgação clara de canais de apoio.",
      collectiveBom:
        "Preservar calendário equilibrado e monitoramento preventivo semestral por coorte anônima.",
      collectiveMuitoBom:
        "Documentar fatores protetores da comunidade para replicação em outras unidades da rede.",
      viaCatalyst: "Autorregulação (r = -0,43 contra Afeto Negativo) e Esperança · Alves & Ambiel (2018)",
      guardrailFraco:
        "TRAVA ANTI-ALUCINAÇÃO: estes itens NÃO produzem diagnóstico clínico. Em sinal de crise ou risco grave, orientar imediatamente adulto responsável, UBS, CAPS ou CVV (188).",
      guardrailStandard:
        "Sempre comunicar os dados de forma agregada (k ≥ 5) para proteger a intimidade emocional dos respondentes.",
      evidenceCodes: ["FIBC2024", "BALB2023", "SING2023", "ALVE2018"],
    }),
  },

  // ─── 4. COPSOQ II (VERSÃO MÉDIA 76 ITENS · 8 MACRO-DOMÍNIOS) ─────────────
  {
    id: "copsoq_exigencias_sobrecarga",
    code: "COP-EXIG",
    instrumentId: "copsoq_ii_media_76",
    instrumentShortLabel: "COPSOQ II",
    indicatorNamePtBr: "Exigências Laborais (Quantitativas, Ritmo, Cognitivas e Emocionais)",
    domainGroupPtBr: "COPSOQ II · Macro-domínio 1 (Polaridade Invertida)",
    polarity: "risk_exposure",
    nativeScaleHintPtBr: "Média 1–5 · Semáforo: ≤2,33 Verde · 2,34–3,65 Amarelo · ≥3,66 Vermelho (risco)",
    plainExplanationPtBr:
      "Avalia se o volume de tarefas, a velocidade exigida e a carga cognitiva ou emocional ultrapassam a capacidade sustentável da equipe.",
    crosswalkSummaryPtBr:
      "Cruza diretamente com NR-1 Quadro 2 (múltiplas tarefas/alta demanda), Oxford DRIVER Workload Pressures, JD-R Demandas e PERMA Vitalidade.",
    targetAudiences: ["trabalhador", "lider_rh_sst", "educador"],
    tiers: buildFourTiers({
      indicatorLabel: "Exigências Laborais (COPSOQ II)",
      fracoDiag:
        "Semáforo Vermelho (≥ 3,66): exposição elevada a sobrecarga quantitativa, ritmo acelerado ou desgaste emocional crônico — risco direto à saúde ocupacional.",
      medioDiag:
        "Semáforo Amarelo (2,34–3,65): pressão intermediária recorrente que exige ajustes de priorização, distribuição de demandas e pausas.",
      bomDiag:
        "Semáforo Verde (≤ 2,33): volume e ritmo calibrados à capacidade da equipe, com margem para qualidade e recuperação.",
      muitoBomDiag:
        "Carga plenamente sustentável e previsível, funcionando como fator protetor contra afastamentos e rotatividade.",
      microFraco: {
        titlePtBr: "Pausa Fisiológica + Corte de 1 Urgência Artificial",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Faça 5 min de respiração cíclica e negocie com a liderança qual entrega será repriorizada hoje.",
      },
      microMedio: {
        titlePtBr: "Revisão Semanal de Capacidade Real (Top 3)",
        durationLabel: "6 min",
        hubPath: "/curso",
        actionPtBr: "Delimite no máximo 3 prioridades reais por dia e registre gargalos recorrentes para a reunião de equipe.",
      },
      microBom: {
        titlePtBr: "Bloco de Trabalho Focado + Intervalo Programado",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Alterne ciclos de foco de 50 min com 10 min de pausa real longe da tela.",
      },
      microMuitoBom: {
        titlePtBr: "Monitoramento Preventivo de Picos Sazonais",
        durationLabel: "5 min",
        hubPath: "/nr1",
        actionPtBr: "Antecipe períodos de alta demanda com reforço de planejamento coletivo.",
      },
      contentLow: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Modelo Demanda-Controle (Karasek) e JD-R: por que sobrecarga não se resolve só com resiliência",
        tedCode: "TED-003",
        tedTitlePtBr: "Equilíbrio entre desafio e capacidade humana",
      },
      contentHigh: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Desenho operacional inteligente e carga cognitiva saudável",
        tedCode: "TED-004",
        tedTitlePtBr: "Sustentabilidade do desempenho positivo",
      },
      saasLow: {
        app01Module: "APP-01 · Gestão de Carga de Estudos e Prevenção de Sobrecarga (versão escolar)",
        app02Module: "APP-02 · Eixo 3 (m3-3): Carga Cognitiva, Ritmo e Limites Saudáveis",
        app03Action: "APP-03 · Abrir Plano de Ação NR-1/NR-17 imediato para redistribuição de carga, dimensionamento e pausas",
      },
      saasHigh: {
        app01Module: "APP-01 · Ritmo Sustentável de Aprendizagem",
        app02Module: "APP-02 · Eixo 4 (m4-2): Produtividade Saudável e Operação Limpa",
        app03Action: "APP-03 · Manter indicadores de capacidade e horas extras no painel mensal de governança PGR",
      },
      driverPillar: "R · Risk, Health & Safety (Workload Pressures) + V · Operational Design",
      collectiveFraco:
        "Redimensionar equipe/demandas, eliminar retrabalho e aprovar Avaliação Ergonômica (AEP/AET NR-17) com participação da CIPA (Karasek; MTE 2026).",
      collectiveMedio:
        "Revisar rituais de priorização semanal, reduzir reuniões desnecessárias e instituir pausas ergonômicas programadas.",
      collectiveBom:
        "Preservar limites de horas extras e monitorar indicadores de ritmo antes de grandes lançamentos ou fechamentos.",
      collectiveMuitoBom:
        "Consolidar boas práticas de desenho operacional no Inventário de Riscos como controle eficaz comprovado.",
      viaCatalyst: "Prudência e Autorregulação (r = -0,43 contra Afeto Negativo) · Alves & Ambiel (2018)",
      guardrailFraco:
        "REGRA NR-1 / JD-R: jamais prescrever apenas autocuidado individual para sobrecarga estrutural. Corrigir primeiro a organização do trabalho.",
      guardrailStandard:
        "No setor de Ensino, comparar sempre com o benchmark COPSOQ II Portugal (estresse 3,01 / burnout 3,00).",
      evidenceCodes: ["KRIS2005", "SILV2011", "KARA1979", "BAKK2017", "MTE2026"],
    }),
  },
  {
    id: "copsoq_autonomia_organizacao",
    code: "COP-ORG",
    instrumentId: "copsoq_ii_media_76",
    instrumentShortLabel: "COPSOQ II",
    indicatorNamePtBr: "Organização do Trabalho, Influência e Desenvolvimento",
    domainGroupPtBr: "COPSOQ II · Macro-domínio 2 (Protetivo)",
    polarity: "protective",
    nativeScaleHintPtBr: "Média 1–5 · Semáforo: ≤2,33 Vermelho · 2,34–3,65 Amarelo · ≥3,66 Verde",
    plainExplanationPtBr:
      "Mede o grau de autonomia nas decisões cotidianas, oportunidades de aprender novas habilidades e sentido percebido no trabalho.",
    crosswalkSummaryPtBr:
      "Conecta PERMA Engajamento/Significado, Oxford DRIVER Autonomy & Learning, NR-1 Quadro 2 (baixo controle/autonomia) e Teoria da Autodeterminação.",
    targetAudiences: ["trabalhador", "lider_rh_sst", "educador"],
    tiers: buildFourTiers({
      indicatorLabel: "Autonomia e Desenvolvimento (COPSOQ II)",
      fracoDiag:
        "Semáforo Vermelho (≤ 2,33): baixo controle decisório e estagnação de aprendizagem — principal amplificador de estresse no modelo de Karasek.",
      medioDiag:
        "Semáforo Amarelo (2,34–3,65): autonomia parcial; há espaço claro para ampliar participação nas decisões de rotina e trilhas formativas.",
      bomDiag:
        "Semáforo Verde (≥ 3,66): bom equilíbrio entre clareza institucional, autonomia prática e desenvolvimento contínuo.",
      muitoBomDiag:
        "Alta autonomia responsável, aprendizagem constante e forte compromisso saudável com o propósito do trabalho.",
      microFraco: {
        titlePtBr: "Mapeamento de 1 Margem Real de Escolha",
        durationLabel: "4 min",
        hubPath: "/curso",
        actionPtBr: "Identifique 1 etapa do seu fluxo onde você pode propor melhoria concreta e leve à reunião de time.",
      },
      microMedio: {
        titlePtBr: "Micro-Experimento de Job Crafting",
        durationLabel: "6 min",
        hubPath: "/perma",
        actionPtBr: "Ajuste a ordem ou o método de uma tarefa semanal para usar melhor sua curiosidade ou força técnica.",
      },
      microBom: {
        titlePtBr: "Trilha de Aprendizado Aplicado (15 min/semana)",
        durationLabel: "10 min",
        hubPath: "/artigos-interativos",
        actionPtBr: "Explore 1 laboratório científico interativo e teste o insight em um processo real da equipe.",
      },
      microMuitoBom: {
        titlePtBr: "Oficina Interna de Troca de Saberes",
        durationLabel: "10 min",
        hubPath: "/curso",
        actionPtBr: "Compartilhe um aprendizado prático com colegas, fortalecendo competência coletiva.",
      },
      contentLow: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Autonomia e latitude decisória: evidências de Karasek e Deci & Ryan",
        tedCode: "TED-003",
        tedTitlePtBr: "Mihaly Csikszentmihalyi · Autonomia e imersão",
      },
      contentHigh: {
        interactiveArticleId: "happiness-formula-nuance",
        interactiveArticleTitle: "Aprendizagem contínua e recursos organizacionais (JD-R)",
        tedCode: "TED-004",
        tedTitlePtBr: "Martin Seligman · Desenvolvimento de potencial",
      },
      saasLow: {
        app01Module: "APP-01 · Autonomia Estudantil e Metodologias Ativas",
        app02Module: "APP-02 · Eixo 4 (m4-3): Job Crafting e Autodeterminação",
        app03Action: "APP-03 · Revisar microgerenciamento e abrir decisões de método para as equipes (NR-1/NR-17)",
      },
      saasHigh: {
        app01Module: "APP-01 · Projetos Autorais e Co-Design",
        app02Module: "APP-02 · Eixo 6 (m6-1): Organizações que Aprendem",
        app03Action: "APP-03 · Programa estruturado de desenvolvimento contínuo e participação em melhorias de processo",
      },
      driverPillar: "I · Independence & Flexibility (Autonomy) + D · Learning",
      collectiveFraco:
        "Reduzir microgerenciamento, delegar decisões de método de trabalho e garantir horas protegidas de capacitação.",
      collectiveMedio:
        "Instituir rituais participativos de melhoria contínua onde equipes co-definem fluxos e metas factíveis.",
      collectiveBom:
        "Oferecer trilhas de desenvolvimento técnico/socioemocional vinculadas às metas do setor.",
      collectiveMuitoBom:
        "Fomentar comunidades internas de prática e inovação aberta entre equipes.",
      viaCatalyst: "Curiosidade, Criatividade e Amor ao Aprendizado · Peterson & Seligman (2004)",
      guardrailFraco:
        "Autonomia sem clareza de papel ou recursos vira abandono; combinar delegação com suporte real da liderança.",
      guardrailStandard:
        "Acompanhar evolução semestralmente via COPSOQ II para confirmar impacto das mudanças de gestão.",
      evidenceCodes: ["KRIS2005", "SILV2011", "KARA1979", "DECI2000", "REGI2025"],
    }),
  },
  {
    id: "copsoq_lideranca_confianca_papel",
    code: "COP-LID",
    instrumentId: "copsoq_ii_media_76",
    instrumentShortLabel: "COPSOQ II",
    indicatorNamePtBr: "Liderança, Clareza de Papel, Apoio Social e Justiça",
    domainGroupPtBr: "COPSOQ II · Macro-domínios 3 e 5 (Protetivo)",
    polarity: "protective",
    nativeScaleHintPtBr: "Média 1–5 (itens 42 e 45 invertidos no cálculo) · Semáforo: ≤2,33 Vermelho · ≥3,66 Verde",
    plainExplanationPtBr:
      "Mede previsibilidade, clareza do que se espera de cada função, reconhecimento justo, apoio de superiores/colegas e confiança vertical.",
    crosswalkSummaryPtBr:
      "Cruza com FIB-T Fator 3 (Governança), Oxford DRIVER Leadership/Trust/Appreciation e NR-1 Quadro 2 (baixa clareza de papel e falta de suporte).",
    targetAudiences: ["trabalhador", "lider_rh_sst", "educador"],
    tiers: buildFourTiers({
      indicatorLabel: "Liderança, Clareza e Justiça (COPSOQ II)",
      fracoDiag:
        "Semáforo Vermelho (≤ 2,33): baixa clareza de papel, percepção de injustiça ou déficit severo de apoio gerencial — forte preditor de burnout e conflitos.",
      medioDiag:
        "Semáforo Amarelo (2,34–3,65): relações funcionais, porém com previsibilidade desigual entre áreas e feedback inconsistente.",
      bomDiag:
        "Semáforo Verde (≥ 3,66): lideranças acessíveis, expectativas transparentes, reconhecimento justo e bom espírito de equipe.",
      muitoBomDiag:
        "Alto capital de confiança vertical e horizontal, justiça procedimental reconhecida e forte segurança psicológica.",
      microFraco: {
        titlePtBr: "Acordo de Clareza de Papel em 1 Página",
        durationLabel: "8 min",
        hubPath: "/nr1",
        actionPtBr: "Alinhe por escrito as 3 responsabilidades centrais, prioridades da semana e canal de suporte rápido.",
      },
      microMedio: {
        titlePtBr: "Check-in 1:1 de Apoio (Sem Julgamento)",
        durationLabel: "10 min",
        hubPath: "/curso",
        actionPtBr: "Pergunte em conversas 1:1: 'Qual obstáculo posso remover esta semana para facilitar seu trabalho?'",
      },
      microBom: {
        titlePtBr: "Reconhecimento Específico SAGE",
        durationLabel: "4 min",
        hubPath: "/perma",
        actionPtBr: "Reconheça publicamente ou em privado uma contribuição concreta e seu impacto na equipe.",
      },
      microMuitoBom: {
        titlePtBr: "Comunidade de Lideranças Positivas",
        durationLabel: "10 min",
        hubPath: "/curso",
        actionPtBr: "Troque práticas bem-sucedidas de feedback e justiça organizacional com gestores de outras áreas.",
      },
      contentLow: {
        interactiveArticleId: "harvard-grant-study-relationships",
        interactiveArticleTitle: "Intervenções randomizadas em liderança e clima corporativo (Zohar & Polachek; Alan et al.)",
        tedCode: "TED-001",
        tedTitlePtBr: "Confiança, escuta e vínculos saudáveis",
      },
      contentHigh: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Clareza de metas coletivas e segurança psicológica (Edmondson; Kleingeld)",
        tedCode: "TED-004",
        tedTitlePtBr: "Liderança positiva baseada em evidências",
      },
      saasLow: {
        app01Module: "APP-01 · Gestão Escolar Acolhedora e Comunicação Clara com Docentes",
        app02Module: "APP-02 · Eixo 5 (m5-3): Liderança Baseada em Confiança e Justiça",
        app03Action: "APP-03 · Treinamento obrigatório de liderança (discurso de segurança + clareza de papel) no PGR",
      },
      saasHigh: {
        app01Module: "APP-01 · Mediação de Conflitos e Cultura Restaurativa",
        app02Module: "APP-02 · Eixo 6 (m6-3): Cultura de Reconhecimento e Equidade",
        app03Action: "APP-03 · Auditoria periódica de equidade de reconhecimento e indicadores de clima por diretoria",
      },
      driverPillar: "R · Relationships (Management, Leadership, Trust, Appreciation)",
      collectiveFraco:
        "Implementar programa estruturado de desenvolvimento de gestores (Zohar & Polachek, 2014), revisão de descrições de papel e canal independente de ética.",
      collectiveMedio:
        "Padronizar conversas 1:1 mensais, comunicação antecipada de mudanças organizacionais e critérios claros de reconhecimento.",
      collectiveBom:
        "Consolidar avaliação 360° construtiva de lideranças e fóruns de alinhamento interdepartamental.",
      collectiveMuitoBom:
        "Reconhecer lideranças que mantêm equipes saudáveis e incorporar indicadores de bem-estar nas metas executivas.",
      viaCatalyst: "Imparcialidade, Liderança (r = 0,46) e Inteligência Social (r = 0,43) · Alves & Ambiel (2018)",
      guardrailFraco:
        "Qualquer indício de assédio moral, sexual ou violência (Macro-domínio 8 COPSOQ) exige protocolo legal imediato com CIPA/Compliance/RH.",
      guardrailStandard:
        "Verificar sempre a inversão correta dos itens 42 e 45 da versão média do COPSOQ II antes da análise.",
      evidenceCodes: ["SILV2011", "EDMO2018", "ALAN2023", "KLEI2011", "MTE2026"],
    }),
  },
  {
    id: "copsoq_saude_burnout_sono",
    code: "COP-SAUDE",
    instrumentId: "copsoq_ii_media_76",
    instrumentShortLabel: "COPSOQ II",
    indicatorNamePtBr: "Saúde e Bem-Estar (Estresse, Burnout, Sono e Conflito Trabalho-Família)",
    domainGroupPtBr: "COPSOQ II · Macro-domínios 4 e 7 (Polaridade Invertida)",
    polarity: "risk_exposure",
    nativeScaleHintPtBr: "Média 1–5 · Semáforo: ≤2,33 Verde · 2,34–3,65 Amarelo · ≥3,66 Vermelho (risco)",
    plainExplanationPtBr:
      "Mede sinais agregados de esgotamento emocional (burnout), estresse crônico, distúrbios do sono e invasão do trabalho na vida familiar.",
    crosswalkSummaryPtBr:
      "Conecta PERMA Vitalidade (V), FIB-T Fator 2 (Sono/Estresse), Oxford DRIVER Stress/Flexibility e NR-1/CID-11 Burnout.",
    targetAudiences: ["trabalhador", "lider_rh_sst", "educador"],
    tiers: buildFourTiers({
      indicatorLabel: "Proteção contra Estresse e Burnout (COPSOQ II)",
      fracoDiag:
        "Semáforo Vermelho (≥ 3,66): alto risco de esgotamento, estresse sustentado ou sono severamente comprometido na coorte.",
      medioDiag:
        "Semáforo Amarelo (2,34–3,65): fadiga acumulada moderada — faixa frequente no setor de Ensino (burnout 3,00 / estresse 3,01).",
      bomDiag:
        "Semáforo Verde (≤ 2,33): estresse mantido em níveis manejáveis, com sono preservado e equilíbrio trabalho-família.",
      muitoBomDiag:
        "Excelente saúde ocupacional percebida e forte recuperação biológica entre jornadas.",
      microFraco: {
        titlePtBr: "Suspiro Cíclico (5 min) + Sinalização de Recuperação",
        durationLabel: "5 min",
        hubPath: "/breathing",
        actionPtBr: "Execute 5 min de respiração fisiológica (Balban et al., 2023) e proteja sua janela de sono hoje.",
      },
      microMedio: {
        titlePtBr: "Protocolo de 7 Dias de Vitalidade e Desconexão",
        durationLabel: "7 min",
        hubPath: "/perma",
        actionPtBr: "Ative a sequência de sono restaurador, 120 min semanais de natureza e movimento moderado.",
      },
      microBom: {
        titlePtBr: "Manutenção de Fronteiras Trabalho-Família",
        durationLabel: "5 min",
        hubPath: "/perma",
        actionPtBr: "Mantenha um ritual claro de transição ao fim do expediente para preservar presença com família e amigos.",
      },
      microMuitoBom: {
        titlePtBr: "Cultura Coletiva de Descanso Protegido",
        durationLabel: "5 min",
        hubPath: "/nr1",
        actionPtBr: "Respeite e celebre férias completas e finais de semana livres de mensagens profissionais.",
      },
      contentLow: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Burnout (CID-11), sono e intervenção organizacional STAR (Walker; Kelly et al.)",
        tedCode: "TED-006",
        tedTitlePtBr: "Ciência do estresse e regulação fisiológica",
      },
      contentHigh: {
        interactiveArticleId: "somatic-vitality-sleep-nature",
        interactiveArticleTitle: "Atividade física, natureza e proteção contra exaustão (Singh et al., 2023)",
        tedCode: "TED-001",
        tedTitlePtBr: "Saúde integral ao longo da vida",
      },
      saasLow: {
        app01Module: "APP-01 · Proteção de Vitalidade para Docentes e Equipes Escolares",
        app02Module: "APP-02 · Eixo 2 (m2-4): Prevenção de Burnout e Recuperação Biológica",
        app03Action: "APP-03 · Ação Imediata PGR: intervir nas causas organizacionais (carga/turno) + suporte de saúde ocupacional",
      },
      saasHigh: {
        app01Module: "APP-01 · Protocolo Preventivo de Energia Escolar",
        app02Module: "APP-02 · Eixo 2 (m2-5): Ritmos Saudáveis e Longevidade Profissional",
        app03Action: "APP-03 · Monitoramento contínuo semestral e políticas de flexibilidade e desconexão",
      },
      driverPillar: "R · Stress & Workload + I · Flexibility (STAR)",
      collectiveFraco:
        "Intervenção organizacional imediata nas causas raiz (carga, turnos, suporte gerencial), articulação com PCMSO/SESMT/CIPA e canais de apoio psicológico.",
      collectiveMedio:
        "Implementar intervenção STAR (controle de horários + apoio familiar), férias planejadas e redução de urgências fora de hora.",
      collectiveBom:
        "Sustentar pausas ativas, campanhas de higiene do sono e revisão semestral de indicadores psicossociais.",
      collectiveMuitoBom:
        "Documentar a baixa incidência de esgotamento como resultado de controles coletivos eficazes no PGR.",
      viaCatalyst: "Autorregulação (r = -0,43) e Vitalidade (r = 0,61) · Alves & Ambiel (2018)",
      guardrailFraco:
        "Burnout é fenômeno ocupacional (CID-11). Nunca tratar como fraqueza pessoal; acionar PCMSO/SESMT/profissional de saúde em quadros agudos.",
      guardrailStandard:
        "Manter sigilo absoluto das respostas individuais; exibir dados gerenciais apenas com k ≥ 5.",
      evidenceCodes: ["SILV2011", "KELL2014", "WALK2017", "SING2023", "BALB2023", "MTE2026"],
    }),
  },

  // ─── 5. VIA / ESCALA DE FORÇAS DE CARÁTER (6 VIRTUDES · 24 FORÇAS) ────────
  {
    id: "via_coragem_vitalidade_esperanca",
    code: "VIA-VPE",
    instrumentId: "via_efc_24",
    instrumentShortLabel: "VIA · 24 Forças",
    indicatorNamePtBr: "Forças Catalisadoras de Afeto Positivo (Vitalidade, Perseverança e Esperança)",
    domainGroupPtBr: "Classificação VIA · Coragem & Transcendência (Alves & Ambiel, 2018)",
    polarity: "protective",
    nativeScaleHintPtBr: "Média 0,00–4,00 (EFC 71 itens · α = 0,95 · calibragem etária ≤ 19 anos) → Score 0–100",
    plainExplanationPtBr:
      "Tríade com maior correlação empírica brasileira com Afeto Positivo: Vitalidade (r = 0,61), Perseverança (r = 0,58) e Esperança (r = 0,51).",
    crosswalkSummaryPtBr:
      "Atua como motor de alavancagem para elevar PERMA (P, E, M, A, V) e sustentar adesão às práticas no APP-01 e APP-02.",
    targetAudiences: ["estudante", "educador", "trabalhador"],
    tiers: buildFourTiers({
      indicatorLabel: "Vitalidade, Perseverança e Esperança (VIA)",
      fracoDiag:
        "Forças ainda em estágio inicial ou momentaneamente drenadas por cansaço (em jovens ≤ 19 anos, pontuações menores são esperadas pelo amadurecimento).",
      medioDiag:
        "Potencial em desenvolvimento; micro-desafios frequentes ativam rapidamente entusiasmo, constância e perspectiva otimista.",
      bomDiag:
        "Forças bem presentes, atuando como combustível natural para superar obstáculos acadêmicos e profissionais.",
      muitoBomDiag:
        "Forças Assinatura plenamente ativas — alto potencial para inspirar equipes e turmas, mantendo atenção ao descanso.",
      microFraco: {
        titlePtBr: "Descoberta de 1 Força em Ação Hoje",
        durationLabel: "4 min",
        hubPath: "/strengths",
        actionPtBr: "Relembre 1 momento recente em que você se sentiu vivo(a) ou persistiu e nomeie a força usada ali.",
      },
      microMedio: {
        titlePtBr: "Uso Novo da Força Assinatura (Seligman et al., 2005)",
        durationLabel: "6 min",
        hubPath: "/strengths",
        actionPtBr: "Aplique sua força mais alta de uma forma inédita por 7 dias consecutivos em estudo, trabalho ou família.",
      },
      microBom: {
        titlePtBr: "Combinação Força + Desafio Travado",
        durationLabel: "8 min",
        hubPath: "/perma",
        actionPtBr: "Use Esperança ou Perseverança deliberadamente para destravar 1 meta que estava parada.",
      },
      microMuitoBom: {
        titlePtBr: "Caçador de Forças no Outro (Strengths Spotting)",
        durationLabel: "5 min",
        hubPath: "/strengths",
        actionPtBr: "Observe e verbalize especificamente uma força de caráter que você admirou em um colega hoje.",
      },
      contentLow: {
        interactiveArticleId: "happiness-formula-nuance",
        interactiveArticleTitle: "Forças de caráter no Brasil: por que Vitalidade, Perseverança e Esperança movem o bem-estar",
        tedCode: "TED-004",
        tedTitlePtBr: "Martin Seligman · Construir sobre forças humanas",
      },
      contentHigh: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Forças assinatura aplicadas a metas e engajamento",
        tedCode: "TED-003",
        tedTitlePtBr: "Flow e alinhamento de talentos",
      },
      saasLow: {
        app01Module: "APP-01 · Estúdio Forças Assinatura (com scaffolding juvenil ≤ 19 anos)",
        app02Module: "APP-02 · Eixo 3 (m3-1): Classificação VIA e Psicologia das Virtudes",
        app03Action: "APP-03 · Oficinas de reconhecimento baseado em forças (Strengths Spotting) nas equipes",
      },
      saasHigh: {
        app01Module: "APP-01 · Missões de Forças em Equipe e Projeto de Vida",
        app02Module: "APP-02 · Eixo 4 (m4-3): Alinhamento de Forças ao Trabalho e Liderança",
        app03Action: "APP-03 · Integrar mapeamento positivo de forças em planos de desenvolvimento (PDI)",
      },
      driverPillar: "D · Development & Security (Learning & Achievement)",
      collectiveFraco:
        "Evitar rótulos deficitários em jovens/equipes; criar experiências guiadas de pequena vitória onde cada pessoa reconheça suas forças.",
      collectiveMedio:
        "Adotar prática semanal de 'Strengths Spotting' em sala de aula e reuniões de equipe.",
      collectiveBom:
        "Distribuir projetos aproveitando forças complementares dentro dos times (job/study crafting).",
      collectiveMuitoBom:
        "Equilibrar entusiasmo e perseverança com rituais de pausa para prevenir sobreuso exaustivo.",
      viaCatalyst: "Vitalidade (r = 0,61), Perseverança (r = 0,58) e Esperança (r = 0,51) · Alves & Ambiel (2018)",
      guardrailFraco:
        "Aplicar sempre a calibragem etária de Alves & Ambiel (2018): adolescentes ≤ 19 anos pontuam menos por fase de desenvolvimento.",
      guardrailStandard:
        "Forças de caráter não são traços fixos; todas as 24 virtudes podem ser praticadas e expandidas.",
      evidenceCodes: ["PETE2004", "ALVE2018", "SEL2005"],
    }),
  },
  {
    id: "via_temperanca_autorregulacao",
    code: "VIA-AUTO",
    instrumentId: "via_efc_24",
    instrumentShortLabel: "VIA · 24 Forças",
    indicatorNamePtBr: "Temperança e Autorregulação Emocional (Proteção contra Afeto Negativo)",
    domainGroupPtBr: "Classificação VIA · Temperança (Alves & Ambiel, 2018)",
    polarity: "protective",
    nativeScaleHintPtBr: "Média 0,00–4,00 (Autorregulação, Perdão, Prudência, Humildade) → Score 0–100",
    plainExplanationPtBr:
      "Capacidade de modular impulsos, lidar com frustração e proteger a mente contra ruminação — principal força protetora contra Afeto Negativo (r = -0,43).",
    crosswalkSummaryPtBr:
      "Conecta-se a PERMA Vitalidade/Emoções Positivas, COPSOQ Estresse/Conflitos e protocolos de regulação emocional do APP-01 e APP-02.",
    targetAudiences: ["estudante", "educador", "trabalhador"],
    tiers: buildFourTiers({
      indicatorLabel: "Temperança e Autorregulação (VIA)",
      fracoDiag:
        "Maior vulnerabilidade a impulsividade, ruminação ou desgaste emocional sob pressão; ambiente previsível e pausas curtas são essenciais.",
      medioDiag:
        "Autorregulação funciona em dias calmos, mas oscila sob cansaço, fome, sono curto ou conflitos intensos.",
      bomDiag:
        "Boa capacidade de pausar antes de reagir, perdoar atritos menores e manter clareza sob pressão.",
      muitoBomDiag:
        "Alta estabilidade emocional e equilíbrio prudente — cuidar apenas para não reprimir emoções legítimas em excesso.",
      microFraco: {
        titlePtBr: "Pausa de 90 Segundos (Respiração + Nomear Emoção)",
        durationLabel: "2 min",
        hubPath: "/breathing",
        actionPtBr: "Antes de responder a uma provocação ou frustração, faça 4 respirações lentas e nomeie o que sente.",
      },
      microMedio: {
        titlePtBr: "Espelho Cognitivo: Fato vs. Interpretação",
        durationLabel: "5 min",
        hubPath: "/mirror",
        actionPtBr: "Separe o fato objetivo da história catastrófica automática e escolha 1 resposta construtiva.",
      },
      microBom: {
        titlePtBr: "Prática de Perdão e Encerramento de Ruminação",
        durationLabel: "6 min",
        hubPath: "/perma",
        actionPtBr: "Solte 1 ressentimento menor desta semana liberando energia mental para o presente (Perdão r = -0,27).",
      },
      microMuitoBom: {
        titlePtBr: "Mediação Calma e Escuta em Momentos Tensos",
        durationLabel: "8 min",
        hubPath: "/debate",
        actionPtBr: "Use sua serenidade para ajudar o grupo a transformar desacordos em decisões claras.",
      },
      contentLow: {
        interactiveArticleId: "cognitive-illusions-miswanting",
        interactiveArticleTitle: "Vieses emocionais, autorregulação e suspiro fisiológico",
        tedCode: "TED-006",
        tedTitlePtBr: "Autorregulação do sistema nervoso",
      },
      contentHigh: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Temperança, prudência e tomada de decisão calma",
        tedCode: "TED-012",
        tedTitlePtBr: "Daniel Kahneman · Pensar rápido e devagar (com nota PAA)",
      },
      saasLow: {
        app01Module: "APP-01 · Espelho Cognitivo + Estúdio de Respiração",
        app02Module: "APP-02 · Eixo 2 (m2-2): Regulação Emocional Baseada em Neurociência",
        app03Action: "APP-03 · Reduzir gatilhos ambientais de estresse agudo e capacitar mediação de conflitos",
      },
      saasHigh: {
        app01Module: "APP-01 · Arena de Debate Construtivo e Empatia",
        app02Module: "APP-02 · Eixo 5 (m5-2): Inteligência Emocional e Comunicação Serena",
        app03Action: "APP-03 · Formar facilitadores internos para diálogos difíceis e resolução construtiva",
      },
      driverPillar: "R · Risk, Health & Safety (Stress) + Relationships",
      collectiveFraco:
        "Garantir pausas de descompressão, reduzir ruído/urgências artificiais e oferecer mediação institucional em conflitos.",
      collectiveMedio:
        "Ensinar protocolos curtos de comunicação não-violenta e acordos claros de convivência escolar/corporativa.",
      collectiveBom:
        "Estimular tomada de decisão reflexiva e feedback respeitoso nos rituais semanais.",
      collectiveMuitoBom:
        "Garantir espaços seguros para expressão autêntica, evitando cultura de supressão emocional rígida.",
      viaCatalyst: "Autorregulação (r = -0,43) e Perdão (r = -0,27 contra Afeto Negativo) · Alves & Ambiel (2018)",
      guardrailFraco:
        "Autorregulação depende de base biológica (sono/alimentação) e ambiente seguro — nunca usar como cobrança punitiva.",
      guardrailStandard:
        "Distinguir regulação saudável (escolher como agir) de repressão emocional (negar o que sente).",
      evidenceCodes: ["PETE2004", "ALVE2018", "BALB2023"],
    }),
  },

  // ─── 6. NR-1 GRO/PGR 2026 (MATRIZ 5×5 & HIERARQUIA DE CONTROLES) ─────────
  {
    id: "nr1_fatores_psicossociais_pgr",
    code: "NR1-GRO",
    instrumentId: "nr1_gro_5x5",
    instrumentShortLabel: "NR-1 GRO 5×5",
    indicatorNamePtBr: "Fatores de Riscos Psicossociais no GRO/PGR (Quadro 2 MTE · ISO 45002)",
    domainGroupPtBr: "Marco Regulatório SST · NR-1 + NR-17 + CIPA (Vigência 26/05/2026)",
    polarity: "risk_exposure",
    nativeScaleHintPtBr: "Severidade (1–5) × Probabilidade (1–5) = Índice 1–25 (Baixo / Médio / Alto / Muito Alto)",
    plainExplanationPtBr:
      "Integra perigos psicossociais relacionados ao trabalho (assédio, baixa clareza de papel, baixo controle, falta de suporte, baixas recompensas, sobrecarga e eventos violentos) ao PGR.",
    crosswalkSummaryPtBr:
      "Sintetiza evidências agregadas do COPSOQ II e FIB-T diretamente no Inventário de Riscos e Plano de Ação legal da empresa.",
    targetAudiences: ["lider_rh_sst", "trabalhador"],
    tiers: buildFourTiers({
      indicatorLabel: "Gestão de Riscos Psicossociais NR-1",
      fracoDiag:
        "Risco Muito Alto (16–25) ou Alto (10–15): exige paralisação/correção imediata da fonte de perigo ou plano de ação mandatório em menos de 3 meses.",
      medioDiag:
        "Risco Médio (5–9): requer inclusão formal no Inventário de Riscos e Plano de Ação com responsável, recursos e prazo inferior a 9 meses.",
      bomDiag:
        "Risco Baixo (1–4): exposição controlada com necessidade de monitoramento periódico, manutenção preventiva e revisão bienal.",
      muitoBomDiag:
        "Controles coletivos verificados e ambiente psicossocial protetor, pronto para auditoria MTE e reportes ESG.",
      microFraco: {
        titlePtBr: "Abertura de Registro no Inventário GRO + Escuta CIPA",
        durationLabel: "10 min",
        hubPath: "/nr1",
        actionPtBr: "Documente o perigo psicossocial, convoque CIPA/SESMT e aplique medida de proteção coletiva imediata.",
      },
      microMedio: {
        titlePtBr: "Plano de Ação 5W2H Integrado à NR-17 (AEP)",
        durationLabel: "10 min",
        hubPath: "/nr1",
        actionPtBr: "Vincule o indicador agregado a uma ação concreta de organização do trabalho com prazo e indicador de eficácia.",
      },
      microBom: {
        titlePtBr: "Verificação PDCA Trimestral de Controles",
        durationLabel: "8 min",
        hubPath: "/nr1",
        actionPtBr: "Confirme com os trabalhadores se os controles implantados seguem funcionando na prática.",
      },
      microMuitoBom: {
        titlePtBr: "Relatório Executivo PGR + Boas Práticas ESG",
        durationLabel: "10 min",
        hubPath: "/nr1",
        actionPtBr: "Consolide evidências anônimas (k ≥ 5) e histórico PDCA para auditorias e governança corporativa.",
      },
      contentLow: {
        interactiveArticleId: "happiness-formula-nuance",
        interactiveArticleTitle: "Guia MTE NR-1 2026: Perigo vs. Risco, Hierarquia de Prevenção e Integração NR-17",
        tedCode: "TED-001",
        tedTitlePtBr: "Saúde coletiva e proteção no trabalho",
      },
      contentHigh: {
        interactiveArticleId: "woop-implementation-intentions",
        interactiveArticleTitle: "Ciclo PDCA contínuo e cultura preventiva (ISO 45002:2023)",
        tedCode: "TED-004",
        tedTitlePtBr: "Organizações prósperas baseadas em ciência",
      },
      saasLow: {
        app01Module: "APP-01 · Protocolo de Ambiente Escolar Seguro (equivalente educacional)",
        app02Module: "APP-02 · Eixo 6 (m6-5): Governança NR-1 e Gestão de Riscos Psicossociais",
        app03Action: "APP-03 · Bloqueio prioritário no PGR: Hierarquia de Controles Níveis 1–2 + AET NR-17 + Participação CIPA",
      },
      saasHigh: {
        app01Module: "APP-01 · Monitoramento Preventivo de Clima Escolar",
        app02Module: "APP-02 · Eixo 7 (m7-2): Métricas Sustentáveis de Bem-Estar Corporativo",
        app03Action: "APP-03 · Ciclo de revisão bienal (ou imediato diante dos 6 gatilhos legais MTE)",
      },
      driverPillar: "Framework DRIVER Completo + Hierarquia de Prevenção MTE",
      collectiveFraco:
        "Aplicar estritamente a Hierarquia MTE: 1º Evitar/Eliminar fonte de risco → 2º Proteção Coletiva → 3º Organização do Trabalho (AEP/AET NR-17) com CIPA.",
      collectiveMedio:
        "Executar Plano de Ação formal (< 9 meses) com metas verificáveis, capacitação de gestores e nova medição agregada.",
      collectiveBom:
        "Manter inventário atualizado, escuta contínua da CIPA e checagem dos 6 gatilhos de revisão imediata.",
      collectiveMuitoBom:
        "Consolidar cultura de prevenção participativa e evidências documentais auditáveis no Privacy Vault.",
      viaCatalyst: "Prudência, Imparcialidade e Liderança · Peterson & Seligman (2004)",
      guardrailFraco:
        "OBRIGAÇÃO LEGAL: recomendações da plataforma subsidiam o GRO/PGR, mas a validação e assinatura técnica cabem ao empregador e equipe de SST.",
      guardrailStandard:
        "Preservar k-anonimato (k ≥ 5) em todos os recortes setoriais para proteger o trabalhador contra qualquer exposição nominal.",
      evidenceCodes: ["MTE2026", "ISO45002", "KRIS2005", "REGI2025"],
    }),
  },
];

// ─── Ledger Federado Multi-SaaS (xAPI Idempotente sem Conflito) ─────────────

export interface FederatedLearningEventInput {
  readonly eventId: string;
  readonly activityType: "perma_lab" | "interactive_article" | "ted_talk" | "micro_practice" | "diagnostic_form";
  readonly activityTitlePtBr: string;
  readonly participantProfile: ParticipantAudienceProfile;
  readonly activeEntitlements: readonly EcosystemTargetApp[];
  readonly canonicalIndicatorId: string;
  readonly resultingTier: CanonicalScoreTier;
}

export interface AppFederatedEvaluation {
  readonly appId: EcosystemTargetApp;
  readonly appNamePtBr: string;
  readonly entitled: boolean;
  readonly xpAwarded: number;
  readonly localRuleAppliedPtBr: string;
  readonly governanceImpactPtBr: string;
  readonly dataBoundaryNotePtBr: string;
}

export interface FederatedEventRoutingResult {
  readonly eventId: string;
  readonly idempotencyKey: string;
  readonly comboPassportActive: boolean;
  readonly totalActiveApps: number;
  readonly appEvaluations: readonly AppFederatedEvaluation[];
  readonly conflictResolutionNotePtBr: string;
}

const BASE_XP_BY_ACTIVITY: Record<FederatedLearningEventInput["activityType"], number> = {
  micro_practice: 20,
  perma_lab: 35,
  ted_talk: 25,
  interactive_article: 40,
  diagnostic_form: 50,
};

export function evaluateFederatedLearningEvent(
  input: FederatedLearningEventInput,
): FederatedEventRoutingResult {
  const uniqueApps = Array.from(new Set(input.activeEntitlements));
  const baseXp = BASE_XP_BY_ACTIVITY[input.activityType];
  const tierMultiplier = input.resultingTier === "fraco" || input.resultingTier === "medio" ? 1.25 : 1.0;

  const evalApp01: AppFederatedEvaluation = {
    appId: "APP-01",
    appNamePtBr: "Ciência do Bem-Estar para Jovens & Escolas",
    entitled: uniqueApps.includes("APP-01"),
    xpAwarded: uniqueApps.includes("APP-01") ? Math.round(baseXp * tierMultiplier) : 0,
    localRuleAppliedPtBr: uniqueApps.includes("APP-01")
      ? `Pontuação creditada na trilha estudantil/docente (${input.activityType}) com bônus de foco preventivo.`
      : "App não contratado — evento ignorado sem erro, mantendo isolamento completo.",
    governanceImpactPtBr: "Alimenta progresso pessoal e indicadores agregados escolares (LGPD Art. 14 · k ≥ 5).",
    dataBoundaryNotePtBr: "Zero envio de dados nominais de estudantes para outros SaaS.",
  };

  const evalApp02: AppFederatedEvaluation = {
    appId: "APP-02",
    appNamePtBr: "Formação em Ciência da Felicidade (7 Eixos)",
    entitled: uniqueApps.includes("APP-02"),
    xpAwarded: uniqueApps.includes("APP-02") ? Math.round(baseXp * 1.1) : 0,
    localRuleAppliedPtBr: uniqueApps.includes("APP-02")
      ? "Convertido em crédito de atividade complementar certificável e horas formativas nos 7 Eixos."
      : "App não contratado — disponível para upgrade via Combo Unificado.",
    governanceImpactPtBr: "Atualiza portfólio formativo e recomendação do próximo módulo da trilha.",
    dataBoundaryNotePtBr: "Estado persistido exclusivamente no domínio `.curso-area`.",
  };

  const evalApp03: AppFederatedEvaluation = {
    appId: "APP-03",
    appNamePtBr: "NR-1 da Felicidade · Gestão GRO/PGR Corporativa",
    entitled: uniqueApps.includes("APP-03"),
    xpAwarded: uniqueApps.includes("APP-03") ? Math.round(baseXp * 0.8) : 0,
    localRuleAppliedPtBr: uniqueApps.includes("APP-03")
      ? "Contabilizado como evidência anônima de adesão a ações preventivas do Plano de Ação PGR."
      : "App corporativo não contratado — isolado no Privacy Vault.",
    governanceImpactPtBr: "Atualiza taxa de execução coletiva do PGR sem jamais expor identidade individual.",
    dataBoundaryNotePtBr: "Isolado no Privacy Vault (`/api/nr1/*`) com supressão automática k < 5.",
  };

  return {
    eventId: input.eventId,
    idempotencyKey: `xapi:${input.eventId}:${input.canonicalIndicatorId}`,
    comboPassportActive: uniqueApps.length >= 2,
    totalActiveApps: uniqueApps.length,
    appEvaluations: [evalApp01, evalApp02, evalApp03],
    conflictResolutionNotePtBr:
      "Cada SaaS lê o mesmo evento canônico imutável e aplica suas próprias regras locais de XP e governança. Não há sobrescrita de banco, nem contagem duplicada, nem vazamento de privacidade entre escola, formação e empresa.",
  };
}

// ─── 4 Cenários Fictícios Aplicados com Predição & k-Anonimato ──────────────

export interface ScenarioSubgroupPrivacyRow {
  readonly subgroupNamePtBr: string;
  readonly sampleSize: number;
  readonly suppressed: boolean;
  readonly overallScore0To100: number | null;
  readonly tierLabelPtBr: string;
  readonly highlightNotePtBr: string;
}

export interface ScenarioIndicatorPoint {
  readonly indicatorId: string;
  readonly labelPtBr: string;
  readonly shortAxisLabel: string;
  readonly score0To100: number;
  readonly tier: CanonicalScoreTier;
  readonly nativeReadingPtBr: string;
}

export interface ScenarioPredictionWeek {
  readonly weekLabel: string;
  readonly semIntervencao: number;
  readonly comPlanoRecomendado: number;
}

export interface AppliedPredictionScenario {
  readonly id: string;
  readonly categoryLabelPtBr: string;
  readonly titlePtBr: string;
  readonly subtitlePtBr: string;
  readonly contextSummaryPtBr: string;
  readonly instrumentsUsed: readonly string[];
  readonly totalRespondents: number;
  readonly suppressedSubgroupsCount: number;
  readonly privacyRuleSummaryPtBr: string;
  readonly keyFindingsPtBr: readonly string[];
  readonly indicatorProfile: readonly ScenarioIndicatorPoint[];
  readonly subgroupsTable: readonly ScenarioSubgroupPrivacyRow[];
  readonly prediction12Weeks: readonly ScenarioPredictionWeek[];
  readonly predictionMethodNotePtBr: string;
  readonly recommendedActions4Layers: {
    readonly immediateMicroPractice: string;
    readonly scientificContent: string;
    readonly saasTrack: string;
    readonly collectiveGovernance: string;
  };
  readonly evidenceCodes: readonly string[];
}

export const APPLIED_PREDICTION_SCENARIOS: readonly AppliedPredictionScenario[] = [
  {
    id: "empresa_nr1_operacao",
    categoryLabelPtBr: "Cenário Fictício 01 · Empresa (NR-1 + COPSOQ II + FIB-T)",
    titlePtBr: "Operação de Tecnologia e Atendimento ao Cliente (N = 148)",
    subtitlePtBr:
      "Dados agregados com proteção automática de privacidade (k ≥ 5) e tradução direta para o Plano de Ação PGR.",
    contextSummaryPtBr:
      "Empresa fictícia de médio porte com 5 setores aplicou anonimamente COPSOQ II (Versão Média) e Escala FIB-T antes da auditoria NR-1 2026. O setor Jurídico (n = 3) foi automaticamente ocultado pelo bloqueio de k-anonimato para impedir identificação indireta.",
    instrumentsUsed: ["COPSOQ II (76 itens)", "FIB-T (32 itens)", "NR-1 Matriz 5×5", "Oxford DRIVER"],
    totalRespondents: 148,
    suppressedSubgroupsCount: 1,
    privacyRuleSummaryPtBr:
      "Limiar k ≥ 5 aplicado no servidor: 4 setores exibidos em agregado e 1 equipe com 3 pessoas ocultada automaticamente (incluída apenas na média geral).",
    keyFindingsPtBr: [
      "Exigências Laborais (COPSOQ média 3,85 — Semáforo Vermelho) e Estresse/Sono (3,72) puxaram o risco NR-1 para Alto/Muito Alto em Atendimento.",
      "Liderança e Governança (FIB-T Fator 3 = 2,48) ficaram na faixa Média, indicando oportunidade imediata de ganho rápido via transparência e 1:1.",
      "A força coletiva em Relacionamentos entre pares (72/100) atua como amortecedor para implantar rituais colaborativos de redesenho de rotina.",
    ],
    indicatorProfile: [
      {
        indicatorId: "copsoq_exigencias_sobrecarga",
        labelPtBr: "Exigências & Ritmo",
        shortAxisLabel: "Exigências",
        score0To100: 29,
        tier: "fraco",
        nativeReadingPtBr: "COPSOQ 3,85/5 (Vermelho · invertido)",
      },
      {
        indicatorId: "copsoq_saude_burnout_sono",
        labelPtBr: "Proteção Burnout/Sono",
        shortAxisLabel: "Saúde/Sono",
        score0To100: 32,
        tier: "fraco",
        nativeReadingPtBr: "COPSOQ 3,72/5 (Vermelho · invertido)",
      },
      {
        indicatorId: "copsoq_autonomia_organizacao",
        labelPtBr: "Autonomia & Controle",
        shortAxisLabel: "Autonomia",
        score0To100: 54,
        tier: "medio",
        nativeReadingPtBr: "COPSOQ 3,16/5 (Amarelo)",
      },
      {
        indicatorId: "fibt_governanca_empresa",
        labelPtBr: "Governança & Confiança",
        shortAxisLabel: "Governança",
        score0To100: 62,
        tier: "medio",
        nativeReadingPtBr: "FIB-T F3 2,48/4,00",
      },
      {
        indicatorId: "fibt_padrao_educacao_cultura",
        labelPtBr: "Padrão de Vida & Educ.",
        shortAxisLabel: "Padrão/Educ",
        score0To100: 69,
        tier: "bom",
        nativeReadingPtBr: "FIB-T F1 2,76/4,00",
      },
      {
        indicatorId: "perma_r",
        labelPtBr: "Apoio entre Colegas",
        shortAxisLabel: "Vínculos",
        score0To100: 74,
        tier: "bom",
        nativeReadingPtBr: "COPSOQ Apoio 3,96/5 (Verde)",
      },
    ],
    subgroupsTable: [
      {
        subgroupNamePtBr: "Atendimento & Suporte",
        sampleSize: 54,
        suppressed: false,
        overallScore0To100: 36,
        tierLabelPtBr: "Fraco · Risco Alto NR-1",
        highlightNotePtBr: "Prioridade < 3 meses: redistribuição de fila e pausas NR-17.",
      },
      {
        subgroupNamePtBr: "Engenharia & Produto",
        sampleSize: 48,
        suppressed: false,
        overallScore0To100: 58,
        tierLabelPtBr: "Médio · Atenção",
        highlightNotePtBr: "Reduzir fragmentação de reuniões e adotar blocos de foco.",
      },
      {
        subgroupNamePtBr: "Operações & Comercial",
        sampleSize: 31,
        suppressed: false,
        overallScore0To100: 67,
        tierLabelPtBr: "Bom · Consolidado",
        highlightNotePtBr: "Consolidar clareza de metas e reconhecimento SAGE.",
      },
      {
        subgroupNamePtBr: "Pessoas & Administrativo",
        sampleSize: 12,
        suppressed: false,
        overallScore0To100: 76,
        tierLabelPtBr: "Bom · Fator Protetor",
        highlightNotePtBr: "Equipe referência para multiplicar rituais de escuta.",
      },
      {
        subgroupNamePtBr: "Diretoria Jurídica",
        sampleSize: 3,
        suppressed: true,
        overallScore0To100: null,
        tierLabelPtBr: "Ocultado (k < 5)",
        highlightNotePtBr: "Proteção ativa de sigilo: dados somados apenas ao agregado da empresa.",
      },
    ],
    prediction12Weeks: [
      { weekLabel: "Sem 0", semIntervencao: 49, comPlanoRecomendado: 49 },
      { weekLabel: "Sem 2", semIntervencao: 48, comPlanoRecomendado: 53 },
      { weekLabel: "Sem 4", semIntervencao: 46, comPlanoRecomendado: 58 },
      { weekLabel: "Sem 6", semIntervencao: 45, comPlanoRecomendado: 63 },
      { weekLabel: "Sem 8", semIntervencao: 44, comPlanoRecomendado: 67 },
      { weekLabel: "Sem 10", semIntervencao: 43, comPlanoRecomendado: 71 },
      { weekLabel: "Sem 12", semIntervencao: 42, comPlanoRecomendado: 74 },
    ],
    predictionMethodNotePtBr:
      "Projeção ilustrativa baseada em magnitudes observadas em intervenções organizacionais STAR (Kelly et al., 2014) e clima corporativo (Alan et al., 2023). Representa cenário de simulação, não garantia contratual.",
    recommendedActions4Layers: {
      immediateMicroPractice:
        "Pausas fisiológicas de 5 min em turnos de atendimento + acordo de desconexão após 19h (Balban et al., 2023).",
      scientificContent:
        "Artigo Interativo de Sono/Estresse + síntese Oxford DRIVER (Workload Pressures & Psychological Safety).",
      saasTrack:
        "APP-03 (Plano de Ação PGR 90 dias) + APP-02 Eixo 5 para capacitação de 14 gestores de linha.",
      collectiveGovernance:
        "Hierarquia MTE Nível 1–2: AEP/NR-17 na central de atendimento, redistribuição de demandas e revisão mensal com a CIPA.",
    },
    evidenceCodes: ["KRIS2005", "SILV2011", "FURT2020", "KELL2014", "ALAN2023", "MTE2026"],
  },
  {
    id: "escola_ensino_medio_lgpd",
    categoryLabelPtBr: "Cenário Fictício 02 · Escola Pública (LGPD Art. 14 + Mini PERMA+V + VIA)",
    titlePtBr: "Escola Estadual de Ensino Médio (214 Estudantes + 28 Docentes)",
    subtitlePtBr:
      "Leitura dupla protegida: bem-estar estudantil com calibragem etária VIA e proteção docente comparada ao benchmark de Ensino.",
    contextSummaryPtBr:
      "Rede escolar fictícia aplicou Mini PERMA+V (24 itens) e forças VIA nos estudantes com consentimento parental (LGPD Art. 14), enquanto docentes responderam recorte anônimo do COPSOQ II. Uma turma de projeto especial (n = 4) permaneceu ocultada por privacidade.",
    instrumentsUsed: ["Mini PERMA+V (24 itens)", "VIA EFC (Calibragem ≤ 19 anos)", "COPSOQ II Docente"],
    totalRespondents: 242,
    suppressedSubgroupsCount: 1,
    privacyRuleSummaryPtBr:
      "LGPD Art. 14 + k ≥ 5: nenhuma nota emocional individual de estudante é exibida à direção. Turma com 4 participantes é suprimida automaticamente.",
    keyFindingsPtBr: [
      "Nos estudantes, Vitalidade (38/100 — Fraco) e Engajamento (48/100 — Médio) sofrem impacto direto de sono irregular e uso noturno de telas.",
      "Aplicada calibragem etária VIA (Alves & Ambiel, 2018): Esperança e Curiosidade se destacam como alavancas naturais para projetos ativos.",
      "Na equipe docente (n = 28), o burnout agregado chegou a 3,24 — acima do benchmark do setor de Ensino do COPSOQ II Portugal (3,00) — exigindo cuidado com quem educa.",
    ],
    indicatorProfile: [
      {
        indicatorId: "perma_v",
        labelPtBr: "Vitalidade Estudantil (V)",
        shortAxisLabel: "Vitalidade",
        score0To100: 38,
        tier: "fraco",
        nativeReadingPtBr: "Mini PERMA+V · Atenção (38/100)",
      },
      {
        indicatorId: "copsoq_saude_burnout_sono",
        labelPtBr: "Proteção Burnout Docente",
        shortAxisLabel: "Docentes",
        score0To100: 44,
        tier: "medio",
        nativeReadingPtBr: "COPSOQ 3,24/5 (acima ref. Ensino 3,00)",
      },
      {
        indicatorId: "perma_e",
        labelPtBr: "Engajamento Escolar (E)",
        shortAxisLabel: "Engajamento",
        score0To100: 48,
        tier: "medio",
        nativeReadingPtBr: "Mini PERMA+V · Desenvolvimento",
      },
      {
        indicatorId: "perma_a",
        labelPtBr: "Realização & Metas (A)",
        shortAxisLabel: "Realização",
        score0To100: 56,
        tier: "medio",
        nativeReadingPtBr: "Mini PERMA+V · Desenvolvimento",
      },
      {
        indicatorId: "perma_p",
        labelPtBr: "Emoções Positivas (P)",
        shortAxisLabel: "Emoções (P)",
        score0To100: 66,
        tier: "bom",
        nativeReadingPtBr: "Mini PERMA+V · Bom",
      },
      {
        indicatorId: "perma_r",
        labelPtBr: "Relacionamentos (R)",
        shortAxisLabel: "Vínculos (R)",
        score0To100: 75,
        tier: "bom",
        nativeReadingPtBr: "Mini PERMA+V · Força (75/100)",
      },
    ],
    subgroupsTable: [
      {
        subgroupNamePtBr: "1ª Série · Ensino Médio",
        sampleSize: 76,
        suppressed: false,
        overallScore0To100: 55,
        tierLabelPtBr: "Médio · Transição",
        highlightNotePtBr: "Foco em rotina de sono e acolhimento de pertencimento.",
      },
      {
        subgroupNamePtBr: "2ª Série · Ensino Médio",
        sampleSize: 72,
        suppressed: false,
        overallScore0To100: 61,
        tierLabelPtBr: "Médio · Evolução",
        highlightNotePtBr: "Ativar projetos de Flow com forças assinatura VIA.",
      },
      {
        subgroupNamePtBr: "3ª Série · Pré-Vestibular",
        sampleSize: 62,
        suppressed: false,
        overallScore0To100: 46,
        tierLabelPtBr: "Médio/Crítico · Pressão",
        highlightNotePtBr: "Alta pressão avaliativa: prioridade para Vitalidade e WOOP.",
      },
      {
        subgroupNamePtBr: "Corpo Docente",
        sampleSize: 28,
        suppressed: false,
        overallScore0To100: 48,
        tierLabelPtBr: "Médio · Alerta Ensino",
        highlightNotePtBr: "Reduzir burocracia pedagógica e criar pausas de apoio mútuo.",
      },
      {
        subgroupNamePtBr: "Núcleo de Apoio Especializado",
        sampleSize: 4,
        suppressed: true,
        overallScore0To100: null,
        tierLabelPtBr: "Ocultado (k < 5)",
        highlightNotePtBr: "Proteção LGPD Art. 14: grupo < 5 respondentes nunca é exibido isoladamente.",
      },
    ],
    prediction12Weeks: [
      { weekLabel: "Sem 0", semIntervencao: 54, comPlanoRecomendado: 54 },
      { weekLabel: "Sem 2", semIntervencao: 53, comPlanoRecomendado: 58 },
      { weekLabel: "Sem 4", semIntervencao: 52, comPlanoRecomendado: 62 },
      { weekLabel: "Sem 6", semIntervencao: 51, comPlanoRecomendado: 66 },
      { weekLabel: "Sem 8", semIntervencao: 50, comPlanoRecomendado: 70 },
      { weekLabel: "Sem 10", semIntervencao: 49, comPlanoRecomendado: 73 },
      { weekLabel: "Sem 12", semIntervencao: 49, comPlanoRecomendado: 76 },
    ],
    predictionMethodNotePtBr:
      "Simulação pedagógica ancorada em intervenções escolares PERMA (Kern et al., 2015), protocolo de sono/vitalidade (Walker; Singh) e proteção docente (COPSOQ II).",
    recommendedActions4Layers: {
      immediateMicroPractice:
        "Protocolo de 7 Dias de Vitalidade (luz natural, sono e respiração de 2 min antes das avaliações na 3ª série).",
      scientificContent:
        "Artigos Interativos 'Radar da Atenção' e 'Sono & Vitalidade' + TED de Csikszentmihalyi (TED-003).",
      saasTrack:
        "APP-01 (Trilha Jovens PERMA+V & Forças VIA) + APP-02 Eixo 2 para formação continuada dos 28 docentes.",
      collectiveGovernance:
        "Reorganizar calendário de provas cumulativas, proteger horários de planejamento docente e manter encaminhamento ético à rede escolar/UBS.",
    },
    evidenceCodes: ["KERN2015", "ALVE2018", "SILV2011", "WALK2017", "SING2023", "BALB2023"],
  },
  {
    id: "comunidade_fib_cidades_df",
    categoryLabelPtBr: "Cenário Fictício 03 · Comunidade & Território (FIB Cidades Brasília 2024)",
    titlePtBr: "Região Administrativa Urbana — Diagnóstico Territorial (N = 312)",
    subtitlePtBr:
      "Mapeamento das 9 dimensões da FIB integradas a ODS, CODESE, ESG e Teoria U para decisões comunitárias e públicas.",
    contextSummaryPtBr:
      "Pesquisa territorial fictícia inspirada na I Pesquisa FIB Cidades Brasília 2024 envolvendo moradores adultos, estudantes e equipamentos comunitários. Os dados permitem priorizar investimentos locais sem estigmatizar nenhum setor censitário.",
    instrumentsUsed: ["FIB Cidades Brasília 2024 (9 Dimensões)", "Cruzamento ODS / ESG / Teoria U"],
    totalRespondents: 312,
    suppressedSubgroupsCount: 1,
    privacyRuleSummaryPtBr:
      "Agregação por faixa e território com k ≥ 5; subgrupo socioeducativo com n = 4 é ocultado automaticamente e analisado apenas em rede protetiva.",
    keyFindingsPtBr: [
      "Uso do Tempo (deslocamento urbano + jornada) e Saúde Preventiva ficaram na faixa Fraco/Médio (39 e 46 pontos), indicando impacto direto na vitalidade local.",
      "Cultura e Festas Populares (79/100 — Bom) despontam como o ativo comunitário mais forte para mobilizar moradores.",
      "Sinais de desconexão social entre jovens adultos sugerem ativação de praças vivas, esporte comunitário e oficinas intergeracionais.",
    ],
    indicatorProfile: [
      {
        indicatorId: "fibt_bem_estar_tempo",
        labelPtBr: "Uso do Tempo Urbano",
        shortAxisLabel: "Tempo",
        score0To100: 39,
        tier: "fraco",
        nativeReadingPtBr: "FIB Cidades 2,56/5 · Atenção",
      },
      {
        indicatorId: "fibc_sofrimento_desconexao",
        labelPtBr: "Proteção Desconexão",
        shortAxisLabel: "Saúde Emoc.",
        score0To100: 47,
        tier: "medio",
        nativeReadingPtBr: "Marcador invertido 3,12/5",
      },
      {
        indicatorId: "perma_v",
        labelPtBr: "Saúde & Áreas Verdes",
        shortAxisLabel: "Saúde/Verde",
        score0To100: 52,
        tier: "medio",
        nativeReadingPtBr: "FIB Cidades 3,08/5 · ODS 3/11",
      },
      {
        indicatorId: "fibc_vitalidade_comunitaria_esg",
        labelPtBr: "Vitalidade Comunitária",
        shortAxisLabel: "Comunidade",
        score0To100: 64,
        tier: "medio",
        nativeReadingPtBr: "FIB Cidades 3,56/5",
      },
      {
        indicatorId: "fibt_governanca_empresa",
        labelPtBr: "Participação & Govern.",
        shortAxisLabel: "Governança",
        score0To100: 59,
        tier: "medio",
        nativeReadingPtBr: "FIB Cidades 3,36/5 · ODS 16",
      },
      {
        indicatorId: "fibt_padrao_educacao_cultura",
        labelPtBr: "Cultura & Identidade",
        shortAxisLabel: "Cultura",
        score0To100: 79,
        tier: "bom",
        nativeReadingPtBr: "FIB Cidades 4,16/5 · Ativo Local",
      },
    ],
    subgroupsTable: [
      {
        subgroupNamePtBr: "Moradores Adultos (25–59 anos)",
        sampleSize: 164,
        suppressed: false,
        overallScore0To100: 54,
        tierLabelPtBr: "Médio · Pressão de Tempo",
        highlightNotePtBr: "Deslocamento diário comprime sono e lazer familiar.",
      },
      {
        subgroupNamePtBr: "Jovens e Estudantes (15–24 anos)",
        sampleSize: 98,
        suppressed: false,
        overallScore0To100: 58,
        tierLabelPtBr: "Médio · Potencial Cultural",
        highlightNotePtBr: "Alta adesão a cultura/esporte; demanda por espaços de encontro.",
      },
      {
        subgroupNamePtBr: "Pessoas Idosas (60+ anos)",
        sampleSize: 46,
        suppressed: false,
        overallScore0To100: 71,
        tierLabelPtBr: "Bom · Capital Social",
        highlightNotePtBr: "Forte vínculo comunitário; potencial para mentoria intergeracional.",
      },
      {
        subgroupNamePtBr: "Recorte Socioeducativo Local",
        sampleSize: 4,
        suppressed: true,
        overallScore0To100: null,
        tierLabelPtBr: "Ocultado (k < 5)",
        highlightNotePtBr: "Sigilo absoluto protegido; atendimento direto via rede especializada.",
      },
    ],
    prediction12Weeks: [
      { weekLabel: "Sem 0", semIntervencao: 57, comPlanoRecomendado: 57 },
      { weekLabel: "Sem 2", semIntervencao: 57, comPlanoRecomendado: 59 },
      { weekLabel: "Sem 4", semIntervencao: 56, comPlanoRecomendado: 62 },
      { weekLabel: "Sem 6", semIntervencao: 56, comPlanoRecomendado: 65 },
      { weekLabel: "Sem 8", semIntervencao: 55, comPlanoRecomendado: 68 },
      { weekLabel: "Sem 10", semIntervencao: 55, comPlanoRecomendado: 71 },
      { weekLabel: "Sem 12", semIntervencao: 55, comPlanoRecomendado: 73 },
    ],
    predictionMethodNotePtBr:
      "Cenário territorial simulado integrando prescrição verde (White et al., 2019), capital social (Estudo de Harvard) e governança participativa (Teoria U / FIB Cidades).",
    recommendedActions4Layers: {
      immediateMicroPractice:
        "Caminhadas comunitárias semanais em parques locais (meta coletiva de 120 min/semana na natureza).",
      scientificContent:
        "Painéis abertos da Ciência da Felicidade e rodas de conversa sobre vínculos e longevidade (TED-001).",
      saasTrack:
        "APP-01 nas escolas da região + APP-02 (Eixo 7 · Cidades Felizes) para lideranças comunitárias e gestores públicos.",
      collectiveGovernance:
        "Pacto local escola-parque-cultura alinhado aos ODS 3 e 11, utilizando os ativos culturais locais (79/100) como porta de entrada.",
    },
    evidenceCodes: ["FIBC2024", "WHIT2019", "ALVE2018", "DECI2000"],
  },
  {
    id: "ecossistema_combo_federado",
    categoryLabelPtBr: "Cenário Fictício 04 · Ecossistema Multi-SaaS (Gamificação Federada)",
    titlePtBr: "Assinatura Unificada em Combo (APP-01 + APP-02 + APP-03)",
    subtitlePtBr:
      "Como uma mesma pessoa interage com PERMA Lab, Artigos Científicos e TED Talks pontuando sem conflito em cada SaaS.",
    contextSummaryPtBr:
      "Demonstração arquitetural com coorte piloto de 36 gestores-educadores inscritos simultaneamente em mais de um aplicativo do ecossistema. Cada plataforma mantém seu painel, banco e regras de negócio autônomas, consumindo o mesmo registro imutável de aprendizagem.",
    instrumentsUsed: ["Mini PERMA+V", "FIB-T", "VIA 24 Forças", "Registro Federado xAPI"],
    totalRespondents: 36,
    suppressedSubgroupsCount: 0,
    privacyRuleSummaryPtBr:
      "Isolamento por domínio: dados escolares (APP-01), certificação dos 7 Eixos (APP-02) e indicadores PGR (APP-03) nunca se misturam nos painéis administrativos.",
    keyFindingsPtBr: [
      "Uma prática concluída no PERMA Lab gera 1 evento canônico com chave idempotente — impossibilitando contagem duplicada ou conflito de estado.",
      "No APP-01, o evento soma XP de trilha prática; no APP-02, conta como atividade complementar certificável; no APP-03, soma apenas na taxa agregada anônima de engajamento PGR.",
      "Usuários em combo têm retenção simulada superior por enxergarem coerência entre diagnóstico, micro-prática e aprofundamento científico.",
    ],
    indicatorProfile: [
      {
        indicatorId: "perma_e",
        labelPtBr: "Engajamento (PERMA Lab)",
        shortAxisLabel: "PERMA Lab",
        score0To100: 78,
        tier: "bom",
        nativeReadingPtBr: "Micro-práticas +35 XP federado",
      },
      {
        indicatorId: "perma_m",
        labelPtBr: "Aprofundamento (Artigos)",
        shortAxisLabel: "Artigos",
        score0To100: 82,
        tier: "bom",
        nativeReadingPtBr: "Laboratórios +40 XP federado",
      },
      {
        indicatorId: "via_coragem_vitalidade_esperanca",
        labelPtBr: "Ativação de Forças VIA",
        shortAxisLabel: "Forças VIA",
        score0To100: 74,
        tier: "bom",
        nativeReadingPtBr: "Top 5 Forças Assinatura",
      },
      {
        indicatorId: "fibt_governanca_empresa",
        labelPtBr: "Aplicação em Liderança",
        shortAxisLabel: "Liderança",
        score0To100: 71,
        tier: "bom",
        nativeReadingPtBr: "FIB-T F3 2,84/4,00",
      },
      {
        indicatorId: "nr1_fatores_psicossociais_pgr",
        labelPtBr: "Maturidade PGR / NR-1",
        shortAxisLabel: "NR-1 GRO",
        score0To100: 86,
        tier: "muito_bom",
        nativeReadingPtBr: "Risco Baixo · PDCA ativo",
      },
      {
        indicatorId: "perma_v",
        labelPtBr: "Vitalidade Sustentada",
        shortAxisLabel: "Vitalidade",
        score0To100: 76,
        tier: "bom",
        nativeReadingPtBr: "Protocolo 7 Dias concluído",
      },
    ],
    subgroupsTable: [
      {
        subgroupNamePtBr: "APP-01 · Hub Bem-Estar Jovens & Escolas",
        sampleSize: 36,
        suppressed: false,
        overallScore0To100: 77,
        tierLabelPtBr: "Bom · Autônomo",
        highlightNotePtBr: "Regras locais de XP juvenil/docente + proteção LGPD Art. 14.",
      },
      {
        subgroupNamePtBr: "APP-02 · Formação Ciência da Felicidade (7 Eixos)",
        sampleSize: 36,
        suppressed: false,
        overallScore0To100: 81,
        tierLabelPtBr: "Bom · Certificável",
        highlightNotePtBr: "TEDs, PERMA Lab e Artigos contam como horas complementares.",
      },
      {
        subgroupNamePtBr: "APP-03 · NR-1 Corporativo (Privacy Vault)",
        sampleSize: 36,
        suppressed: false,
        overallScore0To100: 85,
        tierLabelPtBr: "Muito Bom · Auditável",
        highlightNotePtBr: "Adesão convertida em indicador agregado de eficácia de plano PGR.",
      },
    ],
    prediction12Weeks: [
      { weekLabel: "Sem 0", semIntervencao: 62, comPlanoRecomendado: 62 },
      { weekLabel: "Sem 2", semIntervencao: 62, comPlanoRecomendado: 67 },
      { weekLabel: "Sem 4", semIntervencao: 61, comPlanoRecomendado: 72 },
      { weekLabel: "Sem 6", semIntervencao: 61, comPlanoRecomendado: 76 },
      { weekLabel: "Sem 8", semIntervencao: 60, comPlanoRecomendado: 80 },
      { weekLabel: "Sem 10", semIntervencao: 60, comPlanoRecomendado: 83 },
      { weekLabel: "Sem 12", semIntervencao: 60, comPlanoRecomendado: 86 },
    ],
    predictionMethodNotePtBr:
      "Projeção de engajamento baseada na Teoria da Autodeterminação (Deci & Ryan, 2000) e prática espaçada com feedback imediato entre ferramentas complementares.",
    recommendedActions4Layers: {
      immediateMicroPractice:
        "1 micro-prática guiada no PERMA Lab gera evento único xAPI reconhecido instantaneamente nos apps ativos.",
      scientificContent:
        "Conclusão de Artigo Interativo ou TED Talk desbloqueia selo científico no APP-02 e trilha de aplicação no APP-01.",
      saasTrack:
        "Passaporte Unificado de Combo exibe visão pessoal consolidada sem misturar dashboards administrativos.",
      collectiveGovernance:
        "Cada tenant escolar ou corporativo audita somente seus próprios agregados com k ≥ 5 e trilha de conformidade.",
    },
    evidenceCodes: ["DECI2000", "SEL2005", "REGI2025", "MTE2026"],
  },
];

// ─── Simulador Interativo de Predição (Usado pela API e pela UI) ───────────

export interface MatrixSimulationRequest {
  readonly indicatorId: string;
  readonly rawPrimaryValue: number;
  readonly rawSecondaryValue?: number; // usado para Probabilidade na Matriz 5×5 NR-1
  readonly cohortSize: number;
  readonly participantProfile: ParticipantAudienceProfile;
  readonly participantAge?: number;
  readonly sector?: "ensino" | "servicos_empresas";
  readonly activeEntitlements: readonly EcosystemTargetApp[];
}

export interface MatrixSimulationResponse {
  readonly indicator: MatrixIndicatorNode;
  readonly normalization: NormalizedScoreResult;
  readonly privacyGuard: CohortPrivacyGuardResult;
  readonly prescription: TierPrescriptionBlueprint;
  readonly federatedRouting: FederatedEventRoutingResult;
  readonly projected12Weeks: readonly ScenarioPredictionWeek[];
  readonly references: readonly ScientificReferenceRecord[];
}

export function runMatrixPredictionSimulation(
  req: MatrixSimulationRequest,
): MatrixSimulationResponse {
  const indicator =
    SUPER_INTERSECTION_MATRIX.find((item) => item.id === req.indicatorId) ??
    SUPER_INTERSECTION_MATRIX[0];

  let normalization: NormalizedScoreResult;
  switch (indicator.instrumentId) {
    case "mini_perma_v2":
      normalization = normalizeMiniPermaDimension(req.rawPrimaryValue);
      break;
    case "fib_t_2020":
      normalization = normalizeFibTScore(req.rawPrimaryValue);
      break;
    case "fib_cidades_2024":
      normalization = normalizeFibCidadesScore(
        req.rawPrimaryValue,
        indicator.polarity === "risk_exposure",
      );
      break;
    case "copsoq_ii_media_76":
      normalization = normalizeCopsoqSubscale({
        mean1To5: req.rawPrimaryValue,
        subscalePolarity: indicator.polarity,
        sector: req.sector,
      });
      break;
    case "via_efc_24":
      normalization = normalizeViaStrength({
        mean0To4: req.rawPrimaryValue,
        participantAge: req.participantAge,
      });
      break;
    case "nr1_gro_5x5":
    default:
      normalization = normalizeNr1RiskMatrix(req.rawPrimaryValue, req.rawSecondaryValue ?? 3);
      break;
  }

  const privacyGuard = evaluateCohortPrivacyGuard(req.cohortSize, 5);
  const prescription = indicator.tiers[normalization.tier.id];
  const references = getReferencesByCodes(prescription.evidenceCodes);

  const federatedRouting = evaluateFederatedLearningEvent({
    eventId: `sim_${indicator.code.toLowerCase()}_${normalization.canonicalScore0To100}`,
    activityType: "perma_lab",
    activityTitlePtBr: prescription.layer1MicroPractice.titlePtBr,
    participantProfile: req.participantProfile,
    activeEntitlements: req.activeEntitlements.length > 0 ? req.activeEntitlements : ["APP-01", "APP-02"],
    canonicalIndicatorId: indicator.id,
    resultingTier: normalization.tier.id,
  });

  // Curva ilustrativa de 12 semanas ancorada no ponto inicial normalizado
  const start = normalization.canonicalScore0To100;
  const maxGain = start <= 39 ? 28 : start <= 64 ? 20 : start <= 84 ? 11 : 4;
  const drift = start <= 39 ? -6 : start <= 64 ? -3 : -1;
  const steps = [0, 2, 4, 6, 8, 10, 12];
  const projected12Weeks: ScenarioPredictionWeek[] = steps.map((week, idx) => {
    const progress = idx / (steps.length - 1);
    const easedGain = Math.round(maxGain * (1 - Math.pow(1 - progress, 1.65)));
    const baseline = Math.max(5, Math.min(100, Math.round(start + drift * progress)));
    const withPlan = Math.max(5, Math.min(98, start + easedGain));
    return {
      weekLabel: `Sem ${week}`,
      semIntervencao: baseline,
      comPlanoRecomendado: withPlan,
    };
  });

  return {
    indicator,
    normalization,
    privacyGuard,
    prescription,
    federatedRouting,
    projected12Weeks,
    references,
  };
}

// ─── Serializador Canônico RAG em Markdown (Auditoria & Download) ───────────

export function serializeSuperMatrixToMarkdown(): string {
  const lines: string[] = [
    "# Super Matriz de Intersecção Orientada por Dados & Base Canônica RAG (v4.0)",
    "",
    "> **Ecossistema Felicidade para Todos** · Governança Científica, NR-1 (Portaria MTE nº 1.419/2024) e Arquitetura Multi-SaaS (`APP-01`, `APP-02`, `APP-03`).",
    "",
    "## 1. Régua Canônica de 4 Faixas (Normalização Universal 0–100)",
    "",
    "| Faixa | Score (0–100) | Equivalência NR-1 (ISO 45002) | Prazo Sugerido | Postura Metodológica |",
    "|---|---|---|---|---|",
    ...CANONICAL_4_TIERS.map(
      (t) =>
        `| **${t.labelPtBr}** | \`${t.minScore}–${t.maxScore}\` | ${t.nr1Equivalent} | ${t.nr1DeadlinePtBr} | ${t.pedagogicalPosturePtBr} |`,
    ),
    "",
    "## 2. Instrumentos Registrados (Plugin Registry 2.0)",
    "",
    ...ASSESSMENT_PLUGIN_REGISTRY.map(
      (p) =>
        `- **${p.namePtBr}** (\`${p.id}\`, ${p.itemCount} itens) · Escala: ${p.nativeScaleLabel} · Fórmula: \`${p.canonicalFormulaPtBr}\` · Apps: ${p.targetApps.join(", ")}`,
    ),
    "",
    "## 3. Os 9 Pilares Científicos de Benchmark",
    "",
    ...BENCHMARK_METHODOLOGIES_9.map(
      (m) =>
        `${m.order}. **${m.namePtBr}** — ${m.plainSummaryPtBr} *(${m.keyAuthors})*`,
    ),
    "",
    "## 4. Super Matriz Prescritiva (Indicadores × 4 Faixas × 4 Camadas)",
    "",
  ];

  for (const node of SUPER_INTERSECTION_MATRIX) {
    lines.push(`### ${node.code} · ${node.indicatorNamePtBr} (${node.instrumentShortLabel})`);
    lines.push(`- **Escala nativa**: ${node.nativeScaleHintPtBr}`);
    lines.push(`- **Polaridade**: ${node.polarity === "risk_exposure" ? "Invertida (exposição ao risco)" : "Direta (fator protetor)"}`);
    lines.push(`- **Intersecção entre instrumentos**: ${node.crosswalkSummaryPtBr}`);
    lines.push("");
    lines.push("| Faixa | Leitura Diagnóstica | Camada 1 · Micro-Prática | Camada 2 · Artigo + TED | Camada 3 · Trilha SaaS | Camada 4 · Ação Coletiva NR-1/DRIVER | Evidências |");
    lines.push("|---|---|---|---|---|---|---|");
    for (const tierKey of ["fraco", "medio", "bom", "muito_bom"] as const) {
      const cell = node.tiers[tierKey];
      const tierLabel = classifyCanonicalTier(
        tierKey === "fraco" ? 20 : tierKey === "medio" ? 50 : tierKey === "bom" ? 75 : 92,
      ).shortLabelPtBr;
      lines.push(
        `| **${tierLabel}** | ${cell.diagnosticNarrativePtBr} | ${cell.layer1MicroPractice.titlePtBr} (${cell.layer1MicroPractice.durationLabel}) | ${cell.layer2ScientificContent.interactiveArticleTitle} + ${cell.layer2ScientificContent.tedCode} | ${cell.layer3SaasTrack.app01Module} / ${cell.layer3SaasTrack.app02Module} / ${cell.layer3SaasTrack.app03Action} | ${cell.layer4CollectiveNr1Driver.collectiveInterventionPtBr} *(${cell.layer4CollectiveNr1Driver.suggestedDeadlinePtBr})* | ${cell.evidenceCodes.join(", ")} |`,
      );
    }
    lines.push("");
  }

  lines.push("## 5. Bibliografia Científica Auditada");
  lines.push("");
  for (const ref of SCIENTIFIC_BIBLIOGRAPHY_REGISTRY) {
    lines.push(
      `- **[${ref.code} · ${ref.evidenceTier}]** ${ref.authors} (${ref.year}). *${ref.title}*. ${ref.venue}. **Achado**: ${ref.empiricalFindingPtBr} **Limite/Guardrail**: ${ref.guardrailPtBr}`,
    );
  }
  lines.push("");

  return lines.join("\n");
}
