/**
 * Expansão Tier-1 da RAG Híbrida v4.0 (PAA v4.0)
 *
 * Contém:
 * 1. TIER1_ACADEMIC_EXPANSION (28 artigos/meta-análises mais citados N1/N2 — 4 por eixo)
 * 2. ACADEMIC_OPEN_RESOURCES (21 recursos abertos verificados de Yale, Harvard, Oxford,
 *    UC Berkeley GGSC, OCDE, CASEL, OMS/OIT, Gallup e WEAll — 3 por eixo)
 * 3. LEARNING_SCIENCE_TECHNIQUES (6 técnicas de Ciência da Aprendizagem & Neuroaprendizagem)
 *
 * Arquitetura 100% isomórfica (zero DOM, zero importações de mídia).
 */

import type {
  CanonicalEvidenceRecord,
  EcosystemPersona,
  PermaPillar,
} from "./canonicalEvidenceRegistry.ts";

export interface AcademicOpenResource {
  readonly id: string;
  readonly code: string;
  readonly titlePtBr: string;
  readonly institution: string;
  readonly format: "curso_aberto" | "observatorio_dados" | "guia_institucional" | "palestra_academica";
  readonly axisNumbers: readonly number[];
  readonly permaPillars: readonly PermaPillar[];
  readonly personas: readonly EcosystemPersona[];
  readonly summaryPtBr: string;
  readonly learningBridgePtBr: string;
  readonly officialUrl: string;
  readonly paaVerified: true;
  readonly keywords: readonly string[];
}

export interface LearningScienceTechnique {
  readonly id:
    | "retrieval_practice"
    | "spaced_repetition"
    | "interleaving"
    | "elaborative_interrogation"
    | "dual_coding"
    | "cognitive_load";
  readonly namePtBr: string;
  readonly anchorCitation: string;
  readonly effectSummaryPtBr: string;
  readonly alegriaRulePtBr: string;
}

export const LEARNING_SCIENCE_TECHNIQUES: readonly LearningScienceTechnique[] = [
  {
    id: "retrieval_practice",
    namePtBr: "Prática de Recuperação Ativa (Testing Effect)",
    anchorCitation: "Roediger, H. L. & Karpicke, J. D. (2006). Psychological Science, 17(3), 249–255.",
    effectSummaryPtBr:
      "Evocar informações da memória antes de reler produz retenção de longo prazo substancialmente superior ao estudo passivo.",
    alegriaRulePtBr:
      "Quando o aluno pedir revisão ou teste, formular 1 pergunta de evocação sem consulta antes de entregar a síntese completa.",
  },
  {
    id: "spaced_repetition",
    namePtBr: "Prática Distribuída & Repetição Espaçada (SM-2)",
    anchorCitation: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D. (2006). Psychological Bulletin, 132(3), 354–380.",
    effectSummaryPtBr:
      "Distribuir revisões em intervalos crescentes (1d → 3d → 7d → 14d) consolida a memória sem sobrecarregar a atenção.",
    alegriaRulePtBr:
      "Indicar quando rever o conceito e adaptar a dificuldade conforme a autopercepção de facilidade do aprendiz.",
  },
  {
    id: "interleaving",
    namePtBr: "Intercalação entre Domínios (Interleaving)",
    anchorCitation: "Rohrer, D. (2012). Educational Psychology Review, 24(3), 355–367.",
    effectSummaryPtBr:
      "Alternar problemas e conceitos correlatos de diferentes eixos melhora discriminação conceitual e transferência.",
    alegriaRulePtBr:
      "Ao fechar uma explicação substantiva, criar 1 ponte explícita entre o eixo atual e outro eixo da Formação.",
  },
  {
    id: "elaborative_interrogation",
    namePtBr: "Interrogação Elaborativa & Método Socrático",
    anchorCitation: "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. & Willingham, D. T. (2013). Psychological Science in the Public Interest, 14(1), 4–58.",
    effectSummaryPtBr:
      "Perguntar 'por que este mecanismo funciona?' e 'em qual contexto falha?' integra novos fatos a esquemas prévios.",
    alegriaRulePtBr:
      "No modo socrático, conduzir o aluno por perguntas graduais (mecanismo → limite metodológico → aplicação real).",
  },
  {
    id: "dual_coding",
    namePtBr: "Codificação Dual (Verbal + Visual/Estrutural)",
    anchorCitation: "Mayer, R. E. (2009). Multimedia Learning (2nd ed.). Cambridge University Press; Paivio (1986).",
    effectSummaryPtBr:
      "Combinar explicação concisa com quadros comparativos, escadas visuais ou metáforas concretas amplia compreensão.",
    alegriaRulePtBr:
      "Alternar prosa clara com tabelas comparativas breves ou cartões de síntese prática quando o tema envolver múltiplos fatores.",
  },
  {
    id: "cognitive_load",
    namePtBr: "Gestão da Carga Cognitiva (Chunking)",
    anchorCitation: "Sweller, J., Ayres, P. & Kalyuga, S. (2011). Cognitive Load Theory. Springer.",
    effectSummaryPtBr:
      "Limitar a sobrecarga extrínseca organizando conceitos novos em 2–3 blocos claros evita fadiga de memória de trabalho.",
    alegriaRulePtBr:
      "Estruturar respostas densas em no máximo 3 ideias-âncora numeradas antes de oferecer aprofundamento opcional.",
  },
];

