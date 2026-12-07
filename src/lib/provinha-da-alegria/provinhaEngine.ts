/**
 * Motor Isomórfico da Provinha da Alegria — Instituto Felicidade para Todos
 *
 * 100% puro (zero DOM, zero importações de mídia):
 * - Avaliação imediata com nota de 0 a 10 e percentual
 * - Critério pedagógico de aprovação: >= 70% (4 de 5 questões)
 * - Distinção de excelência: >= 90% (5 de 5 questões)
 * - Sistema anti-farming de XP + Passes de Experiências de Bem-Estar
 * - Embaralhamento determinístico de alternativas em refazer
 */

export type ProvinhaTrack = "bem-estar" | "felicidade";

export type ProvinhaDifficulty = "base" | "aplicacao" | "sintese";

export type ProvinhaTierId = "iniciante" | "semente" | "guardiao" | "embaixador" | "mestre";

export type RewardImageKey =
  | "cinema"
  | "teatro"
  | "natureza"
  | "museu"
  | "bemestar"
  | "livros";

export interface ProvinhaQuestion {
  readonly id: string;
  readonly prompt: string;
  readonly options: readonly [string, string, string, string];
  readonly correctIndex: number;
  readonly explanation: string;
  readonly source: string;
  readonly difficulty: ProvinhaDifficulty;
}

export interface ProvinhaExamDefinition {
  readonly examKey: string;
  readonly track: ProvinhaTrack;
  readonly trackLabel: string;
  readonly moduleId: string;
  readonly moduleNumber: number;
  readonly axisNumber?: number;
  readonly axisTitle?: string;
  readonly moduleTitle: string;
  readonly moduleSubtitle: string;
  readonly estimatedMinutes: number;
  readonly xpReward: number;
  readonly bonusPerfectXp: number;
  readonly questions: readonly ProvinhaQuestion[];
}

export interface ProvinhaAnswerDetail {
  readonly questionId: string;
  readonly selectedIndex: number;
  readonly correctIndex: number;
  readonly isCorrect: boolean;
}

export interface ProvinhaAttemptResult {
  readonly examKey: string;
  readonly track: ProvinhaTrack;
  readonly trackLabel: string;
  readonly moduleId: string;
  readonly moduleTitle: string;
  readonly axisNumber?: number;
  readonly correctCount: number;
  readonly totalQuestions: number;
  readonly scorePercent: number;
  readonly gradeTen: number;
  readonly passed: boolean;
  readonly distinction: boolean;
  readonly xpAwarded: number;
  readonly bonusXpAwarded: number;
  readonly passTicketAwarded: number;
  readonly certificateCode: string | null;
  readonly completedAt: string;
  readonly answers: readonly ProvinhaAnswerDetail[];
}

export interface ProvinhaStoredRecord {
  readonly examKey: string;
  readonly track: ProvinhaTrack;
  readonly trackLabel: string;
  readonly moduleId: string;
  readonly moduleTitle: string;
  readonly axisNumber?: number;
  readonly bestScorePercent: number;
  readonly bestGradeTen: number;
  readonly bestCorrectCount: number;
  readonly totalQuestions: number;
  readonly passed: boolean;
  readonly distinction: boolean;
  readonly xpEarnedTotal: number;
  readonly passTicketGranted: boolean;
  readonly certificateCode: string | null;
  readonly firstPassedAt: string | null;
  readonly lastAttemptAt: string;
  readonly attempts: number;
}

export interface ProvinhaTierDefinition {
  readonly id: ProvinhaTierId;
  readonly title: string;
  readonly minModules: number;
  readonly maxModules: number | null;
  readonly shortBenefit: string;
  readonly description: string;
}

export interface ProvinhaProfileSummary {
  readonly totalModulesCatalog: number;
  readonly totalPassedModules: number;
  readonly bemEstarPassedCount: number;
  readonly felicidadePassedCount: number;
  readonly totalXp: number;
  readonly totalPasses: number;
  readonly averageGradeTen: number;
  readonly currentTier: ProvinhaTierDefinition;
  readonly nextTier: ProvinhaTierDefinition | null;
  readonly modulesToNextTier: number;
}

