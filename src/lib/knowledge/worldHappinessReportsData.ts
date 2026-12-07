/**
 * Acervo Canônico Auditado — World Happiness Report (2012–2026 · 14 Edições Oficiais)
 * Fonte oficial: https://worldhappiness.report (Wellbeing Research Centre · University of Oxford, Gallup & UN SDSN)
 *
 * Protocolo Anti-Alucinação (PAA v3.0):
 * - Cobre integralmente as 14 edições oficiais publicadas (2012, 2013, 2015–2026; não houve edição flagship em 2014).
 * - Rankings baseados na Escala de Cantril (0–10) do Gallup World Poll em médias móveis de 3 anos.
 * - Módulo isomórfico (zero imports de DOM ou binários .jpg) para rodar no motor RAG (server/client) e testes node:test.
 */

import type { PermaPillar } from "./canonicalEvidenceRegistry.ts";

export type WhrEraId = "foundation" | "society" | "pandemic" | "generations";
export type WhrCoverPhotoKey = "foundation" | "community" | "future";

export interface WhReportEdition {
  readonly id: string;
  readonly code: string;
  readonly year: number;
  readonly editionNumber: number;
  readonly releaseDatePtBr: string;
  readonly era: WhrEraId;
  readonly eraLabelPtBr: string;
  readonly coverPhotoKey: WhrCoverPhotoKey;
  readonly coverAccentHex: string;
  readonly coverSecondaryHex: string;
  readonly themeTitlePtBr: string;
  readonly officialThemeEn: string;
  readonly publisher: string;
  readonly editors: string;
  readonly rank1Country: string;
  readonly rank1Score: number;
  readonly top3Countries: readonly string[];
  readonly brazilRank: number;
  readonly brazilScore: number;
  readonly countriesEvaluated: number;
  readonly executiveSummaryPtBr: string;
  readonly keyFindings: readonly string[];
  readonly specialChaptersPtBr: readonly string[];
  readonly policyImplicationPtBr: string;
  readonly paaMethodologicalNote: string;
  readonly officialEditionUrl: string;
  readonly officialPdfPageUrl: string;
  readonly relatedAxes: readonly number[];
  readonly permaPillars: readonly PermaPillar[];
  readonly keywords: readonly string[];
}

export interface CantrilSimulatorInputs {
  /** PIB per capita normalizado (0 a 100) */
  gdp: number;
  /** Suporte social: ter alguém com quem contar em crise (0 a 100) */
  socialSupport: number;
  /** Expectativa de vida saudável (0 a 100) */
  healthyLife: number;
  /** Liberdade para fazer escolhas de vida (0 a 100) */
  freedom: number;
  /** Generosidade e doação/ajuda a estranhos (0 a 100) */
  generosity: number;
  /** Confiança institucional / percepção de ausência de corrupção (0 a 100) */
  trustNoCorruption: number;
}

export interface CantrilFactorContribution {
  readonly key: keyof CantrilSimulatorInputs;
  readonly label: string;
  readonly points: number;
  readonly maxPoints: number;
  readonly colorHex: string;
}

export interface CantrilSimulationResult {
  readonly totalScore: number;
  readonly dystopiaBaseline: number;
  readonly contributions: readonly CantrilFactorContribution[];
  readonly projectedBandLabel: string;
  readonly estimatedRankRange: string;
  readonly strongestFactor: CantrilFactorContribution;
  readonly biggestBottleneck: CantrilFactorContribution;
  readonly scientificFeedbackPtBr: string;
}

export interface CantrilPresetProfile {
  readonly id: string;
  readonly label: string;
  readonly subtitle: string;
  readonly yearTag: string;
  readonly actualScore: number;
  readonly actualRank: string;
  readonly inputs: CantrilSimulatorInputs;
}

export interface WhrDetectiveChallenge {
  readonly id: string;
  readonly editionYear: number;
  readonly editionCode: string;
  readonly title: string;
  readonly scenarioPtBr: string;
  readonly questionPtBr: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanationPtBr: string;
  readonly sourceUrl: string;
}

export const WHR_ERA_FILTERS: readonly { id: "all" | WhrEraId; label: string; years: string }[] = [
  { id: "all", label: "Todas (14)", years: "2012–2026" },
  { id: "foundation", label: "Fundação", years: "2012–2016" },
  { id: "society", label: "Sociedade & Ambiente", years: "2017–2020" },
  { id: "pandemic", label: "Pandemia & Confiança", years: "2021–2023" },
  { id: "generations", label: "Gerações & Era Digital", years: "2024–2026" },
];