export const TIER1_ACADEMIC_EXPANSION: readonly CanonicalEvidenceRecord[] = [
  // ─── EIXO 1 · CIÊNCIA DA FELICIDADE & FLORESCIMENTO ────────────────────────
  {
    id: "t1-e1-seligman-csikszentmihalyi-2000",
    code: "T1-E1-01",
    title: "Positive Psychology: An Introduction (Artigo Fundacional — 30.000+ citações)",
    authors: "Seligman, M. E. P. & Csikszentmihalyi, M.",
    year: 2000,
    venue: "American Psychologist, 55(1), 5–14",
    evidenceLevel: "N1",
    design: "Artigo programático seminal revisado por pares (edição especial APA)",
    causalStage: "execucao",
    axisNumbers: [1],
    permaPillars: ["P", "E", "M"],
    personas: ["geral", "estudante", "docente", "gestor"],
    findingPtBr:
      "Estabelece a agenda empírica da Psicologia Positiva em três níveis — experiências subjetivas valorizadas, traços individuais positivos e instituições cívicas — complementando (não substituindo) a psicologia clínica.",
    usageAndLimitPtBr:
      "Marco histórico de referência do Eixo 1. Limite: não é um ensaio clínico; deve ser combinado com meta-análises posteriores (Bolier 2013; Carr 2021).",
    officialUrl: "https://doi.org/10.1037/0003-066X.55.1.5",
    doi: "10.1037/0003-066X.55.1.5",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["seligman", "csikszentmihalyi", "psicologia positiva", "2000", "american psychologist", "florescimento"],
  },
  {
    id: "t1-e1-diener-1999",
    code: "T1-E1-02",
    title: "Subjective Well-Being: Three Decades of Progress (25.000+ citações)",
    authors: "Diener, E., Suh, E. M., Lucas, R. E. & Smith, H. L.",
    year: 1999,
    venue: "Psychological Bulletin, 125(2), 276–302",
    evidenceLevel: "N1",
    design: "Revisão sistemática de 30 anos de literatura empírica em bem-estar subjetivo",
    causalStage: "mudanca_observada",
    axisNumbers: [1, 7],
    permaPillars: ["P", "M"],
    personas: ["geral", "estudante", "docente"],
    findingPtBr:
      "Consolida a estrutura tripartite do Bem-Estar Subjetivo (satisfação global com a vida, afeto positivo frequente e baixo afeto negativo) e demonstra que fatores demográficos isolados explicam fração modesta da variância total.",
    usageAndLimitPtBr:
      "Referência clássica para diferenciar satisfação cognitiva de estado emocional diário; complementar com estudos longitudinais sobre eventos severos (Lucas, 2007).",
    officialUrl: "https://doi.org/10.1037/0033-2909.125.2.276",
    doi: "10.1037/0033-2909.125.2.276",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["diener", "swb", "bem-estar subjetivo", "satisfacao com a vida", "psychological bulletin"],
  },
  {
    id: "t1-e1-ryff-1989",
    code: "T1-E1-03",
    title: "Happiness Is Everything, or Is It? Explorations on the Meaning of Psychological Well-Being (22.000+ citações)",
    authors: "Ryff, C. D.",
    year: 1989,
    venue: "Journal of Personality and Social Psychology, 57(6), 1069–1081",
    evidenceLevel: "N2",
    design: "Validação psicométrica do modelo eudaimônico de 6 dimensões",
    causalStage: "execucao",
    axisNumbers: [1],
    permaPillars: ["M", "R", "A"],
    personas: ["geral", "estudante", "docente"],
    findingPtBr:
      "Operacionaliza o bem-estar psicológico eudaimônico em 6 dimensões mensuráveis: autoaceitação, relações positivas, autonomia, domínio do ambiente, propósito de vida e crescimento pessoal.",
    usageAndLimitPtBr:
      "Base empírica indispensável para contrastar Eudaimonia e Hedonia no Módulo 1.1 e 1.5.",
    officialUrl: "https://doi.org/10.1037/0022-3514.57.6.1069",
    doi: "10.1037/0022-3514.57.6.1069",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["ryff", "eudaimonia", "proposito", "autonomia", "bem-estar psicologico"],
  },
  {
    id: "t1-e1-bolier-2013",
    code: "T1-E1-04",
    title: "Positive Psychology Interventions: A Meta-Analysis of Randomized Controlled Studies",
    authors: "Bolier, L., Haverman, M., Westerhof, G. J., Riper, H., Smit, F. & Bohlmeijer, E.",
    year: 2013,
    venue: "BMC Public Health, 13, 119",
    evidenceLevel: "N1",
    design: "Meta-análise de 39 ensaios clínicos randomizados (n = 6.139 participantes)",
    causalStage: "efeito_atribuido",
    axisNumbers: [1, 4],
    permaPillars: ["P", "M", "V"],
    personas: ["geral", "estudante", "docente", "gestor"],
    findingPtBr:
      "Demonstra efeitos causais positivos pequenos a moderados das Intervenções de Psicologia Positiva (PPIs) sobre bem-estar subjetivo (d = 0,34), bem-estar psicológico (d = 0,20) e redução de sintomas depressivos (d = 0,23), mantidos parcialmente no follow-up.",
    usageAndLimitPtBr:
      "Evidência N1 para apresentar ganhos realistas (sem promessas mágicas) de intervenções intencionais como gratidão, forças de caráter e savoring.",
    officialUrl: "https://doi.org/10.1186/1471-2458-13-119",
    doi: "10.1186/1471-2458-13-119",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["bolier", "meta-analise", "ppi", "intervencoes", "ecr", "efeito causal", "d=0.34"],
  },

  // ─── EIXO 2 · DESENVOLVIMENTO SUSTENTÁVEL & NATUREZA ───────────────────────
  {
    id: "t1-e2-twohig-bennett-2018",
    code: "T1-E2-01",
    title: "The Health Benefits of the Great Outdoors: A Systematic Review and Meta-Analysis of Greenspace Exposure",
    authors: "Twohig-Bennett, C. & Jones, A.",
    year: 2018,
    venue: "Environmental Research, 166, 628–637",
    evidenceLevel: "N1",
    design: "Revisão sistemática e meta-análise de 143 estudos observacionais e de intervenção (290+ milhões de pessoas)",
    causalStage: "mudanca_observada",
    axisNumbers: [2],
    permaPillars: ["V", "P"],
    personas: ["geral", "estudante", "gestor"],
    findingPtBr:
      "Associa exposição a espaços verdes a reduções estatisticamente significativas em cortisol salivar, frequência cardíaca, pressão diastólica, risco de diabetes tipo II e mortalidade cardiovascular.",
    usageAndLimitPtBr:
      "Corrige a atribuição incorreta dos '143 estudos' a Bratman (2019). Como predomina literatura observacional, descrever como associação robusta apoiada por intervenções agudas.",
    paaCautionNote:
      "Não atribuir os 143 estudos a Bratman et al. (2019): a meta-análise de 143 estudos é de Twohig-Bennett & Jones (2018, Environmental Research).",
    officialUrl: "https://doi.org/10.1016/j.envres.2018.06.030",
    doi: "10.1016/j.envres.2018.06.030",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["twohig-bennett", "143 estudos", "areas verdes", "cortisol", "natureza", "meta-analise"],
  },
  {
    id: "t1-e2-hunter-2019",
    code: "T1-E2-02",
    title: "Urban Nature Experiences Reduce Stress in the Context of Daily Life Based on Salivary Biomarkers",
    authors: "Hunter, M. R., Gillespie, B. W. & Chen, S. Y.-P.",
    year: 2019,
    venue: "Frontiers in Psychology, 10, 722",
    evidenceLevel: "N2",
    design: "Estudo quasi-experimental longitudinal de 8 semanas com biomarcadores salivares (cortisol e alfa-amilase)",
    causalStage: "mudanca_observada",
    axisNumbers: [2],
    permaPillars: ["V", "P"],
    personas: ["geral", "estudante", "empresa"],
    findingPtBr:
      "Identifica que a queda mais eficiente do cortisol salivar ocorre entre 20 e 30 minutos sentando ou caminhando em contato com natureza urbana ('nature pill'), além da curva circadiana normal.",
    usageAndLimitPtBr:
      "Complementa White et al. (2019 — 120 min/semana) com uma dose diária prática de 20–30 minutos.",
    officialUrl: "https://doi.org/10.3389/fpsyg.2019.00722",
    doi: "10.3389/fpsyg.2019.00722",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["hunter", "cortisol", "nature pill", "20 minutos", "30 minutos", "estresse", "natureza urbana"],
  },
  {
    id: "t1-e2-ojala-2012",
    code: "T1-E2-03",
    title: "How Do Children Cope with Global Climate Change? Coping Strategies, Engagement, and Well-Being",
    authors: "Ojala, M.",
    year: 2012,
    venue: "Journal of Environmental Psychology / Environmental Education Research",
    evidenceLevel: "N3",
    design: "Estudos de survey e regressão com crianças e adolescentes suecos",
    causalStage: "mudanca_observada",
    axisNumbers: [2, 4],
    permaPillars: ["M", "A", "P"],
    personas: ["estudante", "docente", "familia"],
    findingPtBr:
      "Distingue três estilos de enfrentamento climático (focado no problema, focado em significado e desengajamento) e mostra que o enfrentamento focado em significado (meaning-focused coping) associa-se simultaneamente a esperança construtiva, maior bem-estar subjetivo e engajamento ambiental.",
    usageAndLimitPtBr:
      "Evitar inventar percentuais fixos como '-40% de eco-ansiedade'; apresentar o mecanismo real de esperança construtiva e agência.",
    paaCautionNote:
      "Ojala (2012) analisa correlações de meaning-focused coping sem reportar um corte fixo de '-40% na eco-ansiedade'.",
    officialUrl: "https://doi.org/10.1080/13504622.2011.637157",
    doi: "10.1080/13504622.2011.637157",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["ojala", "eco-ansiedade", "clima", "meaning-focused coping", "esperanca construtiva"],
  },
  {
    id: "t1-e2-raworth-2017",
    code: "T1-E2-04",
    title: "A Doughnut for the Anthropocene: Humanity's Compass in the 21st Century",
    authors: "Raworth, K.",
    year: 2017,
    venue: "The Lancet Planetary Health, 1(2), e48–e49",
    evidenceLevel: "N3",
    design: "Framework integrativo combinando 12 fundações sociais (ODS) e 9 fronteiras planetárias (Rockström/Steffen)",
    causalStage: "execucao",
    axisNumbers: [2, 5],
    permaPillars: ["M", "V"],
    personas: ["geral", "gestor", "empresa"],
    findingPtBr:
      "Propõe a Economia Donut como bússola para o século XXI: garantir o piso social de dignidade e bem-estar humano sem ultrapassar o teto ecológico do planeta.",
    usageAndLimitPtBr:
      "Excelente síntese para o debate Decrescimento vs. Crescimento Verde (Módulo 2.3) e métricas Além do PIB.",
    officialUrl: "https://doi.org/10.1016/S2542-5196(17)30028-1",
    doi: "10.1016/S2542-5196(17)30028-1",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["raworth", "economia donut", "fronteiras planetarias", "ods", "alem do pib"],
  },

  // ─── EIXO 3 · PROGRESSO SOCIOECONÔMICO & NEUROAPRENDIZAGEM ─────────────────
  {
    id: "t1-e3-krekel-ward-deneve-2019",
    code: "T1-E3-01",
    title: "Employee Wellbeing, Productivity, and Firm Performance (Meta-Análise Gallup/Oxford)",
    authors: "Krekel, C., Ward, G. & De Neve, J.-E.",
    year: 2019,
    venue: "Saïd Business School / University of Oxford Working Paper (Gallup Meta-Analysis)",
    evidenceLevel: "N1",
    design: "Meta-análise de 339 estudos independentes cobrindo 1,88 milhão de trabalhadores em 82.248 unidades de negócio",
    causalStage: "mudanca_observada",
    axisNumbers: [3, 6],
    permaPillars: ["E", "A", "R"],
    personas: ["gestor", "empresa", "geral"],
    findingPtBr:
      "Documenta correlação positiva robusta entre satisfação/bem-estar de funcionários e lealdade de clientes, produtividade da unidade e lucratividade, além de forte correlação negativa com rotatividade (turnover).",
    usageAndLimitPtBr:
      "Empregar junto ao estudo de campo causal de Bellet, De Neve & Ward (2024, +13%) para separar associação em larga escala de causalidade controlada.",
    officialUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3356581",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["krekel", "ward", "de neve", "gallup", "339 estudos", "produtividade", "lucratividade", "turnover"],
  },
  {
    id: "t1-e3-oswald-proto-sgroi-2015",
    code: "T1-E3-02",
    title: "Happiness and Productivity (Experimento Controlado de Warwick)",
    authors: "Oswald, A. J., Proto, E. & Sgroi, D.",
    year: 2015,
    venue: "Journal of Labor Economics, 33(4), 789–822",
    evidenceLevel: "N2",
    design: "Experimentos randomizados em laboratório com indução de afeto positivo e choques reais de vida (n > 700)",
    causalStage: "efeito_atribuido",
    axisNumbers: [3, 1],
    permaPillars: ["P", "A"],
    personas: ["gestor", "empresa", "estudante"],
    findingPtBr:
      "Demonstra que elevações de bem-estar emocional em tarefas cognitivas aumentam a produtividade em aproximadamente 12% em laboratório, enquanto choques negativos recentes (luto/doença familiar) reduzem o desempenho.",
    usageAndLimitPtBr:
      "TRAVA PAA: O valor empírico real de Oswald et al. (2015) é ~12% (NUNCA '+31%'). Para ambientes corporativos reais, complementar com +13% de Bellet, De Neve & Ward (2024).",
    paaCautionNote:
      "Nunca citar '+31%' como achado de Oswald, Proto & Sgroi (2015): o artigo no Journal of Labor Economics encontrou ~12%.",
    officialUrl: "https://doi.org/10.1086/681096",
    doi: "10.1086/681096",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["oswald", "proto", "sgroi", "12%", "produtividade", "warwick", "jole"],
  },
  {
    id: "t1-e3-luthans-2007",
    code: "T1-E3-03",
    title: "Positive Psychological Capital: Measurement and Relationship with Performance and Satisfaction",
    authors: "Luthans, F., Avolio, B. J., Avey, J. B. & Norman, S. M.",
    year: 2007,
    venue: "Personnel Psychology, 60(3), 541–572",
    evidenceLevel: "N2",
    design: "Validação psicométrica e estudo empírico multisite do construto HERO (Hope, Efficacy, Resilience, Optimism)",
    causalStage: "mudanca_observada",
    axisNumbers: [3, 6],
    permaPillars: ["A", "E", "M"],
    personas: ["gestor", "empresa", "estudante"],
    findingPtBr:
      "Demonstra que o fator de ordem superior Capital Psicológico (PsyCap: Esperança, Autoeficácia, Resiliência e Otimismo) prediz desempenho e satisfação no trabalho melhor do que cada componente isolado e é desenvolvível via micro-intervenções.",
    usageAndLimitPtBr:
      "Complementar com a meta-análise de Avey et al. (2011, HRDQ, 51 amostras) para sustentar intervenções HERO em equipes.",
    officialUrl: "https://doi.org/10.1111/j.1744-6570.2007.00083.x",
    doi: "10.1111/j.1744-6570.2007.00083.x",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["luthans", "psycap", "hero", "autoeficacia", "resiliencia", "otimismo", "esperanca"],
  },
  {
    id: "t1-e3-roediger-karpicke-2006",
    code: "T1-E3-04",
    title: "Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention (Ciência da Aprendizagem)",
    authors: "Roediger, H. L. & Karpicke, J. D.",
    year: 2006,
    venue: "Psychological Science, 17(3), 249–255",
    evidenceLevel: "N2",
    design: "Experimentos controlados comparando releitura repetida vs. prática de recuperação ativa",
    causalStage: "efeito_atribuido",
    axisNumbers: [3, 4, 1],
    permaPillars: ["E", "A"],
    personas: ["estudante", "docente", "geral"],
    findingPtBr:
      "Prova que tentar recuperar ativamente um conhecimento da memória (quizzes, flashcards, explicação sem consulta) reduz drasticamente o esquecimento após 1 semana em comparação com reler o texto repetidamente.",
    usageAndLimitPtBr:
      "Fundamento científico direto da Skill `neuro_retrieval_coach` da AlegrIA e das dinâmicas de Quiz e Flashcards Espaçados da plataforma.",
    officialUrl: "https://doi.org/10.1111/j.1467-9280.2006.01693.x",
    doi: "10.1111/j.1467-9280.2006.01693.x",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["roediger", "karpicke", "testing effect", "recuperacao ativa", "neuroaprendizagem", "retencao"],
  },

  // ─── EIXO 4 · EDUCAÇÃO PARA A FELICIDADE & CIÊNCIA DA APRENDIZAGEM ─────────
  {
    id: "t1-e4-dunlosky-2013",
    code: "T1-E4-01",
    title: "Improving Students' Learning With Effective Learning Techniques (Revisão Monográfica — 8.000+ citações)",
    authors: "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. & Willingham, D. T.",
    year: 2013,
    venue: "Psychological Science in the Public Interest, 14(1), 4–58",
    evidenceLevel: "N1",
    design: "Revisão abrangente avaliando 10 técnicas de estudo sob rigor experimental em contextos educacionais",
    causalStage: "efeito_atribuido",
    axisNumbers: [4, 1],
    permaPillars: ["E", "A"],
    personas: ["estudante", "docente", "familia"],
    findingPtBr:
      "Classifica Prática de Recuperação (Testing) e Prática Distribuída (Spacing) como utilidade ALTA; Interrogação Elaborativa, Autoexplicação e Intercalação como MODERADA; e grifar/reler passivamente como utilidade BAIXA.",
    usageAndLimitPtBr:
      "Bússola pedagógica central para treinar a AlegrIA e orientar estudantes/docentes no Eixo 4 sobre como estudar com base em evidências.",
    officialUrl: "https://doi.org/10.1177/1529100612453266",
    doi: "10.1177/1529100612453266",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["dunlosky", "ciencia da aprendizagem", "tecnicas de estudo", "espacamento", "intercalacao", "interrogacao elaborativa"],
  },
  {
    id: "t1-e4-cepeda-2006",
    code: "T1-E4-02",
    title: "Distributed Practice in Verbal Recall Tasks: A Review and Quantitative Synthesis",
    authors: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D.",
    year: 2006,
    venue: "Psychological Bulletin, 132(3), 354–380",
    evidenceLevel: "N1",
    design: "Meta-análise quantitativa de 254 estudos e 839 avaliações de prática espaçada vs. maciça",
    causalStage: "efeito_atribuido",
    axisNumbers: [4],
    permaPillars: ["E", "A"],
    personas: ["estudante", "docente"],
    findingPtBr:
      "Confirma que espaçar sessões de revisão ao longo de dias e semanas aumenta substancialmente a retenção em testes tardios quando comparado ao estudo concentrado na véspera ('cramming').",
    usageAndLimitPtBr:
      "Base empírica do algoritmo SM-2 simplificado integrado aos Flashcards Ativos da Formação.",
    officialUrl: "https://doi.org/10.1037/0033-2909.132.3.354",
    doi: "10.1037/0033-2909.132.3.354",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["cepeda", "repeticao espacada", "sm-2", "memoria", "neuroaprendizagem", "flashcards"],
  },
  {
    id: "t1-e4-norrish-2013",
    code: "T1-E4-03",
    title: "An Applied Framework for Positive Education (Modelo Geelong Grammar School)",
    authors: "Norrish, J. M., Williams, P., O'Connor, M. & Robinson, J.",
    year: 2013,
    venue: "International Journal of Wellbeing, 3(2), 147–161",
    evidenceLevel: "N3",
    design: "Framework escolar sistêmico (Learn It, Live It, Teach It, Embed It) aplicado em escola inteira",
    causalStage: "execucao",
    axisNumbers: [4],
    permaPillars: ["P", "E", "R", "M", "A", "V"],
    personas: ["docente", "gestor", "familia"],
    findingPtBr:
      "Estrutura a Educação Positiva em cultura escolar contínua: formar primeiro os educadores ('Live It'), integrar explicitamente ao currículo ('Teach It') e incorporar às políticas/rotinas escolares ('Embed It').",
    usageAndLimitPtBr:
      "Modelo prático para projetos escolares; combinar com as meta-análises de Durlak (2011) e Cipriano (2023) para mensuração de resultados.",
    officialUrl: "https://doi.org/10.5502/ijw.v3i2.2",
    doi: "10.5502/ijw.v3i2.2",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["norrish", "geelong grammar", "educacao positiva", "live it teach it embed it", "escola"],
  },
  {
    id: "t1-e4-heckman-2006",
    code: "T1-E4-04",
    title: "Skill Formation and the Economics of Investing in Disadvantaged Children",
    authors: "Heckman, J. J.",
    year: 2006,
    venue: "Science, 312(5782), 1900–1902",
    evidenceLevel: "N2",
    design: "Síntese econométrica de experimentos longitudinais na primeira infância (Perry Preschool / Abecedarian)",
    causalStage: "efeito_atribuido",
    axisNumbers: [4, 7, 5],
    permaPillars: ["A", "R", "M"],
    personas: ["docente", "gestor", "familia"],
    findingPtBr:
      "Demonstra que habilidades socioemocionais (não cognitivas) e cognitivas se reforçam mutuamente desde a primeira infância, gerando retornos sociais anuais estimados entre 7% e 10% (e múltiplos elevados ao longo da vida).",
    usageAndLimitPtBr:
      "Fundamenta o investimento em educação socioemocional e economia do cuidado (Eixos 4 e 7), distinguindo retorno social longitudinal de ROI comercial imediato.",
    officialUrl: "https://doi.org/10.1126/science.1128898",
    doi: "10.1126/science.1128898",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["heckman", "primeira infancia", "habilidades socioemocionais", "science", "retorno social"],
  },

  // ─── EIXO 5 · DIREITO CONSTITUCIONAL, CAPACIDADES & POLÍTICAS PÚBLICAS ─────
  {
    id: "t1-e5-sen-1999",
    code: "T1-E5-01",
    title: "Development as Freedom (Abordagem das Capacidades — Prêmio Nobel de Economia)",
    authors: "Sen, A.",
    year: 1999,
    venue: "Oxford University Press",
    evidenceLevel: "N3",
    design: "Fundamento filosófico-econômico normativo da Abordagem das Capacidades",
    causalStage: "normativo_juridico",
    axisNumbers: [5, 2],
    permaPillars: ["M", "A"],
    personas: ["geral", "gestor", "estudante"],
    findingPtBr:
      "Redefine desenvolvimento não como mera expansão do PIB, mas como ampliação das liberdades substantivas ('capacidades') para que as pessoas levem a vida que têm razão para valorizar.",
    usageAndLimitPtBr:
      "Pilar teórico do Eixo 5 e base conceitual do IDH e das políticas públicas de bem-estar.",
    officialUrl: "https://global.oup.com/academic/product/development-as-freedom-9780192893307",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["amartya sen", "capacidades", "liberdade", "desenvolvimento", "direitos"],
  },
  {
    id: "t1-e5-nussbaum-2011",
    code: "T1-E5-02",
    title: "Creating Capabilities: The Human Development Approach",
    authors: "Nussbaum, M. C.",
    year: 2011,
    venue: "Harvard University Press",
    evidenceLevel: "N3",
    design: "Teoria de justiça constitucional baseada em 10 Capacidades Humanas Centrais",
    causalStage: "normativo_juridico",
    axisNumbers: [5],
    permaPillars: ["M", "R", "V"],
    personas: ["geral", "gestor", "docente"],
    findingPtBr:
      "Especifica 10 limiares constitucionais mínimos (vida, saúde corporal, integridade, pensamento, emoções, razão prática, afiliação, outras espécies, lúdico e controle do ambiente) que um Estado justo deve assegurar.",
    usageAndLimitPtBr:
      "Referência central do Módulo 5.2 e da Trilha de Auditoria de Capacidades Pessoais.",
    officialUrl: "https://www.hup.harvard.edu/books/9780674072350",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["nussbaum", "10 capacidades", "justica social", "constituicao", "dignidade"],
  },
  {
    id: "t1-e5-wilkinson-pickett-2009",
    code: "T1-E5-03",
    title: "Income Inequality and Social Dysfunction (Revisão Epidemiológica — The Spirit Level)",
    authors: "Wilkinson, R. G. & Pickett, K. E.",
    year: 2009,
    venue: "Annual Review of Sociology, 35, 493–511",
    evidenceLevel: "N2",
    design: "Revisão comparativa transnacional entre economias desenvolvidas e estados norte-americanos",
    causalStage: "mudanca_observada",
    axisNumbers: [5, 7],
    permaPillars: ["R", "V", "M"],
    personas: ["geral", "gestor", "estudante"],
    findingPtBr:
      "Evidencia que sociedades ricas com maior desigualdade de renda apresentam piores indicadores médios de confiança social, saúde mental, violência e expectativa de vida — afetando todos os estratos.",
    usageAndLimitPtBr:
      "Descrever como evidência comparativa epidemiológica consistente (com debates sobre variáveis confundidoras culturais/institucionais).",
    officialUrl: "https://doi.org/10.1146/annurev-soc-070308-115926",
    doi: "10.1146/annurev-soc-070308-115926",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["wilkinson", "pickett", "desigualdade", "confianca social", "spirit level", "equidade"],
  },
  {
    id: "t1-e5-diener-oishi-lucas-2015",
    code: "T1-E5-04",
    title: "National Accounts of Subjective Well-Being",
    authors: "Diener, E., Oishi, S. & Lucas, R. E.",
    year: 2015,
    venue: "American Psychologist, 70(3), 234–242",
    evidenceLevel: "N2",
    design: "Síntese psicométrica e de políticas públicas para contas nacionais de bem-estar",
    causalStage: "execucao",
    axisNumbers: [5, 7],
    permaPillars: ["M", "P"],
    personas: ["gestor", "geral"],
    findingPtBr:
      "Mostra como indicadores nacionais de bem-estar subjetivo podem complementar o PIB na avaliação de políticas de saúde, trabalho, segurança e urbanismo com rigor estatístico.",
    usageAndLimitPtBr:
      "Conecta Eixo 5 (Direito & Estado) ao Eixo 7 (Beyond GDP / Wellbeing Budgets).",
    officialUrl: "https://doi.org/10.1037/a0038899",
    doi: "10.1037/a0038899",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["contas nacionais", "diener", "politicas publicas", "beyond gdp", "wellbeing budget"],
  },

  // ─── EIXO 6 · FELICIDADE NO TRABALHO & BEM-ESTAR ORGANIZACIONAL ────────────
  {
    id: "t1-e6-bakker-demerouti-2017",
    code: "T1-E6-01",
    title: "Job Demands–Resources Theory: Taking Stock and Looking Forward (10.000+ citações)",
    authors: "Bakker, A. B. & Demerouti, E.",
    year: 2017,
    venue: "Journal of Occupational Health Psychology, 22(3), 273–285",
    evidenceLevel: "N1",
    design: "Revisão teórica e empírica de 15+ anos de evidências do modelo JD-R",
    causalStage: "mudanca_observada",
    axisNumbers: [6, 3],
    permaPillars: ["E", "V", "A"],
    personas: ["gestor", "empresa", "geral"],
    findingPtBr:
      "Consolida o modelo de dois processos: demandas crônicas sem recuperação levam à exaustão/burnout, enquanto recursos de trabalho (autonomia, feedback, apoio social) impulsionam engajamento e amortecem demandas — incluindo job crafting.",
    usageAndLimitPtBr:
      "Framework científico central do Eixo 6 e ponte direta para prevenção estrutural de riscos psicossociais (NR-1).",
    officialUrl: "https://doi.org/10.1037/ocp0000056",
    doi: "10.1037/ocp0000056",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["bakker", "demerouti", "jd-r", "demandas e recursos", "burnout", "job crafting", "engajamento"],
  },
  {
    id: "t1-e6-maslach-leiter-2016",
    code: "T1-E6-02",
    title: "Understanding the Burnout Experience: Recent Research and Its Implications for Psychiatry",
    authors: "Maslach, C. & Leiter, M. P.",
    year: 2016,
    venue: "World Psychiatry, 15(2), 103–111",
    evidenceLevel: "N1",
    design: "Revisão de referência sobre a síndrome tridimensional de burnout e as 6 áreas da vida laboral",
    causalStage: "mudanca_observada",
    axisNumbers: [6],
    permaPillars: ["V", "E", "R"],
    personas: ["gestor", "empresa", "geral"],
    findingPtBr:
      "Define burnout como fenômeno ocupacional (CID-11) em três dimensões — exaustão, cinismo/distanciamento e ineficácia — impulsionado por desalinhamentos estruturais em carga, controle, recompensa, comunidade, justiça e valores.",
    usageAndLimitPtBr:
      "Essencial para evitar a culpabilização individual pelo burnout; reforça redesign organizacional.",
    officialUrl: "https://doi.org/10.1002/wps.20311",
    doi: "10.1002/wps.20311",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["maslach", "leiter", "burnout", "cid-11", "exaustao", "6 areas do trabalho"],
  },
  {
    id: "t1-e6-frazier-2017",
    code: "T1-E6-03",
    title: "Psychological Safety: A Meta-Analytic Review and Extension",
    authors: "Frazier, M. L., Fainshmidt, S., Klinger, R. L., Pezeshkan, A. & Vracheva, V.",
    year: 2017,
    venue: "Personnel Psychology, 70(1), 113–165",
    evidenceLevel: "N1",
    design: "Meta-análise de 136 amostras independentes (22.000+ indivíduos e quase 5.000 grupos)",
    causalStage: "mudanca_observada",
    axisNumbers: [6, 3],
    permaPillars: ["R", "E", "A"],
    personas: ["gestor", "empresa"],
    findingPtBr:
      "Confirma que segurança psicológica (Edmondson) associa-se positivamente a comportamento de aprendizado, compartilhamento de informações, engajamento, satisfação e desempenho de equipes — especialmente em tarefas interdependentes.",
    usageAndLimitPtBr:
      "Evidência meta-analítica N1 para fundamentar segurança psicológica além de estudos de caso isolados.",
    officialUrl: "https://doi.org/10.1111/peps.12183",
    doi: "10.1111/peps.12183",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["frazier", "edmondson", "seguranca psicologica", "meta-analise", "136 amostras", "equipes"],
  },
  {
    id: "t1-e6-who-ilo-2022",
    code: "T1-E6-04",
    title: "WHO Guidelines on Mental Health at Work (Diretrizes Globais OMS/OIT)",
    authors: "World Health Organization (WHO) & International Labour Organization (ILO)",
    year: 2022,
    venue: "WHO / ILO Global Policy Guidelines",
    evidenceLevel: "N1",
    design: "Diretrizes baseadas em revisões sistemáticas GRADE sobre intervenções organizacionais, gerenciais e individuais",
    causalStage: "execucao",
    axisNumbers: [6, 5],
    permaPillars: ["V", "R", "M"],
    personas: ["gestor", "empresa"],
    findingPtBr:
      "Recomenda priorizar intervenções organizacionais (redesenho de carga, autonomia, prevenção de assédio) e capacitação de gestores em saúde mental, complementadas — nunca substituídas — por intervenções individuais.",
    usageAndLimitPtBr:
      "Converge diretamente com Fleming (2024) e a atualização da NR-1 no Brasil.",
    officialUrl: "https://www.who.int/publications/i/item/9789240053052",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["oms", "oit", "who", "saude mental no trabalho", "nr-1", "intervencoes organizacionais"],
  },

  // ─── EIXO 7 · RELATÓRIO MUNDIAL DA FELICIDADE & LAÇOS SOCIAIS ──────────────
  {
    id: "t1-e7-nilsson-2024",
    code: "T1-E7-01",
    title: "The Cantril Ladder Elicits Thoughts About Power and Wealth (Nuance Metodológica PAA)",
    authors: "Nilsson, A. H., Eichstaedt, J. C., Lomas, T., Schwartz, A., Kjell, O. & colaboradores",
    year: 2024,
    venue: "Scientific Reports, 14, 2642",
    evidenceLevel: "N2",
    design: "Estudo experimental comparando associações semânticas da Escala de Cantril vs. escalas de harmonia/satisfação",
    causalStage: "revisao_critica_paa",
    axisNumbers: [7, 1],
    permaPillars: ["M", "P"],
    personas: ["geral", "estudante", "docente", "gestor"],
    findingPtBr:
      "Mostra que a metáfora da 'escada' na Escala de Cantril evoca espontaneamente mais associações com renda, poder e status do que escalas baseadas em harmonia e equilíbrio, explicando parte do peso do PIB nos rankings do WHR.",
    usageAndLimitPtBr:
      "Nuance crítica PAA v4.0 para o Eixo 7: valoriza o WHR como série histórica global, mas mostra por que devemos combiná-lo com indicadores multidimensionais (PERMA+V, GFS, OCDE).",
    officialUrl: "https://doi.org/10.1038/s41598-024-52939-y",
    doi: "10.1038/s41598-024-52939-y",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["cantril", "nilsson", "2024", "scientific reports", "metodo", "whr", "harmonia"],
  },
  {
    id: "t1-e7-goff-helliwell-mayraz-2018",
    code: "T1-E7-02",
    title: "Inequality of Subjective Well-Being as a Comprehensive Measure of Inequality",
    authors: "Goff, L., Helliwell, J. F. & Mayraz, G.",
    year: 2018,
    venue: "Economic Inquiry, 56(4), 2177–2194",
    evidenceLevel: "N2",
    design: "Análise econométrica transnacional com Gallup World Poll, World Values Survey e European Social Survey",
    causalStage: "mudanca_observada",
    axisNumbers: [7, 2, 5],
    permaPillars: ["R", "M"],
    personas: ["gestor", "estudante", "geral"],
    findingPtBr:
      "Demonstra que a desigualdade na própria distribuição de felicidade (desvio-padrão da Escala de Cantril) prediz a avaliação média de vida melhor do que a desigualdade de renda isolada — e que as pessoas são significativamente mais felizes em sociedades com menor desigualdade de bem-estar.",
    usageAndLimitPtBr:
      "Substitui a simplificação imprecisa de que 'desigualdade de renda explica 40% da felicidade' por evidência econométrica auditada.",
    officialUrl: "https://doi.org/10.1111/ecin.12582",
    doi: "10.1111/ecin.12582",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["goff", "helliwell", "desigualdade de felicidade", "cantril", "whr"],
  },
  {
    id: "t1-e7-dunn-aknin-norton-2014",
    code: "T1-E7-03",
    title: "Prosocial Spending and Happiness: Using Money to Benefit Others Pays Off",
    authors: "Dunn, E. W., Aknin, L. B. & Norton, M. I.",
    year: 2014,
    venue: "Current Directions in Psychological Science, 23(1), 41–47",
    evidenceLevel: "N2",
    design: "Síntese de experimentos randomizados e levantamentos em 136 países (Gallup World Poll)",
    causalStage: "efeito_atribuido",
    axisNumbers: [7, 1],
    permaPillars: ["R", "P", "M"],
    personas: ["geral", "estudante", "familia"],
    findingPtBr:
      "Evidencia experimentalmente que gastar recursos em benefício de outras pessoas produz ganhos imediatos de felicidade superiores ao gasto consigo mesmo, especialmente quando há escolha autônoma, conexão social e impacto visível.",
    usageAndLimitPtBr:
      "Âncora experimental do Módulo 7.3 (Partilha) e do tema Caring and Sharing (WHR 2025).",
    officialUrl: "https://doi.org/10.1177/0963721413512503",
    doi: "10.1177/0963721413512503",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["dunn", "aknin", "norton", "gasto pro-social", "generosidade", "partilha", "whr"],
  },
  {
    id: "t1-e7-verduyn-2017",
    code: "T1-E7-04",
    title: "Do Social Network Sites Enhance or Undermine Subjective Well-Being? A Critical Review",
    authors: "Verduyn, P., Ybarra, O., Résibois, M., Jonides, J. & Kross, E.",
    year: 2017,
    venue: "Social Issues and Policy Review, 11(1), 274–302",
    evidenceLevel: "N1",
    design: "Revisão crítica integrando estudos longitudinais e experimentais sobre uso ativo vs. passivo de redes sociais",
    causalStage: "mudanca_observada",
    axisNumbers: [7, 4],
    permaPillars: ["R", "V"],
    personas: ["estudante", "docente", "familia"],
    findingPtBr:
      "Diferencia o uso passivo de redes sociais (rolagem e comparação social, associado a queda de bem-estar) do uso ativo (trocas diretas e apoio social genuíno, associado a capital social).",
    usageAndLimitPtBr:
      "Apoia o debate do Módulo 7.4 e os achados do WHR 2026 sobre amizade e equilíbrio digital sem alarmismo simplista.",
    officialUrl: "https://doi.org/10.1111/sipr.12033",
    doi: "10.1111/sipr.12033",
    licensePolicy: "open-metadata-authorial-synthesis",
    paaVerified: true,
    keywords: ["verduyn", "kross", "redes sociais", "uso passivo", "uso ativo", "comparacao social", "jovens"],
  },
];

