/**
 * KM-Engine 2.0 — Motor de Gestão Informacional, Conhecimento Adaptativo &
 * Autoconversão Empática (7 Landing Pages Especializadas · Brasília-DF)
 *
 * Princípios arquiteturais (Unicorn EdTech + Wellness + GovTech + PAA v4.0):
 * 1. Zero Vazamento de Domínio (Information Hygiene):
 *    - Cidadão Jovem (12–19) e Cidadão Adulto/Família (60+) NUNCA veem NR-1,
 *      COPSOQ-II, GRO/PGR, FIB-T corporativo, ISO 37120/45003/26000 ou siglas
 *      técnicas frias (PERMA+V, VIA) na vitrine — aprendem a ciência passo a passo
 *      no Módulo 1 e nas ferramentas de autoconhecimento em linguagem humana.
 *    - Empresas veem FIB-T + COPSOQ-II / VitalOS™ + NR-1 / ISO 45003 / 26000.
 *    - Governo vê FIB-Cidades DF (9 Domínios) + Observatório 35 RAs + ISO 37120/37122/37123.
 *    - Educação vê Clima Escolar + 24 Forças + BNCC (10 Competências) + LGPD Art. 14.
 *    - Saúde vê COPSOQ-II Assistencial + FIB-T + Fronteira Clínica Ética (RAPS/CVV 188).
 *    - Sociedade Civil vê FIB Comunitário + Diagnóstico Antes×Depois + 17 ODS / ISO 26000.
 * 2. Pulso Local da RA para Cidadãos (Camada Comunitária Acolhedora):
 *    - Anuncia a mobilização da Pesquisa Territorial FIB na RA do morador e destaca
 *      empresas, escolas e coletivos da região promovendo programas de bem-estar e
 *      felicidade (PAA v4.0: zero números inventados por RA).
 * 3. Neuroaprendizagem de Autoconversão nos CTAs ("Por que isso importa agora"):
 *    - Cada ação principal explica de forma empática e científica por que começar
 *      por aquele passo de 3 a 10 minutos muda a rotina real.
 */

import {
  getRaById,
  type BrasiliaPersonaKey,
  type BrasiliaSectorId,
  type CitizenAgeTrack,
  type FptMethodStageId,
  type MeasurementToolId,
} from "./brasiliaData.ts";

export type Section2AdaptiveMode =
  | "personal-journey"
  | "school-bncc"
  | "corporate-nr1"
  | "civic-observatory"
  | "health-prevention"
  | "social-impact";

export interface EmpathicCtaGuide {
  whyItMatters: string;
  effortCue: string;
  immediateGain: string;
}

export interface PersonaEducarHighlight {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  route: string;
  durationLabel: string;
  fptStage: FptMethodStageId;
  whyStartHere: string;
  isPrimaryTrack?: boolean;
}

export interface PersonaTransformarCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  whyItMatters: string;
  ctaLabel: string;
  route?: string;
  externalUrl?: string;
  accentTone: "sky" | "emerald" | "amber";
}

export interface PersonaEvoluirCard {
  id: string;
  title: string;
  detail: string;
  href: string;
  cta: string;
}

export interface PersonalJourneyStep {
  stepNumber: string;
  title: string;
  humanExplanation: string;
  whyItWorks: string;
  ctaLabel: string;
  route: string;
  durationCue: string;
}

export interface CitizenRaEcosystemPulse {
  raName: string;
  raRomanCode: string;
  macroRegion: string;
  eyebrow: string;
  headline: string;
  surveyAnnouncementTitle: string;
  surveyAnnouncementBody: string;
  surveyCtaLabel: string;
  ecosystemPresenceTitle: string;
  ecosystemPresenceBody: string;
  verifiedReachCaption: string;
  localSpacesTitle: string;
  localSpacesList: string;
}

export interface Section2AdaptiveCopy {
  navLabel: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  showNineFibDomains: boolean;
  showTerritorySwitcher: boolean;
  showNormsMatrix: boolean;
  normsSectionTitle?: string;
  normsSectionSubtitle?: string;
  clinicalFrontierNotice?: string;
}

export interface PersonaKnowledgeBlueprint {
  personaKey: BrasiliaPersonaKey;
  sectorId: BrasiliaSectorId;
  ageTrack: CitizenAgeTrack;
  personaShortLabel: string;
  personaBadgeLabel: string;
  isCitizen: boolean;
  section2Mode: Section2AdaptiveMode;
  section2Copy: Section2AdaptiveCopy;
  allowedMeasurementToolIds: MeasurementToolId[];
  measurementEmpathicGuides: Partial<Record<MeasurementToolId, EmpathicCtaGuide>>;
  heroEmpathicCue: EmpathicCtaGuide;
  educarHighlights: PersonaEducarHighlight[];
  transformarCards: PersonaTransformarCard[];
  evoluirCards: PersonaEvoluirCard[];
  allowedNormIds: string[];
  personalJourneySteps: PersonalJourneyStep[];
  raEcosystemPulse: CitizenRaEcosystemPulse | null;
  methodSectionTitle: string;
  methodSectionSubtitle: string;
  forbiddenTerms: string[];
}

export function resolvePersonaKey(
  sectorId: BrasiliaSectorId,
  ageTrack: CitizenAgeTrack = "adulto",
): BrasiliaPersonaKey {
  if (sectorId === "cidadao") {
    return ageTrack === "jovem" ? "cidadao-jovem" : "cidadao-adulto";
  }
  return sectorId;
}

export function parseCitizenAgeTrack(raw: string | null | undefined): CitizenAgeTrack {
  return raw === "jovem" ? "jovem" : "adulto";
}

const CITIZEN_FORBIDDEN_TERMS = [
  "NR-1",
  "COPSOQ",
  "GRO/PGR",
  "PGR",
  "FIB-T",
  "ISO 37120",
  "ISO 45003",
  "ISO 26000",
  "PERMA+V",
  "PERMA",
  "VIA",
];

/**
 * Constrói o Blueprint completo de Gestão Informacional e Autoconversão Empática
 * para qualquer uma das 7 personas oficiais do Portal Brasília-DF.
 */
