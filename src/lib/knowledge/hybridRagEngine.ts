/**
 * Motor de RAG Híbrida v3.0 (Facetada + Lexical BM25-like + Matriz de Intersecção de 35 Módulos)
 * & 6 Specialist Skills da AlegrIA
 *
 * Arquitetura isomórfica (roda no Express backend e no client React/Vitest/node:test sem DOM):
 * - Indexa exclusivamente o acervo auditado PAA v3.0:
 *   1. CANONICAL_EVIDENCE_RECORDS (Evidências N1–N3 + Benchmark B01–B07 + atualizações PAA-01..PAA-04)
 *   2. CURATED_TED_CATALOG (45 TED/TEDx Talks auditados N4 unificados com capas 16:9 e players reparados)
 *   3. YOUTH_MICRO_PRACTICES (36 micro-práticas PERMA+V de 1–10 min revisadas)
 *   4. DRIVER_DOMAINS_AUTHORIAL (6 domínios DRIVER em síntese autoral PT-BR, CC BY-NC-ND 4.0)
 *   5. TRANSFER_ACTIONS_A01_A08 (8 ações de transferência prática com fronteira causal)
 *   6. LEGAL_RIGHTS_ANCHORS (4 marcos jurídicos D01–D04, incl. PEC 19/2010 arquivada em 2014)
 *   7. INTERACTIVE_ARTICLES (8 laboratórios científicos interativos da Academia da Felicidade)
 *   8. PERMA_HUBS (6 hubs & 18 protocolos práticos da Arena PERMA+V)
 *   + MODULE_INTERSECTION_MATRIX (35 módulos `m1-1`..`m7-5` com boost contextual e travas PAA v3.0)
 */

import {
  CANONICAL_EVIDENCE_RECORDS,
  CAUSAL_LADDER_RULES,
  DRIVER_DOMAINS_AUTHORIAL,
  EVIDENCE_LEVEL_LABELS,
  KNOWLEDGE_GOVERNANCE_MANIFEST,
  LEGAL_RIGHTS_ANCHORS,
  TRANSFER_ACTIONS_A01_A08,
  type CanonicalEvidenceRecord,
  type DriverDomainSynthesis,
  type EcosystemPersona,
  type EvidenceLevel,
  type LegalNormRecord,
  type PermaPillar,
  type TransferActionRecord,
} from "./canonicalEvidenceRegistry.ts";
import { CURATED_TED_CATALOG, type CuratedTedTalk } from "./curatedTedCatalog.ts";
import { YOUTH_MICRO_PRACTICES, type YouthMicroPractice } from "./youthMicroPractices.ts";
import {
  INTERACTIVE_ARTICLES,
  type InteractiveScientificArticle,
} from "../youth-academy/interactiveArticlesData.ts";
import { PERMA_HUBS, type PermaHubConfig } from "../youth-academy/permaHubsData.ts";
import {
  MODULE_INTERSECTION_MATRIX,
  getModuleIntersection,
} from "./moduleIntersectionMatrix.ts";
import {
  WORLD_HAPPINESS_REPORTS,
  type WhReportEdition,
} from "./worldHappinessReportsData.ts";
import {
  ACADEMIC_OPEN_RESOURCES,
  TIER1_ACADEMIC_EXPANSION,
  type AcademicOpenResource,
} from "./tier1AcademicExpansion.ts";
import {
  SUPER_INTERSECTION_MATRIX,
  type MatrixIndicatorNode,
} from "./superIntersectionMatrixRag.ts";

export type SpecialistSkillId =
  | "citation_guard"
  | "perma_prescriber"
  | "ted_curator"
  | "driver_workplace"
  | "school_protocol"
  | "legal_ethics_guard"
  | "neuro_retrieval_coach"
  | "socratic_scaffolder"
  | "cognitive_load_balancer"
  | "spaced_metacognitive_transfer";

export interface SpecialistSkillDefinition {
  readonly id: SpecialistSkillId;
  readonly namePtBr: string;
  readonly roleSummaryPtBr: string;
  readonly guardrailRulePtBr: string;
  readonly triggerKeywords: readonly string[];
}

