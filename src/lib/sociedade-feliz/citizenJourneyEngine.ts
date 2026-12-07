/**
 * Motor Puro da Jornada Cidadã — Modelo Demonstrativo "Sociedade Mais Feliz"
 *
 * Responsável por:
 * 1. Validação rigorosa do cadastro cidadão com governança LGPD (incluindo proteção de menores Art. 14).
 * 2. Cálculo do diagnóstico PERMA+V Express (6 dimensões científicas de florescimento).
 * 3. Roteamento inteligente de trilha (Intenção × Tempo Diário × Perfil × PERMA+V -> Curso/Módulo ideal).
 * 4. Agregação estritamente anonimizada para a prévia demonstrativa do Observatório Municipal.
 * 5. Catálogo verificado PAA v4.0 (evidências reais + separação transparente do que é simulação demonstrativa).
 */

export type CitizenProfile =
  | "jovem"
  | "cidadao"
  | "educador"
  | "empresa"
  | "gestor_publico";

export type CitizenIntention =
  | "saude_emocional"
  | "jovens_escola"
  | "nr1_empresa"
  | "municipio"
  | "ciencia_felicidade";

export type DailyMinutesOption = 5 | 10 | 20;

export type PermaVKey = "P" | "E" | "R" | "M" | "A" | "V";

export type PermaVExpressScores = Record<PermaVKey, number>;

export interface PermaVDimensionMeta {
  readonly key: PermaVKey;
  readonly name: string;
  readonly shortLabel: string;
  readonly prompt: string;
  readonly microPractice: string;
  readonly axisNumber: number;
  readonly youthModuleSlug: string;
}

export interface CitizenRegistration {
  readonly name: string;
  readonly email: string;
  readonly whatsapp: string;
  readonly city: string;
  readonly state: string;
  readonly isUnder18: boolean;
  readonly lgpdAccepted: boolean;
}

export interface RegistrationValidationResult {
  readonly valid: boolean;
  readonly errors: Record<string, string>;
  readonly requiresGuardianNotice: boolean;
}

export interface CitizenJourneyInput {
  readonly profile: CitizenProfile;
  readonly intention: CitizenIntention;
  readonly dailyMinutes: DailyMinutesOption;
  readonly permaScores: PermaVExpressScores;
  readonly registration: CitizenRegistration;
}

export interface PermaAnalysis {
  readonly overallPercent: number;
  readonly dimensions: Array<{
    readonly key: PermaVKey;
    readonly name: string;
    readonly percent: number;
  }>;
  readonly strongest: { readonly key: PermaVKey; readonly name: string; readonly percent: number };
  readonly priorityLever: { readonly key: PermaVKey; readonly name: string; readonly percent: number };
  readonly bandLabel: string;
}

export interface TrackRecommendation {
  readonly programId: "ciencia_bem_estar" | "formacao_7_eixos" | "nr1_gratuito";
  readonly programTitle: string;
  readonly trackBadge: string;
  readonly headline: string;
  readonly rationale: string;
  readonly startRoute: string;
  readonly startCtaLabel: string;
  readonly secondaryRoute: string;
  readonly secondaryCtaLabel: string;
  readonly weeklyCadenceLabel: string;
  readonly immediateMicroPractice: string;
  readonly provinhaRoute: string;
  readonly permaAnalysis: PermaAnalysis;
}

export interface MunicipalObservatorySnapshot {
  readonly isDemonstrativeSimulation: true;
  readonly transparencyLabel: string;
  readonly cityLabel: string;
  readonly sampleNote: string;
  readonly anonymizedIndicators: Array<{
    readonly key: PermaVKey;
    readonly label: string;
    readonly cityBaselinePct: number;
    readonly withUserContributionPct: number;
  }>;
  readonly overallCityIndexPct: number;
  readonly topPublicPriority: string;
  readonly piiExposed: false;
}

export interface VerifiedEvidenceItem {
  readonly id: string;
  readonly metric: string;
  readonly context: string;
  readonly source: string;
  readonly scope: string;
}

