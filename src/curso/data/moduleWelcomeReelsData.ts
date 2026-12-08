/**
 * Banco Unificado de Narrativas Cinematográficas de Boas-Vindas em Voz Neural Humanizada
 * para os Módulos das Formações em Ciência da Felicidade (Referência-Mestre: Formação 01 · m1-1 a m1-5,
 * com gerador inteligente automático para todos os 35 módulos das 7 Formações).
 *
 * IMPORTANTE: 100% TypeScript puro (sem imports de imagem `.jpg`) para uso simultâneo
 * no Frontend (Vite) e no Backend (`tsx server.ts` · Gemini Studio Voice `Kore`).
 */

export type CourseModuleSceneId = "scene-1" | "scene-2" | "scene-3" | "scene-4";

export interface CourseModuleWelcomeScene {
  readonly id: CourseModuleSceneId;
  readonly sceneNumber: 1 | 2 | 3 | 4;
  readonly shortLabel: string;
  readonly kicker: string;
  readonly title: string;
  readonly highlightStat: string;
  readonly highlightLabel: string;
  readonly durationSec: number;
  readonly cameraMotion: "zoom-in" | "pan-right" | "zoom-out" | "pan-left";
  readonly petalHex: string;
  readonly narrationPtBr: string;
}

export interface CourseModuleWelcomeReel {
  readonly moduleId: string;
  readonly axisNumber: number;
  readonly moduleNumber: number;
  readonly moduleTitle: string;
  readonly formationLabel: string;
  readonly accentHex: string;
  readonly durationLabel: string;
  readonly hookLine: string;
  readonly scenes: readonly [
    CourseModuleWelcomeScene,
    CourseModuleWelcomeScene,
    CourseModuleWelcomeScene,
    CourseModuleWelcomeScene,
  ];
}