export const ALEGRIA_SPECIALIST_SKILLS: readonly SpecialistSkillDefinition[] = [
  {
    id: "citation_guard",
    namePtBr: "Guardião Científico & PAA v3.0",
    roleSummaryPtBr:
      "Valida nível de evidência (N1–N4), aplica atualizações críticas da literatura (Kahneman 2023, Kral/Davidson 2022, Brown 2013/2020, Yeager 2019, Credé 2017) e bloqueia neuromitos.",
    guardrailRulePtBr:
      "Nunca inventar DOI, autor ou percentual; sinalizar explicitamente atualizações metodológicas e jamais promover fontes rejeitadas (repository_105_articles.json).",
    triggerKeywords: [
      "evidencia",
      "estudo",
      "artigo",
      "pesquisa",
      "doi",
      "meta-analise",
      "ciencia",
      "cientifico",
      "kahneman",
      "killingsworth",
      "renda",
      "salario",
      "dinheiro",
      "75k",
      "holzel",
      "kral",
      "davidson",
      "massa cinzenta",
      "hipocampo",
      "mindfulness",
      "meditacao",
      "fredrickson",
      "3:1",
      "lyubomirsky",
      "50/40/10",
      "neuromito",
      "dopamina",
      "hemisferio",
      "vanderweele",
      "flourishing",
      "whr",
      "relatorio mundial",
      "finlandia",
      "grit",
      "garra",
      "crede",
      "duckworth",
      "growth mindset",
      "mentalidade de crescimento",
      "yeager",
      "psycap",
      "carr",
      "bratman",
      "aknin",
      "holt-lunstad",
    ],
  },
  {
    id: "perma_prescriber",
    namePtBr: "Prescritor Comportamental PERMA+V",
    roleSummaryPtBr:
      "Prescreve micro-práticas de 1 a 10 minutos ancoradas nos 6 pilares PERMA+V (Emoções Positivas, Engajamento, Relacionamentos, Significado, Realização e Vitalidade).",
    guardrailRulePtBr:
      "Entregar instruções concretas, seguras e de escopo educacional (sem prometer cura clínica ou substituir psicoterapia/atendimento médico).",
    triggerKeywords: [
      "pratica",
      "micro-pratica",
      "micropratica",
      "exercicio",
      "habito",
      "rotina",
      "perma",
      "gratidao",
      "respiracao",
      "ansiedade",
      "estresse",
      "foco",
      "flow",
      "sono",
      "vitalidade",
      "savoring",
      "woop",
      "rewirement",
      "jovem",
      "jovens",
      "adolescente",
      "40 dias",
      "florescer",
      "bem-estar",
    ],
  },
  {
    id: "ted_curator",
    namePtBr: "Curador de TED Talks (N4)",
    roleSummaryPtBr:
      "Seleciona palestras auditadas do acervo de 45 TED Talks com link oficial PT-BR, tese central, pergunta reflexiva e eventual ressalva PAA.",
    guardrailRulePtBr:
      "Classificar TED Talks como Nível N4 (divulgação científica curada) e anexar obrigatoriamente ressalvas PAA em TED-006 (Jill Bolte Taylor), TED-012 (Daniel Kahneman) e TED-044 (Shawn Achor).",
    triggerKeywords: [
      "ted",
      "ted talk",
      "palestra",
      "video",
      "videolab",
      "assistir",
      "speaker",
      "palestrante",
      "seligman",
      "csikszentmihalyi",
      "waldinger",
      "kelly mcgonigal",
      "shawn achor",
      "jill bolte",
      "brene brown",
      "dan gilbert",
      "laurie santos",
      "matthieu ricard",
      "robert waldinger",
    ],
  },
  {
    id: "driver_workplace",
    namePtBr: "Especialista em Trabalho, DRIVER & NR-1",
    roleSummaryPtBr:
      "Aplica sínteses autorais dos 6 domínios DRIVER, ações A01–A08 e evidências de gestão de riscos psicossociais (NR-1, Burnout CID-11, Semana de 4 Dias, Liderança).",
    guardrailRulePtBr:
      "Respeitar CC BY-NC-ND 4.0 (zero cópia literal do Playbook; síntese autoral + citação) e separar Execução, Mudança Observada, Efeito Atribuído e Simulação P&L.",
    triggerKeywords: [
      "driver",
      "nr-1",
      "nr1",
      "trabalho",
      "empresa",
      "organizacional",
      "corporativo",
      "lideranca",
      "gestor",
      "burnout",
      "psicossocial",
      "semana de 4 dias",
      "4 dias",
      "produtividade",
      "rh",
      "equipe",
      "time",
      "seguranca psicologica",
      "playbook",
      "indeed",
      "oxford",
      "roi",
      "p&l",
      "fleming",
      "bellet",
      "fan",
      "schor",
      "ferreira",
      "a01",
      "a02",
      "a03",
      "a04",
      "a05",
      "a06",
      "a07",
      "a08",
    ],
  },
  {
    id: "school_protocol",
    namePtBr: "Especialista em Educação Positiva & LGPD Escolar",
    roleSummaryPtBr:
      "Orienta gestores, docentes e famílias sobre Educação Positiva, competências CASEL, MindUP, Forças VIA, consentimento parental LGPD Art. 14 e relatórios agregados.",
    guardrailRulePtBr:
      "Enfatizar LGPD Art. 14 para menores de idade e supressão de privacidade em painéis escolares (zero exposição individual de saúde emocional de estudantes).",
    triggerKeywords: [
      "escola",
      "escolas",
      "escolar",
      "docente",
      "professor",
      "professora",
      "aluno",
      "estudante",
      "turma",
      "sala de aula",
      "familia",
      "pais",
      "lgpd",
      "art. 14",
      "art 14",
      "casel",
      "cipriano",
      "durlak",
      "mindup",
      "schonert",
      "geelong",
      "educacao positiva",
      "via",
      "dweck",
    ],
  },
  {
    id: "legal_ethics_guard",
    namePtBr: "Guardião Jurídico, Direitos Humanos & Ética",
    roleSummaryPtBr:
      "Garante rigor sobre marcos legais (ONU 65/309, DUDH Arts. 23–24, doutrina STF/STJ e arquivamento da PEC 19/2010 em 2014), independência de Yale e limites éticos.",
    guardrailRulePtBr:
      "TRAVA OBRIGATÓRIA: declarar sempre que a PEC 19/2010 foi ARQUIVADA em 2014 (nunca aprovada); distinguir soft law/doutrina de obrigação legal; declarar independência de Yale.",
    triggerKeywords: [
      "pec",
      "pec 19",
      "19/2010",
      "constituicao",
      "constitucional",
      "direito",
      "direitos humanos",
      "lei",
      "juridico",
      "stf",
      "stj",
      "tribunal",
      "jurisprudencia",
      "onu",
      "65/309",
      "dudh",
      "declaracao universal",
      "butao",
      "fib",
      "wellbeing budget",
      "yale",
      "etica",
      "licenca",
      "d01",
      "d02",
      "d03",
      "d04",
    ],
  },
  {
    id: "neuro_retrieval_coach",
    namePtBr: "Coach de Recuperação Ativa (Testing Effect)",
    roleSummaryPtBr:
      "Aplica Prática de Recuperação Ativa (Roediger & Karpicke, 2006; Dunlosky et al., 2013): faz o estudante evocar o conceito antes de entregar a síntese pronta, fortalecendo memória de longo prazo.",
    guardrailRulePtBr:
      "Quando o usuário pedir revisão, teste ou simulado sem consulta, formular 1 pergunta diagnóstica clara ancorada na RAG do módulo e entregar feedback elaborativo com citação N1–N3 somente após a tentativa.",
    triggerKeywords: [
      "me teste",
      "testar",
      "recuperacao ativa",
      "retrieval",
      "quiz",
      "revisar",
      "revisao",
      "flashcard",
      "memorizar",
      "sem consulta",
      "avaliar meu aprendizado",
      "prova",
    ],
  },
  {
    id: "socratic_scaffolder",
    namePtBr: "Mentor Socrático & Interrogação Elaborativa",
    roleSummaryPtBr:
      "Conduz o aprendiz por Interrogação Elaborativa (Dunlosky et al., 2013) com perguntas graduais sobre mecanismos causais, limites metodológicos e aplicação concreta.",
    guardrailRulePtBr:
      "Evitar monólogos passivos no modo socrático: usar no máximo 1–2 perguntas disparadoras por turno conectadas às evidências auditadas da RAG.",
    triggerKeywords: [
      "socratico",
      "modo socratico",
      "por que funciona",
      "mecanismo",
      "me guie",
      "debate",
      "contra-argumento",
      "refletir",
      "pensar junto",
      "interrogacao elaborativa",
    ],
  },
  {
    id: "cognitive_load_balancer",
    namePtBr: "Balanceador de Carga Cognitiva & Codificação Dual",
    roleSummaryPtBr:
      "Aplica Teoria da Carga Cognitiva (Sweller) e Codificação Dual (Mayer/Paivio): divide temas complexos em até 3 ideias-âncora (chunking) combinando prosa clara e tabela/cartão visual.",
    guardrailRulePtBr:
      "Nunca sobrecarregar o estudante com blocos densos sem estrutura; limitar sínteses iniciais a 3 pilares claros e oferecer aprofundamento sob demanda.",
    triggerKeywords: [
      "resumo",
      "simplifique",
      "nao entendi",
      "confuso",
      "tabela",
      "comparar",
      "diferenca",
      "passo a passo",
      "mapa mental",
      "carga cognitiva",
      "codificacao dual",
    ],
  },
  {
    id: "spaced_metacognitive_transfer",
    namePtBr: "Estrategista de Espaçamento, Intercalação & Transferência",
    roleSummaryPtBr:
      "Aplica Prática Distribuída (Cepeda et al., 2006), Intercalação entre Eixos (Rohrer, 2012) e checagem metacognitiva de confiança para consolidar transferência no mundo real.",
    guardrailRulePtBr:
      "Conectar o conceito atual a 1 conceito correlato de outro Eixo, sugerir 1 micro-prática de 2–5 min e fechar com checagem metacognitiva (escala 1–5 de domínio).",
    triggerKeywords: [
      "intercalacao",
      "espacamento",
      "repeticao espacada",
      "sm-2",
      "metacognicao",
      "transferencia",
      "aplicar na pratica",
      "plano de estudo",
      "como estudar",
      "neuroaprendizagem",
      "ciencia da aprendizagem",
      "conectar eixos",
    ],
  },
];

export type KnowledgeItemKind =
  | "evidence"
  | "ted"
  | "practice"
  | "driver"
  | "action"
  | "legal"
  | "article"
  | "perma_hub"
  | "whr_edition"
  | "academic_resource"
  | "super_matrix";

export interface KnowledgeSearchResult {
  readonly id: string;
  readonly code: string;
  readonly kind: KnowledgeItemKind;
  readonly title: string;
  readonly subtitle: string;
  readonly summaryPtBr: string;
  readonly citation: string;
  readonly evidenceLevel: EvidenceLevel;
  readonly axisNumbers: readonly number[];
  readonly permaPillars: readonly PermaPillar[];
  readonly officialUrl?: string;
  readonly embedUrlPtBr?: string;
  readonly paaCautionNote?: string;
  readonly licensePolicy?: string;
  readonly score: number;
}

export interface KnowledgeSearchParams {
  query?: string;
  axisNumber?: number;
  moduleId?: string;
  permaPillar?: PermaPillar;
  persona?: EcosystemPersona;
  kind?: "all" | KnowledgeItemKind;
  evidenceLevel?: EvidenceLevel;
  limit?: number;
}