export interface DemocratizedProgramInfo {
  readonly id: "formacao_7_eixos" | "ciencia_bem_estar" | "nr1_gratuito";
  readonly numberLabel: string;
  readonly audience: string;
  readonly title: string;
  readonly shortSummary: string;
  readonly durationLabel: string;
  readonly accessRoute: string;
  readonly accessCta: string;
  readonly modalSubtitle: string;
  readonly highlights: readonly string[];
  readonly scientificBasis: string;
  readonly gamificationBenefit: string;
}

export interface MultiplierChannel {
  readonly id: string;
  readonly number: string;
  readonly actor: string;
  readonly title: string;
  readonly mechanism: string;
  readonly multiplierEffect: string;
  readonly costForCitizen: string;
  readonly examples: readonly string[];
}

export interface MarketplaceCategory {
  readonly id: string;
  readonly title: string;
  readonly roleInEcosystem: string;
  readonly curationRule: string;
  readonly sponsorBenefit: string;
}

export const PERMA_V_DIMENSIONS: readonly PermaVDimensionMeta[] = [
  {
    key: "P",
    name: "Emoções Positivas",
    shortLabel: "Emoções",
    prompt: "Com que frequência você vivenciou serenidade, gratidão ou leveza na última semana?",
    microPractice:
      "Saboreamento de 60 segundos: escolha um momento simples de hoje e registre 2 detalhes sensoriais reais.",
    axisNumber: 1,
    youthModuleSlug: "mentiras",
  },
  {
    key: "E",
    name: "Engajamento & Foco",
    shortLabel: "Foco",
    prompt: "Quanto você conseguiu mergulhar em atividades com presença plena (estado de Flow)?",
    microPractice:
      "Bloco de 10 minutos sem notificações em uma tarefa que exige sua atenção genuína.",
    axisNumber: 3,
    youthModuleSlug: "expectativas",
  },
  {
    key: "R",
    name: "Relacionamentos",
    shortLabel: "Vínculos",
    prompt: "O quanto você se sentiu ouvido, apoiado e conectado a pessoas importantes?",
    microPractice:
      "Micro-conexão pró-social: envie uma mensagem genuína de reconhecimento a alguém da sua rede ainda hoje.",
    axisNumber: 7,
    youthModuleSlug: "rewirements",
  },
  {
    key: "M",
    name: "Propósito & Sentido",
    shortLabel: "Sentido",
    prompt: "Suas ações da semana estiveram conectadas a valores que realmente importam para você?",
    microPractice:
      "Escreva em 1 frase quem se beneficia quando você coloca sua principal força em prática hoje.",
    axisNumber: 2,
    youthModuleSlug: "habitos",
  },
  {
    key: "A",
    name: "Realização",
    shortLabel: "Avanço",
    prompt: "Você percebeu pequenas vitórias ou avanços concretos nas suas metas pessoais?",
    microPractice:
      "Método WOOP de 60s: defina 1 micro-meta de hoje e antecipe o principal obstáculo com um plano 'Se... então...'.",
    axisNumber: 4,
    youthModuleSlug: "habitos",
  },
  {
    key: "V",
    name: "Vitalidade (Sono & Corpo)",
    shortLabel: "Vitalidade",
    prompt: "Como estiveram sua energia física, qualidade do sono e pausas de recuperação?",
    microPractice:
      "Suspiro fisiológico (Stanford): 2 inspirações nasais curtas seguidas de 1 expiração longa e lenta, por 3 ciclos.",
    axisNumber: 6,
    youthModuleSlug: "hacks",
  },
] as const;

export const PROFILE_OPTIONS: ReadonlyArray<{
  readonly id: CitizenProfile;
  readonly label: string;
  readonly hint: string;
}> = [
  { id: "cidadao", label: "Cidadão / Família", hint: "Bem-estar pessoal e familiar" },
  { id: "jovem", label: "Jovem / Estudante", hint: "Trilha dinâmica inspirada em Yale" },
  { id: "educador", label: "Educador / Escola", hint: "Sala de aula e jovens" },
  { id: "empresa", label: "Empresa / RH", hint: "NR-1 gratuito + equipe" },
  { id: "gestor_publico", label: "Gestor Público", hint: "Município, saúde e educação" },
];

