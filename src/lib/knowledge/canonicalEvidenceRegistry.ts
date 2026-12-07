/**
 * Registro Canônico de Evidências Científicas — Protocolo Anti-Alucinação (PAA v2.0)
 *
 * Governança:
 * - Zero ingestão do arquivo bruto corrompido `repository_105_articles.json` (105/105 sem DOI).
 * - Conformidade estrita CC BY-NC-ND 4.0 para o Work Wellbeing Playbook 2.0 (Oxford / WWM, 2025):
 *   apenas metadados bibliográficos, links oficiais e sínteses 100% autorais em PT-BR.
 * - Separação explícita entre Execução, Mudança Observada, Efeito Atribuído e Simulação P&L.
 * - Travas PAA obrigatórias para PEC 19/2010 (arquivada em 2014), Kahneman/Killingsworth (2023),
 *   Kral/Davidson (2022), Brown/Sokal/Friedman (2013) e Brown/Rohrer (2020).
 */

export type EvidenceLevel = "N1" | "N2" | "N3" | "N4";

export type LicensePolicy =
  | "public-domain"
  | "open-metadata-authorial-synthesis"
  | "citation-only-cc-by-nc-nd"
  | "institutional-authorial";

export type PermaPillar = "P" | "E" | "R" | "M" | "A" | "V";

export type EcosystemPersona =
  | "estudante"
  | "docente"
  | "gestor"
  | "familia"
  | "empresa"
  | "geral";

export type CausalStage =
  | "execucao"
  | "mudanca_observada"
  | "efeito_atribuido"
  | "simulacao_economica"
  | "normativo_juridico"
  | "revisao_critica_paa";

export interface CanonicalEvidenceRecord {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly authors: string;
  readonly year: number;
  readonly venue: string;
  readonly evidenceLevel: EvidenceLevel;
  readonly design: string;
  readonly causalStage: CausalStage;
  readonly axisNumbers: readonly number[];
  readonly permaPillars: readonly PermaPillar[];
  readonly personas: readonly EcosystemPersona[];
  readonly findingPtBr: string;
  readonly usageAndLimitPtBr: string;
  readonly paaCautionNote?: string;
  readonly officialUrl: string;
  readonly doi?: string;
  readonly licensePolicy: LicensePolicy;
  readonly paaVerified: true;
  readonly keywords: readonly string[];
}

export interface DriverDomainSynthesis {
  readonly id: string;
  readonly letter: "D" | "R" | "I" | "V" | "E" | "R2";
  readonly code: string;
  readonly namePtBr: string;
  readonly originalDomainEn: string;
  readonly subDriversPtBr: readonly string[];
  readonly authorialSummaryPtBr: string;
  readonly nr1BridgePtBr: string;
  readonly axisNumbers: readonly number[];
  readonly permaPillars: readonly PermaPillar[];
  readonly citation: string;
  readonly officialUrl: string;
  readonly licensePolicy: "citation-only-cc-by-nc-nd";
  readonly paaVerified: true;
}

export interface TransferActionRecord {
  readonly id: string;
  readonly code: "A01" | "A02" | "A03" | "A04" | "A05" | "A06" | "A07" | "A08";
  readonly titlePtBr: string;
  readonly quadrant: string;
  readonly audience: readonly EcosystemPersona[];
  readonly howToTestPtBr: string;
  readonly whatToTrackPtBr: string;
  readonly causalBoundaryPtBr: string;
  readonly sourceCodes: readonly string[];
  readonly axisNumbers: readonly number[];
  readonly permaPillars: readonly PermaPillar[];
  readonly paaVerified: true;
}

export interface LegalNormRecord {
  readonly id: string;
  readonly code: "D01" | "D02" | "D03" | "D04";
  readonly titlePtBr: string;
  readonly year: number;
  readonly instrumentType: string;
  readonly legalStatus:
    | "soft-law-un"
    | "archived-bill-2014"
    | "legal-doctrine-2026"
    | "human-rights-declaration";
  readonly summaryPtBr: string;
  readonly mandatoryPaaRulePtBr: string;
  readonly officialUrl: string;
  readonly axisNumbers: readonly number[];
  readonly paaVerified: true;
}

export const EVIDENCE_LEVEL_LABELS: Record<EvidenceLevel, string> = {
  N1: "Nível 1 · Meta-análise, Revisão Sistemática ou Ensaio Clínico Randomizado",
  N2: "Nível 2 · Estudo Longitudinal, Coorte ou Relatório Global Oficial",
  N3: "Nível 3 · Estudo Observacional, Quasi-Experimental ou Intervenção Piloto",
  N4: "Nível 4 · Divulgação Científica Curada (TED) ou Prática Educativa",
};

export const CAUSAL_LADDER_RULES = {
  execucao:
    "Registra o que foi feito, com quem, quando, com quais recursos e adaptações (viabilidade operacional).",
  mudanca_observada:
    "Mostra diferença antes/depois em desfecho comparável com denominador e janela claros — ainda sem provar causalidade isolada.",
  efeito_atribuido:
    "Exige desenho comparativo planejado, controle de contexto, perdas amostrais e margem de incerteza.",
  simulacao_economica:
    "Análise de ponto de equilíbrio (P&L) baseada em premissas explícitas e sensibilidade individual — nunca vendida como retorno garantido.",
} as const;