export function getPersonaKnowledgeBlueprint(
  sectorId: BrasiliaSectorId,
  ageTrack: CitizenAgeTrack = "adulto",
  raId: string = "plano-piloto",
): PersonaKnowledgeBlueprint {
  const personaKey = resolvePersonaKey(sectorId, ageTrack);
  const ra = getRaById(raId);
  const raFull = `${ra.name} (${ra.romanCode})`;

  switch (personaKey) {
    case "cidadao-jovem":
      return {
        personaKey,
        sectorId: "cidadao",
        ageTrack: "jovem",
        personaShortLabel: "Jovem / Estudante (12–19)",
        personaBadgeLabel: "Trilha Jovem · 12 a 19 anos",
        isCitizen: true,
        section2Mode: "personal-journey",
        section2Copy: {
          navLabel: "Sua Trilha",
          eyebrow: "Jornada Pessoal · Psicologia Positiva & Ciência das Emoções",
          headline: "Entenda como sua mente funciona na prática — sem fórmulas prontas",
          subcopy:
            "Em vez de termos difíceis ou sermão, você começa descobrindo como está seu bem-estar hoje, quais são suas 24 forças naturais e aprende a ciência real das emoções em blocos curtos.",
          showNineFibDomains: false,
          showTerritorySwitcher: false,
          showNormsMatrix: false,
        },
        allowedMeasurementToolIds: ["diagnostico-bem-estar", "forcas-pessoais"],
        measurementEmpathicGuides: {
          "diagnostico-bem-estar": {
            whyItMatters:
              "Quando a cabeça está cheia de pressão de provas, redes sociais e comparação, dar nome ao que pesa já diminui o estresse no cérebro.",
            effortCue: "4 minutos no celular · 100% privado e gratuito",
            immediateGain: "Você sai sabendo qual hábito simples de 3 minutos vai te dar mais alívio hoje.",
          },
          "forcas-pessoais": {
            whyItMatters:
              "A maioria das pessoas só presta atenção no que acha que precisa corrigir. Pesquisas em psicologia positiva mostram que usar seus pontos fortes naturais aumenta motivação e confiança.",
            effortCue: "5 minutos · resultado visual na hora",
            immediateGain: "Descubra suas principais forças pessoais para estudos, projetos e amizades.",
          },
        },
        heroEmpathicCue: {
          whyItMatters:
            "Por que começar por aqui? Porque entender como seu cérebro reage à ansiedade, ao sono e às redes sociais devolve controle real sobre o seu dia em menos de 10 minutos.",
          effortCue: "Gratuito · sem cadastro obrigatório · linguagem direta",
          immediateGain: "Primeiro exercício prático + mapa pessoal de forças já no primeiro acesso.",
        },
        educarHighlights: [
          {
            id: "edu-jovem-yale",
            badge: "Curso Primário Recomendado · 5 Módulos (Base Yale)",
            title: "Ciência do Bem-Estar para Jovens",
            subtitle:
              "5 módulos interativos sobre ansiedade, redes sociais, sono, foco nos estudos e amizades verdadeiras — baseados no curso mais procurado da história de Yale.",
            route: "/ciencia-do-bem-estar",
            durationLabel: "10 min por módulo · Gratuito",
            fptStage: "educar",
            whyStartHere:
              "Desmonta mitos sobre o que realmente traz bem-estar e traduz a psicologia positiva para a sua rotina real.",
            isPrimaryTrack: true,
          },
          {
            id: "edu-jovem-lab",
            badge: "Micro-Práticas de Bolso · 2 a 5 min",
            title: "Laboratório Científico · 9 Práticas Rápidas",
            subtitle:
              "Respiração validada em Stanford para desacelerar antes de provas, diário emocional em 2 cliques e ferramentas práticas de foco.",
            route: "/ciencia-da-felicidade/lab",
            durationLabel: "2 a 5 min/dia",
            fptStage: "educar",
            whyStartHere:
              "Quando a mente acelera, o corpo acalma o pensamento mais rápido do que tentar 'pensar positivo'.",
          },
          {
            id: "edu-jovem-alegria",
            badge: "Apoio Educativo 24h",
            title: "Conversar com a Mentora AlegrIA",
            subtitle:
              "Tire dúvidas sobre emoções, rotina de estudos e hábitos saudáveis com uma mentora treinada exclusivamente em ciência do bem-estar.",
            route: "/alegria",
            durationLabel: "Online 24h · Sem julgamentos",
            fptStage: "educar",
            whyStartHere:
              "Ajuda você a escolher o próximo passo certo para o momento que está vivendo hoje.",
          },
        ],
        transformarCards: [
          {
            id: "tr-jovem-lab",
            eyebrow: "Hábitos que Cabem na Rotina · 3 min/dia",
            title: "Protocolo Prático de 7 Dias + Suspiro Fisiológico",
            description:
              "Teste micro-experimentos reais de sono, pausas de tela e respiração validada em Stanford para sentir mais calma e foco na semana.",
            whyItMatters:
              "Pequenas vitórias diárias constroem confiança sem exigir força de vontade sobre-humana.",
            ctaLabel: "Experimentar Respiração de 2 min",
            route: "/ciencia-da-felicidade/lab/respiracao",
            accentTone: "sky",
          },
          {
            id: "tr-jovem-game",
            eyebrow: "Programa Escolar Ativado pela Escola · Indique a Sua",
            title: `Leve o Game da Felicidade para sua Escola em ${ra.name}`,
            description:
              "O Game da Felicidade é um programa institucional adotado por escolas e professores para engajar turmas inteiras em missões de gentileza e convivência — compartilhe com sua coordenação.",
            whyItMatters:
              "Quando a escola ativa o programa para toda a turma, o clima melhora junto com amigos e educadores.",
            ctaLabel: "Ver como a escola pode aderir",
            route: "/escolas",
            externalUrl: "https://gamedafelicidade.com.br",
            accentTone: "emerald",
          },
        ],
        evoluirCards: [
          {
            id: "ev-jovem-trilha",
            title: `Pulso Jovem & Parques de ${ra.name}`,
            detail: `Veja como sua região está se mobilizando na pesquisa territorial de bem-estar e descubra espaços ao ar livre em ${ra.name}.`,
            href: "#observatorio-df",
            cta: "Ver pulso da minha região",
          },
          {
            id: "ev-jovem-banco",
            title: "Leituras Rápidas de Ciência das Emoções",
            detail: "Artigos curtos (3 a 5 min) sobre foco, sono, amizades e natureza em Brasília-DF.",
            href: "#banco-solucoes",
            cta: "Ver leituras para jovens",
          },
          {
            id: "ev-jovem-mkt",
            title: "Atividades e Círculos no DF",
            detail: "Programas gratuitos, encontros nos parques e experiências de bem-estar em Brasília.",
            href: "#marketplace-df",
            cta: "Explorar atividades no DF",
          },
        ],
        allowedNormIds: [],
        personalJourneySteps: [
          {
            stepNumber: "01",
            title: "Conheça o plano e comece o Módulo 1 (Gratuito)",
            humanExplanation:
              "Antes de qualquer painel complexo, você conhece os 5 módulos de Ciência do Bem-Estar para Jovens e faz o Módulo 1 livremente no celular.",
            whyItWorks:
              "Entender primeiro o plano pedagógico evita sobrecarga e gera curiosidade genuína para testar os micro-experimentos da semana.",
            ctaLabel: "Ver Plano e Começar Módulo 1",
            route: "/ciencia-do-bem-estar",
            durationCue: "Módulo 1 livre · Base Yale",
          },
          {
            stepNumber: "02",
            title: "Responda à pesquisa científica e desbloqueie tudo grátis",
            humanExplanation:
              "Ao responder à pesquisa anônima de bem-estar (3 minutos, com termo de consentimento claro), você libera os Módulos 2 a 5 gratuitamente e já alimenta seu painel pessoal.",
            whyItWorks:
              "Você ganha a trilha completa sem custo enquanto ajuda a mapear o bem-estar da juventude de Brasília-DF com rigor ético.",
            ctaLabel: "Desbloquear Módulos 2 a 5 no Curso",
            route: "/ciencia-do-bem-estar#modulos",
            durationCue: "3 min · 100% anônimo (LGPD)",
          },
          {
            stepNumber: "03",
            title: "Descubra suas 24 Forças Pessoais",
            humanExplanation:
              "Mapeie seus talentos naturais de caráter — como curiosidade, criatividade, coragem, humor ou empatia — para usá-los nos estudos e nas relações.",
            whyItWorks:
              "Na psicologia positiva, cultivar o que você já tem de melhor gera mais progresso do que apenas cobrar perfeição.",
            ctaLabel: "Descobrir Minhas 24 Forças",
            route: "/strengths",
            durationCue: "5 min · Mapa personalizado",
          },
        ],
        raEcosystemPulse: {
          raName: ra.name,
          raRomanCode: ra.romanCode,
          macroRegion: ra.macroRegion,
          eyebrow: `Pulso da Sua Região no Ecossistema Cidade Feliz · ${raFull}`,
          headline: `${ra.name} faz parte da mobilização por uma Brasília mais feliz`,
          surveyAnnouncementTitle: `Pesquisa Territorial de Felicidade Interna Bruta (FIB) em ${ra.name}`,
          surveyAnnouncementBody: `Sua Região Administrativa integra a escuta territorial do Distrito Federal. Jovens, famílias e estudantes de ${ra.name} podem somar sua voz de forma anônima para mostrar o que realmente melhora a qualidade de vida no bairro.`,
          surveyCtaLabel: "Quero acompanhar e participar na minha RA",
          ecosystemPresenceTitle: `Empresas, escolas e projetos promovendo bem-estar em ${ra.name}`,
          ecosystemPresenceBody: `No ecossistema Cidade Feliz Brasília-DF, escolas, empresas locais e coletivos comunitários de ${ra.name} estão se mobilizando na Fase 1 para ativar programas gratuitos de bem-estar, convivência e cultura de paz.`,
          verifiedReachCaption:
            "Rede oficial do Instituto Felicidade para Todos: 110.000+ pessoas pesquisadas, 219+ municípios e 700+ organizações mobilizadas no Brasil (números por RA publicados somente após fechamento da Fase 1).",
          localSpacesTitle: `Espaços vivos de convivência e natureza em ${ra.name}`,
          localSpacesList: ra.keyCommunitySpaces,
        },
        methodSectionTitle: "Seu caminho em 4 passos simples para sentir mais calma, clareza e energia",
        methodSectionSubtitle:
          "Você não precisa decorar nomes técnicos. Comece olhando para o seu momento atual, descubra suas forças naturais e teste hábitos rápidos que funcionam na vida real.",
        forbiddenTerms: CITIZEN_FORBIDDEN_TERMS,
      };

    case "cidadao-adulto":
      return {
        personaKey,
        sectorId: "cidadao",
        ageTrack: "adulto",
        personaShortLabel: "Adulto / Família / 60+",
        personaBadgeLabel: "Trilha Adulto & Família",
        isCitizen: true,
        section2Mode: "personal-journey",
        section2Copy: {
          navLabel: "Sua Jornada",
          eyebrow: "Jornada Pessoal · Psicologia Positiva & Ciência das Emoções",
          headline: "Ciência da felicidade aplicada à sua rotina, família e propósito — sem jargão",
          subcopy:
            "Antes de qualquer conceito acadêmico, você começa com dois instrumentos simples de autoconhecimento e avança para o Módulo 1 da Formação em Ciência da Felicidade, onde cada pilar científico é explicado passo a passo.",
          showNineFibDomains: false,
          showTerritorySwitcher: false,
          showNormsMatrix: false,
        },
        allowedMeasurementToolIds: ["diagnostico-bem-estar", "forcas-pessoais"],
        measurementEmpathicGuides: {
          "diagnostico-bem-estar": {
            whyItMatters:
              "Na rotina corrida, é comum sentir cansaço sem saber exatamente o que está drenando sua energia. Em 4 minutos você enxerga qual área merece carinho primeiro.",
            effortCue: "4 minutos · Gratuito e confidencial",
            immediateGain: "Receba seu retrato de bem-estar + um Protocolo Prático de 7 Dias para sua semana.",
          },
          "forcas-pessoais": {
            whyItMatters:
              "Reconhecer e aplicar suas forças de caráter no dia a dia eleva a sensação de sentido, melhora diálogos em casa e reduz o desgaste emocional.",
            effortCue: "5 minutos · Sem cadastro obrigatório",
            immediateGain: "Descubra suas principais forças pessoais e como usá-las em decisões e relações.",
          },
        },
        heroEmpathicCue: {
          whyItMatters:
            "Por que começar por um passo de 4 minutos? Porque a neurociência do hábito comprova que clareza imediata + uma pequena ação hoje criam mais transformação do que planos longos que ficam na gaveta.",
          effortCue: "Gratuito para cidadãos · Sem cartão · Funciona no celular",
          immediateGain: "Diagnóstico imediato + acesso ao Módulo 1 de Introdução à Ciência da Felicidade.",
        },
        educarHighlights: [
          {
            id: "edu-adulto-modulo1",
            badge: "Curso Primário Recomendado · Módulo 1 de Introdução",
            title: "Introdução à Ciência da Felicidade (Formação 7 Eixos)",
            subtitle:
              "Entenda de forma clara e acolhedora os fundamentos da psicologia positiva, da ciência das emoções e dos pilares de florescimento humano — no seu ritmo.",
            route: "/ciencia-da-felicidade/curso",
            durationLabel: "Blocos de 10 min · Acesso aberto",
            fptStage: "educar",
            whyStartHere:
              "É aqui que você compreende com profundidade (e leveza) os modelos científicos por trás do seu diagnóstico e das suas 24 forças.",
            isPrimaryTrack: true,
          },
          {
            id: "edu-adulto-lab",
            badge: "Laboratório Prático · 9 Instrumentos Validados",
            title: "Laboratório Científico de Micro-Práticas",
            subtitle:
              "Respiração validada em Stanford (2 min), Diário de Gratidão Causal, Roda da Vida e pausas restauradoras para fazer em casa ou no intervalo.",
            route: "/ciencia-da-felicidade/lab",
            durationLabel: "3 a 5 min/dia",
            fptStage: "educar",
            whyStartHere:
              "Transforma leitura em alívio percebido no corpo e na qualidade das conversas em família já na primeira semana.",
          },
          {
            id: "edu-adulto-alegria",
            badge: "Mentoria Científica 24h",
            title: "Conversar com a Mentora AlegrIA",
            subtitle:
              "Peça orientações práticas para adaptar hábitos de sono, vínculos, sentido e serenidade à sua fase de vida.",
            route: "/alegria",
            durationLabel: "Disponível 24h · Gratuito",
            fptStage: "educar",
            whyStartHere:
              "Mantém sua constância com sugestões gentis e baseadas em estudos revisados por pares.",
          },
        ],
        transformarCards: [
          {
            id: "tr-adulto-lab",
            eyebrow: "Micro-Hábitos Validados · 3 a 5 min/dia",
            title: "Protocolo de 7 Dias + Respiração & Diário Emocional",
            description:
              "Aplique práticas curtas de regulação emocional, gratidão e caminhadas biofílicas nos parques de Brasília para recuperar serenidade e vitalidade.",
            whyItMatters:
              "Estudos de Harvard e Stanford mostram que pequenos rituais diários mudam seu estado emocional muito mais do que mudanças drásticas passageiras.",
            ctaLabel: "Abrir Laboratório de 9 Práticas",
            route: "/ciencia-da-felicidade/lab",
            accentTone: "sky",
          },
          {
            id: "tr-adulto-game",
            eyebrow: "Programa Institucional · Escolas & Associações",
            title: `Indique o Game da Felicidade para uma Escola ou Associação em ${ra.name}`,
            description:
              "O Game da Felicidade é ativado por escolas, educadores e associações comunitárias para engajar turmas e famílias em jornadas de gentileza e convivência.",
            whyItMatters:
              "O Estudo de Harvard (85+ anos) confirma: a qualidade dos vínculos cotidianos na escola e na vizinhança é o maior protetor de saúde e longevidade.",
            ctaLabel: "Ver proposta para escolas e grupos",
            route: "/escolas",
            externalUrl: "https://gamedafelicidade.com.br",
            accentTone: "emerald",
          },
        ],
        evoluirCards: [
          {
            id: "ev-adulto-pulso",
            title: `Pulso Comunitário de ${ra.name}`,
            detail: `Acompanhe a mobilização da pesquisa territorial FIB e descubra parques e iniciativas locais de bem-estar em ${ra.name}.`,
            href: "#observatorio-df",
            cta: "Ver pulso da minha região",
          },
          {
            id: "ev-adulto-banco",
            title: "Leituras de Psicologia Positiva & Biofilia",
            detail: "Guias curtos sobre a regra dos 120 min na natureza, vínculos e regulação emocional.",
            href: "#banco-solucoes",
            cta: "Ver guias práticos",
          },
          {
            id: "ev-adulto-mkt",
            title: "Círculos & Experiências em Brasília-DF",
            detail: "Encontros nos parques do DF, formação completa e atividades verificadas para cidadãos e famílias.",
            href: "#marketplace-df",
            cta: "Explorar experiências no DF",
          },
        ],
        allowedNormIds: [],
        personalJourneySteps: [
          {
            stepNumber: "01",
            title: "Conheça o plano e comece pelo Módulo 1 · Introdução",
            humanExplanation:
              "Antes de abrir painéis técnicos, conheça a estrutura pedagógica dos 7 pilares e experimente o Módulo 1 de Introdução à Ciência da Felicidade gratuitamente.",
            whyItWorks:
              "Você entende com clareza os fundamentos da psicologia positiva e da ciência das emoções antes de mergulhar nos exercícios avançados.",
            ctaLabel: "Ver Plano e Abrir Módulo 1",
            route: "/ciencia-da-felicidade/curso",
            durationCue: "Módulo 1 livre · Acesso aberto",
          },
          {
            stepNumber: "02",
            title: "Responda à pesquisa de bem-estar e desbloqueie os 7 Eixos",
            humanExplanation:
              "Ao responder à pesquisa científica anônima (3 minutos, com termo de consentimento ético), você libera os Eixos 2 a 7 sem custo e já alimenta seu painel pessoal.",
            whyItWorks:
              "Seu diagnóstico vira guia prático para sua semana enquanto contribui de forma anônima para a pesquisa social de Brasília-DF.",
            ctaLabel: "Responder Pesquisa e Desbloquear Tudo",
            route: "/ciencia-da-felicidade/curso",
            durationCue: "3 min · Alimenta seu painel na hora",
          },
          {
            stepNumber: "03",
            title: "Reconheça suas 24 Forças Pessoais",
            humanExplanation:
              "Explore o mapa das suas forças de caráter — sabedoria, coragem, humanidade, equilíbrio — e veja como colocá-las a favor da sua semana.",
            whyItWorks:
              "Pesquisas mostram que usar ao menos uma força pessoal de forma intencional por dia aumenta disposição e senso de realização.",
            ctaLabel: "Mapear Minhas 24 Forças",
            route: "/strengths",
            durationCue: "5 min · Descoberta guiada",
          },
        ],
        raEcosystemPulse: {
          raName: ra.name,
          raRomanCode: ra.romanCode,
          macroRegion: ra.macroRegion,
          eyebrow: `Pulso da Sua Região no Ecossistema Cidade Feliz · ${raFull}`,
          headline: `O que está acontecendo por mais bem-estar em ${ra.name}`,
          surveyAnnouncementTitle: `Pesquisa Territorial FIB de Brasília-DF mobilizada em ${ra.name}`,
          surveyAnnouncementBody: `A sua Região Administrativa integra o movimento de escuta territorial da Felicidade Interna Bruta no DF. Moradores e famílias de ${ra.name} podem participar anonimamente para ajudar a orientar ações de saúde, parques, escolas e convivência.`,
          surveyCtaLabel: "Participar e receber avisos da minha RA",
          ecosystemPresenceTitle: `Empresas, escolas e projetos promovendo felicidade em ${ra.name}`,
          ecosystemPresenceBody: `Como parte do ecossistema Cidade Feliz Brasília-DF, organizações locais, escolas e coletivos de ${ra.name} estão em mobilização na Fase 1 para oferecer programas estruturados de bem-estar a colaboradores, estudantes e famílias da região.`,
          verifiedReachCaption:
            "Alcance verificado do Instituto Felicidade para Todos: 110.000+ pessoas pesquisadas, 219+ municípios e 700+ organizações (o painel numérico específico de cada RA é publicado somente após a coleta real da Fase 1).",
          localSpacesTitle: `Parques e espaços de biofilia sugeridos em ${ra.name}`,
          localSpacesList: ra.keyCommunitySpaces,
        },
        methodSectionTitle: "Um caminho acolhedor em 4 etapas para cuidar da sua felicidade com ciência",
        methodSectionSubtitle:
          "Esqueça teorias distantes: comece medindo seu momento atual, entenda a ciência das emoções no Módulo 1 e leve micro-hábitos simples para sua rotina e família.",
        forbiddenTerms: CITIZEN_FORBIDDEN_TERMS,
      };

    case "educacao":
      return {
        personaKey,
        sectorId: "educacao",
        ageTrack: "adulto",
        personaShortLabel: "Educação & Escolas",
        personaBadgeLabel: "Escolas, Docentes & BNCC",
        isCitizen: false,
        section2Mode: "school-bncc",
        section2Copy: {
          navLabel: "BNCC & Escolas",
          eyebrow: "Governança Pedagógica · BNCC (10 Competências) + LGPD Art. 14",
          headline: `Como escolas de ${ra.name} elevam o clima escolar e o rendimento acadêmico`,
          subcopy:
            "Alinhamento direto entre as 10 Competências Gerais da BNCC, a proteção de menores (LGPD Art. 14) e o ODS 4 — com evidência CASEL de +11 pontos percentis em desempenho escolar.",
          showNineFibDomains: false,
          showTerritorySwitcher: true,
          showNormsMatrix: true,
          normsSectionTitle: "Matriz Pedagógica: BNCC, ODS 4 e Proteção LGPD Art. 14",
          normsSectionSubtitle:
            "Fundamentação normativa pronta para apresentar à direção, conselho pedagógico e famílias.",
        },
        allowedMeasurementToolIds: ["diagnostico-bem-estar", "forcas-pessoais"],
        measurementEmpathicGuides: {
          "diagnostico-bem-estar": {
            whyItMatters:
              "Antes de propor novas atividades, ouvir como professores e turmas realmente estão evita iniciativas desconectadas e protege quem ensina.",
            effortCue: "4 minutos · Base segura LGPD Art. 14",
            immediateGain: "Mapa claro das prioridades socioemocionais da escola para planejar o piloto.",
          },
          "forcas-pessoais": {
            whyItMatters:
              "Mapear as 24 forças de caráter da turma desloca o olhar disciplinar para o potencial de cada estudante, melhorando pertencimento e convivência.",
            effortCue: "5 minutos · Dinâmica pronta p/ sala de aula",
            immediateGain: "Identifica forças individuais e coletivas para projetos de vida e tutoria.",
          },
        },
        heroEmpathicCue: {
          whyItMatters:
            "Por que começar pelo Estúdio Educador IA? Porque professores já estão sobrecarregados — entregar 40 módulos científicos prontos em blocos de 10 minutos tira peso das costas do docente desde o Dia 1.",
          effortCue: "Piloto inicial sem custo · 10 min/semana na grade",
          immediateGain: "Roteiros de 15 slides + trilha Yale para jovens prontos para testar hoje.",
        },
        educarHighlights: [
          {
            id: "edu-esc-yale",
            badge: "Trilha Discente · 5 Módulos (Base Yale)",
            title: "Ciência do Bem-Estar para Jovens",
            subtitle:
              "Linguagem contemporânea sem tom moralista sobre atenção, redes sociais, sono e pertencimento — alinhada às Competências 8, 9 e 10 da BNCC.",
            route: "/ciencia-do-bem-estar",
            durationLabel: "10 min/aula · BNCC",
            fptStage: "educar",
            whyStartHere:
              "Adolescentes engajam quando testam experimentos científicos reais em vez de ouvir sermões.",
            isPrimaryTrack: true,
          },
          {
            id: "edu-esc-studio",
            badge: "Alívio Docente · 40 Módulos RAG",
            title: "Estúdio Educador IA · Roteiros de 15 Slides",
            subtitle:
              "Gere planos de aula, dinâmicas de 10 minutos e cartas para famílias com rigor científico e zero horas extras de preparo.",
            route: "/estudio-educador-ia",
            durationLabel: "Pronto p/ professores",
            fptStage: "educar",
            whyStartHere:
              "Economiza horas de planejamento semanal e garante alinhamento imediato à BNCC.",
          },
          {
            id: "edu-esc-portal",
            badge: "Governança & Consentimento Familiar",
            title: "Portal para Escolas & Redes",
            subtitle:
              "Documentação pedagógica, fluxo LGPD Art. 14 e roteiro de piloto em 2 turmas para escolas públicas e privadas do DF.",
            route: "/escolas",
            durationLabel: "Piloto 30/60/90 dias",
            fptStage: "educar",
            whyStartHere:
              "Dá segurança jurídica e pedagógica para a direção aprovar o projeto em uma única reunião.",
          },
        ],
        transformarCards: [
          {
            id: "tr-esc-studio",
            eyebrow: "Sala de Aula Viva · BNCC 8, 9 e 10",
            title: `Estúdio Educador IA aplicado em ${ra.name}`,
            description:
              "Transforme os 40 módulos científicos em encontros semanais de 10 minutos no Projeto de Vida, tutoria ou abertura de aula.",
            whyItMatters:
              "Meta-análise CASEL (424 estudos) demonstra +11 pontos percentis em desempenho acadêmico quando o clima socioemocional é cuidado.",
            ctaLabel: "Abrir Estúdio Educador IA",
            route: "/estudio-educador-ia",
            accentTone: "sky",
          },
          {
            id: "tr-esc-game",
            eyebrow: "Adesão Institucional da Escola · Turmas & Famílias",
            title: "Game da Felicidade · Ativação Escolar Oficial",
            description:
              "Programa institucional conduzido pela direção e professores (não é um app isolado para o aluno): a escola adere e ativa missões coletivas de empatia, convivência e cultura de paz com as turmas.",
            whyItMatters:
              "Com mediação pedagógica da escola, o aprendizado socioemocional sai do papel e engaja estudantes e famílias no mesmo propósito.",
            ctaLabel: "Ver Adesão Escolar do Game",
            route: "/escolas",
            externalUrl: "https://gamedafelicidade.com.br",
            accentTone: "emerald",
          },
        ],
        evoluirCards: [
          {
            id: "ev-esc-bncc",
            title: "Matriz BNCC & LGPD Art. 14",
            detail: "Documentação pronta para conselho escolar, famílias e coordenação regional de ensino.",
            href: "#observatorio-df",
            cta: "Ver alinhamento BNCC",
          },
          {
            id: "ev-esc-banco",
            title: "Banco de Soluções para Educadores",
            detail: "Roteiros de 10 minutos, evidências CASEL e protocolos práticos de regulação em sala.",
            href: "#banco-solucoes",
            cta: "Ver materiais docentes",
          },
          {
            id: "ev-esc-mkt",
            title: "Programas para Escolas no DF",
            detail: "Pilotos gratuitos, formação docente e gamificação escolar no Distrito Federal.",
            href: "#marketplace-df",
            cta: "Ver soluções escolares",
          },
        ],
        allowedNormIds: ["bncc-10", "ods-fib"],
        personalJourneySteps: [],
        raEcosystemPulse: null,
        methodSectionTitle: `Mensurar, Educar, Transformar e Evoluir nas escolas de ${raFull}`,
        methodSectionSubtitle:
          "Um fluxo pedagógico sem atrito que protege o tempo do professor, engaja estudantes e documenta ganhos reais na BNCC.",
        forbiddenTerms: ["NR-1", "GRO/PGR", "COPSOQ"],
      };

    case "empresas":
      return {
        personaKey,
        sectorId: "empresas",
        ageTrack: "adulto",
        personaShortLabel: "Empresas & NR-1",
        personaBadgeLabel: "Corporativo · NR-1 + VitalOS™",
        isCitizen: false,
        section2Mode: "corporate-nr1",
        section2Copy: {
          navLabel: "NR-1 & ISO",
          eyebrow: "Governança Corporativa · NR-1 (MTE 1.419/2024) + ISO 45003 + ISO 26000",
          headline: `Conformidade psicossocial auditável e ROI de vitalidade para empresas em ${ra.name}`,
          subcopy:
            "Conecte o diagnóstico k-anônimo (COPSOQ-II / VitalOS™) e a leitura cultural FIB-T diretamente ao Inventário de Riscos do GRO/PGR e às metas ESG da sua diretoria.",
          showNineFibDomains: false,
          showTerritorySwitcher: true,
          showNormsMatrix: true,
          normsSectionTitle: "Conformidade Legal & Padrões Corporativos (NR-1 · ISO 45003 · ISO 26000)",
          normsSectionSubtitle:
            "Blindagem técnica para RH, SESMT, Jurídico e Conselho Administrativo.",
        },
        allowedMeasurementToolIds: ["fib-t", "copsoq-vitalos"],
        measurementEmpathicGuides: {
          "fib-t": {
            whyItMatters:
              "Enquanto o PGR protege contra riscos legais, o FIB-T revela o que energiza e retém seus talentos — conduzido com alta taxa de adesão pela assistente FIBia.",
            effortCue: "6 a 8 min por colaborador · 32 perguntas",
            immediateGain: "Diagnóstico claro de engajamento, liderança e clima para orientar o plano de 90 dias.",
          },
          "copsoq-vitalos": {
            whyItMatters:
              "A Portaria MTE nº 1.419/2024 exige gestão estruturada de riscos psicossociais no GRO/PGR. O anonimato k-anônimo garante sinceridade real da equipe.",
            effortCue: "7 min · Relatório pronto para auditoria NR-1",
            immediateGain: "Matriz de severidade psicossocial pronta para anexar ao PGR da empresa.",
          },
        },
        heroEmpathicCue: {
          whyItMatters:
            "Por que agir antes da fiscalização ou do próximo afastamento? Porque o Brasil superou 472 mil afastamentos por saúde mental em 2024 (MPS/INSS) e a OMS comprova retorno de US$ 4 para cada US$ 1 investido em prevenção.",
          effortCue: "Inventário inicial entregue em 30 dias · Sem travar a operação",
          immediateGain: "Diagnóstico k-anônimo + Plano PGR auditável + Portal com a marca da sua empresa.",
        },
        educarHighlights: [
          {
            id: "edu-emp-nr1",
            badge: "Conformidade Legal · GRO/PGR",
            title: "Playbook NR-1 & VitalOS™ Psicossocial",
            subtitle:
              "Guia completo da Portaria MTE nº 1.419/2024, avaliação COPSOQ-II/DRIVER e estruturação de evidências para fiscalização.",
            route: "/playbook-nr1",
            durationLabel: "RH, SESMT & Jurídico",
            fptStage: "educar",
            whyStartHere:
              "Elimina a dúvida sobre o que exatamente a NR-1 cobra e transforma obrigação legal em processo objetivo.",
            isPrimaryTrack: true,
          },
          {
            id: "edu-emp-eixo6",
            badge: "Formação de Lideranças · Eixo 6",
            title: "Segurança Psicológica & Prevenção Sistêmica de Burnout",
            subtitle:
              "Capacitação baseada em Edmondson e Fleming (Oxford 2024) para líderes corrigirem gargalos organizacionais sem perder produtividade.",
            route: "/ciencia-da-felicidade/eixo-6",
            durationLabel: "Lideranças & Gestores",
            fptStage: "educar",
            whyStartHere:
              "Palestras motivacionais não reduzem burnout; preparar lideranças para organizar melhor o trabalho sim.",
          },
          {
            id: "edu-emp-studio",
            badge: "Identidade Própria · Sua Marca",
            title: "Portal com a Sua Marca · Corporativo",
            subtitle:
              "Envie a logomarca da sua empresa e gere portal de colaboradores, certificados e dossiês PGR com paleta fiel e contraste auditado.",
            route: "/cidade-feliz-studio",
            durationLabel: "Pronto em minutos",
            fptStage: "educar",
            whyStartHere:
              "Aumenta a confiança e o senso de pertencimento quando o time reconhece o cuidado com a própria marca.",
          },
        ],
        transformarCards: [
          {
            id: "tr-emp-vitalos",
            eyebrow: "Gestão Psicossocial & NR-1 · VitalOS™",
            title: "VitalOS™ + Planos de Ação PGR Auditáveis",
            description:
              "Conecta os resultados do COPSOQ-II e do FIB-T a medidas preventivas rastreáveis no GRO/PGR, com ciclos trimestrais de reavaliação.",
            whyItMatters:
              "Transforma o diagnóstico em prova documental viva de gestão contínua exigida pela NR-1 e ISO 45003.",
            ctaLabel: "Abrir Hub NR-1 / VitalOS™",
            route: "/playbook-nr1",
            externalUrl: "https://vitalos.com.br",
            accentTone: "amber",
          },
          {
            id: "tr-emp-whitelabel",
            eyebrow: "Marca Própria & Impacto ESG (ISO 26000)",
            title: `Portal com a Sua Marca + ESG Local em ${ra.name}`,
            description:
              "Personalize o portal de vitalidade com sua logomarca e amplie seu impacto social apadrinhando trilhas gratuitas para famílias ou escolas da sua RA.",
            whyItMatters:
              "Une conformidade trabalhista, marca empregadora forte e reputação ESG mensurável em Brasília-DF.",
            ctaLabel: "Personalizar com a Sua Marca",
            route: "/cidade-feliz-studio",
            accentTone: "sky",
          },
        ],
        evoluirCards: [
          {
            id: "ev-emp-normas",
            title: "Matriz NR-1, ISO 45003 & ISO 26000",
            detail: "Governança corporativa auditável conectando saúde ocupacional, produtividade e ESG.",
            href: "#observatorio-df",
            cta: "Ver matriz corporativa",
          },
          {
            id: "ev-emp-banco",
            title: "Playbooks NR-1 & Estudos Oxford/OMS",
            detail: "Materiais técnicos prontos para alinhar Diretoria, RH, SESMT e Jurídico.",
            href: "#banco-solucoes",
            cta: "Ver playbooks corporativos",
          },
          {
            id: "ev-emp-mkt",
            title: "VitalOS™, FIB-T & Oficinas In-Company",
            detail: "Contrate módulos sob medida com o time do Instituto FPT em Brasília-DF.",
            href: "#marketplace-df",
            cta: "Ver soluções corporativas",
          },
        ],
        allowedNormIds: ["iso-45003-nr1", "iso-26000"],
        personalJourneySteps: [],
        raEcosystemPulse: null,
        methodSectionTitle: `Mensurar, Educar, Transformar e Evoluir na sua empresa em ${raFull}`,
        methodSectionSubtitle:
          "Do diagnóstico k-anônimo (COPSOQ-II + FIB-T) ao PGR auditável e liderança saudável em 30, 60 e 90 dias.",
        forbiddenTerms: ["BNCC", "10 Competências", "Estúdio Educador"],
      };

    case "saude":
      return {
        personaKey,
        sectorId: "saude",
        ageTrack: "adulto",
        personaShortLabel: "Saúde & Hospitais",
        personaBadgeLabel: "Saúde · Prevenção ao Burnout",
        isCitizen: false,
        section2Mode: "health-prevention",
        section2Copy: {
          navLabel: "Protocolo Clínico",
          eyebrow: "Fronteira Clínica Ética (PAA v4.0) · ISO 45003 + ODS 3",
          headline: `Prevenção primária e proteção de equipes assistenciais em ${ra.name}`,
          subcopy:
            "Atuação estritamente educativa e organizacional (prevenção de burnout e sobrecarga), com fronteira transparente e encaminhamento prioritário à rede clínica RAPS, CAPS, SAMU 192 e CVV 188.",
          showNineFibDomains: false,
          showTerritorySwitcher: true,
          showNormsMatrix: true,
          normsSectionTitle: "Governança Psicossocial em Saúde (ISO 45003 · NR-1 · ODS 3)",
          normsSectionSubtitle:
            "Rigor metodológico N1/N2 que conquista a confiança de equipes médicas, de enfermagem e multiprofissionais.",
          clinicalFrontierNotice:
            "Fronteira Clínica PAA v4.0: esta plataforma atua em prevenção primária, educação em hábitos saudáveis e clima psicossocial (NR-1 / ISO 45003). Não realiza diagnóstico clínico individual nem substitui psicoterapia, psiquiatria ou a rede RAPS/CAPS. Em emergência emocional, acione CVV 188 ou SAMU 192.",
        },
        allowedMeasurementToolIds: ["copsoq-vitalos", "fib-t"],
        measurementEmpathicGuides: {
          "copsoq-vitalos": {
            whyItMatters:
              "Identifica setores, alas e turnos com maior carga emocional antes que a exaustão vire afastamento ou risco à segurança do paciente.",
            effortCue: "7 min · Sigilo k-anônimo absoluto",
            immediateGain: "Mapa cirúrgico de fatores psicossociais por ala/turno conforme NR-1 e ISO 45003.",
          },
          "fib-t": {
            whyItMatters:
              "Complementa a leitura de risco mostrando os fatores protetivos, coesão de equipe e propósito assistencial que sustentam quem cuida.",
            effortCue: "6 a 8 min · 32 perguntas + FIBia",
            immediateGain: "Devolutiva executiva clara para coordenações médicas, de enfermagem e gestão.",
          },
        },
        heroEmpathicCue: {
          whyItMatters:
            "Por que começar com micro-pausas de 2 minutos + diagnóstico k-anônimo? Porque equipes de plantão não têm tempo para treinamentos longos — e protocolos validados em Stanford reduzem a ativação de estresse entre um atendimento e outro.",
          effortCue: "2 min entre plantões · Rigor N1/N2 sem neuromitos",
          immediateGain: "Proteção prática da equipe + conformidade NR-1/ISO 45003.",
        },
        educarHighlights: [
          {
            id: "edu-sau-resp",
            badge: "Protocolo Clínico Validado · Balban 2023 (Stanford)",
            title: "Respiração Consciente & Diário Emocional 2D",
            subtitle:
              "Suspiro Fisiológico de 2 minutos para desaceleração autonômica rápida entre plantões e atendimentos de alta carga.",
            route: "/ciencia-da-felicidade/lab/respiracao",
            durationLabel: "2 min entre plantões",
            fptStage: "educar",
            whyStartHere:
              "Ensaio clínico randomizado (Cell Reports Medicine) comprova alívio fisiológico mais rápido que técnicas convencionais.",
            isPrimaryTrack: true,
          },
          {
            id: "edu-sau-nr1",
            badge: "Gestão Assistencial · NR-1 / ISO 45003",
            title: "Hub NR-1 & Diagnóstico VitalOS™ Hospitalar",
            subtitle:
              "Mapeamento k-anônimo de sobrecarga em hospitais, clínicas e UBS com plano de ação auditável para a diretoria.",
            route: "/playbook-nr1",
            durationLabel: "Sigilo k-anônimo",
            fptStage: "educar",
            whyStartHere:
              "Dá visibilidade real sobre gargalos de escala e carga emocional sem expor nenhum profissional.",
          },
          {
            id: "edu-sau-curso",
            badge: "Evidência N1/N2 · Zero Neuromitos",
            title: "Formação Científica em Ciência da Felicidade (7 Eixos)",
            subtitle:
              "Neurociência do bem-estar com transparência metodológica (Kral/Davidson 2022) para equipes multiprofissionais e prevenção primária.",
            route: "/ciencia-da-felicidade/curso",
            durationLabel: "35 módulos · Base científica",
            fptStage: "educar",
            whyStartHere:
              "Respeita o rigor científico exigido por médicos, psicólogos, enfermeiros e gestores de saúde.",
          },
        ],
        transformarCards: [
          {
            id: "tr-sau-vitalos",
            eyebrow: "Proteção da Equipe · ISO 45003 + NR-1",
            title: "VitalOS™ Assistencial + Rodas de Segurança Psicológica",
            description:
              "Conecta o diagnóstico k-anônimo de carga psicossocial a acordos de equipe e relatórios trimestrais para a gestão clínica.",
            whyItMatters:
              "Cuidar da saúde mental da equipe reduz rotatividade de enfermagem e fortalece a segurança do paciente.",
            ctaLabel: "Abrir Hub NR-1 / VitalOS™",
            route: "/playbook-nr1",
            externalUrl: "https://vitalos.com.br",
            accentTone: "amber",
          },
          {
            id: "tr-sau-prevencao",
            eyebrow: "Prevenção Primária · Sala de Espera & Comunidade",
            title: `Educação Preventiva de Bem-Estar em ${ra.name}`,
            description:
              "Disponibilize práticas gratuitas de sono, biofilia (120 min/sem) e regulação emocional para pacientes e acompanhantes como promoção de saúde.",
            whyItMatters:
              "A OMS estima retorno de US$ 4 para cada US$ 1 investido em prevenção primária de saúde mental.",
            ctaLabel: "Testar Protocolo de 2 min",
            route: "/ciencia-da-felicidade/lab/respiracao",
            accentTone: "emerald",
          },
        ],
        evoluirCards: [
          {
            id: "ev-sau-fronteira",
            title: "Fronteira Clínica & ISO 45003",
            detail: "Separação transparente entre educação preventiva e atendimento clínico RAPS/CAPS.",
            href: "#observatorio-df",
            cta: "Ver protocolos e normas",
          },
          {
            id: "ev-sau-banco",
            title: "Estudos Revisados por Pares em Saúde",
            detail: "Suspiro Fisiológico (Stanford), biofilia clínica e prevenção sistêmica de burnout.",
            href: "#banco-solucoes",
            cta: "Ver evidências clínicas",
          },
          {
            id: "ev-sau-mkt",
            title: "Oficinas & VitalOS™ para Unidades de Saúde",
            detail: "Programas sob medida para hospitais, clínicas e operadoras no Distrito Federal.",
            href: "#marketplace-df",
            cta: "Ver soluções para saúde",
          },
        ],
        allowedNormIds: ["iso-45003-nr1", "ods-fib"],
        personalJourneySteps: [],
        raEcosystemPulse: null,
        methodSectionTitle: `Mensurar, Educar, Transformar e Evoluir nas equipes de saúde em ${raFull}`,
        methodSectionSubtitle:
          "Prevenção primária baseada em evidências N1/N2 para proteger quem cuida e reduzir a sobrecarga assistencial.",
        forbiddenTerms: ["BNCC", "10 Competências"],
      };

    case "governo":
      return {
        personaKey,
        sectorId: "governo",
        ageTrack: "adulto",
        personaShortLabel: "Governo & Gestão DF",
        personaBadgeLabel: "GovTech · FIB-DF + ISO 37120",
        isCitizen: false,
        section2Mode: "civic-observatory",
        section2Copy: {
          navLabel: "Observatório",
          eyebrow: "Observatório Territorial Brasília-DF · Padrão OpenGov, Zencity & GoVocal",
          headline: `Inteligência territorial dos 9 Domínios FIB e normas ISO para ${ra.name} e as 35 RAs`,
          subcopy:
            "Estrutura pronta para consolidar a 1ª Pesquisa FIB do Distrito Federal, orientar decisões de PPA/LDO com transparência e conectar escolas, servidores e setor produtivo em um único painel.",
          showNineFibDomains: true,
          showTerritorySwitcher: true,
          showNormsMatrix: true,
          normsSectionTitle: "Matriz de Normas Internacionais & Políticas Públicas (ISO 37120/37122/37123 · ODS · BNCC · NR-1)",
          normsSectionSubtitle:
            "Solidez técnica e jurídica para prestação de contas junto a órgãos de controle e sociedade.",
        },
        allowedMeasurementToolIds: ["fib-cidades", "fib-t"],
        measurementEmpathicGuides: {
          "fib-cidades": {
            whyItMatters:
              "Cruzar a percepção real dos moradores nos 9 domínios FIB com as 35 RAs evita políticas genéricas e direciona orçamento exatamente para onde o impacto é maior.",
            effortCue: "8 a 12 min · Anonimizado por RA (Recorde Mundial FPT)",
            immediateGain: "Mapa territorial auditável alinhado à Resolução ONU 65/309 e ISO 37120/37122/37123.",
          },
          "fib-t": {
            whyItMatters:
              "A qualidade do serviço entregue ao cidadão depende diretamente da vitalidade e do clima dos servidores públicos da Administração Regional e Secretarias.",
            effortCue: "6 a 8 min · 32 perguntas + assistente FIBia",
            immediateGain: "Diagnóstico organizacional prático para valorização e prevenção de adoecimento de servidores.",
          },
        },
        heroEmpathicCue: {
          whyItMatters:
            "Por que iniciar por uma RA ou secretaria piloto? Porque em 30 dias o órgão já coloca no ar o portal com identidade oficial e inicia a escuta FIB, entregando transparência visível em 90 dias sem travar o orçamento.",
          effortCue: "Portal com a Sua Marca pronto em dias · Recorde Mundial em 219+ municípios",
          immediateGain: "Dossiê técnico PDF + painel territorial pronto para apresentação ao gabinete.",
        },
        educarHighlights: [
          {
            id: "edu-gov-studio",
            badge: "Identidade Oficial · Entrega Imediata",
            title: "Portal com a Sua Marca · Cidade Feliz",
            subtitle:
              "Personalize o portal, certificados e dossiês técnicos com o brasão e as cores oficiais da Secretaria ou Administração Regional.",
            route: "/cidade-feliz-studio",
            durationLabel: "Pronto em minutos",
            fptStage: "educar",
            whyStartHere:
              "Permite visualizar e aprovar o projeto com a identidade do órgão já na primeira reunião de gabinete.",
            isPrimaryTrack: true,
          },
          {
            id: "edu-gov-eixo5",
            badge: "Base Jurídica & Orçamentária · Eixo 5",
            title: "Políticas Públicas & Wellbeing Budget",
            subtitle:
              "Fundamentação na CF/88, Resolução ONU 65/309, ISO 37120/37122/37123 e modelos internacionais de orçamento orientado ao bem-estar.",
            route: "/ciencia-da-felicidade/eixo-5",
            durationLabel: "Base jurídica PAA",
            fptStage: "educar",
            whyStartHere:
              "Oferece embasamento técnico sólido para termos de cooperação, PPA, LDO e órgãos de controle.",
          },
          {
            id: "edu-gov-sociedade",
            badge: "Escala Territorial · Adoção Gratuita",
            title: "Arquitetura Cívica Sociedade Mais Feliz",
            subtitle:
              "Modelo de capilaridade via escolas públicas, unidades de saúde, servidores e parcerias ESG com o setor produtivo local.",
            route: "/sociedade-feliz",
            durationLabel: "Escala nas 35 RAs",
            fptStage: "educar",
            whyStartHere:
              "Multiplica o alcance social sem onerar integralmente o orçamento público.",
          },
        ],
        transformarCards: [
          {
            id: "tr-gov-whitelabel",
            eyebrow: "Portal Oficial do Órgão · Sua Marca",
            title: `Portal com a Sua Marca & Dossiê de ${ra.name}`,
            description:
              "Ative a página oficial da Administração Regional ou Secretaria com escuta FIB, capacitação de servidores e relatórios auditáveis.",
            whyItMatters:
              "Entrega transparência cívica no padrão de plataformas globais como OpenGov, Zencity e GoVocal.",
            ctaLabel: "Personalizar com a Sua Marca",
            route: "/cidade-feliz-studio",
            accentTone: "sky",
          },
          {
            id: "tr-gov-game",
            eyebrow: "Engajamento Cívico & Escolar · 17 ODS",
            title: "Game da Felicidade Cívico nas RAs",
            description:
              "Mobilize escolas públicas, conselhos comunitários e moradores em desafios positivos de cidadania, sustentabilidade e convivência.",
            whyItMatters:
              "Transforma participação social em engajamento contínuo e mensurável nos bairros do DF.",
            ctaLabel: "Conhecer Game da Felicidade",
            route: "/sociedade-feliz",
            externalUrl: "https://gamedafelicidade.com.br",
            accentTone: "emerald",
          },
        ],
        evoluirCards: [
          {
            id: "ev-gov-obs",
            title: "Observatório Territorial (35 RAs · 9 Domínios FIB)",
            detail: "Comparativo territorial e alinhamento às normas ISO 37120, 37122 e 37123.",
            href: "#observatorio-df",
            cta: "Abrir Observatório DF",
          },
          {
            id: "ev-gov-banco",
            title: "Benchmarks GovTech & Notas Técnicas",
            detail: "Estudos sobre Wellbeing Budget, pesquisa FIB-DF e políticas públicas baseadas em evidências.",
            href: "#banco-solucoes",
            cta: "Ver notas técnicas",
          },
          {
            id: "ev-gov-mkt",
            title: "Implantação FIB-DF & Parcerias Institucionais",
            detail: "Solicite apresentação executiva diretamente com a diretoria no Impact HUB Brasília.",
            href: "#marketplace-df",
            cta: "Ver soluções governamentais",
          },
        ],
        allowedNormIds: ["iso-37120", "ods-fib", "bncc-10", "iso-45003-nr1", "iso-26000"],
        personalJourneySteps: [],
        raEcosystemPulse: null,
        methodSectionTitle: `Mensurar, Educar, Transformar e Evoluir na gestão pública de ${raFull}`,
        methodSectionSubtitle:
          "Metodologia reconhecida em mais de 219 municípios para transformar escuta territorial em política pública mensurável.",
        forbiddenTerms: [],
      };

    case "sociedade-civil":
      return {
        personaKey,
        sectorId: "sociedade-civil",
        ageTrack: "adulto",
        personaShortLabel: "Sociedade Civil & ONGs",
        personaBadgeLabel: "Terceiro Setor · 17 ODS + FIB",
        isCitizen: false,
        section2Mode: "social-impact",
        section2Copy: {
          navLabel: "Impacto ODS",
          eyebrow: "Painel de Impacto Social · 17 ODS + ISO 26000 + 9 Domínios FIB",
          headline: `Transforme ações comunitárias em ${ra.name} em evidência pronta para editais e captação`,
          subcopy:
            "Conecte o impacto real dos seus projetos aos 9 Domínios da Felicidade Interna Bruta, aos 17 ODS e à norma ISO 26000 para fortalecer parcerias com empresas ESG e fundações.",
          showNineFibDomains: true,
          showTerritorySwitcher: true,
          showNormsMatrix: true,
          normsSectionTitle: "Normas & Certificações de Impacto Social (17 ODS · ISO 26000 · FIB)",
          normsSectionSubtitle:
            "Critérios internacionais que aumentam a competitividade de projetos sociais em editais e patrocínios.",
        },
        allowedMeasurementToolIds: ["fib-cidades", "diagnostico-bem-estar"],
        measurementEmpathicGuides: {
          "fib-cidades": {
            whyItMatters:
              "Mostrar como o seu projeto responde às prioridades reais de uma Região Administrativa fortalece imediatamente sua justificativa em editais e emendas.",
            effortCue: "Recorte comunitário por RA · 9 Domínios FIB",
            immediateGain: "Alinhamento territorial claro aos 17 ODS e à 1ª Pesquisa FIB do DF.",
          },
          "diagnostico-bem-estar": {
            whyItMatters:
              "Aplicar o diagnóstico no dia 1 e após 90 dias comprova com rigor científico a evolução emocional e comunitária dos participantes atendidos.",
            effortCue: "4 min por participante · Leitura Antes × Depois",
            immediateGain: "Relatório de evolução de impacto pronto para prestação de contas a apoiadores.",
          },
        },
        heroEmpathicCue: {
          whyItMatters:
            "Por que estruturar sua linha de base agora? Porque projetos comunitários incríveis perdem patrocínios quando não traduzem seu impacto humano em indicadores claros de ODS e bem-estar.",
          effortCue: "Acesso inicial aberto · Sem equipe complexa de dados",
          immediateGain: "Roteiro 30/60/90 dias + conexão ao Marketplace Social de Brasília-DF.",
        },
        educarHighlights: [
          {
            id: "edu-soc-eixo2",
            badge: "Base para Editais · Eixo 2 ODS & FIB",
            title: "Formação em Ciência da Felicidade · ODS & FIB",
            subtitle:
              "Aprenda a conectar ações de bairro, cultura, esporte e acolhimento aos 17 ODS e aos indicadores de Felicidade Interna Bruta.",
            route: "/ciencia-da-felicidade/eixo-2",
            durationLabel: "Pronto p/ lideranças",
            fptStage: "educar",
            whyStartHere:
              "Dá vocabulário técnico e evidências reconhecidas internacionalmente para elevar sua captação.",
            isPrimaryTrack: true,
          },
          {
            id: "edu-soc-missoes",
            badge: "Engajamento de Voluntários",
            title: "Missões Prosociais & Game da Felicidade",
            subtitle:
              "Desafios práticos de 21 dias que transformam participantes pontuais em multiplicadores ativos na comunidade.",
            route: "/ciencia-da-felicidade/lab/missoes",
            durationLabel: "Mobilização local",
            fptStage: "educar",
            whyStartHere:
              "Mantém voluntários e moradores engajados entre um evento presencial e outro.",
          },
          {
            id: "edu-soc-diag",
            badge: "Plano Pedagógico + Pesquisa",
            title: "Formação & Pesquisa Comunitária de Bem-Estar",
            subtitle:
              "Explore o Módulo 1 livremente e desbloqueie os 7 eixos ao responder à pesquisa científica anônima, já alimentando seu painel de impacto.",
            route: "/ciencia-da-felicidade/curso",
            durationLabel: "3 min · Antes × Depois",
            fptStage: "educar",
            whyStartHere:
              "Gera prova concreta de transformação sem exigir planilhas complexas.",
          },
        ],
        transformarCards: [
          {
            id: "tr-soc-game",
            eyebrow: "Mobilização Comunitária · 17 ODS",
            title: `Game da Felicidade em ${ra.name}`,
            description:
              "Ative jornadas colaborativas de gentileza, voluntariado e convivência fortalecendo redes de apoio nos bairros do DF.",
            whyItMatters:
              "O World Happiness Report 2025 confirma que confiança comunitária e ajuda mútua multiplicam o bem-estar coletivo.",
            ctaLabel: "Explorar Missões & Game",
            route: "/ciencia-da-felicidade/lab/missoes",
            externalUrl: "https://gamedafelicidade.com.br",
            accentTone: "emerald",
          },
          {
            id: "tr-soc-rede",
            eyebrow: "Visibilidade & Ponte ESG · ISO 26000",
            title: "Vitrine no Marketplace Social de Brasília-DF",
            description:
              "Conecte sua OSC ou coletivo a empresas locais interessadas em contrapartidas sociais auditáveis e apoio comunitário.",
            whyItMatters:
              "Aproxima quem transforma o território de quem precisa comprovar impacto social real no DF.",
            ctaLabel: "Cadastrar iniciativa parceira",
            route: "#adesao-parceiros",
            accentTone: "sky",
          },
        ],
        evoluirCards: [
          {
            id: "ev-soc-ods",
            title: "Painel 17 ODS, FIB & ISO 26000",
            detail: "Referenciais de impacto social para prestação de contas, editais e emendas.",
            href: "#observatorio-df",
            cta: "Ver normas sociais",
          },
          {
            id: "ev-soc-banco",
            title: "Banco de Soluções Comunitárias",
            detail: "Metodologias FIB, biofilia urbana e estudos de impacto social no Distrito Federal.",
            href: "#banco-solucoes",
            cta: "Ver materiais sociais",
          },
          {
            id: "ev-soc-mkt",
            title: "Marketplace Social Brasília-DF",
            detail: "Cadastre sua organização ou integre oficinas e trilhas gratuitas aos seus projetos.",
            href: "#marketplace-df",
            cta: "Ir ao Marketplace Social",
          },
        ],
        allowedNormIds: ["ods-fib", "iso-26000", "iso-37120"],
        personalJourneySteps: [],
        raEcosystemPulse: null,
        methodSectionTitle: `Mensurar, Educar, Transformar e Evoluir o impacto social em ${raFull}`,
        methodSectionSubtitle:
          "Estrutura científica simples para comprovar resultados comunitários, capacitar voluntários e multiplicar parcerias no DF.",
        forbiddenTerms: ["NR-1", "GRO/PGR", "COPSOQ"],
      };
  }
}
