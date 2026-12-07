import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Award,
  BarChart3,
  Blocks,
  Bot,
  Brain,
  CalendarDays,
  Compass,
  Drama,
  Eye,
  FlaskConical,
  Gamepad2,
  Layers,
  Network,
  NotebookPen,
  Puzzle,
  Rocket,
  Scale,
  Sparkles,
  Swords,
  Target,
  Wind,
  Zap,
} from "lucide-react";

import type { CinemaDeckId } from "@/lib/wellbeing-science/moduleCinemaStoryboards";
import module01Hero from "@/assets/images/mod1_welcome_estudioclaro_1796506643857.jpg";
import module02Hero from "@/assets/images/module_02_expectativas_hero_1795349167561.jpg";
import module03Hero from "@/assets/images/module_03_rewirements_hero_1795349167289.jpg";
import module04Hero from "@/assets/images/module_04_hacks_hero_1795349167960.jpg";
import module05Hero from "@/assets/images/module_05_habitos_hero_1795349167637.jpg";

export type LearningPhaseId = "all" | "compreender" | "treinar" | "praticar" | "criar";

export interface ModuleEditorialConfig {
  id: string;
  numberLabel: string;
  kicker: string;
  headlinePrimary: string;
  headlineAccent: string;
  heroImage: string;
  heroImageAlt: string;
  heroObjectPosition: string;
  fallbackGradient: string;
  solarSurfaceClass: string;
  solarGlowHex: string;
  welcomeDeckId?: CinemaDeckId;
  accentHex: string;
  accentLightHex: string;
  badgeClass: string;
  icon: LucideIcon;
  finalCtaTitle: string;
  finalCtaDescription: string;
  alegriaPrompt: string;
}

