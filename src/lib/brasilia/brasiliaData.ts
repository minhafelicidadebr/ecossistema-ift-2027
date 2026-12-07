/**
 * Portal Oficial Cidade Feliz · Brasília-DF
 * Base estruturada de domínio (PAA v4.0 — Zero Alucinação):
 * - 35 Regiões Administrativas (RAs) oficiais do Distrito Federal
 * - 6 Setores da Sociedade
 * - 4 Ferramentas de Mensuração + Metodologia FPT (Mensurar, Educar, Transformar, Evoluir)
 * - Matriz de Certificações e Normas (ISO 37120/37122/37123/45003/26000, BNCC, ODS, NR-1)
 * - Gerador Determinístico de Guia Prático de Implementação 30/60/90 dias
 * - Banco de Soluções, Conteúdos & Tendências + Marketplace de Bem-Estar de Brasília-DF
 */

export type BrasiliaSectorId =
  | "cidadao"
  | "educacao"
  | "empresas"
  | "saude"
  | "governo"
  | "sociedade-civil";

export type CitizenAgeTrack = "jovem" | "adulto";

export type BrasiliaPersonaKey =
  | "cidadao-jovem"
  | "cidadao-adulto"
  | "educacao"
  | "empresas"
  | "saude"
  | "governo"
  | "sociedade-civil";

export type MeasurementToolId =
  | "fib-cidades"
  | "fib-t"
  | "copsoq-vitalos"
  | "diagnostico-bem-estar"
  | "forcas-pessoais";

export type FptMethodStageId = "mensurar" | "educar" | "transformar" | "evoluir";

export type MacroRegionDf =
  | "Central"
  | "Sul"
  | "Sudoeste"
  | "Oeste"
  | "Norte"
  | "Leste"
  | "Centro-Sul";

export interface AdministrativeRegionDf {
  id: string;
  romanCode: string;
  name: string;
  macroRegion: MacroRegionDf;
  territorialFocus: string;
  keyCommunitySpaces: string;
}

export interface SectorDefinition {
  id: BrasiliaSectorId;
  label: string;
  shortLabel: string;
  audienceTag: string;
  summary: string;
  primaryPainVerified: string;
  primaryNorms: string[];
  recommendedMeasurementToolIds: MeasurementToolId[];
  featuredAppRoutes: Array<{
    title: string;
    subtitle: string;
    route: string;
    durationLabel: string;
    fptStage: FptMethodStageId;
  }>;
  accentHex: string;
}

export interface MeasurementToolItem {
  id: MeasurementToolId;
  code: string;
  name: string;
  shortTag: string;
  scope: string;
  structureSummary: string;
  duration: string;
  targetSectors: BrasiliaSectorId[];
  standardsAligned: string[];
  ctaLabel: string;
  route: string;
  externalUrl?: string;
}

export interface NormAlignmentItem {
  id: string;
  standardCode: string;
  title: string;
  category: "ISO" | "Educação" | "Trabalho" | "ONU / Cidades";
  cityPainAddressed: string;
  howPlatformAddresses: string;
  relevantSectors: BrasiliaSectorId[];
}

export interface ImplementationStep {
  phase: "30 dias" | "60 dias" | "90 dias";
  headline: string;
  fptStage: FptMethodStageId;
  deliverable: string;
  concreteActions: string[];
  governanceIndicator: string;
}

export interface ImplementationGuideResult {
  sectorId: BrasiliaSectorId;
  sectorLabel: string;
  raName: string;
  raRomanCode: string;
  summaryHeadline: string;
  complianceSeals: string[];
  steps: ImplementationStep[];
  paaDisclaimer: string;
}

export type SolutionBankCategory =
  | "todos"
  | "diagnostico"
  | "educacao-bncc"
  | "trabalho-nr1"
  | "governanca-iso"
  | "tendencias-globais";

export interface SolutionBankItem {
  id: string;
  title: string;
  category: Exclude<SolutionBankCategory, "todos">;
  categoryLabel: string;
  format: string;
  readingTime: string;
  fptStage: FptMethodStageId;
  summary: string;
  verifiedSource: string;
  sectors: BrasiliaSectorId[];
  route: string;
  externalUrl?: string;
}

export type MarketplaceCategory =
  | "todos"
  | "diagnostico-consultoria"
  | "formacao-escolas"
  | "nr1-vitalos"
  | "bem-estar-individual"
  | "gamificacao-ods";

export interface MarketplaceOffering {
  id: string;
  title: string;
  provider: string;
  category: Exclude<MarketplaceCategory, "todos">;
  categoryLabel: string;
  modality: "Presencial DF & Online" | "100% Digital" | "Híbrido · Brasília-DF";
  accessModel: string;
  outcomeSummary: string;
  normsCovered: string[];
  sectors: BrasiliaSectorId[];
  ctaLabel: string;
  route?: string;
  externalUrl?: string;
  featured?: boolean;
}

export interface BrasiliaLeadInput {
  name: string;
  email: string;
  whatsapp?: string;
  organization?: string;
  sectorId: BrasiliaSectorId;
  raId: string;
  interestType: "triagem" | "guia-90-dias" | "parceiro-marketplace" | "adesao-institucional";
}

/**
 * 35 Regiões Administrativas oficiais do Distrito Federal (RA I a RA XXXV).
 */