export interface ProvinhaRewardExperience {
  readonly id: string;
  readonly imageKey: RewardImageKey;
  readonly title: string;
  readonly subtitle: string;
  readonly permaPillar: "P" | "E" | "R" | "M" | "A" | "V";
  readonly permaLabel: string;
  readonly benefitType: string;
  readonly minTierId: ProvinhaTierId;
  readonly minPasses: number;
  readonly scientificBenefit: string;
  readonly partnerExample: string;
}

export const PROVINHA_PASS_THRESHOLD_PERCENT = 70;
export const PROVINHA_DISTINCTION_THRESHOLD_PERCENT = 90;
export const PROVINHA_BASE_PASS_XP = 100;
export const PROVINHA_PERFECT_BONUS_XP = 25;
export const PROVINHA_TOTAL_MODULES = 40;

export const PROVINHA_TIERS: readonly ProvinhaTierDefinition[] = [
  {
    id: "iniciante",
    title: "Explorador Inicial",
    minModules: 0,
    maxModules: 0,
    shortBenefit: "Conclua 1 Provinha para desbloquear seu 1º Diplominha",
    description:
      "Responda à primeira Provinha da Alegria com nota a partir de 7,0 para receber seu Diplominha de Participação, +100 XP e 1 Passe de Experiência.",
  },
  {
    id: "semente",
    title: "Semente da Alegria",
    minModules: 1,
    maxModules: 2,
    shortBenefit: "Acesso a sorteios culturais mensais e descontos iniciais",
    description:
      "Com 1 a 2 módulos aprovados, você já participa das projeções de sorteios de cinema cultural, clubes de leitura e oficinas parceiras.",
  },
  {
    id: "guardiao",
    title: "Guardião do Bem-Estar",
    minModules: 3,
    maxModules: 6,
    shortBenefit: "Elegível a teatro, museus e experiências de corpo e mente",
    description:
      "De 3 a 6 Diplominhas acumulados ampliam seu acesso a experiências presenciais de cultura, ciência e práticas restaurativas de bem-estar.",
  },
  {
    id: "embaixador",
    title: "Embaixador do Florescimento",
    minModules: 7,
    maxModules: 14,
    shortBenefit: "Prioridade em trilhas ecológicas e eventos especiais do Instituto",
    description:
      "De 7 a 14 módulos concluídos consolidam sua trilha científica e ampliam chances em vivências de natureza, cultura e encontros de comunidade.",
  },
  {
    id: "mestre",
    title: "Mestre da Alegria",
    minModules: 15,
    maxModules: null,
    shortBenefit: "Ciclo completo de benefícios e destaque na Rede de Parceiros",
    description:
      "A partir de 15 Diplominhas, você atinge o patamar máximo do Clube de Experiências, com elegibilidade integral às ações futuras de apoiadores.",
  },
] as const;

