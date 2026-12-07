/**
 * Normalizador Psicométrico Universal & Plugin Registry 2.0 (4 Faixas Canônicas)
 *
 * Harmoniza instrumentos com escalas heterogêneas (Mini PERMA+V, FIB-T, FIB Cidades,
 * COPSOQ II, VIA/EFC e NR-1 GRO/PGR 5×5) para uma régua comum de 0 a 100 pontos e
 * 4 faixas operacionais (Fraco, Médio, Bom, Muito Bom), mantendo:
 * - Preservação transparente da zona/semáforo nativo de cada instrumento;
 * - Inversão explícita de polaridade para fatores de risco/exposição negativa;
 * - Calibragem desenvolvimental para jovens (≤ 19 anos) na EFC/VIA (Alves & Ambiel, 2018);
 * - Guarda de privacidade por k-anonimato (k ≥ 5) e supressão complementar.
 *
 * 100% isomórfico (Node Express + React + Vitest), determinístico e sem alucinação.
 */

import type { AssessmentInstrumentId } from "./scientificBibliographyRegistry.ts";

export type CanonicalScoreTier = "fraco" | "medio" | "bom" | "muito_bom";

export type InstrumentPolarity = "protective" | "risk_exposure" | "mixed";

export type EcosystemTargetApp = "APP-01" | "APP-02" | "APP-03";

export type ParticipantAudienceProfile =
  | "estudante"
  | "educador"
  | "trabalhador"
  | "lider_rh_sst"
  | "cidadao_gestor";

export type Nr1RiskClassification = "Muito Alto" | "Alto" | "Médio" | "Baixo";

export interface CanonicalTierSpec {
  readonly id: CanonicalScoreTier;
  readonly labelPtBr: string;
  readonly shortLabelPtBr: string;
  readonly minScore: number;
  readonly maxScore: number;
  readonly pedagogicalPosturePtBr: string;
  readonly nr1Equivalent: Nr1RiskClassification;
  readonly nr1DeadlinePtBr: string;
  readonly hierarchyPriorityPtBr: string;
  readonly hexAccent: string;
  readonly hexBgSoft: string;
}

export const CANONICAL_4_TIERS: readonly CanonicalTierSpec[] = [
  {
    id: "fraco",
    labelPtBr: "Fraco · Prioridade Crítica",
    shortLabelPtBr: "Fraco",
    minScore: 0,
    maxScore: 39,
    pedagogicalPosturePtBr:
      "Estabilização imediata, proteção coletiva e acolhimento seguro. Reduzir sobrecarga antes de cobrar alta performance.",
    nr1Equivalent: "Muito Alto",
    nr1DeadlinePtBr: "Ação imediata (ou < 3 meses em risco Alto)",
    hierarchyPriorityPtBr: "1º Eliminar/Substituir perigo e 2º Proteção Coletiva / Redesenho do Trabalho",
    hexAccent: "#B91C1C",
    hexBgSoft: "#FEF2F2",
  },
  {
    id: "medio",
    labelPtBr: "Médio · Zona de Atenção",
    shortLabelPtBr: "Médio",
    minScore: 40,
    maxScore: 64,
    pedagogicalPosturePtBr:
      "Regulação, clareza de rotina e reconstrução de recursos. Combinar ajustes organizacionais com micro-práticas diárias.",
    nr1Equivalent: "Médio",
    nr1DeadlinePtBr: "Plano de ação estruturado (< 9 meses)",
    hierarchyPriorityPtBr: "3º Medidas Administrativas / Organização do Trabalho + Suporte Gerencial",
    hexAccent: "#B45309",
    hexBgSoft: "#FFFBEB",
  },
  {
    id: "bom",
    labelPtBr: "Bom · Consolidado",
    shortLabelPtBr: "Bom",
    minScore: 65,
    maxScore: 84,
    pedagogicalPosturePtBr:
      "Consolidação de hábitos, aprofundamento científico e ativação deliberada de forças de caráter e Flow.",
    nr1Equivalent: "Baixo",
    nr1DeadlinePtBr: "Monitoramento contínuo (até 12 meses)",
    hierarchyPriorityPtBr: "4º Manutenção Preventiva, Educação Continuada e Recursos Positivos",
    hexAccent: "#047857",
    hexBgSoft: "#ECFDF5",
  },
  {
    id: "muito_bom",
    labelPtBr: "Muito Bom · Florescimento",
    shortLabelPtBr: "Muito Bom",
    minScore: 85,
    maxScore: 100,
    pedagogicalPosturePtBr:
      "Florescimento ativo, liderança multiplicadora e prevenção de sobreuso ou fadiga silenciosa.",
    nr1Equivalent: "Baixo",
    nr1DeadlinePtBr: "Fator protetor ativo · Boas práticas no PGR/ESG",
    hierarchyPriorityPtBr: "5º Disseminação de Cultura Protetora e Mentoria entre Pares",
    hexAccent: "#1D4ED8",
    hexBgSoft: "#EFF6FF",
  },
];