export const COURSE_MODULE_WELCOME_REELS: Record<string, CourseModuleWelcomeReel> = {
  "m1-1": {
    moduleId: "m1-1",
    axisNumber: 1,
    moduleNumber: 1,
    moduleTitle: "Da Filosofia Antiga à Ciência Moderna",
    formationLabel: "Formação 01 · Módulo 01",
    accentHex: "#FEA917",
    durationLabel: "1 min 08 s",
    hookLine: "Como uma pergunta de 2.400 anos virou uma das ciências mais vibrantes do século XXI.",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Módulo 01 · Abertura Solar",
        title: "Que alegria receber você na Ciência da Felicidade",
        highlightStat: "2.400 anos",
        highlightLabel: "de filosofia até o laboratório",
        durationSec: 17,
        cameraMotion: "zoom-in",
        petalHex: "#FEA917",
        narrationPtBr:
          "Olá! Que alegria receber você no Módulo 01 — Da Filosofia Antiga à Ciência Moderna. Já parou para pensar que a pergunta sobre o que faz uma vida valer a pena atravessa mais de dois mil e quatrocentos anos, mas só recentemente entrou nos laboratórios científicos? Hoje você vai descobrir essa virada fascinante.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "A Grande Virada",
        kicker: "De Aristóteles a Seligman",
        title: "Da virtude vivida à evidência mensurável",
        highlightStat: "1998",
        highlightLabel: "marco da Psicologia Positiva",
        durationSec: 17,
        cameraMotion: "pan-right",
        petalHex: "#00C2CB",
        narrationPtBr:
          "Vamos caminhar juntos pela linha do tempo viva: da Eudaimonia de Aristóteles e da serenidade de Epicuro até William James, Abraham Maslow, Carl Rogers e o discurso histórico de Martin Seligman em 1998. A felicidade deixou de ser sorte ou mistério para se tornar uma habilidade estudada com método rigoroso.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Sua Experiência",
        kicker: "Aprender · Praticar · Celebrar",
        title: "Um estúdio interativo sem sair da página",
        highlightStat: "10 dinâmicas",
        highlightLabel: "e estúdio TED com diploma",
        durationSec: 17,
        cameraMotion: "zoom-out",
        petalHex: "#D71765",
        narrationPtBr:
          "Aqui nada é passivo! Na aba Aprender você explora a linha do tempo interativa, vira cartões de Mito versus Ciência e faz um micro-experimento de noventa segundos. Depois, mergulha nos Flashcards 3D, assiste a palestras TED legendadas com diploma em PDF e conversa com a Sra. AlegrIA quando quiser.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Vamos Começar",
        kicker: "Passo 01 · Aprender",
        title: "Pronto para acender a sua curiosidade?",
        highlightStat: "+500 FTs",
        highlightLabel: "na jornada do Módulo 01",
        durationSec: 17,
        cameraMotion: "pan-left",
        petalHex: "#4EAD2B",
        narrationPtBr:
          "Respire fundo e aproveite no seu ritmo. Cada descoberta aqui ilumina não só como você pensa, mas como você vive, educa e se relaciona todos os dias. Clique em Começar em 01 Aprender e vamos abrir juntos a primeira página dessa história!",
      },
    ],
  },

  "m1-2": {
    moduleId: "m1-2",
    axisNumber: 1,
    moduleNumber: 2,
    moduleTitle: "Psicologia Positiva: A Ciência do Florescimento",
    formationLabel: "Formação 01 · Módulo 02",
    accentHex: "#00C2CB",
    durationLabel: "1 min 06 s",
    hookLine: "Tratar a dor é essencial — mas o que faz o ser humano verdadeiramente florescer?",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Módulo 02 · Novo Olhar",
        title: "Bem-vindo(a) à virada do déficit para a potência",
        highlightStat: "3 Pilares",
        highlightLabel: "da Psicologia Positiva",
        durationSec: 16,
        cameraMotion: "zoom-in",
        petalHex: "#00C2CB",
        narrationPtBr:
          "Seja muito bem-vindo ao Módulo 02 — Psicologia Positiva: A Ciência do Florescimento! Durante décadas, a psicologia avançou muito para aliviar o sofrimento, levando pessoas de menos dez para zero. A pergunta corajosa deste módulo é: como a ciência ajuda cada pessoa a ir de zero até o seu florescimento pleno?",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Sem Positividade Tóxica",
        kicker: "Rigor Científico",
        title: "Ciência empírica, não pensamento mágico",
        highlightStat: "24 Forças",
        highlightLabel: "de caráter mapeadas (VIA)",
        durationSec: 17,
        cameraMotion: "pan-right",
        petalHex: "#4EAD2B",
        narrationPtBr:
          "Você vai perceber logo nos primeiros minutos que Psicologia Positiva não tem nada a ver com negar emoções difíceis ou forçar sorrisos. Ela estuda três pilares concretos: experiências positivas, forças de caráter e instituições saudáveis — sempre com pesquisa rigorosa e respeito à complexidade humana.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Na Prática",
        kicker: "Ferramentas do Módulo",
        title: "Descubra suas forças em ação hoje",
        highlightStat: "90 seg",
        highlightLabel: "micro-experimento guiado",
        durationSec: 17,
        cameraMotion: "zoom-out",
        petalHex: "#FFBD0C",
        narrationPtBr:
          "Na aba 01 Aprender, você vai interagir com a balança paradigmática, testar mitos comuns sobre felicidade e experimentar um exercício rápido de identificação de forças. Em seguida, nossos Flashcards 3D, Quiz e palestras TED com diploma vão fixar cada descoberta de forma leve e inesquecível.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Próximo Passo",
        kicker: "Passo 01 · Aprender",
        title: "Vamos explorar o que existe de melhor em você",
        highlightStat: "+500 FTs",
        highlightLabel: "reconhecimento na trilha",
        durationSec: 16,
        cameraMotion: "pan-left",
        petalHex: "#D71765",
        narrationPtBr:
          "O convite está feito: venha olhar para a mente humana com lentes mais amplas, humanas e científicas. Clique abaixo para abrir o passo 01 Aprender e viver o Módulo 02 agora!",
      },
    ],
  },

  "m1-3": {
    moduleId: "m1-3",
    axisNumber: 1,
    moduleNumber: 3,
    moduleTitle: "Método PERMA+V · Dimensões do Bem-Estar",
    formationLabel: "Formação 01 · Módulo 03",
    accentHex: "#D71765",
    durationLabel: "1 min 08 s",
    hookLine: "Seis dimensões mensuráveis que funcionam como a bússola prática do florescimento.",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Módulo 03 · Bússola PERMA+V",
        title: "Chegou a hora de conhecer o coração do PERMA+V",
        highlightStat: "6 Dimensões",
        highlightLabel: "P · E · R · M · A · +V",
        durationSec: 17,
        cameraMotion: "zoom-in",
        petalHex: "#D71765",
        narrationPtBr:
          "Olá, que bom ver você avançando! Bem-vindo ao Módulo 03 — Método PERMA+V. Se você já se perguntou como transformar bem-estar em algo concreto, observável e aplicável no dia a dia, este módulo vai entregar a bússola mais respeitada da ciência da felicidade.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "A Mandala Viva",
        kicker: "Martin Seligman & Vitalidade",
        title: "Emoções, Engajamento, Vínculos, Sentido, Realização e Vitalidade",
        highlightStat: "100% aplicável",
        highlightLabel: "na vida, escola e trabalho",
        durationSec: 17,
        cameraMotion: "pan-right",
        petalHex: "#00C2CB",
        narrationPtBr:
          "Cada letra do PERMA+V abre uma porta real: Emoções Positivas, Engajamento em estado de flow, Relacionamentos nutritivos, Propósito com significado, Realização com autonomia e a Vitalidade física que sustenta tudo isso — sono, movimento e energia.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Vivência Interativa",
        kicker: "Mandala + Autoavaliação",
        title: "Explore cada pétala e faça seu mapa pessoal",
        highlightStat: "Diploma TED",
        highlightLabel: "e simulador de decisões",
        durationSec: 17,
        cameraMotion: "zoom-out",
        petalHex: "#FEA917",
        narrationPtBr:
          "Logo abaixo, você vai tocar na Mandala Interativa PERMA+V para descobrir micro-hábitos para cada dimensão, realizar o micro-experimento de noventa segundos e ainda pode abrir a sua autoavaliação PERMA+V, os Flashcards 3D e as palestras TED curadas sem sair desta página.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Começar Agora",
        kicker: "Passo 01 · Aprender",
        title: "Qual dimensão do seu PERMA+V pede mais carinho hoje?",
        highlightStat: "+500 FTs",
        highlightLabel: "na jornada do Módulo 03",
        durationSec: 17,
        cameraMotion: "pan-left",
        petalHex: "#4EAD2B",
        narrationPtBr:
          "Você não precisa mudar tudo de uma vez — basta escolher uma dimensão com consciência e dar o primeiro passo. Clique em Começar em 01 Aprender e descubra sua mandala PERMA+V agora mesmo!",
      },
    ],
  },

  "m1-4": {
    moduleId: "m1-4",
    axisNumber: 1,
    moduleNumber: 4,
    moduleTitle: "Método SPIRE · Bem-Estar Integral",
    formationLabel: "Formação 01 · Módulo 04",
    accentHex: "#4EAD2B",
    durationLabel: "1 min 06 s",
    hookLine: "Bem-estar integral une corpo, mente, emoções, vínculos e propósito em um único ritmo.",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Módulo 04 · Integralidade",
        title: "Bem-vindo(a) ao Método SPIRE de Bem-Estar Integral",
        highlightStat: "5 Pilares",
        highlightLabel: "S · P · I · R · E (Tal Ben-Shahar)",
        durationSec: 16,
        cameraMotion: "zoom-in",
        petalHex: "#4EAD2B",
        narrationPtBr:
          "Que alegria ter você no Módulo 04 — Método SPIRE! Proposto por Tal Ben-Shahar, o SPIRE nos lembra uma verdade libertadora: não existe mente feliz desconectada do corpo, nem produtividade saudável desconectada de afeto, curiosidade e propósito.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "O Pentágono SPIRE",
        kicker: "Corpo, Mente & Relações",
        title: "Espiritual, Físico, Intelectual, Relacional e Emocional",
        highlightStat: "Permissão",
        highlightLabel: "para ser plenamente humano",
        durationSec: 17,
        cameraMotion: "pan-right",
        petalHex: "#FFBD0C",
        narrationPtBr:
          "Neste módulo você vai explorar as cinco dimensões do SPIRE — Espiritual no sentido de propósito e presença, Físico com movimento e descanso, Intelectual com curiosidade ativa, Relacional com vínculos reais e Emocional com a famosa permissão para ser humano.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Laboratório Vivo",
        kicker: "Pentágono Interativo",
        title: "Mapeie o equilíbrio da sua semana em minutos",
        highlightStat: "10 dinâmicas",
        highlightLabel: "com Flashcards 3D & TEDs",
        durationSec: 17,
        cameraMotion: "zoom-out",
        petalHex: "#00C2CB",
        narrationPtBr:
          "Na aba 01 Aprender, você vai navegar pelo Pentágono Interativo SPIRE, desconstruir mitos sobre autocuidado e fazer um check-in integral de noventa segundos. Depois, consolide tudo nos Flashcards 3D, no Debate e nas palestras TED com certificado.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Vamos Viver",
        kicker: "Passo 01 · Aprender",
        title: "Felicidade integral se constrói nos pequenos rituais",
        highlightStat: "+500 FTs",
        highlightLabel: "na jornada do Módulo 04",
        durationSec: 16,
        cameraMotion: "pan-left",
        petalHex: "#FEA917",
        narrationPtBr:
          "Pequenos ajustes diários em qualquer um dos cinco pilares criam efeito dominó positivo em todos os outros. Clique abaixo para iniciar o passo 01 Aprender e experimentar o SPIRE na prática!",
      },
    ],
  },

  "m1-5": {
    moduleId: "m1-5",
    axisNumber: 1,
    moduleNumber: 5,
    moduleTitle: "Broaden-and-Build & Hedonia vs. Eudaimonia",
    formationLabel: "Formação 01 · Módulo 05",
    accentHex: "#FFBD0C",
    durationLabel: "1 min 08 s",
    hookLine: "Por que emoções positivas expandem nossa inteligência e constroem resiliência duradoura.",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: "Módulo 05 · Fechamento Brilhante",
        title: "Parabéns por chegar ao Módulo 05 da Formação 01!",
        highlightStat: "10 Emoções",
        highlightLabel: "que expandem repertórios",
        durationSec: 17,
        cameraMotion: "zoom-in",
        petalHex: "#FFBD0C",
        narrationPtBr:
          "Parabéns por chegar ao Módulo 05 — Broaden-and-Build e Hedonia versus Eudaimonia! Aqui fechamos a Formação 01 com chave de ouro, entendendo a ciência fascinante por trás de como emoções positivas abrem nossa mente e constroem recursos que duram por toda a vida.",
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Espiral Ascendente",
        kicker: "Barbara Fredrickson",
        title: "Ampliar o olhar para construir resiliência real",
        highlightStat: "Hedonia +",
        highlightLabel: "Eudaimonia em equilíbrio",
        durationSec: 17,
        cameraMotion: "pan-right",
        petalHex: "#D71765",
        narrationPtBr:
          "Segundo a teoria Broaden-and-Build de Barbara Fredrickson, alegria, gratidão, serenidade e admiração não são apenas sensações boas: elas ampliam nossa criatividade, aceleram a recuperação do estresse e fortalecem vínculos. E vamos ver como unir prazer consciente — Hedonia — com propósito profundo — Eudaimonia.",
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Estúdio Completo",
        kicker: "Diagrama · Flashcards · TEDs",
        title: "Vivencie a espiral positiva no seu dia a dia",
        highlightStat: "Diploma PDF",
        highlightLabel: "nas palestras TED do módulo",
        durationSec: 17,
        cameraMotion: "zoom-out",
        petalHex: "#00C2CB",
        narrationPtBr:
          "Na aba 01 Aprender, explore a Espiral Ascendente interativa e compare Hedonia e Eudaimonia lado a lado. Em seguida, celebre seu domínio com os Flashcards 3D, o Quiz, o Estúdio TED com diploma e a sua Trilha de Implementação para levar essa ciência para a vida real.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Concluir Formação",
        kicker: "Passo 01 · Aprender",
        title: "Vamos fechar a Formação 01 com brilho e propósito",
        highlightStat: "+500 FTs",
        highlightLabel: "conclusão do Módulo 05",
        durationSec: 17,
        cameraMotion: "pan-left",
        petalHex: "#4EAD2B",
        narrationPtBr:
          "Você está construindo um repertório que transforma a maneira de sentir, aprender e cuidar das pessoas ao seu redor. Toque em Começar em 01 Aprender e vamos celebrar juntos o quinto módulo!",
      },
    ],
  },
};

