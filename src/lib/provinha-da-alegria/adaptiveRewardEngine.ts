/**
 * Motor Adaptativo PERMA+V & 9 Dimensões da FIB — Provinha da Alegria 2.0
 *
 * Arquitetura pura (zero imports de ativos Vite) preparada para integração futura
 * com o perfil persistente do usuário no banco de dados (escores PERMA+V reais).
 * Quando um pilar apresenta maior vulnerabilidade (ex.: R — Relações), a roleta
 * prioriza premiações, descontos em cursos de bem-estar, vídeos TED para a família
 * e ações coletivas reais capazes de fortalecer aquela dimensão.
 */

export type PermaPillarCode = "P" | "E" | "R" | "M" | "A" | "V";

export interface PermaProfileSnapshot {
  readonly P: number;
  readonly E: number;
  readonly R: number;
  readonly M: number;
  readonly A: number;
  readonly V: number;
}

export interface PermaPillarMeta {
  readonly code: PermaPillarCode;
  readonly title: string;
  readonly shortLabel: string;
  readonly colorHex: string;
  readonly vulnerabilitySignal: string;
  readonly adaptiveStrategyPtBr: string;
  /** Índice primário na Roleta (0: Individual, 1: Família, 2: Escola, 3: Professor, 4: Sociedade) */
  readonly primarySliceIndex: number;
  /** Índice secundário complementar na Roleta */
  readonly secondarySliceIndex: number;
}

export interface VulnerablePillarDiagnosis {
  readonly pillar: PermaPillarCode;
  readonly score: number;
  readonly gapToFlourish: number;
  readonly meta: PermaPillarMeta;
}

export interface WellbeingCourseDiscount {
  readonly id: string;
  readonly permaPillar: PermaPillarCode;
  readonly discountBadge: string;
  readonly courseTitle: string;
  readonly providerLabel: string;
  readonly benefitSummary: string;
  readonly couponCode: string;
  readonly targetRoute: string;
}

export interface FamilyTedSuggestion {
  readonly id: string;
  readonly catalogCode: string;
  readonly permaPillar: PermaPillarCode;
  readonly titlePt: string;
  readonly speaker: string;
  readonly year: number;
  readonly durationLabel: string;
  readonly directUrl: string;
  readonly whyItMattersSummary: string;
  readonly whatItBringsToFamily: string;
  readonly familyTableQuestion: string;
}

export interface DimensionOpportunityRow {
  readonly id: string;
  readonly code: string;
  readonly dimensionName: string;
  readonly accentHex: string;
  readonly digitalPrizes: string;
  readonly courseOrVoucherBenefit: string;
  readonly realPhysicalCollectiveAction: string;
  readonly modalityCount: number;
}

export const PERMA_PROFILE_STORAGE_KEY = "mf_perma_profile_snapshot_v1";

/** Perfil inicial representativo quando o usuário ainda não salvou seu diagnóstico completo */
export const DEFAULT_PERMA_PROFILE: PermaProfileSnapshot = {
  P: 7.4,
  E: 7.1,
  R: 4.8,
  M: 6.9,
  A: 7.2,
  V: 6.5,
};