export const CANONICAL_EVIDENCE_RECORDS: readonly CanonicalEvidenceRecord[] = [
  // ─── 1. RELATÓRIOS MUNDIAIS DA FELICIDADE (W01–W06) ────────────────────────
  {
    id: "whr-2025-cap2-caring",
    code: "W03",
    title: "World Happiness Report 2025 — Cap. 2: Gentileza, Confiança e Avaliação da Vida (Caring and Sharing)",
    authors: "Helliwell, J. F., Layard, R., Sachs, J. D., De Neve, J.-E., Aknin, L. B., & Wang, S.",
    year: 2025,
    venue: "Wellbeing Research Centre, University of Oxford / Gallup / UN SDSN",
    evidenceLevel: "N2",
    design: "Gallup World Poll — comparações entre 147 países/territórios (média 2022–2024)",
    causalStage: "mudanca_observada",
    axisNumbers: [7, 1],
    permaPillars: ["R", "P", "M"],
    personas: ["geral", "estudante", "docente", "gestor", "empresa"],
    findingPtBr:
      "Mostra a natureza duplamente benéfica do cuidado e da partilha (Caring and Sharing) e a 'lacuna da benevolência': as pessoas subestimam sistematicamente a honestidade e a gentileza de desconhecidos (ex.: devolução de carteiras perdidas). Finlândia ocupa o #1 pelo 8º ano (7,736 na Escala de Cantril).",
    usageAndLimitPtBr:
      "Excelente para contextualizar confiança e apoio social em educação. Limite obrigatório: avaliação de vida e atos de ajuda são construtos distintos, e modelos agregados entre países NÃO definem pesos causais para indicadores corporativos (IVO/NR-1).",
    officialUrl: "https://worldhappiness.report/ed/2025/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["whr 2025", "caring and sharing", "finlandia", "benevolencia", "confianca social", "carteira perdida", "cantril"],
  },
  {
    id: "whr-2025-cap3-meals",
    code: "W04",
    title: "World Happiness Report 2025 — Cap. 3: Compartilhar Refeições e Conexão Social",
    authors: "De Neve, J.-E., & colaboradores (WHR 2025)",
    year: 2025,
    venue: "Wellbeing Research Centre, University of Oxford",
    evidenceLevel: "N2",
    design: "Gallup World Poll & American Time Use Survey — análise comparativa observacional",
    causalStage: "mudanca_observada",
    axisNumbers: [7, 1, 4],
    permaPillars: ["R", "P"],
    personas: ["geral", "estudante", "familia", "empresa"],
    findingPtBr:
      "Compartilhar refeições com outras pessoas associa-se de forma consistente a melhores avaliações de vida e experiências afetivas mais positivas em diversas culturas e faixas etárias.",
    usageAndLimitPtBr:
      "Inspira atividades voluntárias e acessíveis de convivência em escolas e equipes. Limite: desenho observacional com direção causal em aberto; respeitar preferências individuais, acessibilidade e contexto socioeconômico.",
    officialUrl: "https://worldhappiness.report/ed/2025/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["refeicoes", "compartilhar", "convivencia", "solidao", "whr 2025", "conexao social"],
  },
  {
    id: "whr-2025-cap5-youth",
    code: "W05",
    title: "World Happiness Report 2025 — Cap. 5: Conexão Social entre Jovens Adultos",
    authors: "Wellbeing Research Centre / Global Flourishing Study collaborators (WHR 2025)",
    year: 2025,
    venue: "World Happiness Report 2025",
    evidenceLevel: "N2",
    design: "Análises Gallup, primeira onda do Global Flourishing Study e coortes universitárias longitudinais",
    causalStage: "mudanca_observada",
    axisNumbers: [7, 4, 1],
    permaPillars: ["R", "M", "P"],
    personas: ["estudante", "docente", "familia", "gestor"],
    findingPtBr:
      "Documenta vulnerabilidade específica de jovens adultos (18–24 anos) quanto à solidão e queda de florescimento basal, destacando a proteção oferecida por redes de acolhimento e pertencimento.",
    usageAndLimitPtBr:
      "Apoia programas de acolhimento estudantil e clareza sobre onde pedir ajuda. Limite: achados em coortes universitárias não devem ser generalizados automaticamente para ambientes corporativos sem investigação local.",
    officialUrl: "https://worldhappiness.report/ed/2025/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["jovens", "universitarios", "solidao", "acolhimento", "pertencimento", "gfs"],
  },
  {
    id: "whr-2026-digital-method",
    code: "W01/W02",
    title: "Relatórios de Felicidade 2026 — Uso Digital, Jovens e Método Crítico de Tradução Científica",
    authors: "World Happiness Report Editorial Board",
    year: 2026,
    venue: "Wellbeing Research Centre, University of Oxford (síntese VitalOS 2026)",
    evidenceLevel: "N2",
    design: "Comparações Gallup World Poll, dados PISA de uso digital e análise comparativa de sínteses científicas",
    causalStage: "revisao_critica_paa",
    axisNumbers: [7, 4],
    permaPillars: ["V", "E", "R"],
    personas: ["estudante", "docente", "familia", "gestor"],
    findingPtBr:
      "A relação entre telas/redes sociais e bem-estar juvenil varia por região, forma de medição e contexto; relatórios influentes divergem porque consultam bases com baixa sobreposição.",
    usageAndLimitPtBr:
      "Regra de ouro PAA para toda a RAG: explicitar faixa etária, unidade, fonte e janela temporal, além de registrar evidências divergentes antes de formular recomendações.",
    officialUrl: "https://worldhappiness.report/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["redes sociais", "uso digital", "telas", "adolescentes", "pisa", "metodo", "rag"],
  },

  // ─── 2. MENSURAÇÃO & FLORESCIMENTO GLOBAL (M01–M08) ────────────────────────
  {
    id: "gfs-vanderweele-2025",
    code: "M03",
    title: "The Global Flourishing Study: Study Profile and Initial Results on Flourishing",
    authors: "VanderWeele, T. J., Johnson, B. R., & Global Flourishing Study Collaborators",
    year: 2025,
    venue: "Nature Mental Health / Harvard Human Flourishing Program",
    evidenceLevel: "N2",
    design: "Painel longitudinal global com >200.000 participantes em 22 países culturalmente diversos",
    causalStage: "mudanca_observada",
    axisNumbers: [1, 7],
    permaPillars: ["P", "R", "M", "A", "V"],
    personas: ["geral", "estudante", "docente", "gestor", "empresa"],
    findingPtBr:
      "Amplia a mensuração de bem-estar para 6 domínios de florescimento (felicidade/satisfação, saúde física e mental, propósito, caráter e virtude, relações próximas e estabilidade financeira) e evidencia o 'paradoxo do desenvolvimento': maior riqueza nacional não garante automaticamente maior sentido de vida, além de mostrar menores escores basais entre jovens de 18–24 anos em várias regiões.",
    usageAndLimitPtBr:
      "Referência central do Eixo 1 e Eixo 7 para ir além de medidas unidimensionais de satisfação. Usar com transparência quanto às diferenças culturais entre países.",
    officialUrl: "https://hfh.fas.harvard.edu/global-flourishing-study",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["global flourishing study", "vanderweele", "florescimento", "22 paises", "200 mil", "proposito", "nature mental health"],
  },
  {
    id: "oecd-swb-2025",
    code: "M01",
    title: "OECD Guidelines on Measuring Subjective Well-being (2025 Update)",
    authors: "OCDE (Organização para a Cooperação e Desenvolvimento Econômico)",
    year: 2025,
    venue: "OECD Publishing",
    evidenceLevel: "N2",
    design: "Diretriz metodológica internacional para mensuração populacional de bem-estar subjetivo",
    causalStage: "execucao",
    axisNumbers: [5, 7, 1],
    permaPillars: ["P", "M"],
    personas: ["gestor", "empresa", "docente"],
    findingPtBr:
      "Define padrões psicométricos para separar avaliação de vida (cognitiva), afeto (experiencial) e eudaimonia (propósito), garantindo comparabilidade e transparência em políticas públicas e diagnósticos.",
    usageAndLimitPtBr:
      "Base metodológica para validar cobertura e estabilidade de instrumentos antes de interpretar tendências ou fazer previsões (Ação A06).",
    officialUrl: "https://www.oecd.org/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["ocde", "oecd", "mensuracao", "politicas publicas", "eudaimonia", "bem-estar subjetivo"],
  },
  {
    id: "mrc-complex-interventions-2021",
    code: "M07",
    title: "A new framework for developing and evaluating complex interventions (MRC Guidance)",
    authors: "Skivington, K., Matthews, L., Simpson, S. A., Craig, P., Baird, J., et al.",
    year: 2021,
    venue: "BMJ (British Medical Journal)",
    evidenceLevel: "N1",
    design: "Guia metodológico de referência para desenho e avaliação de intervenções complexas",
    causalStage: "efeito_atribuido",
    axisNumbers: [6, 4, 3],
    permaPillars: ["A", "E"],
    personas: ["gestor", "empresa", "docente"],
    findingPtBr:
      "Estabelece que intervenções educacionais e organizacionais precisam avaliar separadamente viabilidade/execução, contexto de implementação, mecanismos de mudança e desfechos atribuíveis.",
    usageAndLimitPtBr:
      "Sustenta a regra anti-exagero do ecossistema: piloto inicial valida viabilidade; atribuição de efeito exige comparador e amostra adequados (Ação A07).",
    officialUrl: "https://doi.org/10.1136/bmj.n2061",
    doi: "10.1136/bmj.n2061",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["mrc", "avaliacao", "intervencoes complexas", "piloto", "causalidade", "viabilidade"],
  },

  // ─── 3. TRABALHO, NR-1, INTERVENÇÕES & PESQUISA BRASILEIRA (I01–I05, P01–P09, T01–T06) ─
  {
    id: "fan-schor-2025-4day",
    code: "I04",
    title: "Work time reduction via a 4-day workweek finds improvements in workers' well-being",
    authors: "Fan, W., Schor, J. B., Kelly, O., & colaboradores",
    year: 2025,
    venue: "Nature Human Behaviour",
    evidenceLevel: "N1",
    design: "Ensaio comparativo longitudinal multicêntrico (6 meses, 2.896 trabalhadores em 141 organizações, sem redução salarial)",
    causalStage: "efeito_atribuido",
    axisNumbers: [6, 3],
    permaPillars: ["V", "A", "E", "P"],
    personas: ["empresa", "gestor", "geral"],
    findingPtBr:
      "A redução de jornada para semana de 4 dias mantendo salários reduziu significativamente burnout, fadiga e problemas de sono, além de elevar satisfação no trabalho, saúde física/mental e capacidade percebida de trabalho frente a grupos controle.",
    usageAndLimitPtBr:
      "Evidência de alto rigor para discutir redesenho de carga e tempo de trabalho no Eixo 3 e Eixo 6. Limite: exige reorganização prévia de processos e metas, não simples compressão de 40h em 4 dias.",
    officialUrl: "https://www.nature.com/nathumbehav/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["semana de 4 dias", "4-day workweek", "fan", "schor", "burnout", "fadiga", "sono", "nature human behaviour"],
  },
  {
    id: "domingues-2026-burnout-brasil",
    code: "I01",
    title: "Factors Associated with Burnout and Stress Symptoms in Brazilian Workers (2020–2023)",
    authors: "Domingues, Triches & Sato",
    year: 2026,
    venue: "Coorte prospectiva longitudinal brasileira (catálogo VitalOS 2026)",
    evidenceLevel: "N2",
    design: "Estudo longitudinal prospectivo com trabalhadores brasileiros (2020–2023)",
    causalStage: "mudanca_observada",
    axisNumbers: [6],
    permaPillars: ["V", "R", "A"],
    personas: ["empresa", "gestor"],
    findingPtBr:
      "Identifica determinantes ocupacionais e psicossociais associados ao agravamento de estresse e burnout na realidade brasileira, reforçando a centralidade da gestão de sobrecarga, clareza de papel e apoio organizacional para conformidade com a NR-1.",
    usageAndLimitPtBr:
      "Base brasileira para priorizar diagnóstico de sobrecarga e desenho do trabalho antes de intervenções meramente individuais (Ação A01).",
    officialUrl: "https://www.gov.br/trabalho-e-emprego/pt-br",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["brasil", "burnout", "nr-1", "nr1", "estresse ocupacional", "sobrecarga", "trabalhadores brasileiros"],
  },
  {
    id: "sakuraya-2026-participatory",
    code: "I03",
    title: "Effects of participatory organizational interventions on mental health and work performance",
    authors: "Sakuraya e colaboradores",
    year: 2026,
    venue: "Revisão sistemática e meta-análise de ensaios (catálogo VitalOS 2026)",
    evidenceLevel: "N1",
    design: "Revisão sistemática e meta-análise de ensaios organizacionais participativos",
    causalStage: "efeito_atribuido",
    axisNumbers: [6, 3],
    permaPillars: ["E", "R", "A"],
    personas: ["empresa", "gestor"],
    findingPtBr:
      "Intervenções organizacionais participativas — nas quais equipes identificam estressores reais, co-criam soluções viáveis e recebem devolutiva transparente — demonstram benefícios consistentes em saúde mental e desempenho.",
    usageAndLimitPtBr:
      "Sustenta a Ação A02 (Escutar a equipe e dar retorno): escuta sem ação e sem devolutiva erode confiança psicológica.",
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["participativa", "escuta", "voz do colaborador", "meta-analise", "saude mental no trabalho", "nr-1"],
  },
  {
    id: "ferreira-2011-ergonomia-qvt",
    code: "P04",
    title: "A ergonomia da atividade pode promover a qualidade de vida no trabalho? Reflexões metodológicas",
    authors: "Ferreira, M. C. (Universidade de Brasília — UnB)",
    year: 2011,
    venue: "Psicologia Organizacional e do Trabalho (CBPOT / literatura brasileira de referência)",
    evidenceLevel: "N2",
    design: "Fundamento conceitual e metodológico brasileiro em Ergonomia da Atividade Aplicada à QVT",
    causalStage: "execucao",
    axisNumbers: [6],
    permaPillars: ["V", "E", "M"],
    personas: ["empresa", "gestor"],
    findingPtBr:
      "Distingue 'QVT assistencialista/ofurô' (ações paliativas desconectadas do trabalho real) da 'QVT preventiva', que atua sobre a organização do trabalho, condições concretas e relações socioprofissionais.",
    usageAndLimitPtBr:
      "Referência brasileira essencial no Eixo 6 e NR-1 para evitar 'bem-estar cosmético' quando há sobrecarga estrutural.",
    officialUrl: "https://www.scielo.br/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["mario cesar ferreira", "ergonomia", "qvt", "qualidade de vida no trabalho", "brasil", "cbpot"],
  },
  {
    id: "rousseau-ebmgt-contracts",
    code: "P01/P02",
    title: "Evidence-Based Management & Psychological Contracts in Organizations",
    authors: "Rousseau, D. M. (Carnegie Mellon University · Keynote EAWOP 2025)",
    year: 2006,
    venue: "Academy of Management Review / Employee Responsibilities and Rights Journal",
    evidenceLevel: "N2",
    design: "Marcos teóricos de Gestão Baseada em Evidências e Contratos Psicológicos (>2.800 citações)",
    causalStage: "execucao",
    axisNumbers: [6, 3],
    permaPillars: ["R", "A", "M"],
    personas: ["empresa", "gestor"],
    findingPtBr:
      "Decisões de liderança devem integrar melhor evidência científica, dados locais da organização, julgamento profissional e valores dos afetados — protegendo o contrato psicológico de confiança mútua.",
    usageAndLimitPtBr:
      "Conecta a Ação A02 (prometer apenas o viável e devolver status) à preservação do contrato psicológico no trabalho.",
    officialUrl: "https://doi.org/10.5465/amr.2006.20208679",
    doi: "10.5465/amr.2006.20208679",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["denise rousseau", "gestao baseada em evidencias", "contrato psicologico", "eawop", "lideranca"],
  },
  {
    id: "huang-2026-teacher-wellness",
    code: "T03",
    title: "A Scalable Teacher Professional Development and Wellness Program in Primary Schools",
    authors: "Huang e colaboradores",
    year: 2026,
    venue: "Ensaio clínico randomizado por conglomerados escolares (catálogo VitalOS 2026)",
    evidenceLevel: "N1",
    design: "Cluster Randomized Controlled Trial com docentes da educação básica",
    causalStage: "efeito_atribuido",
    axisNumbers: [4, 6],
    permaPillars: ["V", "E", "R"],
    personas: ["docente", "gestor"],
    findingPtBr:
      "Demonstra que programas escaláveis que combinam desenvolvimento profissional docente e cuidado com bem-estar melhoram o clima de sala de aula e reduzem desgaste emocional de educadores.",
    usageAndLimitPtBr:
      "Reforça o desenho da plataforma Minha Felicidade: cuidar primeiro do docente (Formação 7 Eixos) sustenta a aprendizagem socioemocional dos estudantes.",
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["docentes", "professores", "educacao positiva", "bem-estar docente", "escola", "cluster rct"],
  },
  {
    id: "watermann-vasquez-strengths-2025-2026",
    code: "T05/T06",
    title: "Intervenções Baseadas em Forças de Caráter (incluindo Reflexão Guiada por IA) e Engajamento",
    authors: "Vásquez-Pailaqueo et al. (2025, meta-análise); Watermann et al. (2026, ECR digital)",
    year: 2025,
    venue: "Meta-análise & Ensaio Clínico Randomizado em Intervenção Digital de Forças",
    evidenceLevel: "N1",
    design: "Meta-análise sobre forças de caráter e engajamento + ECR de reflexão digital assistida por IA",
    causalStage: "efeito_atribuido",
    axisNumbers: [1, 3, 4, 6],
    permaPillars: ["E", "A", "M"],
    personas: ["estudante", "docente", "empresa", "geral"],
    findingPtBr:
      "Aplicar deliberadamente forças de caráter em tarefas concretas aumenta engajamento e desempenho percebido; reflexões estruturadas em formato digital/IA potencializam a transferência prática quando curtas e específicas.",
    usageAndLimitPtBr:
      "Embasa a Ação A05 (aplicar uma força em tarefa escolhida) e o papel da AlegrIA como tutora reflexiva.",
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["forcas de carater", "via", "ia", "reflexao", "engajamento", "desempenho", "a05"],
  },
  {
    id: "ura-2012-gnh-index",
    code: "P09",
    title: "An Extensive Analysis of Gross National Happiness (GNH) Index",
    authors: "Ura, K., Alkire, S., Zangmo, T., & Wangdi, K.",
    year: 2012,
    venue: "The Centre for Bhutan Studies (referência de Karma Ura no IX Congresso Int. de Felicidade 2026)",
    evidenceLevel: "N2",
    design: "Metodologia oficial multidimensional de Felicidade Interna Bruta (9 domínios, 33 indicadores)",
    causalStage: "execucao",
    axisNumbers: [2, 5, 7],
    permaPillars: ["M", "R", "V"],
    personas: ["gestor", "docente", "geral"],
    findingPtBr:
      "Estrutura a Felicidade Interna Bruta (FIB/GNH) em 9 domínios equilibrados — incluindo bem-estar psicológico, uso do tempo, vitalidade comunitária, diversidade ecológica e boa governança — com limiares de suficiência.",
    usageAndLimitPtBr:
      "Fundamento oficial para conectar Eixo 2 (Sustentabilidade/ODS) e Eixo 5 (Políticas Públicas) sem romantizar ou simplificar o método.",
    officialUrl: "https://ophi.org.uk/",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["fib", "gnh", "butao", "karma ura", "uso do tempo", "sustentabilidade", "politicas publicas"],
  },
  {
    id: "sarracino-2017-growth-trust",
    code: "P08",
    title: "When Does Economic Growth Improve Life Satisfaction? Social Trust and Income Inequality in 46 Countries",
    authors: "Mikucka, M., Sarracino, F., & Dubrow, J. K. (Keynote ISQOLS Buenos Aires 2026)",
    year: 2017,
    venue: "World Development",
    evidenceLevel: "N2",
    design: "Análise multinível em 46 países (1981–2012)",
    causalStage: "mudanca_observada",
    axisNumbers: [3, 5, 7],
    permaPillars: ["R", "M"],
    personas: ["gestor", "empresa", "geral"],
    findingPtBr:
      "O crescimento econômico só se traduz em maior satisfação de vida no longo prazo quando a confiança social não cai e a desigualdade de renda não dispara.",
    usageAndLimitPtBr:
      "Ponte rigorosa entre o Paradoxo de Easterlin (Eixo 3) e políticas de coesão social na América Latina (Eixo 5 e Eixo 7).",
    officialUrl: "https://doi.org/10.1016/j.worlddev.2017.01.002",
    doi: "10.1016/j.worlddev.2017.01.002",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["crescimento economico", "desigualdade", "confianca social", "sarracino", "easterlin", "pib"],
  },

  // ─── 4. CORREÇÕES CIENTÍFICAS OBRIGATÓRIAS PAA (PAA-01 a PAA-04) ───────────
  {
    id: "paa-01-killingsworth-kahneman-2023",
    code: "PAA-01",
    title: "Income and emotional well-being: A conflict resolved (Colaboração Adversarial)",
    authors: "Killingsworth, M. A., Kahneman, D., & Mellers, B.",
    year: 2023,
    venue: "PNAS (Proceedings of the National Academy of Sciences)",
    evidenceLevel: "N2",
    design: "Colaboração adversarial reanalisando experiência em tempo real e distribuição emocional",
    causalStage: "revisao_critica_paa",
    axisNumbers: [3, 1, 7],
    permaPillars: ["P", "M"],
    personas: ["geral", "estudante", "docente", "empresa"],
    findingPtBr:
      "Atualiza o famoso platô de US$ 75 mil/ano (Kahneman & Deaton, 2010): para a maioria das pessoas, o bem-estar emocional continua subindo com a renda (em escala logarítmica), enquanto o platô ocorre especificamente nos ~15–20% menos felizes (onde sofrimento emocional não se resolve apenas com dinheiro).",
    usageAndLimitPtBr:
      "Trava PAA obrigatória sempre que o usuário perguntar se 'dinheiro traz felicidade' ou citar o TED-012 de Kahneman (que no resumo falava em US$ 60k).",
    paaCautionNote:
      "Atualização PAA: o estudo de 2010 indicava US$ 75k/ano (não US$ 60k) e foi revisado pelo próprio Daniel Kahneman em 2023 (PNAS).",
    officialUrl: "https://doi.org/10.1073/pnas.2208661120",
    doi: "10.1073/pnas.2208661120",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["kahneman", "killingsworth", "dinheiro", "renda", "75 mil", "60 mil", "pnas 2023", "felicidade e dinheiro"],
  },
  {
    id: "paa-02-kral-davidson-2022",
    code: "PAA-02",
    title: "Absence of structural brain changes from mindfulness-based stress reduction: Two combined RCTs",
    authors: "Kral, T. R. A., Davis, K., Korponay, C., Hirshberg, M. J., Hoel, R., ..., & Davidson, R. J.",
    year: 2022,
    venue: "Science Advances (Center for Healthy Minds, UW–Madison)",
    evidenceLevel: "N1",
    design: "Dois ensaios clínicos randomizados controlados combinados (grupo MBSR vs. controle ativo e lista de espera)",
    causalStage: "revisao_critica_paa",
    axisNumbers: [1, 4],
    permaPillars: ["V", "P", "E"],
    personas: ["geral", "estudante", "docente"],
    findingPtBr:
      "Um programa padrão de 8 semanas de MBSR em iniciantes NÃO produziu alterações estruturais mensuráveis no volume ou densidade de massa cinzenta frente a controles ativos — embora benefícios psicológicos, funcionais e de bem-estar subjetivo continuem documentados.",
    usageAndLimitPtBr:
      "Trava PAA obrigatória: nunca afirmar que '8 semanas de meditação engrossam o córtex ou aumentam massa cinzenta' citando Hölzel et al. (2011) sem apresentar a replicação controlada de Kral & Davidson (2022).",
    paaCautionNote:
      "Atualização PAA: corrige a afirmação do estudo piloto de Hölzel et al. (2011) com evidência controlada do próprio laboratório de Richard Davidson (2022).",
    officialUrl: "https://doi.org/10.1126/sciadv.abk3316",
    doi: "10.1126/sciadv.abk3316",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["mindfulness", "meditacao", "massa cinzenta", "holzel", "kral", "davidson", "neuroplasticidade", "cerebro"],
  },
  {
    id: "paa-03-brown-sokal-2013",
    code: "PAA-03",
    title: "The Complex Dynamics of Wishful Thinking: The Critical Positivity Ratio",
    authors: "Brown, N. J. L., Sokal, A. D., & Friedman, H. L.",
    year: 2013,
    venue: "American Psychologist",
    evidenceLevel: "N1",
    design: "Auditoria matemática e metodológica da razão crítica de positividade",
    causalStage: "revisao_critica_paa",
    axisNumbers: [1],
    permaPillars: ["P"],
    personas: ["geral", "estudante", "docente"],
    findingPtBr:
      "Refutou a equação diferencial de Lorenz aplicada à 'razão mágica 2,9013:1 (3:1)' de emoções positivas para negativas, preservando porém a validade empírica central da teoria Broaden-and-Build de Barbara Fredrickson.",
    usageAndLimitPtBr:
      "Sempre separar a solidez da teoria Broaden-and-Build da fórmula matemática 3:1 (retratada parcialmente).",
    paaCautionNote:
      "Atualização PAA: nunca ensinar a proporção 3:1 como lei matemática fixa.",
    officialUrl: "https://doi.org/10.1037/a0032850",
    doi: "10.1037/a0032850",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["3 para 1", "fredrickson", "broaden and build", "proporcao positividade", "brown sokal"],
  },
  {
    id: "paa-04-brown-rohrer-2020",
    code: "PAA-04",
    title: "Easy as (Happiness) Pie? A Critical Evaluation of a Popular Model of the Determinants of Well-Being",
    authors: "Brown, N. J. L., & Rohrer, J. M.",
    year: 2020,
    venue: "Journal of Happiness Studies",
    evidenceLevel: "N1",
    design: "Revisão metodológica do modelo 50/40/10 de determinantes da felicidade",
    causalStage: "revisao_critica_paa",
    axisNumbers: [1, 3],
    permaPillars: ["P", "A"],
    personas: ["geral", "estudante", "docente"],
    findingPtBr:
      "Demonstra que a divisão 50% genética / 10% circunstâncias / 40% atividades intencionais (Lyubomirsky, Sheldon & Schkade, 2005) não deve ser tratada como partição estatística literal de variância, mas como heurístico didático que ilustra a margem de agência humana.",
    usageAndLimitPtBr:
      "Sempre rotular o modelo 50/40/10 como heurístico educativo, jamais como porcentagem causal exata.",
    paaCautionNote:
      "Atualização PAA: 50/40/10 é heurístico pedagógico, não lei biométrica fixa.",
    officialUrl: "https://doi.org/10.1007/s10902-019-00128-4",
    doi: "10.1007/s10902-019-00128-4",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["50 40 10", "lyubomirsky", "genetica", "circunstancias", "heuristico", "brown rohrer"],
  },

  // ─── 6. BENCHMARK CIENTÍFICO N1/N2 PAA v3.0 (COBERTURA DOS 7 EIXOS) ────────
  {
    id: "bench-b01-carr-2021-ppi",
    code: "B01",
    title: "Effectiveness of Positive Psychology Interventions: A Systematic Review and Meta-Analysis (347 Estudos)",
    authors: "Carr, A., Cullen, K., Keeney, C., Canning, C., Mooney, O., Chinseallaigh, E., & O'Dowd, A.",
    year: 2021,
    venue: "The Journal of Positive Psychology",
    evidenceLevel: "N1",
    design: "Revisão sistemática e meta-análise de 347 ensaios (N > 72.000 participantes em 41 países)",
    causalStage: "efeito_atribuido",
    axisNumbers: [1, 4],
    permaPillars: ["P", "E", "M", "A"],
    personas: ["geral", "estudante", "docente", "gestor"],
    findingPtBr:
      "Intervenções Psicológicas Positivas (PPIs) produzem efeitos pequenos a moderados, porém consistentes, na elevação de bem-estar e forças de caráter e na redução de sintomas de estresse e ansiedade, com manutenção parcial em follow-ups de 3 meses.",
    usageAndLimitPtBr:
      "Âncora N1 de referência para fundamentar práticas do Eixo 1 e Eixo 4. Limite obrigatório: programas multicomponentes com prática sustentada superam ações pontuais, e PPIs têm escopo educativo/preventivo (não substituem tratamento clínico).",
    officialUrl: "https://doi.org/10.1080/17439760.2020.1818807",
    doi: "10.1080/17439760.2020.1818807",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["carr 2021", "meta-analise", "ppi", "psicologia positiva", "intervencoes positivas", "bem-estar", "347 estudos"],
  },
  {
    id: "bench-b02-bratman-2019-nature",
    code: "B02",
    title: "Nature and Mental Health: An Ecosystem Service Perspective",
    authors: "Bratman, G. N., Anderson, C. B., Berman, M. G., Cochran, B., de Vries, S., Flanders, J., ... & Daily, G. C.",
    year: 2019,
    venue: "Science Advances",
    evidenceLevel: "N1",
    design: "Síntese interdisciplinar consensual de evidências experimentais e epidemiológicas em neurociência ambiental",
    causalStage: "mudanca_observada",
    axisNumbers: [2, 7],
    permaPillars: ["V", "P", "M"],
    personas: ["geral", "estudante", "docente", "gestor"],
    findingPtBr:
      "Consolida o consenso científico de que contato regular com ambientes naturais associa-se à redução de estresse fisiológico, menor ruminação cognitiva, recuperação atencional e maior afeto positivo, justificando áreas verdes como infraestrutura de saúde pública urbana.",
    usageAndLimitPtBr:
      "Base de alto impacto para conectar Biofilia, Cidades Felizes e ODS 11/13/15 no Eixo 2. Limite: o efeito depende de acesso seguro e equitativo a áreas verdes, não substituindo políticas urbanas nem cuidado clínico.",
    officialUrl: "https://doi.org/10.1126/sciadv.aax0903",
    doi: "10.1126/sciadv.aax0903",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["bratman 2019", "science advances", "natureza", "biofilia", "cidades felizes", "areas verdes", "saude mental"],
  },
  {
    id: "bench-b03-avey-2011-psycap",
    code: "B03",
    title: "Meta-Analysis of the Impact of Positive Psychological Capital on Employee Attitudes, Behaviors, and Performance",
    authors: "Avey, J. B., Reichard, R. J., Luthans, F., & Mhatre, K. H.",
    year: 2011,
    venue: "Human Resource Development Quarterly",
    evidenceLevel: "N1",
    design: "Meta-análise de 51 amostras independentes (N = 12.567 trabalhadores)",
    causalStage: "mudanca_observada",
    axisNumbers: [3, 6],
    permaPillars: ["A", "E", "M"],
    personas: ["empresa", "gestor", "geral"],
    findingPtBr:
      "Demonstra associações positivas robustas entre Capital Psicológico (PsyCap — Esperança, Autoeficácia, Resiliência e Otimismo realista) e satisfação no trabalho, bem-estar psicológico e desempenho, além de correlação negativa com cinismo, estresse e intenção de rotatividade.",
    usageAndLimitPtBr:
      "Fundamenta diretamente o Módulo 3 do Eixo 3 (PsyCap) e Liderança Positiva (Eixo 6). Limite obrigatório: parte relevante das amostras é correlacional; desenvolver PsyCap não compensa metas abusivas ou falta de segurança psicológica.",
    officialUrl: "https://doi.org/10.1002/hrdq.20070",
    doi: "10.1002/hrdq.20070",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["psycap", "capital psicologico", "luthans", "avey 2011", "autoeficacia", "resiliencia", "lideranca positiva"],
  },
  {
    id: "bench-b04-yeager-2019-mindset",
    code: "B04",
    title: "A National Experiment Reveals Where a Growth Mindset Improves Achievement",
    authors: "Yeager, D. S., Hanselman, P., Walton, G. M., Murray, J. S., Crosnoe, R., Muller, C., ... & Dweck, C. S.",
    year: 2019,
    venue: "Nature",
    evidenceLevel: "N1",
    design: "Ensaio randomizado nacional representativo nos EUA (N = 12.490 estudantes do 9º ano em 65 escolas)",
    causalStage: "efeito_atribuido",
    axisNumbers: [4],
    permaPillars: ["A", "E"],
    personas: ["estudante", "docente", "gestor", "familia"],
    findingPtBr:
      "Uma intervenção breve e escalável de Mentalidade de Crescimento melhorou notas entre estudantes de menor desempenho inicial e aumentou a matrícula em matemática avançada — mas o efeito foi substancialmente maior em escolas cujo clima de pares apoiava desafios.",
    usageAndLimitPtBr:
      "Referência padrão-ouro (Nature) para o Eixo 4 (Módulo 5). Limite PAA obrigatório: mentalidade de crescimento NÃO é solução mágica individual; depende fortemente do ambiente escolar, apoio docente e recursos pedagógicos.",
    paaCautionNote:
      "Nuance PAA (Yeager et al., 2019 · Nature): efeitos de Growth Mindset são reais porém heterogêneos e dependem criticamente de um clima escolar acolhedor ao erro construtivo.",
    officialUrl: "https://doi.org/10.1038/s41586-019-1466-y",
    doi: "10.1038/s41586-019-1466-y",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["yeager 2019", "dweck", "growth mindset", "mentalidade de crescimento", "nature", "educacao positiva", "escola"],
  },
  {
    id: "bench-b05-crede-2017-grit",
    code: "B05",
    title: "Much Ado About Grit: A Meta-Analytic Synthesis of the Grit Literature",
    authors: "Credé, M., Tynan, M. C., & Harms, P. D.",
    year: 2017,
    venue: "Journal of Personality and Social Psychology",
    evidenceLevel: "N1",
    design: "Meta-análise crítica de 88 amostras independentes (N = 66.807 participantes)",
    causalStage: "revisao_critica_paa",
    axisNumbers: [4, 3],
    permaPillars: ["A", "E"],
    personas: ["estudante", "docente", "gestor", "geral"],
    findingPtBr:
      "Mostra que o componente 'perseverança de esforço' explica muito mais desempenho acadêmico do que 'consistência de interesse' e apresenta forte sobreposição com o traço de conscienciosidade (Big Five).",
    usageAndLimitPtBr:
      "Essencial no Eixo 4 (Módulo 5) para ensinar Grit com rigor científico, evitando culpabilizar estudantes em contextos de vulnerabilidade estrutural.",
    paaCautionNote:
      "Revisão crítica PAA (Credé et al., 2017): Grit tem efeito modesto quando controlado por conscienciosidade; perseverança importa mais que paixão fixa e jamais substitui equidade de oportunidades.",
    officialUrl: "https://doi.org/10.1037/pspp0000102",
    doi: "10.1037/pspp0000102",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["crede 2017", "grit", "garra", "duckworth", "perseveranca", "conscienciosidade", "meta-analise"],
  },
  {
    id: "bench-b06-holt-lunstad-2015-loneliness",
    code: "B06",
    title: "Loneliness and Social Isolation as Risk Factors for Mortality: A Meta-Analytic Review",
    authors: "Holt-Lunstad, J., Smith, T. B., Baker, M., Harris, T., & Stephenson, D.",
    year: 2015,
    venue: "Perspectives on Psychological Science",
    evidenceLevel: "N1",
    design: "Meta-análise longitudinal de 70 estudos prospectivos (N > 3,4 milhões de participantes, média de 7 anos de seguimento)",
    causalStage: "mudanca_observada",
    axisNumbers: [7, 1],
    permaPillars: ["R", "V"],
    personas: ["geral", "estudante", "docente", "gestor", "familia"],
    findingPtBr:
      "Isolamento social objetivo (+29%), solidão subjetiva (+26%) e morar sozinho (+32%) associam-se a aumentos estatisticamente consistentes na probabilidade de mortalidade precoce, colocando a conexão social como determinante prioritário de saúde pública.",
    usageAndLimitPtBr:
      "Complementa o Estudo de Harvard (85 anos) e o WHR 2025 no Eixo 7 (Módulo 4) e no Pilar R do PERMA+V. Limite: dados prospectivos observacionais mostram risco populacional robusto, não determinismo individual.",
    officialUrl: "https://doi.org/10.1177/1745691614568352",
    doi: "10.1177/1745691614568352",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["holt-lunstad", "solidao", "isolamento social", "conexao", "relacionamentos", "mortalidade", "saude publica"],
  },
  {
    id: "bench-b07-aknin-2020-prosocial",
    code: "B07",
    title: "Does Spending Money on Others Promote Happiness? A Registered Replication Report",
    authors: "Aknin, L. B., Dunn, E. W., Proulx, J., Lok, I., & Norton, M. I.",
    year: 2020,
    venue: "Journal of Personality and Social Psychology",
    evidenceLevel: "N1",
    design: "Relatório de replicação pré-registrada com grandes amostras experimentais",
    causalStage: "efeito_atribuido",
    axisNumbers: [7, 5],
    permaPillars: ["R", "M", "P"],
    personas: ["geral", "estudante", "docente", "gestor"],
    findingPtBr:
      "Confirma que atos pró-sociais elevam o bem-estar emocional sobretudo quando combinam três condições: escolha voluntária (autonomia), conexão social real com quem recebe e impacto visível da ajuda.",
    usageAndLimitPtBr:
      "Fundamenta diretamente 'Cuidado e Partilha' no Eixo 7 (Módulos 2 e 3) e refina as palestras de Michael Norton (TED-021) e Elizabeth Dunn (TED-022). Limite: doação coagida ou desconectada tende a gerar efeito nulo.",
    officialUrl: "https://doi.org/10.1037/pspa0000191",
    doi: "10.1037/pspa0000191",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["aknin 2020", "prosocial", "generosidade", "partilha", "caring and sharing", "dunn", "norton", "altruismo"],
  },
];

