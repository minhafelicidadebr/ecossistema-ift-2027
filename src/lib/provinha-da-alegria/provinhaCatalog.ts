/**
 * Catálogo Unificado da Provinha da Alegria — 40 Módulos × 5 Questões (200 questões PAA v4.0)
 *
 * - Trilha 1 (5 módulos): Formação em Ciência do Bem-Estar (Jovens e Adolescentes)
 * - Trilha 2 (35 módulos): Formação em Ciência da Felicidade (7 Eixos × 5 Módulos)
 *
 * 100% isomórfico (zero DOM, zero importações de imagens) para execução direta em node:test e Vite.
 */

import { modules as bemEstarModules, quizQuestions } from "../../data/courseData";
import { axis1Modules } from "../../curso/data/axis1Content";
import { axis2Modules } from "../../curso/data/axis2Content";
import { axis3Modules } from "../../curso/data/axis3Content";
import { axis4Modules } from "../../curso/data/axis4Content";
import { axis5Modules } from "../../curso/data/axis5Content";
import { axis6Modules } from "../../curso/data/axis6Content";
import { axis7Modules } from "../../curso/data/axis7Content";
import type { ModuleContent } from "../../curso/data/axis1Content";
import { resolveQuiz } from "../../curso/data/contentResolver";
import { axes as cursoAxes } from "../../curso/data/courseData";
import { getModuleRagEnrichment } from "../knowledge/moduleRagEnrichment";
import {
  PROVINHA_BASE_PASS_XP,
  PROVINHA_PERFECT_BONUS_XP,
  makeProvinhaExamKey,
  type ProvinhaDifficulty,
  type ProvinhaExamDefinition,
  type ProvinhaQuestion,
  type ProvinhaTrack,
} from "./provinhaEngine";

const TRACK_LABELS: Record<ProvinhaTrack, string> = {
  "bem-estar": "Formação em Ciência do Bem-Estar (Jovens e Adolescentes)",
  felicidade: "Formação em Ciência da Felicidade (7 Eixos)",
};

/**
 * 5ª questão PAA v4.0 curada para cada um dos 5 módulos da trilha Bem-Estar,
 * completando exatamente 5 questões (nota 0–10, 2 pontos por questão) por módulo.
 */