export const PERMA_PILLAR_META: Record<PermaPillarCode, PermaPillarMeta> = {
  P: {
    code: "P",
    title: "Emoções Positivas",
    shortLabel: "P · Emoções",
    colorHex: "#00A8B5",
    vulnerabilitySignal: "Sobrecarga emocional ou cansaço acumulado na semana",
    adaptiveStrategyPtBr:
      "Prioriza micro-rituais de leveza, humor, gratidão ativa e experiências culturais que renovam dopamina e serenidade.",
    primarySliceIndex: 0,
    secondarySliceIndex: 1,
  },
  E: {
    code: "E",
    title: "Engajamento & Flow",
    shortLabel: "E · Engajamento",
    colorHex: "#0F766E",
    vulnerabilitySignal: "Dispersão digital ou perda de prazer ao aprender",
    adaptiveStrategyPtBr:
      "Direciona benefícios de imersão criativa, oficinas práticas e trilhas de foco sem distrações.",
    primarySliceIndex: 0,
    secondarySliceIndex: 2,
  },
  R: {
    code: "R",
    title: "Relacionamentos Positivos",
    shortLabel: "R · Relações",
    colorHex: "#D71765",
    vulnerabilitySignal: "Sinais de isolamento, ruídos de diálogo ou saudade de vínculos mais próximos",
    adaptiveStrategyPtBr:
      "Amplia a chance de prêmios para Família e Professores — com poema ilustrado em PDF, galeria TED para assistir juntos e dinâmicas de vínculo (ocitocina).",
    primarySliceIndex: 1,
    secondarySliceIndex: 3,
  },
  M: {
    code: "M",
    title: "Significado & Propósito",
    shortLabel: "M · Propósito",
    colorHex: "#7C3AED",
    vulnerabilitySignal: "Busca por sentido maior e vontade de contribuir com o mundo",
    adaptiveStrategyPtBr:
      "Ativa premiações de Impacto Social e Reconhecimentos · Parceiros da Educação — provando na prática que servir ao outro eleva o bem-estar duradouro.",
    primarySliceIndex: 4,
    secondarySliceIndex: 2,
  },
  A: {
    code: "A",
    title: "Realização & Garra",
    shortLabel: "A · Realização",
    colorHex: "#D97706",
    vulnerabilitySignal: "Autocrítica excessiva ou dificuldade de celebrar pequenas vitórias",
    adaptiveStrategyPtBr:
      "Foca reconhecimento escolar, homenagem ao professor mentor e metas alcançáveis de celebração.",
    primarySliceIndex: 3,
    secondarySliceIndex: 0,
  },
  V: {
    code: "V",
    title: "Vitalidade & Saúde Integral",
    shortLabel: "V · Vitalidade",
    colorHex: "#4EAD2B",
    vulnerabilitySignal: "Sono irregular, baixa energia física ou excesso de telas",
    adaptiveStrategyPtBr:
      "Favorece vivências ao ar livre, esportes na escola, pausas respiratórias e desafios coletivos de movimento.",
    primarySliceIndex: 2,
    secondarySliceIndex: 0,
  },
};

export const PERMA_PILLAR_LIST: readonly PermaPillarMeta[] = [
  PERMA_PILLAR_META.R,
  PERMA_PILLAR_META.P,
  PERMA_PILLAR_META.E,
  PERMA_PILLAR_META.M,
  PERMA_PILLAR_META.A,
  PERMA_PILLAR_META.V,
];

/**
 * Ordem canônica de desempate priorizando Relações (R) e Emoções Positivas (P),
 * os dois maiores preditores protetores de saúde mental escolar segundo Harvard & Yale.
 */
const TIE_BREAK_ORDER: readonly PermaPillarCode[] = ["R", "P", "V", "M", "E", "A"];

export function detectMostVulnerablePillar(
  scores: PermaProfileSnapshot,
): VulnerablePillarDiagnosis {
  let lowestCode: PermaPillarCode = TIE_BREAK_ORDER[0];
  let lowestScore = Number.POSITIVE_INFINITY;

  for (const code of TIE_BREAK_ORDER) {
    const raw = scores[code];
    const safe = Number.isFinite(raw) ? Math.max(0, Math.min(10, raw)) : 5;
    if (safe < lowestScore) {
      lowestScore = safe;
      lowestCode = code;
    }
  }

  return {
    pillar: lowestCode,
    score: Number(lowestScore.toFixed(1)),
    gapToFlourish: Number(Math.max(0, 10 - lowestScore).toFixed(1)),
    meta: PERMA_PILLAR_META[lowestCode],
  };
}

/**
 * Calcula pesos probabilísticos normalizados para as 5 fatias da Roleta:
 * 0: Individual | 1: Família | 2: Escola | 3: Professor | 4: Sociedade
 * Soma sempre exatamente 1.0.
 */