export interface GroundedRagContext {
  readonly query: string;
  readonly inferredAxisNumber?: number;
  readonly inferredModuleId?: string;
  readonly activeSkills: readonly SpecialistSkillId[];
  readonly skillDefinitions: readonly SpecialistSkillDefinition[];
  readonly matches: readonly KnowledgeSearchResult[];
  readonly mandatoryPaaNotes: readonly string[];
  readonly citations: readonly string[];
  readonly promptContextBlock: string;
}

interface IndexedDocument {
  readonly item: Omit<KnowledgeSearchResult, "score">;
  readonly personas: readonly EcosystemPersona[];
  readonly titleNorm: string;
  readonly bodyNorm: string;
  readonly codeNorm: string;
  readonly tokenWeights: Map<string, number>;
}

const PT_STOPWORDS = new Set([
  "a",
  "ao",
  "aos",
  "as",
  "com",
  "como",
  "da",
  "das",
  "de",
  "do",
  "dos",
  "e",
  "em",
  "entre",
  "essa",
  "esse",
  "esta",
  "este",
  "eu",
  "foi",
  "ha",
  "isso",
  "mais",
  "mas",
  "me",
  "na",
  "nao",
  "nas",
  "no",
  "nos",
  "o",
  "os",
  "ou",
  "para",
  "pela",
  "pelo",
  "por",
  "qual",
  "quais",
  "que",
  "se",
  "sem",
  "ser",
  "seu",
  "sua",
  "sobre",
  "tem",
  "um",
  "uma",
  "voce",
]);

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text: string): string[] {
  const norm = normalizeText(text);
  const rawTokens = norm.match(/[a-z0-9]+(?:[/:.-][a-z0-9]+)*/g) ?? [];
  const tokens: string[] = [];
  for (const tok of rawTokens) {
    if (tok.length < 2) continue;
    if (PT_STOPWORDS.has(tok)) continue;
    tokens.push(tok);
    // Also index hyphen/slash sub-parts so "19/2010" matches "19" and "2010", "nr-1" matches "nr" and "nr1"
    if (tok.includes("-") || tok.includes("/") || tok.includes(":")) {
      const compact = tok.replace(/[-/:.]/g, "");
      if (compact.length >= 2 && compact !== tok) tokens.push(compact);
      for (const part of tok.split(/[-/:.]+/)) {
        if (part.length >= 2 && !PT_STOPWORDS.has(part)) {
          tokens.push(part);
        }
      }
    }
  }
  return tokens;
}

function buildTokenWeights(fields: Array<{ text: string; weight: number }>): Map<string, number> {
  const weights = new Map<string, number>();
  for (const field of fields) {
    const tokens = tokenize(field.text);
    for (const token of tokens) {
      const prev = weights.get(token) ?? 0;
      weights.set(token, Math.min(prev + field.weight, field.weight * 3));
    }
  }
  return weights;
}

function toIndexedEvidence(record: CanonicalEvidenceRecord): IndexedDocument {
  const citation = `${record.authors} (${record.year})`;
  const title = record.title;
  const subtitle = `${record.code} · ${record.venue} · ${record.evidenceLevel}`;
  const summaryPtBr = `${record.findingPtBr} ${record.usageAndLimitPtBr}`;
  return {
    item: {
      id: record.id,
      code: record.code,
      kind: "evidence",
      title,
      subtitle,
      summaryPtBr,
      citation,
      evidenceLevel: record.evidenceLevel,
      axisNumbers: record.axisNumbers,
      permaPillars: record.permaPillars,
      officialUrl: record.officialUrl,
      paaCautionNote: record.paaCautionNote,
      licensePolicy: record.licensePolicy,
    },
    personas: record.personas,
    titleNorm: normalizeText(`${record.code} ${title} ${record.authors}`),
    bodyNorm: normalizeText(
      `${summaryPtBr} ${record.paaCautionNote ?? ""} ${record.keywords.join(" ")} ${record.venue} ${record.year}`,
    ),
    codeNorm: normalizeText(record.code),
    tokenWeights: buildTokenWeights([
      { text: `${record.code} ${record.authors} ${record.year}`, weight: 4.0 },
      { text: title, weight: 3.2 },
      { text: record.keywords.join(" "), weight: 3.0 },
      { text: record.paaCautionNote ?? "", weight: 2.5 },
      { text: `${record.findingPtBr} ${record.usageAndLimitPtBr} ${record.venue}`, weight: 1.5 },
    ]),
  };
}

function toIndexedTed(talk: CuratedTedTalk): IndexedDocument {
  const citation = `${talk.speaker} (TED, ${talk.year})`;
  return {
    item: {
      id: talk.id,
      code: talk.id,
      kind: "ted",
      title: `${talk.titlePtBr} — ${talk.speaker}`,
      subtitle: `${talk.id} · Lote ${talk.batch} (${talk.batchTheme}) · ${talk.primaryOds} · N4`,
      summaryPtBr: `${talk.centralThesisPtBr} Pergunta reflexiva: ${talk.reflectionPromptPtBr}`,
      citation,
      evidenceLevel: talk.evidenceLevel,
      axisNumbers: talk.axisNumbers,
      permaPillars: talk.permaPillars,
      officialUrl: talk.directUrl,
      embedUrlPtBr: talk.embedUrlPtBr,
      paaCautionNote: talk.paaCautionNote,
      licensePolicy: "open-metadata-authorial-synthesis",
    },
    personas: ["estudante", "docente", "gestor", "familia", "empresa", "geral"],
    titleNorm: normalizeText(`${talk.id} ${talk.titlePtBr} ${talk.originalTitle} ${talk.speaker}`),
    bodyNorm: normalizeText(
      `ted talk palestra video ${talk.batchTheme} ${talk.fibDomain} ${talk.primaryOds} ${talk.centralThesisPtBr} ${talk.paaCautionNote ?? ""}`,
    ),
    codeNorm: normalizeText(talk.id),
    tokenWeights: buildTokenWeights([
      { text: `${talk.id} ${talk.speaker} ${talk.year} ted talk palestra`, weight: 3.6 },
      { text: `${talk.titlePtBr} ${talk.originalTitle}`, weight: 3.2 },
      { text: `${talk.batchTheme} ${talk.fibDomain} ${talk.primaryOds}`, weight: 2.4 },
      { text: `${talk.centralThesisPtBr} ${talk.reflectionPromptPtBr} ${talk.paaCautionNote ?? ""}`, weight: 1.6 },
    ]),
  };
}

function toIndexedPractice(practice: YouthMicroPractice): IndexedDocument {
  return {
    item: {
      id: practice.id,
      code: practice.id.toUpperCase(),
      kind: "practice",
      title: `${practice.title} (${practice.durationLabel})`,
      subtitle: `Pilar ${practice.pillar} · ${practice.pillarMetaphor} · Micro-prática PERMA+V`,
      summaryPtBr: practice.instructionPtBr,
      citation: practice.evidenceAnchor,
      evidenceLevel: "N4",
      axisNumbers: practice.axisNumbers,
      permaPillars: [practice.pillar],
      paaCautionNote: practice.paaNote,
      licensePolicy: "institutional-authorial",
    },
    personas: practice.personas,
    titleNorm: normalizeText(`${practice.id} ${practice.title} ${practice.pillarMetaphor}`),
    bodyNorm: normalizeText(
      `pratica micropratica habito perma+v ${practice.instructionPtBr} ${practice.evidenceAnchor} ${practice.paaNote ?? ""}`,
    ),
    codeNorm: normalizeText(practice.id),
    tokenWeights: buildTokenWeights([
      { text: `${practice.title} ${practice.pillarMetaphor}`, weight: 3.4 },
      { text: `pratica micropratica exercicio habito rotina perma ${practice.pillar}`, weight: 2.2 },
      { text: `${practice.instructionPtBr} ${practice.evidenceAnchor} ${practice.paaNote ?? ""}`, weight: 1.8 },
    ]),
  };
}