export const WORLD_HAPPINESS_REPORTS: readonly WhReportEdition[] = [
  {
    id: "whr-2012",
    code: "WHR-2012",
    year: 2012,
    editionNumber: 1,
    releaseDatePtBr: "2 de abril de 2012",
    era: "foundation",
    eraLabelPtBr: "Era da Fundação",
    coverPhotoKey: "foundation",
    coverAccentHex: "#0F766E",
    coverSecondaryHex: "#F59E0B",
    themeTitlePtBr: "Inauguração da Economia Global da Felicidade",
    officialThemeEn: "Inaugural World Happiness Report (Beyond GDP)",
    publisher: "Earth Institute · Columbia University & UN SDSN",
    editors: "John Helliwell, Richard Layard & Jeffrey Sachs",
    rank1Country: "Dinamarca",
    rank1Score: 7.69,
    top3Countries: ["Dinamarca", "Finlândia", "Noruega"],
    brazilRank: 25,
    brazilScore: 6.85,
    countriesEvaluated: 156,
    executiveSummaryPtBr:
      "Lançado na Reunião de Alto Nível da ONU sobre Bem-Estar e Felicidade (proposta pelo Butão), inaugurou o mapeamento global sistemático da Escala de Cantril para demonstrar que o progresso das nações precisa ir além do PIB.",
    keyFindings: [
      "Estabeleceu os 6 determinantes estruturais que explicam a maior parte da variação entre países: PIB per capita, suporte social, expectativa de vida saudável, liberdade de escolha, generosidade e percepção de corrupção.",
      "Mostrou que crescimento econômico sem coesão social e confiança gera retornos decrescentes sobre a satisfação de vida (diálogo com o Paradoxo de Easterlin).",
      "Consolidou a medição científica de bem-estar subjetivo (avaliação de vida + afetos positivos e negativos) como métrica viável para governos.",
    ],
    specialChaptersPtBr: [
      "O estado da felicidade no mundo e novas métricas para políticas públicas",
      "Causas da felicidade e da miséria: fatores internos e externos",
      "Estudo de caso do Butão e Felicidade Interna Bruta (FIB)",
    ],
    policyImplicationPtBr:
      "Instituições públicas podem monitorar a Escala de Cantril com o mesmo rigor estatístico de inflação e desemprego.",
    paaMethodologicalNote:
      "A edição inaugural de 2012 reuniu dados Gallup World Poll de 2005–2011; a padronização em médias móveis estritas de 3 anos consolidou-se a partir de 2013.",
    officialEditionUrl: "https://worldhappiness.report/ed/2012/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2012/",
    relatedAxes: [1, 3, 5, 7],
    permaPillars: ["M", "P", "R"],
    keywords: [
      "whr 2012",
      "primeira edicao",
      "inaugural",
      "butao",
      "alem do pib",
      "cantril",
      "dinamarca",
      "economia da felicidade",
    ],
  },
  {
    id: "whr-2013",
    code: "WHR-2013",
    year: 2013,
    editionNumber: 2,
    releaseDatePtBr: "9 de setembro de 2013",
    era: "foundation",
    eraLabelPtBr: "Era da Fundação",
    coverPhotoKey: "foundation",
    coverAccentHex: "#0284C7",
    coverSecondaryHex: "#0F766E",
    themeTitlePtBr: "Saúde Mental e os Benefícios Objetivos do Bem-Estar",
    officialThemeEn: "Mental Health, Objective Benefits & 3-Year Rolling Averages",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard & Jeffrey Sachs",
    rank1Country: "Dinamarca",
    rank1Score: 7.69,
    top3Countries: ["Dinamarca", "Noruega", "Suíça"],
    brazilRank: 28,
    brazilScore: 6.85,
    countriesEvaluated: 156,
    executiveSummaryPtBr:
      "Segunda edição oficial (não houve publicação em 2014). Introduziu a média móvel padronizada de 3 anos (2010–2012) e demonstrou que transtornos de saúde mental são o maior determinante individual isolado de infelicidade no planeta.",
    keyFindings: [
      "Saúde mental não tratada reduz a satisfação de vida mais severamente do que pobreza isolada ou doenças físicas crônicas, embora receba fração mínima dos orçamentos de saúde.",
      "Documentou benefícios objetivos de pessoas mais felizes: vivem mais, têm maior produtividade, melhor saúde cardiovascular e maior engajamento cívico.",
      "Apresentou o primeiro guia técnico da OCDE para escritórios nacionais de estatística medirem bem-estar subjetivo.",
    ],
    specialChaptersPtBr: [
      "Saúde mental como determinante central da infelicidade global",
      "Os benefícios objetivos de viver com alto bem-estar subjetivo",
      "Restaurando a virtude e a ética na economia e na governança",
    ],
    policyImplicationPtBr:
      "Ampliar acesso a cuidado psicológico baseado em evidência possui retorno econômico e humano positivo para sistemas públicos de saúde.",
    paaMethodologicalNote:
      "Atenção cronológica PAA: não existiu Relatório Mundial da Felicidade flagship em 2014; a série saltou da 2ª edição (set. 2013) para a 3ª edição (abr. 2015).",
    officialEditionUrl: "https://worldhappiness.report/ed/2013/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2013/",
    relatedAxes: [1, 3, 6, 7],
    permaPillars: ["V", "P", "M"],
    keywords: [
      "whr 2013",
      "saude mental",
      "2014 nao houve",
      "media movel 3 anos",
      "ocde",
      "beneficios objetivos",
      "dinamarca",
    ],
  },
  {
    id: "whr-2015",
    code: "WHR-2015",
    year: 2015,
    editionNumber: 3,
    releaseDatePtBr: "23 de abril de 2015",
    era: "foundation",
    eraLabelPtBr: "Era da Fundação",
    coverPhotoKey: "foundation",
    coverAccentHex: "#059669",
    coverSecondaryHex: "#D96B16",
    themeTitlePtBr: "Desenvolvimento Sustentável, Infância e Capital Social",
    officialThemeEn: "Geography of Happiness, Youth Well-being & Social Capital",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard & Jeffrey Sachs",
    rank1Country: "Suíça",
    rank1Score: 7.59,
    top3Countries: ["Suíça", "Islândia", "Dinamarca"],
    brazilRank: 16,
    brazilScore: 6.98,
    countriesEvaluated: 158,
    executiveSummaryPtBr:
      "Publicada no ano de adoção da Agenda 2030 (ODS), esta edição marcou o pico histórico do Brasil (#16 global) e investigou como gênero, idade, neurociência e capital social moldam a felicidade sustentável.",
    keyFindings: [
      "O Brasil atingiu sua melhor posição histórica na série (#16, score 6,98), impulsionado por alto suporte social percebido e afetos positivos no triênio 2012–2014.",
      "Demonstrou que bem-estar emocional na infância e adolescência prediz a satisfação de vida na fase adulta muito mais fortemente do que o desempenho escolar isolado.",
      "Conectou diretamente neurociência do bem-estar e capital social (confiança e cooperação cívica) às metas dos Objetivos de Desenvolvimento Sustentável (ODS).",
    ],
    specialChaptersPtBr: [
      "Como o bem-estar subjetivo varia por gênero, idade e geografia",
      "Como tornar a felicidade possível para crianças e jovens",
      "Investindo em capital social e neurociência da compaixão",
    ],
    policyImplicationPtBr:
      "Educação socioemocional nas escolas e proteção da primeira infância são investimentos de altíssimo impacto no bem-estar futuro.",
    paaMethodologicalNote:
      "O pico brasileiro de 2015 (#16) reflete a janela de coleta 2012–2014; mudanças econômicas e de confiança institucional posteriores levaram a quedas graduais nas médias móveis seguintes.",
    officialEditionUrl: "https://worldhappiness.report/ed/2015/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2015/",
    relatedAxes: [2, 4, 7],
    permaPillars: ["R", "V", "M"],
    keywords: [
      "whr 2015",
      "suica",
      "brasil 16",
      "pico historico",
      "ods",
      "desenvolvimento sustentavel",
      "infancia",
      "capital social",
    ],
  },
  {
    id: "whr-2016",
    code: "WHR-2016",
    year: 2016,
    editionNumber: 4,
    releaseDatePtBr: "16 de março de 2016",
    era: "foundation",
    eraLabelPtBr: "Era da Fundação",
    coverPhotoKey: "foundation",
    coverAccentHex: "#D96B16",
    coverSecondaryHex: "#7C3AED",
    themeTitlePtBr: "Desigualdade da Felicidade e Desenvolvimento Sustentável",
    officialThemeEn: "Inequality of Well-being & Rome Special Edition",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard & Jeffrey Sachs",
    rank1Country: "Dinamarca",
    rank1Score: 7.53,
    top3Countries: ["Dinamarca", "Suíça", "Islândia"],
    brazilRank: 17,
    brazilScore: 6.95,
    countriesEvaluated: 157,
    executiveSummaryPtBr:
      "Primeira edição a colocar a desigualdade na distribuição da felicidade no centro da análise (em dois volumes, incluindo a Edição Especial de Roma), provando que sociedades menos desiguais em bem-estar são mais felizes na média.",
    keyFindings: [
      "A desigualdade na distribuição de felicidade (desvio-padrão do Cantril) cresceu na maioria das regiões entre 2005 e 2015 — e países com menor desigualdade de bem-estar registram médias mais altas.",
      "A desigualdade de felicidade mostra-se um indicador ainda mais abrangente das disparidades humanas do que a desigualdade de renda (Gini) isolada.",
      "Propôs que políticas públicas priorizem reduzir o sofrimento extremo na base da pirâmide de bem-estar, onde cada intervenção gera o maior ganho marginal.",
    ],
    specialChaptersPtBr: [
      "A distribuição global da felicidade: por que a desigualdade de bem-estar importa",
      "Fatores seculares, espirituais e desenvolvimento sustentável (Edição Especial de Roma)",
      "Políticas públicas para reduzir a miséria e elevar o piso de bem-estar",
    ],
    policyImplicationPtBr:
      "Avaliar políticas não apenas pela média nacional, mas pela redução da dispersão e elevação dos 20% com menor satisfação de vida.",
    paaMethodologicalNote:
      "Em 2016 foram publicados dois volumes complementares (Update Volume I e Special Rome Edition Volume II), ambos disponíveis no acervo oficial da edição 2016.",
    officialEditionUrl: "https://worldhappiness.report/ed/2016/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2016/",
    relatedAxes: [2, 3, 5, 7],
    permaPillars: ["M", "R", "A"],
    keywords: [
      "whr 2016",
      "desigualdade de felicidade",
      "roma",
      "dinamarca",
      "brasil 17",
      "gini",
      "distribuicao",
    ],
  },
  {
    id: "whr-2017",
    code: "WHR-2017",
    year: 2017,
    editionNumber: 5,
    releaseDatePtBr: "20 de março de 2017",
    era: "society",
    eraLabelPtBr: "Sociedade & Ambiente",
    coverPhotoKey: "community",
    coverAccentHex: "#2563EB",
    coverSecondaryHex: "#0F766E",
    themeTitlePtBr: "Trabalho, Desemprego e Fundamentos Sociais da Felicidade",
    officialThemeEn: "Happiness at Work, Restoring American Happiness & Social Foundations",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard & Jeffrey Sachs",
    rank1Country: "Noruega",
    rank1Score: 7.54,
    top3Countries: ["Noruega", "Dinamarca", "Islândia"],
    brazilRank: 22,
    brazilScore: 6.64,
    countriesEvaluated: 155,
    executiveSummaryPtBr:
      "Com a Noruega assumindo o 1º lugar mesmo diante da queda nos preços do petróleo, o WHR 2017 provou que confiança institucional e segurança social blindam nações de choques econômicos — e dedicou um capítulo marco à felicidade no trabalho.",
    keyFindings: [
      "O desemprego derruba a satisfação de vida muito além da perda de renda — e o efeito negativo persiste mesmo após anos, afetando também quem permanece empregado pelo medo da instabilidade.",
      "Equilíbrio trabalho-vida, autonomia, variedade de tarefas e segurança psicológica são determinantes mais fortes de felicidade laboral do que salários altos em ambientes tóxicos.",
      "Analisou a queda da felicidade nos Estados Unidos apesar do crescimento do PIB, apontando declínio no suporte social e aumento da percepção de corrupção.",
    ],
    specialChaptersPtBr: [
      "Os fundamentos sociais da felicidade global e a resiliência da Noruega",
      "Felicidade no trabalho: emprego, desemprego e qualidade laboral (De Neve & Ward)",
      "Crescimento e felicidade na China e na África; restaurando a felicidade nos EUA",
    ],
    policyImplicationPtBr:
      "Gestão de riscos psicossociais, trabalho digno e redes de proteção contra o desemprego estrutural são pilares centrais da saúde coletiva.",
    paaMethodologicalNote:
      "O capítulo sobre trabalho (De Neve & Ward, 2017) tornou-se referência direta para a agenda de bem-estar organizacional conectada ao Eixo 6 e à NR-1.",
    officialEditionUrl: "https://worldhappiness.report/ed/2017/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2017/",
    relatedAxes: [3, 6, 7],
    permaPillars: ["E", "A", "R"],
    keywords: [
      "whr 2017",
      "noruega",
      "trabalho",
      "desemprego",
      "de neve",
      "ward",
      "brasil 22",
      "fundamentos sociais",
    ],
  },
  {
    id: "whr-2018",
    code: "WHR-2018",
    year: 2018,
    editionNumber: 6,
    releaseDatePtBr: "14 de março de 2018",
    era: "society",
    eraLabelPtBr: "Sociedade & Ambiente",
    coverPhotoKey: "community",
    coverAccentHex: "#0F766E",
    coverSecondaryHex: "#2563EB",
    themeTitlePtBr: "Migração Internacional e o Início da Hegemonia da Finlândia",
    officialThemeEn: "Migration and Happiness (Domestic & International)",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard & Jeffrey Sachs",
    rank1Country: "Finlândia",
    rank1Score: 7.63,
    top3Countries: ["Finlândia", "Noruega", "Dinamarca"],
    brazilRank: 28,
    brazilScore: 6.42,
    countriesEvaluated: 156,
    executiveSummaryPtBr:
      "Marco histórico duplo: a Finlândia conquistou o 1º lugar pela primeira vez (iniciando uma liderança ininterrupta) e o relatório produziu o primeiro ranking mundial da felicidade de imigrantes em 117 países.",
    keyFindings: [
      "A felicidade dos imigrantes converge rapidamente para o nível médio do país de destino — provando que o ambiente institucional e social importa tanto quanto origens culturais.",
      "A Finlândia liderou tanto o ranking geral quanto o ranking de felicidade de residentes nascidos no exterior, sinalizando coesão social inclusiva.",
      "Aprofundou o 'Paradoxo Latino-Americano': relações familiares intensas e calor humano sustentam avaliações de vida acima do previsto apenas por PIB e governança.",
    ],
    specialChaptersPtBr: [
      "Migração internacional e felicidade: o que acontece com quem migra e com quem acolhe",
      "Por que a América Latina pontua tão alto em afetos positivos e vínculos familiares",
      "Epidemias emergentes nos EUA: obesidade, opioides e depressão",
    ],
    policyImplicationPtBr:
      "Qualidade das instituições locais, acolhimento comunitário e pertencimento elevam o bem-estar tanto de migrantes quanto das comunidades anfitriãs.",
    paaMethodologicalNote:
      "A correlação entre a felicidade dos imigrantes e a dos nativos nos 117 países avaliados superou r = 0,96, refutando a ideia de que felicidade nacional seja mero traço genético fixo.",
    officialEditionUrl: "https://worldhappiness.report/ed/2018/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2018/",
    relatedAxes: [1, 5, 7],
    permaPillars: ["R", "M", "P"],
    keywords: [
      "whr 2018",
      "migracao",
      "imigrantes",
      "finlandia primeiro ano",
      "america latina",
      "paradoxo latino-americano",
      "brasil 28",
    ],
  },
  {
    id: "whr-2019",
    code: "WHR-2019",
    year: 2019,
    editionNumber: 7,
    releaseDatePtBr: "20 de março de 2019",
    era: "society",
    eraLabelPtBr: "Sociedade & Ambiente",
    coverPhotoKey: "community",
    coverAccentHex: "#7C3AED",
    coverSecondaryHex: "#D96B16",
    themeTitlePtBr: "Felicidade, Comunidade, Governança e Tecnologia Digital",
    officialThemeEn: "Happiness and Community: Governance, Prosociality & Digital Media",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard & Jeffrey Sachs",
    rank1Country: "Finlândia",
    rank1Score: 7.77,
    top3Countries: ["Finlândia", "Dinamarca", "Noruega"],
    brazilRank: 32,
    brazilScore: 6.3,
    countriesEvaluated: 156,
    executiveSummaryPtBr:
      "Investigou como a vida comunitária está se transformando sob impacto da governança democrática, do comportamento pró-social e da expansão das mídias digitais — trazendo um alerta pioneiro sobre telas e bem-estar adolescente.",
    keyFindings: [
      "Qualidade da entrega de serviços públicos e governança confiável correlacionam-se fortemente com a felicidade nacional, frequentemente mais do que o alinhamento ideológico.",
      "Jean Twenge documentou a queda acentuada do bem-estar psicológico de adolescentes nos EUA após 2012, em paralelo à substituição de encontros presenciais e sono por telas.",
      "Comportamentos pró-sociais (doação, voluntariado e ajuda cotidiana) geram benefícios bidirecionais quando praticados com autonomia e conexão interpessoal.",
    ],
    specialChaptersPtBr: [
      "Mudança na felicidade mundial e o papel da confiança governamental",
      "Comportamento pró-social e bem-estar (Aknin, Whillans, Norton & Dunn)",
      "A triste ascensão das mídias digitais e a queda do bem-estar juvenil (Twenge)",
    ],
    policyImplicationPtBr:
      "Fortalecer serviços públicos confiáveis, espaços comunitários presenciais e higiene digital na juventude é essencial para proteger a saúde emocional.",
    paaMethodologicalNote:
      "Os dados de Twenge (2019) sobre tempo de tela e depressão adolescente são correlacionais/longitudinais de tendência populacional — ponto refinado com nuances metodológicas no WHR 2026.",
    officialEditionUrl: "https://worldhappiness.report/ed/2019/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2019/",
    relatedAxes: [1, 4, 5, 7],
    permaPillars: ["R", "M", "V"],
    keywords: [
      "whr 2019",
      "comunidade",
      "governanca",
      "twenge",
      "telas",
      "prosocial",
      "brasil 32",
    ],
  },
  {
    id: "whr-2020",
    code: "WHR-2020",
    year: 2020,
    editionNumber: 8,
    releaseDatePtBr: "20 de março de 2020",
    era: "society",
    eraLabelPtBr: "Sociedade & Ambiente",
    coverPhotoKey: "community",
    coverAccentHex: "#059669",
    coverSecondaryHex: "#0284C7",
    themeTitlePtBr: "Ambientes Sociais, Urbanos e Naturais para a Felicidade",
    officialThemeEn: "Environments for Happiness: Cities, Nature & Nordic Exceptionalism",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard, Jeffrey Sachs & Jan-Emmanuel De Neve",
    rank1Country: "Finlândia",
    rank1Score: 7.81,
    top3Countries: ["Finlândia", "Dinamarca", "Suíça"],
    brazilRank: 32,
    brazilScore: 6.38,
    countriesEvaluated: 153,
    executiveSummaryPtBr:
      "Pela primeira vez na história do relatório, ranqueou a felicidade de 186 cidades ao redor do mundo, examinou o vínculo entre natureza/ODS e bem-estar, e desvendou cientificamente o 'Excepcionalismo Nórdico'.",
    keyFindings: [
      "Helsinque liderou o primeiro ranking global de cidades mais felizes; em geral, o bem-estar urbano reflete fortemente o ecossistema institucional e social do país.",
      "O capítulo sobre o Excepcionalismo Nórdico (Martela et al.) desmentiu mitos: países nórdicos não são felizes por homogeneidade étnica ou população pequena, mas por instituições transparentes, rede de proteção e altíssima confiança interpessoal.",
      "Contato frequente com ambientes naturais, qualidade do ar e progresso nos ODS ambientais associam-se positivamente à satisfação de vida.",
    ],
    specialChaptersPtBr: [
      "Cidades e felicidade: primeiro ranking mundial de 186 metrópoles",
      "A experiência nórdica: por que os países nórdicos são consistentemente os mais felizes",
      "Ambientes urbanos versus rurais e desenvolvimento sustentável (ODS)",
    ],
    policyImplicationPtBr:
      "Planejamento urbano humano (áreas verdes, transporte ativo, espaços públicos seguros) e transparência institucional replicam pilares do bem-estar nórdico em qualquer clima.",
    paaMethodologicalNote:
      "Lançado em março de 2020 no início dos lockdowns globais, seus rankings refletem coletas pré-pandemia (2017–2019); os impactos da COVID-19 entraram na edição de 2021.",
    officialEditionUrl: "https://worldhappiness.report/ed/2020/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2020/",
    relatedAxes: [2, 3, 5, 7],
    permaPillars: ["V", "R", "M"],
    keywords: [
      "whr 2020",
      "cidades",
      "helsinque",
      "excepcionalismo nordico",
      "martela",
      "natureza",
      "ambientes",
      "ods",
    ],
  },
  {
    id: "whr-2021",
    code: "WHR-2021",
    year: 2021,
    editionNumber: 9,
    releaseDatePtBr: "19 de março de 2021",
    era: "pandemic",
    eraLabelPtBr: "Pandemia & Confiança",
    coverPhotoKey: "community",
    coverAccentHex: "#B45309",
    coverSecondaryHex: "#E11D48",
    themeTitlePtBr: "COVID-19, Confiança Institucional e Resiliência Global",
    officialThemeEn: "Happiness, Trust, and Deaths under COVID-19",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard, Jeffrey Sachs & Jan-Emmanuel De Neve",
    rank1Country: "Finlândia",
    rank1Score: 7.84,
    top3Countries: ["Finlândia", "Dinamarca", "Suíça"],
    brazilRank: 35,
    brazilScore: 6.33,
    countriesEvaluated: 149,
    executiveSummaryPtBr:
      "Dedicado ao impacto do primeiro ano da pandemia de COVID-19, revelou que a confiança nas instituições públicas e entre vizinhos não apenas protegeu a saúde mental, mas salvou vidas ao reduzir drasticamente a mortalidade.",
    keyFindings: [
      "Países com maior confiança institucional e social (medida inclusive pela expectativa de devolução de uma carteira perdida) registraram taxas significativamente menores de mortalidade por COVID-19.",
      "Apesar do aumento global de emoções negativas (estresse e preocupação) em 2020, as avaliações globais de vida (Cantril) mostraram resiliência surpreendente em diversos países.",
      "Manter vínculos sociais e pertencer a uma comunidade ativa atenuou a queda da saúde mental durante o isolamento físico.",
    ],
    specialChaptersPtBr: [
      "Felicidade, confiança e mortalidade sob a pandemia de COVID-19",
      "Saúde mental e a pandemia: fatores de proteção e vulnerabilidade",
      "Trabalho remoto, emprego e bem-estar em tempos de crise sanitária",
    ],
    policyImplicationPtBr:
      "Construir confiança pública antes das crises é uma infraestrutura vital de resiliência sanitária, econômica e psicológica.",
    paaMethodologicalNote:
      "Em 2021, 95 países participaram das entrevistas Gallup por telefone em 2020; os rankings oficiais usaram a média 2018–2020 (com recorte separado de 2020 para análise da pandemia).",
    officialEditionUrl: "https://worldhappiness.report/ed/2021/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2021/",
    relatedAxes: [1, 5, 6, 7],
    permaPillars: ["R", "V", "M"],
    keywords: [
      "whr 2021",
      "covid-19",
      "pandemia",
      "confianca institucional",
      "resiliencia",
      "mortalidade",
      "brasil 35",
    ],
  },
  {
    id: "whr-2022",
    code: "WHR-2022",
    year: 2022,
    editionNumber: 10,
    releaseDatePtBr: "18 de março de 2022",
    era: "pandemic",
    eraLabelPtBr: "Pandemia & Confiança",
    coverPhotoKey: "community",
    coverAccentHex: "#E11D48",
    coverSecondaryHex: "#F59E0B",
    themeTitlePtBr: "10 Anos: O Salto Global da Benevolência e Novas Fronteiras",
    officialThemeEn: "10th Anniversary: Surge in Benevolence, Balance & Biology",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard, Jeffrey Sachs, Jan-Emmanuel De Neve, Lara Aknin & Shun Wang",
    rank1Country: "Finlândia",
    rank1Score: 7.82,
    top3Countries: ["Finlândia", "Dinamarca", "Islândia"],
    brazilRank: 38,
    brazilScore: 6.29,
    countriesEvaluated: 146,
    executiveSummaryPtBr:
      "Edição comemorativa de 10 anos do WHR. Documentou um salto histórico de ~25% em atos globais de benevolência (ajudar estranhos, doar e fazer voluntariado) em 2021 e introduziu medidas de equilíbrio e harmonia emocional.",
    keyFindings: [
      "Em todas as regiões do mundo, ajudar desconhecidos, doar para caridade e realizar voluntariado cresceram cerca de 25% em 2021 frente aos níveis pré-pandemia.",
      "Incorporou pela primeira vez conceitos de paz interior, equilíbrio e harmonia (muito valorizados em culturas orientais e globais) ao lado da Escala de Cantril.",
      "Mostrou como ciência de dados (NLP em mídias sociais) e avanços em genética/biologia complementam — sem substituir — pesquisas populacionais de bem-estar.",
    ],
    specialChaptersPtBr: [
      "Uma década de World Happiness Report: tendências de benevolência e confiança",
      "Usando ciência de dados e linguagem natural para rastrear emoções coletivas",
      "Equilíbrio, harmonia interior e contribuições da biologia para o bem-estar",
    ],
    policyImplicationPtBr:
      "Em períodos de adversidade coletiva, políticas que facilitam solidariedade e redes de apoio mútuo amplificam o salto natural de benevolência.",
    paaMethodologicalNote:
      "O capítulo sobre genética do bem-estar reforça a nuance PAA: herdabilidade populacional não significa determinismo imutável; políticas e ambiente moldam fortemente a expressão do bem-estar.",
    officialEditionUrl: "https://worldhappiness.report/ed/2022/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2022/",
    relatedAxes: [1, 3, 7],
    permaPillars: ["P", "R", "M"],
    keywords: [
      "whr 2022",
      "10 anos",
      "benevolencia",
      "25%",
      "equilibrio",
      "harmonia",
      "ajudar estranhos",
      "brasil 38",
    ],
  },
  {
    id: "whr-2023",
    code: "WHR-2023",
    year: 2023,
    editionNumber: 11,
    releaseDatePtBr: "20 de março de 2023",
    era: "pandemic",
    eraLabelPtBr: "Pandemia & Confiança",
    coverPhotoKey: "community",
    coverAccentHex: "#0284C7",
    coverSecondaryHex: "#D96B16",
    themeTitlePtBr: "Confiança, Estado Eficaz, Altruísmo e Conexão Social",
    officialThemeEn: "World Happiness, Trust and Social Connections in Times of Crisis",
    publisher: "UN Sustainable Development Solutions Network (SDSN)",
    editors: "John Helliwell, Richard Layard, Jeffrey Sachs, Jan-Emmanuel De Neve, Lara Aknin & Shun Wang",
    rank1Country: "Finlândia",
    rank1Score: 7.8,
    top3Countries: ["Finlândia", "Dinamarca", "Islândia"],
    brazilRank: 49,
    brazilScore: 6.13,
    countriesEvaluated: 137,
    executiveSummaryPtBr:
      "Analisou os efeitos estruturais pós-pandemia, o papel da capacidade estatal para o bem-estar e a primeira pesquisa global Gallup/Meta sobre solidão e conexão social — enquanto o Brasil registrou seu vale histórico (#49) no triênio 2020–2022.",
    keyFindings: [
      "O salto global de benevolência iniciado em 2020–2021 sustentou-se em 2022 cerca de 25% acima dos níveis pré-pandemia, reduzindo a desigualdade de felicidade onde a solidariedade foi maior.",
      "O Brasil recuou para o 49º lugar (média 2020–2022), refletindo o acumulado de choques sanitários, inflação e queda temporária na avaliação de vida no período pandêmico.",
      "Estudo sobre eficácia do Estado (Besley et al.) mostrou que estados capazes de arrecadar de forma justa, evitar conflitos e prover bens públicos produzem populações mais felizes.",
    ],
    specialChaptersPtBr: [
      "Felicidade mundial, confiança e conexões sociais em tempos de crise",
      "Eficácia do Estado e bem-estar dos cidadãos: capacidade fiscal, legal e coletiva",
      "Altruísmo eficaz, políticas baseadas em WELLBYs e pesquisa global de conexão social",
    ],
    policyImplicationPtBr:
      "Métricas de custo-efetividade em WELLBYs (Wellbeing-Adjusted Life Years) permitem que governos comparem o retorno real de cada real investido em bem-estar.",
    paaMethodologicalNote:
      "O vale do Brasil em 2023 (#49) capturou integralmente os três anos da pandemia (2020, 2021 e 2022), seguido de recuperação consistente em 2024 (#44), 2025 (#36) e 2026 (#32).",
    officialEditionUrl: "https://worldhappiness.report/ed/2023/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2023/",
    relatedAxes: [3, 5, 7],
    permaPillars: ["R", "M", "A"],
    keywords: [
      "whr 2023",
      "estado eficaz",
      "wellby",
      "altruismo",
      "solidao",
      "brasil 49",
      "vale pandemico",
    ],
  },
  {
    id: "whr-2024",
    code: "WHR-2024",
    year: 2024,
    editionNumber: 12,
    releaseDatePtBr: "20 de março de 2024",
    era: "generations",
    eraLabelPtBr: "Gerações & Era Digital",
    coverPhotoKey: "future",
    coverAccentHex: "#7C3AED",
    coverSecondaryHex: "#E11D48",
    themeTitlePtBr: "Felicidade por Faixa Etária e a Queda Juvenil no Ocidente",
    officialThemeEn: "Happiness Across Age Groups & Life Stages",
    publisher: "Wellbeing Research Centre · University of Oxford, Gallup & UN SDSN",
    editors: "John Helliwell, Richard Layard, Jeffrey Sachs, Jan-Emmanuel De Neve, Lara Aknin & Shun Wang",
    rank1Country: "Finlândia",
    rank1Score: 7.74,
    top3Countries: ["Finlândia", "Dinamarca", "Islândia"],
    brazilRank: 44,
    brazilScore: 6.27,
    countriesEvaluated: 143,
    executiveSummaryPtBr:
      "Primeira edição publicada sob coordenação editorial do Wellbeing Research Centre de Oxford e a primeira a ranquear países separadamente por faixa etária (menores de 30 vs. 60+), revelando a inversão da curva de felicidade juvenil na América do Norte e Europa Ocidental.",
    keyFindings: [
      "Nos EUA, Canadá, Austrália e Nova Zelândia, o bem-estar de jovens (15–24 e <30 anos) caiu tão drasticamente que os EUA saíram do Top 20 geral (#23) e caíram para #62 entre menores de 30 anos.",
      "Em contraste, na Europa Central e Oriental, jovens reportaram felicidade significativamente superior à dos idosos — mostrando que a crise juvenil não é um fenômeno biológico universal, mas contextual.",
      "A clássica 'curva em U' da felicidade ao longo da vida achatou-se ou inverteu-se em vários países ocidentais de alta renda, enquanto o Brasil iniciou sua recuperação (#44).",
    ],
    specialChaptersPtBr: [
      "Felicidade dos jovens, dos adultos e dos idosos: rankings globais por faixa etária",
      "Bem-estar de crianças e adolescentes em perspectiva global",
      "Envelhecimento saudável, apoio à demência e satisfação de vida na Índia",
    ],
    policyImplicationPtBr:
      "Escolas, universidades e políticas de juventude precisam tratar saúde emocional, pertencimento presencial e perspectiva de futuro de adolescentes como prioridade nacional.",
    paaMethodologicalNote:
      "O WHR 2024 documentou o fenômeno geracional com precisão sem atribuí-lo a uma causa única — combinando custo de moradia, pressão educacional, solidão e ambiente digital.",
    officialEditionUrl: "https://worldhappiness.report/ed/2024/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2024/",
    relatedAxes: [1, 4, 7],
    permaPillars: ["V", "R", "P"],
    keywords: [
      "whr 2024",
      "faixa etaria",
      "jovens",
      "curva em u",
      "geracoes",
      "oxford",
      "brasil 44",
      "eua 62",
    ],
  },
  {
    id: "whr-2025",
    code: "WHR-2025",
    year: 2025,
    editionNumber: 13,
    releaseDatePtBr: "20 de março de 2025",
    era: "generations",
    eraLabelPtBr: "Gerações & Era Digital",
    coverPhotoKey: "future",
    coverAccentHex: "#D96B16",
    coverSecondaryHex: "#0F766E",
    themeTitlePtBr: "Caring and Sharing: Cuidado, Partilha e Confiança na Gentileza",
    officialThemeEn: "Caring and Sharing: Benevolence, Shared Meals & Trust",
    publisher: "Wellbeing Research Centre · University of Oxford, Gallup & UN SDSN",
    editors: "John Helliwell, Richard Layard, Jeffrey Sachs, Jan-Emmanuel De Neve, Lara Aknin & Shun Wang",
    rank1Country: "Finlândia",
    rank1Score: 7.74,
    top3Countries: ["Finlândia", "Dinamarca", "Islândia"],
    brazilRank: 36,
    brazilScore: 6.49,
    countriesEvaluated: 147,
    executiveSummaryPtBr:
      "Dedicado integralmente ao impacto do cuidado e da partilha ('Caring and Sharing'), demonstrou que subestimamos sistematicamente a bondade dos estranhos, que compartilhar refeições é um dos preditores mais fortes de felicidade e marcou a entrada histórica de Costa Rica (#6) e México (#10) no Top 10.",
    keyFindings: [
      "Acreditar que um desconhecido devolveria sua carteira perdida prediz a felicidade nacional com força extraordinária — e a devolução real no mundo é quase o dobro do que as pessoas preveem.",
      "Compartilhar refeições com outras pessoas correlaciona-se tão fortemente com bem-estar quanto renda e emprego; jovens adultos comendo cada vez mais sozinhos explica parte da crise de solidão.",
      "Finlândia lidera pelo 8º ano consecutivo (7,736), Costa Rica (#6) e México (#10) estreiam no Top 10 e o Brasil sobe 8 posições para o #36.",
      "Comportamentos pró-sociais, apoio mútuo e confiança social reduzem 'mortes por desespero' e amortecem a polarização populista.",
    ],
    specialChaptersPtBr: [
      "Cap. 2: Cuidar e compartilhar — a força global da benevolência e devolução de carteiras",
      "Cap. 3–4: Compartilhar refeições e viver com outros: tamanho do lar e bem-estar",
      "Cap. 5–7: Conexão de jovens adultos, mortes por desespero e confiança social vs. populismo",
    ],
    policyImplicationPtBr:
      "Políticas que fortalecem refeições coletivas, economia do cuidado, espaços de convivência intergeracional e confiança cívica geram dividendos diretos no bem-estar e na democracia.",
    paaMethodologicalNote:
      "Base central do Eixo 7: o WHR 2025 utiliza médias 2022–2024 do Gallup World Poll e inclui o estudo experimental global de carteiras perdidas (Cohn et al.) comparado às expectativas populacionais.",
    officialEditionUrl: "https://worldhappiness.report/ed/2025/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2025/",
    relatedAxes: [1, 3, 4, 5, 6, 7],
    permaPillars: ["R", "P", "M", "V"],
    keywords: [
      "whr 2025",
      "caring and sharing",
      "cuidado",
      "partilha",
      "carteira perdida",
      "refeicoes compartilhadas",
      "costa rica",
      "mexico",
      "brasil 36",
      "finlandia 7.736",
    ],
  },
  {
    id: "whr-2026",
    code: "WHR-2026",
    year: 2026,
    editionNumber: 14,
    releaseDatePtBr: "20 de março de 2026",
    era: "generations",
    eraLabelPtBr: "Gerações & Era Digital",
    coverPhotoKey: "future",
    coverAccentHex: "#0F766E",
    coverSecondaryHex: "#F59E0B",
    themeTitlePtBr: "Bem-Estar na Era Digital, Redes Sociais e Juventude",
    officialThemeEn: "Well-being in the Digital Age: Social Media & Youth Connection",
    publisher: "Wellbeing Research Centre · University of Oxford, Gallup & UN SDSN",
    editors: "John Helliwell, Richard Layard, Jeffrey Sachs, Jan-Emmanuel De Neve, Lara Aknin & Shun Wang",
    rank1Country: "Finlândia",
    rank1Score: 7.75,
    top3Countries: ["Finlândia", "Dinamarca", "Islândia"],
    brazilRank: 32,
    brazilScore: 6.55,
    countriesEvaluated: 147,
    executiveSummaryPtBr:
      "A 14ª edição examina de forma rigorosa e matizada a relação entre vida digital, uso de redes sociais e bem-estar juvenil no mundo — consolidando a Finlândia no 1º lugar pelo 9º ano consecutivo e a recuperação contínua do Brasil para o #32.",
    keyFindings: [
      "Distingue tipos de uso digital: consumo passivo e feeds algorítmicos centrados em comparação de imagem associam-se a quedas no bem-estar adolescente (especialmente em meninas em países ocidentais), enquanto mensageria ativa e conexão combinada a vínculos presenciais mostram efeitos neutros ou resilientes.",
      "Na América Latina, vínculos familiares e comunitários presenciais fortes funcionam como amortecedor relevante para o bem-estar na era digital — com a Costa Rica avançando ao topo regional e o Brasil subindo ao #32.",
      "A Finlândia sustenta a liderança mundial pelo 9º ano consecutivo, ancorada em confiança interpessoal, baixa corrupção e educação pública equitativa.",
    ],
    specialChaptersPtBr: [
      "Bem-estar na era digital: uso passivo vs. conexão ativa em redes sociais",
      "Juventude, saúde mental e fronteiras entre tecnologia e presença real",
      "Evolução global dos rankings (2023–2025) e resiliência na América Latina",
    ],
    policyImplicationPtBr:
      "A resposta científica não é demonizar toda a tecnologia, mas proteger sono e convivência presencial, regular designs aditivos para menores e ensinar letramento digital socioemocional.",
    paaMethodologicalNote:
      "Nuance PAA v3.0: o WHR 2026 alerta explicitamente contra generalizações simplistas sobre telas — o impacto depende de quem usa, como usa (passivo vs. social ativo) e do que a tela desloca (sono e vínculos reais).",
    officialEditionUrl: "https://worldhappiness.report/ed/2026/",
    officialPdfPageUrl: "https://worldhappiness.report/ed/2026/",
    relatedAxes: [1, 4, 6, 7],
    permaPillars: ["E", "R", "V"],
    keywords: [
      "whr 2026",
      "era digital",
      "redes sociais",
      "adolescentes",
      "juventude",
      "finlandia 9 ano",
      "brasil 32",
      "uso passivo",
    ],
  },
];