const BEM_ESTAR_EXTRA_QUESTIONS: Record<string, ProvinhaQuestion> = {
  mentiras: {
    id: "pa-be-mentiras-5",
    prompt:
      "Segundo a atualização científica de Killingsworth, Kahneman & Mellers (2023, PNAS), qual é a relação mais precisa entre renda e bem-estar emocional?",
    options: [
      "A renda supre necessidades básicas e continua associada a ganhos graduais de bem-estar para a maioria, mas não resolve sofrimento emocional profundo sozinha.",
      "Qualquer aumento de renda acima de um teto fixo reduz automaticamente a felicidade de todas as pessoas.",
      "Bens materiais de luxo garantem felicidade permanente porque eliminam a adaptação hedônica.",
      "A renda não possui nenhuma correlação com satisfação de vida em nenhum nível socioeconômico.",
    ],
    correctIndex: 0,
    explanation:
      "A colaboração adversarial entre Killingsworth, Kahneman e Mellers (2023, PNAS) mostrou que a felicidade continua subindo gradualmente com a renda para a maioria, exceto para a parcela menos feliz, cujo sofrimento não é resolvido apenas por dinheiro.",
    source: "Killingsworth, Kahneman & Mellers (2023) — PNAS",
    difficulty: "sintese",
  },
  expectativas: {
    id: "pa-be-expectativas-5",
    prompt:
      "Por que interromper periodicamente um prazer ou praticar saboreio (savoring) ajuda a neutralizar a adaptação hedônica?",
    options: [
      "Porque pausas conscientes e atenção plena renovam o ponto de referência, diminuindo o hábito automático e ampliando a apreciação.",
      "Porque o cérebro deixa de registrar memórias emocionais sempre que fazemos uma pausa.",
      "Porque comparar nossas conquistas nas redes sociais zera o impacto do viés de referência.",
      "Porque elimina completamente a necessidade de sono e descanso físico.",
    ],
    correctIndex: 0,
    explanation:
      "Estudos de Quoidbach, Dunn e Bryant mostram que interromper o consumo contínuo e direcionar atenção intencional (savoring) reinicia o ponto de referência hedônico e prolonga emoções positivas.",
    source: "Bryant & Veroff (2007); Quoidbach & Dunn (2013)",
    difficulty: "aplicacao",
  },
  rewirements: {
    id: "pa-be-rewirements-5",
    prompt:
      "No Estudo de Harvard sobre Desenvolvimento Adulto (Waldinger & Schulz, 2023), qual foi o preditor mais consistente de saúde e felicidade ao longo das décadas?",
    options: [
      "A qualidade e o calor emocional dos relacionamentos e conexões sociais significativas.",
      "O número total de seguidores e curtidas acumulados na juventude.",
      "A ausência total de desafios ou emoções desconfortáveis durante a vida adulta.",
      "Trabalhar de forma isolada para maximizar conquistas individuais.",
    ],
    correctIndex: 0,
    explanation:
      "Mais de 85 anos de acompanhamento longitudinal em Harvard confirmaram que vínculos autênticos e suporte social protegem tanto a saúde física quanto a satisfação com a vida.",
    source: "Waldinger & Schulz (2023) — Harvard Study of Adult Development",
    difficulty: "sintese",
  },
  hacks: {
    id: "pa-be-hacks-5",
    prompt:
      "Como a prática de mindfulness e atenção plena atua contra a ruminação excessiva segundo a ciência cognitiva?",
    options: [
      "Treina a percepção do momento presente sem julgamento automático, reduzindo o piloto automático e a sobrecarga de pensamentos repetitivos.",
      "Obriga o cérebro a nunca mais sentir tristeza, medo ou frustração.",
      "Substitui completamente a importância de conversar com amigos, família ou profissionais de saúde.",
      "Aumenta a velocidade da multitarefa digital entre várias telas ao mesmo tempo.",
    ],
    correctIndex: 0,
    explanation:
      "Killingsworth & Gilbert (2010, Science) mostraram que mentes errantes tendem a ser menos felizes; o mindfulness reduz a reatividade automática e melhora a regulação emocional.",
    source: "Killingsworth & Gilbert (2010) — Science; Schonert-Reichl et al. (2015)",
    difficulty: "aplicacao",
  },
  habitos: {
    id: "pa-be-habitos-5",
    prompt:
      "Por que combinar desenho de ambiente (pistas visuais) com a técnica WOOP (Gabriele Oettingen) aumenta a chance de manter hábitos saudáveis?",
    options: [
      "Porque reduz o atrito no ambiente e antecipa obstáculos reais com planos 'se... então...', evitando depender só de força de vontade.",
      "Porque o pensamento positivo isolado dispensa qualquer planejamento de obstáculos.",
      "Porque garante mudança definitiva em apenas 24 horas sem repetição.",
      "Porque substitui metas pessoais por competição constante com colegas.",
    ],
    correctIndex: 0,
    explanation:
      "Oettingen (2014) demonstrou que o contraste mental com intenções de implementação (WOOP) supera o otimismo passivo ao preparar respostas automáticas diante de obstáculos concretos.",
    source: "Oettingen (2014) — Rethinking Positive Thinking; Clear (2018)",
    difficulty: "sintese",
  },
};

/**
 * Normaliza explicação da questão q1c (Kahneman) com a nuance PAA v4.0 (2023).
 */
function sanitizeBemEstarExplanation(questionId: string, rawExplanation: string): string {
  if (questionId === "q1c") {
    return "Kahneman & Deaton (2010) identificaram desaceleração emocional acima das necessidades básicas; a atualização conjunta de Killingsworth, Kahneman & Mellers (2023, PNAS) refinou que o bem-estar segue crescendo suavemente com a renda para a maioria, mas dinheiro não elimina sofrimento emocional profundo.";
  }
  return rawExplanation;
}