function toIndexedDriver(domain: DriverDomainSynthesis): IndexedDocument {
  return {
    item: {
      id: domain.id,
      code: domain.code,
      kind: "driver",
      title: `DRIVER · ${domain.namePtBr} (${domain.originalDomainEn})`,
      subtitle: `${domain.code} · Síntese Autoral PT-BR · Ponte NR-1 · CC BY-NC-ND 4.0`,
      summaryPtBr: `${domain.authorialSummaryPtBr} Ponte NR-1: ${domain.nr1BridgePtBr} Sub-drivers: ${domain.subDriversPtBr.join(", ")}.`,
      citation: domain.citation,
      evidenceLevel: "N2",
      axisNumbers: domain.axisNumbers,
      permaPillars: domain.permaPillars,
      officialUrl: domain.officialUrl,
      paaCautionNote:
        "Licença CC BY-NC-ND 4.0 (Oxford / WWM): síntese 100% autoral em PT-BR sem cópia literal do Playbook original.",
      licensePolicy: domain.licensePolicy,
    },
    personas: ["empresa", "gestor", "docente"],
    titleNorm: normalizeText(`${domain.code} driver ${domain.namePtBr} ${domain.originalDomainEn}`),
    bodyNorm: normalizeText(
      `nr-1 nr1 trabalho organizacional playbook oxford indeed ${domain.subDriversPtBr.join(" ")} ${domain.authorialSummaryPtBr} ${domain.nr1BridgePtBr}`,
    ),
    codeNorm: normalizeText(domain.code),
    tokenWeights: buildTokenWeights([
      { text: `driver ${domain.code} ${domain.namePtBr} ${domain.originalDomainEn}`, weight: 4.0 },
      { text: `nr-1 nr1 trabalho empresa organizacional psicossocial`, weight: 2.8 },
      { text: domain.subDriversPtBr.join(" "), weight: 2.6 },
      { text: `${domain.authorialSummaryPtBr} ${domain.nr1BridgePtBr}`, weight: 1.8 },
    ]),
  };
}

function toIndexedAction(action: TransferActionRecord): IndexedDocument {
  return {
    item: {
      id: action.id,
      code: action.code,
      kind: "action",
      title: `${action.code} · ${action.titlePtBr}`,
      subtitle: `${action.quadrant} · Protocolo de Transferência Prática`,
      summaryPtBr: `Como testar: ${action.howToTestPtBr} Acompanhar: ${action.whatToTrackPtBr} Limite causal: ${action.causalBoundaryPtBr}`,
      citation: `VitalOS / Ação ${action.code} (Fontes: ${action.sourceCodes.join(", ")})`,
      evidenceLevel: "N2",
      axisNumbers: action.axisNumbers,
      permaPillars: action.permaPillars,
      paaCautionNote: action.causalBoundaryPtBr,
      licensePolicy: "institutional-authorial",
    },
    personas: action.audience,
    titleNorm: normalizeText(`${action.code} ${action.titlePtBr} ${action.quadrant}`),
    bodyNorm: normalizeText(
      `${action.howToTestPtBr} ${action.whatToTrackPtBr} ${action.causalBoundaryPtBr} ${action.sourceCodes.join(" ")}`,
    ),
    codeNorm: normalizeText(action.code),
    tokenWeights: buildTokenWeights([
      { text: `${action.code} ${action.titlePtBr}`, weight: 3.8 },
      { text: `${action.quadrant} ${action.sourceCodes.join(" ")}`, weight: 2.4 },
      { text: `${action.howToTestPtBr} ${action.whatToTrackPtBr} ${action.causalBoundaryPtBr}`, weight: 1.7 },
    ]),
  };
}

function toIndexedLegal(norm: LegalNormRecord): IndexedDocument {
  return {
    item: {
      id: norm.id,
      code: norm.code,
      kind: "legal",
      title: norm.titlePtBr,
      subtitle: `${norm.code} · ${norm.instrumentType} (${norm.year})`,
      summaryPtBr: norm.summaryPtBr,
      citation: `${norm.code} — ${norm.instrumentType} (${norm.year})`,
      evidenceLevel: "N2",
      axisNumbers: norm.axisNumbers,
      permaPillars: ["M", "R"],
      officialUrl: norm.officialUrl,
      paaCautionNote: norm.mandatoryPaaRulePtBr,
      licensePolicy: "public-domain",
    },
    personas: ["geral", "gestor", "empresa", "docente", "estudante"],
    titleNorm: normalizeText(`${norm.code} ${norm.titlePtBr} ${norm.instrumentType}`),
    bodyNorm: normalizeText(`${norm.summaryPtBr} ${norm.mandatoryPaaRulePtBr} ${norm.year}`),
    codeNorm: normalizeText(norm.code),
    tokenWeights: buildTokenWeights([
      { text: `${norm.code} ${norm.titlePtBr} ${norm.year}`, weight: 4.2 },
      { text: `${norm.instrumentType} direito constituicao lei juridico`, weight: 2.6 },
      { text: `${norm.summaryPtBr} ${norm.mandatoryPaaRulePtBr}`, weight: 2.2 },
    ]),
  };
}

function toIndexedArticle(
  article: InteractiveScientificArticle,
  index: number,
): IndexedDocument {
  const code = `ART-0${index + 1}`;
  const linkedAxes = Array.from(
    new Set(
      MODULE_INTERSECTION_MATRIX.filter((m) => m.featuredArticleId === article.id).map(
        (m) => m.axisNumber,
      ),
    ),
  ).sort((a, b) => a - b);
  const axisNumbers = linkedAxes.length > 0 ? linkedAxes : [1, 4, 7];
  const mappedLevel: EvidenceLevel =
    article.evidenceLevel === "Alto"
      ? "N1"
      : article.evidenceLevel === "Moderado"
        ? "N2"
        : "N3";
  const doiUrl = article.doiOrRef.startsWith("10.")
    ? `https://doi.org/${article.doiOrRef}`
    : undefined;

  return {
    item: {
      id: article.id,
      code,
      kind: "article",
      title: article.title,
      subtitle: `${code} · ${article.academyLabBadge} · ${article.journal} (${article.year})`,
      summaryPtBr: `${article.narrativeIntro} Síntese: ${article.keyTakeaways.join(" ")}`,
      citation: `${article.authors} — ${article.journal} (${article.doiOrRef})`,
      evidenceLevel: mappedLevel,
      axisNumbers,
      permaPillars: [article.permaPillar],
      officialUrl: doiUrl,
      paaCautionNote: article.paaNuance,
      licensePolicy: "institutional-authorial",
    },
    personas: ["estudante", "docente", "gestor", "familia", "empresa", "geral"],
    titleNorm: normalizeText(`${code} ${article.id} ${article.title} ${article.academyLabBadge}`),
    bodyNorm: normalizeText(
      `artigo interativo experimento laboratorio simulacao ${article.subtitle} ${article.authors} ${article.narrativeIntro} ${article.keyTakeaways.join(" ")} ${article.paaNuance}`,
    ),
    codeNorm: normalizeText(code),
    tokenWeights: buildTokenWeights([
      { text: `${code} ${article.academyLabBadge} ${article.title}`, weight: 3.8 },
      { text: `${article.authors} ${article.journal} ${article.year}`, weight: 3.0 },
      { text: `artigo interativo experimento simulacao ${article.permaPillar}`, weight: 2.2 },
      { text: `${article.narrativeIntro} ${article.keyTakeaways.join(" ")} ${article.paaNuance}`, weight: 1.7 },
    ]),
  };
}