export const CANTRIL_COUNTRY_PRESETS: readonly CantrilPresetProfile[] = [
  {
    id: "finland-2025",
    label: "Finlândia (Líder 9x)",
    subtitle: "Confiança social altíssima, instituições limpas e liberdade",
    yearTag: "WHR 2025–2026",
    actualScore: 7.74,
    actualRank: "#1 Global",
    inputs: {
      gdp: 88,
      socialSupport: 96,
      healthyLife: 88,
      freedom: 95,
      generosity: 56,
      trustNoCorruption: 92,
    },
  },
  {
    id: "brazil-2026",
    label: "Brasil (Recuperação)",
    subtitle: "Forte calor humano e liberdade, com desafio em confiança institucional",
    yearTag: "WHR 2025–2026",
    actualScore: 6.52,
    actualRank: "#36 → #32",
    inputs: {
      gdp: 64,
      socialSupport: 84,
      healthyLife: 72,
      freedom: 82,
      generosity: 52,
      trustNoCorruption: 30,
    },
  },
  {
    id: "brazil-2015",
    label: "Brasil 2015 (Pico Histórico)",
    subtitle: "Melhor posição da série histórica impulsionada por otimismo e vínculos",
    yearTag: "WHR 2015",
    actualScore: 6.98,
    actualRank: "#16 Global",
    inputs: {
      gdp: 68,
      socialSupport: 90,
      healthyLife: 73,
      freedom: 86,
      generosity: 58,
      trustNoCorruption: 44,
    },
  },
  {
    id: "brazil-2023",
    label: "Brasil 2023 (Vale Pandêmico)",
    subtitle: "Triênio 2020–2022 sob pressão sanitária, econômica e polarização",
    yearTag: "WHR 2023",
    actualScore: 6.13,
    actualRank: "#49 Global",
    inputs: {
      gdp: 60,
      socialSupport: 76,
      healthyLife: 68,
      freedom: 74,
      generosity: 44,
      trustNoCorruption: 24,
    },
  },
  {
    id: "costa-rica-2025",
    label: "Costa Rica (Paradoxo Latino)",
    subtitle: "Top 10 global com PIB moderado graças a vínculos, paz e propósito",
    yearTag: "WHR 2025–2026",
    actualScore: 7.27,
    actualRank: "Top 6 Global",
    inputs: {
      gdp: 70,
      socialSupport: 92,
      healthyLife: 86,
      freedom: 93,
      generosity: 60,
      trustNoCorruption: 58,
    },
  },
];