export const MODULE_EDITORIAL_CONFIGS: Record<string, ModuleEditorialConfig> = {
  mentiras: {
    id: "mentiras",
    numberLabel: "01",
    kicker: "Módulo 01 · Semana 1 · Desvendando o Miswanting",
    headlinePrimary: "As Grandes Mentiras",
    headlineAccent: "Sobre Ser Feliz",
    heroImage: module01Hero,
    heroImageAlt:
      "Jovem universitária brasileira em iluminação cinematográfica de estúdio observando além de ilusões de status rumo à clareza emocional",
    heroObjectPosition: "object-[72%_28%]",
    fallbackGradient: "from-[#1A130E] via-[#131926] to-[#0B101B]",
    solarSurfaceClass:
      "bg-gradient-to-br from-white via-[#FFFDF7] to-[#FFF4E8] dark:from-[#121A2C] dark:via-[#152036] dark:to-[#1B1D2C]",
    solarGlowHex: "#FEA917",
    welcomeDeckId: "mod1-welcome",
    accentHex: "#C2410C",
    accentLightHex: "#FDBA74",
    badgeClass: "text-[#C2410C] dark:text-[#FDBA74]",
    icon: Eye,
    finalCtaTitle: "Pronto para desmontar seus próprios vieses?",
    finalCtaDescription:
      "Converse com a AlegrIA sobre qual das 6 falsas crenças mais influencia suas decisões hoje — ou avance para o Módulo 2.",
    alegriaPrompt:
      "Resuma as 6 falsas crenças sobre felicidade do Módulo 1 e me ajude a identificar qual delas mais aparece na minha rotina.",
  },
  expectativas: {
    id: "expectativas",
    numberLabel: "02",
    kicker: "Módulo 02 · Semana 2 · Vieses Cognitivos e Adaptação",
    headlinePrimary: "O Bug das",
    headlineAccent: "Expectativas",
    heroImage: module02Hero,
    heroImageAlt:
      "Prismas ópticos de cristal e balança minimalista em pedra ardósia sob iluminação cinematográfica azul cobalto simbolizando pontos de referência",
    heroObjectPosition: "object-[70%_center]",
    fallbackGradient: "from-[#0D1829] via-[#11192B] to-[#0B101B]",
    solarSurfaceClass:
      "bg-gradient-to-br from-white via-[#F9FDFF] to-[#EBF9FA] dark:from-[#121A2C] dark:via-[#142236] dark:to-[#112630]",
    solarGlowHex: "#00C2CB",
    accentHex: "#0B6E75",
    accentLightHex: "#5EEAD4",
    badgeClass: "text-[#0B6E75] dark:text-[#5EEAD4]",
    icon: Scale,
    finalCtaTitle: "Identifique sua esteira hedônica em ação",
    finalCtaDescription:
      "Use a AlegrIA para mapear comparações sociais invisíveis e treinar o reset de pontos de referência no dia a dia.",
    alegriaPrompt:
      "Explique de forma prática as 4 características irritantes da mente do Módulo 2 e me dê 1 exercício rápido para reduzir comparação social.",
  },
  rewirements: {
    id: "rewirements",
    numberLabel: "03",
    kicker: "Módulo 03 · Semana 3 · Evidências Comportamentais",
    headlinePrimary: "O Que Realmente Funciona",
    headlineAccent: "(De Verdade!)",
    heroImage: module03Hero,
    heroImageAlt:
      "Dois jovens brasileiros conversando com autenticidade e alegria em mesa de madeira iluminada por luz natural e plantas biofílicas",
    heroObjectPosition: "object-[68%_28%]",
    fallbackGradient: "from-[#0C1D17] via-[#111B24] to-[#0B101B]",
    solarSurfaceClass:
      "bg-gradient-to-br from-white via-[#FAFFF9] to-[#EDFBF2] dark:from-[#121A2C] dark:via-[#13242B] dark:to-[#112722]",
    solarGlowHex: "#4EAD2B",
    accentHex: "#047857",
    accentLightHex: "#6EE7B7",
    badgeClass: "text-[#047857] dark:text-[#6EE7B7]",
    icon: Zap,
    finalCtaTitle: "Transforme os 6 Rewirements em prática real",
    finalCtaDescription:
      "Monte com a AlegrIA um plano leve de 5 minutos por dia combinando conexão social, gentileza, gratidão e sono.",
    alegriaPrompt:
      "Compare os 6 Rewirements do Módulo 3 e sugira por qual deles devo começar esta semana considerando minha rotina.",
  },
  hacks: {
    id: "hacks",
    numberLabel: "04",
    kicker: "Módulo 04 · Semana 4 · Protegendo o Bem-Estar",
    headlinePrimary: "Hackeando o Cérebro",
    headlineAccent: "para Sentir-se Melhor",
    heroImage: module04Hero,
    heroImageAlt:
      "Jovem em pausa consciente saboreando chá quente diante de janela banhada pela luz da manhã em composição cinematográfica serena",
    heroObjectPosition: "object-[65%_25%]",
    fallbackGradient: "from-[#0B1F22] via-[#101C26] to-[#0B101B]",
    solarSurfaceClass:
      "bg-gradient-to-br from-white via-[#FFFBFD] to-[#FDF1F7] dark:from-[#121A2C] dark:via-[#1C1A30] dark:to-[#24182A]",
    solarGlowHex: "#D71765",
    accentHex: "#BE185D",
    accentLightHex: "#F9A8D4",
    badgeClass: "text-[#BE185D] dark:text-[#F9A8D4]",
    icon: Brain,
    finalCtaTitle: "Desacelere a adaptação hedônica ainda hoje",
    finalCtaDescription:
      "Experimente uma prática guiada de Savoring ou visualização negativa com a AlegrIA para restaurar o valor do presente.",
    alegriaPrompt:
      "Me guie em uma micro-prática de 60 segundos de Savoring ou reset de pontos de referência baseada no Módulo 4.",
  },
  habitos: {
    id: "habitos",
    numberLabel: "05",
    kicker: "Módulo 05 · Semana 5 · Arquitetura de Hábitos & WOOP",
    headlinePrimary: "Virando o Jogo",
    headlineAccent: "da Vida Real",
    heroImage: module05Hero,
    heroImageAlt:
      "Mesa arquitetônica organizada com caderno de linho aberto, caneta de latão e relógio analógico sob luz solar matinal simbolizando design de hábitos",
    heroObjectPosition: "object-[68%_center]",
    fallbackGradient: "from-[#1B1228] via-[#131728] to-[#0B101B]",
    solarSurfaceClass:
      "bg-gradient-to-br from-white via-[#FCFAFF] to-[#F3EEFF] dark:from-[#121A2C] dark:via-[#1A1A36] dark:to-[#1F1733]",
    solarGlowHex: "#FFBD0C",
    accentHex: "#5B21B6",
    accentLightHex: "#C4B5FD",
    badgeClass: "text-[#5B21B6] dark:text-[#C4B5FD]",
    icon: Rocket,
    finalCtaTitle: "Construa seu plano WOOP de bem-estar duradouro",
    finalCtaDescription:
      "Desenhe sua intenção SE-ENTÃO com a AlegrIA ou avance para a formação completa nos 7 Eixos do Curso Ciência da Felicidade.",
    alegriaPrompt:
      "Me ajude a montar um plano WOOP completo (Wish, Outcome, Obstacle, Plan) com intenção SE-ENTÃO usando o Módulo 5.",
  },
};

export function getModuleEditorialConfig(id: string): ModuleEditorialConfig {
  return MODULE_EDITORIAL_CONFIGS[id] ?? MODULE_EDITORIAL_CONFIGS.mentiras;
}

export interface ModuleActivityPhase {
  id: LearningPhaseId;
  label: string;
}

export const MODULE_ACTIVITY_PHASES: ModuleActivityPhase[] = [
  { id: "all", label: "Todas" },
  { id: "compreender", label: "Compreender" },
  { id: "treinar", label: "Treinar" },
  { id: "praticar", label: "Praticar" },
  { id: "criar", label: "Criar" },
];

export interface ModuleActivityMeta {
  key: string;
  Icon: LucideIcon;
  title: string;
  path: string;
  phase: Exclude<LearningPhaseId, "all">;
  phaseLabel: string;
  desc: string;
}