export function classifyCanonicalTier(score0To100: number): CanonicalTierSpec {
  const clamped = Math.max(0, Math.min(100, Math.round(score0To100)));
  if (clamped <= 39) return CANONICAL_4_TIERS[0];
  if (clamped <= 64) return CANONICAL_4_TIERS[1];
  if (clamped <= 84) return CANONICAL_4_TIERS[2];
  return CANONICAL_4_TIERS[3];
}

export interface AssessmentPluginDescriptor {
  readonly id: AssessmentInstrumentId;
  readonly namePtBr: string;
  readonly shortNamePtBr: string;
  readonly version: string;
  readonly statusInEcosystem: "ativo" | "homologado_piloto" | "pronto_para_ativacao";
  readonly itemCount: number;
  readonly nativeScaleLabel: string;
  readonly polarity: InstrumentPolarity;
  readonly targetApps: readonly EcosystemTargetApp[];
  readonly privacyTier: "lgpd_art14_k5" | "privacy_vault_nr1_k5" | "territorial_agregado_k5";
  readonly nativeCutoffsSummaryPtBr: string;
  readonly canonicalFormulaPtBr: string;
  readonly primaryReferenceCode: string;
}

/**
 * Plugin Registry 2.0: contrato declarativo para instrumentos atuais e futuros.
 * Qualquer novo questionário (ex.: WHO-5, DASS-21 educativo, escala escolar municipal)
 * entra aqui sem reescrever o motor de recomendação ou a gamificação federada.
 */