export const BRASILIA_RAS: readonly AdministrativeRegionDf[] = [
  { id: "plano-piloto", romanCode: "RA I", name: "Plano Piloto", macroRegion: "Central", territorialFocus: "Eixo Monumental, Asas Sul e Norte, Esplanada e Parque da Cidade", keyCommunitySpaces: "Superquadras, escolas parque, universidades e centros cívicos" },
  { id: "gama", romanCode: "RA II", name: "Gama", macroRegion: "Sul", territorialFocus: "Polo educacional, esportivo e comercial do extremo sul do DF", keyCommunitySpaces: "Escolas públicas, Praça Lourival Bandeira e unidades de saúde" },
  { id: "taguatinga", romanCode: "RA III", name: "Taguatinga", macroRegion: "Oeste", territorialFocus: "Grande centralidade econômica, comércio ativo e rede escolar extensa", keyCommunitySpaces: "Parque Saburo Onoyama, centro comercial e polos empresariais" },
  { id: "brazlandia", romanCode: "RA IV", name: "Brazlândia", macroRegion: "Oeste", territorialFocus: "Vocação agrícola, patrimônio natural e vida comunitária próxima", keyCommunitySpaces: "Lago Veredinha, escolas rurais e associações de produtores" },
  { id: "sobradinho", romanCode: "RA V", name: "Sobradinho", macroRegion: "Norte", territorialFocus: "Bairros residenciais consolidados, tradição cultural e escolas", keyCommunitySpaces: "Parque Jequitibás, quadras comunitárias e centro comercial" },
  { id: "planaltina", romanCode: "RA VI", name: "Planaltina", macroRegion: "Norte", territorialFocus: "Patrimônio histórico, escolas rurais/urbanas e reservas ecológicas", keyCommunitySpaces: "Estação Ecológica de Águas Emendadas, centro histórico e escolas" },
  { id: "paranoa", romanCode: "RA VII", name: "Paranoá", macroRegion: "Leste", territorialFocus: "Juventude vibrante, economia local e fortalecimento de redes sociais", keyCommunitySpaces: "Praça Central, escolas públicas e centros culturais" },
  { id: "nucleo-bandeirante", romanCode: "RA VIII", name: "Núcleo Bandeirante", macroRegion: "Centro-Sul", territorialFocus: "Memória pioneira de Brasília, comércio tradicional e serviços", keyCommunitySpaces: "Avenida Central, praças comunitárias e escolas" },
  { id: "ceilandia", romanCode: "RA IX", name: "Ceilândia", macroRegion: "Oeste", territorialFocus: "Região mais populosa do DF, forte potência cultural e empreendedora", keyCommunitySpaces: "Casa do Cantador, centros olímpicos, feiras e escolas" },
  { id: "guara", romanCode: "RA X", name: "Guará", macroRegion: "Centro-Sul", territorialFocus: "Condomínios, comércio regional e qualidade de vida de bairro", keyCommunitySpaces: "Parque Ezequias Heringer, Feira do Guará e polos esportivos" },
  { id: "cruzeiro", romanCode: "RA XI", name: "Cruzeiro", macroRegion: "Central", territorialFocus: "Vizinhança consolidada, cultura comunitária e proximidade central", keyCommunitySpaces: "Praças das quadras, centro cultural e escolas tradicionais" },
  { id: "samambaia", romanCode: "RA XII", name: "Samambaia", macroRegion: "Sudoeste", territorialFocus: "Crescimento urbano jovem, mobilidade sobre trilhos e comércio", keyCommunitySpaces: "Parque Três Meninas, centros culturais e rede escolar" },
  { id: "santa-maria", romanCode: "RA XIII", name: "Santa Maria", macroRegion: "Sul", territorialFocus: "Comunidade jovem, comércio local e integração sul do DF", keyCommunitySpaces: "Polos escolares, praças esportivas e unidades básicas de saúde" },
  { id: "sao-sebastiao", romanCode: "RA XIV", name: "São Sebastião", macroRegion: "Leste", territorialFocus: "Expansão habitacional, coletivos culturais e juventude", keyCommunitySpaces: "Parque de Exposições, escolas e projetos comunitários" },
  { id: "recanto-das-emas", romanCode: "RA XV", name: "Recanto das Emas", macroRegion: "Sudoeste", territorialFocus: "Bairro planejado jovem com forte dinamismo educacional e cultural", keyCommunitySpaces: "Parque Urbano, bibliotecas comunitárias e escolas" },
  { id: "lago-sul", romanCode: "RA XVI", name: "Lago Sul", macroRegion: "Central", territorialFocus: "Áreas verdes, orla do Lago Paranoá, clínicas e instituições", keyCommunitySpaces: "Pontão, Parque Dom Bosco, centros médicos e escolas" },
  { id: "riacho-fundo", romanCode: "RA XVII", name: "Riacho Fundo", macroRegion: "Centro-Sul", territorialFocus: "Integração residencial, serviços e parques de vizinhança", keyCommunitySpaces: "Parque Ecológico Riacho Fundo, escolas e centros comunitários" },
  { id: "lago-norte", romanCode: "RA XVIII", name: "Lago Norte", macroRegion: "Central", territorialFocus: "Contato com o Lago Paranoá, inovação e vida de bairro", keyCommunitySpaces: "Parque das Garças, centros comerciais e escolas" },
  { id: "candangolandia", romanCode: "RA XIX", name: "Candangolândia", macroRegion: "Centro-Sul", territorialFocus: "História construtiva da capital e forte senso de pertencimento", keyCommunitySpaces: "Praça dos Estados, escolas e equipamentos culturais" },
  { id: "aguas-claras", romanCode: "RA XX", name: "Águas Claras", macroRegion: "Sudoeste", territorialFocus: "Alta densidade de condomínios verticais, famílias jovens e empresas", keyCommunitySpaces: "Parque Ecológico de Águas Claras, condomínios e centros de serviços" },
  { id: "riacho-fundo-ii", romanCode: "RA XXI", name: "Riacho Fundo II", macroRegion: "Centro-Sul", territorialFocus: "Comunidade familiar em expansão com foco em escola e convivência", keyCommunitySpaces: "Praças de convivência, escolas e equipamentos esportivos" },
  { id: "sudoeste-octogonal", romanCode: "RA XXII", name: "Sudoeste/Octogonal", macroRegion: "Central", territorialFocus: "Quadras arborizadas, alta circulação de servidores e famílias", keyCommunitySpaces: "Parque da Cidade (acesso oeste), Bosque do Sudoeste e quadras" },
  { id: "varjao", romanCode: "RA XXIII", name: "Varjão", macroRegion: "Central", territorialFocus: "Comunidade próxima ao Lago Norte com projetos sociais ativos", keyCommunitySpaces: "Centro de convivência, escolas e organizações sociais" },
  { id: "park-way", romanCode: "RA XXIV", name: "Park Way", macroRegion: "Centro-Sul", territorialFocus: "Condomínios horizontais arborizados e corredores ecológicos", keyCommunitySpaces: "Associações de moradores, áreas verdes e escolas vizinhas" },
  { id: "scia-estrutural", romanCode: "RA XXV", name: "SCIA / Estrutural", macroRegion: "Oeste", territorialFocus: "Polo industrial/automotivo e iniciativas de impacto social", keyCommunitySpaces: "Parque Nacional (entorno), cooperativas, escolas e ONGs" },
  { id: "sobradinho-ii", romanCode: "RA XXVI", name: "Sobradinho II", macroRegion: "Norte", territorialFocus: "Bairros residenciais, áreas ambientais e escolas de comunidade", keyCommunitySpaces: "Parque Ecológico, praças e rede escolar" },
  { id: "jardim-botanico", romanCode: "RA XXVII", name: "Jardim Botânico", macroRegion: "Leste", territorialFocus: "Condomínios residenciais cercados pelo Cerrado preservado", keyCommunitySpaces: "Jardim Botânico de Brasília, associações de condomínios e escolas" },
  { id: "itapoa", romanCode: "RA XXVIII", name: "Itapoã", macroRegion: "Leste", territorialFocus: "População jovem, associações comunitárias e expansão escolar", keyCommunitySpaces: "Escolas, praças esportivas e iniciativas do terceiro setor" },
  { id: "sia", romanCode: "RA XXIX", name: "SIA", macroRegion: "Central", territorialFocus: "Principal polo empresarial, logístico e corporativo do DF (foco NR-1)", keyCommunitySpaces: "Empresas, centros logísticos, indústrias e serviços B2B" },
  { id: "vicente-pires", romanCode: "RA XXX", name: "Vicente Pires", macroRegion: "Oeste", territorialFocus: "Condomínios horizontais, comércio local intenso e escolas", keyCommunitySpaces: "Feira do Produtor, condomínios e polos de serviços" },
  { id: "fercal", romanCode: "RA XXXI", name: "Fercal", macroRegion: "Norte", territorialFocus: "Comunidades rurais/industriais e patrimônio natural do Cerrado", keyCommunitySpaces: "Escolas comunitárias, unidades de saúde e associações locais" },
  { id: "sol-nascente-por-do-sol", romanCode: "RA XXXII", name: "Sol Nascente / Pôr do Sol", macroRegion: "Oeste", territorialFocus: "Território populoso prioritário para inclusão educacional e social", keyCommunitySpaces: "Escolas públicas, coletivos juvenis e equipamentos comunitários" },
  { id: "arniqueira", romanCode: "RA XXXIII", name: "Arniqueira", macroRegion: "Centro-Sul", territorialFocus: "Bairro residencial entre Águas Claras e Park Way em consolidação", keyCommunitySpaces: "Parque Ecológico Areal, condomínios e escolas" },
  { id: "arapoanga", romanCode: "RA XXXIV", name: "Arapoanga", macroRegion: "Norte", territorialFocus: "Nova Região Administrativa com foco em infraestrutura e convivência", keyCommunitySpaces: "Escolas locais, associações de moradores e espaços esportivos" },
  { id: "agua-quente", romanCode: "RA XXXV", name: "Água Quente", macroRegion: "Sudoeste", territorialFocus: "Mais recente RA do DF com prioridade para equipamentos sociais e escolas", keyCommunitySpaces: "Escolas comunitárias, projetos sociais e espaços de cidadania" },
] as const;

