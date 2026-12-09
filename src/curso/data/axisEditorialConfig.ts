import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Compass,
  Feather,
  FlaskConical,
  Gamepad2,
  Globe,
  GraduationCap,
  Layers,
  Leaf,
  ListChecks,
  Scale,
  Sparkles,
  Swords,
  Target,
  TrendingUp,
  Video,
  Wrench,
} from "lucide-react";

import heroEixo1 from "@/assets/images/hero_eixo1_florescimento_1795344066994.jpg";
import heroEixo2 from "@/assets/images/hero_eixo2_sustentabilidade_1795344067375.jpg";
import heroEixo3 from "@/assets/images/hero_eixo3_progresso_flow_1795344067332.jpg";
import heroEixo4 from "@/assets/images/hero_eixo4_educacao_positiva_1795344068801.jpg";
import heroEixo5 from "@/assets/images/hero_eixo5_direito_constitucional_1795344067299.jpg";
import heroEixo6 from "@/assets/images/hero_eixo6_bem_estar_trabalho_1795344066954.jpg";
import heroEixo7 from "@/assets/images/hero_eixo7_whr_2025_1795344066884.jpg";

export interface VerifiedStatCard {
  stat: string;
  label: string;
  source: string;
  context: string;
}

export interface PedagogicalDynamicSpec {
  id: string;
  name: string;
  points: number;
  duration: string;
  description: string;
  cycle: "compreender" | "consolidar" | "aplicar" | "criar";
  icon: LucideIcon;
}

export interface PedagogicalCycleMeta {
  id: "compreender" | "consolidar" | "aplicar" | "criar";
  index: string;
  title: string;
  subtitle: string;
  accentHex: string;
  accentDarkHex: string;
  headerTextClass: string;
  surfaceTintClass: string;
  iconTileClass: string;
  activeButtonClass: string;
  activeBorderClass: string;
  dotBgClass: string;
}

export interface AxisEditorialConfig {
  number: number;
  kicker: string;
  headlinePrimary: string;
  headlineAccent: string;
  tagline: string;
  heroImage: string;
  heroImageAlt: string;
  /** High-contrast accent used for buttons & focus indicators (WCAG AA+ on white or dark) */
  accentHex: string;
  accentLightHex: string;
  /** Subtle surface tint used on editorial strips */
  tintClass: string;
  badgeClass: string;
  icon: LucideIcon;
  evidenceSectionTitle: string;
  evidenceSectionSubtitle: string;
  verifiedStats: VerifiedStatCard[];
  finalCtaTitle: string;
  finalCtaDescription: string;
  finalCtaButtonLabel: string;
}

export const PEDAGOGICAL_CYCLES: PedagogicalCycleMeta[] = [
  {
    id: "compreender",
    index: "01",
    title: "Compreender",
    subtitle: "Fundamentação científica, curadoria audiovisual e diálogo socrático",
    accentHex: "#0F766E",
    accentDarkHex: "#2DD4BF",
    headerTextClass: "text-teal-800 dark:text-teal-300",
    surfaceTintClass: "bg-teal-50/70 dark:bg-teal-950/25 border-teal-200/70 dark:border-teal-800/40",
    iconTileClass: "bg-teal-100/90 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300",
    activeButtonClass: "bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950",
    activeBorderClass: "border-teal-700 dark:border-teal-400",
    dotBgClass: "bg-teal-600 dark:bg-teal-400",
  },
  {
    id: "consolidar",
    index: "02",
    title: "Consolidar",
    subtitle: "Recuperação ativa e repetição espaçada para memória de longo prazo",
    accentHex: "#4338CA",
    accentDarkHex: "#818CF8",
    headerTextClass: "text-indigo-800 dark:text-indigo-300",
    surfaceTintClass: "bg-indigo-50/70 dark:bg-indigo-950/25 border-indigo-200/70 dark:border-indigo-800/40",
    iconTileClass: "bg-indigo-100/90 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300",
    activeButtonClass: "bg-indigo-700 text-white dark:bg-indigo-400 dark:text-slate-950",
    activeBorderClass: "border-indigo-700 dark:border-indigo-400",
    dotBgClass: "bg-indigo-600 dark:bg-indigo-400",
  },
  {
    id: "aplicar",
    index: "03",
    title: "Aplicar",
    subtitle: "Simulação de dilemas reais e argumentação baseada em evidências",
    accentHex: "#B45309",
    accentDarkHex: "#F59E0B",
    headerTextClass: "text-amber-800 dark:text-amber-300",
    surfaceTintClass: "bg-amber-50/70 dark:bg-amber-950/25 border-amber-200/70 dark:border-amber-800/40",
    iconTileClass: "bg-amber-100/90 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300",
    activeButtonClass: "bg-amber-700 text-white dark:bg-amber-400 dark:text-slate-950",
    activeBorderClass: "border-amber-700 dark:border-amber-400",
    dotBgClass: "bg-amber-600 dark:bg-amber-400",
  },
  {
    id: "criar",
    index: "04",
    title: "Criar & Transferir",
    subtitle: "Síntese criativa, co-design institucional e plano de implementação",
    accentHex: "#BE185D",
    accentDarkHex: "#F472B6",
    headerTextClass: "text-rose-800 dark:text-rose-300",
    surfaceTintClass: "bg-rose-50/70 dark:bg-rose-950/25 border-rose-200/70 dark:border-rose-800/40",
    iconTileClass: "bg-rose-100/90 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300",
    activeButtonClass: "bg-rose-700 text-white dark:bg-rose-400 dark:text-slate-950",
    activeBorderClass: "border-rose-700 dark:border-rose-400",
    dotBgClass: "bg-rose-600 dark:bg-rose-400",
  },
];

