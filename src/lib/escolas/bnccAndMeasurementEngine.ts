export type BnccAlignmentType = "direta" | "transversal";
export type BnccTrackFilter = "todas" | "alunos" | "educadores" | "dinamicas";

export type BnccIconKey =
  | "book"
  | "microscope"
  | "palette"
  | "message"
  | "cpu"
  | "compass"
  | "scale"
  | "heart"
  | "users"
  | "globe";

export interface BnccCompetencyItem {
  number: number;
  code: string;
  title: string;
  shortTitle: string;
  alignment: BnccAlignmentType;
  tracks: readonly Exclude<BnccTrackFilter, "todas">[];
  accentHex: string;
  iconKey: BnccIconKey;
  ecosystemTouchpoints: readonly string[];
  classroomPractice: string;
  evidenceIndicator: string;
}

export const BNCC_10_COMPETENCIES: readonly BnccCompetencyItem[] = [
  {
    number: 1,
    code: "CG 01",
    title: "Conhecimento",
    shortTitle: "Conhecimento Científico",
    alignment: "transversal",
    tracks: ["alunos", "educadores"],
    accentHex: "#0B6E75",
    iconKey: "book",
    ecosystemTouchpoints: [
      "Módulos 01–05 (Ciência do Bem-Estar)",
      "Módulo 07 · Relatório Mundial da Felicidade (ONU/Oxford)",
    ],
    classroomPractice:
      "Estudantes e docentes exploram evidências históricas, sociais e neurocientíficas sobre florescimento humano e indicadores globais de desenvolvimento (FIB, PIB e OCDE).",
    evidenceIndicator: "Compreensão crítica de dados do World Happiness Report e FIB",
  },
  {
    number: 2,
    code: "CG 02",
    title: "Pensamento Científico, Crítico e Criativo",
    shortTitle: "Pensamento Científico",
    alignment: "direta",
    tracks: ["alunos", "educadores", "dinamicas"],
    accentHex: "#00A8B5",
    iconKey: "microscope",
    ecosystemTouchpoints: [
      "Módulo 01 · As Grandes Mentiras Sobre Ser Feliz (Miswanting)",
      "Módulo 02 · Por Que Nosso Cérebro Engana a Gente",
      "MindLab & Dinâmicas Experimentais",
    ],
    classroomPractice:
      "Investiga vieses cognitivos, comparação social e adaptação hedônica por meio de hipóteses práticas, observação do próprio comportamento e análise de evidências.",
    evidenceIndicator: "Aplicação do método científico aos hábitos diários (Rewirements)",
  },
  {
    number: 3,
    code: "CG 03",
    title: "Repertório Cultural",
    shortTitle: "Repertório Cultural",
    alignment: "transversal",
    tracks: ["alunos", "educadores", "dinamicas"],
    accentHex: "#D71765",
    iconKey: "palette",
    ecosystemTouchpoints: [
      "Provinha da Alegria · Poemas Ilustrados em PDF",
      "Dimensão Cultural do FIB & Tradições de Bem-Estar",
      "Galeria de Vídeos TED para Família",
    ],
    classroomPractice:
      "Valoriza a expressão poética, a arte, a gratidão compartilhada com a família e a diversidade cultural do florescimento no Brasil, no Butão e no mundo.",
    evidenceIndicator: "Produção e compartilhamento de poemas e repertório cultural familiar",
  },
  {
    number: 4,
    code: "CG 04",
    title: "Comunicação",
    shortTitle: "Comunicação Afetiva",
    alignment: "direta",
    tracks: ["alunos", "educadores", "dinamicas"],
    accentHex: "#2D7A18",
    iconKey: "message",
    ecosystemTouchpoints: [
      "Módulo 03 · Relacionamentos e Ocitocina Social",
      "Dinâmicas de Escuta Ativa & Conversas em Círculo",
      "Estúdio Educador IA · Roteiros Dialogados",
    ],
    classroomPractice:
      "Desenvolve escuta empática, expressão emocional clara e diálogo respeitoso entre estudantes, professores e famílias em múltiplos formatos digitais e presenciais.",
    evidenceIndicator: "Qualidade da comunicação positiva e redução de conflitos interpessoais",
  },
  {
    number: 5,
    code: "CG 05",
    title: "Cultura Digital",
    shortTitle: "Cultura Digital & IA Ética",
    alignment: "direta",
    tracks: ["alunos", "educadores", "dinamicas"],
    accentHex: "#0B6E75",
    iconKey: "cpu",
    ecosystemTouchpoints: [
      "Módulo 02 · Higiene Digital e FOMO nas Redes",
      "App Minha Felicidade, Estúdio Educador IA & Sra. AlegrIA",
      "Privacidade LGPD Art. 14 & Sigilo k ≥ 5",
    ],
    classroomPractice:
      "Ensina uso consciente, crítico e saudável de telas e inteligência artificial, transformando o smartphone em ferramenta de autogestão e aprendizagem ativa.",
    evidenceIndicator: "Autonomia digital saudável e letramento ético em IA na escola",
  },
  {
    number: 6,
    code: "CG 06",
    title: "Trabalho e Projeto de Vida",
    shortTitle: "Projeto de Vida & Propósito",
    alignment: "direta",
    tracks: ["alunos", "educadores"],
    accentHex: "#8A5A00",
    iconKey: "compass",
    ecosystemTouchpoints: [
      "Módulo 04 · Forças de Caráter (VIA) & Flow",
      "Módulo 05 · Método WOOP (Planejamento Realista)",
      "Módulo 06 Educadores · Trabalho e Bem-Estar",
    ],
    classroomPractice:
      "Conecta as 24 Forças de Caráter (VIA) ao propósito pessoal, metas viáveis pelo método WOOP e vocação com sentido — tanto para adolescentes quanto para a carreira docente.",
    evidenceIndicator: "Plano pessoal WOOP + mapeamento de Forças VIA por estudante",
  },
  {
    number: 7,
    code: "CG 07",
    title: "Argumentação",
    shortTitle: "Argumentação & Direitos",
    alignment: "transversal",
    tracks: ["educadores", "alunos"],
    accentHex: "#D71765",
    iconKey: "scale",
    ecosystemTouchpoints: [
      "Módulo 05 Educadores · Direitos, Ética e Políticas Públicas",
      "Módulo 03 Educadores · Progresso Socioeconômico",
      "Base Científica NR-1 (+3.000 artigos)",
    ],
    classroomPractice:
      "Sustenta debates escolares sobre saúde mental, respeito, equidade e bem-estar coletivo a partir de dados científicos confiáveis e princípios de direitos humanos.",
    evidenceIndicator: "Debates e projetos estudantis fundamentados em ciência e ética",
  },
  {
    number: 8,
    code: "CG 08",
    title: "Autoconhecimento e Autocuidado",
    shortTitle: "Autoconhecimento & Autocuidado",
    alignment: "direta",
    tracks: ["alunos", "educadores", "dinamicas"],
    accentHex: "#2D7A18",
    iconKey: "heart",
    ecosystemTouchpoints: [
      "Módulos 01–05 · Sono, Movimento, Respiração e PERMA+V",
      "Módulo 01 Educadores · Florescimento Humano",
      "Diagnóstico PERMA+V & NR-1 Docente",
    ],
    classroomPractice:
      "Promove reconhecimento das emoções, prevenção à ansiedade e ao burnout, hábitos saudáveis de sono e autorregulação física e emocional para toda a comunidade.",
    evidenceIndicator: "Evolução nos indicadores PERMA+V (Emoções Positivas e Vitalidade)",
  },
  {
    number: 9,
    code: "CG 09",
    title: "Empatia e Cooperação",
    shortTitle: "Empatia & Cooperação",
    alignment: "direta",
    tracks: ["alunos", "educadores", "dinamicas"],
    accentHex: "#D71765",
    iconKey: "users",
    ecosystemTouchpoints: [
      "Roleta do Impacto Positivo (Família, Escola e Professores)",
      "Módulo 03 · Bondade, Gratidão e Pertencimento",
      "Módulo 04 Educadores · Educação Positiva",
    ],
    classroomPractice:
      "Transforma empatia em ação visível por meio de missões cooperativas, reconhecimento aos professores, dinâmicas de turma e celebração coletiva de conquistas.",
    evidenceIndicator: "Aumento de pertencimento escolar e ações cooperativas registradas",
  },
  {
    number: 10,
    code: "CG 10",
    title: "Responsabilidade e Cidadania",
    shortTitle: "Responsabilidade & Cidadania",
    alignment: "direta",
    tracks: ["alunos", "educadores", "dinamicas"],
    accentHex: "#0B6E75",
    iconKey: "globe",
    ecosystemTouchpoints: [
      "Módulo 02 Educadores · Sustentabilidade e Regeneração (ODS)",
      "Roleta do Impacto · Dimensão Sociedade & Ações Reais",
      "9 Dimensões da Felicidade Interna Bruta (FIB)",
    ],
    classroomPractice:
      "Mobiliza estudantes e educadores a tomar decisões éticas, inclusivas e sustentáveis, conectando o bem-estar individual a ações reais na escola e na comunidade.",
    evidenceIndicator: "Projetos de impacto social, ecológico e cidadania ativa da turma",
  },
] as const;

