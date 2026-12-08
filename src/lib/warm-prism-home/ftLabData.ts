import articlesObservatoryImg from "@/assets/images/articles_hero_observatory_1796437286619.jpg";
import articlesSomaticImg from "@/assets/images/articles_somatic_science_1796437286317.jpg";
import gameFelicidadeImg from "@/assets/images/projeto_game_felicidade_hollywood_1796273630088.jpg";
import gamificationConstellationImg from "@/assets/images/youth_gamification_constellation_1795871013630.jpg";
import tedStudioImg from "@/assets/images/ted_studio_hero_stage_1796437284763.jpg";
import permaHeroStudioImg from "@/assets/images/lab_perma_hero_studio_1796437285478.jpg";
import { FPT_LOGO_PETALS, type FptPetalPalette } from "./knowledgeTreeEngine";

export type FTLabStationId =
  | "artigos-vivos"
  | "gamificacao-etica"
  | "ciencia-interativa";

export interface FTLabDataBar {
  id: string;
  label: string;
  valuePct: number;
  displayValue: string;
  detail: string;
  colorHex: string;
  isHighlighted?: boolean;
}

export interface FTLabComparisonRow {
  dimension: string;
  traditional: string;
  ftLab: string;
}

export interface FTLabActionLink {
  label: string;
  to?: string;
  action?: "open-ft-protocol" | "ask-alegria";
  emphasis: "primary" | "secondary";
}

export interface FTLabStation {
  id: FTLabStationId;
  index: string;
  shortTabLabel: string;
  kicker: string;
  title: string;
  stageSummary: string;
  ctaLabel: string;
  modalHeadline: string;
  modalLead: string;
  petal: FptPetalPalette;
  secondaryHex: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  hologramTelemetry: readonly { label: string; value: string }[];
  highlights: readonly { title: string; detail: string }[];
  chartTitle: string;
  chartSubtitle: string;
  chartFootnote: string;
  dataBars: readonly FTLabDataBar[];
  comparisonTitle: string;
  comparisonLeftHeader: string;
  comparisonRightHeader: string;
  comparisonRows: readonly FTLabComparisonRow[];
  actions: readonly FTLabActionLink[];
  alegriaPrompt: string;
}

