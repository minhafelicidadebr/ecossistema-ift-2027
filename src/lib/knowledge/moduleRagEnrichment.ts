/**
 * Ponte Unificada RAG v4.0 → 10 Dinâmicas de Aprendizagem + Motor SM-2 (Repetição Espaçada)
 *
 * Arquitetura 100% isomórfica (zero DOM, zero mídia):
 * - Enriquecimento contextual determinístico por `moduleId` (`m1-1`..`m7-5`)
 * - Algoritmo SM-2 simplificado para revisão espaçada nos Flashcards Ativos
 * - Starters de Neuroaprendizagem para transferência direta à AlegrIA
 */

import {
  CANONICAL_EVIDENCE_RECORDS,
  EVIDENCE_LEVEL_LABELS,
  TRANSFER_ACTIONS_A01_A08,
  type CanonicalEvidenceRecord,
  type TransferActionRecord,
} from "./canonicalEvidenceRegistry.ts";
import {
  ACADEMIC_OPEN_RESOURCES,
  LEARNING_SCIENCE_TECHNIQUES,
  TIER1_ACADEMIC_EXPANSION,
  type AcademicOpenResource,
  type LearningScienceTechnique,
} from "./tier1AcademicExpansion.ts";
import { CURATED_TED_CATALOG, type CuratedTedTalk } from "./curatedTedCatalog.ts";
import { YOUTH_MICRO_PRACTICES, type YouthMicroPractice } from "./youthMicroPractices.ts";
import {
  getModuleIntersection,
  type ModuleIntersectionEntry,
} from "./moduleIntersectionMatrix.ts";
import {
  WORLD_HAPPINESS_REPORTS,
  type WhReportEdition,
} from "./worldHappinessReportsData.ts";

export type Sm2Rating = "again" | "hard" | "good" | "easy";

export interface Sm2CardProgress {
  readonly cardKey: string;
  readonly easeFactor: number;
  readonly intervalDays: number;
  readonly repetitions: number;
  readonly lastRating: Sm2Rating;
  readonly nextReviewLabelPtBr: string;
}

export function createInitialSm2State(cardKey: string): Sm2CardProgress {
  return {
    cardKey,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    lastRating: "good",
    nextReviewLabelPtBr: "Novo",
  };
}

/**
 * Implementação determinística simplificada do algoritmo SM-2 (Wozniak / Cepeda et al., 2006)
 * calibrada para sessões de estudo da Formação em Ciência da Felicidade.
 */
export function computeNextSm2Review(
  prev: Sm2CardProgress | undefined,
  cardKey: string,
  rating: Sm2Rating
): Sm2CardProgress {
  const base = prev ?? createInitialSm2State(cardKey);
  const qualityMap: Record<Sm2Rating, number> = {
    again: 1,
    hard: 3,
    good: 4,
    easy: 5,
  };
  const q = qualityMap[rating];

  let repetitions = base.repetitions;
  let intervalDays = base.intervalDays;
  let easeFactor = base.easeFactor;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 0;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
  } else {
    if (repetitions === 0) {
      intervalDays = rating === "easy" ? 4 : rating === "hard" ? 1 : 2;
    } else if (repetitions === 1) {
      intervalDays = rating === "easy" ? 7 : rating === "hard" ? 3 : 5;
    } else {
      const multiplier = rating === "easy" ? easeFactor * 1.25 : rating === "hard" ? 1.2 : easeFactor;
      intervalDays = Math.min(60, Math.max(2, Math.round(intervalDays * multiplier)));
    }
    repetitions += 1;
    easeFactor = Math.max(
      1.3,
      Number((easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2))
    );
  }

  const nextReviewLabelPtBr =
    intervalDays === 0
      ? "Rever nesta sessão"
      : intervalDays === 1
        ? "Rever em 1 dia"
        : `Rever em ${intervalDays} dias`;

  return {
    cardKey,
    easeFactor,
    intervalDays,
    repetitions,
    lastRating: rating,
    nextReviewLabelPtBr,
  };
}