export const INTENTION_OPTIONS: ReadonlyArray<{
  readonly id: CitizenIntention;
  readonly label: string;
}> = [
  { id: "saude_emocional", label: "Cuidar da minha saúde emocional e rotina" },
  { id: "jovens_escola", label: "Apoiar jovens, filhos ou estudantes" },
  { id: "nr1_empresa", label: "Implementar prevenção psicossocial (NR-1) na empresa" },
  { id: "municipio", label: "Levar o programa para minha cidade ou comunidade" },
  { id: "ciencia_felicidade", label: "Aprofundar na Ciência da Felicidade (7 Eixos)" },
];

export const DAILY_MINUTES_OPTIONS: ReadonlyArray<{
  readonly value: DailyMinutesOption;
  readonly label: string;
  readonly rhythm: string;
}> = [
  { value: 5, label: "5 min/dia", rhythm: "Micro-pílulas no ônibus ou café" },
  { value: 10, label: "10 min/dia", rhythm: "1 aula curta + prática prática" },
  { value: 20, label: "20+ min/dia", rhythm: "Imersão completa + Provinha" },
];

export const VERIFIED_CIVIC_EVIDENCE: readonly VerifiedEvidenceItem[] = [
  {
    id: "oms-mental-health",
    metric: "1 em 8",
    context: "pessoas no mundo convivem com algum transtorno mental, com ansiedade e depressão liderando a carga global.",
    source: "OMS · World Mental Health Report (2022)",
    scope: "Urgência de saúde pública",
  },
  {
    id: "mte-nr1",
    metric: "NR-1 / GRO",
    context: "empresas brasileiras passam a incluir a gestão de riscos psicossociais no Programa de Gerenciamento de Riscos.",
    source: "Portaria MTE nº 1.419/2024",
    scope: "Alavanca corporativa B2B",
  },
  {
    id: "whr-social-support",
    metric: "6 fatores",
    context: "do World Happiness Report mostram que suporte social, confiança comunitária e liberdade de escolha elevam o bem-estar coletivo.",
    source: "World Happiness Report · Oxford / SDSN",
    scope: "Base para cidades felizes",
  },
  {
    id: "lgpd-civic",
    metric: "LGPD Art. 14",
    context: "dados do diagnóstico PERMA+V são estritamente anonimizados para o município, com proteção específica para menores.",
    source: "Lei nº 13.709/2018 (LGPD)",
    scope: "Governança ética",
  },
];