export function computeAdaptiveSliceWeights(
  vulnerablePillar: PermaPillarCode,
  sliceCount = 5,
): readonly number[] {
  const meta = PERMA_PILLAR_META[vulnerablePillar];
  const weights = new Array<number>(sliceCount).fill(0);

  const primaryIdx = ((meta.primarySliceIndex % sliceCount) + sliceCount) % sliceCount;
  const secondaryIdx = ((meta.secondarySliceIndex % sliceCount) + sliceCount) % sliceCount;

  const remainingIndices: number[] = [];
  for (let i = 0; i < sliceCount; i += 1) {
    if (i !== primaryIdx && i !== secondaryIdx) {
      remainingIndices.push(i);
    }
  }

  weights[primaryIdx] = 0.48;
  weights[secondaryIdx] = 0.24;
  const restShare = remainingIndices.length > 0 ? 0.28 / remainingIndices.length : 0;
  for (const idx of remainingIndices) {
    weights[idx] = restShare;
  }

  return weights;
}

export function pickAdaptiveSliceIndex(
  vulnerablePillar: PermaPillarCode,
  rng: () => number = Math.random,
  sliceCount = 5,
): number {
  const weights = computeAdaptiveSliceWeights(vulnerablePillar, sliceCount);
  const sample = Math.max(0, Math.min(0.999999, rng()));
  let cumulative = 0;
  for (let i = 0; i < weights.length; i += 1) {
    cumulative += weights[i];
    if (sample <= cumulative) return i;
  }
  return weights.length - 1;
}

export const WELLBEING_COURSE_DISCOUNTS: readonly WellbeingCourseDiscount[] = [
  {
    id: "disc-relacoes-familia",
    permaPillar: "R",
    discountBadge: "40% OFF · Bolsa Família",
    courseTitle: "Oficina Comunicação Empática & Vínculos em Casa",
    providerLabel: "Instituto Felicidade para Todos · Rede Parceira",
    benefitSummary:
      "Desconto especial para famílias e educadores fortalecerem escuta ativa, diálogo sem telas e acordos afetivos.",
    couponCode: "ALEGRIA-RELACOES40",
    targetRoute: "/ciencia-da-felicidade",
  },
  {
    id: "disc-emocoes-positivas",
    permaPillar: "P",
    discountBadge: "35% OFF · Trilha Jovem+",
    courseTitle: "Imersão Regulação Emocional & Neurociência da Calma",
    providerLabel: "Ecossistema Minha Felicidade",
    benefitSummary:
      "Acesso com bolsa parcial a práticas guiadas de reavaliação cognitiva, diário de gratidão e redução de ansiedade.",
    couponCode: "ALEGRIA-CALMA35",
    targetRoute: "/ciencia-do-bem-estar",
  },
  {
    id: "disc-engajamento-flow",
    permaPillar: "E",
    discountBadge: "30% OFF · Laboratório Flow",
    courseTitle: "Curso Prático de Atenção Plena, Flow & Forças de Caráter",
    providerLabel: "Academia da Felicidade · IFT",
    benefitSummary:
      "Ferramentas científicas para vencer a procrastinação digital e transformar estudo em estado de fluxo.",
    couponCode: "ALEGRIA-FLOW30",
    targetRoute: "/ciencia-da-felicidade",
  },
  {
    id: "disc-proposito-fib",
    permaPillar: "M",
    discountBadge: "50% OFF · Liderança Jovem",
    courseTitle: "Formação em Ciência da Felicidade & Impacto Socioambiental",
    providerLabel: "Instituto Felicidade para Todos",
    benefitSummary:
      "Condição exclusiva de investimento social para aprofundar os 7 Eixos da Felicidade Interna Bruta (FIB).",
    couponCode: "ALEGRIA-PROPOSITO50",
    targetRoute: "/ciencia-da-felicidade",
  },
  {
    id: "disc-realizacao-woop",
    permaPillar: "A",
    discountBadge: "30% OFF · Mentoria WOOP",
    courseTitle: "Oficina Metas Científicas (Método WOOP) & Garra Escolar",
    providerLabel: "Clube de Experiências · Parceiros Educação",
    benefitSummary:
      "Transforme planos em micro-hábitos sustentáveis com metodologia validada por Gabriele Oettingen e Angela Duckworth.",
    couponCode: "ALEGRIA-WOOP30",
    targetRoute: "/ciencia-do-bem-estar",
  },
  {
    id: "disc-vitalidade-sono",
    permaPillar: "V",
    discountBadge: "40% OFF · Bem-Estar Físico",
    courseTitle: "Programa Vitalidade Jovem: Sono, Movimento & Energia Mental",
    providerLabel: "Parceiros Esporte & Saúde Integral",
    benefitSummary:
      "Desconto em aulas experimentais de esporte, yoga estudantil e guia científico de higiene do sono.",
    couponCode: "ALEGRIA-VITAL40",
    targetRoute: "/escolas#cenarios",
  },
];

