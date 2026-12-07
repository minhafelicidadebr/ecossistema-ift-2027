/**
 * Motor Determinístico de Inteligência Pedagógica & Gestão de Conhecimento Escolar
 * (Arquitetura TocTech + Governança Científica ARGO 4.0)
 *
 * Responsabilidades puras e auditáveis:
 * 1. Isolamento por Tenant (schoolId) e controle de acesso por papel RBAC (docente, coordenador, gestor_escolar);
 * 2. Normalização psicométrica na régua comum 0–100 em 4 faixas (Fraco, Médio, Bom, Muito Bom);
 * 3. Barreira obrigatória de privacidade k-anonimato (k ≥ 5) — qualquer turma/recorte com n < 5 é suprimido;
 * 4. Hierarquia ética NR-1 ("Ambiente e Organização do Trabalho Primeiro, Hábito Em Seguida");
 * 5. Geração de recomendações acionáveis para o Estúdio IA com explicação causal completa (XAI — botão "i")
 *    e payload pronto de pré-preenchimento (1 clique) para Slides, Infográficos, Podcasts e Guias de Família.
 */

import type { EducatorAudience } from "./educatorPromptEngine";

export type SchoolRole = "docente" | "coordenador" | "gestor_escolar";

export type ScientificInstrumentId = "PERMA_V" | "FIB_T" | "COPSOQ_II" | "VIA" | "NR1";

export type PsychometricTier = "fraco" | "medio" | "bom" | "muito_bom";

export type SchoolCohortScope =
  | "turma_9a"
  | "turma_8b"
  | "turma_eletiva_7c"
  | "escola_inteira"
  | "equipe_nr1"
  | "comunidade_familias";

export type RecommendedStudioArtifact =
  | "infographic"
  | "mind_map"
  | "slides_15"
  | "podcast_2vozes"
  | "study_guide"
  | "faq_briefing";

export interface SchoolTenantProfile {
  readonly schoolId: string;
  readonly schoolName: string;
  readonly municipality: string;
  readonly networkLabel: string;
  readonly activeHubs: readonly string[];
  readonly minKAnonymity: number;
}

export interface EducatorDemoIdentity {
  readonly id: string;
  readonly name: string;
  readonly role: SchoolRole;
  readonly roleLabel: string;
  readonly schoolId: string;
  readonly department: string;
  readonly avatarKey: "professora" | "coordenador" | "gestora";
  readonly allowedScopes: readonly SchoolCohortScope[];
  readonly permissionSummary: string;
}

export interface IndicatorSnapshot {
  readonly id: string;
  readonly instrument: ScientificInstrumentId;
  readonly instrumentLabel: string;
  readonly dimensionCode: string;
  readonly dimensionLabel: string;
  readonly score0to100: number;
  readonly deltaPreviousCycle: number;
}

export interface CohortDiagnosticSnapshot {
  readonly scopeId: SchoolCohortScope;
  readonly label: string;
  readonly shortLabel: string;
  readonly category: "turma" | "escola" | "docentes_nr1" | "familias";
  readonly respondentsN: number;
  readonly lastCollectionLabel: string;
  readonly indicators: readonly IndicatorSnapshot[];
}

export interface SafeCohortView {
  readonly scopeId: SchoolCohortScope;
  readonly label: string;
  readonly shortLabel: string;
  readonly category: CohortDiagnosticSnapshot["category"];
  readonly respondentsN: number;
  readonly lastCollectionLabel: string;
  readonly suppressedByKAnonymity: boolean;
  readonly suppressionReason?: string;
  readonly indicators: ReadonlyArray<IndicatorSnapshot & { readonly tier: PsychometricTier; readonly tierLabel: string }>;
}

export interface StudioPrefillPayload {
  readonly moduleKey: string;
  readonly moduleLabel: string;
  readonly audience: EducatorAudience;
  readonly schoolName: string;
  readonly customGoal: string;
  readonly lessonFocus: string;
  readonly recommendedArtifact: RecommendedStudioArtifact;
  readonly recommendedVisualStyle:
    | "minimalista"
    | "argila_3d"
    | "aquarela"
    | "caderno_esboco"
    | "isometrico"
    | "revista_cientifica";
}

export interface ExplainableRecommendationRationale {
  readonly statisticalSignal: string;
  readonly matrixRule: string;
  readonly privacyAndEthicsGuarantee: string;
  readonly scientificReferences: readonly string[];
  readonly federatedHubIntegration: string;
  readonly expectedPedagogicalOutcome: string;
}

export interface StudioActionRecommendation {
  readonly id: string;
  readonly scopeId: SchoolCohortScope;
  readonly scopeLabel: string;
  readonly instrument: ScientificInstrumentId;
  readonly instrumentLabel: string;
  readonly indicatorCode: string;
  readonly indicatorLabel: string;
  readonly score0to100: number;
  readonly tier: PsychometricTier;
  readonly tierLabel: string;
  readonly priorityLevel: "prioritaria" | "estrategica" | "potencializadora";
  readonly interventionLayer: "ambiente_primeiro_nr1" | "acao_pedagogica_turma" | "ponte_familia_comunidade";
  readonly actionTitle: string;
  readonly mediaFormatLabel: string;
  readonly executiveSummary: string;
  readonly suggestedPromptAngle: string;
  readonly prefill: StudioPrefillPayload;
  readonly xai: ExplainableRecommendationRationale;
}