export const PEDAGOGICAL_DYNAMICS: PedagogicalDynamicSpec[] = [
  {
    id: "chatbot_ia",
    name: "Tutoria AlegrIA",
    points: 50,
    duration: "5 min",
    description: "Diálogo socrático guiado com citações verificadas do módulo",
    cycle: "compreender",
    icon: Bot,
  },
  {
    id: "evidence_explorer",
    name: "Explorador de Evidências",
    points: 45,
    duration: "4 min",
    description: "Artigos revisados por pares, amostras e limites metodológicos",
    cycle: "compreender",
    icon: FlaskConical,
  },
  {
    id: "videolab",
    name: "VideoLab Curado",
    points: 80,
    duration: "10 min",
    description: "Palestras de referência dos pesquisadores originais com roteiro crítico",
    cycle: "compreender",
    icon: Video,
  },
  {
    id: "adaptive_quiz",
    name: "Quiz Adaptativo",
    points: 100,
    duration: "5 min",
    description: "Questões em 3 níveis de profundidade com feedback científico imediato",
    cycle: "consolidar",
    icon: Target,
  },
  {
    id: "flashcards",
    name: "Flashcards Ativos",
    points: 40,
    duration: "4 min",
    description: "Cartões de evocação ativa para fixação de métodos, dimensões do bem-estar e autores",
    cycle: "consolidar",
    icon: Layers,
  },
  {
    id: "decision_simulator",
    name: "Simulador de Decisões",
    points: 110,
    duration: "6 min",
    description: "Estudos de caso com impacto mensurado no perfil PERMA+V",
    cycle: "aplicar",
    icon: Gamepad2,
  },
  {
    id: "debate_arena",
    name: "Arena de Debate",
    points: 130,
    duration: "6 min",
    description: "Contraponto estruturado entre escolas científicas e síntese crítica",
    cycle: "aplicar",
    icon: Swords,
  },
  {
    id: "pedagogical_poetry",
    name: "Poesia Pedagógica",
    points: 90,
    duration: "4 min",
    description: "Síntese afetiva e reflexão guiada para consolidação emocional",
    cycle: "criar",
    icon: Feather,
  },
  {
    id: "codesign_studio",
    name: "Estúdio de Co-Design",
    points: 150,
    duration: "8 min",
    description: "Prototipagem de intervenções aplicáveis em escola, equipe ou vida",
    cycle: "criar",
    icon: Wrench,
  },
  {
    id: "implementation_trail",
    name: "Trilha de Implementação",
    points: 120,
    duration: "7 min",
    description: "Plano prático de transferência com metas verificáveis e dossiê PDF",
    cycle: "criar",
    icon: ListChecks,
  },
];