export const BRASILIA_SECTORS: readonly SectorDefinition[] = [
  {
    id: "cidadao",
    label: "Cidadãos, Jovens & Famílias",
    shortLabel: "Cidadão & Famílias",
    audienceTag: "Jovens (12–19), adultos, famílias e 60+ de Brasília-DF",
    summary:
      "Autoconhecimento gratuito ancorado em psicologia positiva e ciência das emoções, descoberta das suas 24 forças pessoais e cursos práticos para o seu momento de vida.",
    primaryPainVerified:
      "Ansiedade cotidiana, cansaço mental, sobrecarga emocional e desejo por relações mais leves no dia a dia (OMS; World Happiness Report 2025).",
    primaryNorms: ["Psicologia Positiva", "Ciência das Emoções", "Gratuito p/ Cidadãos"],
    recommendedMeasurementToolIds: ["diagnostico-bem-estar", "forcas-pessoais"],
    featuredAppRoutes: [
      {
        title: "Apresentação & Módulo 1 · Ciência da Felicidade",
        subtitle: "Conheça o plano pedagógico, acesse o Módulo 1 livre e responda à pesquisa científica de bem-estar para desbloquear todos os eixos e já alimentar seu painel.",
        route: "/ciencia-da-felicidade/curso",
        durationLabel: "Módulo 1 livre · Pesquisa desbloqueia tudo",
        fptStage: "mensurar",
      },
      {
        title: "Descoberta das Suas 24 Forças Pessoais",
        subtitle: "Mapeie seus talentos naturais de caráter para usar no dia a dia e nas relações.",
        route: "/strengths",
        durationLabel: "5 min · Gratuito",
        fptStage: "mensurar",
      },
      {
        title: "Formação em Ciência da Felicidade · Módulo 1",
        subtitle: "Introdução clara à psicologia positiva e à ciência das emoções para toda a família.",
        route: "/ciencia-da-felicidade/curso",
        durationLabel: "Blocos de 10 min",
        fptStage: "educar",
      },
    ],
    accentHex: "#0284C7",
  },
  {
    id: "educacao",
    label: "Educação, Escolas & Universidades",
    shortLabel: "Educação & Escolas",
    audienceTag: "Diretores, coordenadores, docentes e estudantes do DF",
    summary:
      "Trilha validada em Yale (5 módulos), Estúdio Educador IA com 40 módulos e alinhamento integral às 10 Competências Gerais da BNCC.",
    primaryPainVerified:
      "1 em cada 7 adolescentes convive com transtorno mental globalmente (OMS), enquanto programas socioemocionais estruturados elevam o desempenho acadêmico em +11 pontos percentis (CASEL / Cipriano et al., 2023).",
    primaryNorms: ["BNCC · 10 Competências", "ODS 4 · Educação de Qualidade", "LGPD Art. 14"],
    recommendedMeasurementToolIds: ["diagnostico-bem-estar", "fib-cidades"],
    featuredAppRoutes: [
      {
        title: "Ciência do Bem-Estar para Jovens (Yale)",
        subtitle: "5 módulos interativos de neurociência emocional sem tom moralista.",
        route: "/ciencia-do-bem-estar",
        durationLabel: "10 min/aula · BNCC",
        fptStage: "educar",
      },
      {
        title: "Estúdio Educador IA · 40 Módulos RAG",
        subtitle: "Crie roteiros de 15 slides e dinâmicas prontas com rigor científico.",
        route: "/estudio-educador-ia",
        durationLabel: "Pronto p/ professores",
        fptStage: "transformar",
      },
      {
        title: "Portal para Escolas & Redes",
        subtitle: "Governança pedagógica, termo de consentimento familiar e pilotos.",
        route: "/escolas",
        durationLabel: "Piloto 30/60/90 dias",
        fptStage: "evoluir",
      },
    ],
    accentHex: "#059669",
  },
  {
    id: "empresas",
    label: "Iniciativa Privada & Empresas (NR-1)",
    shortLabel: "Empresas & NR-1",
    audienceTag: "CEOs, RH, SESMT, SST e lideranças corporativas do DF",
    summary:
      "Conformidade real com a NR-1 psicossocial (Portaria MTE nº 1.419/2024), VitalOS™ / COPSOQ-II, FIB-T (32 perguntas + FIBia) e PGR auditável.",
    primaryPainVerified:
      "O Brasil ultrapassou 472 mil afastamentos trabalhistas por saúde mental em 2024 (MPS/INSS) e a NR-1 tornou obrigatório o gerenciamento de riscos psicossociais no GRO/PGR.",
    primaryNorms: ["NR-1 · Portaria MTE 1.419/2024", "ISO 45003 · Saúde Psicossocial", "ISO 26000 · ESG"],
    recommendedMeasurementToolIds: ["copsoq-vitalos", "fib-t"],
    featuredAppRoutes: [
      {
        title: "Playbook NR-1 & GRO/PGR Psicossocial",
        subtitle: "Inventário de riscos, matriz COPSOQ-II/DRIVER e plano de ação auditável.",
        route: "/playbook-nr1",
        durationLabel: "Conformidade legal",
        fptStage: "mensurar",
      },
      {
        title: "Formação 7 Eixos · Eixo 6 Trabalho",
        subtitle: "Segurança psicológica (Edmondson) e prevenção sistêmica de burnout.",
        route: "/ciencia-da-felicidade/eixo-6",
        durationLabel: "Lideranças & RH",
        fptStage: "educar",
      },
      {
        title: "Portal com a Sua Marca · Corporativo",
        subtitle: "Aplique a logomarca da sua empresa nos PDFs de PGR e no portal oficial dos times.",
        route: "/cidade-feliz-studio",
        durationLabel: "Marca própria",
        fptStage: "transformar",
      },
    ],
    accentHex: "#D97706",
  },
  {
    id: "saude",
    label: "Saúde, Hospitais & Profissionais",
    shortLabel: "Saúde & Hospitais",
    audienceTag: "Gestores hospitalares, clínicas, UBS, CAPS e equipes clínicas",
    summary:
      "Prevenção primária de esgotamento profissional (burnout), educação em hábitos saudáveis baseada em evidências e acolhimento de equipes.",
    primaryPainVerified:
      "A OMS estima retorno de US$ 4 em saúde e produtividade para cada US$ 1 investido em cuidado preventivo de saúde mental, reduzindo a pressão sobre a rede de urgência.",
    primaryNorms: ["ISO 45003 · Riscos Psicossociais", "ODS 3 · Bem-Estar", "Protocolo CVV 188 / RAPS"],
    recommendedMeasurementToolIds: ["copsoq-vitalos", "fib-t", "diagnostico-bem-estar"],
    featuredAppRoutes: [
      {
        title: "Diagnóstico de Vitalidade & Riscos (NR-1)",
        subtitle: "Pesquisa k-anônima de carga emocional e proteção de equipes assistenciais.",
        route: "/playbook-nr1",
        durationLabel: "Sigilo k-anônimo",
        fptStage: "mensurar",
      },
      {
        title: "Respiração Consciente & Diário 2D",
        subtitle: "Suspiro Fisiológico (Balban 2023) e rotulagem afetiva para plantões.",
        route: "/ciencia-da-felicidade/lab/respiracao",
        durationLabel: "2 min entre plantões",
        fptStage: "educar",
      },
      {
        title: "Formação Científica · 7 Eixos",
        subtitle: "Neurociência do florescimento sem neuromitos (Kral/Davidson 2022).",
        route: "/ciencia-da-felicidade/curso",
        durationLabel: "35 módulos N1/N2",
        fptStage: "transformar",
      },
    ],
    accentHex: "#0D9488",
  },
  {
    id: "governo",
    label: "Governo, Secretarias & Gestão Pública",
    shortLabel: "Governo & Gestão DF",
    audienceTag: "Administrações Regionais, Secretarias do GDF, órgãos públicos e legisladores",
    summary:
      "Observatório Territorial por RA conectado à 1ª Pesquisa FIB do DF, normas ISO 37120/37122/37123, Portal com a Sua Marca e políticas públicas orientadas por evidências.",
    primaryPainVerified:
      "Gestores públicos precisam de indicadores territoriais auditáveis para alocar recursos de educação, saúde e segurança com transparência e impacto mensurável por RA.",
    primaryNorms: ["ISO 37120 / 37122 / 37123", "9 Domínios FIB · ONU 65/309", "Agenda 2030 · 17 ODS"],
    recommendedMeasurementToolIds: ["fib-cidades", "fib-t", "copsoq-vitalos"],
    featuredAppRoutes: [
      {
        title: "Portal com a Sua Marca · Cidade Feliz",
        subtitle: "Personalize o portal e os dossiês PDF com o brasão e as cores oficiais do órgão.",
        route: "/cidade-feliz-studio",
        durationLabel: "Pronto em minutos",
        fptStage: "transformar",
      },
      {
        title: "Eixo 5 · Políticas Públicas & Wellbeing Budget",
        subtitle: "Referenciais constitucionais (CF/88), ONU 65/309 e orçamento de bem-estar.",
        route: "/ciencia-da-felicidade/eixo-5",
        durationLabel: "Base jurídica PAA",
        fptStage: "educar",
      },
      {
        title: "Modelo Cívico Sociedade Mais Feliz",
        subtitle: "Arquitetura de adoção gratuita em escala via escolas, saúde e mídia pública.",
        route: "/sociedade-feliz",
        durationLabel: "Escala territorial",
        fptStage: "evoluir",
      },
    ],
    accentHex: "#1D4ED8",
  },
  {
    id: "sociedade-civil",
    label: "Sociedade Civil, ONGs & Coletivos",
    shortLabel: "Sociedade Civil & ONGs",
    audienceTag: "OSCs, institutos, movimentos comunitários, igrejas e conselhos",
    summary:
      "Mensuração científica de impacto social alinhada aos 17 ODS e FIB, capacitação gratuita de lideranças comunitárias e conexão ao Marketplace Social.",
    primaryPainVerified:
      "Organizações da sociedade civil transformam territórios diariamente, mas enfrentam dificuldade para comprovar impacto socioemocional em editais, parcerias e prestação de contas.",
    primaryNorms: ["17 ODS · Agenda 2030", "ISO 26000 · Responsabilidade Social", "9 Domínios FIB"],
    recommendedMeasurementToolIds: ["fib-cidades", "diagnostico-bem-estar"],
    featuredAppRoutes: [
      {
        title: "Formação 7 Eixos · Eixo 2 ODS & FIB",
        subtitle: "Conecte projetos sociais aos 17 ODS e indicadores de Felicidade Interna Bruta.",
        route: "/ciencia-da-felicidade/eixo-2",
        durationLabel: "Base p/ editais",
        fptStage: "educar",
      },
      {
        title: "Missões Prosociais & Game da Felicidade",
        subtitle: "Mobilize voluntários e bairros com desafios de impacto comunitário.",
        route: "/ciencia-da-felicidade/lab/missoes",
        durationLabel: "Mobilização local",
        fptStage: "transformar",
      },
      {
        title: "Formação & Pesquisa Comunitária de Bem-Estar",
        subtitle: "Explore o plano pedagógico no Módulo 1 livre e desbloqueie todos os eixos contribuindo com a pesquisa anônima.",
        route: "/ciencia-da-felicidade/curso",
        durationLabel: "Linha de base + trilha",
        fptStage: "mensurar",
      },
    ],
    accentHex: "#BE185D",
  },
] as const;