export const ASSESSMENT_PLUGIN_REGISTRY: readonly AssessmentPluginDescriptor[] = [
  {
    id: "mini_perma_v2",
    namePtBr: "Mini PERMA+V – 24 itens (Ensino Médio e Jovens)",
    shortNamePtBr: "Mini PERMA+V",
    version: "2.0",
    statusInEcosystem: "ativo",
    itemCount: 24,
    nativeScaleLabel: "Likert 1–5 (4 itens por dimensão · soma 4–20)",
    polarity: "protective",
    targetApps: ["APP-01", "APP-02"],
    privacyTier: "lgpd_art14_k5",
    nativeCutoffsSummaryPtBr:
      "Atenção (0–39) · Desenvolvimento (40–69) · Força (70–100) — triagem educativa não clínica.",
    canonicalFormulaPtBr: "score = ((soma_bruta - 4) / 16) × 100",
    primaryReferenceCode: "KERN2015",
  },
  {
    id: "fib_t_2020",
    namePtBr: "Escala de Felicidade Interna Bruta do Trabalhador (FIB-T)",
    shortNamePtBr: "FIB-T (Trabalho)",
    version: "2020.1",
    statusInEcosystem: "ativo",
    itemCount: 32,
    nativeScaleLabel: "Likert 0–4 (anônimo · 3 Fatores / 9 Domínios FIB)",
    polarity: "protective",
    targetApps: ["APP-02", "APP-03"],
    privacyTier: "privacy_vault_nr1_k5",
    nativeCutoffsSummaryPtBr:
      "Média fatorial 0,00–4,00 nos fatores Padrão de Vida, Bem-Estar e Satisfação/Governança.",
    canonicalFormulaPtBr: "score = (media_fator_ou_dominio / 4) × 100",
    primaryReferenceCode: "FURT2020",
  },
  {
    id: "fib_cidades_2024",
    namePtBr: "Pesquisa FIB Cidades / Brasília 2024 (Territorial, Escolar & ESG)",
    shortNamePtBr: "FIB Cidades",
    version: "2024.1",
    statusInEcosystem: "homologado_piloto",
    itemCount: 54,
    nativeScaleLabel: "9 Dimensões FIB cruzadas com ODS, CODESE, ESG e Teoria U",
    polarity: "mixed",
    targetApps: ["APP-01", "APP-02"],
    privacyTier: "territorial_agregado_k5",
    nativeCutoffsSummaryPtBr:
      "Recorte por público (estudantes, equipes/adultos, socioeducativo) com alertas de sofrimento emocional.",
    canonicalFormulaPtBr:
      "Itens positivos: ((media - 1)/4)×100 · Marcadores de sofrimento: polaridade invertida + alerta não clínico",
    primaryReferenceCode: "FIBC2024",
  },
  {
    id: "copsoq_ii_media_76",
    namePtBr: "Copenhagen Psychosocial Questionnaire (COPSOQ II — Versão Média)",
    shortNamePtBr: "COPSOQ II",
    version: "PT-2013 / 76 itens",
    statusInEcosystem: "pronto_para_ativacao",
    itemCount: 76,
    nativeScaleLabel: "Likert 1–5 (29 subescalas em 8 macro-domínios · itens 42 e 45 invertidos)",
    polarity: "mixed",
    targetApps: ["APP-03", "APP-02"],
    privacyTier: "privacy_vault_nr1_k5",
    nativeCutoffsSummaryPtBr:
      "Semáforo em tercis 2,33 e 3,66 (Verde favorável / Amarelo intermédio / Vermelho risco à saúde — direção varia por subescala).",
    canonicalFormulaPtBr:
      "Subescala de Risco: ((5 - media)/4)×100 · Subescala Protetora: ((media - 1)/4)×100",
    primaryReferenceCode: "SILV2011",
  },
  {
    id: "via_efc_24",
    namePtBr: "Escala de Forças de Caráter (EFC Brasil / Classificação VIA)",
    shortNamePtBr: "VIA · 24 Forças",
    version: "PT-BR 2021",
    statusInEcosystem: "homologado_piloto",
    itemCount: 71,
    nativeScaleLabel: "Likert 0–4 (6 Virtudes e 24 Forças · α = 0,95)",
    polarity: "protective",
    targetApps: ["APP-01", "APP-02"],
    privacyTier: "lgpd_art14_k5",
    nativeCutoffsSummaryPtBr:
      "Top 5 Forças Assinatura + calibragem desenvolvimental para jovens ≤ 19 anos (Alves & Ambiel, 2018).",
    canonicalFormulaPtBr: "score = (media_0_4 / 4) × 100 (+ ajuste etário interpretativo ≤ 19 anos)",
    primaryReferenceCode: "ALVE2018",
  },
  {
    id: "nr1_gro_5x5",
    namePtBr: "Matriz de Riscos Psicossociais NR-1 GRO/PGR (ISO 45002:2023)",
    shortNamePtBr: "NR-1 GRO 5×5",
    version: "MTE 2026",
    statusInEcosystem: "ativo",
    itemCount: 7,
    nativeScaleLabel: "Severidade (1–5) × Probabilidade (1–5) = Índice de Risco (1–25)",
    polarity: "risk_exposure",
    targetApps: ["APP-03"],
    privacyTier: "privacy_vault_nr1_k5",
    nativeCutoffsSummaryPtBr:
      "Baixo (1–4) · Médio (5–9) · Alto (10–15) · Muito Alto (16–25), integrado à NR-17 e CIPA.",
    canonicalFormulaPtBr: "score_protetivo = Math.round(((25 - risco_1_25) / 24) * 100)",
    primaryReferenceCode: "MTE2026",
  },
];

// ─── Normalizadores Determinísticos por Instrumento ─────────────────────────

export interface NormalizedScoreResult {
  readonly instrumentId: AssessmentInstrumentId;
  readonly rawDisplay: string;
  readonly canonicalScore0To100: number;
  readonly tier: CanonicalTierSpec;
  readonly polarityApplied: "direct" | "inverted";
  readonly nativeClassificationLabel: string;
  readonly developmentalOrSectorNote?: string;
  readonly safetyEscalationRequired: boolean;
}

export function normalizeMiniPermaDimension(rawSum4To20: number): NormalizedScoreResult {
  const clamped = Math.max(4, Math.min(20, rawSum4To20));
  const score = Math.round(((clamped - 4) / 16) * 100);
  const nativeZone =
    score <= 39 ? "Zona de Atenção (0–39)" : score <= 69 ? "Zona de Desenvolvimento (40–69)" : "Zona de Força (70–100)";
  return {
    instrumentId: "mini_perma_v2",
    rawDisplay: `Soma ${clamped}/20`,
    canonicalScore0To100: score,
    tier: classifyCanonicalTier(score),
    polarityApplied: "direct",
    nativeClassificationLabel: nativeZone,
    safetyEscalationRequired: score <= 25,
  };
}