export function filterBnccCompetencies(track: BnccTrackFilter): BnccCompetencyItem[] {
  if (track === "todas") {
    return [...BNCC_10_COMPETENCIES];
  }
  return BNCC_10_COMPETENCIES.filter((item) => item.tracks.includes(track));
}

export interface BnccCoverageSummary {
  total: number;
  directCount: number;
  transversalCount: number;
}

export function getBnccCoverageSummary(): BnccCoverageSummary {
  const directCount = BNCC_10_COMPETENCIES.filter((item) => item.alignment === "direta").length;
  const transversalCount = BNCC_10_COMPETENCIES.filter(
    (item) => item.alignment === "transversal",
  ).length;
  return {
    total: BNCC_10_COMPETENCIES.length,
    directCount,
    transversalCount,
  };
}

// ============================================================================
// MATRIZ 4×4 DE INTELIGÊNCIA DE MENSURAÇÃO (MODELO VITALOS + ESTÚDIO IA)
// ============================================================================

export type MeasurementLensId = "eu" | "nos" | "liderancas" | "organizacao";
export type MeasurementInstrumentId = "fib" | "perma" | "nr1" | "via";

export interface MeasurementInstrument {
  id: MeasurementInstrumentId;
  shortName: string;
  fullName: string;
  accentHex: string;
  focus: string;
  appliedTo: string;
}