export const MEASUREMENT_TOOLS: readonly MeasurementToolItem[] = [
  {
    id: "fib-cidades",
    code: "01",
    name: "Pesquisa FIB-Cidades DF (9 Domínios)",
    shortTag: "Território & Cidadania",
    scope:
      "Mapeamento territorial inspirado na metodologia de Felicidade Interna Bruta aplicada pelo Instituto Felicidade para Todos no DF e em mais de 219 municípios.",
    structureSummary:
      "Avalia 9 dimensões: Bem-Estar Psicológico, Saúde, Uso do Tempo, Vitalidade Comunitária, Educação, Cultura, Meio Ambiente, Governança e Padrão de Vida.",
    duration: "8 a 12 min · Anonimizado por RA",
    targetSectors: ["governo", "cidadao", "sociedade-civil", "educacao"],
    standardsAligned: ["ONU Res. 65/309", "ISO 37120 / 37122 / 37123", "17 ODS"],
    ctaLabel: "Explorar Observatório & FIB-DF",
    route: "#observatorio-df",
  },
  {
    id: "fib-t",
    code: "02",
    name: "FIB-T · Felicidade no Trabalho (32 perguntas + FIBia)",
    shortTag: "Clima & Cultura Organizacional",
    scope:
      "Instrumento autoral do Instituto Felicidade para Todos para diagnosticar o ecossistema de felicidade e vitalidade no trabalho em órgãos públicos e empresas.",
    structureSummary:
      "32 perguntas estruturadas conduzidas com apoio da assistente virtual FIBia, gerando leitura acionável para lideranças e gestão de pessoas.",
    duration: "6 a 8 min · Relatório de equipe",
    targetSectors: ["empresas", "governo", "saude"],
    standardsAligned: ["FIB Organizacional", "ISO 26000", "ODS 8 · Trabalho Decente"],
    ctaLabel: "Conhecer metodologia FIB-T",
    route: "/ciencia-da-felicidade/eixo-6",
    externalUrl: "https://felicidadeparatodos.com.br",
  },
  {
    id: "copsoq-vitalos",
    code: "03",
    name: "COPSOQ-II / VitalOS™ · Gestão NR-1 Psicossocial",
    shortTag: "Conformidade Legal GRO/PGR",
    scope:
      "Sistema operacional de vitalidade organizacional e avaliação de riscos psicossociais conectado ao VitalOS™ e ao Playbook NR-1 para empresas e instituições do DF.",
    structureSummary:
      "Avalia demandas, controle, apoio social, liderança e segurança psicológica com proteção k-anônima e trilha pronta para o Inventário de Riscos do PGR.",
    duration: "7 min · Pronto p/ auditoria NR-1",
    targetSectors: ["empresas", "saude", "governo"],
    standardsAligned: ["NR-1 · Portaria MTE 1.419/2024", "ISO 45003", "LGPD"],
    ctaLabel: "Abrir Hub NR-1 / VitalOS™",
    route: "/playbook-nr1",
    externalUrl: "https://vitalos.com.br",
  },
  {
    id: "diagnostico-bem-estar",
    code: "04",
    name: "Diagnóstico Científico de Bem-Estar Pessoal",
    shortTag: "Psicologia Positiva & Ciência das Emoções",
    scope:
      "Retrato acolhedor do seu bem-estar atual ancorado em psicologia positiva e ciência das emoções — integrado ao Módulo 1 do curso para orientar sua jornada e desbloquear gratuitamente os módulos avançados.",
    structureSummary:
      "Avalia 6 áreas essenciais da vida real (emoções positivas, engajamento, vínculos, propósito, realização e vitalidade), alimenta automaticamente seu painel pessoal e contribui de forma 100% anônima para a pesquisa social de Brasília-DF.",
    duration: "3 min · Desbloqueia toda a trilha grátis",
    targetSectors: ["cidadao", "educacao", "sociedade-civil"],
    standardsAligned: ["Psicologia Positiva", "Ciência das Emoções"],
    ctaLabel: "Ver plano pedagógico e fazer pesquisa",
    route: "/ciencia-da-felicidade/curso",
  },
  {
    id: "forcas-pessoais",
    code: "05",
    name: "Descoberta das Suas 24 Forças Pessoais",
    shortTag: "Autoconhecimento & Talentos de Caráter",
    scope:
      "Ferramenta interativa da psicologia positiva que ajuda jovens, adultos e estudantes a reconhecerem seus pontos fortes naturais — como curiosidade, coragem, empatia e gratidão.",
    structureSummary:
      "Mapeia suas principais virtudes e forças de caráter em linguagem humana e mostra como aplicá-las nos estudos, na família e nas decisões do dia a dia (fundamento explicado no Módulo 1).",
    duration: "5 min · Mapa visual na hora",
    targetSectors: ["cidadao", "educacao"],
    standardsAligned: ["Psicologia Positiva", "24 Forças de Caráter"],
    ctaLabel: "Descobrir Minhas 24 Forças",
    route: "/strengths",
  },
] as const;

export const FPT_METHOD_STAGES: readonly {
  id: FptMethodStageId;
  stepNumber: string;
  title: string;
  verb: string;
  tagline: string;
  description: string;
  deliverables: string[];
}[] = [
  {
    id: "mensurar",
    stepNumber: "01",
    title: "Mensurar",
    verb: "Diagnóstico científico sem achismo",
    tagline: "4 ferramentas complementares para enxergar a realidade da sua RA, escola ou equipe.",
    description:
      "Antes de propor qualquer ação, criamos uma linha de base auditável cruzando FIB-Cidades DF, FIB-T (32 perguntas + FIBia), COPSOQ-II / VitalOS™ NR-1 e Diagnóstico Científico de Bem-Estar.",
    deliverables: [
      "Linha de base por Região Administrativa (RA) ou unidade",
      "Mapa de riscos psicossociais k-anônimo (NR-1 / ISO 45003)",
      "Priorização objetiva dos pilares de maior urgência local",
    ],
  },
  {
    id: "educar",
    stepNumber: "02",
    title: "Educar",
    verb: "Neuroaprendizagem aplicada em 3 a 10 minutos",
    tagline: "Formação científica de fácil adesão para jovens, educadores, servidores e lideranças.",
    description:
      "Transformamos evidências de Yale, Harvard, CASEL e dos 7 Eixos da Ciência da Felicidade em módulos interativos, Laboratório de 9 práticas, Estúdio Educador IA e mentoria 24h com a AlegrIA.",
    deliverables: [
      "35 módulos na Formação em Ciência da Felicidade (7 Eixos)",
      "5 módulos de Ciência do Bem-Estar para Jovens (BNCC)",
      "Estúdio Educador IA com 40 módulos RAG prontos para sala de aula",
    ],
  },
  {
    id: "transformar",
    stepNumber: "03",
    title: "Transformar",
    verb: "Do conhecimento à rotina real em 30, 60 e 90 dias",
    tagline: "Guias práticos de implementação, planos PGR/VitalOS™ e engajamento pelo Game da Felicidade.",
    description:
      "Conhecimento sem rotina não muda indicadores. Nossa plataforma gera guias de implementação sob medida para cada setor e RA, ativa missões comunitárias do Game da Felicidade e integra planos de ação NR-1.",
    deliverables: [
      "Guia Prático de Implementação 30/60/90 dias por setor e RA",
      "Planos de Ação Psicossocial integrados ao VitalOS™ / NR-1",
      "Game da Felicidade conectando cidadãos, escolas e ODS",
    ],
  },
  {
    id: "evoluir",
    stepNumber: "04",
    title: "Evoluir",
    verb: "Governança contínua, selos e ecossistema vivo",
    tagline: "Observatório Territorial, Banco de Soluções e Marketplace de Bem-Estar de Brasília-DF.",
    description:
      "Ciclos trimestrais de reavaliação comparam antes e depois, publicam avanços alinhados às normas ISO, BNCC e ODS, e conectam a comunidade a especialistas e serviços locais verificados.",
    deliverables: [
      "Observatório Territorial Brasília-DF alinhado a ISO 37120/37122/37123",
      "Banco Vivo de Soluções, Conteúdos & Tendências globais",
      "Marketplace de Bem-Estar Individual e Social de Brasília-DF",
    ],
  },
] as const;

export const NORMS_ALIGNMENT_MATRIX: readonly NormAlignmentItem[] = [
  {
    id: "iso-37120",
    standardCode: "ISO 37120 · 37122 · 37123",
    title: "Cidades Sustentáveis, Inteligentes e Resilientes",
    category: "ISO",
    cityPainAddressed:
      "Falta de padronização internacional para monitorar qualidade de vida, serviços urbanos e resiliência comunitária entre as 35 RAs do DF.",
    howPlatformAddresses:
      "Estrutura a leitura territorial por RA integrando indicadores de educação, saúde, governança, meio ambiente e vitalidade comunitária da Pesquisa FIB-DF.",
    relevantSectors: ["governo", "sociedade-civil", "cidadao"],
  },
  {
    id: "iso-45003-nr1",
    standardCode: "ISO 45003 + NR-1 (MTE 1.419/2024)",
    title: "Gestão de Saúde Psicossocial no Trabalho",
    category: "Trabalho",
    cityPainAddressed:
      "Crescimento recorde de afastamentos por ansiedade e depressão (472 mil+ no Brasil em 2024, MPS/INSS) e exigência legal de gestão psicossocial no GRO/PGR.",
    howPlatformAddresses:
      "Combina COPSOQ-II / VitalOS™, FIB-T (32 perguntas + FIBia) e Playbook NR-1 com inventário de riscos k-anônimo, plano de ação e trilha formativa para lideranças.",
    relevantSectors: ["empresas", "saude", "governo"],
  },
  {
    id: "bncc-10",
    standardCode: "BNCC · 10 Competências Gerais",
    title: "Educação Integral e Desenvolvimento Socioemocional",
    category: "Educação",
    cityPainAddressed:
      "Aumento da ansiedade escolar, conflitos em sala e sobrecarga docente que dificultam a aprendizagem e o clima escolar.",
    howPlatformAddresses:
      "Mapeia cada módulo de Ciência do Bem-Estar para Jovens e do Estúdio Educador IA diretamente às competências 8 (autoconhecimento e autocuidado), 9 (empatia) e 10 (responsabilidade) da BNCC.",
    relevantSectors: ["educacao", "governo", "cidadao"],
  },
  {
    id: "ods-fib",
    standardCode: "17 ODS (Agenda 2030) + 9 Domínios FIB",
    title: "Desenvolvimento Humano Além do PIB",
    category: "ONU / Cidades",
    cityPainAddressed:
      "Políticas e projetos sociais desconectados de métricas de bem-estar humano e metas globais auditáveis.",
    howPlatformAddresses:
      "Conecta diagnósticos territoriais, projetos sociais e o Game da Felicidade aos ODS 3 (Saúde), 4 (Educação), 8 (Trabalho Decente), 11 (Cidades Sustentáveis), 16 e 17.",
    relevantSectors: ["governo", "sociedade-civil", "cidadao", "empresas"],
  },
  {
    id: "iso-26000",
    standardCode: "ISO 26000 · Responsabilidade Social & ESG",
    title: "Governança Ética e Impacto Social Mensurável",
    category: "ISO",
    cityPainAddressed:
      "Ações sociais corporativas e institucionais com baixo rastreamento de retorno social e engajamento comunitário.",
    howPlatformAddresses:
      "Permite que empresas e OSCs em Brasília-DF patrocinem trilhas gratuitas para escolas e famílias de sua RA, com relatório transparente de participação e impacto.",
    relevantSectors: ["empresas", "sociedade-civil", "governo"],
  },
] as const;