export const ACADEMIC_OPEN_RESOURCES: readonly AcademicOpenResource[] = [
  // Eixo 1
  {
    id: "res-e1-yale-wellbeing",
    code: "RES-E1-01",
    titlePtBr: "The Science of Well-Being (Yale / Dra. Laurie Santos)",
    institution: "Yale University (Coursera Open)",
    format: "curso_aberto",
    axisNumbers: [1, 4],
    permaPillars: ["P", "R", "V"],
    personas: ["estudante", "geral", "docente"],
    summaryPtBr:
      "Curso aberto mais popular da história de Yale sobre vieses de previsão afetiva ('miswanting'), adaptação hedônica e hábitos práticos de florescimento ('rewirements').",
    learningBridgePtBr: "Complemento de referência independente (sem vínculo institucional) para o Eixo 1.",
    officialUrl: "https://www.coursera.org/learn/the-science-of-well-being",
    paaVerified: true,
    keywords: ["yale", "laurie santos", "science of well-being", "rewirements", "curso aberto"],
  },
  {
    id: "res-e1-harvard-gfs",
    code: "RES-E1-02",
    titlePtBr: "Harvard Human Flourishing Program & Global Flourishing Study",
    institution: "Harvard University / Baylor / Gallup",
    format: "observatorio_dados",
    axisNumbers: [1, 7],
    permaPillars: ["M", "R", "P"],
    personas: ["geral", "docente", "gestor"],
    summaryPtBr:
      "Portal científico oficial de Tyler VanderWeele com escalas validadas de florescimento e dados abertos do estudo longitudinal em 22 países (n > 200.000).",
    learningBridgePtBr: "Aprofunda mensuração multidimensional além do afeto momentâneo.",
    officialUrl: "https://hfh.fas.harvard.edu/",
    paaVerified: true,
    keywords: ["harvard", "vanderweele", "flourishing", "escalas", "observatorio"],
  },
  {
    id: "res-e1-ggsc-berkeley",
    code: "RES-E1-03",
    titlePtBr: "Greater Good in Action — Banco de Práticas Baseadas em Ciência",
    institution: "Greater Good Science Center · UC Berkeley",
    format: "guia_institucional",
    axisNumbers: [1, 4],
    permaPillars: ["P", "R", "M"],
    personas: ["geral", "estudante", "docente", "familia"],
    summaryPtBr:
      "Repositório aberto da UC Berkeley com protocolos passo a passo de gratidão, autocompaixão, admiração (awe) e conexão social, sempre citando os artigos originais.",
    learningBridgePtBr: "Ideal para enriquecer a Trilha de Implementação com protocolos replicáveis.",
    officialUrl: "https://ggia.berkeley.edu/",
    paaVerified: true,
    keywords: ["berkeley", "greater good", "ggsc", "praticas", "gratidao", "awe"],
  },

  // Eixo 2
  {
    id: "res-e2-un-sdgs",
    code: "RES-E2-01",
    titlePtBr: "ONU — Portal Oficial dos 17 Objetivos de Desenvolvimento Sustentável (Agenda 2030)",
    institution: "United Nations Department of Economic and Social Affairs",
    format: "observatorio_dados",
    axisNumbers: [2],
    permaPillars: ["M", "V"],
    personas: ["geral", "gestor", "estudante"],
    summaryPtBr:
      "Metas, indicadores anuais e relatórios oficiais dos 17 ODS com séries históricas globais comparáveis.",
    learningBridgePtBr: "Base primária para o Mapeamento ODS Pessoal do Módulo 2.1.",
    officialUrl: "https://sdgs.un.org/goals",
    paaVerified: true,
    keywords: ["onu", "ods", "agenda 2030", "sustentabilidade"],
  },
  {
    id: "res-e2-oecd-bli",
    code: "RES-E2-02",
    titlePtBr: "OECD Better Life Index — Painel Interativo de 11 Dimensões",
    institution: "OCDE (Organisation for Economic Co-operation and Development)",
    format: "observatorio_dados",
    axisNumbers: [2, 5, 7],
    permaPillars: ["M", "A", "V"],
    personas: ["geral", "gestor", "estudante"],
    summaryPtBr:
      "Ferramenta interativa oficial que permite ponderar 11 dimensões de qualidade de vida (saúde, educação, meio ambiente, comunidade, equilíbrio trabalho-vida) entre países.",
    learningBridgePtBr: "Conecta métricas Além do PIB (Eixo 2) às propostas municipais (Eixo 7).",
    officialUrl: "https://www.oecdbetterlifeindex.org/",
    paaVerified: true,
    keywords: ["ocde", "better life index", "alem do pib", "11 dimensoes"],
  },
  {
    id: "res-e2-deal-doughnut",
    code: "RES-E2-03",
    titlePtBr: "Doughnut Economics Action Lab (DEAL) — Ferramentas para Cidades e Escolas",
    institution: "DEAL / Kate Raworth",
    format: "guia_institucional",
    axisNumbers: [2],
    permaPillars: ["M", "E"],
    personas: ["gestor", "docente", "estudante"],
    summaryPtBr:
      "Guias práticos em licença aberta usados por cidades como Amsterdã para equilibrar bem-estar social e limites ecológicos.",
    learningBridgePtBr: "Sustenta o Estúdio de Co-design de cidades sustentáveis e felizes.",
    officialUrl: "https://doughnuteconomics.org/",
    paaVerified: true,
    keywords: ["doughnut", "raworth", "cidades", "sustentabilidade", "economia circular"],
  },

  // Eixo 3
  {
    id: "res-e3-oxford-wrc",
    code: "RES-E3-01",
    titlePtBr: "Wellbeing Research Centre — University of Oxford",
    institution: "University of Oxford",
    format: "observatorio_dados",
    axisNumbers: [3, 6, 7],
    permaPillars: ["A", "E", "M"],
    personas: ["gestor", "empresa", "docente"],
    summaryPtBr:
      "Centro interdisciplinar de Oxford liderado por Jan-Emmanuel De Neve com working papers sobre produtividade, bem-estar no trabalho, políticas públicas e o WHR.",
    learningBridgePtBr: "Fonte primária dos estudos Bellet et al. (2024) e Krekel et al. (2019).",
    officialUrl: "https://wellbeing.hmc.ox.ac.uk/",
    paaVerified: true,
    keywords: ["oxford", "wellbeing research centre", "de neve", "working papers"],
  },
  {
    id: "res-e3-oecd-hows-life",
    code: "RES-E3-02",
    titlePtBr: "OCDE — How's Life? Measuring Well-Being",
    institution: "OCDE",
    format: "guia_institucional",
    axisNumbers: [3, 5],
    permaPillars: ["A", "V", "R"],
    personas: ["gestor", "empresa"],
    summaryPtBr:
      "Relatório periódico oficial avaliando bem-estar atual e recursos futuros (capital natural, humano, social e econômico) nos países-membros.",
    learningBridgePtBr: "Apoia decisões baseadas em evidências no Simulador do Eixo 3.",
    officialUrl: "https://www.oecd.org/en/publications/how-s-life_23089679.html",
    paaVerified: true,
    keywords: ["ocde", "hows life", "capital social", "economia do bem-estar"],
  },
  {
    id: "res-e3-happy-planet",
    code: "RES-E3-03",
    titlePtBr: "Happy Planet Index — Bem-Estar Sustentável por Pegada Ecológica",
    institution: "Hot or Cool Institute / Wellbeing Economy Alliance",
    format: "observatorio_dados",
    axisNumbers: [3, 2],
    permaPillars: ["M", "V"],
    personas: ["geral", "estudante", "gestor"],
    summaryPtBr:
      "Combina expectativa de vida, bem-estar subjetivo (Gallup) e pegada ecológica para mostrar eficiência socioambiental dos países.",
    learningBridgePtBr: "Ilustra por que países como a Costa Rica lideram em eficiência de bem-estar.",
    officialUrl: "https://happyplanetindex.org/",
    paaVerified: true,
    keywords: ["happy planet index", "pegada ecologica", "costa rica", "eficiencia"],
  },

  // Eixo 4
  {
    id: "res-e4-casel-framework",
    code: "RES-E4-01",
    titlePtBr: "CASEL — Framework Oficial de Aprendizagem Socioemocional (SEL)",
    institution: "Collaborative for Academic, Social, and Emotional Learning",
    format: "guia_institucional",
    axisNumbers: [4],
    permaPillars: ["R", "E", "A"],
    personas: ["docente", "gestor", "familia"],
    summaryPtBr:
      "Diretrizes oficiais das 5 competências socioemocionais (autoconhecimento, autogestão, consciência social, habilidades de relacionamento e tomada de decisão responsável).",
    learningBridgePtBr: "Complementa as meta-análises Durlak (2011) e Cipriano (2023) no Módulo 4.2.",
    officialUrl: "https://casel.org/fundamentals-of-sel/",
    paaVerified: true,
    keywords: ["casel", "sel", "competencias socioemocionais", "educacao"],
  },
  {
    id: "res-e4-yale-ruler",
    code: "RES-E4-02",
    titlePtBr: "Yale Center for Emotional Intelligence (Abordagem RULER)",
    institution: "Yale University",
    format: "guia_institucional",
    axisNumbers: [4],
    permaPillars: ["P", "R"],
    personas: ["docente", "familia", "estudante"],
    summaryPtBr:
      "Centro de pesquisa de Marc Brackett dedicado à alfabetização emocional escolar baseada em evidências (Recognizing, Understanding, Labeling, Expressing, Regulating).",
    learningBridgePtBr: "Enriquece o estudo da regulação emocional e clima escolar no Eixo 4.",
    officialUrl: "https://medicine.yale.edu/childstudy/services/community-and-schools-programs/center-for-emotional-intelligence/",
    paaVerified: true,
    keywords: ["yale", "ruler", "marc brackett", "inteligencia emocional", "escola"],
  },
  {
    id: "res-e4-learning-scientists",
    code: "RES-E4-03",
    titlePtBr: "The Learning Scientists — Materiais Abertos de Ciência da Aprendizagem",
    institution: "Psicólogos Cognitivos (Weinstein, Sumeracki & Caviglioli)",
    format: "guia_institucional",
    axisNumbers: [4, 1],
    permaPillars: ["E", "A"],
    personas: ["estudante", "docente"],
    summaryPtBr:
      "Guias visuais gratuitos baseados em Dunlosky (2013) sobre Recuperação Ativa, Prática Espaçada, Intercalação, Codificação Dual e Interrogação Elaborativa.",
    learningBridgePtBr: "Espelha diretamente as 4 Neuro-Skills da AlegrIA aplicadas ao estudo diário.",
    officialUrl: "https://www.learningscientists.org/downloadable-materials",
    paaVerified: true,
    keywords: ["learning scientists", "neuroaprendizagem", "retrieval practice", "dual coding", "estudo"],
  },

  // Eixo 5
  {
    id: "res-e5-weall",
    code: "RES-E5-01",
    titlePtBr: "Wellbeing Economy Alliance (WEAll) & Wellbeing Economy Governments (WEGo)",
    institution: "WEAll Global Network",
    format: "guia_institucional",
    axisNumbers: [5, 7],
    permaPillars: ["M", "R"],
    personas: ["gestor", "geral"],
    summaryPtBr:
      "Rede internacional que documenta políticas públicas de governos WEGo (Nova Zelândia, Escócia, Islândia, Finlândia, País de Gales e Canadá).",
    learningBridgePtBr: "Estudos de caso reais para o Módulo 5.4 e o Estúdio de Co-design de políticas.",
    officialUrl: "https://weall.org/",
    paaVerified: true,
    keywords: ["weall", "wego", "wellbeing economy", "politicas publicas", "nova zelandia"],
  },
  {
    id: "res-e5-un-65-309",
    code: "RES-E5-02",
    titlePtBr: "ONU — Resolução 65/309 (Happiness: Towards a Holistic Approach to Development)",
    institution: "Assembleia Geral das Nações Unidas",
    format: "guia_institucional",
    axisNumbers: [5, 7],
    permaPillars: ["M"],
    personas: ["gestor", "estudante", "geral"],
    summaryPtBr:
      "Documento oficial da ONU (2011) que reconhece a busca da felicidade como objetivo humano fundamental (soft law diplomática) e originou o Dia Internacional da Felicidade.",
    learningBridgePtBr: "Marco D01 do Eixo 5 — distinguir sempre soft law internacional de norma constitucional vinculante.",
    officialUrl: "https://digitallibrary.un.org/record/709394",
    paaVerified: true,
    keywords: ["onu", "65/309", "resolucao", "soft law", "direito"],
  },
  {
    id: "res-e5-nz-lsf",
    code: "RES-E5-03",
    titlePtBr: "New Zealand Treasury — Living Standards Framework (LSF)",
    institution: "Te Tai Ōhanga · The Treasury New Zealand",
    format: "observatorio_dados",
    axisNumbers: [5, 7],
    permaPillars: ["M", "A", "V"],
    personas: ["gestor", "empresa"],
    summaryPtBr:
      "Framework governamental oficial usado nos Wellbeing Budgets da Nova Zelândia, integrando 12 domínios de bem-estar individual/coletivo e 4 capitais de riqueza nacional.",
    learningBridgePtBr: "Modelo concreto de governança orçamentária baseada em evidências.",
    officialUrl: "https://www.treasury.govt.nz/information-and-services/nz-economy/higher-living-standards/our-living-standards-framework",
    paaVerified: true,
    keywords: ["nova zelandia", "living standards framework", "wellbeing budget", "orcamento"],
  },

  // Eixo 6
  {
    id: "res-e6-who-mental-health-work",
    code: "RES-E6-01",
    titlePtBr: "OMS / OIT — Guidelines on Mental Health at Work (Documento Completo)",
    institution: "World Health Organization & ILO",
    format: "guia_institucional",
    axisNumbers: [6],
    permaPillars: ["V", "R", "M"],
    personas: ["gestor", "empresa"],
    summaryPtBr:
      "Recomendações baseadas em evidências GRADE para prevenção de riscos psicossociais, proteção de trabalhadores e apoio ao retorno sustentável ao trabalho.",
    learningBridgePtBr: "Referência global alinhada à atualização da NR-1 no Brasil.",
    officialUrl: "https://www.who.int/publications/i/item/9789240053052",
    paaVerified: true,
    keywords: ["oms", "oit", "saude mental no trabalho", "riscos psicossociais", "nr-1"],
  },
  {
    id: "res-e6-gallup-workplace",
    code: "RES-E6-02",
    titlePtBr: "Gallup — State of the Global Workplace Report",
    institution: "Gallup Analytics",
    format: "observatorio_dados",
    axisNumbers: [6, 3],
    permaPillars: ["E", "R", "V"],
    personas: ["gestor", "empresa"],
    summaryPtBr:
      "Levantamento anual global sobre engajamento, estresse diário, clima de gestão e intenção de rotatividade em mais de 160 países.",
    learningBridgePtBr: "Fornece contexto macroeconômico para os simuladores de cultura do Eixo 6.",
    officialUrl: "https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx",
    paaVerified: true,
    keywords: ["gallup", "engajamento", "estresse", "trabalho", "turnover"],
  },
  {
    id: "res-e6-oxford-wwm-playbook",
    code: "RES-E6-03",
    titlePtBr: "Work Wellbeing Playbook (World Wellbeing Movement / Oxford — Citação CC BY-NC-ND)",
    institution: "World Wellbeing Movement · University of Oxford",
    format: "guia_institucional",
    axisNumbers: [6, 3],
    permaPillars: ["E", "R", "M", "A"],
    personas: ["gestor", "empresa"],
    summaryPtBr:
      "Repositório oficial de intervenções organizacionais estruturado nos 6 domínios DRIVER com classificação transparente de força de evidência.",
    learningBridgePtBr: "Acessado via link oficial e sínteses 100% autorais em conformidade CC BY-NC-ND 4.0.",
    officialUrl: "https://worldwellbeingmovement.org/work-wellbeing-playbook/",
    paaVerified: true,
    keywords: ["driver", "playbook", "oxford", "world wellbeing movement", "intervencoes"],
  },

  // Eixo 7
  {
    id: "res-e7-whr-official-archive",
    code: "RES-E7-01",
    titlePtBr: "World Happiness Report — Arquivo Oficial Completo (2012–2026)",
    institution: "Wellbeing Research Centre · University of Oxford / Gallup / UN SDSN",
    format: "observatorio_dados",
    axisNumbers: [7],
    permaPillars: ["R", "M", "P"],
    personas: ["geral", "estudante", "docente", "gestor"],
    summaryPtBr:
      "Acervo oficial com download gratuito de todas as 14 edições em PDF, planilhas de dados Gallup e capítulos temáticos anuais.",
    learningBridgePtBr: "Fonte primária direta das 14 capas e fichas técnicas do Observatório WHR no Eixo 7.",
    officialUrl: "https://worldhappiness.report/archive/",
    paaVerified: true,
    keywords: ["whr", "arquivo", "pdf", "2012", "2026", "oxford", "gallup"],
  },
  {
    id: "res-e7-harvard-adult-study",
    code: "RES-E7-02",
    titlePtBr: "Harvard Study of Adult Development — Portal Oficial (85+ anos)",
    institution: "Harvard Medical School / Massachusetts General Hospital",
    format: "observatorio_dados",
    axisNumbers: [7, 1],
    permaPillars: ["R", "V"],
    personas: ["geral", "estudante", "familia"],
    summaryPtBr:
      "Histórico, metodologia e publicações científicas do estudo longitudinal mais longo já conduzido sobre saúde e florescimento humano (iniciado em 1938).",
    learningBridgePtBr: "Base primária do Módulo 7.4 (Conexão como vacina contra a solidão).",
    officialUrl: "https://www.adultdevelopmentstudy.org/",
    paaVerified: true,
    keywords: ["harvard study", "waldinger", "85 anos", "relacionamentos", "longevidade"],
  },
  {
    id: "res-e7-action-for-happiness",
    code: "RES-E7-03",
    titlePtBr: "Action for Happiness — 10 Keys to Happier Living (Baseado em Evidências)",
    institution: "Action for Happiness (cofundada por Richard Layard)",
    format: "guia_institucional",
    axisNumbers: [7, 1],
    permaPillars: ["P", "R", "M", "V"],
    personas: ["geral", "estudante", "familia"],
    summaryPtBr:
      "Calendários mensais gratuitos e guias comunitários baseados no acrônimo GREAT DREAM, cocriados pelo coeditor do WHR Richard Layard.",
    learningBridgePtBr: "Traduz os achados macro do WHR em hábitos comunitários de cuidado e partilha.",
    officialUrl: "https://actionforhappiness.org/10-keys",
    paaVerified: true,
    keywords: ["action for happiness", "richard layard", "10 keys", "comunidade", "cuidado"],
  },
];