export const FTLAB_STATIONS: readonly FTLabStation[] = [
  {
    id: "artigos-vivos",
    index: "01",
    shortTabLabel: "Artigos Científicos Vivos",
    kicker: "Pesquisa Aplicada · Interatividade de Aprendizagem",
    title: "Artigos científicos que você experimenta na prática",
    stageSummary:
      "Transformamos estudos revisados por pares de Harvard, Yale, PNAS e Oxford em laboratórios interativos onde o leitor testa a ciência no próprio corpo e cotidiano.",
    ctaLabel: "Abrir Dossiê: Artigos Vivos",
    modalHeadline: "Do PDF estático à neuroaprendizagem manipulável",
    modalLead:
      "Em vez de deixar descobertas decisivas presas em textos técnicos de 30 páginas, o FTLab traduz artigos científicos em experiências interativas — como o Atlas Somático das Emoções (PNAS), o Estudo de 85 Anos de Harvard e o Museu de Ilusões Cognitivas — mantendo citação rigorosa e leitura acessível.",
    petal: FPT_LOGO_PETALS.cyan,
    secondaryHex: "#4EAD2B",
    heroImage: articlesObservatoryImg,
    heroImageAlt:
      "Observatório interativo de artigos científicos da Ciência da Felicidade",
    secondaryImage: articlesSomaticImg,
    secondaryImageAlt:
      "Visualização interativa de ciência somática das emoções no FTLab",
    hologramTelemetry: [
      { label: "Fontes", value: "Harvard · Yale · PNAS · Oxford" },
      { label: "Formato", value: "Simuladores + Referência DOI" },
    ],
    highlights: [
      {
        title: "Atlas Somático Interativo (PNAS 2014)",
        detail:
          "Explore onde o corpo sente alegria, ansiedade, gratidão e calma em mapas térmicos interativos com protocolo de regulação.",
      },
      {
        title: "Simulador Harvard 85 Anos",
        detail:
          "Compare como laços sociais reais protegem saúde cardiovascular e longevidade em linha do tempo manipulável.",
      },
      {
        title: "Leitura em 3 Profundidades",
        detail:
          "Alterne em 1 clique entre síntese essencial, aplicação prática em 90 segundos e fundamentação metodológica.",
      },
    ],
    chartTitle: "Engajamento e retenção: leitura passiva vs. aprendizagem ativa",
    chartSubtitle:
      "Comparativo ilustrativo inspirado em meta-análises de aprendizagem ativa (Freeman et al., PNAS; Dunlosky et al.)",
    chartFootnote:
      "Nota epistêmica: indicadores pedagógicos de referência em aprendizagem ativa; resultados reais variam por contexto e prática recorrente.",
    dataBars: [
      {
        id: "pdf",
        label: "Leitura passiva de artigo técnico",
        valuePct: 24,
        displayValue: "Baixa transferência",
        detail: "Alta carga cognitiva e distanciamento do cotidiano",
        colorHex: "#94A3B8",
      },
      {
        id: "resumo",
        label: "Resumo expositivo em vídeo",
        valuePct: 48,
        displayValue: "Compreensão inicial",
        detail: "Melhora a clareza, mas sem teste ativo da hipótese",
        colorHex: "#FEA917",
      },
      {
        id: "ftlab",
        label: "Artigo Científico Vivo (FTLab)",
        valuePct: 88,
        displayValue: "Prática + Evidência",
        detail: "Interação direta, microexperimento e memória de longo prazo",
        colorHex: "#00C2CB",
        isHighlighted: true,
      },
    ],
    comparisonTitle: "Como o FTLab reinventa o consumo de ciência",
    comparisonLeftHeader: "Artigo tradicional",
    comparisonRightHeader: "Artigo Vivo FTLab",
    comparisonRows: [
      {
        dimension: "Linguagem & Acesso",
        traditional: "Jargão acadêmico restrito a especialistas",
        ftLab: "Português claro com rigor científico e citação original",
      },
      {
        dimension: "Papel do leitor",
        traditional: "Leitura linear e passiva",
        ftLab: "Manipula variáveis, testa hipóteses e registra insights",
      },
      {
        dimension: "Aplicação no dia a dia",
        traditional: "Distante da rotina escolar ou do trabalho",
        ftLab: "Microprática guiada de 90s validada no próprio corpo",
      },
      {
        dimension: "Apoio inteligente",
        traditional: "Sem mediação personalizada",
        ftLab: "Sra. AlegrIA explica dúvidas e adapta ao seu perfil",
      },
    ],
    actions: [
      {
        label: "Explorar Artigos Científicos Vivos",
        to: "/ciencia-da-felicidade/artigos",
        emphasis: "primary",
      },
      {
        label: "Abrir Curso Yale · 10 Semanas",
        to: "/ciencia-do-bem-estar",
        emphasis: "secondary",
      },
    ],
    alegriaPrompt:
      "Quero conhecer os Artigos Científicos Vivos do FTLab (como o Atlas Somático PNAS e o Estudo de 85 anos de Harvard) e descobrir qual experimento prático combina comigo hoje.",
  },
  {
    id: "gamificacao-etica",
    index: "02",
    shortTabLabel: "Gamificação Ética · FTs",
    kicker: "Protocolo FTs · Vitrine do Bem Comum",
    title: "Gamificação aplicada à ciência do bem-estar",
    stageSummary:
      "Reconhecemos hábitos saudáveis e aprendizagem com pontos FTs em quatro destinos livres — sem rankings tóxicos, sem culpa e com autonomia protegida pela Teoria da Autodeterminação.",
    ctaLabel: "Abrir Dossiê: Gamificação Ética",
    modalHeadline: "Protocolo FTs & Vitrine do Bem Comum: jogar para florescer",
    modalLead:
      "Diferente da gamificação viciante que explora comparação e urgência, o FTLab desenhou o Protocolo de FTs (Felicidade para Todos): pontos de reconhecimento que fortalecem autonomia, vínculo e cooperação em 4 destinos horizontais — Cuidar de Mim, de Alguém, de Nós e da Sociedade.",
    petal: FPT_LOGO_PETALS.amber,
    secondaryHex: "#D71765",
    heroImage: gameFelicidadeImg,
    heroImageAlt:
      "Experiência de gamificação ética da Ciência da Felicidade em comunidade",
    secondaryImage: gamificationConstellationImg,
    secondaryImageAlt:
      "Constelação de conquistas colaborativas e hábitos de bem-estar",
    hologramTelemetry: [
      { label: "Arquitetura", value: "4 Destinos · Igual Valor Ético" },
      { label: "Base Científica", value: "Deci & Ryan · Comportamento Pró-Social" },
    ],
    highlights: [
      {
        title: "Zero Rankings de Virtude ou Culpa",
        detail:
          "Nenhum placar expõe quem 'é mais feliz' ou doou mais. Autonomia genuína protege a motivação intrínseca.",
      },
      {
        title: "Vitrine do Bem Comum (4 Destinos)",
        detail:
          "Escolha livre e igualitária entre Cuidar de Mim, Cuidar de Alguém, Cuidar de Nós e Cuidar da Sociedade.",
      },
      {
        title: "Ciclo Mensurar → Educar → Transformar → Evoluir",
        detail:
          "Separa explicitamente evidência científica, método, hipóteses em piloto e prestação de contas verificável.",
      },
    ],
    chartTitle: "Equilíbrio horizontal dos 4 Destinos da Vitrine do Bem Comum",
    chartSubtitle:
      "Os 4 caminhos possuem exatamente o mesmo peso ético — sem hierarquia moral nem desconto automático",
    chartFootnote:
      "FTs são pontos de reconhecimento educativo — não são dinheiro, nota clínica nem substituto de direitos trabalhistas.",
    dataBars: [
      {
        id: "mim",
        label: "01 · Cuidar de Mim (autocuidado, descanso e cultura)",
        valuePct: 100,
        displayValue: "Igual legitimidade",
        detail: "Sustentar a própria energia é legítimo e indispensável",
        colorHex: "#FFBD0C",
      },
      {
        id: "alguem",
        label: "02 · Cuidar de Alguém (oferta voluntária e privada)",
        valuePct: 100,
        displayValue: "Igual legitimidade",
        detail: "Fortalece laços reais com consentimento, sem exposição",
        colorHex: "#D71765",
      },
      {
        id: "nos",
        label: "03 · Cuidar de Nós (metas compartilhadas da equipe/escola)",
        valuePct: 100,
        displayValue: "Igual legitimidade",
        detail: "Saldos separados sem dupla contagem e devolução garantida",
        colorHex: "#00C2CB",
      },
      {
        id: "sociedade",
        label: "04 · Cuidar da Sociedade (causas auditadas e ODS)",
        valuePct: 100,
        displayValue: "Igual legitimidade",
        detail: "Impacto declarado apenas após entrega real verificável",
        colorHex: "#4EAD2B",
        isHighlighted: true,
      },
    ],
    comparisonTitle: "Gamificação de pressão vs. Gamificação Ética FTLab",
    comparisonLeftHeader: "Gamificação tradicional",
    comparisonRightHeader: "Protocolo FTs (FTLab)",
    comparisonRows: [
      {
        dimension: "Motivação central",
        traditional: "Competição, escassez e medo de perder streak",
        ftLab: "Autonomia, competência e pertencimento (Deci & Ryan)",
      },
      {
        dimension: "Visibilidade social",
        traditional: "Rankings públicos que geram comparação e ansiedade",
        ftLab: "Progresso pessoal privado e conquistas coletivas cooperativas",
      },
      {
        dimension: "Destino das recompensas",
        traditional: "Apenas consumo individual ou brindes genéricos",
        ftLab: "4 destinos livres: Mim, Alguém, Nós e Sociedade",
      },
      {
        dimension: "Transparência científica",
        traditional: "Promessas infladas sem validação de campo",
        ftLab: "4 camadas epistêmicas públicas + auditoria de impacto",
      },
    ],
    actions: [
      {
        label: "Abrir Protocolo Completo FTs & Governança",
        action: "open-ft-protocol",
        emphasis: "primary",
      },
      {
        label: "Experimentar no PERMA Lab",
        to: "/perma-lab",
        emphasis: "secondary",
      },
    ],
    alegriaPrompt:
      "Explique como funciona a Gamificação Ética do FTLab (Protocolo de FTs e Vitrine do Bem Comum com os 4 destinos) e como aplicar na minha escola, empresa ou comunidade.",
  },
  {
    id: "ciencia-interativa",
    index: "03",
    shortTabLabel: "Ciência Interativa · TED & Labs",
    kicker: "Proposta de Valor · Impulsionar o Conhecimento",
    title: "TEDs, formações e estudos transformados em estúdios vivos",
    stageSummary:
      "Nossa assinatura: pegar palestras científicas consagradas como os 45 TED Talks e as 7 Formações e envolvê-los em flashcards 3D, experimentos guiados, diploma digital e mentoria viva.",
    ctaLabel: "Abrir Dossiê: Ciência Interativa",
    modalHeadline: "Quando a ciência ganha ritmo, ludicidade e memória afetiva",
    modalLead:
      "Conhecimento científico só transforma a sociedade quando é prazeroso de viver. O FTLab transforma 45 TED Talks icônicos, o PERMA Lab, o currículo de Yale e o Playbook NR-1/Oxford em estúdios completos com atividades interativas, desafios de 21 dias e Diploma Digital gratuito.",
    petal: FPT_LOGO_PETALS.magenta,
    secondaryHex: "#00C2CB",
    heroImage: tedStudioImg,
    heroImageAlt:
      "Estúdio interativo de apresentações científicas e TED Talks com diploma",
    secondaryImage: permaHeroStudioImg,
    secondaryImageAlt:
      "Laboratório prático PERMA+V com ferramentas lúdicas de bem-estar",
    hologramTelemetry: [
      { label: "Acervo Vivo", value: "45 TEDs + 7 Formações + NR-1" },
      { label: "Certificação", value: "Flashcards 3D · Quiz · Diploma PDF" },
    ],
    highlights: [
      {
        title: "Estúdio TED com Diploma Digital",
        detail:
          "Assista aos 45 TEDs de ciência da felicidade com 3 flashcards 3D, 3 questões reflexivas e certificado em PDF na hora.",
      },
      {
        title: "PERMA+V Lab & Ferramentas Práticas",
        detail:
          "Respiração guiada, diário de gratidão, roda da vida, mapas mentais e desafio científico de 21 dias.",
      },
      {
        title: "7 Formações + Playbook NR-1 (Oxford)",
        detail:
          "Trilhas completas gratuitas para cidadãos, escolas (BNCC) e empresas (NR-1 com mais de 3.000 estudos revisados por Oxford).",
      },
    ],
    chartTitle: "Motor de Neuroaprendizagem FTLab em 4 camadas",
    chartSubtitle:
      "Cada conteúdo científico do ecossistema atravessa 4 etapas antes de chegar ao participante",
    chartFootnote:
      "100% gratuito para pessoas físicas, estudantes e educadores via investimento social do Instituto Felicidade para Todos.",
    dataBars: [
      {
        id: "curadoria",
        label: "01 · Curadoria Científica (Harvard, Yale, Oxford & TED)",
        valuePct: 100,
        displayValue: "Rigor verificado",
        detail: "Seleção de estudos revisados por pares e palestras seminais",
        colorHex: "#D71765",
      },
      {
        id: "design",
        label: "02 · Design Interativo (Flashcards 3D, Mapas & Jogos)",
        valuePct: 100,
        displayValue: "Ludicidade",
        detail: "Conversão da teoria em experiências táteis e visuais",
        colorHex: "#FFBD0C",
      },
      {
        id: "mentoria",
        label: "03 · Mediação da Sra. AlegrIA (Trilha no seu ritmo)",
        valuePct: 100,
        displayValue: "Personalização",
        detail: "Diálogo em linguagem humana adaptado à sua rotina real",
        colorHex: "#00C2CB",
      },
      {
        id: "diploma",
        label: "04 · Hábito Real + Diploma Digital Gratuito",
        valuePct: 100,
        displayValue: "Impacto contínuo",
        detail: "Consolidação prática e reconhecimento verificável em PDF",
        colorHex: "#4EAD2B",
        isHighlighted: true,
      },
    ],
    comparisonTitle: "Educação passiva vs. Ciência Interativa FTLab",
    comparisonLeftHeader: "Consumo isolado",
    comparisonRightHeader: "Estúdio FTLab",
    comparisonRows: [
      {
        dimension: "Vídeos e TED Talks",
        traditional: "Assistir e esquecer em 48 horas",
        ftLab: "Player integrado + 3 Flashcards 3D + Quiz + Diploma PDF",
      },
      {
        dimension: "Trilhas de formação",
        traditional: "Slides longos sem prática guiada",
        ftLab: "7 Formações com carrossel 3D, áudio-boas-vindas e desafios",
      },
      {
        dimension: "Ferramentas de hábito",
        traditional: "Teoria separada da rotina real",
        ftLab: "PERMA Lab, respiração, gratidão e protocolos de 90 segundos",
      },
      {
        dimension: "Acesso & Escala",
        traditional: "Cursos caros restritos a poucos",
        ftLab: "Ecossistema gratuito sustentado por investimento social",
      },
    ],
    actions: [
      {
        label: "Abrir Estúdio de 45 TEDs com Diploma",
        to: "/ciencia-da-felicidade/ted",
        emphasis: "primary",
      },
      {
        label: "Explorar as 7 Formações Gratuitas",
        to: "/ciencia-da-felicidade",
        emphasis: "secondary",
      },
    ],
    alegriaPrompt:
      "Quero explorar os estúdios de Ciência Interativa do FTLab (45 TEDs com Diploma, PERMA Lab e as 7 Formações Gratuitas). Por onde você recomenda que eu comece hoje?",
  },
] as const;

export const FTLAB_PROOF_STATS = [
  { value: "45", label: "TEDs em Estúdio Interativo" },
  { value: "7", label: "Formações Gratuitas" },
  { value: "4", label: "Destinos na Vitrine FTs" },
  { value: "3.000+", label: "Estudos Oxford · NR-1" },
] as const;
