/**
 * Motor de Recomendação Pedagógica Adaptativa fundamentado em Ciência da Aprendizagem.
 *
 * INVARIANTE DE PRIVACIDADE (LGPD Art. 14 · k-anonimato):
 * - Opera EXCLUSIVAMENTE sobre contagens agregadas já validadas pelo servidor.
 * - O limiar `minimumGroupSize` vem do servidor (nunca é hardcoded no cliente).
 * - Quando `activeContributors < minimumGroupSize` ou métricas estão suprimidas (`null`),
 *   devolve uma recomendação genérica segura de ativação — nunca fabrica zero nem
 *   infere comportamento de estudantes individuais.
 */

export interface AggregatedCohortSignal {
  activeContributors: number | null;
  minimumGroupSize: number;
  completionRatePct: number | null;
  averageReflectionStreakDays: number | null;
  dominantFocusModule: number | null;
}

export interface AdaptivePedagogicalRecommendation {
  suppressedByPrivacy: boolean;
  learningSciencePrinciple: string;
  title: string;
  rationale: string;
  suggestedEncounterMinutes: number;
  suggestedPracticeRoute: string;
  suggestedPracticeLabel: string;
  evidenceNote: string;
}

export function buildAdaptivePedagogicalRecommendation(
  signal: AggregatedCohortSignal,
): AdaptivePedagogicalRecommendation {
  const threshold = Math.max(1, Math.floor(signal.minimumGroupSize));

  if (
    signal.activeContributors === null ||
    signal.completionRatePct === null ||
    signal.activeContributors < threshold
  ) {
    return {
      suppressedByPrivacy: true,
      learningSciencePrinciple: "Andaimagem Inicial & Segurança Psicológica",
      title: "Promover o primeiro encontro coletivo de engajamento",
      rationale:
        "A amostra agregada ainda está abaixo do limiar de privacidade para recomendações adaptativas. Priorize uma micro-prática guiada em sala para ampliar a adesão voluntária.",
      suggestedEncounterMinutes: 15,
      suggestedPracticeRoute: "/breathing",
      suggestedPracticeLabel: "Respiração Guiada (3 min)",
      evidenceNote: `Privacidade preservada: indicadores adaptativos exigem ao menos ${threshold} participantes distintos.`,
    };
  }

  if (signal.completionRatePct < 45) {
    return {
      suppressedByPrivacy: false,
      learningSciencePrinciple: "Redução de Carga Cognitiva & Micro-Prática",
      title: "Reduzir a barreira de entrada com prática guiada de 5 minutos",
      rationale:
        "A conclusão agregada está abaixo de 45%. Dividir o próximo encontro em uma explicação breve e uma prática curta reduz a carga cognitiva extrínseca e acelera a percepção de competência (SDT).",
      suggestedEncounterMinutes: 20,
      suggestedPracticeRoute: "/gratitude",
      suggestedPracticeLabel: "Diário de Gratidão Guiado",
      evidenceNote: `Baseado em amostra agregada segura (${signal.activeContributors} participantes; limiar mínimo ${threshold}).`,
    };
  }

  if ((signal.averageReflectionStreakDays ?? 0) < 3) {
    return {
      suppressedByPrivacy: false,
      learningSciencePrinciple: "Prática Espaçada & Recuperação Ativa",
      title: "Ativar retomada espaçada com Quiz e Flashcards em dupla",
      rationale:
        "A turma já supera 45% de conclusão, mas a cadência semanal ainda pode ser consolidada. Sessões curtas de recuperação ativa aumentam a retenção de longo prazo de hábitos socioemocionais.",
      suggestedEncounterMinutes: 25,
      suggestedPracticeRoute: "/quiz",
      suggestedPracticeLabel: "Quiz Adaptativo + Flashcards",
      evidenceNote: `Baseado em amostra agregada segura (${signal.activeContributors} participantes; limiar mínimo ${threshold}).`,
    };
  }

  return {
    suppressedByPrivacy: false,
    learningSciencePrinciple: "Transferência & Autonomia (Teoria da Autodeterminação)",
    title: "Avançar para projeto aplicado de co-design e debate socioemocional",
    rationale:
      "Engajamento e consistência agregados estão elevados. É o momento ideal para transferir os conceitos de ciência do bem-estar para desafios reais da comunidade escolar.",
    suggestedEncounterMinutes: 35,
    suggestedPracticeRoute: "/missions",
    suggestedPracticeLabel: "Missões Sociais Aplicadas",
    evidenceNote: `Baseado em amostra agregada segura (${signal.activeContributors} participantes; limiar mínimo ${threshold}).`,
  };
}