export const MIN_K_ANONYMITY = 5;

export const DEMO_PILOT_TENANT: SchoolTenantProfile = {
  schoolId: "tenant-cef04-bsb-piloto2027",
  schoolName: "CEF 04 · Escola Piloto Brasília",
  municipality: "Brasília · DF",
  networkLabel: "Proposta 5 Escolas Piloto 2027",
  activeHubs: [
    "Estúdio IA Educador",
    "Provinha & Roleta 3D",
    "Mural de Gentilezas",
    "Portal da Família",
    "NR-1 & COPSOQ Docente",
  ],
  minKAnonymity: MIN_K_ANONYMITY,
};

export const EDUCATOR_DEMO_IDENTITIES: readonly EducatorDemoIdentity[] = [
  {
    id: "edu-camila-docente",
    name: "Profª Camila Nogueira",
    role: "docente",
    roleLabel: "Professora · Ensino Fundamental II",
    schoolId: DEMO_PILOT_TENANT.schoolId,
    department: "Ciências Humanas & Projeto de Vida (9º A · 8º B · Eletiva 7º C)",
    avatarKey: "professora",
    allowedScopes: ["turma_9a", "turma_8b", "turma_eletiva_7c", "comunidade_familias"],
    permissionSummary:
      "Acesso exclusivo aos agregados anônimos (k ≥ 5) das suas turmas vinculadas e da Ponte Família–Escola.",
  },
  {
    id: "edu-rafael-coord",
    name: "Coord. Rafael Mendes",
    role: "coordenador",
    roleLabel: "Coordenador Pedagógico",
    schoolId: DEMO_PILOT_TENANT.schoolId,
    department: "Coordenação Pedagógica · Anos Finais & Formação Docente",
    avatarKey: "coordenador",
    allowedScopes: [
      "turma_9a",
      "turma_8b",
      "turma_eletiva_7c",
      "escola_inteira",
      "comunidade_familias",
    ],
    permissionSummary:
      "Visão consolidada por turmas, escola inteira e engajamento das famílias, sem dados clínicos individuais.",
  },
  {
    id: "edu-helena-gestora",
    name: "Helena Duarte",
    role: "gestor_escolar",
    roleLabel: "Gestora Escolar · Direção Geral",
    schoolId: DEMO_PILOT_TENANT.schoolId,
    department: "Direção Geral & Governança NR-1 / Escola Piloto 2027",
    avatarKey: "gestora",
    allowedScopes: [
      "escola_inteira",
      "equipe_nr1",
      "turma_9a",
      "turma_8b",
      "turma_eletiva_7c",
      "comunidade_familias",
    ],
    permissionSummary:
      "Governança completa do tenant escolar: turmas, clima institucional, NR-1/COPSOQ dos colaboradores e famílias (k ≥ 5).",
  },
];