function toIndexedPermaHub(hub: PermaHubConfig): IndexedDocument {
  const code = `PERMA-${hub.pillar}`;
  const linkedAxes = Array.from(
    new Set(
      MODULE_INTERSECTION_MATRIX.filter(
        (m) => m.primaryPillar === hub.pillar || m.secondaryPillars.includes(hub.pillar),
      ).map((m) => m.axisNumber),
    ),
  ).sort((a, b) => a - b);
  const axisNumbers = linkedAxes.length > 0 ? linkedAxes : [1, 2, 3, 4, 5, 6, 7];
  const toolSummary = hub.tools.map((t) => `${t.title} (${t.durationLabel})`).join("; ");

  return {
    item: {
      id: `perma-hub-${hub.pillar.toLowerCase()}`,
      code,
      kind: "perma_hub",
      title: `Arena PERMA+V · Pilar ${hub.letter}: ${hub.title}`,
      subtitle: `${code} · ${hub.tools.length} micro-protocolos interativos · ${hub.subtitle}`,
      summaryPtBr: `${hub.narrativeHook} Protocolos: ${toolSummary}.`,
      citation: hub.citation,
      evidenceLevel: "N2",
      axisNumbers,
      permaPillars: [hub.pillar],
      paaCautionNote: hub.nuancePaa,
      licensePolicy: "institutional-authorial",
    },
    personas: ["estudante", "docente", "gestor", "familia", "empresa", "geral"],
    titleNorm: normalizeText(`${code} perma ${hub.title} ${hub.subtitle}`),
    bodyNorm: normalizeText(
      `arena perma+v pilar protocolo exercicio ${hub.narrativeHook} ${hub.nuancePaa} ${toolSummary} ${hub.citation}`,
    ),
    codeNorm: normalizeText(code),
    tokenWeights: buildTokenWeights([
      { text: `${code} perma ${hub.title}`, weight: 3.8 },
      { text: toolSummary, weight: 2.8 },
      { text: `${hub.subtitle} ${hub.narrativeHook} ${hub.nuancePaa}`, weight: 1.8 },
    ]),
  };
}

function toIndexedWhrEdition(edition: WhReportEdition): IndexedDocument {
  const citation = `${edition.editors} (${edition.year}). World Happiness Report ${edition.year}. ${edition.publisher}.`;
  return {
    item: {
      id: edition.id,
      code: edition.code,
      kind: "whr_edition",
      title: `World Happiness Report ${edition.year} (${edition.editionNumber}ª Ed.) — ${edition.themeTitlePtBr}`,
      subtitle: `${edition.code} · #1 ${edition.rank1Country} (${edition.rank1Score.toFixed(2)}) · Brasil #${edition.brazilRank} (${edition.brazilScore.toFixed(2)}) · ${edition.countriesEvaluated} países`,
      summaryPtBr: `${edition.executiveSummaryPtBr} Achados centrais: ${edition.keyFindings.join(" ")} Implicação prática: ${edition.policyImplicationPtBr}`,
      citation,
      evidenceLevel: "N1",
      axisNumbers: edition.relatedAxes,
      permaPillars: edition.permaPillars,
      officialUrl: edition.officialEditionUrl,
      paaCautionNote: edition.paaMethodologicalNote,
      licensePolicy: "public-report-authorial-synthesis",
    },
    personas: ["estudante", "docente", "gestor", "familia", "empresa", "geral"],
    titleNorm: normalizeText(
      `${edition.code} whr ${edition.year} relatorio mundial felicidade ${edition.themeTitlePtBr} ${edition.officialThemeEn}`,
    ),
    bodyNorm: normalizeText(
      `world happiness report relatorio mundial da felicidade ${edition.year} ${edition.rank1Country} brasil ${edition.brazilRank} ${edition.executiveSummaryPtBr} ${edition.keyFindings.join(" ")} ${edition.specialChaptersPtBr.join(" ")} ${edition.keywords.join(" ")}`,
    ),
    codeNorm: normalizeText(edition.code),
    tokenWeights: buildTokenWeights([
      {
        text: `${edition.code} whr ${edition.year} relatorio mundial felicidade world happiness report`,
        weight: 4.2,
      },
      { text: `${edition.themeTitlePtBr} ${edition.officialThemeEn}`, weight: 3.4 },
      { text: `${edition.rank1Country} brasil ${edition.keywords.join(" ")}`, weight: 3.0 },
      {
        text: `${edition.executiveSummaryPtBr} ${edition.keyFindings.join(" ")} ${edition.specialChaptersPtBr.join(" ")} ${edition.paaMethodologicalNote}`,
        weight: 1.8,
      },
    ]),
  };
}

function toIndexedAcademicResource(resource: AcademicOpenResource): IndexedDocument {
  const citation = `${resource.institution} — ${resource.titlePtBr}.`;
  return {
    item: {
      id: resource.id,
      code: resource.code,
      kind: "academic_resource",
      title: resource.titlePtBr,
      subtitle: `${resource.code} · ${resource.institution} · Recurso Acadêmico Aberto (N4)`,
      summaryPtBr: `${resource.summaryPtBr} ${resource.learningBridgePtBr}`,
      citation,
      evidenceLevel: "N4",
      axisNumbers: resource.axisNumbers,
      permaPillars: resource.permaPillars,
      officialUrl: resource.officialUrl,
      licensePolicy: "open-metadata-authorial-synthesis",
    },
    personas: resource.personas,
    titleNorm: normalizeText(`${resource.code} ${resource.titlePtBr} ${resource.institution}`),
    bodyNorm: normalizeText(
      `${resource.summaryPtBr} ${resource.learningBridgePtBr} ${resource.keywords.join(" ")}`,
    ),
    codeNorm: normalizeText(resource.code),
    tokenWeights: buildTokenWeights([
      { text: `${resource.code} ${resource.titlePtBr} ${resource.institution}`, weight: 3.6 },
      { text: resource.keywords.join(" "), weight: 2.8 },
      { text: `${resource.summaryPtBr} ${resource.learningBridgePtBr}`, weight: 1.8 },
    ]),
  };
}

function toIndexedSuperMatrixNode(node: MatrixIndicatorNode): IndexedDocument {
  const fraco = node.tiers.fraco;
  const bom = node.tiers.bom;
  const citation = `${node.instrumentShortLabel} · Evidências ${fraco.evidenceCodes.join(", ")}`;
  const summaryPtBr = `${node.plainExplanationPtBr} Intersecção: ${node.crosswalkSummaryPtBr} Nível Fraco: ${fraco.layer1MicroPractice.titlePtBr} + ${fraco.layer4CollectiveNr1Driver.collectiveInterventionPtBr} Nível Bom: ${bom.layer1MicroPractice.titlePtBr}.`;
  return {
    item: {
      id: `matrix_${node.id}`,
      code: node.code,
      kind: "super_matrix",
      title: `Super Matriz (${node.instrumentShortLabel}) · ${node.indicatorNamePtBr}`,
      subtitle: `${node.code} · ${node.domainGroupPtBr} · 4 Faixas (Fraco, Médio, Bom, Muito Bom)`,
      summaryPtBr,
      citation,
      evidenceLevel: "N1",
      axisNumbers: [1, 2, 3, 4, 5, 6, 7],
      permaPillars: ["P", "E", "R", "M", "A", "V"],
      paaCautionNote: fraco.safetyGuardrailPtBr,
      licensePolicy: "institutional-authorial",
    },
    personas: ["estudante", "docente", "gestor", "familia", "empresa", "geral"],
    titleNorm: normalizeText(
      `${node.code} ${node.instrumentShortLabel} ${node.indicatorNamePtBr} ${node.domainGroupPtBr}`,
    ),
    bodyNorm: normalizeText(
      `matriz interseccao nr1 copsoq fib fib-t via perma driver 4 faixas fraco medio bom muito bom ${node.plainExplanationPtBr} ${node.crosswalkSummaryPtBr} ${fraco.diagnosticNarrativePtBr} ${fraco.layer4CollectiveNr1Driver.collectiveInterventionPtBr} ${fraco.viaCatalystStrength}`,
    ),
    codeNorm: normalizeText(node.code),
    tokenWeights: buildTokenWeights([
      { text: `${node.code} ${node.instrumentShortLabel} ${node.indicatorNamePtBr}`, weight: 4.0 },
      { text: `${node.domainGroupPtBr} ${node.crosswalkSummaryPtBr}`, weight: 3.0 },
      { text: `${node.plainExplanationPtBr} ${fraco.layer1MicroPractice.titlePtBr} ${fraco.viaCatalystStrength}`, weight: 2.0 },
      { text: fraco.layer4CollectiveNr1Driver.collectiveInterventionPtBr, weight: 1.8 },
    ]),
  };
}