export const PROVINHA_REWARD_EXPERIENCES: readonly ProvinhaRewardExperience[] = [
  {
    id: "exp-cinema",
    imageKey: "cinema",
    title: "Cinema Cultural & Estreias",
    subtitle: "Sessões inspiradoras e mostras independentes com acompanhante",
    permaPillar: "P",
    permaLabel: "P · Emoções Positivas",
    benefitType: "Sorteio de pares de ingressos & descontos parceiros",
    minTierId: "semente",
    minPasses: 1,
    scientificBenefit:
      "Experiências culturais compartilhadas elevam emoções positivas e ampliam repertório empático (Fredrickson, 2001; Dunn & Norton, 2014).",
    partnerExample: "Projeção de parceria: cinemas culturais, cineclubes e salas independentes",
  },
  {
    id: "exp-teatro",
    imageKey: "teatro",
    title: "Teatro, Música & Espetáculos",
    subtitle: "Peças autorais, concertos acústicos e festivais de artes cênicas",
    permaPillar: "E",
    permaLabel: "E · Engajamento & Awe",
    benefitType: "Sorteio mensal & cortesias culturais",
    minTierId: "guardiao",
    minPasses: 3,
    scientificBenefit:
      "Apreciação artística ao vivo estimula estado de fluxo e encantamento (awe), reduzindo estresse fisiológico (Keltner, 2023).",
    partnerExample: "Projeção de parceria: teatros municipais, casas de concerto e coletivos culturais",
  },
  {
    id: "exp-natureza",
    imageKey: "natureza",
    title: "Natureza, Trilhas & Parques",
    subtitle: "Vivências guiadas em parques ecológicos, jardins botânicos e mirantes",
    permaPillar: "V",
    permaLabel: "V · Vitalidade & Biofilia",
    benefitType: "Passes de acesso & vivências coletivas guiadas",
    minTierId: "embaixador",
    minPasses: 7,
    scientificBenefit:
      "A partir de 120 minutos semanais em ambientes naturais há melhora mensurável de saúde e bem-estar (White et al., 2019, Scientific Reports).",
    partnerExample: "Projeção de parceria: parques ecológicos, jardins botânicos e ecoturismo educativo",
  },
  {
    id: "exp-museu",
    imageKey: "museu",
    title: "Museus, Ciência & Exposições",
    subtitle: "Passaportes para museus interativos, planetários e mostras imersivas",
    permaPillar: "M",
    permaLabel: "M · Significado & Curiosidade",
    benefitType: "Descontos educativos & passaportes de fim de semana",
    minTierId: "guardiao",
    minPasses: 3,
    scientificBenefit:
      "Curiosidade e aprendizagem estética fortalecem propósito e vitalidade cognitiva ao longo da vida (Kashdan & Steger, 2007).",
    partnerExample: "Projeção de parceria: museus de ciência, centros culturais e fundações educativas",
  },
  {
    id: "exp-bemestar",
    imageKey: "bemestar",
    title: "Práticas de Corpo & Mente",
    subtitle: "Aulas experimentais de yoga, respiração, dança, corrida leve e mindfulness",
    permaPillar: "V",
    permaLabel: "V · Vitalidade & Saúde Integral",
    benefitType: "Vouchers de aulas coletivas & oficinas restaurativas",
    minTierId: "semente",
    minPasses: 2,
    scientificBenefit:
      "Movimento regular e atenção plena regulam o eixo HPA e fortalecem resiliência emocional (Ratey, 2008; Schonert-Reichl et al., 2015).",
    partnerExample: "Projeção de parceria: estúdios de bem-estar, parques públicos e projetos esportivos",
  },
  {
    id: "exp-livros",
    imageKey: "livros",
    title: "Livros & Clubes de Leitura Positiva",
    subtitle: "Curadoria de obras de psicologia positiva, neurociência e literatura inspiradora",
    permaPillar: "A",
    permaLabel: "A · Realização & Aprendizagem",
    benefitType: "Sorteio de exemplares & descontos em livrarias parceiras",
    minTierId: "semente",
    minPasses: 1,
    scientificBenefit:
      "Leitura profunda e clubes de diálogo combinam maestria intelectual com pertencimento social (Waldinger & Schulz, 2023).",
    partnerExample: "Projeção de parceria: livrarias independentes, editoras acadêmicas e clubes do livro",
  },
] as const;

export function makeProvinhaExamKey(track: ProvinhaTrack, moduleId: string): string {
  return `${track}:${moduleId}`;
}

/**
 * Hash FNV-1a 32-bit determinístico para embaralhamento e geração de código de diploma.
 */