export const MEASUREMENT_4_INSTRUMENTS: readonly MeasurementInstrument[] = [
  {
    id: "fib",
    shortName: "FIB Escolar",
    fullName: "Felicidade Interna Bruta · 9 Dimensões",
    accentHex: "#0B6E75",
    focus: "Equilíbrio sistêmico entre bem-estar psicológico, uso do tempo, cultura, ecologia e comunidade.",
    appliedTo: "Visão holística de alunos, educadores e cultura da escola",
  },
  {
    id: "perma",
    shortName: "PERMA+V",
    fullName: "Modelo Científico de Florescimento (Seligman + Vitalidade)",
    accentHex: "#2D7A18",
    focus: "Emoções Positivas, Engajamento, Relacionamentos, Significado, Realização e Vitalidade física.",
    appliedTo: "Evolução emocional, pertencimento e engajamento das turmas",
  },
  {
    id: "nr1",
    shortName: "NR-1 GRO/PGR",
    fullName: "Gestão de Riscos Psicossociais no Trabalho Escolar",
    accentHex: "#D71765",
    focus: "Proteção docente, prevenção de burnout, sobrecarga, segurança psicológica e evidência legal MTE.",
    appliedTo: "Corpo docente, equipe pedagógica e colaboradores",
  },
  {
    id: "via",
    shortName: "Forças VIA",
    fullName: "Inventário Científico das 24 Forças de Caráter",
    accentHex: "#8A5A00",
    focus: "Mapeamento de virtudes e talentos reais para Projeto de Vida, protagonismo e clima colaborativo.",
    appliedTo: "Adolescentes, professores e desenvolvimento de lideranças",
  },
] as const;