export function normalizeFibTScore(mean0To4: number): NormalizedScoreResult {
  const clamped = Math.max(0, Math.min(4, mean0To4));
  const score = Math.round((clamped / 4) * 100);
  const nativeLabel =
    clamped < 1.6
      ? "Baixa Satisfação / Alerta FIB-T"
      : clamped < 2.6
        ? "Faixa Intermediária FIB-T"
        : clamped < 3.4
          ? "Faixa Positiva FIB-T"
          : "Alta Felicidade no Trabalho FIB-T";
  return {
    instrumentId: "fib_t_2020",
    rawDisplay: `Média ${clamped.toFixed(2)}/4,00`,
    canonicalScore0To100: score,
    tier: classifyCanonicalTier(score),
    polarityApplied: "direct",
    nativeClassificationLabel: nativeLabel,
    safetyEscalationRequired: score <= 25,
  };
}

export function normalizeFibCidadesScore(
  mean1To5: number,
  isDistressIndicator = false,
): NormalizedScoreResult {
  const clamped = Math.max(1, Math.min(5, mean1To5));
  const score = isDistressIndicator
    ? Math.round(((5 - clamped) / 4) * 100)
    : Math.round(((clamped - 1) / 4) * 100);
  const tier = classifyCanonicalTier(score);
  return {
    instrumentId: "fib_cidades_2024",
    rawDisplay: `Média ${clamped.toFixed(2)}/5,00${isDistressIndicator ? " (marcador de sofrimento)" : ""}`,
    canonicalScore0To100: score,
    tier,
    polarityApplied: isDistressIndicator ? "inverted" : "direct",
    nativeClassificationLabel: isDistressIndicator
      ? clamped >= 3.66
        ? "Sinal Elevado de Sofrimento/Desconexão"
        : clamped >= 2.34
          ? "Atenção Territorial Moderada"
          : "Baixo Sinal de Sofrimento"
      : `Dimensão FIB Cidades · ${tier.shortLabelPtBr}`,
    safetyEscalationRequired: isDistressIndicator && clamped >= 3.8,
  };
}

/**
 * Inversão obrigatória dos itens 42 e 45 na versão média (76 itens) do COPSOQ II Portugal.
 */
export function reverseCopsoqItem1To5(rawValue: number): number {
  const clamped = Math.max(1, Math.min(5, Math.round(rawValue)));
  return 6 - clamped;
}

export const COPSOQ_SECTOR_BENCHMARKS = {
  ensino: {
    labelPtBr: "Setor de Ensino (Benchmark COPSOQ II Portugal)",
    burnoutMean: 3.0,
    stressMean: 3.01,
    emotionalDemandsMean: 3.45,
  },
  servicos_empresas: {
    labelPtBr: "Serviços e Empresas (Referência Geral N = 4.162)",
    burnoutMean: 2.68,
    stressMean: 2.71,
    emotionalDemandsMean: 2.85,
  },
} as const;

export function normalizeCopsoqSubscale(params: {
  mean1To5: number;
  subscalePolarity: "risk_exposure" | "protective";
  sector?: "ensino" | "servicos_empresas";
}): NormalizedScoreResult {
  const clamped = Math.max(1, Math.min(5, params.mean1To5));
  const isRisk = params.subscalePolarity === "risk_exposure";
  const score = isRisk
    ? Math.round(((5 - clamped) / 4) * 100)
    : Math.round(((clamped - 1) / 4) * 100);

  let trafficLight: string;
  if (isRisk) {
    trafficLight =
      clamped >= 3.66
        ? "Semáforo Vermelho (Risco à Saúde · ≥ 3,66)"
        : clamped >= 2.34
          ? "Semáforo Amarelo (Intermédio · 2,34–3,65)"
          : "Semáforo Verde (Favorável · ≤ 2,33)";
  } else {
    trafficLight =
      clamped <= 2.33
        ? "Semáforo Vermelho (Risco à Saúde · ≤ 2,33)"
        : clamped < 3.66
          ? "Semáforo Amarelo (Intermédio · 2,34–3,65)"
          : "Semáforo Verde (Favorável · ≥ 3,66)";
  }

  let sectorNote: string | undefined;
  if (params.sector === "ensino" && isRisk && clamped >= COPSOQ_SECTOR_BENCHMARKS.ensino.burnoutMean) {
    sectorNote =
      "Acima da referência do setor de Ensino (COPSOQ II: burnout 3,00 / estresse 3,01) — priorizar proteção docente coletiva.";
  }

  return {
    instrumentId: "copsoq_ii_media_76",
    rawDisplay: `Média ${clamped.toFixed(2)}/5,00`,
    canonicalScore0To100: score,
    tier: classifyCanonicalTier(score),
    polarityApplied: isRisk ? "inverted" : "direct",
    nativeClassificationLabel: trafficLight,
    developmentalOrSectorNote: sectorNote,
    safetyEscalationRequired: isRisk && clamped >= 4.0,
  };
}