export function getDiscountForPillar(pillar: PermaPillarCode): WellbeingCourseDiscount {
  return (
    WELLBEING_COURSE_DISCOUNTS.find((d) => d.permaPillar === pillar) ??
    WELLBEING_COURSE_DISCOUNTS[0]
  );
}

/**
 * Galeria Curada de Vídeos TED para Compartilhar com a Família
 * Todos os títulos, palestrantes e links diretos são verificados do acervo TED_PERMA_CATALOG.
 */
export const FAMILY_TED_GALLERY: readonly FamilyTedSuggestion[] = [
  {
    id: "fam-ted-waldinger",
    catalogCode: "TED-003",
    permaPillar: "R",
    titlePt: "Do que é feita uma vida boa? Lições do mais longo estudo sobre felicidade",
    speaker: "Robert Waldinger",
    year: 2015,
    durationLabel: "12 min",
    directUrl:
      "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness",
    whyItMattersSummary:
      "O diretor do estudo de 85+ anos de Harvard prova que a qualidade dos nossos vínculos — e não fama ou notas isoladas — é o maior preditor de saúde e felicidade ao longo da vida.",
    whatItBringsToFamily:
      "Ajuda pais e filhos a trocar cobranças automáticas por tempo de presença real, protegendo a saúde emocional e a memória de toda a casa.",
    familyTableQuestion:
      "Qual foi um momento desta semana em que você se sentiu realmente escutado por alguém da nossa família?",
  },
  {
    id: "fam-ted-brene",
    catalogCode: "TED-005",
    permaPillar: "R",
    titlePt: "O poder da vulnerabilidade",
    speaker: "Brené Brown",
    year: 2010,
    durationLabel: "20 min",
    directUrl: "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability",
    whyItMattersSummary:
      "Mostra cientificamente que pedir ajuda, admitir imperfeições e conversar com sinceridade não é fraqueza — é a ponte exata para pertencimento e coragem.",
    whatItBringsToFamily:
      "Cria segurança psicológica em casa para adolescentes falarem sobre ansiedade e erros sem medo de julgamento.",
    familyTableQuestion:
      "O que ficaria mais leve na nossa rotina se a gente pudesse falar com mais sinceridade, sem medo de errar?",
  },
  {
    id: "fam-ted-steindl",
    catalogCode: "TED-010",
    permaPillar: "P",
    titlePt: "Quer ser feliz? Seja grato",
    speaker: "David Steindl-Rast",
    year: 2013,
    durationLabel: "14 min",
    directUrl: "https://www.ted.com/talks/david_steindl_rast_want_to_be_happy_be_grateful",
    whyItMattersSummary:
      "Explica o método simples “Parar, Olhar e Agir” — revelando que não é a felicidade que nos torna gratos, mas a gratidão ativa que desperta a felicidade.",
    whatItBringsToFamily:
      "Inspira um ritual de 2 minutos no jantar em que cada pessoa compartilha uma coisa boa do dia, reduzindo estresse coletivo.",
    familyTableQuestion:
      "Qual pequeno gesto de alguém hoje merece o nosso obrigado antes de dormir?",
  },
  {
    id: "fam-ted-gilbert",
    catalogCode: "TED-004",
    permaPillar: "P",
    titlePt: "A surpreendente ciência da felicidade",
    speaker: "Dan Gilbert",
    year: 2004,
    durationLabel: "21 min",
    directUrl: "https://www.ted.com/talks/dan_gilbert_the_surprising_science_of_happiness",
    whyItMattersSummary:
      "O psicólogo de Harvard demonstra como o cérebro possui um sistema imunológico psicológico capaz de sintetizar alegria genuína mesmo quando os planos mudam.",
    whatItBringsToFamily:
      "Diminui o medo do fracasso em provas e escolhas difíceis, ensinando resiliência com leveza e bom humor.",
    familyTableQuestion:
      "Qual imprevisto do passado acabou trazendo um aprendizado bom que a gente não imaginava na hora?",
  },
  {
    id: "fam-ted-flow",
    catalogCode: "TED-002",
    permaPillar: "E",
    titlePt: "Flow, o segredo da felicidade",
    speaker: "Mihaly Csikszentmihalyi",
    year: 2004,
    durationLabel: "18 min",
    directUrl: "https://www.ted.com/talks/mihaly_csikszentmihalyi_flow_the_secret_to_happiness",
    whyItMattersSummary:
      "Apresenta o estado de Fluxo (Flow) — quando desafio e talento se equilibram e o tempo passa com prazer profundo, longe do tédio e da ansiedade.",
    whatItBringsToFamily:
      "Ajuda a família a descobrir hobbies, esportes, artes e formas de estudo que geram concentração feliz sem briga por telas.",
    familyTableQuestion:
      "Em qual atividade você entra tão focado que até esquece de olhar o celular?",
  },
  {
    id: "fam-ted-seligman",
    catalogCode: "TED-001",
    permaPillar: "M",
    titlePt: "A nova era da psicologia positiva",
    speaker: "Martin Seligman",
    year: 2004,
    durationLabel: "23 min",
    directUrl: "https://www.ted.com/talks/martin_seligman_the_new_era_of_positive_psychology",
    whyItMattersSummary:
      "O pai da Psicologia Positiva mostra que usar nossas forças de caráter para contribuir com algo maior gera bem-estar muito mais duradouro do que o prazer passageiro.",
    whatItBringsToFamily:
      "Conecta pais e jovens em projetos solidários, voluntariado ou pequenas ajudas na vizinhança que dão sentido à semana.",
    familyTableQuestion:
      "Como um talento da nossa família poderia alegrar o dia de alguém fora de casa esta semana?",
  },
  {
    id: "fam-ted-duckworth",
    catalogCode: "TED-026",
    permaPillar: "A",
    titlePt: "Garra: O poder da paixão e da perseverança",
    speaker: "Angela Duckworth",
    year: 2013,
    durationLabel: "6 min",
    directUrl:
      "https://www.ted.com/talks/angela_lee_duckworth_grit_the_power_of_passion_and_perseverance",
    whyItMattersSummary:
      "Em apenas 6 minutos, mostra que persistência com propósito e mentalidade de crescimento superam talento isolado na escola e na vida.",
    whatItBringsToFamily:
      "Transforma a forma de elogiar em casa: valorizar o esforço, a constância e a curiosidade — não apenas a nota final.",
    familyTableQuestion:
      "Qual desafio difícil você está vencendo aos poucos e do qual já pode se orgulhar hoje?",
  },
  {
    id: "fam-ted-suzuki",
    catalogCode: "TED-009",
    permaPillar: "V",
    titlePt: "Os benefícios do exercício para o cérebro",
    speaker: "Wendy Suzuki",
    year: 2017,
    durationLabel: "13 min",
    directUrl:
      "https://www.ted.com/talks/wendy_suzuki_the_brain_changing_benefits_of_exercise",
    whyItMattersSummary:
      "A neurocientista mostra como uma única caminhada ou dança já libera dopamina, serotonina e fortalece o hipocampo para memória e proteção contra o estresse.",
    whatItBringsToFamily:
      "Motiva a família a trocar 20 minutos de sofá por caminhada no parque, bicicleta ou dança juntos.",
    familyTableQuestion:
      "Qual movimento divertido a gente pode combinar de fazer juntos neste fim de semana?",
  },
  {
    id: "fam-ted-mcgonigal",
    catalogCode: "TED-017",
    permaPillar: "V",
    titlePt: "Como fazer do estresse seu amigo",
    speaker: "Kelly McGonigal",
    year: 2013,
    durationLabel: "14 min",
    directUrl: "https://www.ted.com/talks/kelly_mcgonigal_how_to_make_stress_your_friend",
    whyItMattersSummary:
      "Revela que a forma como interpretamos o estresse altera a resposta biológica do coração — e que a ocitocina liberada no estresse nos convida a cuidar e buscar apoio.",
    whatItBringsToFamily:
      "Ensina adolescentes e adultos a transformar nervosismo antes de provas em coragem compartilhada e apoio mútuo.",
    familyTableQuestion:
      "Quando o coração acelera de nervoso, quem é a primeira pessoa a quem você gosta de pedir um abraço ou conselho?",
  },
  {
    id: "fam-ted-achor",
    catalogCode: "TED-044",
    permaPillar: "P",
    titlePt: "O segredo feliz para trabalhar melhor",
    speaker: "Shawn Achor",
    year: 2011,
    durationLabel: "12 min",
    directUrl: "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work",
    whyItMattersSummary:
      "Com muito humor, mostra que o cérebro positivo aprende 31% melhor e resolve problemas com mais criatividade — invertendo a fórmula “só serei feliz quando passar”.",
    whatItBringsToFamily:
      "Alivia a pressão por perfeição e incentiva rir juntos antes de começar tarefas difíceis de estudo ou trabalho.",
    familyTableQuestion:
      "Que boa notícia ou motivo de risada podemos celebrar juntos antes de falar das obrigações do dia?",
  },
];