export const DEMOCRATIZED_PROGRAMS: readonly DemocratizedProgramInfo[] = [
  {
    id: "formacao_7_eixos",
    numberLabel: "01",
    audience: "Cidadãos, educadores e lideranças",
    title: "Formação em Ciência da Felicidade (7 Eixos)",
    shortSummary:
      "35 módulos estruturados sobre florescimento humano, sustentabilidade, trabalho, educação positiva e World Happiness Report.",
    durationLabel: "7 Eixos · 35 módulos · Laboratórios práticos",
    accessRoute: "/ciencia-da-felicidade/curso",
    accessCta: "Explorar os 7 Eixos",
    modalSubtitle: "Currículo completo com neuroaprendizagem, vídeos TED curados, artigos interativos e mentoria AlegrIA.",
    highlights: [
      "35 módulos distribuídos em 7 eixos científicos verificados pelo Protocolo Anti-Alucinação.",
      "45 vídeos TED integrados com roteiros de aprendizagem ativa e síntese aplicada.",
      "Acervo interativo do World Happiness Report e 9 laboratórios práticos (PERMA+V, Respiração, Gratidão, WOOP).",
      "Provinha da Alegria ao fim de cada módulo com nota na hora, Diplominha em PDF e acúmulo de XPs.",
    ],
    scientificBasis: "Seligman (PERMA+V), Csikszentmihalyi (Flow), Lyubomirsky, Sen & Nussbaum, World Happiness Report.",
    gamificationBenefit: "Cada módulo aprovado emite Diplominha de Participação e soma XPs para sorteios de experiências culturais e de bem-estar.",
  },
  {
    id: "ciencia_bem_estar",
    numberLabel: "02",
    audience: "Jovens, adolescentes e escolas",
    title: "Ciência do Bem-Estar para Jovens e Adolescentes",
    shortSummary:
      "Jornada ágil inspirada no curso da Universidade de Yale com vídeos legendados em português, audioguia e desafios reais.",
    durationLabel: "5 módulos · 31 aulas · 5 a 10 min/dia",
    accessRoute: "/ciencia-do-bem-estar",
    accessCta: "Abrir trilha para jovens",
    modalSubtitle: "Desenhada contra a ansiedade digital, comparação social e sobrecarga escolar com linguagem acessível.",
    highlights: [
      "5 módulos progressivos: Grandes Mentiras, Expectativas, Rewirements, Hacks Cerebrais e Hábitos Duradouros.",
      "Legendas em português automatizadas nos vídeos + Audioguia em Português integrado em cada aula.",
      "Artigos científicos interativos e dinâmicas anti-burnout aplicáveis em escolas públicas e privadas.",
      "Provinha da Alegria com feedback instantâneo e Diplominha para engajar turmas e famílias.",
    ],
    scientificBasis: "Inspiração pedagógica na ciência do bem-estar (Laurie Santos / Yale), Psicologia Cognitiva e hábitos baseados em evidências.",
    gamificationBenefit: "Estudantes acumulam XPs de participação em atividades saudáveis — incentivados por parceiros culturais da cidade.",
  },
  {
    id: "nr1_gratuito",
    numberLabel: "03",
    audience: "Empresas, RHs e lideranças",
    title: "NR-1 da Felicidade · Diagnóstico Gratuito Guiado por IA",
    shortSummary:
      "Guia prático e gratuito para empresas estruturarem a prevenção de riscos psicossociais (GRO/PGR) e cuidarem das equipes.",
    durationLabel: "Playbook interativo · Diagnóstico + PDCA",
    accessRoute: "/playbook-nr1",
    accessCta: "Acessar Hub NR-1 Gratuito",
    modalSubtitle: "Porta de entrada B2B que transforma conformidade legal em cultura preventiva e multiplicação para famílias.",
    highlights: [
      "Mapeamento inicial dos fatores psicossociais alinhado à Portaria MTE nº 1.419/2024.",
      "Direcionamento guiado por IA para planos de ação preventivos e documentação de boas práticas.",
      "Empresas participantes levam o acesso gratuito aos cursos de bem-estar para colaboradores e seus familiares.",
      "Caminho transparente para a empresa apoiar sorteios locais ou anunciar no Marketplace Curado de Bem-Estar.",
    ],
    scientificBasis: "Portaria MTE nº 1.419/2024 (NR-1/GRO), Segurança Psicológica (Amy Edmondson) e Gestão Preventiva de Estresse Ocupacional.",
    gamificationBenefit: "Empresas apoiadoras recebem Selo de Empresa Amiga da Felicidade e patrocinam experiências para cidadãos e equipes.",
  },
];