export const SOLUTION_BANK_ITEMS: readonly SolutionBankItem[] = [
  {
    id: "sol-psicologia-positiva-emocoes",
    title: "Psicologia Positiva e Ciência das Emoções: como começar pelo Módulo 1 sem jargão técnico",
    category: "diagnostico",
    categoryLabel: "Autoconhecimento & Emoções",
    format: "Guia Introdutório",
    readingTime: "4 min",
    fptStage: "educar",
    summary:
      "Descubra por que a felicidade é uma habilidade treinável e como combinar retrato de bem-estar, 24 forças pessoais e micro-hábitos diários na sua rotina.",
    verifiedSource: "Formação em Ciência da Felicidade · Instituto FPT",
    sectors: ["cidadao", "educacao", "sociedade-civil"],
    route: "/ciencia-da-felicidade/curso",
  },
  {
    id: "sol-24-forcas-pessoais",
    title: "O poder das suas 24 Forças Pessoais: usando o que você já tem de melhor nos estudos e na família",
    category: "diagnostico",
    categoryLabel: "Forças & Propósito",
    format: "Exercício Guiado",
    readingTime: "5 min",
    fptStage: "mensurar",
    summary:
      "Pesquisas em psicologia positiva mostram que cultivar forças naturais como curiosidade, empatia, coragem e gratidão eleva motivação e senso de pertencimento.",
    verifiedSource: "Psicologia Positiva · Laboratório Minha Felicidade",
    sectors: ["cidadao", "educacao"],
    route: "/strengths",
  },
  {
    id: "sol-pesquisa-fib-df",
    title: "Arquitetura da 1ª Pesquisa FIB do Distrito Federal: como traduzir 9 domínios em ação por RA",
    category: "diagnostico",
    categoryLabel: "Diagnóstico Territorial",
    format: "Estudo Metodológico",
    readingTime: "6 min",
    fptStage: "mensurar",
    summary:
      "Entenda como os 9 domínios da Felicidade Interna Bruta dialogam com o território de Brasília-DF, respeitando a diversidade entre Plano Piloto, Ceilândia, Águas Claras e RAs rurais.",
    verifiedSource: "Instituto Felicidade para Todos · Metodologia FIB (ONU 65/309)",
    sectors: ["governo", "sociedade-civil"],
    route: "/ciencia-da-felicidade/eixo-2",
  },
  {
    id: "sol-nr1-pgr-guia",
    title: "Checklist Executivo NR-1 (Portaria MTE 1.419/2024): do COPSOQ-II ao PGR auditável",
    category: "trabalho-nr1",
    categoryLabel: "Trabalho & NR-1",
    format: "Playbook Prático",
    readingTime: "8 min",
    fptStage: "mensurar",
    summary:
      "Passo a passo para integrar a avaliação k-anônima de riscos psicossociais (VitalOS™ / COPSOQ-II) ao Gerenciamento de Riscos Ocupacionais sem burocracia excessiva.",
    verifiedSource: "Portaria MTE nº 1.419/2024 · ISO 45003 · VitalOS™",
    sectors: ["empresas", "saude", "governo"],
    route: "/playbook-nr1",
  },
  {
    id: "sol-bncc-roteiros",
    title: "Micro-práticas de 10 minutos para escolas do DF: aplicando BNCC 8, 9 e 10 sem perder conteúdo",
    category: "educacao-bncc",
    categoryLabel: "Educação & BNCC",
    format: "Guia Docente",
    readingTime: "5 min",
    fptStage: "educar",
    summary:
      "Roteiros validados pela ciência do bem-estar (Yale / CASEL) que fortalecem atenção, pertencimento e convivência escolar — com evidência de +11 pontos percentis em desempenho acadêmico.",
    verifiedSource: "CASEL / Cipriano et al., 2023 · BNCC MEC",
    sectors: ["educacao", "governo"],
    route: "/estudio-educador-ia",
  },
  {
    id: "sol-fibt-fibia",
    title: "Como o FIB-T (32 perguntas + FIBia) revela alavancas invisíveis de engajamento em equipes",
    category: "trabalho-nr1",
    categoryLabel: "Trabalho & NR-1",
    format: "Nota Técnica",
    readingTime: "5 min",
    fptStage: "mensurar",
    summary:
      "Por que intervenções individuais isoladas falham (Fleming, 2024) e como combinar diagnóstico organizacional FIB-T com redesenho de rotina e liderança empática.",
    verifiedSource: "Instituto Felicidade para Todos · Fleming, 2024 (Oxford)",
    sectors: ["empresas", "governo", "saude"],
    route: "/ciencia-da-felicidade/eixo-6",
  },
  {
    id: "sol-iso-cidades",
    title: "Cidades Inteligentes que Cuidam: cruzando ISO 37120, 37122 e 37123 com Orçamento de Bem-Estar",
    category: "governanca-iso",
    categoryLabel: "Governança & ISO",
    format: "Benchmark GovTech",
    readingTime: "7 min",
    fptStage: "evoluir",
    summary:
      "Lições práticas de transparência orçamentária (OpenGov), escuta comunitária contínua (Zencity) e participação cívica (GoVocal) adaptadas à realidade das 35 RAs de Brasília-DF.",
    verifiedSource: "ISO 37120/37122/37123 · Wellbeing Budget · OECD",
    sectors: ["governo", "sociedade-civil"],
    route: "/ciencia-da-felicidade/eixo-5",
  },
  {
    id: "sol-whr-2025",
    title: "Tendência Global WHR 2025 (Caring and Sharing): o poder das refeições compartilhadas e confiança local",
    category: "tendencias-globais",
    categoryLabel: "Tendências Globais",
    format: "Resumo Científico",
    readingTime: "4 min",
    fptStage: "educar",
    summary:
      "Os achados do World Happiness Report 2025 mostram que confiança nos vizinhos, gentileza cotidiana e convivência presencial são preditores decisivos de felicidade urbana.",
    verifiedSource: "World Happiness Report 2025 · Estudo de Harvard (85+ anos)",
    sectors: ["cidadao", "sociedade-civil", "governo", "educacao"],
    route: "/ciencia-da-felicidade/eixo-7",
  },
  {
    id: "sol-biofilia-cerrado",
    title: "Regra dos 120 minutos semanais na natureza: usando os parques e o Cerrado de Brasília como saúde preventiva",
    category: "tendencias-globais",
    categoryLabel: "Tendências Globais",
    format: "Protocolo Biofílico",
    readingTime: "4 min",
    fptStage: "transformar",
    summary:
      "Baseado no estudo de White et al. (2019, Nature Scientific Reports), veja como transformar caminhadas no Parque da Cidade, Olhos D'Água e parques das RAs em rotina semanal de restauração mental.",
    verifiedSource: "White et al., 2019 (Scientific Reports) · Kaplan & Kaplan",
    sectors: ["cidadao", "saude", "educacao", "governo"],
    route: "/ciencia-da-felicidade/eixo-2",
  },
  {
    id: "sol-suspiro-plantao",
    title: "Suspiro Fisiológico em 2 minutos: protocolo validado em Stanford para acalmar a mente rapidamente",
    category: "diagnostico",
    categoryLabel: "Regulação Emocional",
    format: "Micro-Protocolo",
    readingTime: "3 min",
    fptStage: "transformar",
    summary:
      "Ensaio clínico randomizado (Balban, Huberman & Spiegel, 2023) demonstra redução mais rápida de ativação fisiológica com expiração cíclica prolongada — aplicável em casa, nos estudos ou no trabalho.",
    verifiedSource: "Balban et al., 2023 (Cell Reports Medicine)",
    sectors: ["saude", "empresas", "cidadao", "educacao"],
    route: "/ciencia-da-felicidade/lab/respiracao",
  },
  {
    id: "sol-game-felicidade",
    title: "Game da Felicidade nas Escolas e Comunidades: adesão institucional com missões de 21 dias",
    category: "tendencias-globais",
    categoryLabel: "Convivência & Escolas",
    format: "Guia de Adesão Escolar",
    readingTime: "5 min",
    fptStage: "transformar",
    summary:
      "Como diretores, coordenadores pedagógicos e lideranças comunitárias ativam turmas e famílias em desafios colaborativos de gentileza, voluntariado e cultura de paz.",
    verifiedSource: "Game da Felicidade · Instituto Felicidade para Todos",
    sectors: ["educacao", "sociedade-civil", "governo", "cidadao"],
    route: "/escolas",
    externalUrl: "https://gamedafelicidade.com.br",
  },
] as const;

