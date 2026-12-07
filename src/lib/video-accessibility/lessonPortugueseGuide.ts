/**
 * Guia Narrado em Português (PT-BR) para todas as 31 Videoaulas da Formação Ciência do Bem-Estar
 *
 * Permite ao estudante:
 * 1) Ouvir a síntese pedagógica da aula em voz natural PT-BR antes ou durante o vídeo
 * 2) Acompanhar 3 pontos-chave em português enquanto assiste ao vídeo com legendas
 * 3) Levar uma micro-ação prática imediata para a rotina
 */

import {
  modules,
  videoLessons,
  type VideoLesson,
} from "../../data/courseData";

export interface LessonPortugueseGuide {
  readonly lessonId: string;
  readonly moduleId: string;
  readonly order: number;
  readonly titlePt: string;
  readonly titleEn: string;
  readonly duration: string;
  readonly coreExplanationPtBr: string;
  readonly watchForPoints: readonly [string, string, string];
  readonly practicalTakeawayPtBr: string;
  readonly narrationSegments: readonly string[];
}

interface LessonEnrichmentOverride {
  readonly coreExplanationPtBr: string;
  readonly watchForPoints: readonly [string, string, string];
  readonly practicalTakeawayPtBr: string;
}

const MODULE_CONTEXT_MAP: Record<
  string,
  {
    readonly focusPtBr: string;
    readonly defaultPoints: readonly [string, string, string];
    readonly defaultActionPtBr: string;
  }
> = {
  mentiras: {
    focusPtBr:
      "Neste primeiro módulo, a professora Laurie Santos desmonta as falsas crenças sobre felicidade — mostrando com pesquisas que notas perfeitas, status, corpo ideal e bens materiais não sustentam bem-estar duradouro.",
    defaultPoints: [
      "Observe como a intuição sobre o que nos fará felizes costuma falhar (fenômeno do Miswanting).",
      "Repare na diferença entre apenas saber a teoria e mudar comportamentos reais no dia a dia.",
      "Note quais evidências científicas substituem promessas vazias por hábitos de bem-estar.",
    ],
    defaultActionPtBr:
      "Anote uma expectativa que você sempre achou que traria felicidade permanente e teste se ela realmente sustenta seu bem-estar.",
  },
  expectativas: {
    focusPtBr:
      "Neste segundo módulo, entendemos por que nossa mente nos prega peças — através da adaptação hedônica, da comparação social constante e da tendência de prever mal nossas emoções futuras.",
    defaultPoints: [
      "Acompanhe como o cérebro avalia conquistas sempre por comparação, nunca em valor absoluto.",
      "Observe como novidades perdem o brilho rapidamente na esteira da adaptação hedônica.",
      "Identifique como o viés de impacto nos faz exagerar o efeito emocional de eventos futuros.",
    ],
    defaultActionPtBr:
      "Perceba hoje em qual momento você se comparou com alguém nas redes sociais e redirecione sua atenção para algo concreto que valoriza.",
  },
  rewirements: {
    focusPtBr:
      "Neste terceiro módulo, passamos dos mitos para as práticas cientificamente comprovadas: forças de caráter, gentileza, conexões sociais autênticas, abundância de tempo, sono e movimento físico.",
    defaultPoints: [
      "Veja quais comportamentos simples produzem ganhos reais e duradouros de bem-estar.",
      "Observe por que investir em conexões humanas e gentileza supera gastos materiais consigo mesmo.",
      "Repare na relação direta entre sono regular, movimento corporal e regulação emocional.",
    ],
    defaultActionPtBr:
      "Escolha um pequeno gesto de conexão ou gentileza para colocar em prática ainda hoje com um amigo, familiar ou colega.",
  },
  hacks: {
    focusPtBr:
      "Neste quarto módulo, aprendemos estratégias práticas para driblar os vieses da mente: investir em experiências, praticar saboreio (savoring), resetar pontos de referência e treinar atenção plena.",
    defaultPoints: [
      "Observe por que experiências compartilhadas geram memórias mais duradouras do que objetos.",
      "Veja como o savoring desacelera o piloto automático e prolonga emoções positivas.",
      "Acompanhe como a atenção plena reduz a mente errante e o excesso de ruminação.",
    ],
    defaultActionPtBr:
      "Reserve três minutos hoje para saborear uma atividade simples sem celular, prestando atenção plena aos detalhes sensoriais.",
  },
  habitos: {
    focusPtBr:
      "Neste quinto módulo, transformamos conhecimento em rotina real usando desenho de ambiente, intenções de implementação e o método WOOP para vencer obstáculos concretos.",
    defaultPoints: [
      "Veja por que depender apenas de força de vontade falha diante de ambientes cheios de distração.",
      "Acompanhe os quatro passos do WOOP: Desejo, Resultado, Obstáculo e Plano 'se... então...'.",
      "Observe como pequenos ajustes no ambiente tornam o hábito saudável o caminho mais fácil.",
    ],
    defaultActionPtBr:
      "Escreva um plano 'Se [obstáculo], então vou [ação curta]' para proteger um hábito de bem-estar nesta semana.",
  },
};