export const MODULE_ACTIVITIES_CATALOG: ModuleActivityMeta[] = [
  {
    key: "alegria",
    Icon: Bot,
    title: "AlegrIA",
    path: "/alegria",
    phase: "compreender",
    phaseLabel: "Compreender",
    desc: "Tutoria socrática personalizada com base científica",
  },
  {
    key: "evidence",
    Icon: BarChart3,
    title: "Evidence Explorer",
    path: "/evidence",
    phase: "compreender",
    phaseLabel: "Compreender",
    desc: "Biblioteca de estudos revisados por pares",
  },
  {
    key: "artigos_interativos",
    Icon: Sparkles,
    title: "Artigos Animados",
    path: "/artigos-interativos",
    phase: "compreender",
    phaseLabel: "Compreender",
    desc: "Simulações neurocientíficas e sociais com verificação ativa",
  },
  {
    key: "perma_studio",
    Icon: Compass,
    title: "Estúdio PERMA+V",
    path: "/perma",
    phase: "praticar",
    phaseLabel: "Praticar",
    desc: "18 micro-práticas nos 6 pilares + radar longitudinal",
  },
  {
    key: "academia_felicidade",
    Icon: Award,
    title: "Academia da Felicidade",
    path: "/academia-felicidade",
    phase: "criar",
    phaseLabel: "Criar",
    desc: "Laboratórios interativos, missões éticas e passaporte",
  },
  {
    key: "mindmap",
    Icon: Network,
    title: "Mapa Mental",
    path: "/mindmap",
    phase: "compreender",
    phaseLabel: "Compreender",
    desc: "Conexões conceituais visuais do módulo",
  },
  {
    key: "hypothesis",
    Icon: FlaskConical,
    title: "Lab de Hipóteses",
    path: "/hypothesis",
    phase: "compreender",
    phaseLabel: "Compreender",
    desc: "Teste previsões sobre bem-estar na prática",
  },
  {
    key: "quiz",
    Icon: Target,
    title: "Quiz Adaptativo",
    path: "/quiz",
    phase: "treinar",
    phaseLabel: "Treinar",
    desc: "3 níveis de profundidade com feedback imediato",
  },
  {
    key: "flashcards",
    Icon: Layers,
    title: "Flashcards",
    path: "/flashcards",
    phase: "treinar",
    phaseLabel: "Treinar",
    desc: "Repetição espaçada para memória de longo prazo",
  },
  {
    key: "memory",
    Icon: Puzzle,
    title: "Jogo da Memória",
    path: "/memory",
    phase: "treinar",
    phaseLabel: "Treinar",
    desc: "Associação ativa de conceitos-chave",
  },
  {
    key: "simulator",
    Icon: Gamepad2,
    title: "Simulador",
    path: "/simulator",
    phase: "praticar",
    phaseLabel: "Praticar",
    desc: "Cenários reais de decisão e consequência",
  },
  {
    key: "breathing",
    Icon: Wind,
    title: "Respiração",
    path: "/breathing",
    phase: "praticar",
    phaseLabel: "Praticar",
    desc: "Regulação somática guiada em 60 segundos",
  },
  {
    key: "lifewheel",
    Icon: Compass,
    title: "Roda da Vida",
    path: "/lifewheel",
    phase: "praticar",
    phaseLabel: "Praticar",
    desc: "Diagnóstico visual em 8 dimensões",
  },
  {
    key: "gratitude",
    Icon: NotebookPen,
    title: "Diário de Gratidão",
    path: "/gratitude",
    phase: "praticar",
    phaseLabel: "Praticar",
    desc: "Escrita reflexiva contra adaptação hedônica",
  },
  {
    key: "emotions",
    Icon: Activity,
    title: "Termômetro",
    path: "/emotions",
    phase: "praticar",
    phaseLabel: "Praticar",
    desc: "Check-in afetivo e granularidade emocional",
  },
  {
    key: "challenge21",
    Icon: CalendarDays,
    title: "Desafio 21 Dias",
    path: "/challenge21",
    phase: "praticar",
    phaseLabel: "Praticar",
    desc: "Micro-hábitos diários com consistência",
  },
  {
    key: "debate",
    Icon: Swords,
    title: "Arena de Debate",
    path: "/debate",
    phase: "criar",
    phaseLabel: "Criar",
    desc: "Argumentação crítica e síntese dialética",
  },
  {
    key: "poetry",
    Icon: Drama,
    title: "Poesia Pedagógica",
    path: "/poetry",
    phase: "criar",
    phaseLabel: "Criar",
    desc: "Expressão estética e elaboração reflexiva",
  },
  {
    key: "codesign",
    Icon: Blocks,
    title: "Estúdio Co-design",
    path: "/codesign",
    phase: "criar",
    phaseLabel: "Criar",
    desc: "Desenho de intervenções com métricas reais",
  },
  {
    key: "missions",
    Icon: Award,
    title: "Missões Sociais",
    path: "/missions",
    phase: "criar",
    phaseLabel: "Criar",
    desc: "Ações coletivas de gentileza e vínculo",
  },
];

export const PHASE_ICON_MAP: Record<Exclude<LearningPhaseId, "all">, LucideIcon> = {
  compreender: Brain,
  treinar: Target,
  praticar: Sparkles,
  criar: Blocks,
};