export const MARKETPLACE_OFFERINGS: readonly MarketplaceOffering[] = [
  {
    id: "mkt-vitalos-nr1",
    title: "VitalOS™ · Sistema Operacional de Vitalidade & Conformidade NR-1",
    provider: "Instituto Felicidade para Todos · VitalOS",
    category: "nr1-vitalos",
    categoryLabel: "NR-1 & Vitalidade Corporativa",
    modality: "Híbrido · Brasília-DF",
    accessModel: "Diagnóstico piloto + assinatura institucional",
    outcomeSummary:
      "Mapeamento k-anônimo de riscos psicossociais (COPSOQ-II), relatórios prontos para o PGR/GRO e trilhas de cuidado preventivo para equipes.",
    normsCovered: ["NR-1 (MTE 1.419/2024)", "ISO 45003", "LGPD"],
    sectors: ["empresas", "saude", "governo"],
    ctaLabel: "Conhecer VitalOS™",
    route: "/playbook-nr1",
    externalUrl: "https://vitalos.com.br",
    featured: true,
  },
  {
    id: "mkt-fib-cidades-consultoria",
    title: "Implantação Oficial Pesquisa FIB-DF & Observatório Territorial por RA",
    provider: "Instituto Felicidade para Todos · Brasília",
    category: "diagnostico-consultoria",
    categoryLabel: "Diagnóstico & Governança",
    modality: "Presencial DF & Online",
    accessModel: "Termo de cooperação ou contratação técnica",
    outcomeSummary:
      "Desenho amostral, aplicação territorial nos 9 domínios FIB, painéis por Região Administrativa e oficina de políticas públicas baseadas em evidências.",
    normsCovered: ["ISO 37120/37122/37123", "9 Domínios FIB", "17 ODS"],
    sectors: ["governo", "sociedade-civil"],
    ctaLabel: "Solicitar escopo para o DF",
    route: "/cidade-feliz-studio",
    featured: true,
  },
  {
    id: "mkt-fibt-fibia",
    title: "Pesquisa FIB-T com Assistente FIBia (32 Perguntas) + Devolutiva Executiva",
    provider: "Instituto Felicidade para Todos",
    category: "diagnostico-consultoria",
    categoryLabel: "Diagnóstico & Governança",
    modality: "100% Digital",
    accessModel: "Por porte de equipe / órgão",
    outcomeSummary:
      "Leitura completa de felicidade no trabalho com engajamento conversacional via FIBia e workshop de plano de ação de 90 dias.",
    normsCovered: ["FIB-T", "ISO 26000", "ODS 8"],
    sectors: ["empresas", "governo", "saude"],
    ctaLabel: "Ativar diagnóstico FIB-T",
    externalUrl: "https://felicidadeparatodos.com.br",
  },
  {
    id: "mkt-escolas-yale-bncc",
    title: "Programa Escola Mais Feliz DF · Formação Docente + Estúdio Educador IA",
    provider: "Ecossistema Minha Felicidade · FPT",
    category: "formacao-escolas",
    categoryLabel: "Educação & BNCC",
    modality: "Híbrido · Brasília-DF",
    accessModel: "Acesso gratuito piloto / redes públicas e privadas",
    outcomeSummary:
      "Trilha de Ciência do Bem-Estar para Jovens (Yale), 40 módulos RAG para professores e roteiros de envolvimento familiar com proteção LGPD Art. 14.",
    normsCovered: ["BNCC 10 Competências", "ODS 4", "LGPD Art. 14"],
    sectors: ["educacao", "governo"],
    ctaLabel: "Ver proposta para escolas",
    route: "/escolas",
    featured: true,
  },
  {
    id: "mkt-jovens-yale-livre",
    title: "Ciência do Bem-Estar para Jovens (5 Módulos · Base Yale)",
    provider: "Ecossistema Minha Felicidade · FPT",
    category: "bem-estar-individual",
    categoryLabel: "Bem-Estar Individual & Jovens",
    modality: "100% Digital",
    accessModel: "100% gratuito para jovens e estudantes",
    outcomeSummary:
      "Curso interativo em linguagem jovem sobre ansiedade, sono, redes sociais, foco e amizades verdadeiras, inspirado no curso mais procurado de Yale.",
    normsCovered: ["Psicologia Positiva", "Ciência das Emoções"],
    sectors: ["cidadao", "educacao"],
    ctaLabel: "Começar Curso para Jovens",
    route: "/ciencia-do-bem-estar",
    featured: true,
  },
  {
    id: "mkt-24-forcas-pessoais",
    title: "Descoberta das Suas 24 Forças Pessoais + Protocolo 7 Dias",
    provider: "Laboratório Científico · Instituto FPT",
    category: "bem-estar-individual",
    categoryLabel: "Autoconhecimento & Forças",
    modality: "100% Digital",
    accessModel: "100% gratuito · resultado imediato",
    outcomeSummary:
      "Mapeie seus talentos naturais de caráter e combine com 9 micro-práticas científicas de 3 minutos para aplicar na rotina pessoal e familiar.",
    normsCovered: ["Psicologia Positiva", "Acesso Livre"],
    sectors: ["cidadao", "educacao", "sociedade-civil"],
    ctaLabel: "Mapear Minhas 24 Forças",
    route: "/strengths",
  },
  {
    id: "mkt-game-felicidade",
    title: "Game da Felicidade · Programa de Adesão para Escolas, Redes e Comunidades",
    provider: "Game da Felicidade · FPT",
    category: "gamificacao-ods",
    categoryLabel: "Gamificação Escolar & Social",
    modality: "Híbrido · Brasília-DF",
    accessModel: "Adesão institucional por escola, rede ou organização",
    outcomeSummary:
      "Ativado pela direção escolar, educadores ou organizações para engajar turmas inteiras e famílias em missões práticas de convivência, empatia e cultura de paz.",
    normsCovered: ["Adesão Escolar", "Cultura de Paz", "Convivência Positiva"],
    sectors: ["educacao", "governo", "sociedade-civil", "empresas"],
    ctaLabel: "Conhecer Adesão Escolar",
    route: "/escolas",
    externalUrl: "https://gamedafelicidade.com.br",
  },
  {
    id: "mkt-formacao-7-eixos",
    title: "Formação em Ciência da Felicidade (Módulo 1 Livre + 7 Eixos)",
    provider: "Instituto Felicidade para Todos",
    category: "bem-estar-individual",
    categoryLabel: "Bem-Estar Individual & Social",
    modality: "100% Digital",
    accessModel: "Módulo 1 livre · Pesquisa de bem-estar desbloqueia os 7 eixos grátis",
    outcomeSummary:
      "Explore o plano pedagógico e o Módulo 1 gratuitamente; ao responder à pesquisa científica anônima (3 min), você desbloqueia todos os 7 eixos e já alimenta seu painel pessoal.",
    normsCovered: ["Psicologia Positiva", "Ciência das Emoções"],
    sectors: ["cidadao", "educacao", "saude", "sociedade-civil", "empresas", "governo"],
    ctaLabel: "Ver plano e começar Módulo 1",
    route: "/ciencia-da-felicidade/curso",
  },
  {
    id: "mkt-white-label-studio",
    title: "Portal com a Sua Marca · Cidade Feliz & NR-1 com Identidade Visual Própria",
    provider: "Ecossistema Cidade Feliz · FPT",
    category: "nr1-vitalos",
    categoryLabel: "NR-1 & Vitalidade Corporativa",
    modality: "100% Digital",
    accessModel: "Personalização imediata pela logomarca",
    outcomeSummary:
      "Suba sua logomarca e gere em segundos portal institucional, certificados e PDFs oficiais com paleta fiel e contraste auditado WCAG/APCA.",
    normsCovered: ["WCAG 2.1 / APCA", "NR-1", "ISO 26000"],
    sectors: ["governo", "empresas", "educacao"],
    ctaLabel: "Personalizar com a Sua Marca",
    route: "/cidade-feliz-studio",
  },
  {
    id: "mkt-circulos-parque",
    title: "Círculos Presenciais de Bem-Estar, Biofilia & Escuta nos Parques do DF",
    provider: "Rede de Facilitadores Credenciados FPT · Brasília",
    category: "bem-estar-individual",
    categoryLabel: "Bem-Estar Individual & Social",
    modality: "Presencial DF & Online",
    accessModel: "Agenda comunitária aberta + turmas para condomínios",
    outcomeSummary:
      "Encontros guiados de respiração consciente, caminhadas biofílicas (regra dos 120 min/sem) e rodas de diálogo no Parque da Cidade, Olhos D'Água e RAs.",
    normsCovered: ["Biofilia Científica", "Convivência no DF"],
    sectors: ["cidadao", "saude", "sociedade-civil"],
    ctaLabel: "Quero participar / levar à minha RA",
    route: "#adesao-parceiros",
  },
  {
    id: "mkt-facilitadores-saude",
    title: "Oficinas de Segurança Psicológica e Prevenção de Burnout para Saúde & RH",
    provider: "Especialistas Associados FPT · Impact HUB Brasília",
    category: "nr1-vitalos",
    categoryLabel: "NR-1 & Vitalidade Corporativa",
    modality: "Presencial DF & Online",
    accessModel: "Turmas in-company ou hospitalares",
    outcomeSummary:
      "Imersões práticas para lideranças médicas, de enfermagem e corporativas implementarem acordos de trabalho saudáveis e escuta ativa.",
    normsCovered: ["ISO 45003", "NR-1", "Segurança Psicológica"],
    sectors: ["saude", "empresas", "governo"],
    ctaLabel: "Solicitar turma in-company",
    route: "#adesao-parceiros",
  },
] as const;

export function getSectorById(id: string | null | undefined): SectorDefinition {
  const found = BRASILIA_SECTORS.find((s) => s.id === id);
  return found ?? BRASILIA_SECTORS[0];
}

export function getRaById(id: string | null | undefined): AdministrativeRegionDf {
  const found = BRASILIA_RAS.find((ra) => ra.id === id);
  return found ?? BRASILIA_RAS[0];
}

export function filterRasByQuery(query: string): AdministrativeRegionDf[] {
  const normalized = query
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (!normalized) return [...BRASILIA_RAS];
  return BRASILIA_RAS.filter((ra) => {
    const haystack = `${ra.romanCode} ${ra.name} ${ra.macroRegion} ${ra.territorialFocus}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return haystack.includes(normalized);
  });
}

export function filterSolutionBank(params: {
  category: SolutionBankCategory;
  searchQuery: string;
  sectorFilter?: BrasiliaSectorId | "todos";
}): SolutionBankItem[] {
  const normalizedQuery = params.searchQuery
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return SOLUTION_BANK_ITEMS.filter((item) => {
    if (params.category !== "todos" && item.category !== params.category) return false;
    if (params.sectorFilter && params.sectorFilter !== "todos" && !item.sectors.includes(params.sectorFilter)) {
      return false;
    }
    if (!normalizedQuery) return true;
    const text = `${item.title} ${item.summary} ${item.categoryLabel} ${item.verifiedSource}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return text.includes(normalizedQuery);
  });
}