export function getFamilyTedsForPillar(
  pillar: PermaPillarCode,
  limit = 3,
): readonly FamilyTedSuggestion[] {
  const exact = FAMILY_TED_GALLERY.filter((t) => t.permaPillar === pillar);
  const fallback = FAMILY_TED_GALLERY.filter((t) => t.permaPillar !== pillar);
  return [...exact, ...fallback].slice(0, limit);
}

/**
 * Matriz Didática das 6 Dimensões PERMA+V — Janela de Oportunidades
 * Conecta premiações digitais + descontos de cursos + ações reais, físicas, coletivas e sociais.
 */
export const PERMA_OPPORTUNITIES_MATRIX: readonly DimensionOpportunityRow[] = [
  {
    id: "perma-p",
    code: "P",
    dimensionName: "Emoções Positivas",
    accentHex: "#00A8B5",
    digitalPrizes: "Card Poético de Gratidão em PDF, Playlist Neuro-Alegria e Diário Digital",
    courseOrVoucherBenefit: "35% OFF em Imersão de Regulação Emocional + Ingresso Cinema/Teatro",
    realPhysicalCollectiveAction: "Mural Físico da Gratidão no corredor da escola e Pausa do Sorriso em família",
    modalityCount: 5,
  },
  {
    id: "perma-e",
    code: "E",
    dimensionName: "Engajamento & Flow",
    accentHex: "#0F766E",
    digitalPrizes: "Trilha GameLab Flow, Guia de Forças de Caráter e Curadoria TED Criatividade",
    courseOrVoucherBenefit: "30% OFF no Laboratório Flow & Foco + Voucher Livraria Parceira",
    realPhysicalCollectiveAction: "Oficina presencial de música, arte, xadrez ou robótica sem celular na turma",
    modalityCount: 5,
  },
  {
    id: "perma-r",
    code: "R",
    dimensionName: "Relacionamentos Positivos",
    accentHex: "#D71765",
    digitalPrizes: "Poema Ilustrado da Aula 1 em PDF (Família/Professor) + Galeria TED em Casa",
    courseOrVoucherBenefit: "40% OFF em Oficina de Comunicação Empática + Café Cultural em Família",
    realPhysicalCollectiveAction: "Entrega presencial da Carta de Gratidão + Roda de Escuta Afetiva na escola",
    modalityCount: 6,
  },
  {
    id: "perma-m",
    code: "M",
    dimensionName: "Significado & Propósito",
    accentHex: "#7C3AED",
    digitalPrizes: "Certificado de Impacto Social · Parceiros da Educação + Selo Embaixador da Alegria",
    courseOrVoucherBenefit: "50% OFF na Formação Ciência da Felicidade & FIB",
    realPhysicalCollectiveAction: "Doação física de livro/alimento ou mutirão solidário no bairro com a turma",
    modalityCount: 5,
  },
  {
    id: "perma-a",
    code: "A",
    dimensionName: "Realização & Garra",
    accentHex: "#D97706",
    digitalPrizes: "Diplominha Guilloché 300 DPI + Planejador Científico WOOP em PDF",
    courseOrVoucherBenefit: "30% OFF em Mentoria WOOP & Hábitos de Estudo",
    realPhysicalCollectiveAction: "Cerimônia coletiva de reconhecimento de pequenas vitórias na sala de aula",
    modalityCount: 5,
  },
  {
    id: "perma-v",
    code: "V",
    dimensionName: "Vitalidade & Saúde Integral",
    accentHex: "#4EAD2B",
    digitalPrizes: "Guia Interativo de Sono & Respiração 4-7-8 + Desafio 21 Dias de Energia",
    courseOrVoucherBenefit: "40% OFF em Aulas de Esporte, Yoga ou Dança com parceiros locais",
    realPhysicalCollectiveAction: "Caminhada coletiva no parque, piquenique saudável ou torneio recreativo",
    modalityCount: 5,
  },
];

