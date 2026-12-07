import type { PermaDimension } from "@/lib/perma-assessment";

export interface PillarBrandVisual {
  pillar: PermaDimension;
  shortName: string;
  accentHex: string;
  brandGradientCss: string;
  borderRingClass: string;
  badgeTextClass: string;
  cinemaAlt: string;
  cinemaCaption: string;
  statHighlight: string;
  statSource: string;
}

export interface PillarNeuroQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PillarNeuroFlashcard {
  id: string;
  front: string;
  back: string;
  studyRef: string;
}

export interface PillarNeuroPack {
  pillar: PermaDimension;
  quiz: PillarNeuroQuizQuestion[];
  flashcards: PillarNeuroFlashcard[];
}

export const PILLAR_BRAND_VISUALS: Record<PermaDimension, PillarBrandVisual> = {
  P: {
    pillar: "P",
    shortName: "Emoções Positivas",
    accentHex: "#D96B16",
    brandGradientCss: "linear-gradient(125deg, #D96B16 0%, #F59E0B 52%, #0F766E 100%)",
    borderRingClass: "border-[#D96B16]/45 dark:border-[#F59E0B]/45",
    badgeTextClass: "text-[#B45309] dark:text-[#FBBF24]",
    cinemaAlt: "Jovens estudantes brasileiros rindo genuinamente em um pátio escolar ensolarado no fim de tarde",
    cinemaCaption: "Saborear pequenos momentos reais amplia o repertório criativo e reduz a ruminação.",
    statHighlight: "Ampliar & Construir",
    statSource: "Fredrickson (2001) · Emmons & McCullough (2003)",
  },
  E: {
    pillar: "E",
    shortName: "Engajamento & Flow",
    accentHex: "#2563EB",
    brandGradientCss: "linear-gradient(125deg, #2563EB 0%, #0F766E 55%, #F59E0B 100%)",
    borderRingClass: "border-[#2563EB]/45 dark:border-[#60A5FA]/45",
    badgeTextClass: "text-[#1D4ED8] dark:text-[#93C5FD]",
    cinemaAlt: "Estudante jovem brasileira em foco profundo desenhando e escrevendo em mesa de madeira iluminada por luz natural",
    cinemaCaption: "O estado de Flow nasce quando um desafio claro encontra sua habilidade ativa em monotarefa.",
    statHighlight: "Canal do Flow",
    statSource: "Csikszentmihalyi (1990) · Nakamura & Csikszentmihalyi (2002)",
  },
  R: {
    pillar: "R",
    shortName: "Relacionamentos",
    accentHex: "#E11D48",
    brandGradientCss: "linear-gradient(125deg, #E11D48 0%, #D96B16 55%, #F59E0B 100%)",
    borderRingClass: "border-[#E11D48]/45 dark:border-[#FB7185]/45",
    badgeTextClass: "text-[#BE123C] dark:text-[#FDA4AF]",
    cinemaAlt: "Três jovens amigos brasileiros conversando com escuta atenta e sorrisos genuínos em um café biblioteca ensolarado",
    cinemaCaption: "Vínculos aquecidos e escuta ativa são o preditor mais robusto de saúde e felicidade ao longo da vida.",
    statHighlight: "85 Anos de Evidência",
    statSource: "Waldinger & Schulz (2023) · Fowler & Christakis (2008)",
  },
  M: {
    pillar: "M",
    shortName: "Propósito & Significado",
    accentHex: "#7C3AED",
    brandGradientCss: "linear-gradient(125deg, #7C3AED 0%, #0F766E 55%, #D96B16 100%)",
    borderRingClass: "border-[#7C3AED]/45 dark:border-[#A78BFA]/45",
    badgeTextClass: "text-[#6D28D9] dark:text-[#C4B5FD]",
    cinemaAlt: "Estudantes brasileiros colaborando com uma mentora em uma horta comunitária escolar ensolarada",
    cinemaCaption: "Significado cresce quando você coloca seus talentos a serviço de algo que ultrapassa o próprio ego.",
    statHighlight: "Além do Próprio Ego",
    statSource: "Damon (2008) · Steger (2009) · Seligman (2011)",
  },
  A: {
    pillar: "A",
    shortName: "Realizações",
    accentHex: "#B45309",
    brandGradientCss: "linear-gradient(125deg, #F59E0B 0%, #D96B16 52%, #0F766E 100%)",
    borderRingClass: "border-[#D97706]/45 dark:border-[#FBBF24]/45",
    badgeTextClass: "text-[#B45309] dark:text-[#FCD34D]",
    cinemaAlt: "Estudante brasileira sorrindo com orgulho sereno ao concluir um projeto técnico em sua bancada de estudos",
    cinemaCaption: "Progresso consistente nasce de metas específicas, planos SE-ENTÃO e celebração de pequenas vitórias.",
    statHighlight: "Efeito d = 0,65",
    statSource: "Gollwitzer & Sheeran (2006) · Duckworth (2013)",
  },
  V: {
    pillar: "V",
    shortName: "Vitalidade",
    accentHex: "#0F766E",
    brandGradientCss: "linear-gradient(125deg, #0F766E 0%, #10B981 55%, #F59E0B 100%)",
    borderRingClass: "border-[#0F766E]/45 dark:border-[#2DD4BF]/45",
    badgeTextClass: "text-[#0F766E] dark:text-[#5EEAD4]",
    cinemaAlt: "Dois jovens brasileiros respirando fundo e se alongando em um parque arborizado na luz dourada da manhã",
    cinemaCaption: "Sono, movimento e expiração prolongada formam a base biológica que sustenta todos os outros pilares.",
    statHighlight: "Base Biológica",
    statSource: "Balban et al. (2023) · Suzuki (2017) · Walker (2017)",
  },
};