function buildBemEstarExams(): ProvinhaExamDefinition[] {
  return bemEstarModules.map((mod) => {
    const rawQuestions = quizQuestions.filter((q) => q.module === mod.id);
    const mappedBase: ProvinhaQuestion[] = rawQuestions.slice(0, 4).map((q, idx) => {
      const opts: [string, string, string, string] = [
        q.options[0] ?? "Opção A",
        q.options[1] ?? "Opção B",
        q.options[2] ?? "Opção C",
        q.options[3] ?? "Opção D",
      ];
      const difficulty: ProvinhaDifficulty =
        idx === 0 ? "base" : idx < 3 ? "aplicacao" : "sintese";
      return {
        id: `pa-be-${q.id}`,
        prompt: q.question,
        options: opts,
        correctIndex: q.correctIndex,
        explanation: sanitizeBemEstarExplanation(q.id, q.explanation),
        source: q.source ?? "Ciência do Bem-Estar · Curadoria PAA v4.0",
        difficulty,
      };
    });

    const extra = BEM_ESTAR_EXTRA_QUESTIONS[mod.id];
    const questions = extra ? [...mappedBase, extra] : mappedBase;

    return {
      examKey: makeProvinhaExamKey("bem-estar", mod.id),
      track: "bem-estar",
      trackLabel: TRACK_LABELS["bem-estar"],
      moduleId: mod.id,
      moduleNumber: mod.number,
      moduleTitle: mod.title,
      moduleSubtitle: mod.subtitle,
      estimatedMinutes: 3,
      xpReward: PROVINHA_BASE_PASS_XP,
      bonusPerfectXp: PROVINHA_PERFECT_BONUS_XP,
      questions,
    };
  });
}

const AXIS_MODULES_BY_NUMBER: Record<number, ModuleContent[]> = {
  1: axis1Modules,
  2: axis2Modules,
  3: axis3Modules,
  4: axis4Modules,
  5: axis5Modules,
  6: axis6Modules,
  7: axis7Modules,
};

function mapAxisDifficulty(
  raw: "basic" | "intermediate" | "advanced" | undefined
): ProvinhaDifficulty {
  if (raw === "basic") return "base";
  if (raw === "advanced") return "sintese";
  return "aplicacao";
}