export const AXIS_EDITORIAL_CONFIG: Record<number, AxisEditorialConfig> = {
  1: {
    number: 1,
    kicker: "EIXO 01 · FUNDAMENTOS CIENTÍFICOS",
    headlinePrimary: "A Ciência da Felicidade como",
    headlineAccent: "Florescimento Humano",
    tagline:
      "Da Eudaimonia aristotélica à Psicologia Positiva empírica: método PERMA+V, SPIRE, Broaden-and-Build e o modelo de Florescimento Humano de Harvard.",
    heroImage: heroEixo1,
    heroImageAlt: "Biblioteca universitária contemporânea iluminada em luz dourada de estúdio cinematográfico",
    accentHex: "#B45309",
    accentLightHex: "#F59E0B",
    tintClass: "bg-amber-50/70 dark:bg-amber-950/20",
    badgeClass: "text-amber-800 dark:text-amber-300",
    icon: Sparkles,
    evidenceSectionTitle: "Evidências que estruturam o florescimento",
    evidenceSectionSubtitle: "Marcos empíricos revisados por pares — sem neuromitos e com rigor metodológico.",
    verifiedStats: [
      {
        stat: "85+ anos",
        label: "Estudo Longitudinal de Harvard",
        source: "Waldinger & Schulz (2023)",
        context: "Relacionamentos de qualidade como principal preditor de saúde e bem-estar",
      },
      {
        stat: "24 forças",
        label: "Classificação VIA Universal",
        source: "Peterson & Seligman (2004)",
        context: "24 forças de caráter organizadas em 6 virtudes transculturais",
      },
      {
        stat: "6 domínios",
        label: "Florescimento Humano",
        source: "VanderWeele (2017, PNAS)",
        context: "Felicidade, saúde, sentido, caráter, relações e estabilidade financeira",
      },
      {
        stat: "8 semanas",
        label: "Neuroplasticidade Contemplativa",
        source: "Davidson et al. (2003)",
        context: "Alterações mensuráveis em regulação emocional e atividade pré-frontal",
      },
      {
        stat: "5:1",
        label: "Proporção Relacional Estável",
        source: "Gottman (1994)",
        context: "Interações positivas por negativa em vínculos interpessoais resilientes",
      },
    ],
    finalCtaTitle: "Pronto para dominar os fundamentos do florescimento?",
    finalCtaDescription:
      "A AlegrIA orienta você pelos 5 módulos do Eixo 1 com 10 dinâmicas ativas, fontes revisadas por pares e diagnóstico PERMA+V.",
    finalCtaButtonLabel: "Iniciar Eixo 1 agora",
  },
  2: {
    number: 2,
    kicker: "EIXO 02 · SUSTENTABILIDADE & BIOFILIA",
    headlinePrimary: "Felicidade como Vetor do",
    headlineAccent: "Desenvolvimento Sustentável",
    tagline:
      "Conexões empíricas entre os 17 ODS da ONU, prescrição verde de 120 min/semana, urbanismo baseado em evidências e métricas Além do PIB.",
    heroImage: heroEixo2,
    heroImageAlt: "Conservatório biofílico arquitetônico com luz natural dourada e jardins verticais",
    accentHex: "#047857",
    accentLightHex: "#34D399",
    tintClass: "bg-emerald-50/70 dark:bg-emerald-950/20",
    badgeClass: "text-emerald-800 dark:text-emerald-300",
    icon: Leaf,
    evidenceSectionTitle: "Bem-estar humano e saúde planetária",
    evidenceSectionSubtitle: "Dados de neurociência ambiental, saúde pública e desenvolvimento sustentável.",
    verifiedStats: [
      {
        stat: "120 min",
        label: "Dose Semanal em Natureza",
        source: "White et al. (2019, Sci. Rep.)",
        context: "n = 19.806 adultos: limiar semanal para maior saúde e bem-estar",
      },
      {
        stat: "-12%",
        label: "Mortalidade em Áreas Verdes",
        source: "Gascon et al. (2016, ISGlobal)",
        context: "Menor mortalidade por todas as causas perto de espaços naturais",
      },
      {
        stat: "9 domínios",
        label: "Felicidade Interna Bruta",
        source: "CBS Butão / Ura et al.",
        context: "Métrica multidimensional integrando ecologia, tempo e governança",
      },
      {
        stat: "75%",
        label: "Eco-Ansiedade Juvenil",
        source: "Hickman et al. (2021, Lancet)",
        context: "10.000 jovens (16–25 anos) em 10 países preocupados com o futuro",
      },
      {
        stat: "Top 20",
        label: "Felicidade & Índice ODS",
        source: "WHR & SDSN (2024)",
        context: "Países líderes em bem-estar alinham-se aos melhores índices ODS",
      },
    ],
    finalCtaTitle: "Pronto para conectar bem-estar e sustentabilidade?",
    finalCtaDescription:
      "Explore os 5 módulos do Eixo 2 com a AlegrIA, crie sua Prescrição Verde semanal e projete indicadores Além do PIB.",
    finalCtaButtonLabel: "Iniciar Eixo 2 agora",
  },
  3: {
    number: 3,
    kicker: "EIXO 03 · ECONOMIA, FLOW & INOVAÇÃO",
    headlinePrimary: "Ciência da Felicidade e",
    headlineAccent: "Progresso Socioeconômico",
    tagline:
      "Evidências de campo sobre produtividade e bem-estar, estado de Flow, Capital Psicológico (HERO), Segurança Psicológica e Economia da Felicidade.",
    heroImage: heroEixo3,
    heroImageAlt: "Estúdio contemporâneo de inovação com iluminação lateral cinematográfica e foco profundo",
    accentHex: "#1D4ED8",
    accentLightHex: "#60A5FA",
    tintClass: "bg-blue-50/70 dark:bg-blue-950/20",
    badgeClass: "text-blue-800 dark:text-blue-300",
    icon: TrendingUp,
    evidenceSectionTitle: "Impacto econômico verificado em campo",
    evidenceSectionSubtitle: "Estudos longitudinais, meta-análises e macroeconomia do bem-estar com fontes primárias.",
    verifiedStats: [
      {
        stat: "+13%",
        label: "Produtividade em Campo",
        source: "Bellet, De Neve & Ward (2024)",
        context: "Management Science (Oxford/BT): vendas maiores em semanas mais felizes",
      },
      {
        stat: "4:1",
        label: "ROI em Saúde Mental",
        source: "Chisholm et al. (2016, Lancet)",
        context: "Estudo OMS em 36 países: US$ 4 de retorno por US$ 1 investido",
      },
      {
        stat: "r = 0,49",
        label: "Aprendizado em Equipes",
        source: "Frazier et al. (2017, JAP)",
        context: "Meta-análise: correlação entre segurança psicológica e aprendizado",
      },
      {
        stat: "r = 0,26",
        label: "PsyCap & Performance",
        source: "Avey et al. (2011, HRDQ)",
        context: "Meta-análise de 51 estudos confirmando impacto positivo do HERO",
      },
      {
        stat: "US$ 8,8T",
        label: "Custo do Desengajamento",
        source: "Gallup (2023)",
        context: "Estimativa global equivalente a 9% do PIB mundial em baixa adesão",
      },
    ],
    finalCtaTitle: "Pronto para unir florescimento e alta performance?",
    finalCtaDescription:
      "Aprofunde-se nos 5 módulos do Eixo 3 com a AlegrIA: diagnostique seu PsyCap (HERO), desenhe rituais de Flow e simule decisões estratégicas.",
    finalCtaButtonLabel: "Iniciar Eixo 3 agora",
  },
  4: {
    number: 4,
    kicker: "EIXO 04 · EDUCAÇÃO POSITIVA & SEL",
    headlinePrimary: "Educação para a",
    headlineAccent: "Felicidade",
    tagline:
      "Integração da Ciência da Felicidade nos sistemas educacionais — do modelo Geelong Grammar e competências CASEL ao MindUP, Forças VIA e Mentalidade de Crescimento.",
    heroImage: heroEixo4,
    heroImageAlt: "Seminário universitário contemporâneo em luz dourada de estúdio com diálogo socrático",
    accentHex: "#6D28D9",
    accentLightHex: "#C4B5FD",
    tintClass: "bg-violet-50/70 dark:bg-violet-950/20",
    badgeClass: "text-violet-800 dark:text-violet-300",
    icon: GraduationCap,
    evidenceSectionTitle: "O impacto empírico da Educação Positiva",
    evidenceSectionSubtitle: "Duas décadas de meta-análises internacionais sobre aprendizagem socioemocional e caráter.",
    verifiedStats: [
      {
        stat: "+11 pts",
        label: "Ganho Acadêmico (Percentil)",
        source: "Durlak et al. (2011, Child Dev.)",
        context: "Meta-análise de 213 programas SEL com 270.034 estudantes",
      },
      {
        stat: "575K",
        label: "Estudantes em 53 Países",
        source: "Cipriano et al. (2023, Child Dev.)",
        context: "Atualização de 424 estudos confirmando ganhos acadêmicos e de clima",
      },
      {
        stat: "+15%",
        label: "Desempenho em Matemática",
        source: "Schonert-Reichl et al. (2015)",
        context: "RCT do programa MindUP + 24% em comportamentos pró-sociais",
      },
      {
        stat: "7–10%",
        label: "Retorno Social Anual",
        source: "Heckman (2006, Science)",
        context: "ROI anual estimado de investimentos estruturados na primeira infância",
      },
      {
        stat: "+12%",
        label: "Satisfação com a Vida",
        source: "Proctor et al. (2011)",
        context: "Programa Strengths Gym aplicando as 24 Forças VIA no currículo",
      },
    ],
    finalCtaTitle: "Pronto para transformar a educação com evidências?",
    finalCtaDescription:
      "A AlegrIA guia sua jornada pelos 5 módulos do Eixo 4: Educação Positiva (GGS), CASEL, MindUP, Forças VIA e Growth Mindset com 10 dinâmicas ativas.",
    finalCtaButtonLabel: "Iniciar Eixo 4 agora",
  },
  5: {
    number: 5,
    kicker: "EIXO 05 · DIREITOS HUMANOS & POLÍTICAS PÚBLICAS",
    headlinePrimary: "Felicidade como Direito",
    headlineAccent: "Constitucional e Humano",
    tagline:
      "Da Declaração de 1776 e Constituição do Butão à Abordagem das Capacidades (Sen & Nussbaum), boa governança e orçamentos públicos de bem-estar.",
    heroImage: heroEixo5,
    heroImageAlt: "Pavilhão cívico e átrio luminoso com colunas em pedra travertino sob luz diagonal de estúdio",
    accentHex: "#B91C1C",
    accentLightHex: "#FCA5A5",
    tintClass: "bg-rose-50/70 dark:bg-rose-950/20",
    badgeClass: "text-rose-800 dark:text-rose-300",
    icon: Scale,
    evidenceSectionTitle: "Dignidade, governança e capacidades humanas",
    evidenceSectionSubtitle: "Evidências jurídicas, econômicas e institucionais sobre o papel do Estado no bem-estar.",
    verifiedStats: [
      {
        stat: "10 cap.",
        label: "Capacidades Centrais",
        source: "Nussbaum (2011) & Sen (1999)",
        context: "Liberdades substantivas mínimas para uma vida humana digna",
      },
      {
        stat: "r = 0,75",
        label: "Boa Governança & Felicidade",
        source: "Ott (2010, J. Happiness Stud.)",
        context: "Qualidade institucional fortemente associada à satisfação nacional",
      },
      {
        stat: "2019",
        label: "Wellbeing Budget Pionero",
        source: "New Zealand Treasury (2019)",
        context: "Primeiro orçamento nacional estruturado em torno de indicadores de bem-estar",
      },
      {
        stat: "Res. 65/309",
        label: "Marco Oficial da ONU",
        source: "Assembleia Geral ONU (2011)",
        context: "Reconhecimento global da felicidade como objetivo de políticas públicas",
      },
      {
        stat: "1776",
        label: "Precedente Constitucional",
        source: "Declaração de Independência",
        context: "A busca da felicidade consagrada junto à vida e à liberdade",
      },
    ],
    finalCtaTitle: "Pronto para investigar a felicidade como direito público?",
    finalCtaDescription:
      "Debata políticas públicas, audite a Abordagem das Capacidades e co-desenhe indicadores cívicos com a mentoria da AlegrIA.",
    finalCtaButtonLabel: "Iniciar Eixo 5 agora",
  },
  6: {
    number: 6,
    kicker: "EIXO 06 · TRABALHO & CULTURA ORGANIZACIONAL",
    headlinePrimary: "Felicidade no Trabalho e",
    headlineAccent: "Bem-Estar Organizacional",
    tagline:
      "Prevenção sistêmica do burnout (CID-11 e modelo JD-R), segurança psicológica de Edmondson, engajamento UWES, PsyCap e cultura organizacional positiva.",
    heroImage: heroEixo6,
    heroImageAlt: "Lounge corporativo contemporâneo em madeira natural com líderes em conversa empática sob luz dourada",
    accentHex: "#0F766E",
    accentLightHex: "#5EEAD4",
    tintClass: "bg-teal-50/70 dark:bg-teal-950/20",
    badgeClass: "text-teal-800 dark:text-teal-300",
    icon: Briefcase,
    evidenceSectionTitle: "Ciência organizacional contra o esgotamento",
    evidenceSectionSubtitle: "Evidências robustas para lideranças, equipes de RH e desenho saudável do trabalho.",
    verifiedStats: [
      {
        stat: "CID-11",
        label: "Burnout como Fenômeno Ocupacional",
        source: "OMS (2019) · Maslach & Leiter",
        context: "Sintoma de desequilíbrio sistêmico entre demandas e recursos (JD-R)",
      },
      {
        stat: "+13%",
        label: "Vendas em Semanas Mais Felizes",
        source: "Bellet, De Neve & Ward (2024)",
        context: "Management Science: efeito causal observado em ambiente corporativo real",
      },
      {
        stat: "+23%",
        label: "Lucratividade com Engajamento",
        source: "Gallup (2023)",
        context: "Equipes no quartil superior de engajamento vs. quartil inferior",
      },
      {
        stat: "-39%",
        label: "Estresse na Semana de 4 Dias",
        source: "Autonomy UK Trial (2023)",
        context: "Piloto com 61 empresas britânicas mantendo receita estável",
      },
      {
        stat: "Fator #1",
        label: "Segurança Psicológica",
        source: "Edmondson (1999/2019) · Google",
        context: "Principal preditor de aprendizado e eficácia em 180+ equipes",
      },
    ],
    finalCtaTitle: "Pronto para redesenhar a cultura de trabalho?",
    finalCtaDescription:
      "Aplique o modelo JD-R, audite segurança psicológica e construa planos organizacionais de 90 dias com suporte contínuo da AlegrIA.",
    finalCtaButtonLabel: "Iniciar Eixo 6 agora",
  },
  7: {
    number: 7,
    kicker: "EIXO 07 · RELATÓRIO MUNDIAL DA FELICIDADE (2012–2026)",
    headlinePrimary: "World Happiness Report (2012–2026):",
    headlineAccent: "Cuidado, Partilha e Conexão",
    tagline:
      "Observatório auditado das 14 edições oficiais de Oxford: rankings globais, benevolência, refeições compartilhadas, amizade na era digital e futuro Além do PIB.",
    heroImage: heroEixo7,
    heroImageAlt: "Mesa comunitária contemporânea ao entardecer com pessoas de várias gerações compartilhando refeição sob luz cinematográfica",
    accentHex: "#C2410C",
    accentLightHex: "#FDBA74",
    tintClass: "bg-orange-50/70 dark:bg-orange-950/20",
    badgeClass: "text-orange-800 dark:text-orange-300",
    icon: Globe,
    evidenceSectionTitle: "Achados auditados da série WHR (2012–2026)",
    evidenceSectionSubtitle: "Indicadores oficiais das 14 edições do Wellbeing Research Centre (Oxford) e estudos longitudinais complementares.",
    verifiedStats: [
      {
        stat: "9 anos #1",
        label: "Finlândia (2018–2026)",
        source: "Helliwell et al. (WHR 2018–2026)",
        context: "Escala de Cantril (0–10) sustentada por confiança social e suporte mútuo",
      },
      {
        stat: "14 edições",
        label: "Série Oficial 2012–2026",
        source: "Gallup World Poll / Oxford",
        context: "6 fatores estruturais explicam cerca de 75% da variação entre 147 países",
      },
      {
        stat: "Brasil #32",
        label: "Recuperação Pós-Pandemia",
        source: "WHR 2023–2026 (Oxford)",
        context: "Avanço consistente de #49 (2023) → #44 (2024) → #36 (2025) → #32 (2026)",
      },
      {
        stat: "85+ anos",
        label: "Conexão & Longevidade",
        source: "Waldinger & Schulz (Harvard)",
        context: "Qualidade dos vínculos aos 50 anos prediz saúde aos 80 melhor que colesterol",
      },
      {
        stat: "15 cig./dia",
        label: "Risco da Solidão Crônica",
        source: "Holt-Lunstad et al. (2015)",
        context: "Isolamento social persistente equivale a risco severo de mortalidade",
      },
    ],
    finalCtaTitle: "Pronto para dominar os dados globais do WHR?",
    finalCtaDescription:
      "Explore as 14 edições oficiais com a AlegrIA, simule cenários na Escala de Cantril e elabore indicadores locais Além do PIB.",
    finalCtaButtonLabel: "Iniciar Eixo 7 agora",
  },
};

export function getAxisEditorialConfig(axisNumber: number): AxisEditorialConfig {
  return AXIS_EDITORIAL_CONFIG[axisNumber] || AXIS_EDITORIAL_CONFIG[1];
}

export function getAxisIcon(axisNumber: number): LucideIcon {
  const icons: Record<number, LucideIcon> = {
    1: Sparkles,
    2: Leaf,
    3: TrendingUp,
    4: GraduationCap,
    5: Scale,
    6: Building2,
    7: Globe,
  };
  return icons[axisNumber] || Compass;
}

export { BookOpen };