export const PILLAR_NEURO_PACKS: Record<PermaDimension, PillarNeuroPack> = {
  P: {
    pillar: "P",
    quiz: [
      {
        id: "nq_p_1",
        question:
          "Você tirou uma boa nota, conversou bem com amigos, mas um único comentário chato travou sua noite. O que explica isso segundo a ciência?",
        options: [
          "Falta de gratidão moral que precisa ser reprimida na força",
          "Viés de negatividade: o cérebro amplifica ameaças; práticas de Savoring e 3 Coisas Boas recalibram a atenção",
          "Sinal de que emoções positivas não funcionam em estudantes",
          "Prova de que você deve ignorar qualquer sentimento desconfortável",
        ],
        correctIndex: 1,
        explanation:
          "Nosso cérebro prioriza ameaças por sobrevivência. A teoria Broaden-and-Build (Fredrickson, 2001) mostra que saborear detalhes positivos expande a atenção sem cair em positividade tóxica.",
      },
      {
        id: "nq_p_2",
        question:
          "Qual detalhe torna o exercício '3 Coisas Boas' (Seligman et al., 2005) cientificamente mais eficaz?",
        options: [
          "Escrever apenas frases genéricas como 'sou grato por tudo'",
          "Registrar eventos específicos e anotar POR QUE cada momento bom aconteceu",
          "Fazer somente em dias perfeitos sem nenhum problema",
          "Postar publicamente nas redes sociais para ganhar curtidas",
        ],
        correctIndex: 1,
        explanation:
          "A especificidade causal ('por que isso aconteceu?') treina o cérebro a reconhecer agência pessoal e apoio real, gerando impacto mensurável semanas depois.",
      },
    ],
    flashcards: [
      {
        id: "nf_p_1",
        front: "O que é Savoring (Saborear) e por que ele freia a adaptação hedônica?",
        back: "É prestar atenção sensorial deliberada a um momento agradável enquanto ele acontece. Isso retarda o 'acostumar-se rápido demais' e prolonga o registro emocional na memória.",
        studyRef: "Bryant & Veroff (2007)",
      },
      {
        id: "nf_p_2",
        front: "Diferença entre Pilar P saudável e Positividade Tóxica",
        back: "Pilar P saudável acolhe emoções difíceis com honestidade e cultiva micro-momentos genuínos de calma, alegria e gratidão. Positividade tóxica nega a dor real.",
        studyRef: "Fredrickson (2001) · Susan David (2017)",
      },
    ],
  },
  E: {
    pillar: "E",
    quiz: [
      {
        id: "nq_e_1",
        question:
          "Segundo Mihaly Csikszentmihalyi, em qual condição psicológica o estado de Flow acontece?",
        options: [
          "Quando a tarefa é fácil demais e exige zero esforço",
          "Quando há equilíbrio entre um desafio estimulante e suas habilidades ativas, com meta clara",
          "Quando você faz 4 tarefas ao mesmo tempo ouvindo notificações",
          "Apenas em férias, nunca durante estudos ou criação",
        ],
        correctIndex: 1,
        explanation:
          "Desafio muito acima da habilidade gera ansiedade; muito abaixo gera tédio. O Flow nasce na zona de equilíbrio com foco indiviso e feedback claro.",
      },
      {
        id: "nq_e_2",
        question:
          "Por que 20 minutos de rolagem passiva no feed costumam drenar mais energia do que 20 minutos criando algo?",
        options: [
          "Porque telas queimam toda a glicose do cérebro instantaneamente",
          "Porque lazer passivo oferece baixa absorção ativa e alta comparação social, enquanto atividades ativas geram Flow",
          "Porque jovens não gostam de usar tecnologia",
          "Porque a criatividade não consome atenção",
        ],
        correctIndex: 1,
        explanation:
          "Estudos de amostragem de experiência mostram que atividades ativas (tocar, desenhar, programar, praticar esporte, conversar) produzem muito mais bem-estar do que consumo passivo.",
      },
    ],
    flashcards: [
      {
        id: "nf_e_1",
        front: "O que é o 'custo de alternância' (switching cost) na atenção?",
        back: "Cada vez que você olha uma notificação no meio do estudo, parte da atenção fica 'presa' na tarefa anterior (resíduo de atenção), derrubando compreensão e Flow.",
        studyRef: "Leroy (2009) · Csikszentmihalyi (1990)",
      },
      {
        id: "nf_e_2",
        front: "Como usar Forças de Assinatura (VIA) para entrar em Flow mais rápido?",
        back: "Escolhendo uma força natural sua (ex.: curiosidade, humor, criatividade) e aplicando-a de um jeito novo numa tarefa escolar ou projeto da semana.",
        studyRef: "Seligman (2004/2011)",
      },
    ],
  },
  R: {
    pillar: "R",
    quiz: [
      {
        id: "nq_r_1",
        question:
          "Qual foi a descoberta central dos 85 anos do Estudo de Harvard sobre Desenvolvimento Adulto?",
        options: [
          "Fama e renda alta na juventude garantem saúde mental aos 80 anos",
          "A qualidade e o calor dos nossos relacionamentos são o maior preditor de felicidade e longevidade",
          "Ter milhares de seguidores substitui vínculos presenciais profundos",
          "Conflitos significam automaticamente que uma amizade acabou",
        ],
        correctIndex: 1,
        explanation:
          "Robert Waldinger e equipe mostraram que conexões seguras protegem o cérebro e o corpo contra o estresse crônico muito mais do que status ou patrimônio.",
      },
      {
        id: "nq_r_2",
        question:
          "Um amigo conta super animado que passou numa seleção. Qual resposta exemplifica a Resposta Ativa-Construtiva (ACR)?",
        options: [
          "'Legal!' e volta imediatamente para o celular",
          "'Parabéns! Mas toma cuidado porque agora você vai ter bem menos tempo livre'",
          "'Que demais! Conta como foi a hora em que você recebeu a notícia — você se dedicou muito para isso!'",
          "'Eu também quase passei numa coisa parecida ano passado'",
        ],
        correctIndex: 2,
        explanation:
          "Shelly Gable demonstrou que celebrar sinceramente as vitórias do outro (ACR) fortalece a confiança e a satisfação relacional ainda mais do que apenas consolar em momentos tristes.",
      },
    ],
    flashcards: [
      {
        id: "nf_r_1",
        front: "O que revela a pesquisa de Contágio Social (Christakis & Fowler, 2008)?",
        back: "A felicidade se propaga em redes reais até 3 graus de separação: um amigo próximo mais feliz eleva em ~15% sua probabilidade de florescer também.",
        studyRef: "Fowler & Christakis (2008, BMJ)",
      },
      {
        id: "nf_r_2",
        front: "Os 4 passos práticos da Comunicação Não-Violenta (CNV)",
        back: "1) Observação sem julgamento · 2) Sentimento real · 3) Necessidade por trás · 4) Pedido claro e realizável.",
        studyRef: "Marshall Rosenberg · Pilar R",
      },
    ],
  },
  M: {
    pillar: "M",
    quiz: [
      {
        id: "nq_m_1",
        question:
          "Muitos jovens acham que 'propósito' significa decidir toda a carreira aos 16 anos. O que a pesquisa de William Damon mostra?",
        options: [
          "Propósito exige escolher uma profissão fixa ainda no ensino médio",
          "Propósito jovem nasce de pequenas contribuições reais que unem o que importa para você ao bem de outras pessoas",
          "Propósito só aparece depois da aposentadoria",
          "Propósito é o mesmo que ganhar um salário alto",
        ],
        correctIndex: 1,
        explanation:
          "Propósito é construído em movimento ('causa de 1 centímetro'): ajudar um colega, melhorar a turma ou cuidar de uma causa local já ativa senso de significado.",
      },
      {
        id: "nq_m_2",
        question:
          "Por que atos de bondade e gasto pró-social aumentam o bem-estar de quem ajuda (Dunn, Aknin & Norton)?",
        options: [
          "Apenas quando o valor doado é muito alto",
          "Quando a ajuda é voluntária, cria conexão real e permite perceber o impacto positivo gerado",
          "Somente quando a pessoa recebe um prêmio público em troca",
          "Porque reduz a necessidade de dormir",
        ],
        correctIndex: 1,
        explanation:
          "Elizabeth Dunn e Michael Norton mostraram que autonomia + conexão + impacto visível transformam pequenos gestos generosos em um poderoso motor de significado.",
      },
    ],
    flashcards: [
      {
        id: "nf_m_1",
        front: "Qual a diferença entre Hedonia (prazer) e Eudaimonia (significado)?",
        back: "Hedonia busca conforto e prazer imediato; Eudaimonia nasce de viver alinhado a valores, virtudes e contribuição — e sustenta resiliência nos dias difíceis.",
        studyRef: "Seligman (2004/2011) · Steger (2009)",
      },
      {
        id: "nf_m_2",
        front: "Regra prática da 'Causa de 1 Centímetro'",
        back: "Em vez de esperar um grande destino épico, escolha 1 micro-gesto semanal que melhore o dia de alguém na escola, família ou bairro.",
        studyRef: "Damon (2008) · Pilar M",
      },
    ],
  },
  A: {
    pillar: "A",
    quiz: [
      {
        id: "nq_a_1",
        question:
          "Por que apenas imaginar um futuro perfeito pode atrapalhar a ação, segundo Gabriele Oettingen (WOOP)?",
        options: [
          "Porque sonhar é proibido pela Psicologia Positiva",
          "Porque fantasiar o sucesso relaxa o cérebro como se a meta já tivesse sido cumprida; contrastar com o obstáculo interno + plano SE-ENTÃO ativa energia real",
          "Porque metas não funcionam para adolescentes",
          "Porque a força de vontade é 100% genética",
        ],
        correctIndex: 1,
        explanation:
          "O Contraste Mental com Intenções de Implementação (WOOP) une desejo + melhor resultado + obstáculo interno + plano SE-ENTÃO, com efeito médio-alto (d ≈ 0,65).",
      },
      {
        id: "nq_a_2",
        question:
          "Na pesquisa de Angela Duckworth sobre Garra (Grit) e BJ Fogg sobre Tiny Habits, o que faz hábitos sobreviverem à rotina?",
        options: [
          "Esperar um pico raro de motivação gigante para começar tudo de uma vez",
          "Combinar constância de longo prazo com passos iniciais minúsculos ancorados em gatilhos claros",
          "Comparar sua produtividade toda hora com a dos colegas",
          "Estudar 6 horas seguidas sem pausa na véspera da prova",
        ],
        correctIndex: 1,
        explanation:
          "BJ Fogg demonstra que diminuir a fricção inicial (Tiny Habits) e celebrar imediatamente constrói a constância que alimenta a Garra ao longo dos meses.",
      },
    ],
    flashcards: [
      {
        id: "nf_a_1",
        front: "Fórmula SE-ENTÃO (Implementation Intentions)",
        back: "'SE [situação/obstáculo específico acontecer], ENTÃO eu vou [ação concreta de 2 minutos]'. Automatiza a decisão antes do cansaço vencer.",
        studyRef: "Gollwitzer & Sheeran (2006)",
      },
      {
        id: "nf_a_2",
        front: "Por que a 'Lista do Feito!' (Done List) vence o perfeccionismo?",
        back: "Registrar pequenas entregas concluídas gera evidência concreta de autoeficácia, interrompendo a sensação falsa de 'não fiz nada hoje'.",
        studyRef: "Amabile & Kramer (2011) · Pilar A",
      },
    ],
  },
  V: {
    pillar: "V",
    quiz: [
      {
        id: "nq_v_1",
        question:
          "Por que alongar a expiração (ex.: inspirar 4s, expirar 6s ou Suspiro Fisiológico) acalma o corpo em menos de 1 minuto?",
        options: [
          "Porque aumenta instantaneamente a adrenalina no sangue",
          "Porque estimula o nervo vago e o sistema nervoso parassimpático, desacelerando a frequência cardíaca",
          "Porque apaga as memórias do dia anterior",
          "Funciona apenas se feito por mais de 2 horas seguidas",
        ],
        correctIndex: 1,
        explanation:
          "Balban, Huberman & Spiegel (2023, Cell Reports Medicine) mostraram que protocolos breves com foco na expiração melhoram o humor e reduzem a ativação fisiológica rapidamente.",
      },
      {
        id: "nq_v_2",
        question:
          "O que a neurocientista Wendy Suzuki descobriu sobre o impacto imediato de uma única sessão de movimento físico no cérebro?",
        options: [
          "Os efeitos só aparecem após 3 anos de treino intenso",
          "Eleva imediatamente dopamina, serotonina e noradrenalina, melhora o foco por horas e fortalece hipocampo e córtex pré-frontal",
          "Melhora apenas os músculos das pernas, sem efeito na memória",
          "Substitui completamente a necessidade de sono",
        ],
        correctIndex: 1,
        explanation:
          "O exercício é o hábito mais transformador para a neuroplasticidade jovem: protege o cérebro do estresse e melhora atenção, humor e aprendizagem.",
      },
    ],
    flashcards: [
      {
        id: "nf_v_1",
        front: "Efeito do Sono (Matthew Walker) sobre o Pilar P e E",
        back: "Privação de sono aumenta em até 60% a reatividade da amígdala (mais irritabilidade e ansiedade) e derruba a consolidação da memória escolar.",
        studyRef: "Walker (2017) · Pilar V",
      },
      {
        id: "nf_v_2",
        front: "Protocolo Luz Solar Matinal + Movimento",
        back: "Expor os olhos à luz natural nos primeiros 30–60 min após acordar calibra o relógio circadiano, facilitando energia de dia e melatonina à noite.",
        studyRef: "Cronobiologia · Pilar V",
      },
    ],
  },
};