function fnv1aHash(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Embaralha de forma determinística as 4 alternativas de uma questão,
 * preservando o mapeamento exato de `correctIndex`.
 * Com `attemptSeed <= 1`, mantém a ordem editorial original para legibilidade inicial;
 * em novas tentativas (`attemptSeed > 1`), permuta as opções para evitar decoreba de posição.
 */
export function shuffleQuestionOptions(
  question: ProvinhaQuestion,
  attemptSeed: number
): ProvinhaQuestion {
  if (attemptSeed <= 1) {
    return question;
  }

  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));

  let state = fnv1aHash(`${question.id}::seed:${attemptSeed}`) || 1;
  const nextRand = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };

  for (let i = indexed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = tmp;
  }

  const newOptions: [string, string, string, string] = [
    indexed[0].text,
    indexed[1].text,
    indexed[2].text,
    indexed[3].text,
  ];
  const newCorrectIndex = indexed.findIndex((item) => item.isCorrect);

  return {
    ...question,
    options: newOptions,
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0,
  };
}

const CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function generateCertificateCode(
  track: ProvinhaTrack,
  moduleId: string,
  completedAtIso: string,
  salt = ""
): string {
  const year = completedAtIso.slice(0, 4).match(/^\d{4}$/)
    ? completedAtIso.slice(0, 4)
    : String(new Date().getFullYear());

  let h = fnv1aHash(`${track}|${moduleId}|${completedAtIso}|${salt}`);
  let suffix = "";
  for (let i = 0; i < 4; i += 1) {
    suffix += CODE_ALPHABET[h % CODE_ALPHABET.length];
    h = Math.floor(h / CODE_ALPHABET.length) + fnv1aHash(`${suffix}:${i}`);
  }

  return `IFT-PA-${year}-${suffix}`;
}

export interface GradeProvinhaInput {
  readonly exam: ProvinhaExamDefinition;
  readonly selectedAnswers: readonly number[];
  readonly existingRecord?: ProvinhaStoredRecord | null;
  readonly completedAtIso?: string;
  readonly salt?: string;
}

export function gradeProvinhaAttempt(input: GradeProvinhaInput): ProvinhaAttemptResult {
  const { exam, selectedAnswers, existingRecord } = input;
  const completedAt = input.completedAtIso ?? new Date().toISOString();
  const totalQuestions = exam.questions.length;

  const answers: ProvinhaAnswerDetail[] = exam.questions.map((q, idx) => {
    const rawSelected = selectedAnswers[idx];
    const selectedIndex =
      typeof rawSelected === "number" && rawSelected >= 0 && rawSelected < q.options.length
        ? rawSelected
        : -1;
    return {
      questionId: q.id,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect: selectedIndex === q.correctIndex,
    };
  });

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const scorePercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const gradeTen = Number(((scorePercent / 100) * 10).toFixed(1));
  const passed = scorePercent >= PROVINHA_PASS_THRESHOLD_PERCENT;
  const distinction = scorePercent >= PROVINHA_DISTINCTION_THRESHOLD_PERCENT;

  const alreadyPassed = Boolean(existingRecord?.passed);
  const alreadyPerfect = Boolean(existingRecord && existingRecord.bestScorePercent >= 100);

  let xpAwarded = 0;
  let bonusXpAwarded = 0;
  let passTicketAwarded = 0;

  if (passed && !alreadyPassed) {
    xpAwarded = exam.xpReward;
    passTicketAwarded = 1;
  }

  if (scorePercent === 100 && !alreadyPerfect) {
    bonusXpAwarded = exam.bonusPerfectXp;
  }

  const certificateCode = passed
    ? existingRecord?.certificateCode ??
      generateCertificateCode(exam.track, exam.moduleId, completedAt, input.salt)
    : existingRecord?.certificateCode ?? null;

  return {
    examKey: exam.examKey,
    track: exam.track,
    trackLabel: exam.trackLabel,
    moduleId: exam.moduleId,
    moduleTitle: exam.moduleTitle,
    axisNumber: exam.axisNumber,
    correctCount,
    totalQuestions,
    scorePercent,
    gradeTen,
    passed,
    distinction,
    xpAwarded,
    bonusXpAwarded,
    passTicketAwarded,
    certificateCode,
    completedAt,
    answers,
  };
}