/**
 * Síntese 100% AUTORAL em PT-BR dos 6 domínios DRIVER
 * Inspiração taxonômica: Work Wellbeing Playbook 2.0 (Oxford Wellbeing Research Centre & World Wellbeing Movement, 2025).
 * Conformidade estrita CC BY-NC-ND 4.0: zero reprodução literal de textos, slides ou tabelas originais.
 */
export const DRIVER_DOMAINS_AUTHORIAL: readonly DriverDomainSynthesis[] = [
  {
    id: "driver-d-development",
    letter: "D",
    code: "DRIVER-D",
    namePtBr: "Desenvolvimento e Segurança",
    originalDomainEn: "Development & Security",
    subDriversPtBr: ["Realização e progresso claro", "Aprendizagem contínua", "Segurança psicológica e estabilidade no emprego"],
    authorialSummaryPtBr:
      "Organizações que clarificam metas, investem em requalificação (inclusive na transição para IA) e comunicam com transparência sobre estabilidade preservam a motivação e reduzem a ansiedade ocupacional.",
    nr1BridgePtBr:
      "Mitiga riscos psicossociais ligados à insegurança laboral, ausência de perspectiva e ambiguidade de metas (NR-1).",
    axisNumbers: [6, 3],
    permaPillars: ["A", "E"],
    citation: "Regier, Cunningham, Fleming, Kirienko, Kaats & De Neve (2025) — Oxford Wellbeing Research Centre / WWM",
    officialUrl: "https://worldwellbeingmovement.org/",
    licensePolicy: "citation-only-cc-by-nc-nd",
    paaVerified: true,
  },
  {
    id: "driver-r-relationships",
    letter: "R",
    code: "DRIVER-R",
    namePtBr: "Relacionamentos e Liderança",
    originalDomainEn: "Relationships",
    subDriversPtBr: ["Reconhecimento genuíno", "Inclusão e pertencimento", "Apoio da equipe", "Confiança", "Gestão cotidiana", "Liderança ética"],
    authorialSummaryPtBr:
      "A qualidade da gestão direta, o senso de pertencimento e o reconhecimento específico constituem alguns dos preditores mais consistentes de engajamento e retenção sustentável.",
    nr1BridgePtBr:
      "Previne assédio, isolamento relacional, baixa confiança e conflitos crônicos no inventário de riscos psicossociais (NR-1).",
    axisNumbers: [6, 7],
    permaPillars: ["R", "P"],
    citation: "Regier, Cunningham, Fleming, Kirienko, Kaats & De Neve (2025) — Oxford Wellbeing Research Centre / WWM",
    officialUrl: "https://worldwellbeingmovement.org/",
    licensePolicy: "citation-only-cc-by-nc-nd",
    paaVerified: true,
  },
  {
    id: "driver-i-independence",
    letter: "I",
    code: "DRIVER-I",
    namePtBr: "Independência e Flexibilidade",
    originalDomainEn: "Independence & Flexibility",
    subDriversPtBr: ["Flexibilidade de tempo e local", "Voz ativa do colaborador", "Autonomia na execução"],
    authorialSummaryPtBr:
      "Conceder margem real de decisão sobre como realizar tarefas e escutar sugestões com retorno visível eleva o senso de agência e diminui o desgaste frente a altas demandas.",
    nr1BridgePtBr:
      "Ataca diretamente o fator de risco de baixa autonomia decisória e microgerenciamento crônico (NR-1).",
    axisNumbers: [6, 3],
    permaPillars: ["E", "A"],
    citation: "Regier, Cunningham, Fleming, Kirienko, Kaats & De Neve (2025) — Oxford Wellbeing Research Centre / WWM",
    officialUrl: "https://worldwellbeingmovement.org/",
    licensePolicy: "citation-only-cc-by-nc-nd",
    paaVerified: true,
  },
  {
    id: "driver-v-variety",
    letter: "V",
    code: "DRIVER-V",
    namePtBr: "Variedade, Propósito e Energia",
    originalDomainEn: "Variety & Fulfilment",
    subDriversPtBr: ["Energia e recuperação no expediente", "Propósito e utilidade do trabalho", "Desenho operacional equilibrado"],
    authorialSummaryPtBr:
      "Conectar tarefas cotidianas ao impacto humano real e proteger pausas de recuperação evita a alienação e sustenta a vitalidade física e cognitiva ao longo da semana.",
    nr1BridgePtBr:
      "Reduz monotonia extrema, perda de sentido e fadiga acumulada por desenho operacional disfuncional (NR-1).",
    axisNumbers: [6, 2, 1],
    permaPillars: ["M", "V", "E"],
    citation: "Regier, Cunningham, Fleming, Kirienko, Kaats & De Neve (2025) — Oxford Wellbeing Research Centre / WWM",
    officialUrl: "https://worldwellbeingmovement.org/",
    licensePolicy: "citation-only-cc-by-nc-nd",
    paaVerified: true,
  },
  {
    id: "driver-e-earnings",
    letter: "E",
    code: "DRIVER-E",
    namePtBr: "Remuneração e Benefícios Justos",
    originalDomainEn: "Earnings & Benefits",
    subDriversPtBr: ["Justiça salarial", "Estabilidade financeira básica", "Benefícios aderentes às necessidades reais"],
    authorialSummaryPtBr:
      "Sem remuneração digna e equidade percebida, programas de bem-estar perdem credibilidade; segurança financeira básica é pré-condição para florescimento no trabalho.",
    nr1BridgePtBr:
      "Reforça o princípio de justiça organizacional e previne percepção de desequilíbrio esforço-recompensa (NR-1).",
    axisNumbers: [6, 3, 5],
    permaPillars: ["A", "V"],
    citation: "Regier, Cunningham, Fleming, Kirienko, Kaats & De Neve (2025) — Oxford Wellbeing Research Centre / WWM",
    officialUrl: "https://worldwellbeingmovement.org/",
    licensePolicy: "citation-only-cc-by-nc-nd",
    paaVerified: true,
  },
  {
    id: "driver-r2-risk",
    letter: "R2",
    code: "DRIVER-R2",
    namePtBr: "Risco, Saúde e Segurança",
    originalDomainEn: "Risk, Health & Safety",
    subDriversPtBr: ["Gestão do estresse ocupacional", "Prevenção de sobrecarga de trabalho", "Segurança física e psicossocial"],
    authorialSummaryPtBr:
      "O cuidado efetivo começa reduzindo demandas crônicas excessivas, picos insustentáveis e exposição a riscos — seguindo o ciclo estruturado Mensurar → Compreender → Agir.",
    nr1BridgePtBr:
      "Núcleo direto do Programa de Gerenciamento de Riscos (PGR/NR-1) para fatores psicossociais mensuráveis.",
    axisNumbers: [6],
    permaPillars: ["V", "P"],
    citation: "Regier, Cunningham, Fleming, Kirienko, Kaats & De Neve (2025) — Oxford Wellbeing Research Centre / WWM",
    officialUrl: "https://worldwellbeingmovement.org/",
    licensePolicy: "citation-only-cc-by-nc-nd",
    paaVerified: true,
  },
];