export const MULTIPLIER_NETWORK_CHANNELS: readonly MultiplierChannel[] = [
  {
    id: "transporte-tv",
    number: "01",
    actor: "Prefeitura & Mídia Pública",
    title: "TV dos Ônibus, TV Pública e Pontos de Fluxo",
    mechanism:
      "Pílulas de 15 segundos com QR Code nas telas de ônibus, terminais, rádios comunitárias e TV aberta pública convidando o cidadão para o teste PERMA+V de 60s.",
    multiplierEffect: "Atinge quem está no trajeto diário casa-trabalho-escola sem depender de verba pesada de anúncios pagos.",
    costForCitizen: "Gratuito (custeado por permuta cívica e apoiadores locais)",
    examples: ["Telas de ônibus urbanos e metrô", "TVs públicas e educativas", "Postos de saúde (UBS) e CRAS"],
  },
  {
    id: "empresas-nr1",
    number: "02",
    actor: "Empresas & Associações Comerciais",
    title: "NR-1 Gratuito -> Colaboradores -> Famílias",
    mechanism:
      "A empresa entra pelo guia gratuito de NR-1/GRO, compartilha o curso com o time e incentiva pais e mães a liberarem a trilha de Yale para os filhos adolescentes.",
    multiplierEffect: "Cada empresa engajada multiplica o alcance em efeito cascata para dezenas ou milhares de lares.",
    costForCitizen: "Gratuito para empresa (base), colaboradores e famílias",
    examples: ["RH e SIPAT / CIPA", "Associações Comerciais (ACIs) e CDL", "Cooperativas e polos industriais"],
  },
  {
    id: "redes-parceiras",
    number: "03",
    actor: "Redes Culturais & Terceiro Setor",
    title: "Alianças com Redes de Impacto e Escolas",
    mechanism:
      "Parcerias de divulgação orgânica com instituições de cultura, filosofia prática, voluntariado e educação que já possuem capilaridade nacional e confiança comunitária.",
    multiplierEffect: "Multiplica credibilidade e capilaridade em bairros, escolas e grupos comunitários com custo marginal próximo de zero.",
    costForCitizen: "100% gratuito e apartidário",
    examples: ["Redes culturais e filosóficas (ex.: Nova Acrópole)", "Redes solidárias (ex.: Rede Amigos do Bem)", "Escolas públicas, privadas e universidades"],
  },
  {
    id: "parceiros-premios",
    number: "04",
    actor: "Parceiros Locais & Marketplace",
    title: "Diplominhas, Sorteios e Economia do Bem-Estar",
    mechanism:
      "Cinemas, teatros, livrarias, parques, academias e marcas éticas doam experiências para os sorteios da Provinha da Alegria e ganham visibilidade qualificada.",
    multiplierEffect: "Sustenta financeiramente a plataforma mantendo o acesso gratuito para toda a população e estimulando a conclusão real dos cursos.",
    costForCitizen: "Cidadão ganha benefícios reais ao estudar e praticar",
    examples: ["Ingressos de cinema, teatro e museus", "Trilhas guiadas, yoga e esportes", "Livros e oficinas presenciais de parceiros"],
  },
];

export const CURATED_MARKETPLACE_CATEGORIES: readonly MarketplaceCategory[] = [
  {
    id: "saude-evidencia",
    title: "Saúde Emocional & Terapias Baseadas em Evidências",
    roleInEcosystem: "Conecta cidadãos que desejam acompanhamento individual a psicólogos e clínicas com registro profissional ativo (CRP/CRM).",
    curationRule: "Verificação obrigatória de conselho de classe e adesão ao código ético — zero promessas milagrosas.",
    sponsorBenefit: "Visibilidade qualificada para públicos já educados sobre saúde mental preventiva.",
  },
  {
    id: "cultura-lazer",
    title: "Cultura, Cinema, Teatro & Experiências Sociais",
    roleInEcosystem: "Transforma XPs da Provinha da Alegria em sorteios e cortesias para experiências presenciais que fortalecem vínculos.",
    curationRule: "Parceiros oferecem cotas de cortesias ou descontos reais para participantes com Diplominha ativo.",
    sponsorBenefit: "Associação direta da marca à agenda positiva de felicidade pública da cidade.",
  },
  {
    id: "movimento-natureza",
    title: "Movimento, Sono, Nutrição & Natureza",
    roleInEcosystem: "Estúdios, parques, assessorias esportivas e projetos de biofilia que apoiam o pilar Vitalidade (V do PERMA+V).",
    curationRule: "Curadoria focada em saúde física acessível, sono reparador e convivência ao ar livre.",
    sponsorBenefit: "Captação local segmentada por interesse em hábitos saudáveis.",
  },
  {
    id: "consultorias-nr1",
    title: "Especialistas em NR-1, Cultura & Educação Positiva",
    roleInEcosystem: "Atende empresas e escolas que começaram no guia gratuito e precisam de implementação presencial aprofundada.",
    curationRule: "Profissionais alinhados à metodologia científica do Instituto Felicidade para Todos.",
    sponsorBenefit: "Fluxo contínuo de demandas corporativas e escolares já sensibilizadas.",
  },
];