export interface RagReinforcementFlashcard {
  readonly id: string;
  readonly front: string;
  readonly back: string;
  readonly evidenceCode: string;
  readonly evidenceLevel: "N1" | "N2" | "N3" | "N4";
  readonly sourceCitation: string;
  readonly isRagEnriched: true;
}

export interface NeuroPromptStarter {
  readonly id: string;
  readonly modeLabel: string;
  readonly skillId: string;
  readonly prompt: string;
}

export interface ModuleRagEnrichment {
  readonly moduleId: string;
  readonly axisNumber: number;
  readonly intersection?: ModuleIntersectionEntry;
  readonly evidences: readonly CanonicalEvidenceRecord[];
  readonly academicResources: readonly AcademicOpenResource[];
  readonly tedTalks: readonly CuratedTedTalk[];
  readonly recommendedPractice?: YouthMicroPractice;
  readonly recommendedTransferAction?: TransferActionRecord;
  readonly whrHighlights: readonly WhReportEdition[];
  readonly paaModuleGuardrail: string;
  readonly ragFlashcards: readonly RagReinforcementFlashcard[];
  readonly neuroPromptStarters: readonly NeuroPromptStarter[];
  readonly learningTechniques: readonly LearningScienceTechnique[];
}

const ALL_CANONICAL_AND_TIER1: readonly CanonicalEvidenceRecord[] = [
  ...CANONICAL_EVIDENCE_RECORDS,
  ...TIER1_ACADEMIC_EXPANSION,
];

function extractAxisNumber(moduleId: string): number {
  const match = moduleId.match(/^m(\d+)-/i);
  const parsed = match ? Number.parseInt(match[1], 10) : 1;
  return parsed >= 1 && parsed <= 7 ? parsed : 1;
}

export function getCausalStageLabelPtBr(stage: CanonicalEvidenceRecord["causalStage"]): string {
  switch (stage) {
    case "efeito_atribuido":
      return "Efeito Causal (ECR / Campo)";
    case "mudanca_observada":
      return "Associação / Mudança Observada";
    case "execucao":
      return "Framework / Diretriz Aplicada";
    case "simulacao_economica":
      return "Simulação Econômica";
    case "normativo_juridico":
      return "Marco Normativo / Jurídico";
    case "revisao_critica_paa":
      return "Revisão Crítica PAA";
  }
}