export const TRANSFER_ACTIONS_A01_A08: readonly TransferActionRecord[] = [
  {
    id: "action-a01",
    code: "A01",
    titlePtBr: "Rever um ponto de sobrecarga real",
    quadrant: "Mensurar · RH e SST",
    audience: ["empresa", "gestor"],
    howToTestPtBr: "Mapear uma tarefa com picos crônicos e ouvir a equipe sobre volume, prazo e autonomia antes de redesenhar o processo.",
    whatToTrackPtBr: "Carga percebida e indicadores operacionais no mesmo recorte e janela temporal.",
    causalBoundaryPtBr: "Avaliar separadamente execução do ajuste e mudança observada no recorte.",
    sourceCodes: ["I01", "I04", "I05", "P04", "P07"],
    axisNumbers: [6],
    permaPillars: ["V", "A"],
    paaVerified: true,
  },
  {
    id: "action-a02",
    code: "A02",
    titlePtBr: "Escutar a equipe e dar retorno concreto",
    quadrant: "Transformar · Liderança, Equipe e RH",
    audience: ["empresa", "gestor"],
    howToTestPtBr: "Coletar temas coletivos, priorizar uma medida viável, definir responsável e devolver atualização transparente ao grupo.",
    whatToTrackPtBr: "Percepção agregada de escuta ativa e evidência de ação executada.",
    causalBoundaryPtBr: "Evitar promessas inexequíveis que rompam o contrato psicológico (Rousseau).",
    sourceCodes: ["I02", "I03", "M07", "P02"],
    axisNumbers: [6, 3],
    permaPillars: ["R", "E"],
    paaVerified: true,
  },
  {
    id: "action-a03",
    code: "A03",
    titlePtBr: "Praticar uma decisão em caso curto realista",
    quadrant: "Trilhas · Educar",
    audience: ["empresa", "docente", "estudante", "gestor"],
    howToTestPtBr: "Apresentar um caso curto por papel, solicitar escolha, oferecer feedback fundamentado e propor tarefa aplicável na rotina.",
    whatToTrackPtBr: "Aplicação confirmada na rotina em janela definida, em métricas agregadas.",
    causalBoundaryPtBr: "Distinguir compreensão conceitual de transferência comportamental observada.",
    sourceCodes: ["T01", "T02", "T03", "T04"],
    axisNumbers: [4, 6],
    permaPillars: ["E", "A"],
    paaVerified: true,
  },
  {
    id: "action-a04",
    code: "A04",
    titlePtBr: "Experimentar prática voluntária de vitalidade ou conexão",
    quadrant: "Educar · Colaborador e Liderança",
    audience: ["geral", "empresa", "estudante", "docente"],
    howToTestPtBr: "Combinar uma pausa voluntária entre blocos ou momento acessível de convivência com duração e revisão combinadas.",
    whatToTrackPtBr: "Aceitabilidade, adesão voluntária e percepção qualitativa de recuperação.",
    causalBoundaryPtBr: "Participação sempre voluntária; nunca substituir ajuste de sobrecarga por pausa isolada.",
    sourceCodes: ["W03", "W04", "W05", "T02"],
    axisNumbers: [1, 4, 6, 7],
    permaPillars: ["V", "R", "P"],
    paaVerified: true,
  },
  {
    id: "action-a05",
    code: "A05",
    titlePtBr: "Aplicar uma força de caráter em tarefa escolhida",
    quadrant: "Educar e Praticar · Colaborador / Estudante",
    audience: ["estudante", "docente", "empresa", "geral"],
    howToTestPtBr: "Escolher uma situação concreta da semana, selecionar 1 força VIA e testar uma micro-ação alinhada com breve reflexão.",
    whatToTrackPtBr: "Clareza na descrição do uso da força e percepção de engajamento na tarefa.",
    causalBoundaryPtBr: "Efeito fortalecido quando combinado a autonomia mínima no desenho da tarefa.",
    sourceCodes: ["T05", "T06"],
    axisNumbers: [1, 3, 4, 6],
    permaPillars: ["E", "M", "A"],
    paaVerified: true,
  },
  {
    id: "action-a06",
    code: "A06",
    titlePtBr: "Validar cobertura psicométrica antes de prever tendências",
    quadrant: "Evoluir · Pesquisa, RH e Governança",
    audience: ["gestor", "empresa"],
    howToTestPtBr: "Definir construtos, janelas, critérios de elegibilidade, supressão de privacidade e sensibilidade de pesos antes de extrapolar índices.",
    whatToTrackPtBr: "Estabilidade do indicador composto e erro de previsão frente a uma linha de base simples.",
    causalBoundaryPtBr: "Não importar pesos de rankings nacionais (WHR) para índices organizacionais internos.",
    sourceCodes: ["M01", "M02", "M03", "M04", "P09"],
    axisNumbers: [6, 7, 5],
    permaPillars: ["A"],
    paaVerified: true,
  },
  {
    id: "action-a07",
    code: "A07",
    titlePtBr: "Distinguir execução, mudança observada e efeito atribuído",
    quadrant: "Provar e Evoluir · Governança",
    audience: ["gestor", "empresa"],
    howToTestPtBr: "Registrar previamente hipótese, população, comparador, medida, fonte e janela; separar adaptações do plano da evidência final.",
    whatToTrackPtBr: "Desfecho pré-especificado reportado com contexto e incerteza.",
    causalBoundaryPtBr: "Piloto inicial mede viabilidade; prova de efeito exige amostra e comparador compatíveis.",
    sourceCodes: ["M07", "M08", "I03", "E03"],
    axisNumbers: [6, 3],
    permaPillars: ["A"],
    paaVerified: true,
  },
  {
    id: "action-a08",
    code: "A08",
    titlePtBr: "Simular ponto de equilíbrio econômico (P&L) com premissas abertas",
    quadrant: "Valorar · RH, Operações e Finanças",
    audience: ["empresa", "gestor"],
    howToTestPtBr: "Informar custo da intervenção, custo evitável por unidade e horizonte para calcular o ponto de equilíbrio sem dupla contagem.",
    whatToTrackPtBr: "Sensibilidade por premissa isolada, distinguindo caixa direto de oportunidade econômica.",
    causalBoundaryPtBr: "Sempre rotular como simulação de cenários, nunca como ROI garantido antes da medição local.",
    sourceCodes: ["E01", "E02", "E03"],
    axisNumbers: [3, 6],
    permaPillars: ["A"],
    paaVerified: true,
  },
];