const LESSON_SPECIFIC_GUIDES: Record<string, LessonEnrichmentOverride> = {
  v1: {
    coreExplanationPtBr:
      "Na abertura do curso, a Dra. Laurie Santos apresenta a proposta central da Ciência do Bem-Estar: aprender o que a psicologia realmente descobriu sobre felicidade e, acima de tudo, colocar essas descobertas em prática na vida cotidiana.",
    watchForPoints: [
      "Por que nossa intuição emocional frequentemente nos leva a buscar felicidade nos lugares errados.",
      "A diferença entre assistir a aulas sobre bem-estar e realmente treinar novos hábitos.",
      "Como o curso combina evidências científicas com pequenos desafios práticos semanais.",
    ],
    practicalTakeawayPtBr:
      "Antes de avançar, escreva em uma frase o que você espera transformar na sua rotina ao longo destes 5 módulos.",
  },
  v3: {
    coreExplanationPtBr:
      "Esta aula apresenta a Falácia de G.I. Joe: a falsa ideia de que apenas conhecer um conceito científico já basta para mudar nosso comportamento. Saber o que faz bem é menos da metade do caminho — o segredo está na prática repetida.",
    watchForPoints: [
      "O exemplo da ilusão de ótica: mesmo sabendo que duas linhas são iguais, o olho continua enganado.",
      "Por que saber que comparação social faz mal não impede o cérebro de se comparar automaticamente.",
      "Como transformar informação teórica em ações concretas que reprogramam hábitos.",
    ],
    practicalTakeawayPtBr:
      "Identifique algo que você já sabe que faz bem (como dormir melhor ou pausar o celular) e dê um passo minúsculo de execução hoje.",
  },
  v5: {
    coreExplanationPtBr:
      "A aula analisa a relação entre dinheiro e felicidade com base nos estudos de Kahneman e Deaton (e refinada depois por Killingsworth, Kahneman e Mellers em 2023): suprir necessidades básicas importa muito, mas dinheiro sozinho não resolve sofrimento emocional profundo.",
    watchForPoints: [
      "A diferença entre avaliação geral de vida e bem-estar emocional sentido no dia a dia.",
      "Por que aumentar ganhos sem mudar rotina, vínculos e propósito traz retornos limitados.",
      "Como alinhar escolhas financeiras com segurança, autonomia e experiências significativas.",
    ],
    practicalTakeawayPtBr:
      "Reflita sobre um momento recente de grande alegria: quanto ele custou em dinheiro e quanto envolveu presença ou companhia?",
  },
  v7: {
    coreExplanationPtBr:
      "A Dra. Laurie Santos resume as quatro características irritantes da mente humana que sabotam nossa alegria: intuições equivocadas, pontos de referência distorcidos, adaptação hedônica acelerada e pouca consciência de que nos adaptamos.",
    watchForPoints: [
      "Por que o cérebro funciona melhor para sobrevivência do que para felicidade automática.",
      "Como pontos de referência irreais (como vitrines e redes sociais) rebaixam nossa satisfação.",
      "Por que esquecemos rapidamente o quanto já nos acostumamos a conquistas passadas.",
    ],
    practicalTakeawayPtBr:
      "Escolha uma das quatro armadilhas mentais apresentadas na aula e observe em que situação ela aparece na sua semana.",
  },
  v19: {
    coreExplanationPtBr:
      "Aqui descobrimos o poder das forças de caráter pessoais (VIA): quando usamos nossos talentos naturais com propósito, entramos com mais frequência no estado de Flow — imersão profunda onde o tempo passa leve e o engajamento floresce.",
    watchForPoints: [
      "A diferença entre tarefas que drenam energia e atividades alinhadas às suas forças de caráter.",
      "Como o equilíbrio entre desafio e habilidade ativa o estado de Flow.",
      "Por que usar uma força pessoal de forma nova no trabalho ou nos estudos eleva o bem-estar.",
    ],
    practicalTakeawayPtBr:
      "Escolha uma força sua (como curiosidade, criatividade, gentileza ou perseverança) e use-a intencionalmente em uma tarefa hoje.",
  },
  v29: {
    coreExplanationPtBr:
      "Esta aula ensina o método científico WOOP, criado pela psicóloga Gabriele Oettingen: em vez de apenas sonhar com o resultado positivo, antecipamos o principal obstáculo interno e criamos um plano automático 'se... então...'.",
    watchForPoints: [
      "Os 4 passos práticos: Wish (Desejo), Outcome (Resultado), Obstacle (Obstáculo) e Plan (Plano).",
      "Por que imaginar obstáculos reais fortalece a motivação em vez de enfraquecê-la.",
      "Como formular frases curtas de intenção de implementação para agir no momento crítico.",
    ],
    practicalTakeawayPtBr:
      "Monte agora seu WOOP em 4 linhas para uma meta importante dos próximos 7 dias.",
  },
};