export function normalizeViaStrength(params: {
  mean0To4: number;
  participantAge?: number;
}): NormalizedScoreResult {
  const clamped = Math.max(0, Math.min(4, params.mean0To4));
  const score = Math.round((clamped / 4) * 100);
  const isYouth = typeof params.participantAge === "number" && params.participantAge <= 19;
  const developmentalNote = isYouth
    ? "Calibragem juvenil aplicada (Alves & Ambiel, 2018): jovens ≤ 19 anos apresentam pontuações naturais menores em forças de caráter por estarem em fase de consolidação identitária — usar abordagem de estímulo progressivo."
    : undefined;
  const nativeLabel =
    score >= 80
      ? "Força Assinatura (Top Potencial VIA)"
      : score >= 60
        ? "Força de Apoio Desenvolvida"
        : score >= 40
          ? "Força em Desenvolvimento"
          : "Força Latente (Oportunidade de Cultivo)";

  return {
    instrumentId: "via_efc_24",
    rawDisplay: `Média ${clamped.toFixed(2)}/4,00`,
    canonicalScore0To100: score,
    tier: classifyCanonicalTier(score),
    polarityApplied: "direct",
    nativeClassificationLabel: nativeLabel,
    developmentalOrSectorNote: developmentalNote,
    safetyEscalationRequired: false,
  };
}

export function normalizeNr1RiskMatrix(
  severity1To5: number,
  probability1To5: number,
): NormalizedScoreResult {
  const sev = Math.max(1, Math.min(5, Math.round(severity1To5)));
  const prob = Math.max(1, Math.min(5, Math.round(probability1To5)));
  const product = sev * prob; // 1..25

  let nr1Level: Nr1RiskClassification;
  let canonicalScore: number;
  if (product >= 16) {
    nr1Level = "Muito Alto";
    canonicalScore = Math.max(5, Math.round(32 - ((product - 16) / 9) * 27));
  } else if (product >= 10) {
    nr1Level = "Alto";
    canonicalScore = Math.round(39 - ((product - 10) / 5) * 10);
  } else if (product >= 5) {
    nr1Level = "Médio";
    canonicalScore = Math.round(64 - ((product - 5) / 4) * 20);
  } else {
    nr1Level = "Baixo";
    canonicalScore = Math.round(95 - ((product - 1) / 3) * 22);
  }

  return {
    instrumentId: "nr1_gro_5x5",
    rawDisplay: `S=${sev} × P=${prob} (Índice ${product}/25)`,
    canonicalScore0To100: canonicalScore,
    tier: classifyCanonicalTier(canonicalScore),
    polarityApplied: "inverted",
    nativeClassificationLabel: `Risco NR-1 ${nr1Level} (Matriz 5×5 ISO 45002)`,
    safetyEscalationRequired: product >= 16,
  };
}

// ─── Proteção de Privacidade Agregada (k-Anonimato ≥ 5) ────────────────────

export interface CohortPrivacyGuardResult {
  readonly sampleSize: number;
  readonly minThresholdK: number;
  readonly isSuppressed: boolean;
  readonly statusLabelPtBr: string;
  readonly explanationPtBr: string;
}

export function evaluateCohortPrivacyGuard(
  sampleSize: number,
  minThresholdK = 5,
): CohortPrivacyGuardResult {
  const safeN = Math.max(0, Math.floor(sampleSize));
  const safeK = Math.max(5, Math.floor(minThresholdK));
  const isSuppressed = safeN < safeK;

  if (isSuppressed) {
    return {
      sampleSize: safeN,
      minThresholdK: safeK,
      isSuppressed: true,
      statusLabelPtBr: `Dados ocultados por privacidade (n = ${safeN} < ${safeK})`,
      explanationPtBr:
        "Para impedir a identificação indireta de qualquer respondente (LGPD Art. 14 e sigilo psicossocial NR-1), este recorte não exibe pontuações isoladas. Os dados permanecem contabilizados apenas no agregado institucional superior.",
    };
  }

  return {
    sampleSize: safeN,
    minThresholdK: safeK,
    isSuppressed: false,
    statusLabelPtBr: `Agregado seguro exibido (n = ${safeN} ≥ ${safeK})`,
    explanationPtBr:
      "Amostra atinge o limiar mínimo de k-anonimato, permitindo leitura coletiva e plano de ação sem expor respostas individuais.",
  };
}