/**
 * Empirical interdependency weights across PERMA+V pillars (Butler & Kern, 2016; Seligman, 2018).
 * Strengthening one pillar creates a realistic secondary ripple on connected dimensions.
 */
const CASCADE_WEIGHTS: Record<PermaDimension, Partial<Record<PermaDimension, number>>> = {
  P: { E: 0.35, R: 0.4, M: 0.25, A: 0.3, V: 0.25 },
  E: { P: 0.35, A: 0.5, M: 0.3, R: 0.2, V: 0.15 },
  R: { P: 0.45, M: 0.45, V: 0.3, E: 0.2, A: 0.2 },
  M: { P: 0.3, R: 0.4, A: 0.45, E: 0.35, V: 0.2 },
  A: { P: 0.35, E: 0.4, M: 0.35, R: 0.15, V: 0.15 },
  V: { P: 0.45, E: 0.45, A: 0.4, R: 0.3, M: 0.2 },
};

export interface PermaCascadeResult {
  projected: Record<PermaDimension, number>;
  deltas: Record<PermaDimension, number>;
  baseOverall: number;
  projectedOverall: number;
  overallGain: number;
  strongestRipplePillar: PermaDimension;
}

export function computePermaCascadeImpact(
  baseScores: Record<PermaDimension, number>,
  boostPillar: PermaDimension,
  boostAmount: number,
): PermaCascadeResult {
  const dims: PermaDimension[] = ["P", "E", "R", "M", "A", "V"];
  const safeBoost = Math.max(0, Math.min(4, boostAmount));
  const weights = CASCADE_WEIGHTS[boostPillar];

  const projected = {} as Record<PermaDimension, number>;
  const deltas = {} as Record<PermaDimension, number>;

  let strongestRipplePillar: PermaDimension = boostPillar === "P" ? "R" : "P";
  let strongestRippleVal = -1;

  for (const d of dims) {
    const base = Math.max(1, Math.min(10, baseScores[d] ?? 6));
    const rawGain = d === boostPillar ? safeBoost : safeBoost * (weights[d] ?? 0.2);
    const nextVal = Number(Math.min(10, base + rawGain).toFixed(1));
    const actualDelta = Number((nextVal - base).toFixed(1));
    projected[d] = nextVal;
    deltas[d] = actualDelta;

    if (d !== boostPillar && actualDelta > strongestRippleVal) {
      strongestRippleVal = actualDelta;
      strongestRipplePillar = d;
    }
  }

  const baseOverall = Number(
    (dims.reduce((acc, d) => acc + (baseScores[d] ?? 6), 0) / dims.length).toFixed(1),
  );
  const projectedOverall = Number(
    (dims.reduce((acc, d) => acc + projected[d], 0) / dims.length).toFixed(1),
  );

  return {
    projected,
    deltas,
    baseOverall,
    projectedOverall,
    overallGain: Number((projectedOverall - baseOverall).toFixed(1)),
    strongestRipplePillar,
  };
}

export function computeBossRemainingHp(
  totalSeconds: number,
  secondsLeft: number,
  checkedStepsCount: number,
  totalSteps: number,
  isDefeated: boolean,
): number {
  if (isDefeated) return 0;
  const safeTotalSec = Math.max(1, totalSeconds);
  const timerProgress = Math.max(0, Math.min(1, (safeTotalSec - secondsLeft) / safeTotalSec));
  const stepProgress =
    totalSteps > 0 ? Math.max(0, Math.min(1, checkedStepsCount / totalSteps)) : 0;
  // Timer drives up to 60% of damage; completing practical steps drives up to 40%
  const damagePercent = Math.round((timerProgress * 0.6 + stepProgress * 0.4) * 100);
  return Math.max(0, 100 - damagePercent);
}
