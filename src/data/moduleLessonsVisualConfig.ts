import mod1Aula01 from "@/assets/images/mod1_aula01_ciencia_abertura_1796509960676.jpg";
import mod1Aula02 from "@/assets/images/mod1_aula02_origem_yale_1796509962657.jpg";
import mod1Aula03 from "@/assets/images/mod1_aula03_gijoe_pratica_1796509965260.jpg";
import mod1Aula04 from "@/assets/images/mod1_aula04_bom_emprego_1796509966253.jpg";
import mod1Aula05 from "@/assets/images/mod1_aula05_dinheiro_vinculo_1796509967415.jpg";
import mod1Aula06 from "@/assets/images/mod1_aula06_seis_mitos_espelho_1796509968359.jpg";
import mod1Aula07 from "@/assets/images/mod1_aula07_qa_roda_dialogo_1796509969717.jpg";

export interface LessonVisualMeta {
  image: string;
  imageAlt: string;
  themeTag: string;
  whyWatchHook: string;
  accentHex: string;
  surfaceTintClass: string;
}

export const MODULE_LESSONS_VISUAL_MAP: Record<string, LessonVisualMeta> = {
  // MODULE 01 — As Grandes Mentiras Sobre Ser Feliz (7 bespoke Hollywood Golden Hour visuals)
  v1: {
    image: mod1Aula01,
    imageAlt:
      "Estudante universitária brasileira sorrindo em sala ensolarada com caderno aberto e feixe prismático de arco-íris sobre a mesa de madeira clara",
    themeTag: "Abertura Yale",
    whyWatchHook:
      "Descubra por que nossa intuição erra o alvo da alegria — e como a psicologia científica vira o seu novo GPS emocional.",
    accentHex: "#C2410C",
    surfaceTintClass:
      "bg-gradient-to-br from-white via-[#FFFDF8] to-[#FFF5EB] dark:from-[#161F31] dark:via-[#182236] dark:to-[#1E1D2D]",
  },
  v2: {
    image: mod1Aula02,
    imageAlt:
      "Auditório universitário de madeira clara banhado por luz solar da manhã com jovens estudantes engajados e sorrindo em clima acolhedor",
    themeTag: "Origem do Curso",
    whyWatchHook:
      "Entenda os bastidores do curso que bateu recorde histórico em Yale e acendeu um movimento global pela saúde emocional jovem.",
    accentHex: "#0B6E75",
    surfaceTintClass:
      "bg-gradient-to-br from-white via-[#FAFEFF] to-[#EEFBFB] dark:from-[#161F31] dark:via-[#152434] dark:to-[#12292E]",
  },
  v3: {
    image: mod1Aula03,
    imageAlt:
      "Jovem estudante brasileira saindo da mesa de estudos com sorriso leve e energia prática em ambiente claro cheio de plantas",
    themeTag: "Saber ≠ Fazer",
    whyWatchHook:
      "Por que assistir teoria sozinho não muda o humor de ninguém — e o truque simples que transforma aprendizado em bem-estar real.",
    accentHex: "#4EAD2B",
    surfaceTintClass:
      "bg-gradient-to-br from-white via-[#FBFFFA] to-[#EFFBF2] dark:from-[#161F31] dark:via-[#15252B] dark:to-[#132922]",
  },
  v4: {
    image: mod1Aula04,
    imageAlt:
      "Dois jovens profissionais conversando com leveza e propósito em espaço de trabalho biofílico banhado pelo sol da manhã",
    themeTag: "Carreira & Propósito",
    whyWatchHook:
      "Um cargo de status garante satisfação? Veja o que os dados revelam sobre o que realmente traz realização no trabalho.",
    accentHex: "#D97706",
    surfaceTintClass:
      "bg-gradient-to-br from-white via-[#FFFDF7] to-[#FEF7E6] dark:from-[#161F31] dark:via-[#1C2233] dark:to-[#242024]",
  },
  v5: {
    image: mod1Aula05,
    imageAlt:
      "Dois amigos jovens brasileiros rindo com autenticidade em café de calçada iluminado pelo sol dourado com xícaras de café e frutas",
    themeTag: "Dinheiro & Tempo",
    whyWatchHook:
      "A descoberta famosa de Kahneman & Deaton sobre o ponto em que ganhar mais deixa de elevar a alegria diária — e o que entra no lugar.",
    accentHex: "#D71765",
    surfaceTintClass:
      "bg-gradient-to-br from-white via-[#FFFBFD] to-[#FDF1F7] dark:from-[#161F31] dark:via-[#1E1D31] dark:to-[#271B2A]",
  },
  v6: {
    image: mod1Aula06,
    imageAlt:
      "Jovem brasileira olhando para espelho de madeira clara sob luz matinal suave com sorriso tranquilo de autoaceitação e reflexo prismático",
    themeTag: "Os 6 Mitos",
    whyWatchHook:
      "Corpo ideal, notas perfeitas, bens incríveis e o mito do romance de filme: o banho de alívio científico contra a pressão das redes.",
    accentHex: "#5B21B6",
    surfaceTintClass:
      "bg-gradient-to-br from-white via-[#FCFAFF] to-[#F4F0FF] dark:from-[#161F31] dark:via-[#1B1D36] dark:to-[#211B33]",
  },
  v8: {
    image: mod1Aula07,
    imageAlt:
      "Roda descontraída de jovens estudantes e educadora sorrindo em pátio universitário ensolarado trocando perguntas com cartões coloridos",
    themeTag: "Q&A Comentado",
    whyWatchHook:
      "As dúvidas mais sinceras dos alunos respondidas sem filtro — fechando o Módulo 01 com clareza para começar a Semana 2 voando.",
    accentHex: "#0B6E75",
    surfaceTintClass:
      "bg-gradient-to-br from-white via-[#FFFDF8] to-[#EFFCFC] dark:from-[#161F31] dark:via-[#172334] dark:to-[#122A2E]",
  },
};

export function getLessonVisualMeta(
  lessonId: string,
  fallbackHeroImage: string,
  fallbackHeroAlt: string,
  fallbackAccentHex: string,
  order: number,
): LessonVisualMeta {
  const custom = MODULE_LESSONS_VISUAL_MAP[lessonId];
  if (custom) return custom;

  return {
    image: fallbackHeroImage,
    imageAlt: fallbackHeroAlt,
    themeTag: `Episódio 0${order}`,
    whyWatchHook:
      "Evidência científica traduzida em linguagem clara com aplicações práticas para o seu cotidiano.",
    accentHex: fallbackAccentHex,
    surfaceTintClass:
      "bg-gradient-to-br from-white via-[#FFFDF8] to-[#F7F3EA] dark:from-[#161F31] dark:via-[#182236] dark:to-[#142030]",
  };
}