export interface MeasurementLens {
  id: MeasurementLensId;
  order: string;
  title: string;
  subtitle: string;
  accentHex: string;
  instruments: readonly MeasurementInstrumentId[];
  whatIsMeasured: string;
  aiStudioAction: string;
  leadershipOutput: string;
}

export const MEASUREMENT_4_LENSES: readonly MeasurementLens[] = [
  {
    id: "eu",
    order: "01",
    title: "O Eu",
    subtitle: "Autoconhecimento, Vitalidade & Forças Individuais",
    accentHex: "#0B6E75",
    instruments: ["perma", "via", "fib"],
    whatIsMeasured:
      "Vitalidade, equilíbrio emocional, qualidade do sono, senso de eficácia e as 24 Forças de Caráter (VIA) de estudantes e docentes.",
    aiStudioAction:
      "Os Agentes do Estúdio IA recomendam micro-hábitos (Rewirements) e dinâmicas de 15 min ajustadas às dimensões mais sensíveis da turma.",
    leadershipOutput:
      "Mapa agregado (k ≥ 5) de vitalidade e engajamento sem nunca expor dados individuais.",
  },
  {
    id: "nos",
    order: "02",
    title: "O Nós",
    subtitle: "Vínculos, Pertencimento & Clima Relacional",
    accentHex: "#2D7A18",
    instruments: ["perma", "fib", "nr1"],
    whatIsMeasured:
      "Segurança psicológica em sala, qualidade das relações entre pares, cooperação, empatia e integração família-escola.",
    aiStudioAction:
      "O Agente Pedagógico cria roteiros de círculos de diálogo, ações da Roleta do Impacto e pontes afetivas com as famílias.",
    leadershipOutput:
      "Termômetro coletivo de clima escolar por série/turno com alertas preventivos éticos.",
  },
  {
    id: "liderancas",
    order: "03",
    title: "As Lideranças",
    subtitle: "Direção, Coordenação & Mentoria Docente",
    accentHex: "#8A5A00",
    instruments: ["nr1", "via", "perma"],
    whatIsMeasured:
      "Clareza de comunicação, reconhecimento positivo, suporte emocional à equipe e alinhamento pedagógico das lideranças.",
    aiStudioAction:
      "O Agente Guardião sintetiza pautas prontas para reuniões pedagógicas e rituais de cuidado com professores.",
    leadershipOutput:
      "Painel executivo de decisão para coordenação e mantenedora com recomendações priorizadas.",
  },
  {
    id: "organizacao",
    order: "04",
    title: "A Organização",
    subtitle: "Cultura Escolar, Governança BNCC & NR-1",
    accentHex: "#D71765",
    instruments: ["fib", "nr1", "perma", "via"],
    whatIsMeasured:
      "Coerência entre propósito institucional, rotina escolar, proteção psicossocial (NR-1 GRO/PGR) e impacto comunitário.",
    aiStudioAction:
      "O Agente Analista cruza longitudinalmente FIB, PERMA+V, NR-1 e VIA para compor o relatório executivo de evolução da escola.",
    leadershipOutput:
      "Dossiê institucional com lastro científico para famílias, conselho, BNCC e auditoria NR-1.",
  },
] as const;

export interface AiStudioAgentSpec {
  id: string;
  name: string;
  role: string;
  accentHex: string;
  capability: string;
  safeguard: string;
}