export const SCHOOL_COHORT_SNAPSHOTS: readonly CohortDiagnosticSnapshot[] = [
  {
    scopeId: "turma_9a",
    label: "Turma 9º Ano A (Manhã)",
    shortLabel: "9º Ano A",
    category: "turma",
    respondentsN: 29,
    lastCollectionLabel: "Ciclo 01 · Há 4 dias",
    indicators: [
      {
        id: "9a-perma-a",
        instrument: "PERMA_V",
        instrumentLabel: "PERMA+V",
        dimensionCode: "A",
        dimensionLabel: "Realização & Senso de Progresso",
        score0to100: 44,
        deltaPreviousCycle: -7,
      },
      {
        id: "9a-perma-r",
        instrument: "PERMA_V",
        instrumentLabel: "PERMA+V",
        dimensionCode: "R",
        dimensionLabel: "Relacionamentos & Pertencimento",
        score0to100: 68,
        deltaPreviousCycle: +4,
      },
      {
        id: "9a-fibt-psi",
        instrument: "FIB_T",
        instrumentLabel: "FIB-T",
        dimensionCode: "BP",
        dimensionLabel: "Bem-Estar Psicológico & Comparação Digital",
        score0to100: 48,
        deltaPreviousCycle: -5,
      },
      {
        id: "9a-via-auto",
        instrument: "VIA",
        instrumentLabel: "Forças VIA",
        dimensionCode: "PER",
        dimensionLabel: "Perseverança & Autorregulação",
        score0to100: 52,
        deltaPreviousCycle: +1,
      },
    ],
  },
  {
    scopeId: "turma_8b",
    label: "Turma 8º Ano B (Manhã)",
    shortLabel: "8º Ano B",
    category: "turma",
    respondentsN: 26,
    lastCollectionLabel: "Ciclo 01 · Há 6 dias",
    indicators: [
      {
        id: "8b-perma-r",
        instrument: "PERMA_V",
        instrumentLabel: "PERMA+V",
        dimensionCode: "R",
        dimensionLabel: "Relacionamentos Positivos na Turma",
        score0to100: 41,
        deltaPreviousCycle: -9,
      },
      {
        id: "8b-perma-v",
        instrument: "PERMA_V",
        instrumentLabel: "PERMA+V",
        dimensionCode: "V",
        dimensionLabel: "Vitalidade, Sono & Energia Escolar",
        score0to100: 49,
        deltaPreviousCycle: -4,
      },
      {
        id: "8b-via-gent",
        instrument: "VIA",
        instrumentLabel: "Forças VIA",
        dimensionCode: "GEN",
        dimensionLabel: "Gentileza & Inteligência Social",
        score0to100: 74,
        deltaPreviousCycle: +6,
      },
    ],
  },
  {
    scopeId: "turma_eletiva_7c",
    label: "Turma Eletiva 7º C (Amostra Reduzida)",
    shortLabel: "Eletiva 7º C (n=4)",
    category: "turma",
    respondentsN: 4,
    lastCollectionLabel: "Ciclo 01 · Em coleta",
    indicators: [
      {
        id: "7c-perma-p",
        instrument: "PERMA_V",
        instrumentLabel: "PERMA+V",
        dimensionCode: "P",
        dimensionLabel: "Emoções Positivas",
        score0to100: 51,
        deltaPreviousCycle: 0,
      },
    ],
  },
  {
    scopeId: "escola_inteira",
    label: "Escola Inteira · Consolidado (342 estudantes)",
    shortLabel: "Escola Inteira",
    category: "escola",
    respondentsN: 342,
    lastCollectionLabel: "Consolidado Mensal · Ciclo 01",
    indicators: [
      {
        id: "esc-perma-a",
        instrument: "PERMA_V",
        instrumentLabel: "PERMA+V",
        dimensionCode: "A",
        dimensionLabel: "Realização & Metas Estudantis",
        score0to100: 53,
        deltaPreviousCycle: +2,
      },
      {
        id: "esc-fibt-com",
        instrument: "FIB_T",
        instrumentLabel: "FIB-T",
        dimensionCode: "VC",
        dimensionLabel: "Vitalidade Comunitária & Clima Escolar",
        score0to100: 66,
        deltaPreviousCycle: +5,
      },
      {
        id: "esc-perma-v",
        instrument: "PERMA_V",
        instrumentLabel: "PERMA+V",
        dimensionCode: "V",
        dimensionLabel: "Vitalidade & Higiene do Sono",
        score0to100: 47,
        deltaPreviousCycle: -3,
      },
      {
        id: "esc-via-cur",
        instrument: "VIA",
        instrumentLabel: "Forças VIA",
        dimensionCode: "CUR",
        dimensionLabel: "Curiosidade & Amor ao Aprendizado",
        score0to100: 79,
        deltaPreviousCycle: +7,
      },
    ],
  },
  {
    scopeId: "equipe_nr1",
    label: "Equipe Docente & Colaboradores (NR-1 · COPSOQ II)",
    shortLabel: "Equipe · NR-1",
    category: "docentes_nr1",
    respondentsN: 38,
    lastCollectionLabel: "Inventário GRO/PGR · Ciclo 01",
    indicators: [
      {
        id: "nr1-copsoq-emo",
        instrument: "COPSOQ_II",
        instrumentLabel: "COPSOQ II (Copenhague)",
        dimensionCode: "DE",
        dimensionLabel: "Demandas Emocionais & Ritmo de Trabalho",
        score0to100: 38,
        deltaPreviousCycle: -6,
      },
      {
        id: "nr1-gro-apoio",
        instrument: "NR1",
        instrumentLabel: "NR-1 Psicossocial",
        dimensionCode: "GRO",
        dimensionLabel: "Clareza de Papéis & Apoio da Liderança",
        score0to100: 56,
        deltaPreviousCycle: +3,
      },
      {
        id: "nr1-fibt-tempo",
        instrument: "FIB_T",
        instrumentLabel: "FIB-T",
        dimensionCode: "UT",
        dimensionLabel: "Uso Equilibrado do Tempo Docente",
        score0to100: 43,
        deltaPreviousCycle: -4,
      },
    ],
  },
  {
    scopeId: "comunidade_familias",
    label: "Comunidade Escolar & Famílias (Ponte Casa–Escola)",
    shortLabel: "Famílias",
    category: "familias",
    respondentsN: 114,
    lastCollectionLabel: "Pulso Familiar · Ciclo 01",
    indicators: [
      {
        id: "fam-fibt-com",
        instrument: "FIB_T",
        instrumentLabel: "FIB-T",
        dimensionCode: "DF",
        dimensionLabel: "Diálogo Familiar & Tempo de Qualidade",
        score0to100: 46,
        deltaPreviousCycle: +2,
      },
      {
        id: "fam-perma-r",
        instrument: "PERMA_V",
        instrumentLabel: "PERMA+V",
        dimensionCode: "R",
        dimensionLabel: "Vínculo Família–Escola (Participação em TEDs/Poemas)",
        score0to100: 61,
        deltaPreviousCycle: +9,
      },
    ],
  },
];

export function classifyPsychometricTier(score0to100: number): {
  tier: PsychometricTier;
  tierLabel: string;
} {
  const clamped = Math.max(0, Math.min(100, Math.round(score0to100)));
  if (clamped < 45) return { tier: "fraco", tierLabel: "Fraco · Prioridade Imediata" };
  if (clamped < 65) return { tier: "medio", tierLabel: "Médio · Em Desenvolvimento" };
  if (clamped < 82) return { tier: "bom", tierLabel: "Bom · Saudável" };
  return { tier: "muito_bom", tierLabel: "Muito Bom · Força Protetiva" };
}