export function getModuleRagEnrichment(moduleId: string): ModuleRagEnrichment {
  const intersection = getModuleIntersection(moduleId);
  const axisNumber = intersection?.axisNumber ?? extractAxisNumber(moduleId);
  const priorityCodes = new Set(intersection?.evidenceCodes ?? []);

  // 1. Gather all evidences for this axis, prioritizing explicit module codes + N1 > N2 > N3
  const levelRank: Record<CanonicalEvidenceRecord["evidenceLevel"], number> = {
    N1: 4,
    N2: 3,
    N3: 2,
    N4: 1,
  };

  const axisEvidences = ALL_CANONICAL_AND_TIER1.filter(
    (rec) => priorityCodes.has(rec.code) || rec.axisNumbers.includes(axisNumber)
  ).sort((a, b) => {
    const aBoost = priorityCodes.has(a.code) ? 10 : 0;
    const bBoost = priorityCodes.has(b.code) ? 10 : 0;
    const scoreA = aBoost + levelRank[a.evidenceLevel] + (a.paaCautionNote ? 1 : 0);
    const scoreB = bBoost + levelRank[b.evidenceLevel] + (b.paaCautionNote ? 1 : 0);
    return scoreB - scoreA || b.year - a.year;
  });

  const evidences = axisEvidences.slice(0, 8);

  // 2. Open academic resources for this axis
  const academicResources = ACADEMIC_OPEN_RESOURCES.filter((r) =>
    r.axisNumbers.includes(axisNumber)
  ).slice(0, 4);

  // 3. Audited TED Talks linked to this module/axis
  const tedCodeSet = new Set(intersection?.tedCodes ?? []);
  const tedTalks = CURATED_TED_CATALOG.filter(
    (t) => tedCodeSet.has(t.id) || t.axisNumbers.includes(axisNumber)
  )
    .sort((a, b) => Number(tedCodeSet.has(b.id)) - Number(tedCodeSet.has(a.id)))
    .slice(0, 4);

  // 4. Micro-practice and Transfer Action matching primary PERMA+V pillar & axis
  const primaryPillar = intersection?.primaryPillar;
  const recommendedPractice =
    YOUTH_MICRO_PRACTICES.find(
      (p) =>
        (primaryPillar ? p.pillar === primaryPillar : true) &&
        p.axisNumbers.includes(axisNumber)
    ) ??
    YOUTH_MICRO_PRACTICES.find((p) => p.axisNumbers.includes(axisNumber)) ??
    YOUTH_MICRO_PRACTICES[0];

  const recommendedTransferAction =
    TRANSFER_ACTIONS_A01_A08.find((a) => a.axisNumbers.includes(axisNumber)) ??
    TRANSFER_ACTIONS_A01_A08[0];

  // 5. WHR edition highlights (especially rich for Axis 7)
  const whrHighlights =
    axisNumber === 7
      ? WORLD_HAPPINESS_REPORTS.filter((r) =>
          [2026, 2025, 2024, 2012].includes(r.year)
        )
      : [];

  // 6. Generate 3 deterministic Spaced-Repetition RAG Reinforcement Flashcards from top N1/N2 evidences
  const ragFlashcards: RagReinforcementFlashcard[] = evidences.slice(0, 3).map((ev) => ({
    id: `rag-fc-${moduleId}-${ev.code}`,
    front: `[RAG ${ev.evidenceLevel}] ${ev.title} (${ev.authors.split(",")[0]}, ${ev.year}) — Qual o achado central e limite metodológico?`,
    back: `${ev.findingPtBr} · Limite PAA: ${ev.paaCautionNote ?? ev.usageAndLimitPtBr}`,
    evidenceCode: ev.code,
    evidenceLevel: ev.evidenceLevel,
    sourceCitation: `${ev.authors} (${ev.year}). ${ev.venue}.`,
    isRagEnriched: true,
  }));

  const moduleLabel = intersection?.moduleShortTitle ?? `Módulo ${moduleId.toUpperCase()}`;

  const neuroPromptStarters: NeuroPromptStarter[] = [
    {
      id: `neuro-ret-${moduleId}`,
      modeLabel: "Recuperação Ativa",
      skillId: "neuro_retrieval_coach",
      prompt: `AlegrIA, ative a skill de Recuperação Ativa sobre "${moduleLabel}" (Eixo ${axisNumber}): faça-me 1 pergunta sem consulta baseada nas evidências N1/N2 da RAG e só revele o feedback após minha resposta.`,
    },
    {
      id: `neuro-soc-${moduleId}`,
      modeLabel: "Modo Socrático",
      skillId: "socratic_scaffolder",
      prompt: `AlegrIA, use o Modo Socrático sobre "${moduleLabel}" (Eixo ${axisNumber}): me guie com perguntas curtas para entender o mecanismo científico e as ressalvas PAA deste módulo.`,
    },
    {
      id: `neuro-trans-${moduleId}`,
      modeLabel: "Transferência Real",
      skillId: "spaced_metacognitive_transfer",
      prompt: `AlegrIA, conecte "${moduleLabel}" (Eixo ${axisNumber}) com outro Eixo da Formação (intercalação) e me proponha uma micro-prática de 5 minutos com checagem metacognitiva.`,
    },
  ];

  const paaModuleGuardrail =
    intersection?.paaModuleGuardrail ??
    "Diferenciar correlação de causalidade, citar fontes auditadas N1–N4 e respeitar o escopo educacional (não clínico).";

  return {
    moduleId,
    axisNumber,
    intersection,
    evidences,
    academicResources,
    tedTalks,
    recommendedPractice,
    recommendedTransferAction,
    whrHighlights,
    paaModuleGuardrail,
    ragFlashcards,
    neuroPromptStarters,
    learningTechniques: LEARNING_SCIENCE_TECHNIQUES,
  };
}

export { EVIDENCE_LEVEL_LABELS };