const FACTOR_META: readonly {
  key: keyof CantrilSimulatorInputs;
  label: string;
  maxPoints: number;
  colorHex: string;
}[] = [
  { key: "gdp", label: "PIB per capita (log)", maxPoints: 1.78, colorHex: "#0F766E" },
  { key: "socialSupport", label: "Suporte Social", maxPoints: 1.72, colorHex: "#E11D48" },
  { key: "healthyLife", label: "Expectativa de Vida Saudável", maxPoints: 0.96, colorHex: "#0284C7" },
  { key: "freedom", label: "Liberdade de Escolha", maxPoints: 0.94, colorHex: "#D96B16" },
  { key: "generosity", label: "Generosidade & Partilha", maxPoints: 0.45, colorHex: "#F59E0B" },
  { key: "trustNoCorruption", label: "Confiança / Baixa Corrupção", maxPoints: 0.58, colorHex: "#7C3AED" },
];

const DYSTOPIA_BASELINE = 2.05;

function clamp100(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, n));
}

export function computeCantrilSimulation(inputs: CantrilSimulatorInputs): CantrilSimulationResult {
  const contributions: CantrilFactorContribution[] = FACTOR_META.map((meta) => {
    const ratio = clamp100(inputs[meta.key]) / 100;
    const points = Number((ratio * meta.maxPoints).toFixed(2));
    return {
      key: meta.key,
      label: meta.label,
      points,
      maxPoints: meta.maxPoints,
      colorHex: meta.colorHex,
    };
  });

  const factorSum = contributions.reduce((acc, item) => acc + item.points, 0);
  const totalScore = Number(Math.max(DYSTOPIA_BASELINE, Math.min(8.5, DYSTOPIA_BASELINE + factorSum)).toFixed(2));

  let projectedBandLabel = "Faixa de Vulnerabilidade Social";
  let estimatedRankRange = "Abaixo do Top 100";
  if (totalScore >= 7.35) {
    projectedBandLabel = "Padrão Nórdico / Elite Global";
    estimatedRankRange = "Top 1 – 5 Global";
  } else if (totalScore >= 6.95) {
    projectedBandLabel = "Alto Florescimento Nacional";
    estimatedRankRange = "Top 6 – 20 Global";
  } else if (totalScore >= 6.45) {
    projectedBandLabel = "Faixa Superior em Ascensão";
    estimatedRankRange = "Top 21 – 40 Global";
  } else if (totalScore >= 5.8) {
    projectedBandLabel = "Faixa Intermediária Global";
    estimatedRankRange = "Top 41 – 70 Global";
  } else if (totalScore >= 5.0) {
    projectedBandLabel = "Faixa de Atenção Estrutural";
    estimatedRankRange = "Top 71 – 100 Global";
  }

  const sortedByShare = [...contributions].sort(
    (a, b) => b.points / b.maxPoints - a.points / a.maxPoints,
  );
  const strongestFactor = sortedByShare[0];
  const biggestBottleneck = sortedByShare[sortedByShare.length - 1];

  let scientificFeedbackPtBr = "";
  if (inputs.socialSupport >= 85 && inputs.gdp <= 72) {
    scientificFeedbackPtBr =
      "Efeito Paradoxo Latino-Americano (WHR 2018 & 2025): suporte social elevado, calor comunitário e liberdade compensam um PIB intermediário e empurram o país para o terço superior global.";
  } else if (inputs.trustNoCorruption >= 80 && inputs.socialSupport >= 85) {
    scientificFeedbackPtBr =
      "Padrão Excepcionalismo Nórdico (WHR 2020 & 2025): a combinação de altíssimo suporte social, instituições confiáveis e autonomia pessoal gera estabilidade mesmo diante de crises econômicas ou climáticas.";
  } else if (inputs.gdp >= 80 && inputs.socialSupport < 60) {
    scientificFeedbackPtBr =
      "Armadilha do PIB Isolado (WHR 2012 & 2024): renda elevada sem rede de apoio e confiança social produz estagnação no Cantril e vulnerabilidade à epidemia de solidão.";
  } else {
    scientificFeedbackPtBr = `Neste cenário, o maior motor do bem-estar é ${strongestFactor.label} (+${strongestFactor.points.toFixed(2)} pts), enquanto o maior espaço de ganho estrutural está em ${biggestBottleneck.label}.`;
  }

  return {
    totalScore,
    dystopiaBaseline: DYSTOPIA_BASELINE,
    contributions,
    projectedBandLabel,
    estimatedRankRange,
    strongestFactor,
    biggestBottleneck,
    scientificFeedbackPtBr,
  };
}