const INDEXED_CORPUS: readonly IndexedDocument[] = [
  ...CANONICAL_EVIDENCE_RECORDS.map(toIndexedEvidence),
  ...TIER1_ACADEMIC_EXPANSION.map(toIndexedEvidence),
  ...CURATED_TED_CATALOG.map(toIndexedTed),
  ...YOUTH_MICRO_PRACTICES.map(toIndexedPractice),
  ...DRIVER_DOMAINS_AUTHORIAL.map(toIndexedDriver),
  ...TRANSFER_ACTIONS_A01_A08.map(toIndexedAction),
  ...LEGAL_RIGHTS_ANCHORS.map(toIndexedLegal),
  ...INTERACTIVE_ARTICLES.map(toIndexedArticle),
  ...PERMA_HUBS.map(toIndexedPermaHub),
  ...WORLD_HAPPINESS_REPORTS.map(toIndexedWhrEdition),
  ...ACADEMIC_OPEN_RESOURCES.map(toIndexedAcademicResource),
  ...SUPER_INTERSECTION_MATRIX.map(toIndexedSuperMatrixNode),
];

export function extractAxisNumberFromPath(pathname?: string): number | undefined {
  if (!pathname) return undefined;
  const match = pathname.toLowerCase().match(/(?:eixo-|axis-)([1-7])/);
  if (!match) return undefined;
  const num = Number(match[1]);
  return Number.isInteger(num) && num >= 1 && num <= 7 ? num : undefined;
}

export function extractModuleIdFromPath(pathname?: string): string | undefined {
  if (!pathname) return undefined;
  const lower = pathname.toLowerCase();
  const explicitMatch = lower.match(/\b(m[1-7]-[1-5])\b/);
  if (explicitMatch) return explicitMatch[1];

  const axisNum = extractAxisNumberFromPath(lower);
  const modMatch = lower.match(/[?&]modulo=([0-4])\b/);
  if (axisNum && modMatch) {
    return `m${axisNum}-${Number(modMatch[1]) + 1}`;
  }
  return undefined;
}

