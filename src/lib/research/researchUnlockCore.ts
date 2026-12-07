/**
 * Núcleo puro de regras científicas, consentimento ético (TCLE + LGPD) e
 * desbloqueio gratuito de módulos via participação na pesquisa social.
 *
 * Sem dependências de DOM ou Firebase para permitir auditoria e testes unitários determinísticos.
 */

import type { BrasiliaSectorId, CitizenAgeTrack } from "@/lib/brasilia/brasiliaData";

export type ResearchCourseTrackId = "jovens_5_modulos" | "formacao_7_eixos";

export type ResearchInstrumentId =
  | "bem_estar_pessoal"
  | "fib_t"
  | "fib_cidades";

export const RESEARCH_CONSENT_VERSION = "TCLE-FPT-BRASILIA-v2.0";

export interface ResearchQuestionItem {
  id: string;
  dimensionKey: "p" | "e" | "r" | "m" | "a" | "v";
  label: string;
  prompt: string;
  lowAnchor: string;
  highAnchor: string;
}

export interface ResearchInstrumentSpec {
  id: ResearchInstrumentId;
  title: string;
  shortLabel: string;
  estimatedMinutes: string;
  audienceSummary: string;
  civicImpactStatement: string;
  questions: readonly ResearchQuestionItem[];
}