/**
 * Aplica isolamento RBAC + Barreira de Privacidade k-Anonimato (k ≥ 5) antes de expor qualquer indicador.
 */
export function getSafeCohortsForEducator(
  identity: EducatorDemoIdentity,
  minK = MIN_K_ANONYMITY,
): readonly SafeCohortView[] {
  return SCHOOL_COHORT_SNAPSHOTS.filter((snapshot) =>
    identity.allowedScopes.includes(snapshot.scopeId),
  ).map((snapshot) => {
    const suppressed = snapshot.respondentsN < minK;
    if (suppressed) {
      return {
        scopeId: snapshot.scopeId,
        label: snapshot.label,
        shortLabel: snapshot.shortLabel,
        category: snapshot.category,
        respondentsN: snapshot.respondentsN,
        lastCollectionLabel: snapshot.lastCollectionLabel,
        suppressedByKAnonymity: true,
        suppressionReason: `Sigilo estatístico ativado (k ≥ ${minK}): esta turma possui ${snapshot.respondentsN} respostas coletadas. Os indicadores serão liberados automaticamente assim que atingir ${minK} participantes, protegendo a identidade individual (LGPD Art. 14).`,
        indicators: [],
      };
    }

    return {
      scopeId: snapshot.scopeId,
      label: snapshot.label,
      shortLabel: snapshot.shortLabel,
      category: snapshot.category,
      respondentsN: snapshot.respondentsN,
      lastCollectionLabel: snapshot.lastCollectionLabel,
      suppressedByKAnonymity: false,
      indicators: snapshot.indicators.map((ind) => {
        const { tier, tierLabel } = classifyPsychometricTier(ind.score0to100);
        return { ...ind, tier, tierLabel };
      }),
    };
  });
}

