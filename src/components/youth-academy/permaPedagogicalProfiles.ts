import type { PermaDimension } from "@/lib/perma-assessment";

export interface PedagogicalMechanismStep {
  readonly phase: string;
  readonly label: string;
  readonly detail: string;
}

export interface PillarPedagogicalProfile {
  readonly pillar: PermaDimension;
  readonly learningPromise: string;
  readonly brainCueTitle: string;
  readonly mechanismSteps: readonly [
    PedagogicalMechanismStep,
    PedagogicalMechanismStep,
    PedagogicalMechanismStep,
  ];
  readonly accentHex: string;
  readonly softPanelClass: string;
  readonly softBorderClass: string;
  readonly stepNumberClass: string;
  readonly activeTabRingClass: string;
}

export const PILLAR_PEDAGOGICAL_PROFILES: Record<PermaDimension, PillarPedagogicalProfile> = {
  P: {
    pillar: "P",
    learningPromise: "Treinar o olhar para ampliar emoções construtivas sem positividade tóxica.",
    brainCueTitle: "Como P atua na sua atenção",
    mechanismSteps: [
      {
        phase: "1. Atenção",
        label: "Notar o específico",
        detail: "Quebra o piloto automático do viés de negatividade.",
      },
      {
        phase: "2. Saborear",
        label: "Prolongar o registro",
        detail: "Sustenta a memória afetiva por 20–30 segundos (Savoring).",
      },
      {
        phase: "3. Ampliar",
        label: "Mais repertório",
        detail: "Expande criatividade e recuperação do estresse (Fredrickson).",
      },
    ],
    accentHex: "#D97706",
    softPanelClass: "bg-[#FFFBEB]/80 dark:bg-[#D97706]/[0.08]",
    softBorderClass: "border-[#F59E0B]/35 dark:border-[#FBBF24]/30",
    stepNumberClass: "bg-[#B45309] dark:bg-[#FBBF24] text-white dark:text-[#111827]",
    activeTabRingClass: "ring-[#D97706]/35 dark:ring-[#FBBF24]/35",
  },
  E: {
    pillar: "E",
    learningPromise: "Criar blocos de foco profundo onde desafio e habilidade se encontram.",
    brainCueTitle: "Como E ativa o estado de Flow",
    mechanismSteps: [
      {
        phase: "1. Fronteira",
        label: "Reduzir ruído",
        detail: "Elimina micro-interrupções que drenam memória de trabalho.",
      },
      {
        phase: "2. Calibragem",
        label: "Desafio na medida",
        detail: "Conecta forças pessoais a uma tarefa clara (Csikszentmihalyi).",
      },
      {
        phase: "3. Imersão",
        label: "Presença produtiva",
        detail: "Aumenta prazer no processo e reduz fadiga mental.",
      },
    ],
    accentHex: "#0F766E",
    softPanelClass: "bg-[#F0FDFA]/85 dark:bg-[#0F766E]/[0.10]",
    softBorderClass: "border-[#0F766E]/30 dark:border-[#2DD4BF]/30",
    stepNumberClass: "bg-[#0F766E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]",
    activeTabRingClass: "ring-[#0F766E]/35 dark:ring-[#2DD4BF]/35",
  },
  R: {
    pillar: "R",
    learningPromise: "Fortalecer laços reais por meio de escuta genuína e presença ativa.",
    brainCueTitle: "Como R constrói pertencimento",
    mechanismSteps: [
      {
        phase: "1. Presença",
        label: "Escuta ativa",
        detail: "Celebrar vitórias e acolher sem interromper (Gable et al.).",
      },
      {
        phase: "2. Confiança",
        label: "Segurança afetiva",
        detail: "Reduz cortisol basal e fortalece vínculos de apoio mútuo.",
      },
      {
        phase: "3. Longevidade",
        label: "Rede protetora",
        detail: "Principal preditor de saúde e felicidade ao longo da vida (Harvard).",
      },
    ],
    accentHex: "#BE123C",
    softPanelClass: "bg-[#FFF1F2]/75 dark:bg-[#BE123C]/[0.10]",
    softBorderClass: "border-[#BE123C]/28 dark:border-[#FB7185]/30",
    stepNumberClass: "bg-[#BE123C] dark:bg-[#FB7185] text-white dark:text-[#1F0A10]",
    activeTabRingClass: "ring-[#BE123C]/30 dark:ring-[#FB7185]/35",
  },
  M: {
    pillar: "M",
    learningPromise: "Alinhar escolhas diárias aos seus valores e à contribuição que importa.",
    brainCueTitle: "Como M gera clareza de direção",
    mechanismSteps: [
      {
        phase: "1. Valores",
        label: "O que importa",
        detail: "Reconhece princípios pessoais além da aprovação imediata.",
      },
      {
        phase: "2. Ponte",
        label: "Ação com sentido",
        detail: "Liga uma tarefa comum a um benefício concreto para outros.",
      },
      {
        phase: "3. Resiliência",
        label: "Bússola estável",
        detail: "Sustenta motivação mesmo em fases exigentes (Steger / Frankl).",
      },
    ],
    accentHex: "#4338CA",
    softPanelClass: "bg-[#EEF2FF]/80 dark:bg-[#4338CA]/[0.12]",
    softBorderClass: "border-[#4338CA]/28 dark:border-[#818CF8]/32",
    stepNumberClass: "bg-[#4338CA] dark:bg-[#818CF8] text-white dark:text-[#0F1024]",
    activeTabRingClass: "ring-[#4338CA]/30 dark:ring-[#818CF8]/35",
  },
  A: {
    pillar: "A",
    learningPromise: "Transformar intenções em progresso visível com micro-metas sustentáveis.",
    brainCueTitle: "Como A consolida autoeficácia",
    mechanismSteps: [
      {
        phase: "1. Clareza",
        label: "Micro-passo real",
        detail: "Quebra metas grandes em um primeiro movimento executável hoje.",
      },
      {
        phase: "2. Plano Se-Então",
        label: "Antecipar obstáculo",
        detail: "Método WOOP multiplica a taxa de execução (Oettingen / Gollwitzer).",
      },
      {
        phase: "3. Evidência",
        label: "Confiança prática",
        detail: "Cada entrega pequena reforça senso de competência (Bandura).",
      },
    ],
    accentHex: "#0369A1",
    softPanelClass: "bg-[#F0F9FF]/85 dark:bg-[#0369A1]/[0.12]",
    softBorderClass: "border-[#0369A1]/28 dark:border-[#38BDF8]/30",
    stepNumberClass: "bg-[#0369A1] dark:bg-[#38BDF8] text-white dark:text-[#071926]",
    activeTabRingClass: "ring-[#0369A1]/30 dark:ring-[#38BDF8]/35",
  },
  V: {
    pillar: "V",
    learningPromise: "Regular sono, respiração, luz natural e movimento como base da mente.",
    brainCueTitle: "Como V recarrega o sistema nervoso",
    mechanismSteps: [
      {
        phase: "1. Sinal Biológico",
        label: "Luz & Respiração",
        detail: "Expiração longa (4-6) aciona o nervo vago em menos de 1 minuto.",
      },
      {
        phase: "2. Movimento",
        label: "Corpo em ritmo",
        detail: "Pausas ativas e 120 min/semana na natureza modulam o humor.",
      },
      {
        phase: "3. Restauração",
        label: "Sono reparador",
        detail: "Consolida memória, clareza emocional e energia diária (Walker).",
      },
    ],
    accentHex: "#059669",
    softPanelClass: "bg-[#ECFDF5]/85 dark:bg-[#059669]/[0.10]",
    softBorderClass: "border-[#059669]/30 dark:border-[#34D399]/30",
    stepNumberClass: "bg-[#047857] dark:bg-[#34D399] text-white dark:text-[#052016]",
    activeTabRingClass: "ring-[#059669]/30 dark:ring-[#34D399]/35",
  },
};