const STORAGE_KEY = "ift_sociedade_feliz_preview_v1";

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 5;
  return Math.max(0, Math.min(10, Math.round(value)));
}

export function validateCitizenRegistration(
  reg: CitizenRegistration,
): RegistrationValidationResult {
  const errors: Record<string, string> = {};

  if (!reg.name.trim() || reg.name.trim().length < 2) {
    errors.name = "Informe seu nome para personalizar sua trilha e Diplominha.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(reg.email.trim())) {
    errors.email = "Informe um e-mail válido para receber acesso gratuito e avisos dos sorteios.";
  }

  const phoneDigits = reg.whatsapp.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.whatsapp = "Informe um WhatsApp com DDD (10 ou 11 dígitos).";
  }

  if (!reg.city.trim() || reg.city.trim().length < 2) {
    errors.city = "Informe sua cidade para contribuir anonimamente com o mapa municipal.";
  }

  if (!reg.state.trim() || reg.state.trim().length !== 2) {
    errors.state = "Selecione a UF (ex.: SP, RJ, MG).";
  }

  if (!reg.lgpdAccepted) {
    errors.lgpdAccepted =
      "É necessário concordar com o uso transparente e anonimizado dos dados (LGPD).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    requiresGuardianNotice: reg.isUnder18,
  };
}

export function analyzePermaVExpress(scores: PermaVExpressScores): PermaAnalysis {
  const dimensions = PERMA_V_DIMENSIONS.map((dim) => {
    const clamped = clampScore(scores[dim.key]);
    return {
      key: dim.key,
      name: dim.name,
      percent: clamped * 10,
    };
  });

  const sum = dimensions.reduce((acc, item) => acc + item.percent, 0);
  const overallPercent = Math.round(sum / dimensions.length);

  const sortedDesc = [...dimensions].sort((a, b) => b.percent - a.percent);
  const strongest = sortedDesc[0];
  const priorityLever = sortedDesc[sortedDesc.length - 1];

  let bandLabel = "Em florescimento consistente";
  if (overallPercent < 45) {
    bandLabel = "Sinal de sobrecarga — priorizar recuperação suave";
  } else if (overallPercent < 68) {
    bandLabel = "Equilíbrio em construção — alto potencial de ganho";
  }

  return {
    overallPercent,
    dimensions,
    strongest,
    priorityLever,
    bandLabel,
  };
}