export function detectActiveSpecialistSkills(
  query: string,
  pathname?: string,
): SpecialistSkillId[] {
  const normQuery = normalizeText(query);
  const normPath = normalizeText(pathname ?? "");
  const scored: Array<{ id: SpecialistSkillId; score: number }> = [];

  for (const skill of ALEGRIA_SPECIALIST_SKILLS) {
    let score = 0;
    for (const kw of skill.triggerKeywords) {
      const kwNorm = normalizeText(kw);
      if (kwNorm && normQuery.includes(kwNorm)) {
        score += kwNorm.includes(" ") || kwNorm.length >= 6 ? 3 : 2;
      }
    }

    // Contextual route boosts
    if (skill.id === "school_protocol" && (normPath.includes("/escolas") || normPath.includes("/docente") || normPath.includes("/escola") || normPath.includes("eixo-4"))) {
      score += 2;
    }
    if (skill.id === "driver_workplace" && (normPath.includes("/nr1") || normPath.includes("eixo-6") || normPath.includes("eixo-3"))) {
      score += 2;
    }
    if (skill.id === "legal_ethics_guard" && normPath.includes("eixo-5")) {
      score += 2;
    }
    if (skill.id === "perma_prescriber" && (normPath.includes("/lab") || normPath.includes("/ciencia-do-bem-estar") || normPath.includes("eixo-1"))) {
      score += 1.5;
    }

    if (score > 0) {
      scored.push({ id: skill.id, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const active = scored.slice(0, 3).map((s) => s.id);

  // Always enforce citation_guard as baseline scientific validator
  if (!active.includes("citation_guard")) {
    active.push("citation_guard");
  }
  return active;
}

export function collectMandatoryPaaNotes(
  query: string,
  matches: readonly KnowledgeSearchResult[],
): string[] {
  const norm = normalizeText(query);
  const notes = new Set<string>();

  if (
    norm.includes("pec") ||
    norm.includes("19/2010") ||
    norm.includes("constituicao") ||
    norm.includes("direito a felicidade") ||
    matches.some((m) => m.code === "D02")
  ) {
    notes.add(
      "TRAVA JURÍDICA PAA (D02): A PEC 19/2010 ('PEC da Felicidade') foi ARQUIVADA em 2014 no Senado Federal e NÃO integra o texto vigente da Constituição Federal de 1988.",
    );
  }

  if (
    norm.includes("kahneman") ||
    norm.includes("killingsworth") ||
    norm.includes("75k") ||
    norm.includes("75 mil") ||
    norm.includes("renda") ||
    norm.includes("salario") ||
    norm.includes("dinheiro") ||
    matches.some((m) => m.code === "PAA-01" || m.code === "TED-012")
  ) {
    notes.add(
      "ATUALIZAÇÃO CIENTÍFICA PAA (PAA-01): O teto emocional de US$ 75 mil/ano (Kahneman & Deaton, 2010) foi revisado na colaboração adversarial Killingsworth, Kahneman & Mellers (2023, PNAS): o bem-estar segue crescendo logaritmicamente com a renda para a maioria, com achatamento concentrado no grupo mais infeliz.",
    );
  }

  if (
    norm.includes("holzel") ||
    norm.includes("kral") ||
    norm.includes("massa cinzenta") ||
    norm.includes("hipocampo") ||
    norm.includes("mindfulness") ||
    norm.includes("meditacao") ||
    norm.includes("8 semanas") ||
    matches.some((m) => m.code === "PAA-02" || m.id === "mp-v6")
  ) {
    notes.add(
      "ATUALIZAÇÃO NEUROCIENTÍFICA PAA (PAA-02): Kral, Davidson et al. (2022, Science Advances) não replicaram aumento estrutural de massa cinzenta em 8 semanas de MBSR (Hölzel et al., 2011); o consenso atual destaca benefícios funcionais (atenção, regulação emocional e redução de estresse).",
    );
  }

  if (
    norm.includes("3:1") ||
    norm.includes("2,9013") ||
    norm.includes("fredrickson") ||
    matches.some((m) => m.code === "PAA-03")
  ) {
    notes.add(
      "REVISÃO METODOLÓGICA PAA (PAA-03): A teoria Broaden-and-Build (Fredrickson, 2001) permanece sólida, mas a razão matemática exata 2,9013 / 3:1 sofreu retratação parcial após crítica de Brown, Sokal & Friedman (2013).",
    );
  }

  if (
    norm.includes("50/40/10") ||
    norm.includes("lyubomirsky") ||
    norm.includes("40%") ||
    matches.some((m) => m.code === "PAA-04")
  ) {
    notes.add(
      "RESSALVA DIDÁTICA PAA (PAA-04): O gráfico 50/40/10 (Lyubomirsky, Sheldon & Schkade, 2005) deve ser apresentado apenas como heurístico didático, não como partição causal fixa (Brown & Rohrer, 2020).",
    );
  }

  if (
    norm.includes("jill bolte") ||
    norm.includes("hemisferio") ||
    norm.includes("lado direito") ||
    norm.includes("neuromito") ||
    matches.some((m) => m.code === "TED-006")
  ) {
    notes.add(
      "TRAVA ANTI-NEUROMITO PAA (TED-006): Evitar o neuromito popular de 'cérebro direito criativo vs. esquerdo lógico'; emoção, linguagem e cognição operam em redes neurais distribuídas bilateralmente.",
    );
  }

  if (
    norm.includes("shawn achor") ||
    norm.includes("oswald") ||
    norm.includes("90%") ||
    norm.includes("31%") ||
    matches.some((m) => m.code === "TED-044" || m.code === "T1-E3-02")
  ) {
    notes.add(
      "RIGOR ESTATÍSTICO PAA v4.0 (TED-044 / T1-E3-02): Nunca atribuir '+31%' a Oswald, Proto & Sgroi (2015, JOLE — que encontraram ~12% em laboratório); frases de palco de Shawn Achor são N4. Para evidência de campo rigorosa, citar +13% de produtividade em Bellet, De Neve & Ward (2024, Management Science).",
    );
  }

  if (
    norm.includes("bratman") ||
    norm.includes("cortisol") ||
    norm.includes("shinrin") ||
    norm.includes("ojala") ||
    norm.includes("eco-ansiedade") ||
    matches.some((m) => m.code === "T1-E2-01" || m.code === "T1-E2-02" || m.code === "T1-E2-03")
  ) {
    notes.add(
      "PRECISÃO BIBLIOGRÁFICA PAA v4.0 (EIXO 2): A meta-análise de 143 estudos é de Twohig-Bennett & Jones (2018); a queda de cortisol em 20–30 min é de Hunter et al. (2019); Bratman et al. (2019) é revisão de consenso; Ojala (2012) estuda meaning-focused coping sem percentual fixo de '-40%'.",
    );
  }

  if (
    norm.includes("driver") ||
    norm.includes("playbook") ||
    norm.includes("nr-1") ||
    norm.includes("nr1") ||
    norm.includes("roi") ||
    norm.includes("p&l") ||
    matches.some((m) => m.kind === "driver" || m.kind === "action")
  ) {
    notes.add(
      `GOVERNANÇA CORPORATIVA & LICENÇA: Sínteses DRIVER seguem CC BY-NC-ND 4.0 (zero cópia literal). Separar rigorosamente Execução (${CAUSAL_LADDER_RULES.execucao}), Mudança Observada, Efeito Atribuído e Simulação P&L.`,
    );
  }

  if (
    norm.includes("grit") ||
    norm.includes("garra") ||
    norm.includes("crede") ||
    norm.includes("duckworth") ||
    matches.some((m) => m.code === "B05" || m.code === "TED-032")
  ) {
    notes.add(
      "RIGOR PSICOMÉTRICO PAA v3.0 (B05): A meta-análise de Credé, Tynan & Harms (2017 · JPSP, k=88) demonstrou alta sobreposição da 'garra' (grit) com conscienciosidade (r≈0,84); perseverança de esforço prevê desempenho melhor do que consistência rígida de interesses.",
    );
  }

  if (
    norm.includes("growth mindset") ||
    norm.includes("mentalidade de crescimento") ||
    norm.includes("yeager") ||
    norm.includes("dweck") ||
    matches.some((m) => m.code === "B04")
  ) {
    notes.add(
      "NUANCE CONTEXTUAL PAA v3.0 (B04): O experimento nacional de Yeager et al. (2019 · Nature, N=12.490) confirmou ganhos modestos e reais de mentalidade de crescimento para estudantes de menor desempenho inicial, condicionados a clima escolar de apoio — sem promessas milagrosas.",
    );
  }

  if (
    norm.includes("whr") ||
    norm.includes("relatorio mundial") ||
    norm.includes("world happiness report") ||
    norm.includes("cantril") ||
    matches.some((m) => m.kind === "whr_edition")
  ) {
    notes.add(
      "RIGOR METODOLÓGICO WHR (PAA v3.0): O World Happiness Report soma 14 edições oficiais (2012–2026; não houve edição flagship em 2014). Os rankings usam médias móveis de 3 anos da Escala de Cantril (0–10, Gallup World Poll); os 6 fatores explicam estatisticamente as diferenças entre países, sem definir mecanicamente o ranking.",
    );
  }

  // Also include specific caution notes from top 2 matches if not already covered
  for (const m of matches.slice(0, 2)) {
    if (m.paaCautionNote && notes.size < 5) {
      notes.add(`[${m.code}] ${m.paaCautionNote}`);
    }
  }

  return Array.from(notes).slice(0, 5);
}

export function searchCanonicalKnowledge(
  params: KnowledgeSearchParams = {},
): KnowledgeSearchResult[] {
  const {
    query = "",
    axisNumber,
    moduleId,
    permaPillar,
    persona,
    kind = "all",
    evidenceLevel,
    limit = 6,
  } = params;

  const safeLimit = Math.max(1, Math.min(20, Math.floor(limit)));
  const normQuery = normalizeText(query);
  const queryTokens = tokenize(query);
  const moduleEntry = moduleId ? getModuleIntersection(moduleId) : undefined;
  const moduleBoostCodes = new Set<string>(
    moduleEntry
      ? [
          ...moduleEntry.evidenceCodes,
          ...moduleEntry.tedCodes,
          `PERMA-${moduleEntry.primaryPillar}`,
        ]
      : [],
  );

  const candidates: KnowledgeSearchResult[] = [];

  for (const doc of INDEXED_CORPUS) {
    if (kind !== "all" && doc.item.kind !== kind) continue;
    if (evidenceLevel && doc.item.evidenceLevel !== evidenceLevel) continue;
    if (axisNumber !== undefined && !doc.item.axisNumbers.includes(axisNumber)) continue;
    if (permaPillar && !doc.item.permaPillars.includes(permaPillar)) continue;
    if (persona && !doc.personas.includes(persona) && !doc.personas.includes("geral")) continue;

    let score = 0;

    if (!normQuery) {
      // Faceted browse mode: prioritize higher evidence levels (N1 > N2 > N3 > N4)
      const levelWeight: Record<EvidenceLevel, number> = { N1: 4, N2: 3, N3: 2, N4: 1 };
      score = levelWeight[doc.item.evidenceLevel] + (doc.item.paaCautionNote ? 0.5 : 0);
      if (
        moduleEntry &&
        (moduleBoostCodes.has(doc.item.code) || doc.item.id === moduleEntry.featuredArticleId)
      ) {
        score += 3.5;
      }
    } else {
      // Exact code match (e.g., "TED-012", "D02", "A07", "W01", "PAA-01")
      if (doc.codeNorm === normQuery || normQuery.includes(doc.codeNorm)) {
        score += 18;
      }
      // Exact phrase match in title or body
      if (normQuery.length >= 4 && doc.titleNorm.includes(normQuery)) {
        score += 10;
      } else if (normQuery.length >= 5 && doc.bodyNorm.includes(normQuery)) {
        score += 5;
      }

      // Weighted lexical token overlap (BM25-inspired saturation)
      let matchedTokens = 0;
      for (const token of queryTokens) {
        const directWeight = doc.tokenWeights.get(token);
        if (directWeight) {
          score += directWeight;
          matchedTokens += 1;
        } else if (token.length >= 5) {
          // Prefix match for Portuguese morphological variants (e.g., "felicid", "organizac")
          for (const [docToken, weight] of doc.tokenWeights.entries()) {
            if (docToken.startsWith(token.slice(0, 5))) {
              score += weight * 0.55;
              matchedTokens += 1;
              break;
            }
          }
        }
      }

      if (queryTokens.length > 0 && matchedTokens === 0 && score === 0) {
        continue;
      }

      // Coverage bonus when multiple query terms match the same record
      if (queryTokens.length >= 2 && matchedTokens >= 2) {
        score += (matchedTokens / queryTokens.length) * 4;
      }

      // Mild scientific authority tie-breaker
      if (doc.item.evidenceLevel === "N1") score += 0.9;
      else if (doc.item.evidenceLevel === "N2") score += 0.6;
      else if (doc.item.evidenceLevel === "N3") score += 0.3;
    }

    if (score > 0) {
      candidates.push({
        ...doc.item,
        score: Number(score.toFixed(2)),
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score || a.code.localeCompare(b.code));
  return candidates.slice(0, safeLimit);
}

export function retrieveGroundedContext(params: {
  query: string;
  pathname?: string;
  axisNumber?: number;
  moduleId?: string;
  permaPillar?: PermaPillar;
  persona?: EcosystemPersona;
  limit?: number;
}): GroundedRagContext {
  const inferredModuleId = params.moduleId ?? extractModuleIdFromPath(params.pathname);
  const moduleEntry = inferredModuleId ? getModuleIntersection(inferredModuleId) : undefined;
  const inferredAxisNumber =
    params.axisNumber ?? moduleEntry?.axisNumber ?? extractAxisNumberFromPath(params.pathname);
  const activeSkills = detectActiveSpecialistSkills(params.query, params.pathname);
  const skillDefinitions = ALEGRIA_SPECIALIST_SKILLS.filter((s) =>
    activeSkills.includes(s.id),
  );

  // First retrieve globally with lexical precision, then soft-boost module & axis matches
  const globalMatches = searchCanonicalKnowledge({
    query: params.query,
    permaPillar: params.permaPillar,
    persona: params.persona,
    limit: Math.max(params.limit ?? 5, 8),
  });

  const moduleBoostCodes = new Set<string>(
    moduleEntry
      ? [
          ...moduleEntry.evidenceCodes,
          ...moduleEntry.tedCodes,
          `PERMA-${moduleEntry.primaryPillar}`,
        ]
      : [],
  );
  const moduleFeaturedArticleId = moduleEntry?.featuredArticleId;

  let finalMatches = globalMatches;
  if (inferredAxisNumber !== undefined || moduleEntry) {
    const boosted = globalMatches
      .map((m) => {
        let bonus = 0;
        if (inferredAxisNumber !== undefined && m.axisNumbers.includes(inferredAxisNumber)) {
          bonus += 2.2;
        }
        if (
          moduleEntry &&
          (moduleBoostCodes.has(m.code) || m.id === moduleFeaturedArticleId)
        ) {
          bonus += 3.5;
        }
        return {
          ...m,
          score: Number((m.score + bonus).toFixed(2)),
        };
      })
      .sort((a, b) => b.score - a.score);

    // If query was very generic/empty, fall back to axis-filtered top records
    if (boosted.length === 0 && inferredAxisNumber !== undefined) {
      finalMatches = searchCanonicalKnowledge({
        axisNumber: inferredAxisNumber,
        permaPillar: params.permaPillar,
        persona: params.persona,
        limit: params.limit ?? 5,
      });
    } else {
      finalMatches = boosted.slice(0, params.limit ?? 5);
    }
  } else {
    finalMatches = globalMatches.slice(0, params.limit ?? 5);
  }

  const mandatoryPaaNotes = collectMandatoryPaaNotes(params.query, finalMatches);
  if (moduleEntry && !mandatoryPaaNotes.some((n) => n.includes(moduleEntry.moduleId.toUpperCase()))) {
    mandatoryPaaNotes.push(
      `TRAVA DO MÓDULO ${moduleEntry.moduleId.toUpperCase()} (PAA v3.0): ${moduleEntry.paaModuleGuardrail}`,
    );
  }
  const citations = Array.from(new Set(finalMatches.map((m) => m.citation))).slice(0, 6);

  const skillLines = skillDefinitions
    .map((s) => `- **${s.id}** (${s.namePtBr}): ${s.guardrailRulePtBr}`)
    .join("\n");

  const matchLines =
    finalMatches.length > 0
      ? finalMatches
          .map((m) => {
            const urlPart = m.officialUrl ? ` | URL: ${m.officialUrl}` : "";
            const cautionPart = m.paaCautionNote ? ` | Ressalva PAA: ${m.paaCautionNote}` : "";
            return `- [${m.code} | ${m.evidenceLevel} | ${m.kind}] **${m.title}** — ${m.citation}. ${m.summaryPtBr}${urlPart}${cautionPart}`;
          })
          .join("\n")
      : "- Nenhum registro específico adicional acionado; responda estritamente com base na BASE RAG principal.";

  const paaLines =
    mandatoryPaaNotes.length > 0
      ? mandatoryPaaNotes.map((n) => `- ${n}`).join("\n")
      : "- Mantenha classificação de evidência (N1–N4), zero neuromitos e escopo educacional (não clínico).";

  const moduleAnchorBlock = moduleEntry
    ? [
        `### Intersecção Canônica do Módulo Ativo (${moduleEntry.moduleId.toUpperCase()} · ${moduleEntry.moduleShortTitle})`,
        `- Pilar PERMA+V principal: ${moduleEntry.primaryPillar} | Protocolo recomendado: ${moduleEntry.permaLabBridge.protocolTitle} (${moduleEntry.permaLabBridge.duration})`,
        `- Experimento Científico Interativo: ${moduleEntry.featuredArticleId} — ${moduleEntry.articleBridgeReason}`,
        `- TED Talks curados do módulo: ${moduleEntry.tedCodes.join(", ")} | Evidências âncora: ${moduleEntry.evidenceCodes.join(", ")}`,
        `- Transferência para a vida real: ${moduleEntry.neuroNarrative.realWorldTransfer}`,
      ].join("\n")
    : "";

  const promptContextBlock = [
    "## RECUPERAÇÃO RAG HÍBRIDA AUDITADA (PAA v3.0 — INJEÇÃO DINÂMICA POR MÓDULO E PERGUNTA)",
    `### Skills Especialistas Ativas (${activeSkills.join(", ")})`,
    skillLines,
    ...(moduleAnchorBlock ? [moduleAnchorBlock] : []),
    "### Registros Auditados Recuperados para Esta Pergunta",
    matchLines,
    "### Travas PAA Obrigatórias Nesta Resposta",
    paaLines,
  ].join("\n");

  return {
    query: params.query,
    inferredAxisNumber,
    inferredModuleId,
    activeSkills,
    skillDefinitions,
    matches: finalMatches,
    mandatoryPaaNotes,
    citations,
    promptContextBlock,
  };
}

export function getKnowledgeCorpusStats() {
  return {
    version: KNOWLEDGE_GOVERNANCE_MANIFEST.version,
    auditedAt: KNOWLEDGE_GOVERNANCE_MANIFEST.auditedAt,
    totals: {
      canonicalEvidence: CANONICAL_EVIDENCE_RECORDS.length,
      tier1AcademicExpansion: TIER1_ACADEMIC_EXPANSION.length,
      academicOpenResources: ACADEMIC_OPEN_RESOURCES.length,
      tedTalks: CURATED_TED_CATALOG.length,
      youthMicroPractices: YOUTH_MICRO_PRACTICES.length,
      driverDomains: DRIVER_DOMAINS_AUTHORIAL.length,
      transferActions: TRANSFER_ACTIONS_A01_A08.length,
      legalAnchors: LEGAL_RIGHTS_ANCHORS.length,
      interactiveArticles: INTERACTIVE_ARTICLES.length,
      permaHubs: PERMA_HUBS.length,
      whrEditions: WORLD_HAPPINESS_REPORTS.length,
      moduleIntersections: MODULE_INTERSECTION_MATRIX.length,
      superMatrixIndicators: SUPER_INTERSECTION_MATRIX.length,
      specialistSkills: ALEGRIA_SPECIALIST_SKILLS.length,
      indexedTotal: INDEXED_CORPUS.length,
    },
    evidenceLevels: EVIDENCE_LEVEL_LABELS,
    governance: KNOWLEDGE_GOVERNANCE_MANIFEST,
  };
}