export const WHR_DETECTIVE_CHALLENGES: readonly WhrDetectiveChallenge[] = [
  {
    id: "whr-ch-1",
    editionYear: 2013,
    editionCode: "WHR-2013",
    title: "A Lacuna Cronológica & Saúde Mental",
    scenarioPtBr:
      "Um colega afirma que leu o 'World Happiness Report 2014' e que o PIB foi apontado como o único preditor relevante de infelicidade individual.",
    questionPtBr: "À luz do acervo oficial do WHR, qual correção científica (PAA v3.0) é exata?",
    options: [
      "Não houve edição flagship em 2014 (a série saltou de 2013 para 2015), e o WHR 2013 provou que transtornos de saúde mental são o maior determinante individual isolado de infelicidade.",
      "O WHR 2014 foi o mais longo da história e concluiu que renda explica 95% da felicidade individual.",
      "O WHR só começou a ser publicado em 2015 após os ODS da ONU.",
      "Saúde mental só passou a ser analisada a partir da edição de 2021 na pandemia.",
    ],
    correctIndex: 0,
    explanationPtBr:
      "Exato! A série oficial pulou 2014 (indo de set. 2013 a abr. 2015), e o WHR 2013 já dedicou um capítulo seminal provando que saúde mental é o determinante individual mais crítico da infelicidade.",
    sourceUrl: "https://worldhappiness.report/ed/2013/",
  },
  {
    id: "whr-ch-2",
    editionYear: 2018,
    editionCode: "WHR-2018",
    title: "O Experimento Natural da Migração",
    scenarioPtBr:
      "Em um debate de políticas públicas, alguém argumenta que 'países nórdicos são felizes apenas por genética ou cultura imutável, então instituições locais não fazem diferença'.",
    questionPtBr: "O que o ranking de felicidade de imigrantes do WHR 2018 (117 países) demonstrou?",
    options: [
      "Imigrantes mantêm exatamente o mesmo score de felicidade do país de origem por toda a vida.",
      "A felicidade dos imigrantes converge fortemente para a média dos nativos do país de destino (r > 0,96), provando o peso do ambiente social e institucional.",
      "A Finlândia só lidera entre nativos, ficando abaixo da média entre residentes nascidos no exterior.",
      "Migração sempre reduz o bem-estar tanto de quem migra quanto das cidades anfitriãs.",
    ],
    correctIndex: 1,
    explanationPtBr:
      "Correto! O WHR 2018 mostrou correlação superior a 0,96 entre felicidade de imigrantes e nativos, com a Finlândia liderando ambos os rankings — prova robusta do papel das instituições e do tecido social.",
    sourceUrl: "https://worldhappiness.report/ed/2018/",
  },
  {
    id: "whr-ch-3",
    editionYear: 2024,
    editionCode: "WHR-2024",
    title: "A Inversão da Curva em U nos Jovens",
    scenarioPtBr:
      "Você está desenhando um programa escolar e precisa explicar por que o WHR 2024 gerou repercussão mundial ao separar os rankings por faixa etária.",
    questionPtBr: "Qual descoberta central do WHR 2024 redefine políticas de juventude?",
    options: [
      "Jovens abaixo de 30 anos tornaram-se o grupo mais feliz em todos os países da América do Norte.",
      "A felicidade juvenil despencou em países ocidentais de alta renda (como EUA #62 entre <30 anos), achatando ou invertendo a curva em U — enquanto na Europa Oriental os jovens ficaram mais felizes que idosos.",
      "O estudo concluiu que a idade não produz nenhuma diferença estatística na Escala de Cantril.",
      "A Finlândia perdeu o 1º lugar global pela primeira vez desde 2018.",
    ],
    correctIndex: 1,
    explanationPtBr:
      "Perfeito! O WHR 2024 revelou que a crise juvenil é fortemente concentrada em certos contextos (especialmente América do Norte e Europa Ocidental), provando que políticas e ambiente social fazem diferença decisiva.",
    sourceUrl: "https://worldhappiness.report/ed/2024/",
  },
  {
    id: "whr-ch-4",
    editionYear: 2025,
    editionCode: "WHR-2025",
    title: "O Teste da Carteira Perdida & Refeições",
    scenarioPtBr:
      "O WHR 2025 ('Caring and Sharing') trouxe achados contraintuitivos sobre gentileza cotidiana e convivência à mesa.",
    questionPtBr: "Qual combinação resume os achados verificados do WHR 2025?",
    options: [
      "As pessoas superestimam a bondade alheia e comer sozinho aumenta o foco e a felicidade.",
      "A devolução real de carteiras perdidas é quase o dobro do esperado pelas pessoas, compartilhar refeições é um forte preditor de bem-estar, e Costa Rica (#6) e México (#10) entraram no Top 10.",
      "O Brasil caiu para o 60º lugar em 2025 devido à baixa generosidade.",
      "Apenas doações financeiras acima de US$ 1.000 produzem aumento no Cantril.",
    ],
    correctIndex: 1,
    explanationPtBr:
      "Excelente! O WHR 2025 demonstrou que somos excessivamente pessimistas quanto à bondade dos estranhos, destacou o poder de compartilhar refeições e registrou o salto do Brasil para #36 e a estreia de Costa Rica e México no Top 10.",
    sourceUrl: "https://worldhappiness.report/ed/2025/",
  },
  {
    id: "whr-ch-5",
    editionYear: 2026,
    editionCode: "WHR-2026",
    title: "Nuance Científica na Era Digital (PAA v3.0)",
    scenarioPtBr:
      "Uma escola pergunta se deve proibir todo acesso digital com base no WHR 2026 ou diferenciar tipos de uso.",
    questionPtBr: "Qual síntese representa com rigor a evidência do WHR 2026 sobre tecnologia e bem-estar?",
    options: [
      "Qualquer uso de internet reduz automaticamente o bem-estar de todos os jovens da mesma forma em todo o planeta.",
      "O impacto depende do padrão de uso e do contexto: consumo passivo/comparação em feeds algorítmicos associa-se a piora na saúde mental juvenil, enquanto comunicação ativa somada a vínculos presenciais fortes (como na América Latina) mostra resiliência.",
      "Redes sociais aumentam a felicidade adolescente proporcionalmente ao número de horas online.",
      "O WHR 2026 deixou de usar a Escala de Cantril e passou a medir apenas curtidas digitais.",
    ],
    correctIndex: 1,
    explanationPtBr:
      "Rigor nota 10! O WHR 2026 diferencia uso passivo/comparativo de comunicação ativa e reforça que proteger o sono e os laços presenciais é a chave para a saúde emocional juvenil na era digital.",
    sourceUrl: "https://worldhappiness.report/ed/2026/",
  },
  {
    id: "whr-ch-6",
    editionYear: 2016,
    editionCode: "WHR-2016",
    title: "Desigualdade de Felicidade vs. Média Nacional",
    scenarioPtBr:
      "Um prefeito analisa apenas a média do PIB municipal para decidir prioridades de investimento social.",
    questionPtBr: "Qual lição do WHR 2016 (e reafirmada nos WHRs 2023–2025) amplia essa gestão pública?",
    options: [
      "Países e cidades onde a felicidade é distribuída de forma mais igualitária — reduzindo o sofrimento na base — alcançam médias globais de satisfação significativamente maiores.",
      "A desigualdade de felicidade não tem relação com a média nacional de bem-estar.",
      "Apenas o coeficiente de Gini de renda determina a felicidade de uma população.",
      "Intervenções em bem-estar funcionam melhor quando focadas exclusivamente no topo de renda.",
    ],
    correctIndex: 0,
    explanationPtBr:
      "Exato! Desde o WHR 2016, os dados comprovam que reduzir a desigualdade de bem-estar e combater o sofrimento na base gera ganhos desproporcionalmente maiores para toda a sociedade.",
    sourceUrl: "https://worldhappiness.report/ed/2016/",
  },
];

export function filterWhReports(params: {
  era?: "all" | WhrEraId;
  query?: string;
}): WhReportEdition[] {
  const { era = "all", query = "" } = params;
  const norm = query
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  return WORLD_HAPPINESS_REPORTS.filter((ed) => {
    if (era !== "all" && ed.era !== era) return false;
    if (!norm) return true;
    const haystack = [
      String(ed.year),
      ed.code,
      ed.themeTitlePtBr,
      ed.officialThemeEn,
      ed.rank1Country,
      ed.executiveSummaryPtBr,
      ed.policyImplicationPtBr,
      ...ed.keyFindings,
      ...ed.specialChaptersPtBr,
      ...ed.keywords,
    ]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return haystack.includes(norm);
  });
}

export function getWhReportByYear(year: number): WhReportEdition | undefined {
  return WORLD_HAPPINESS_REPORTS.find((ed) => ed.year === year);
}