function buildRecommendationForIndicator(
  cohort: SafeCohortView,
  indicator: IndicatorSnapshot & { readonly tier: PsychometricTier; readonly tierLabel: string },
  schoolName: string,
): StudioActionRecommendation {
  const priorityLevel: StudioActionRecommendation["priorityLevel"] =
    indicator.score0to100 < 45
      ? "prioritaria"
      : indicator.score0to100 < 62
        ? "estrategica"
        : "potencializadora";

  // Regra 1: COPSOQ II / NR-1 — Hierarquia Ética Obrigatória ("Ambiente Primeiro, Hábito Em Seguida")
  if (indicator.instrument === "COPSOQ_II" || indicator.instrument === "NR1") {
    return {
      id: `rec-${cohort.scopeId}-${indicator.id}`,
      scopeId: cohort.scopeId,
      scopeLabel: cohort.label,
      instrument: indicator.instrument,
      instrumentLabel: indicator.instrumentLabel,
      indicatorCode: indicator.dimensionCode,
      indicatorLabel: indicator.dimensionLabel,
      score0to100: indicator.score0to100,
      tier: indicator.tier,
      tierLabel: indicator.tierLabel,
      priorityLevel,
      interventionLayer: "ambiente_primeiro_nr1",
      actionTitle:
        "Painel de Alívio de Sobrecarga Docente & Pacto de Organização do Trabalho (NR-1)",
      mediaFormatLabel: "Apresentação de 15 Slides + Plano de 50 min para Reunião Pedagógica",
      executiveSummary:
        "Sinal de sobrecarga emocional/ritmo na equipe docente. Pela regra científica da NR-1, o Estúdio recomenda iniciar por ajustes organizacionais e clareza de rotina antes de propor práticas individuais.",
      suggestedPromptAngle:
        "Criar material de reunião acolhedora com a equipe docente apresentando dados agregados sem culpabilização, 3 medidas imediatas de proteção de tempo pedagógico (GRO/PGR) e micro-rotina de apoio mútuo.",
      prefill: {
        moduleKey: "felicidade:m1-4",
        moduleLabel: "Método SPIRE · Bem-Estar Integral",
        audience: "professores",
        schoolName,
        customGoal: `Endereçar ${indicator.dimensionLabel} (${indicator.score0to100}/100 no ${indicator.instrumentLabel}) seguindo a hierarquia NR-1: redesenho de rotina coletiva primeiro, micro-hábitos sustentáveis em seguida.`,
        lessonFocus:
          "Proteção docente, prevenção de esgotamento e acordos organizacionais saudáveis (NR-1 + SPIRE)",
        recommendedArtifact: "study_guide",
        recommendedVisualStyle: "minimalista",
      },
      xai: {
        statisticalSignal: `${indicator.instrumentLabel} · ${indicator.dimensionLabel} registrou ${indicator.score0to100}/100 (${indicator.tierLabel}, variação de ${indicator.deltaPreviousCycle > 0 ? `+${indicator.deltaPreviousCycle}` : indicator.deltaPreviousCycle} pts) em amostra válida de n = ${cohort.respondentsN} colaboradores.`,
        matrixRule:
          "Regra NR1-COPSOQ-01 da Matriz Científica: pontuações abaixo de 55 em Demandas Emocionais ou Uso do Tempo acionam obrigatoriamente a camada 'Ambiente Primeiro', priorizando organização do trabalho e suporte da gestão.",
        privacyAndEthicsGuarantee:
          "Agregação estrita k ≥ 5 com anonimato irreversível de respondentes. Nenhum dado nominal ou prontuário individual é lido pela IA ou exibido à direção.",
        scientificReferences: [
          "NR-1 / Portaria MTE nº 1.419/2024 — Gerenciamento de Riscos Ocupacionais (GRO/PGR) Psicossociais",
          "Pejtersen et al. (2010) — Copenhagen Psychosocial Questionnaire (COPSOQ II)",
          "ISO 45003:2021 — Psychological Health and Safety at Work",
        ],
        federatedHubIntegration:
          "Sinal lido do Hub NR-1/COPSOQ da escola, cruzado com a Base Canônica PAA v4.0 e traduzido para o Estúdio IA sem misturar bases individuais.",
        expectedPedagogicalOutcome:
          "Redução de fadiga decisória, maior sensação de apoio institucional e clareza coletiva de prioridades no trimestre.",
      },
    };
  }

  // Regra 2: PERMA A (Realização baixa) -> Protocolo WOOP + Metas alcançáveis
  if (indicator.instrument === "PERMA_V" && indicator.dimensionCode === "A") {
    return {
      id: `rec-${cohort.scopeId}-${indicator.id}`,
      scopeId: cohort.scopeId,
      scopeLabel: cohort.label,
      instrument: indicator.instrument,
      instrumentLabel: indicator.instrumentLabel,
      indicatorCode: indicator.dimensionCode,
      indicatorLabel: indicator.dimensionLabel,
      score0to100: indicator.score0to100,
      tier: indicator.tier,
      tierLabel: indicator.tierLabel,
      priorityLevel,
      interventionLayer: "acao_pedagogica_turma",
      actionTitle: "Infográfico de Mural & Missão WOOP: Destravando Pequenas Conquistas",
      mediaFormatLabel: "Infográfico Visual (Argila 3D) + 15 Slides de Sala",
      executiveSummary:
        "A dimensão Realização (PERMA A) está em zona sensível nesta turma. Recomenda-se uma aula visual curta transformando grandes metas em micro-vitórias concretas via protocolo científico WOOP (Desejo, Resultado, Obstáculo, Plano).",
      suggestedPromptAngle:
        "Gerar infográfico vibrante de mural e aula prática de 50 minutos ensinando a turma a quebrar travas de procrastinação em planos 'Se–Então' tangíveis para esta semana.",
      prefill: {
        moduleKey: "bem-estar:habitos",
        moduleLabel: "Módulo 05 · Virando o Jogo da Vida Real",
        audience: "adolescentes",
        schoolName,
        customGoal: `Elevar a dimensão PERMA A (Realização, atualmente em ${indicator.score0to100}/100 na ${cohort.shortLabel}) usando metas WOOP, mentalidade de crescimento e celebração de micro-avanços.`,
        lessonFocus: "Protocolo WOOP (Gabriele Oettingen) e Intenções de Implementação (Se–Então)",
        recommendedArtifact: "infographic",
        recommendedVisualStyle: "argila_3d",
      },
      xai: {
        statisticalSignal: `PERMA+V · Dimensão A (Realização) marcou ${indicator.score0to100}/100 (${indicator.tierLabel}, ${indicator.deltaPreviousCycle} pts vs. ciclo anterior) em n = ${cohort.respondentsN} estudantes.`,
        matrixRule:
          "Regra PERMA-A-04: quando Realização cai abaixo de 55/100 em adolescentes, a matriz prioriza intervenções de autoeficácia concreta (WOOP + feedback de processo) antes de cobranças abstratas de desempenho.",
        privacyAndEthicsGuarantee:
          "Proteção integral LGPD Art. 14 e k ≥ 5: o Estúdio recebe apenas o indicador agregado da turma — zero nomes, notas ou perfis individuais de menores.",
        scientificReferences: [
          "Oettingen, G. (2014) — Rethinking Positive Thinking / Protocolo WOOP (MCII)",
          "Adler, A. (2016) — Ensino de Bem-Estar em Escolas (Butão, México e Peru; +desempenho acadêmico)",
          "Seligman, M. (2011) — Flourish & Modelo PERMA+V",
        ],
        federatedHubIntegration:
          "Conecta o diagnóstico agregado da turma ao Módulo 05 (Ciência do Bem-Estar) e ativa automaticamente a Provinha da Alegria + Diplominha ao final da aula.",
        expectedPedagogicalOutcome:
          "Aumento do senso de agência, redução da ansiedade de desempenho e elevação mensurável de PERMA A no próximo ciclo.",
      },
    };
  }

  // Regra 3: PERMA R (Relacionamentos) ou Comunidade/Famílias -> Ponte Família–Escola + Gentilezas
  if (
    indicator.dimensionCode === "R" ||
    cohort.category === "familias" ||
    indicator.dimensionCode === "DF"
  ) {
    const isFamilyScope = cohort.category === "familias";
    return {
      id: `rec-${cohort.scopeId}-${indicator.id}`,
      scopeId: cohort.scopeId,
      scopeLabel: cohort.label,
      instrument: indicator.instrument,
      instrumentLabel: indicator.instrumentLabel,
      indicatorCode: indicator.dimensionCode,
      indicatorLabel: indicator.dimensionLabel,
      score0to100: indicator.score0to100,
      tier: indicator.tier,
      tierLabel: indicator.tierLabel,
      priorityLevel,
      interventionLayer: isFamilyScope ? "ponte_familia_comunidade" : "acao_pedagogica_turma",
      actionTitle: isFamilyScope
        ? "Guia Prático para Famílias + Podcast-Aula de Conversa à Mesa"
        : "Campanha de Pertencimento, Escuta Ativa & Mural de Gentilezas na Turma",
      mediaFormatLabel: isFamilyScope
        ? "Guia p/ Famílias + Podcast-Aula em 2 Vozes"
        : "Podcast-Aula em 2 Vozes + Infográfico Aquarela",
      executiveSummary: isFamilyScope
        ? "O indicador de diálogo familiar aponta oportunidade de fortalecer a ponte casa–escola. Enviar um guia leve com 3 perguntas de mesa e um áudio curto para pais multiplica o vínculo sem sobrecarregar a rotina."
        : "A dimensão Relacionamentos (PERMA R) está vulnerável nesta turma. A matriz recomenda ativar dinâmicas de pertencimento, estudo de Harvard (85 anos) e reconhecimentos entre colegas no Mural de Gentilezas.",
      suggestedPromptAngle: isFamilyScope
        ? "Criar guia acolhedor para responsáveis sobre como transformar 10 minutos à mesa em vínculo protetor, conectando o vídeo TED de Harvard ao dia a dia em casa."
        : "Montar roteiro de aula e infográfico caloroso sobre conexões reais que protegem o cérebro, encerrando com envio de cartões no Mural de Gentilezas.",
      prefill: {
        moduleKey: "bem-estar:rewirements",
        moduleLabel: "Módulo 03 · O Que Realmente Funciona (De Verdade!)",
        audience: isFamilyScope ? "familias" : "adolescentes",
        schoolName,
        customGoal: `Fortalecer ${indicator.dimensionLabel} (${indicator.score0to100}/100 no ${indicator.instrumentLabel}) no recorte ${cohort.shortLabel} com práticas de conexão social, gratidão expressa e escuta empática.`,
        lessonFocus: isFamilyScope
          ? "Ponte Família–Escola: 3 perguntas de conversa acolhedora e estudo de Harvard (85 anos)"
          : "Conexões Sociais, Gentileza Ativa e Pertencimento na Turma (Estudo de Harvard + Mural de Gentilezas)",
        recommendedArtifact: isFamilyScope ? "faq_briefing" : "podcast_2vozes",
        recommendedVisualStyle: "aquarela",
      },
      xai: {
        statisticalSignal: `${indicator.instrumentLabel} · ${indicator.dimensionLabel} apresentou ${indicator.score0to100}/100 (${indicator.tierLabel}) em n = ${cohort.respondentsN} respostas válidas.`,
        matrixRule:
          "Regra PERMA-R-02: pontuações sensíveis em Relacionamentos ou Diálogo Familiar acionam intervenções pró-sociais (ocitocina + pertencimento) com integração direta ao Portal da Família e Mural de Gentilezas.",
        privacyAndEthicsGuarantee:
          "Zero exposição de conflitos individuais ou nomes de alunos. Dados 100% agregados (k ≥ 5) sob governança LGPD Art. 14.",
        scientificReferences: [
          "Waldinger, R. & Schulz, M. (2023) — Harvard Study of Adult Development (85 anos)",
          "Durlak et al. (2011) — Meta-análise CASEL (213 escolas, 270.034 estudantes; +11% ganho acadêmico)",
          "Dunn, Aknin & Norton (2008, Science) — Comportamento Pró-Social e Bem-Estar",
        ],
        federatedHubIntegration:
          "Aciona em sintonia o Estúdio IA, o Mural de Gentilezas (Kudos da Turma) e os vídeos TED comentados no Portal da Família.",
        expectedPedagogicalOutcome:
          "Melhora do clima de sala de aula, redução de isolamento social percebido e aumento do engajamento das famílias.",
      },
    };
  }

  // Regra 4: FIB-T Bem-Estar Psicológico / Comparação Digital -> Módulo 02 Expectativas
  if (indicator.instrument === "FIB_T" && indicator.dimensionCode === "BP") {
    return {
      id: `rec-${cohort.scopeId}-${indicator.id}`,
      scopeId: cohort.scopeId,
      scopeLabel: cohort.label,
      instrument: indicator.instrument,
      instrumentLabel: indicator.instrumentLabel,
      indicatorCode: indicator.dimensionCode,
      indicatorLabel: indicator.dimensionLabel,
      score0to100: indicator.score0to100,
      tier: indicator.tier,
      tierLabel: indicator.tierLabel,
      priorityLevel,
      interventionLayer: "acao_pedagogica_turma",
      actionTitle: "Infográfico Editorial: Desarmando o Bug da Comparação nas Redes Sociais",
      mediaFormatLabel: "Infográfico Visual (Revista Científica) + 15 Slides",
      executiveSummary:
        "O indicador FIB-T de Bem-Estar Psicológico sinaliza pressão por comparação social. A matriz sugere uma experiência visual desmistificando pontos de referência irreais das redes e a esteira hedônica.",
      suggestedPromptAngle:
        "Criar pôster visual de alto impacto e apresentação interativa comparando 'Expectativa do Feed × Vida Real', com micro-experimento de 7 dias de higiene digital consciente.",
      prefill: {
        moduleKey: "bem-estar:expectativas",
        moduleLabel: "Módulo 02 · O Bug das Expectativas",
        audience: "adolescentes",
        schoolName,
        customGoal: `Apoiar ${indicator.dimensionLabel} (${indicator.score0to100}/100 no FIB-T) na ${cohort.shortLabel}, trabalhando comparação social consciente e desaceleração da esteira hedônica.`,
        lessonFocus: "Comparação Social nas Redes, Esteira Hedônica e Pontos de Referência Saudáveis",
        recommendedArtifact: "infographic",
        recommendedVisualStyle: "revista_cientifica",
      },
      xai: {
        statisticalSignal: `FIB-T · ${indicator.dimensionLabel} marcou ${indicator.score0to100}/100 (${indicator.tierLabel}) em amostra válida de n = ${cohort.respondentsN}.`,
        matrixRule:
          "Regra FIB-BP-03: queda no domínio psicológico do FIB-T correlacionada a adolescentes ativa alfabetização emocional sobre comparação social e adaptação hedônica.",
        privacyAndEthicsGuarantee:
          "Processamento estritamente estatístico em nível de turma (k ≥ 5), preservando total anonimato dos estudantes.",
        scientificReferences: [
          "Ura, Alkire & Zangmo — Felicidade Interna Bruta (FIB / GNH) — Domínio Bem-Estar Psicológico",
          "Brickman & Campbell / Lyubomirsky — Adaptação Hedônica & Comparação Social",
          "BNCC Competências Gerais 5 (Cultura Digital) e 8 (Autoconhecimento e Autocuidado)",
        ],
        federatedHubIntegration:
          "Cruza diagnóstico FIB-T com o Módulo 02 (O Bug das Expectativas) e o Lab de Experimentos de 21 dias.",
        expectedPedagogicalOutcome:
          "Maior senso crítico frente às redes sociais, redução de ansiedade por comparação e autopercepção mais realista.",
      },
    };
  }

  // Regra 5: PERMA V (Vitalidade / Sono) -> Módulo 04 Hacks do Cérebro
  if (indicator.dimensionCode === "V") {
    return {
      id: `rec-${cohort.scopeId}-${indicator.id}`,
      scopeId: cohort.scopeId,
      scopeLabel: cohort.label,
      instrument: indicator.instrument,
      instrumentLabel: indicator.instrumentLabel,
      indicatorCode: indicator.dimensionCode,
      indicatorLabel: indicator.dimensionLabel,
      score0to100: indicator.score0to100,
      tier: indicator.tier,
      tierLabel: indicator.tierLabel,
      priorityLevel,
      interventionLayer: "acao_pedagogica_turma",
      actionTitle: "Mapa Visual: Rotina de Sono, Respiração Fisiológica & Energia para Aprender",
      mediaFormatLabel: "Mapa Visual (4 Ramos) + Plano de 50 min",
      executiveSummary:
        "Baixa vitalidade e fadiga impactam diretamente memória e atenção em aula. O Estúdio sugere um Mapa Visual direto sobre sono, movimento e suspiro fisiológico de 60 segundos.",
      suggestedPromptAngle:
        "Montar mapa visual claro em 4 ramos (Sono · Movimento · Foco · Respiração) com prática guiada de 60 segundos aplicável no início das aulas.",
      prefill: {
        moduleKey: "bem-estar:hacks",
        moduleLabel: "Módulo 04 · Hackeando o Cérebro para Sentir-se Melhor",
        audience: cohort.category === "escola" ? "campanha_escola" : "adolescentes",
        schoolName,
        customGoal: `Elevar Vitalidade e Energia (${indicator.score0to100}/100 no PERMA+V) em ${cohort.shortLabel} com ciência do sono, pausas ativas e regulação autonômica.`,
        lessonFocus: "Sono reparador, movimento, atenção plena e suspiro fisiológico (60s)",
        recommendedArtifact: "mind_map",
        recommendedVisualStyle: "isometrico",
      },
      xai: {
        statisticalSignal: `PERMA+V · Vitalidade marcou ${indicator.score0to100}/100 (${indicator.tierLabel}) em n = ${cohort.respondentsN}.`,
        matrixRule:
          "Regra PERMA-V-01: Vitalidade abaixo de 55/100 ativa protocolos somáticos e de higiene do sono antes de conteúdos de alta carga cognitiva.",
        privacyAndEthicsGuarantee:
          "Dados coletados exclusivamente em formato agregado (k ≥ 5), sem caráter clínico ou diagnóstico médico.",
        scientificReferences: [
          "Balban, Neri, Huberman & Spiegel (2023, Cell Reports Medicine) — Suspiro Cíclico e Redução de Estresse",
          "Walker, M. (2017) — Por Que Nós Dormimos: Consolidação de Memória e Regulação Emocional",
        ],
        federatedHubIntegration:
          "Integra indicador PERMA V ao Módulo 04, ao Atlas Somático da Academia de Experimentos e à comunicação de mural escolar.",
        expectedPedagogicalOutcome:
          "Melhora da disposição em sala, atenção sustentada e rotina de sono mais consciente compartilhada com as famílias.",
      },
    };
  }

  // Regra 6: Forças VIA ou Indicadores Potencializadores -> Celebrar Forças Protetivas
  return {
    id: `rec-${cohort.scopeId}-${indicator.id}`,
    scopeId: cohort.scopeId,
    scopeLabel: cohort.label,
    instrument: indicator.instrument,
    instrumentLabel: indicator.instrumentLabel,
    indicatorCode: indicator.dimensionCode,
    indicatorLabel: indicator.dimensionLabel,
    score0to100: indicator.score0to100,
    tier: indicator.tier,
    tierLabel: indicator.tierLabel,
    priorityLevel,
    interventionLayer: "acao_pedagogica_turma",
    actionTitle: `Alavanca de Forças: Potencializar "${indicator.dimensionLabel}" na Comunidade`,
    mediaFormatLabel: "Infográfico Minimalista + Apresentação de 15 Slides",
    executiveSummary:
      indicator.score0to100 >= 65
        ? `Força protetiva em destaque (${indicator.score0to100}/100)! A Ciência da Felicidade recomenda usar essa força já presente no grupo como ponte para alavancar indicadores mais sensíveis.`
        : `Oportunidade estratégica em ${indicator.dimensionLabel}. O Estúdio propõe uma trilha prática usando Forças de Caráter VIA e projetos colaborativos.`,
    suggestedPromptAngle:
      "Criar material visual positivo que reconhece as forças reais da turma e propõe um mini-projeto colaborativo conectando curiosidade, perseverança e impacto escolar.",
    prefill: {
      moduleKey: "felicidade:m1-3",
      moduleLabel: "Método PERMA+V · Dimensões do Bem-Estar",
      audience: cohort.category === "escola" ? "campanha_escola" : "adolescentes",
      schoolName,
      customGoal: `Usar ${indicator.dimensionLabel} (${indicator.score0to100}/100 no ${indicator.instrumentLabel}) como alavanca positiva em ${cohort.shortLabel}.`,
      lessonFocus: "Forças de Caráter VIA & Psicologia Positiva Aplicada ao Clima Escolar",
      recommendedArtifact: "infographic",
      recommendedVisualStyle: "minimalista",
    },
    xai: {
      statisticalSignal: `${indicator.instrumentLabel} · ${indicator.dimensionLabel} registrou ${indicator.score0to100}/100 (${indicator.tierLabel}) em n = ${cohort.respondentsN}.`,
      matrixRule:
        "Regra VIA-STRENGTH-01: o modelo de Educação Positiva combina correção de vulnerabilidades com ativação intencional das forças de caráter predominantes do coletivo.",
      privacyAndEthicsGuarantee:
        "Análise 100% agregada por grupo (k ≥ 5) com conformidade integral à LGPD Art. 14.",
      scientificReferences: [
        "Peterson, C. & Seligman, M. (2004) — Character Strengths and Virtues (VIA Classification)",
        "Fredrickson, B. (2001) — Broaden-and-Build Theory of Positive Emotions",
      ],
      federatedHubIntegration:
        "Conecta o perfil coletivo VIA/FIB-T aos 7 Eixos Formativos e à comunicação positiva da gestão escolar.",
      expectedPedagogicalOutcome:
        "Fortalecimento da identidade positiva da turma, maior engajamento em projetos interdisciplinares e reconhecimento coletivo.",
    },
  };
}