export function buildCitizenTrackRecommendation(
  input: CitizenJourneyInput,
): TrackRecommendation {
  const permaAnalysis = analyzePermaVExpress(input.permaScores);
  const leverMeta =
    PERMA_V_DIMENSIONS.find((d) => d.key === permaAnalysis.priorityLever.key) ??
    PERMA_V_DIMENSIONS[0];

  const cadenceMap: Record<DailyMinutesOption, string> = {
    5: "Ritmo Micro-Hábito · 5 min/dia (ideal para o trajeto ou pausa do café)",
    10: "Ritmo Consistente · 10 min/dia (1 aula + 1 prática guiada)",
    20: "Ritmo Imersivo · 20+ min/dia (módulo completo + Provinha da Alegria)",
  };

  // 1. Empresas ou intenção NR-1 -> Hub NR-1 Gratuito + Eixo 06
  if (input.profile === "empresa" || input.intention === "nr1_empresa") {
    return {
      programId: "nr1_gratuito",
      programTitle: "NR-1 da Felicidade · Guia Gratuito Guiado por IA",
      trackBadge: "Trilha Corporativa Preventiva + Eixo 06",
      headline: "Comece seu diagnóstico NR-1 gratuito e multiplique para sua equipe",
      rationale: `Detectamos prioridade em prevenção psicossocial corporativa e maior alavanca pessoal em ${leverMeta.name} (${permaAnalysis.priorityLever.percent}%). Você começa pelo Hub NR-1 gratuito e pode liberar o curso para colaboradores e famílias.`,
      startRoute: "/playbook-nr1",
      startCtaLabel: "Abrir Hub NR-1 Gratuito",
      secondaryRoute: "/ciencia-da-felicidade/eixo-6/aprender",
      secondaryCtaLabel: "Ver Eixo 06 · Bem-Estar no Trabalho",
      weeklyCadenceLabel: cadenceMap[input.dailyMinutes],
      immediateMicroPractice: leverMeta.microPractice,
      provinhaRoute: "/provinha-da-alegria",
      permaAnalysis,
    };
  }

  // 2. Jovens ou foco escolar -> Ciência do Bem-Estar (Yale)
  if (
    input.profile === "jovem" ||
    input.profile === "educador" ||
    input.intention === "jovens_escola" ||
    input.registration.isUnder18
  ) {
    return {
      programId: "ciencia_bem_estar",
      programTitle: "Ciência do Bem-Estar para Jovens e Adolescentes",
      trackBadge: `Módulo inicial recomendado · ${leverMeta.shortLabel}`,
      headline: `Sua trilha gratuita começa fortalecendo ${leverMeta.name}`,
      rationale: `Como seu perfil prioriza jovens/educação e seu PERMA+V Express apontou ${leverMeta.name} (${permaAnalysis.priorityLever.percent}%) como principal oportunidade, recomendamos iniciar pela trilha dinâmica inspirada em Yale com legendas e audioguia em português.`,
      startRoute: `/module/${leverMeta.youthModuleSlug}`,
      startCtaLabel: "Iniciar módulo recomendado agora",
      secondaryRoute: "/ciencia-do-bem-estar",
      secondaryCtaLabel: "Ver todos os 5 módulos",
      weeklyCadenceLabel: cadenceMap[input.dailyMinutes],
      immediateMicroPractice: leverMeta.microPractice,
      provinhaRoute: "/provinha-da-alegria",
      permaAnalysis,
    };
  }

  // 3. Gestor Público -> Eixo 07 (World Happiness Report & Políticas Públicas) + Plano Municipal
  if (input.profile === "gestor_publico" || input.intention === "municipio") {
    return {
      programId: "formacao_7_eixos",
      programTitle: "Formação 7 Eixos · Foco em Políticas Públicas & Cidades",
      trackBadge: "Eixo 07 · World Happiness Report & Gestão Municipal",
      headline: "Combine o Eixo 07 com o Plano de Implementação em 90 dias",
      rationale: `Para lideranças públicas, o Eixo 07 (Relatório Mundial da Felicidade) e o Eixo 05 (Felicidade como Direito) oferecem base científica imediata para estruturar o Observatório Municipal e campanhas na TV pública e nos ônibus.`,
      startRoute: "/ciencia-da-felicidade/eixo-7/aprender",
      startCtaLabel: "Abrir Eixo 07 · Relatório Mundial",
      secondaryRoute: "/ciencia-da-felicidade/eixo-5/aprender",
      secondaryCtaLabel: "Ver Eixo 05 · Direito & Políticas",
      weeklyCadenceLabel: cadenceMap[input.dailyMinutes],
      immediateMicroPractice: leverMeta.microPractice,
      provinhaRoute: "/provinha-da-alegria",
      permaAnalysis,
    };
  }

  // 4. Cidadão / Família -> Eixo ideal dentro dos 7 Eixos baseado na menor dimensão PERMA+V
  return {
    programId: "formacao_7_eixos",
    programTitle: `Formação 7 Eixos · Início pelo Eixo 0${leverMeta.axisNumber}`,
    trackBadge: `Personalizado pelo seu PERMA+V · Alavanca: ${leverMeta.name}`,
    headline: `Trilha gratuita calibrada para elevar ${leverMeta.name}`,
    rationale: `Seu ponto forte atual é ${permaAnalysis.strongest.name} (${permaAnalysis.strongest.percent}%), e o maior potencial de ganho rápido está em ${leverMeta.name} (${permaAnalysis.priorityLever.percent}%). O Eixo 0${leverMeta.axisNumber} foi selecionado para entregar resultado prático no seu ritmo.`,
    startRoute: `/ciencia-da-felicidade/eixo-${leverMeta.axisNumber}/aprender`,
    startCtaLabel: `Começar no Eixo 0${leverMeta.axisNumber} gratuitamente`,
    secondaryRoute: "/ciencia-da-felicidade/curso",
    secondaryCtaLabel: "Explorar todos os 7 Eixos",
    weeklyCadenceLabel: cadenceMap[input.dailyMinutes],
    immediateMicroPractice: leverMeta.microPractice,
    provinhaRoute: "/provinha-da-alegria",
    permaAnalysis,
  };
}