function splitIntoSafeTtsSegments(parts: readonly string[], maxLen = 210): string[] {
  const segments: string[] = [];

  for (const raw of parts) {
    const clean = raw.replace(/\s+/g, " ").trim();
    if (!clean) continue;

    if (clean.length <= maxLen) {
      segments.push(clean);
      continue;
    }

    const sentences = clean.split(/(?<=[.!?])\s+/);
    let buffer = "";

    for (const sentence of sentences) {
      const candidate = buffer ? `${buffer} ${sentence}` : sentence;
      if (candidate.length <= maxLen) {
        buffer = candidate;
      } else {
        if (buffer) segments.push(buffer);
        if (sentence.length <= maxLen) {
          buffer = sentence;
        } else {
          // Hard split long clause cleanly on word boundary
          const words = sentence.split(" ");
          let chunk = "";
          for (const w of words) {
            const next = chunk ? `${chunk} ${w}` : w;
            if (next.length <= maxLen) {
              chunk = next;
            } else {
              if (chunk) segments.push(chunk);
              chunk = w;
            }
          }
          buffer = chunk;
        }
      }
    }

    if (buffer) segments.push(buffer);
  }

  return segments;
}

export function getLessonPortugueseGuide(lesson: VideoLesson): LessonPortugueseGuide {
  const override = LESSON_SPECIFIC_GUIDES[lesson.id];
  const modCtx = MODULE_CONTEXT_MAP[lesson.module] ?? MODULE_CONTEXT_MAP.mentiras;
  const modMeta = modules.find((m) => m.id === lesson.module);

  const coreExplanationPtBr =
    override?.coreExplanationPtBr ??
    `Na aula "${lesson.titlePt}", a Dra. Laurie Santos aborda o seguinte tema central: ${lesson.summary} ${modCtx.focusPtBr}`;

  const watchForPoints = override?.watchForPoints ?? modCtx.defaultPoints;
  const practicalTakeawayPtBr =
    override?.practicalTakeawayPtBr ?? modCtx.defaultActionPtBr;

  const narrationSegments = splitIntoSafeTtsSegments([
    `Aula ${lesson.order}${modMeta ? ` do Módulo ${modMeta.number}` : ""}: ${lesson.titlePt}.`,
    coreExplanationPtBr,
    `Três pontos para observar durante o vídeo: Primeiro, ${watchForPoints[0]}`,
    `Segundo, ${watchForPoints[1]}`,
    `Terceiro, ${watchForPoints[2]}`,
    `Aplicação prática para hoje: ${practicalTakeawayPtBr}`,
  ]);

  return {
    lessonId: lesson.id,
    moduleId: lesson.module,
    order: lesson.order,
    titlePt: lesson.titlePt,
    titleEn: lesson.title,
    duration: lesson.duration,
    coreExplanationPtBr,
    watchForPoints,
    practicalTakeawayPtBr,
    narrationSegments,
  };
}

export function getAllLessonPortugueseGuides(): readonly LessonPortugueseGuide[] {
  return videoLessons.map((lesson) => getLessonPortugueseGuide(lesson));
}