const PETAL_HEX_RING = ["#FEA917", "#00C2CB", "#D71765", "#4EAD2B", "#FFBD0C"] as const;

function parseModuleCoords(moduleId: string): { axisNumber: number; moduleNumber: number } {
  const match = moduleId.match(/m(\d+)-(\d+)/i);
  if (match) {
    return {
      axisNumber: Math.max(1, Math.min(7, Number(match[1]))),
      moduleNumber: Math.max(1, Math.min(5, Number(match[2]))),
    };
  }
  return { axisNumber: 1, moduleNumber: 1 };
}

/**
 * Retorna a narrativa cinematográfica de boas-vindas para qualquer módulo das 7 Formações.
 * Os 5 módulos da Formação 01 (m1-1 a m1-5) possuem roteiros autorais dedicados;
 * módulos das Formações 02 a 07 herdam automaticamente a mesma qualidade vocal e estrutura de 4 cenas.
 */
export function getCourseModuleWelcomeReel(
  moduleId: string,
  fallbackMeta?: { title?: string; subtitle?: string; scientist?: string },
): CourseModuleWelcomeReel {
  const normalized = moduleId.trim().toLowerCase();
  const exact = COURSE_MODULE_WELCOME_REELS[normalized];
  if (exact) return exact;

  const { axisNumber, moduleNumber } = parseModuleCoords(normalized);
  const accentHex = PETAL_HEX_RING[(moduleNumber - 1) % PETAL_HEX_RING.length];
  const title = fallbackMeta?.title || `Módulo 0${moduleNumber} · Formação 0${axisNumber}`;
  const scientist = fallbackMeta?.scientist || "Ciência da Felicidade Aplicada";
  const subtitle =
    fallbackMeta?.subtitle ||
    "Evidências científicas e práticas concretas para o florescimento humano.";

  return {
    moduleId: normalized || `m${axisNumber}-${moduleNumber}`,
    axisNumber,
    moduleNumber,
    moduleTitle: title,
    formationLabel: `Formação 0${axisNumber} · Módulo 0${moduleNumber}`,
    accentHex,
    durationLabel: "1 min 04 s",
    hookLine: subtitle,
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        shortLabel: "Boas-vindas",
        kicker: `Formação 0${axisNumber} · Módulo 0${moduleNumber}`,
        title: `Bem-vindo(a) a ${title}`,
        highlightStat: `Módulo 0${moduleNumber}`,
        highlightLabel: `Formação 0${axisNumber}`,
        durationSec: 16,
        cameraMotion: "zoom-in",
        petalHex: accentHex,
        narrationPtBr: `Olá! Que alegria receber você no Módulo 0${moduleNumber} da Formação 0${axisNumber}: ${title}. Prepare-se para unir curiosidade, ciência confiável e práticas simples que fazem diferença real no seu dia a dia.`,
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        shortLabel: "Essência Científica",
        kicker: scientist,
        title: subtitle,
        highlightStat: "Evidência",
        highlightLabel: "aplicada à vida real",
        durationSec: 16,
        cameraMotion: "pan-right",
        petalHex: "#00C2CB",
        narrationPtBr: `Neste módulo, dialogamos com referências como ${scientist} para traduzir descobertas científicas em escolhas conscientes. Você vai entender o porquê por trás de cada conceito e como aplicá-lo com leveza.`,
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        shortLabel: "Dinâmicas Ativas",
        kicker: "Estúdio Completo na Página",
        title: "Aprender, Flashcards 3D, VideoLab TED e Sra. AlegrIA",
        highlightStat: "10 dinâmicas",
        highlightLabel: "e diploma TED em PDF",
        durationSec: 16,
        cameraMotion: "zoom-out",
        petalHex: "#D71765",
        narrationPtBr:
          "Tudo acontece aqui dentro da página: comece pelo passo 01 Aprender com recursos visuais interativos, depois explore os Flashcards 3D, o Quiz, as palestras TED com diploma e o diálogo com a Sra. AlegrIA.",
      },
      {
        id: "scene-4",
        sceneNumber: 4,
        shortLabel: "Começar",
        kicker: "Passo 01 · Aprender",
        title: "Vamos dar o primeiro passo agora?",
        highlightStat: "+500 FTs",
        highlightLabel: "reconhecimento na jornada",
        durationSec: 16,
        cameraMotion: "pan-left",
        petalHex: "#4EAD2B",
        narrationPtBr:
          "Aproveite esta experiência no seu ritmo. Clique abaixo para iniciar em 01 Aprender e transformar conhecimento em bem-estar vivido!",
      },
    ],
  };
}

export function getCourseModuleWelcomeScene(
  moduleId: string,
  sceneId: string,
): { reel: CourseModuleWelcomeReel; scene: CourseModuleWelcomeScene } | null {
  const reel = getCourseModuleWelcomeReel(moduleId);
  const scene = reel.scenes.find((s) => s.id === sceneId);
  if (!scene) return null;
  return { reel, scene };
}