export const LEGAL_RIGHTS_ANCHORS: readonly LegalNormRecord[] = [
  {
    id: "legal-d01-un-65-309",
    code: "D01",
    titlePtBr: "Resolução ONU A/RES/65/309 — Felicidade: rumo a uma abordagem holística do desenvolvimento",
    year: 2011,
    instrumentType: "Resolução da Assembleia Geral das Nações Unidas (Soft Law)",
    legalStatus: "soft-law-un",
    summaryPtBr:
      "Convida os Estados-membros a elaborar indicadores complementares ao PIB que captem a importância da busca da felicidade e do bem-estar nas políticas públicas.",
    mandatoryPaaRulePtBr:
      "Explicitar que se trata de agenda internacional de política pública (soft law), não criando obrigação jurídica direta de 'resultado de felicidade' em contratos individuais de trabalho.",
    officialUrl: "https://digitallibrary.un.org/record/715187",
    axisNumbers: [5, 7],
    paaVerified: true,
  },
  {
    id: "legal-d02-pec-19-2010",
    code: "D02",
    titlePtBr: "PEC 19/2010 ('PEC da Felicidade' no Brasil — Proposição Arquivada em 2014)",
    year: 2010,
    instrumentType: "Proposta de Emenda à Constituição — Senado Federal",
    legalStatus: "archived-bill-2014",
    summaryPtBr:
      "Propôs incluir expressamente a busca da felicidade no art. 6º da Constituição Federal de 1988. O registro oficial do Senado Federal confirma o ARQUIVAMENTO definitivo em 2014.",
    mandatoryPaaRulePtBr:
      "TRAVA PAA OBRIGATÓRIA: jamais afirmar que a PEC 19/2010 foi aprovada ou integra o texto constitucional vigente; toda menção deve declarar explicitamente seu arquivamento em 2014 e distinguir história legislativa de norma vigente.",
    officialUrl: "https://www25.senado.leg.br/web/atividade/materias/-/materia/97622",
    axisNumbers: [5],
    paaVerified: true,
  },
  {
    id: "legal-d03-jurisprudencia-2026",
    code: "D03",
    titlePtBr: "O direito fundamental à busca da felicidade na jurisprudência dos Tribunais Superiores no Brasil",
    year: 2026,
    instrumentType: "Pesquisa jurídica / interpretação doutrinária",
    legalStatus: "legal-doctrine-2026",
    summaryPtBr:
      "Analisa como o princípio da busca da felicidade é empregado como vetor argumentativo vinculado à dignidade da pessoa humana em decisões de Tribunais Superiores (ex.: reconhecimento de direitos da personalidade e famílias).",
    mandatoryPaaRulePtBr:
      "Distinguir interpretação doutrinária de precedente vinculante; qualquer afirmação sobre obrigação legal concreta requer consulta ao acórdão específico e revisão jurídica.",
    officialUrl: "https://portal.stf.jus.br/",
    axisNumbers: [5],
    paaVerified: true,
  },
  {
    id: "legal-d04-dudh-1948",
    code: "D04",
    titlePtBr: "Declaração Universal dos Direitos Humanos — Arts. 23 e 24 (Trabalho Digno, Descanso e Lazer)",
    year: 1948,
    instrumentType: "Declaração Internacional de Direitos Humanos (ONU)",
    legalStatus: "human-rights-declaration",
    summaryPtBr:
      "Consagra o direito ao trabalho em condições justas e favoráveis (Art. 23) e o direito ao repouso, ao lazer e à limitação razoável da jornada (Art. 24).",
    mandatoryPaaRulePtBr:
      "Ancora a comunicação institucional em condições verificáveis de trabalho digno e participação voluntária sem pressão.",
    officialUrl: "https://www.un.org/en/about-us/universal-declaration-of-human-rights",
    axisNumbers: [5, 6],
    paaVerified: true,
  },
];

export const KNOWLEDGE_GOVERNANCE_MANIFEST = {
  version: "3.0.0-paa",
  auditedAt: "2026-11-29",
  rejectedSources: [
    {
      name: "repository_105_articles.json",
      reason: "105/105 sem DOI, 105/105 autores truncados/vazios e 92/105 periódicos indefinidos por falha de regex.",
      action: "Rejeitado integralmente para ingestão na RAG.",
    },
  ],
  restrictedLicenseCompliance: [
    {
      name: "Work Wellbeing Playbook 2.0 (Oxford / WWM, 2025)",
      license: "CC BY-NC-ND 4.0",
      complianceRule: "Zero cópia literal; apenas metadados, links oficiais e síntese autoral PT-BR dos 6 domínios DRIVER.",
    },
  ],
} as const;