export function filterMarketplaceOfferings(params: {
  category: MarketplaceCategory;
  sectorFilter?: BrasiliaSectorId | "todos";
  searchQuery?: string;
}): MarketplaceOffering[] {
  const normalizedQuery = (params.searchQuery ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return MARKETPLACE_OFFERINGS.filter((item) => {
    if (params.category !== "todos" && item.category !== params.category) return false;
    if (params.sectorFilter && params.sectorFilter !== "todos" && !item.sectors.includes(params.sectorFilter)) {
      return false;
    }
    if (!normalizedQuery) return true;
    const text = `${item.title} ${item.provider} ${item.outcomeSummary} ${item.normsCovered.join(" ")}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return text.includes(normalizedQuery);
  });
}

/**
 * Gerador Determinístico do Guia Prático de Implementação (30 / 60 / 90 dias)
 * Adaptado em tempo real para qualquer combinação dos 6 Setores × 35 RAs de Brasília-DF.
 */
export function buildImplementationGuide(
  sectorId: BrasiliaSectorId,
  raId: string,
  ageTrack: CitizenAgeTrack = "adulto",
): ImplementationGuideResult {
  const sector = getSectorById(sectorId);
  const ra = getRaById(raId);

  const citizenJovemSteps: ImplementationStep[] = [
    {
      phase: "30 dias",
      headline: "Autoconhecimento sem pressão + suas 24 Forças Pessoais",
      fptStage: "mensurar",
      deliverable: "Retrato pessoal de bem-estar + Mapa das Suas 24 Forças",
      concreteActions: [
        "Fazer o Diagnóstico Científico de Bem-Estar (4 minutos) para identificar o que mais pesa na sua semana.",
        "Descobrir suas 24 Forças Pessoais para reconhecer seus pontos fortes nos estudos, hobbies e amizades.",
        "Testar o Suspiro Fisiológico (2 minutos) antes de provas, apresentações ou na hora de dormir.",
      ],
      governanceIndicator: "Primeira semana com 1 hábito curto de calma ou foco concluído",
    },
    {
      phase: "60 dias",
      headline: "Curso Ciência do Bem-Estar para Jovens (5 Módulos · Base Yale)",
      fptStage: "educar",
      deliverable: "5 módulos concluídos + rotina saudável de sono, telas e amigos",
      concreteActions: [
        "Avançar pelos 5 módulos de Ciência do Bem-Estar para Jovens (10 minutos cada, no celular).",
        `Aproveitar momentos ao ar livre sem celular em espaços de ${ra.name} (${ra.keyCommunitySpaces}).`,
        "Usar a Mentora AlegrIA sempre que quiser ajustar metas de estudo e equilíbrio emocional.",
      ],
      governanceIndicator: "Evolução percebida em foco, sono e leveza emocional",
    },
    {
      phase: "90 dias",
      headline: `Conexões reais e Game da Felicidade com amigos em ${ra.name}`,
      fptStage: "evoluir",
      deliverable: "Desafios positivos em grupo + nova medição comparativa",
      concreteActions: [
        "Refazer seu diagnóstico pessoal para enxergar o quanto sua rotina e energia evoluíram.",
        "Convidar amigos, família ou turma escolar para missões do Game da Felicidade.",
        `Somar sua voz anônima na pesquisa territorial de bem-estar mobilizada em ${ra.name}.`,
      ],
      governanceIndicator: "Consistência de hábitos positivos e rede de apoio fortalecida",
    },
  ];

  const citizenAdultoSteps: ImplementationStep[] = [
    {
      phase: "30 dias",
      headline: "Clareza emocional + Mapa das Suas 24 Forças Pessoais",
      fptStage: "mensurar",
      deliverable: "Diagnóstico de bem-estar + Protocolo Prático de 7 Dias",
      concreteActions: [
        "Responder ao Diagnóstico Científico de Bem-Estar (4 minutos) e enxergar sua alavanca prioritária.",
        "Descobrir suas 24 Forças Pessoais e escolher 1 força para usar de propósito nesta semana.",
        "Praticar 3 minutos por dia no Laboratório Científico (Respiração Consciente ou Diário de Gratidão).",
      ],
      governanceIndicator: "Conclusão dos dois mapas pessoais e 7 dias de micro-práticas",
    },
    {
      phase: "60 dias",
      headline: `Módulo 1 de Introdução à Ciência da Felicidade + Biofilia em ${ra.name}`,
      fptStage: "educar",
      deliverable: "Módulo 1 concluído + 120 min semanais em áreas verdes",
      concreteActions: [
        "Iniciar o Módulo 1 da Formação em Ciência da Felicidade para compreender a psicologia positiva em profundidade.",
        `Incluir caminhadas leves e convivência nos espaços de ${ra.name} (${ra.keyCommunitySpaces}).`,
        "Compartilhar uma missão de gentileza ou conversa sem telas em família ou no condomínio.",
      ],
      governanceIndicator: "Melhora percebida na vitalidade, sono e qualidade dos vínculos",
    },
    {
      phase: "90 dias",
      headline: `Rotina viva de florescimento e participação comunitária em ${ra.name}`,
      fptStage: "evoluir",
      deliverable: "Reavaliação pessoal comparativa + conexões no ecossistema local",
      concreteActions: [
        "Refazer o diagnóstico de bem-estar para comparar sua evolução real após 90 dias.",
        "Participar de desafios leves do Game da Felicidade e encontros presenciais nos parques do DF.",
        `Contribuir anonimamente na Pesquisa Territorial FIB mobilizada em ${ra.name}.`,
      ],
      governanceIndicator: "Evolução pessoal consolidada e vínculo ativo com a comunidade",
    },
  ];

  const plansBySector: Record<BrasiliaSectorId, ImplementationStep[]> = {
    cidadao: ageTrack === "jovem" ? citizenJovemSteps : citizenAdultoSteps,
    educacao: [
      {
        phase: "30 dias",
        headline: `Sensibilização docente e linha de base escolar em ${ra.name}`,
        fptStage: "mensurar",
        deliverable: "Diagnóstico de clima socioemocional + 1ª oficina docente",
        concreteActions: [
          `Apresentar a proposta à direção e docentes da unidade em ${ra.name} com base na BNCC (Competências 8, 9 e 10).`,
          "Aplicar o Diagnóstico Científico de Bem-Estar com professores e validar termos LGPD Art. 14 para estudantes.",
          "Selecionar 2 turmas piloto para micro-práticas semanais de 10 minutos.",
        ],
        governanceIndicator: "Adesão docente inicial e mapa de necessidades socioemocionais da escola",
      },
      {
        phase: "60 dias",
        headline: `Sala de aula viva com Yale + Estúdio Educador IA em ${ra.name}`,
        fptStage: "educar",
        deliverable: "5 módulos de Ciência do Bem-Estar aplicados + roteiros personalizados",
        concreteActions: [
          "Gerar apresentações e dinâmicas no Estúdio Educador IA ancoradas nos 40 módulos científicos.",
          "Aplicar os 5 módulos de Ciência do Bem-Estar para Jovens em encontros curtos sem sobrecarregar a grade.",
          "Enviar guia prático de 1 página às famílias de cada estudante para estender a prática em casa.",
        ],
        governanceIndicator: "Percentual de aulas piloto concluídas e engajamento percebido em sala",
      },
      {
        phase: "90 dias",
        headline: `Mostra Escolar da Felicidade & Evolução BNCC em ${ra.name}`,
        fptStage: "evoluir",
        deliverable: "Relatório pedagógico BNCC/ODS + expansão para toda a rede da unidade",
        concreteActions: [
          "Realizar reavaliação de bem-estar discente/docente para documentar evolução no clima escolar.",
          "Promover culminância comunitária com o Game da Felicidade envolvendo famílias e comunidade local.",
          "Consolidar o dossiê anual da escola alinhado à BNCC e ao ODS 4 para a coordenação regional.",
        ],
        governanceIndicator: "Comparativo antes × depois do clima escolar e entregas BNCC documentadas",
      },
    ],
    empresas: [
      {
        phase: "30 dias",
        headline: `Diagnóstico k-anônimo NR-1 e FIB-T na operação em ${ra.name}`,
        fptStage: "mensurar",
        deliverable: "Inventário preliminar de riscos psicossociais (COPSOQ-II / VitalOS™ + FIB-T)",
        concreteActions: [
          `Instituir comitê RH + SST/SESMT na unidade de ${ra.name} e alinhar governança de sigilo k-anônimo.`,
          "Aplicar o levantamento psicossocial COPSOQ-II / VitalOS™ e o questionário FIB-T (32 perguntas + FIBia).",
          "Mapear fatores de risco organizacionais conforme a Portaria MTE nº 1.419/2024 e ISO 45003.",
        ],
        governanceIndicator: "Taxa de adesão à pesquisa k-anônima e matriz inicial de riscos no GRO",
      },
      {
        phase: "60 dias",
        headline: `Capacitação de lideranças e plano de ação no PGR em ${ra.name}`,
        fptStage: "transformar",
        deliverable: "Plano de Ação PGR auditável + formação Eixo 6 para gestores",
        concreteActions: [
          "Traduzir os achados em medidas preventivas de organização do trabalho (evitando ações só individuais — Fleming, 2024).",
          "Capacitar gestores em Segurança Psicológica e gestão saudável no Eixo 6 da Formação.",
          "Ativar o Portal com a Sua Marca usando a logomarca da empresa para colaboradores e familiares.",
        ],
        governanceIndicator: "100% das lideranças formadas e cronograma PGR com responsáveis definidos",
      },
      {
        phase: "90 dias",
        headline: `Auditoria contínua, relatório ESG (ISO 26000) e ciclo trimestral`,
        fptStage: "evoluir",
        deliverable: "Dossiê NR-1 pronto para fiscalização + indicador trimestral de vitalidade",
        concreteActions: [
          "Executar pulso trimestral no VitalOS™ para verificar eficácia das intervenções no PGR.",
          "Exportar evidências documentais de conformidade NR-1 / ISO 45003 e impacto social (ISO 26000).",
          `Opcionalmente apadrinhar uma escola pública de ${ra.name} no programa Cidade Feliz (impacto ESG local).`,
        ],
        governanceIndicator: "Redução de fatores críticos mapeados e dossiê NR-1 auditável atualizado",
      },
    ],
    saude: [
      {
        phase: "30 dias",
        headline: `Proteção psicossocial da equipe assistencial em ${ra.name}`,
        fptStage: "mensurar",
        deliverable: "Mapa k-anônimo de sobrecarga e fatores protetivos da equipe",
        concreteActions: [
          `Aplicar diagnóstico k-anônimo (COPSOQ-II / VitalOS™ + FIB-T) junto às equipes de saúde em ${ra.name}.`,
          "Identificar turnos, fluxos e gargalos com maior desgaste emocional e risco de burnout.",
          "Garantir fluxos claros de encaminhamento clínico (RAPS/CAPS/CVV 188) separados da trilha educativa.",
        ],
        governanceIndicator: "Diagnóstico de equipe concluído com 100% de proteção de anonimato",
      },
      {
        phase: "60 dias",
        headline: `Micro-pausas baseadas em evidência e lideranças acolhedoras`,
        fptStage: "educar",
        deliverable: "Protocolos de 2 min entre plantões + rodas de segurança psicológica",
        concreteActions: [
          "Implantar pausas curtas de Suspiro Fisiológico (Balban 2023) e Diário Emocional 2D nos setores críticos.",
          "Formar coordenações de enfermagem, medicina e gestão em Segurança Psicológica (Eixo 6).",
          "Disponibilizar educação preventiva em bem-estar para pacientes e acompanhantes na sala de espera.",
        ],
        governanceIndicator: "Adesão das equipes às práticas curtas e redução de relatos de exaustão aguda",
      },
      {
        phase: "90 dias",
        headline: `Monitoramento de absenteísmo e cultura contínua de cuidado`,
        fptStage: "evoluir",
        deliverable: "Relatório trimestral de vitalidade assistencial (ISO 45003 / NR-1)",
        concreteActions: [
          "Reaplicar indicadores de vitalidade e comparar evolução por setor assistencial.",
          "Consolidar relatórios de conformidade NR-1 / ISO 45003 para a diretoria clínica.",
          `Integrar a unidade à rede preventiva de bem-estar de ${ra.name} no Observatório DF.`,
        ],
        governanceIndicator: "Acompanhamento de afastamentos evitáveis e clima de segurança psicológica",
      },
    ],
    governo: [
      {
        phase: "30 dias",
        headline: `Governança intersetorial e escuta FIB em ${ra.name}`,
        fptStage: "mensurar",
        deliverable: "Comitê Territorial + campanha de coleta da Pesquisa FIB-Cidades DF",
        concreteActions: [
          `Instituir ponto focal na Administração Regional / Secretaria articulando Educação, Saúde e Desenvolvimento Social em ${ra.name}.`,
          "Personalizar o Portal com a Sua Marca usando o brasão oficial e divulgar a escuta anônima FIB-DF em escolas, UBS e canais públicos.",
          "Definir indicadores de referência alinhados às normas ISO 37120, 37122 e 37123.",
        ],
        governanceIndicator: "Comitê instalado e volume inicial de respostas válidas na RA",
      },
      {
        phase: "60 dias",
        headline: `Formação de servidores e piloto em escolas públicas de ${ra.name}`,
        fptStage: "transformar",
        deliverable: "Servidores capacitados + primeiras escolas piloto ativas",
        concreteActions: [
          "Liberar a Formação em Ciência da Felicidade (7 Eixos) e o Estúdio Educador IA para servidores e professores da RA.",
          "Aplicar o FIB-T com servidores públicos para fortalecer clima organizacional e qualidade do atendimento ao cidadão.",
          "Ativar parcerias com empresas locais via selo ESG / NR-1 para ampliar a rede sem onerar o orçamento público.",
        ],
        governanceIndicator: "Número de escolas, servidores e parceiros ativos no território",
      },
      {
        phase: "90 dias",
        headline: `Painel de Evidências no Observatório DF e Ciclo Orçamentário`,
        fptStage: "evoluir",
        deliverable: "Relatório Territorial de Bem-Estar de " + ra.name + " (ISO + ODS)",
        concreteActions: [
          `Consolidar leitura dos 9 domínios FIB em ${ra.name} com recomendações práticas para o PPA/LDO.`,
          "Promover evento comunitário aberto com o Game da Felicidade e entrega de reconhecimentos a escolas e parceiros.",
          "Publicar prestação de contas transparente com próximos ciclos trimestrais de evolução.",
        ],
        governanceIndicator: "Relatório público entregue e prioridades territorializadas por evidência",
      },
    ],
    "sociedade-civil": [
      {
        phase: "30 dias",
        headline: `Linha de base comunitária e alinhamento aos ODS em ${ra.name}`,
        fptStage: "mensurar",
        deliverable: "Mapa de impacto ODS/FIB do projeto + diagnóstico da comunidade",
        concreteActions: [
          `Mapear lideranças locais, voluntários e beneficiários atuantes em ${ra.name} (${ra.keyCommunitySpaces}).`,
          "Aplicar o Diagnóstico Científico de Bem-Estar e a escuta FIB-Cidades como linha de base do projeto social.",
          "Vincular os objetivos da organização aos 17 ODS e indicadores de responsabilidade social (ISO 26000).",
        ],
        governanceIndicator: "Linha de base documentada para prestação de contas e editais",
      },
      {
        phase: "60 dias",
        headline: `Multiplicadores comunitários e Game da Felicidade em ${ra.name}`,
        fptStage: "transformar",
        deliverable: "Facilitadores formados + jornada gamificada de 21 dias no bairro",
        concreteActions: [
          "Capacitar voluntários nos Eixos 1, 2 e 7 da Formação em Ciência da Felicidade.",
          "Realizar encontros comunitários de escuta, gratidão, biofilia e cooperação utilizando o Game da Felicidade.",
          "Cadastrar a iniciativa no Marketplace Social de Brasília-DF para ganhar visibilidade junto a patrocinadores ESG.",
        ],
        governanceIndicator: "Participantes ativos nos encontros e missões comunitárias concluídas",
      },
      {
        phase: "90 dias",
        headline: `Relatório de Impacto Social auditável e captação sustentável`,
        fptStage: "evoluir",
        deliverable: "Dossiê de Evolução Comunitária (Antes × Depois) pronto para editais e emendas",
        concreteActions: [
          "Reaplicar o diagnóstico de bem-estar para demonstrar mudança real na comunidade atendida.",
          "Publicar relatório claro conectando resultados aos ODS 3, 4, 11 e 17 para parceiros privados e públicos.",
          `Articular nova turma trimestral expandindo o alcance para famílias vizinhas em ${ra.name}.`,
        ],
        governanceIndicator: "Evidência comparativa de impacto e novas parcerias locais ativadas",
      },
    ],
  };

  const isCitizen = sector.id === "cidadao";
  const trackLabel =
    isCitizen && ageTrack === "jovem"
      ? "Jovens e Estudantes (12–19)"
      : isCitizen
        ? "Adultos e Famílias"
        : sector.shortLabel;

  return {
    sectorId: sector.id,
    sectorLabel: sector.label,
    raName: ra.name,
    raRomanCode: ra.romanCode,
    summaryHeadline: isCitizen
      ? `Seu roteiro prático de 30, 60 e 90 dias (${trackLabel} · ${ra.name} — ${ra.romanCode})`
      : `Plano de Implementação 30/60/90 dias para ${sector.shortLabel} em ${ra.name} (${ra.romanCode})`,
    complianceSeals: isCitizen
      ? ["Psicologia Positiva", "Ciência das Emoções", "Gratuito p/ Cidadãos"]
      : [...sector.primaryNorms],
    steps: plansBySector[sector.id],
    paaDisclaimer: isCitizen
      ? "Base científica PAA v4.0: todas as práticas têm respaldo em psicologia positiva e ciência das emoções (Yale, Harvard e Stanford), com escopo estritamente educativo. Em crise emocional, ligue CVV 188 ou SAMU 192."
      : "Base PAA v4.0: este plano combina metodologias validadas (FIB, COPSOQ-II, BNCC, ISO 37120/45003/26000 e NR-1). Indicadores numéricos específicos da sua unidade ou RA são gerados apenas após a coleta real na Fase 1 (30 dias).",
  };
}

export function validateBrasiliaLeadInput(input: BrasiliaLeadInput): {
  valid: boolean;
  error?: string;
} {
  const name = input.name.trim();
  const email = input.email.trim();
  if (name.length < 2 || name.length > 120) {
    return { valid: false, error: "Informe seu nome completo (entre 2 e 120 caracteres)." };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email) || email.length > 180) {
    return { valid: false, error: "Informe um e-mail válido para receber seu guia personalizado." };
  }
  if (!BRASILIA_SECTORS.some((s) => s.id === input.sectorId)) {
    return { valid: false, error: "Selecione um setor válido." };
  }
  if (!BRASILIA_RAS.some((ra) => ra.id === input.raId)) {
    return { valid: false, error: "Selecione uma das 35 Regiões Administrativas do DF." };
  }
  return { valid: true };
}
