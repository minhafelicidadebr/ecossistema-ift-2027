/**
 * Roteiro Narrado de Boas-Vindas do Estúdio Criativo IA para Educadores
 * Compartilhado entre o player visual (`WelcomeStudioVideoFrame.tsx`) e o motor
 * de voz neural humanizada (`Kore` via `/api/wellbeing-reel/educator-welcome-audio/:sceneId`).
 */

export type EducatorWelcomeSceneId = "boas_vindas" | "inteligencia_turma" | "criacao_1clique" | "impacto_sala";

export interface EducatorWelcomeSceneSpec {
  readonly id: EducatorWelcomeSceneId;
  readonly sceneNumber: number;
  readonly kicker: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accent: string;
  readonly durationMs: number;
  readonly narrationPtBr: string;
}

export const EDUCATOR_WELCOME_SCENES: readonly EducatorWelcomeSceneSpec[] = [
  {
    id: "boas_vindas",
    sceneNumber: 1,
    kicker: "01 / 04 · ACOLHIMENTO & AUTORIA DOCENTE",
    title: "Olá, educador(a)! Este Estúdio foi criado para devolver tempo e brilho ao seu trabalho.",
    subtitle:
      "Aqui, a ciência do bem-estar encontra a sua sensibilidade em sala — transformando horas de planejamento em materiais vivos, acolhedores e prontos em minutos.",
    accent: "#FFBD0C",
    durationMs: 11500,
    narrationPtBr:
      "Olá, educador e educadora! Que alegria receber você no Estúdio Criativo do Instituto Felicidade para Todos. Este espaço nasceu para cuidar do seu tempo e valorizar a sua autoria pedagógica, transformando evidências científicas em aulas envolventes, sem complicação e sem termos técnicos cansativos.",
  },
  {
    id: "inteligencia_turma",
    sceneNumber: 2,
    kicker: "02 / 04 · INTELIGÊNCIA ORIENTADA POR DADOS",
    title: "O sistema lê os sinais da sua turma e sugere o que mais faz diferença agora.",
    subtitle:
      "Conectado à nossa Matriz Científica (PERMA+V, FIB-T, COPSOQ II, Forças VIA e NR-1), o Radar Inteligente aponta indicadores sensíveis com sigilo k ≥ 5 e já prepara o caminho.",
    accent: "#00C2CB",
    durationMs: 12000,
    narrationPtBr:
      "Logo no topo do estúdio, você encontra o nosso Radar Inteligente da Escola. Ele lê os indicadores anônimos da sua turma, da escola e da equipe docente com proteção total da LGPD, explica o porquê de cada sugestão e mostra exatamente qual mídia vai engajar e acolher melhor seus estudantes hoje.",
  },
  {
    id: "criacao_1clique",
    sceneNumber: 3,
    kicker: "03 / 04 · CRIE EM UM CLIQUE",
    title: "Gere 15 slides cinematográficos, infográficos de mural e podcasts em duas vozes.",
    subtitle:
      "Escolha entre 40 módulos verificados ou aceite uma recomendação do Radar: o estúdio cria apresentações, pôsteres PNG em 6 estilos, planos de 50 minutos e guias para as famílias.",
    accent: "#4EAD2B",
    durationMs: 12000,
    narrationPtBr:
      "E o mais legal está nas suas mãos! Com apenas um clique, você gera uma apresentação completa de quinze slides com neuroaprendizagem, um infográfico lindo para imprimir no mural da escola, um plano de aula de cinquenta minutos alinhado à BNCC e até um podcast em duas vozes para ouvir com a turma ou enviar às famílias.",
  },
  {
    id: "impacto_sala",
    sceneNumber: 4,
    kicker: "04 / 04 · PRONTO PARA TRANSFORMAR",
    title: "Ciência de verdade, afeto em sala e uma ponte viva com cada família.",
    subtitle:
      "Você tem autonomia total para ajustar cada detalhe, projetar em sala e ativar a Provinha da Alegria com Diplominha ao final. Vamos criar sua próxima aula memorável?",
    accent: "#D71765",
    durationMs: 11000,
    narrationPtBr:
      "A ferramenta existe para amplificar o que só você sabe fazer: inspirar seres humanos de verdade. Explore as recomendações inteligentes da sua escola logo abaixo ou escolha qualquer um dos quarenta módulos. Vamos juntos criar uma aula que seus alunos vão lembrar com carinho!",
  },
] as const;

export function getEducatorWelcomeSceneById(id: string): EducatorWelcomeSceneSpec | undefined {
  return EDUCATOR_WELCOME_SCENES.find((s) => s.id === id);
}
