import type { PermaPillar } from "@/lib/knowledge";

import pillarPImg from "@/assets/images/lab_pillar_p_emocoes_1796492207354.jpg";
import pillarEImg from "@/assets/images/lab_pillar_e_engajamento_1796492208434.jpg";
import pillarRImg from "@/assets/images/lab_pillar_r_relacionamentos_1796492209503.jpg";
import pillarMImg from "@/assets/images/lab_pillar_m_significado_1796492210159.jpg";
import pillarAImg from "@/assets/images/lab_pillar_a_realizacao_1796492210140.jpg";
import pillarVImg from "@/assets/images/lab_pillar_v_vitalidade_1796492206594.jpg";

export interface PermaPillarVisualConfig {
  readonly pillar: PermaPillar;
  readonly shortName: string;
  readonly fullLabel: string;
  readonly image: string;
  readonly alt: string;
  readonly objectPosition: string;
  readonly fallbackGradient: string;
  readonly ringHex: string;
  readonly accentTextClass: string;
  readonly accentBarClass: string;
  readonly checkedSurfaceClass: string;
  readonly checkedBorderClass: string;
  readonly checkBgClass: string;
}

export const PERMA_PILLAR_KEYS: readonly PermaPillar[] = ["P", "E", "R", "M", "A", "V"];

export const PERMA_PILLAR_VISUALS: Record<PermaPillar, PermaPillarVisualConfig> = {
  P: {
    pillar: "P",
    shortName: "Emoções Positivas",
    fullLabel: "P · Emoções Positivas",
    image: pillarPImg,
    alt: "Luz dourada de fim de tarde sobre mesa de madeira com caderno aberto e xícara artesanal",
    objectPosition: "object-[center_52%]",
    fallbackGradient: "from-[#2A1C0E] via-[#4A2E12] to-[#1E140B]",
    ringHex: "#FBBF24",
    accentTextClass: "text-[#B45309] dark:text-[#FBBF24]",
    accentBarClass: "bg-[#D97706] dark:bg-[#FBBF24]",
    checkedSurfaceClass: "bg-[#D97706]/[0.06] dark:bg-[#FBBF24]/[0.09]",
    checkedBorderClass: "border-[#D97706]/60 dark:border-[#FBBF24]/60",
    checkBgClass: "bg-[#B45309] dark:bg-[#FBBF24] text-white dark:text-[#111827]",
  },
  E: {
    pillar: "E",
    shortName: "Engajamento",
    fullLabel: "E · Engajamento",
    image: pillarEImg,
    alt: "Mesa de estúdio arquitetônico sob luz natural com mãos escrevendo em foco sereno",
    objectPosition: "object-[center_48%]",
    fallbackGradient: "from-[#0D2129] via-[#123842] to-[#0A1820]",
    ringHex: "#2DD4BF",
    accentTextClass: "text-[#0F766E] dark:text-[#2DD4BF]",
    accentBarClass: "bg-[#0F766E] dark:bg-[#2DD4BF]",
    checkedSurfaceClass: "bg-[#0F766E]/[0.06] dark:bg-[#2DD4BF]/[0.09]",
    checkedBorderClass: "border-[#0F766E]/60 dark:border-[#2DD4BF]/60",
    checkBgClass: "bg-[#0F766E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]",
  },
  R: {
    pillar: "R",
    shortName: "Relacionamentos",
    fullLabel: "R · Relacionamentos",
    image: pillarRImg,
    alt: "Conversa atenta e acolhedora em mesa de madeira sob árvores em jardim ensolarado",
    objectPosition: "object-[center_36%]",
    fallbackGradient: "from-[#27141A] via-[#451E2A] to-[#190D12]",
    ringHex: "#FB7185",
    accentTextClass: "text-[#BE123C] dark:text-[#FB7185]",
    accentBarClass: "bg-[#BE123C] dark:bg-[#FB7185]",
    checkedSurfaceClass: "bg-[#BE123C]/[0.05] dark:bg-[#FB7185]/[0.09]",
    checkedBorderClass: "border-[#BE123C]/55 dark:border-[#FB7185]/60",
    checkBgClass: "bg-[#BE123C] dark:bg-[#FB7185] text-white dark:text-[#1F0A10]",
  },
  M: {
    pillar: "M",
    shortName: "Significado",
    fullLabel: "M · Significado",
    image: pillarMImg,
    alt: "Mirante de montanha ao amanhecer com trilha aberta voltada para o horizonte dourado",
    objectPosition: "object-[center_45%]",
    fallbackGradient: "from-[#141733] via-[#262A59] to-[#0E1024]",
    ringHex: "#818CF8",
    accentTextClass: "text-[#4338CA] dark:text-[#A5B4FC]",
    accentBarClass: "bg-[#4338CA] dark:bg-[#818CF8]",
    checkedSurfaceClass: "bg-[#4338CA]/[0.05] dark:bg-[#818CF8]/[0.10]",
    checkedBorderClass: "border-[#4338CA]/55 dark:border-[#818CF8]/60",
    checkBgClass: "bg-[#4338CA] dark:bg-[#818CF8] text-white dark:text-[#0F1024]",
  },
  A: {
    pillar: "A",
    shortName: "Realização",
    fullLabel: "A · Realização",
    image: pillarAImg,
    alt: "Sala de estudos contemporânea iluminada pelo sol da manhã com mesa de carvalho organizada",
    objectPosition: "object-[center_50%]",
    fallbackGradient: "from-[#0D1E2B] via-[#17354A] to-[#0A1520]",
    ringHex: "#38BDF8",
    accentTextClass: "text-[#0369A1] dark:text-[#38BDF8]",
    accentBarClass: "bg-[#0369A1] dark:bg-[#38BDF8]",
    checkedSurfaceClass: "bg-[#0369A1]/[0.05] dark:bg-[#38BDF8]/[0.09]",
    checkedBorderClass: "border-[#0369A1]/55 dark:border-[#38BDF8]/60",
    checkBgClass: "bg-[#0369A1] dark:bg-[#38BDF8] text-white dark:text-[#071926]",
  },
  V: {
    pillar: "V",
    shortName: "Vitalidade",
    fullLabel: "V · Vitalidade",
    image: pillarVImg,
    alt: "Raios de sol da manhã atravessando trilha arborizada verde com neblina suave e orvalho",
    objectPosition: "object-[center_48%]",
    fallbackGradient: "from-[#092117] via-[#123D2B] to-[#071710]",
    ringHex: "#34D399",
    accentTextClass: "text-[#047857] dark:text-[#34D399]",
    accentBarClass: "bg-[#059669] dark:bg-[#34D399]",
    checkedSurfaceClass: "bg-[#059669]/[0.06] dark:bg-[#34D399]/[0.09]",
    checkedBorderClass: "border-[#059669]/60 dark:border-[#34D399]/60",
    checkBgClass: "bg-[#047857] dark:bg-[#34D399] text-white dark:text-[#052016]",
  },
};