export const RESEARCH_INSTRUMENTS: Record<ResearchInstrumentId, ResearchInstrumentSpec> = {
  bem_estar_pessoal: {
    id: "bem_estar_pessoal",
    title: "Pesquisa Científica de Bem-Estar Pessoal",
    shortLabel: "Bem-Estar Pessoal",
    estimatedMinutes: "2 a 3 min",
    audienceSummary: "Ancorada em psicologia positiva e ciência das emoções",
    civicImpactStatement:
      "Sua resposta anônima ajuda a mapear como jovens, adultos e famílias de Brasília-DF estão se sentindo para orientar projetos gratuitos em escolas, parques e comunidades.",
    questions: [
      {
        id: "q_emocoes",
        dimensionKey: "p",
        label: "Leveza e emoções positivas",
        prompt: "Na última semana, com que frequência você sentiu momentos genuínos de calma, alegria ou esperança?",
        lowAnchor: "Quase nunca",
        highAnchor: "Com muita frequência",
      },
      {
        id: "q_engajamento",
        dimensionKey: "e",
        label: "Foco e envolvimento",
        prompt: "O quanto você conseguiu se absorver em atividades, estudos ou projetos que despertam sua curiosidade?",
        lowAnchor: "Muito pouco",
        highAnchor: "Totalmente envolvido",
      },
      {
        id: "q_vinculos",
        dimensionKey: "r",
        label: "Vínculos e apoio",
        prompt: "O quanto você sente que tem pessoas por perto (família, amigos ou comunidade) com quem pode contar?",
        lowAnchor: "Sinto-me só",
        highAnchor: "Muito apoiado",
      },
      {
        id: "q_proposito",
        dimensionKey: "m",
        label: "Sentido e propósito",
        prompt: "O quanto sua rotina atual faz sentido para você e se conecta com o que você valoriza na vida?",
        lowAnchor: "Pouco sentido",
        highAnchor: "Muito sentido",
      },
      {
        id: "q_realizacoes",
        dimensionKey: "a",
        label: "Pequenas conquistas",
        prompt: "O quanto você percebe que está conseguindo avançar nos seus objetivos e pequenas metas da semana?",
        lowAnchor: "Travado",
        highAnchor: "Avançando bem",
      },
      {
        id: "q_vitalidade",
        dimensionKey: "v",
        label: "Sono, energia e corpo",
        prompt: "Como avalia sua energia física, qualidade do sono e disposição ao longo dos últimos dias?",
        lowAnchor: "Muito cansado",
        highAnchor: "Com boa energia",
      },
    ],
  },
  fib_t: {
    id: "fib_t",
    title: "Pulso Científico FIB-T · Felicidade no Trabalho",
    shortLabel: "FIB-T · Trabalho",
    estimatedMinutes: "3 min",
    audienceSummary: "Baseada na metodologia FIB-T do Instituto Felicidade para Todos",
    civicImpactStatement:
      "Sua contribuição k-anônima compõe o panorama de bem-estar nas organizações e escolas de Brasília-DF sem expor sua identidade.",
    questions: [
      {
        id: "q_clima",
        dimensionKey: "p",
        label: "Clima emocional da equipe",
        prompt: "Como avalia o clima emocional, o respeito mútuo e a segurança psicológica no seu ambiente de trabalho?",
        lowAnchor: "Muito tenso",
        highAnchor: "Muito saudável",
      },
      {
        id: "q_autonomia",
        dimensionKey: "e",
        label: "Autonomia e clareza",
        prompt: "O quanto você tem clareza sobre suas entregas e autonomia saudável para realizar seu trabalho?",
        lowAnchor: "Muito confuso",
        highAnchor: "Muito claro",
      },
      {
        id: "q_relacoes",
        dimensionKey: "r",
        label: "Liderança e confiança",
        prompt: "O quanto você sente escuta ativa, apoio e confiança na relação com colegas e lideranças?",
        lowAnchor: "Baixa confiança",
        highAnchor: "Alta confiança",
      },
      {
        id: "q_proposito_trab",
        dimensionKey: "m",
        label: "Propósito do trabalho",
        prompt: "O quanto você enxerga impacto positivo e significado no trabalho que realiza diariamente?",
        lowAnchor: "Pouco impacto",
        highAnchor: "Alto significado",
      },
      {
        id: "q_reconhecimento",
        dimensionKey: "a",
        label: "Desenvolvimento e reconhecimento",
        prompt: "O quanto seu esforço é reconhecido e há espaço para aprender e evoluir profissionalmente?",
        lowAnchor: "Raramente",
        highAnchor: "Frequentemente",
      },
      {
        id: "q_equilibrio",
        dimensionKey: "v",
        label: "Equilíbrio vida-trabalho",
        prompt: "Como avalia o equilíbrio entre a carga de trabalho, descanso e tempo com família/lazer?",
        lowAnchor: "Sobrecarga alta",
        highAnchor: "Muito equilibrado",
      },
    ],
  },
  fib_cidades: {
    id: "fib_cidades",
    title: "Pulso Territorial FIB-Cidades · Brasília-DF",
    shortLabel: "FIB-Cidades DF",
    estimatedMinutes: "3 min",
    audienceSummary: "Inspirado nos 9 Domínios da Felicidade Interna Bruta (ONU Res. 65/309)",
    civicImpactStatement:
      "Sua percepção anônima ajuda a compor o diagnóstico territorial da sua Região Administrativa no Distrito Federal.",
    questions: [
      {
        id: "q_bemestar_ra",
        dimensionKey: "p",
        label: "Bem-estar psicológico na RA",
        prompt: "Como avalia a sensação geral de tranquilidade e qualidade de vida na sua Região Administrativa hoje?",
        lowAnchor: "Muito baixa",
        highAnchor: "Muito alta",
      },
      {
        id: "q_tempo_mob",
        dimensionKey: "e",
        label: "Uso do tempo e mobilidade",
        prompt: "O quanto o ritmo de deslocamento e a organização urbana permitem aproveitar bem o seu tempo?",
        lowAnchor: "Muito desgastante",
        highAnchor: "Muito fluido",
      },
      {
        id: "q_vitalidade_com",
        dimensionKey: "r",
        label: "Vitalidade comunitária",
        prompt: "Como avalia a confiança entre vizinhos, convivência nas quadras e solidariedade na sua região?",
        lowAnchor: "Muito distante",
        highAnchor: "Muito acolhedora",
      },
      {
        id: "q_governanca_cult",
        dimensionKey: "m",
        label: "Participação e cultura local",
        prompt: "O quanto você percebe espaços de escuta cidadã, educação e atividades culturais acessíveis na RA?",
        lowAnchor: "Quase ausentes",
        highAnchor: "Muito presentes",
      },
      {
        id: "q_educacao_oport",
        dimensionKey: "a",
        label: "Educação e oportunidades",
        prompt: "Como avalia o acesso a educação de qualidade e oportunidades de desenvolvimento na sua região?",
        lowAnchor: "Muito limitado",
        highAnchor: "Muito amplo",
      },
      {
        id: "q_natureza_saude",
        dimensionKey: "v",
        label: "Parques, Cerrado e saúde",
        prompt: "O quanto os parques, áreas verdes e serviços de saúde preventiva contribuem para seu bem-estar?",
        lowAnchor: "Muito pouco",
        highAnchor: "Contribuem muito",
      },
    ],
  },
};

export interface ResearchSubmissionInput {
  trackId: ResearchCourseTrackId;
  instrumentId: ResearchInstrumentId;
  raId: string;
  sectorId: BrasiliaSectorId;
  ageTrack: CitizenAgeTrack;
  consentAccepted: boolean;
  minorGuardianAcknowledged: boolean;
  scores: Record<"p" | "e" | "r" | "m" | "a" | "v", number>;
}

export interface ResearchValidationResult {
  valid: boolean;
  error?: string;
}

export interface AnonymousResearchPayload {
  instrumentType: ResearchInstrumentId;
  trackId: ResearchCourseTrackId;
  raId: string;
  sectorId: BrasiliaSectorId;
  ageTrack: CitizenAgeTrack;
  consentVersion: string;
  scores: Record<"p" | "e" | "r" | "m" | "a" | "v", number>;
  overallScore: number;
}