/**
 * Gera recomendações ordenadas por urgência científica (menor score / risco prioritário primeiro),
 * respeitando estritamente RBAC + supressão k ≥ 5 + filtro opcional de instrumento.
 */
export function buildStudioRecommendations(params: {
  readonly identity: EducatorDemoIdentity;
  readonly scopeId: SchoolCohortScope;
  readonly instrumentFilter?: ScientificInstrumentId | "TODOS";
  readonly schoolName?: string;
}): {
  readonly cohort: SafeCohortView | null;
  readonly recommendations: readonly StudioActionRecommendation[];
} {
  const safeCohorts = getSafeCohortsForEducator(params.identity);
  const cohort = safeCohorts.find((c) => c.scopeId === params.scopeId) ?? null;

  if (!cohort || cohort.suppressedByKAnonymity) {
    return { cohort, recommendations: [] };
  }

  const filteredIndicators = cohort.indicators.filter((ind) =>
    !params.instrumentFilter || params.instrumentFilter === "TODOS"
      ? true
      : ind.instrument === params.instrumentFilter,
  );

  // Ordenação científica: indicadores mais vulneráveis (menor score 0–100) têm prioridade máxima
  const sorted = [...filteredIndicators].sort((a, b) => a.score0to100 - b.score0to100);

  const recommendations = sorted.map((ind) =>
    buildRecommendationForIndicator(
      cohort,
      ind,
      params.schoolName || DEMO_PILOT_TENANT.schoolName,
    ),
  );

  return { cohort, recommendations };
}