/**
 * Gera uma prévia demonstrativa e transparentemente rotulada de como o vetor PERMA+V
 * anonimizado do cidadão alimenta o Observatório de Bem-Estar do Município.
 * NENHUM dado pessoal (nome, e-mail, telefone) entra neste objeto.
 */
export function buildMunicipalObservatorySnapshot(
  city: string,
  state: string,
  userScores?: PermaVExpressScores,
): MunicipalObservatorySnapshot {
  const cleanCity = city.trim() || "Seu Município";
  const cleanState = state.trim().toUpperCase() || "BR";

  // Baseline ilustrativo de demonstração (claramente rotulado como simulação PAA v4.0)
  const baseline: Record<PermaVKey, number> = {
    P: 61,
    E: 58,
    R: 66,
    M: 64,
    A: 57,
    V: 52,
  };

  const anonymizedIndicators = PERMA_V_DIMENSIONS.map((dim) => {
    const base = baseline[dim.key];
    const userPct = userScores ? clampScore(userScores[dim.key]) * 10 : base;
    // Peso demonstrativo de 12% para tornar o efeito da participação visível na prévia
    const blended = userScores ? Math.round(base * 0.88 + userPct * 0.12) : base;
    return {
      key: dim.key,
      label: dim.shortLabel,
      cityBaselinePct: base,
      withUserContributionPct: blended,
    };
  });

  const overallCityIndexPct = Math.round(
    anonymizedIndicators.reduce((sum, item) => sum + item.withUserContributionPct, 0) /
      anonymizedIndicators.length,
  );

  const lowestCityDim = [...anonymizedIndicators].sort(
    (a, b) => a.withUserContributionPct - b.withUserContributionPct,
  )[0];

  return {
    isDemonstrativeSimulation: true,
    transparencyLabel: "Simulação Demonstrativa · Painel Anonimizado (LGPD)",
    cityLabel: `${cleanCity} — ${cleanState}`,
    sampleNote:
      "Prévia ilustrativa de como o município visualiza indicadores agregados por dimensão, sem jamais expor nome, e-mail ou telefone do cidadão.",
    anonymizedIndicators,
    overallCityIndexPct,
    topPublicPriority: `Prioridade sugerida para campanhas locais: ${lowestCityDim.label} (${lowestCityDim.withUserContributionPct}%)`,
    piiExposed: false,
  };
}

export interface StoredCitizenPreview {
  readonly input: CitizenJourneyInput;
  readonly savedAtIso: string;
}

export function saveCitizenJourneyPreview(input: CitizenJourneyInput): void {
  if (typeof window === "undefined") return;
  try {
    const payload: StoredCitizenPreview = {
      input,
      savedAtIso: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota errors in restricted sandboxes
  }
}

export function loadCitizenJourneyPreview(): StoredCitizenPreview | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredCitizenPreview;
  } catch {
    return null;
  }
}

export function clearCitizenJourneyPreview(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