export const AI_STUDIO_AGENTS: readonly AiStudioAgentSpec[] = [
  {
    id: "agente-analista",
    name: "Agente Analista de Dados Escolar",
    role: "Leitura Científica 4×4 · Sigilo k ≥ 5",
    accentHex: "#0B6E75",
    capability:
      "Cruza os resultados agregados de FIB Escolar, PERMA+V, NR-1 e Forças VIA sob as 4 lentes (Eu, Nós, Lideranças e Organização) para apontar prioridades reais.",
    safeguard: "Atua exclusivamente em recortes agregados (k ≥ 5) sob a LGPD Art. 14.",
  },
  {
    id: "agente-pedagogico",
    name: "Agente Arquiteto Pedagógico BNCC",
    role: "Criação de Dinâmicas & Aulas em Minutos",
    accentHex: "#2D7A18",
    capability:
      "Transforma os indicadores da turma em roteiros práticos de 15 minutos, debates e projetos conectados às 10 Competências da BNCC sem sobrecarregar o professor.",
    safeguard: "Treinado exclusivamente na base científica do Instituto Felicidade para Todos.",
  },
  {
    id: "agente-guardiao-nr1",
    name: "Agente Guardião NR-1 & Clima Docente",
    role: "Proteção Psicossocial & Liderança",
    accentHex: "#D71765",
    capability:
      "Consulta +3.000 artigos de saúde ocupacional e educação positiva para sugerir planos preventivos alinhados à direção escolar e à NR-1 (GRO/PGR).",
    safeguard: "Zero diagnóstico clínico individual; foco em prevenção sistêmica e cultura saudável.",
  },
] as const;

export function getLensById(id: MeasurementLensId): MeasurementLens {
  return MEASUREMENT_4_LENSES.find((lens) => lens.id === id) ?? MEASUREMENT_4_LENSES[0];
}

// ============================================================================
// MOTOR PURO DE PARSE E INTERPOLAÇÃO PARA COUNT-UP EM PT-BR
// ============================================================================

export interface ParsedNumericMetric {
  raw: string;
  prefix: string;
  target: number;
  suffix: string;
  hasThousandsSeparator: boolean;
  decimals: number;
  animatable: boolean;
}

/**
 * Faz o parse determinístico de métricas PT-BR como "+11%", "~800.000", "270.034", "18 escolas", "111+ mil", "800+".
 */
export function parseNumericMetric(raw: string): ParsedNumericMetric {
  const match = raw.match(/^([^0-9]*)([0-9][0-9.,]*)(.*)$/);
  if (!match) {
    return {
      raw,
      prefix: "",
      target: 0,
      suffix: "",
      hasThousandsSeparator: false,
      decimals: 0,
      animatable: false,
    };
  }

  const [, prefix, numStr, suffix] = match;
  // Detecta padrão brasileiro: ponto como separador de milhar (ex.: 800.000 ou 270.034) e vírgula como decimal
  const isPtBrThousands = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(numStr);
  const hasCommaDecimal = numStr.includes(",");

  let normalized = numStr;
  let decimals = 0;

  if (isPtBrThousands) {
    normalized = numStr.replace(/\./g, "").replace(",", ".");
    if (hasCommaDecimal) {
      decimals = numStr.split(",")[1]?.length ?? 0;
    }
  } else if (hasCommaDecimal) {
    normalized = numStr.replace(",", ".");
    decimals = numStr.split(",")[1]?.length ?? 0;
  } else if (numStr.includes(".")) {
    decimals = numStr.split(".")[1]?.length ?? 0;
  }

  const target = Number.parseFloat(normalized);
  if (!Number.isFinite(target)) {
    return {
      raw,
      prefix: "",
      target: 0,
      suffix: "",
      hasThousandsSeparator: false,
      decimals: 0,
      animatable: false,
    };
  }

  return {
    raw,
    prefix,
    target,
    suffix,
    hasThousandsSeparator: isPtBrThousands,
    decimals,
    animatable: true,
  };
}

function formatPtBrNumber(value: number, hasThousandsSeparator: boolean, decimals: number): string {
  const fixed = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  const [intPart, decPart] = fixed.split(".");
  const formattedInt = hasThousandsSeparator
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    : intPart;
  if (decimals > 0 && decPart !== undefined) {
    return `${formattedInt},${decPart}`;
  }
  return formattedInt;
}

/**
 * Interpola a métrica formatada entre 0 e `target` com easing suave (`progress` em [0, 1]).
 */
export function interpolateMetricValue(parsed: ParsedNumericMetric, progress: number): string {
  if (!parsed.animatable) return parsed.raw;
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1) return parsed.raw;
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = parsed.target * eased;
  return `${parsed.prefix}${formatPtBrNumber(
    current,
    parsed.hasThousandsSeparator,
    parsed.decimals,
  )}${parsed.suffix}`;
}