export interface ResearchUnlockSummary {
  trackId: ResearchCourseTrackId;
  instrumentId: ResearchInstrumentId;
  overallScore: number;
  strongestDimensionLabel: string;
  focusDimensionLabel: string;
  unlockedAt: string;
  consentVersion: string;
  raId: string;
  persistedInCloud: boolean;
}

/**
 * Regra confirmada pelo usuário:
 * Módulo 1 (ou Eixo 1) é SEMPRE gratuito e aberto de imediato.
 * Módulos 2+ exigem a conclusão de uma pesquisa científica com TCLE.
 */
export function isModuleUnlocked(
  trackId: ResearchCourseTrackId,
  moduleNumber: number,
  unlockedTracks: Partial<Record<ResearchCourseTrackId, ResearchUnlockSummary>>,
): boolean {
  if (moduleNumber <= 1) return true;
  return Boolean(unlockedTracks[trackId]);
}

export function getRecommendedInstrumentForContext(
  sectorId: BrasiliaSectorId,
  trackId: ResearchCourseTrackId,
): ResearchInstrumentId {
  if (trackId === "jovens_5_modulos" || sectorId === "cidadao" || sectorId === "educacao") {
    return "bem_estar_pessoal";
  }
  if (sectorId === "empresas" || sectorId === "saude") {
    return "fib_t";
  }
  return "fib_cidades";
}

export function validateResearchSubmission(
  input: ResearchSubmissionInput,
): ResearchValidationResult {
  if (!input.consentAccepted) {
    return {
      valid: false,
      error:
        "Para participar da pesquisa científica e desbloquear os módulos gratuitos, marque o aceite do Termo de Consentimento (TCLE).",
    };
  }
  if (input.ageTrack === "jovem" && !input.minorGuardianAcknowledged) {
    return {
      valid: false,
      error:
        "Para participantes de 12 a 19 anos (LGPD Art. 14), confirme que leu o aviso de privacidade sem dados pessoais e orientação com responsável.",
    };
  }
  if (!/^[a-z0-9-]{2,60}$/.test(input.raId)) {
    return {
      valid: false,
      error: "Selecione uma Região Administrativa válida de Brasília-DF.",
    };
  }

  const keys: ("p" | "e" | "r" | "m" | "a" | "v")[] = ["p", "e", "r", "m", "a", "v"];
  for (const k of keys) {
    const val = input.scores[k];
    if (typeof val !== "number" || Number.isNaN(val) || val < 0 || val > 10) {
      return {
        valid: false,
        error: "Responda todas as 6 perguntas com valores entre 0 e 10.",
      };
    }
  }

  return { valid: true };
}

/**
 * Constrói o registro estritamente anonimizado (ZERO PII: sem nome, sem e-mail,
 * sem telefone, sem UID identificável) para alimentar o banco científico social.
 */
export function buildAnonymousResearchPayload(
  input: ResearchSubmissionInput,
): AnonymousResearchPayload {
  const clamp = (n: number) => Math.max(0, Math.min(10, Math.round(n * 10) / 10));
  const cleanScores: Record<"p" | "e" | "r" | "m" | "a" | "v", number> = {
    p: clamp(input.scores.p),
    e: clamp(input.scores.e),
    r: clamp(input.scores.r),
    m: clamp(input.scores.m),
    a: clamp(input.scores.a),
    v: clamp(input.scores.v),
  };

  const sum =
    cleanScores.p +
    cleanScores.e +
    cleanScores.r +
    cleanScores.m +
    cleanScores.a +
    cleanScores.v;
  const overallScore = Math.round((sum / 6) * 10); // 0–100 scale

  return {
    instrumentType: input.instrumentId,
    trackId: input.trackId,
    raId: input.raId.trim().toLowerCase().slice(0, 60),
    sectorId: input.sectorId,
    ageTrack: input.ageTrack,
    consentVersion: RESEARCH_CONSENT_VERSION,
    scores: cleanScores,
    overallScore,
  };
}

export function summarizeResearchScores(
  instrumentId: ResearchInstrumentId,
  scores: Record<"p" | "e" | "r" | "m" | "a" | "v", number>,
): {
  overallScore: number;
  strongestDimensionLabel: string;
  focusDimensionLabel: string;
} {
  const spec = RESEARCH_INSTRUMENTS[instrumentId];
  const entries = spec.questions.map((q) => ({
    label: q.label,
    value: scores[q.dimensionKey] ?? 5,
  }));

  entries.sort((a, b) => b.value - a.value);
  const avg = entries.reduce((acc, item) => acc + item.value, 0) / entries.length;

  return {
    overallScore: Math.round(avg * 10),
    strongestDimensionLabel: entries[0]?.label ?? "Vínculos e apoio",
    focusDimensionLabel: entries[entries.length - 1]?.label ?? "Sono, energia e corpo",
  };
}