/**
 * Matriz Didática das 9 Dimensões da FIB (Felicidade Interna Bruta)
 * Conecta o ecossistema escolar/familiar a ações digitais e transformações reais na comunidade.
 */
export const FIB_9_DIMENSIONS_MATRIX: readonly DimensionOpportunityRow[] = [
  {
    id: "fib-1",
    code: "FIB 01",
    dimensionName: "Bem-Estar Psicológico",
    accentHex: "#00A8B5",
    digitalPrizes: "Kit Primeiros Socorros Emocionais em PDF + Áudios de Calma AlegrIA",
    courseOrVoucherBenefit: "Bolsa parcial em cursos de Inteligência Emocional",
    realPhysicalCollectiveAction: "Cantinho da Calma físico na escola e círculo semanal de acolhimento",
    modalityCount: 4,
  },
  {
    id: "fib-2",
    code: "FIB 02",
    dimensionName: "Saúde Integral",
    accentHex: "#4EAD2B",
    digitalPrizes: "Mapa do Sono Jovem + Rotinas de Respiração Neuro-Reguladora",
    courseOrVoucherBenefit: "Aulas experimentais gratuitas em clubes, yoga e esporte escolar",
    realPhysicalCollectiveAction: "Gincana de movimento ao ar livre e lanche coletivo saudável",
    modalityCount: 4,
  },
  {
    id: "fib-3",
    code: "FIB 03",
    dimensionName: "Uso Equilibrado do Tempo",
    accentHex: "#0F766E",
    digitalPrizes: "Planner Equilíbrio Digital vs. Presença Real (download PDF)",
    courseOrVoucherBenefit: "30% OFF em Oficina de Gestão do Tempo & Flow",
    realPhysicalCollectiveAction: "Noite Offline em Família (jogos de tabuleiro e conversa sem telas)",
    modalityCount: 3,
  },
  {
    id: "fib-4",
    code: "FIB 04",
    dimensionName: "Educação & Aprendizagem Viva",
    accentHex: "#D97706",
    digitalPrizes: "Diplominha Guilloché + Acervo Curado de 45 TEDs PERMA+V",
    courseOrVoucherBenefit: "Voucher de livros e bolsas na Formação 7 Eixos",
    realPhysicalCollectiveAction: "Feira de Troca de Livros e homenagem presencial aos professores",
    modalityCount: 4,
  },
  {
    id: "fib-5",
    code: "FIB 05",
    dimensionName: "Diversidade e Resiliência Cultural",
    accentHex: "#D71765",
    digitalPrizes: "Poemas Ilustrados da Cultura Brasileira em PDF para presentear",
    courseOrVoucherBenefit: "Ingressos culturais parceiros (teatro, museus e cinema educativo)",
    realPhysicalCollectiveAction: "Sarau presencial de poesia, música e histórias das famílias na escola",
    modalityCount: 4,
  },
  {
    id: "fib-6",
    code: "FIB 06",
    dimensionName: "Boa Governança & Escuta",
    accentHex: "#2563EB",
    digitalPrizes: "Guia Jovem de Assembleia Positiva e Diálogo Construtivo",
    courseOrVoucherBenefit: "Acesso ao Laboratório de Liderança Escolar Positiva",
    realPhysicalCollectiveAction: "Assembleia estudantil participativa para melhorar o clima da escola",
    modalityCount: 3,
  },
  {
    id: "fib-7",
    code: "FIB 07",
    dimensionName: "Vitalidade Comunitária",
    accentHex: "#9333EA",
    digitalPrizes: "Convite Digital de Gratidão + Selo Vizinhança Solidária",
    courseOrVoucherBenefit: "Aporte social de Parceiros da Educação revertido para projeto do bairro",
    realPhysicalCollectiveAction: "Ação solidária coletiva (visita intergeracional ou arrecadação afetiva)",
    modalityCount: 4,
  },
  {
    id: "fib-8",
    code: "FIB 08",
    dimensionName: "Diversidade e Resiliência Ecológica",
    accentHex: "#059669",
    digitalPrizes: "Passaporte Verde da Alegria + Micro-missões de Natureza (Awe)",
    courseOrVoucherBenefit: "Passeio guiado em parque ecológico ou jardim botânico parceiro",
    realPhysicalCollectiveAction: "Plantio físico de mudas, horta escolar coletiva ou mutirão verde",
    modalityCount: 4,
  },
  {
    id: "fib-9",
    code: "FIB 09",
    dimensionName: "Padrão de Vida & Consumo Consciente",
    accentHex: "#B45309",
    digitalPrizes: "Guia Científico “Experiências vs. Coisas” (Aula 1 em PDF)",
    courseOrVoucherBenefit: "Descontos em experiências culturais que substituem consumo impulsivo",
    realPhysicalCollectiveAction: "Bazar solidário de desapego consciente entre famílias da comunidade",
    modalityCount: 3,
  },
];

export interface OpportunitiesSummaryStats {
  readonly permaDimensionsCount: number;
  readonly fibDimensionsCount: number;
  readonly permaAwardModalities: number;
  readonly fibAwardModalities: number;
  readonly totalAwardModalities: number;
  readonly courseDiscountsCount: number;
  readonly familyTedCount: number;
}

export function getOpportunitiesSummaryStats(): OpportunitiesSummaryStats {
  const permaAwardModalities = PERMA_OPPORTUNITIES_MATRIX.reduce(
    (acc, row) => acc + row.modalityCount,
    0,
  );
  const fibAwardModalities = FIB_9_DIMENSIONS_MATRIX.reduce(
    (acc, row) => acc + row.modalityCount,
    0,
  );
  return {
    permaDimensionsCount: PERMA_OPPORTUNITIES_MATRIX.length,
    fibDimensionsCount: FIB_9_DIMENSIONS_MATRIX.length,
    permaAwardModalities,
    fibAwardModalities,
    totalAwardModalities: permaAwardModalities + fibAwardModalities,
    courseDiscountsCount: WELLBEING_COURSE_DISCOUNTS.length,
    familyTedCount: FAMILY_TED_GALLERY.length,
  };
}