export function mergeAttemptIntoRecord(
  previous: ProvinhaStoredRecord | undefined,
  result: ProvinhaAttemptResult
): ProvinhaStoredRecord {
  const bestScorePercent = Math.max(previous?.bestScorePercent ?? 0, result.scorePercent);
  const bestGradeTen = Math.max(previous?.bestGradeTen ?? 0, result.gradeTen);
  const bestCorrectCount = Math.max(previous?.bestCorrectCount ?? 0, result.correctCount);
  const passed = Boolean(previous?.passed || result.passed);
  const distinction = Boolean(previous?.distinction || result.distinction);
  const xpEarnedTotal =
    (previous?.xpEarnedTotal ?? 0) + result.xpAwarded + result.bonusXpAwarded;
  const passTicketGranted = Boolean(
    previous?.passTicketGranted || result.passTicketAwarded > 0
  );
  const certificateCode = previous?.certificateCode ?? result.certificateCode;
  const firstPassedAt =
    previous?.firstPassedAt ?? (result.passed ? result.completedAt : null);

  return {
    examKey: result.examKey,
    track: result.track,
    trackLabel: result.trackLabel,
    moduleId: result.moduleId,
    moduleTitle: result.moduleTitle,
    axisNumber: result.axisNumber,
    bestScorePercent,
    bestGradeTen,
    bestCorrectCount,
    totalQuestions: result.totalQuestions,
    passed,
    distinction,
    xpEarnedTotal,
    passTicketGranted,
    certificateCode,
    firstPassedAt,
    lastAttemptAt: result.completedAt,
    attempts: (previous?.attempts ?? 0) + 1,
  };
}

export function resolveTierForPassedCount(passedCount: number): ProvinhaTierDefinition {
  const matched = PROVINHA_TIERS.find(
    (tier) =>
      passedCount >= tier.minModules &&
      (tier.maxModules === null || passedCount <= tier.maxModules)
  );
  return matched ?? PROVINHA_TIERS[0];
}

export function computeProvinhaSummary(
  records: readonly ProvinhaStoredRecord[]
): ProvinhaProfileSummary {
  const passedRecords = records.filter((r) => r.passed);
  const totalPassedModules = passedRecords.length;
  const bemEstarPassedCount = passedRecords.filter((r) => r.track === "bem-estar").length;
  const felicidadePassedCount = passedRecords.filter(
    (r) => r.track === "felicidade"
  ).length;

  const totalXp = records.reduce((acc, r) => acc + r.xpEarnedTotal, 0);
  const totalPasses = passedRecords.filter((r) => r.passTicketGranted).length;
  const averageGradeTen =
    passedRecords.length > 0
      ? Number(
          (
            passedRecords.reduce((acc, r) => acc + r.bestGradeTen, 0) /
            passedRecords.length
          ).toFixed(1)
        )
      : 0;

  const currentTier = resolveTierForPassedCount(totalPassedModules);
  const currentIdx = PROVINHA_TIERS.findIndex((t) => t.id === currentTier.id);
  const nextTier =
    currentIdx >= 0 && currentIdx < PROVINHA_TIERS.length - 1
      ? PROVINHA_TIERS[currentIdx + 1]
      : null;
  const modulesToNextTier = nextTier
    ? Math.max(0, nextTier.minModules - totalPassedModules)
    : 0;

  return {
    totalModulesCatalog: PROVINHA_TOTAL_MODULES,
    totalPassedModules,
    bemEstarPassedCount,
    felicidadePassedCount,
    totalXp,
    totalPasses,
    averageGradeTen,
    currentTier,
    nextTier,
    modulesToNextTier,
  };
}

export function formatGradePtBr(gradeTen: number): string {
  return gradeTen.toFixed(1).replace(".", ",");
}