function truncateClean(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

/**
 * Gera questões complementares determinísticas e cientificamente verificadas (PAA v4.0)
 * a partir da matriz RAG e do módulo canônico quando um módulo possui < 5 questões no banco base.
 */
function buildReinforcementQuestionsForModule(
  mod: ModuleContent,
  axisNumber: number,
  neededCount: number
): ProvinhaQuestion[] {
  if (neededCount <= 0) return [];

  const enrichment = getModuleRagEnrichment(mod.id);
  const generated: ProvinhaQuestion[] = [];

  // Slot 1: Insight-chave científico do módulo
  const insightShort = truncateClean(mod.keyInsight, 160);
  generated.push({
    id: `pa-fel-${mod.id}-rag-insight`,
    prompt: `No módulo "${mod.title}", qual síntese expressa corretamente o insight científico central atribuído a ${mod.scientist}?`,
    options: [
      insightShort,
      "O bem-estar depende exclusivamente de traços genéticos imutáveis, sem espaço para práticas intencionais ou políticas públicas.",
      "Basta repetir frases otimistas isoladas, sem evidências empíricas ou mudanças de contexto, para transformar indicadores de felicidade.",
      "Indicadores subjetivos de bem-estar não podem ser mensurados nem correlacionados com saúde, educação ou produtividade.",
    ],
    correctIndex: 0,
    explanation: `${mod.keyInsight} (Referência do módulo: ${mod.reference}).`,
    source: mod.reference,
    difficulty: "sintese",
  });

  // Slot 2: Evidência canônica / Tier-1 da matriz RAG v4.0
  const primaryEvidence = enrichment.evidences[0];
  if (generated.length < neededCount && primaryEvidence) {
    const citation = `${primaryEvidence.authors} (${primaryEvidence.year}) — ${primaryEvidence.venue}`;
    generated.push({
      id: `pa-fel-${mod.id}-rag-ev`,
      prompt: `Na base científica integrada (RAG v4.0) deste módulo, qual achado corresponde corretamente à evidência ${primaryEvidence.code} (${primaryEvidence.authors}, ${primaryEvidence.year})?`,
      options: [
        truncateClean(primaryEvidence.findingPtBr, 165),
        "A evidência recomenda substituir qualquer métrica científica por suposições individuais sem revisão por pares.",
        "O estudo concluiu que relações sociais, sono e propósito não exercem efeito mensurável sobre o florescimento humano.",
        "Os resultados demonstram que o bem-estar humano cai continuamente quanto maior o suporte comunitário.",
      ],
      correctIndex: 0,
      explanation: `${primaryEvidence.findingPtBr} — Limite metodológico: ${primaryEvidence.usageAndLimitPtBr}`,
      source: `${citation} (${primaryEvidence.code})`,
      difficulty: "aplicacao",
    });
  }

  // Slot 3: Transferência prática / Neuroaprendizagem (A01–A08)
  const primaryAction = enrichment.recommendedTransferAction;
  if (generated.length < neededCount && primaryAction) {
    generated.push({
      id: `pa-fel-${mod.id}-rag-action`,
      prompt: `Para transformar a teoria do Eixo 0${axisNumber} em impacto prático sustentado, qual protocolo de transferência (${primaryAction.code} — ${primaryAction.titlePtBr}) é recomendado pela base científica?`,
      options: [
        truncateClean(primaryAction.howToTestPtBr, 165),
        "Aguardar motivação espontânea perfeita antes de testar qualquer micro-hábito ou protocolo prático.",
        "Aplicar mudanças apenas na teoria, evitando feedback, registros ou acompanhamento de resultados.",
        "Isolar o aprendizado individualmente e impedir a troca entre pares e comunidade.",
      ],
      correctIndex: 0,
      explanation: `${primaryAction.howToTestPtBr} Indicador sugerido: ${primaryAction.whatToTrackPtBr}.`,
      source: `Matriz de Transferência IFT (${primaryAction.code} · ${primaryAction.sourceCodes.join(", ")})`,
      difficulty: "aplicacao",
    });
  }

  // Slot 4: Fallback rigoroso de neuroaprendizagem (se ainda faltar alguma questão)
  const primaryTechnique = enrichment.learningTechniques[0];
  if (generated.length < neededCount) {
    const techniqueDesc = primaryTechnique
      ? `${primaryTechnique.namePtBr}: ${primaryTechnique.effectSummaryPtBr}`
      : "Prática de recuperação ativa combinada com revisão espaçada e transferência para situações reais.";
    generated.push({
      id: `pa-fel-${mod.id}-rag-neuro`,
      prompt:
        "Segundo a ciência da aprendizagem integrada à Formação em Ciência da Felicidade, qual estratégia maximiza a retenção e a aplicação real deste módulo?",
      options: [
        truncateClean(techniqueDesc, 165),
        "Apenas reler passivamente o texto uma única vez sem testar a memória ou aplicar em contexto real.",
        "Memorizar estatísticas descontextualizadas sem verificar fonte, ano ou limites metodológicos.",
        "Evitar erros a qualquer custo, descartando o feedback corretivo e a reflexão metacognitiva.",
      ],
      correctIndex: 0,
      explanation: primaryTechnique
        ? `${primaryTechnique.namePtBr} (${primaryTechnique.anchorCitation}): ${primaryTechnique.effectSummaryPtBr}`
        : "Roediger & Karpicke (2006) e Cepeda et al. (2006) mostram que a prática de recuperação ativa e a revisão espaçada superam a releitura passiva na consolidação de longo prazo.",
      source:
        primaryTechnique?.anchorCitation ??
        "Roediger & Karpicke (2006); Cepeda et al. (2006)",
      difficulty: "base",
    });
  }

  return generated.slice(0, neededCount);
}

function buildFelicidadeExams(): ProvinhaExamDefinition[] {
  const exams: ProvinhaExamDefinition[] = [];

  for (let axisNumber = 1; axisNumber <= 7; axisNumber += 1) {
    const axisMods = AXIS_MODULES_BY_NUMBER[axisNumber] ?? [];
    const axisMeta = cursoAxes.find((a) => a.number === axisNumber);
    const axisTitle = axisMeta?.title ?? `Eixo ${axisNumber}`;

    axisMods.forEach((mod, idx) => {
      const baseQuiz = resolveQuiz(mod.id);
      const mappedBase: ProvinhaQuestion[] = baseQuiz.slice(0, 5).map((q) => {
        const opts: [string, string, string, string] = [
          q.options[0] ?? "Opção A",
          q.options[1] ?? "Opção B",
          q.options[2] ?? "Opção C",
          q.options[3] ?? "Opção D",
        ];
        return {
          id: `pa-fel-${q.id}`,
          prompt: q.question,
          options: opts,
          correctIndex: q.correct,
          explanation: q.explanation,
          source: q.source || mod.reference,
          difficulty: mapAxisDifficulty(q.difficulty),
        };
      });

      const missing = Math.max(0, 5 - mappedBase.length);
      const reinforcement = buildReinforcementQuestionsForModule(mod, axisNumber, missing);
      const questions = [...mappedBase, ...reinforcement].slice(0, 5);

      exams.push({
        examKey: makeProvinhaExamKey("felicidade", mod.id),
        track: "felicidade",
        trackLabel: TRACK_LABELS.felicidade,
        moduleId: mod.id,
        moduleNumber: idx + 1,
        axisNumber,
        axisTitle,
        moduleTitle: mod.title,
        moduleSubtitle: mod.subtitle,
        estimatedMinutes: 3,
        xpReward: PROVINHA_BASE_PASS_XP,
        bonusPerfectXp: PROVINHA_PERFECT_BONUS_XP,
        questions,
      });
    });
  }

  return exams;
}

const ALL_PROVINHA_EXAMS_CACHE: readonly ProvinhaExamDefinition[] = [
  ...buildBemEstarExams(),
  ...buildFelicidadeExams(),
];

const EXAM_BY_KEY_MAP = new Map<string, ProvinhaExamDefinition>(
  ALL_PROVINHA_EXAMS_CACHE.map((exam) => [exam.examKey, exam])
);

export function getAllProvinhaExams(track?: ProvinhaTrack): readonly ProvinhaExamDefinition[] {
  if (!track) return ALL_PROVINHA_EXAMS_CACHE;
  return ALL_PROVINHA_EXAMS_CACHE.filter((exam) => exam.track === track);
}

export function getProvinhaExam(
  track: ProvinhaTrack,
  moduleId: string
): ProvinhaExamDefinition | null {
  return EXAM_BY_KEY_MAP.get(makeProvinhaExamKey(track, moduleId)) ?? null;
}

export function getProvinhaStatsByTrack(): {
  readonly bemEstarCount: number;
  readonly felicidadeCount: number;
  readonly totalExams: number;
  readonly totalQuestions: number;
} {
  const bemEstarCount = ALL_PROVINHA_EXAMS_CACHE.filter(
    (e) => e.track === "bem-estar"
  ).length;
  const felicidadeCount = ALL_PROVINHA_EXAMS_CACHE.filter(
    (e) => e.track === "felicidade"
  ).length;
  const totalQuestions = ALL_PROVINHA_EXAMS_CACHE.reduce(
    (acc, e) => acc + e.questions.length,
    0
  );
  return {
    bemEstarCount,
    felicidadeCount,
    totalExams: ALL_PROVINHA_EXAMS_CACHE.length,
    totalQuestions,
  };
}
