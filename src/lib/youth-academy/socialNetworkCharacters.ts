import { simulateSocialContagion } from "./articleLearningEngine";

export type SocialDegree = 0 | 1 | 2 | 3;

export interface KindnessGesture {
  id: string;
  label: string;
  shortTitle: string;
  contextTag: string;
  actionDescription: string;
  humorNote: string;
  primaryTargetIds: string[];
  waveBonus: number;
}

export interface LivingNetworkCharacter {
  id: string;
  name: string;
  role: string;
  environment: "Você" | "Escola" | "Família" | "Comunidade";
  degree: SocialDegree;
  /** Position in 760x440 SVG living network canvas */
  x: number;
  y: number;
  /** Optional 3D studio portrait image URL (primary 6 characters) */
  portraitUrl?: string;
  /** Fallback 2-letter monogram & halo gradient for satellite characters */
  initials: string;
  accentHex: string;
  parentIds: string[];
  /** Portuguese narrative explaining how the ripple reaches this real-life person */
  rippleStoryPt: string;
  humorLinePt: string;
  scienceLinkPt: string;
}

export const KINDNESS_GESTURES: KindnessGesture[] = [
  {
    id: "dona_cida_nome",
    label: "Agradecer pelo nome à Dona Cida no refeitório",
    shortTitle: "Gratidão no Refeitório",
    contextTag: "Escola · Reconhecimento",
    actionDescription:
      "Em vez de passar no piloto automático olhando a tela, você olha nos olhos, chama Dona Cida pelo nome e elogia o almoço.",
    humorNote:
      "Custa 4 segundos, 0 reais e gera mais dopamina social real do que 50 curtidas anônimas.",
    primaryTargetIds: ["dona_cida", "bia", "seu_joao", "mae_helena"],
    waveBonus: 1.08,
  },
  {
    id: "seu_joao_bom_dia",
    label: "Dar um bom-dia genuíno ao Seu João na portaria",
    shortTitle: "Sorriso na Portaria",
    contextTag: "Escola · Presença",
    actionDescription:
      "Você tira um lado do fone ao entrar no portão, pergunta como o Seu João está e deseja um ótimo dia.",
    humorNote:
      "Tirar o fone por 8 segundos parece missão nível lendário às 7h da manhã, mas muda o clima da escola inteira.",
    primaryTargetIds: ["seu_joao", "bia", "dona_cida", "mae_helena"],
    waveBonus: 1.05,
  },
  {
    id: "ouvir_bia_sem_celular",
    label: "Ouvir a Bia de verdade com o celular guardado",
    shortTitle: "Escuta Sem Tela",
    contextTag: "Amizade · Vínculo",
    actionDescription:
      "No intervalo, você vira o celular para baixo na mochila e escuta a Bia desabafar sem interromper.",
    humorNote:
      "Atenção indivisa em 2026 é praticamente um superpoder raro — seu amigo sente na hora.",
    primaryTargetIds: ["bia", "mae_helena", "dona_cida", "seu_joao"],
    waveBonus: 1.12,
  },
];

export const LIVING_NETWORK_CHARACTERS: LivingNetworkCharacter[] = [
  {
    id: "voce",
    name: "Você",
    role: "Estudante Protagonista",
    environment: "Você",
    degree: 0,
    x: 380,
    y: 220,
    portraitUrl: "/src/assets/images/conn_char_student_1795873756186.jpg",
    initials: "VC",
    accentHex: "#F59E0B",
    parentIds: [],
    rippleStoryPt:
      "Tudo começa aqui: uma micro-escolha intencional sua (um sorriso, uma escuta real ou um obrigado sincero) dispara uma onda mensurável pela rede.",
    humorLinePt:
      "Sem precisar virar coach nem palestrar no pátio: pequenos gestos humanos já ligam o efeito dominó.",
    scienceLinkPt:
      "Ponto de origem (0º grau) no modelo de redes sociais longitudinais de Fowler & Christakis (BMJ, 2008).",
  },
  /* ── 1º GRAU (+15%) ── */
  {
    id: "bia",
    name: "Bia",
    role: "Melhor Amiga da Turma",
    environment: "Escola",
    degree: 1,
    x: 242,
    y: 122,
    portraitUrl: "/src/assets/images/conn_char_friend_1795873756955.jpg",
    initials: "BI",
    accentHex: "#0F766E",
    parentIds: ["voce"],
    rippleStoryPt:
      "Bia sente seu acolhimento direto no intervalo. Menos tensa com a prova, ela relaxa os ombros e já chega na aula seguinte acolhendo outros colegas.",
    humorLinePt:
      "Bônus desbloqueado: vocês finalmente riem de algo fora do feed do celular.",
    scienceLinkPt:
      "1º grau (amigo próximo presencial): associação média de +15% na probabilidade de melhora do bem-estar.",
  },
  {
    id: "dona_cida",
    name: "Dona Cida",
    role: "Merendeira da Escola",
    environment: "Escola",
    degree: 1,
    x: 518,
    y: 122,
    portraitUrl: "/src/assets/images/conn_char_merendeira_1795873757940.jpg",
    initials: "DC",
    accentHex: "#0F766E",
    parentIds: ["voce"],
    rippleStoryPt:
      "Quando você agradece pelo nome, Dona Cida se sente vista e respeitada. O sorriso dela contagia a fila inteira do refeitório e o turno da tarde.",
    humorLinePt:
      "Dona Cida lembra de quem trata bem a cozinha — e o astral do refeitório sobe uns +40 pontos.",
    scienceLinkPt:
      "1º grau (laço cotidiano presencial): micro-interações gentis frequentes fortalecem o clima escolar coletivo.",
  },
  {
    id: "seu_joao",
    name: "Seu João",
    role: "Vigilante / Porteiro",
    environment: "Escola",
    degree: 1,
    x: 242,
    y: 318,
    portraitUrl: "/src/assets/images/conn_char_porteiro_1795873760008.jpg",
    initials: "SJ",
    accentHex: "#0F766E",
    parentIds: ["voce"],
    rippleStoryPt:
      "Um bom-dia olhando nos olhos logo cedo muda o ritmo do portão. Seu João recebe os próximos 80 estudantes com ainda mais calor humano.",
    humorLinePt:
      "Ele sabe o nome de metade do bairro e percebe quando alguém chega diferente — gentileza com ele ecoa longe.",
    scienceLinkPt:
      "1º grau (contato regular próximo): a proximidade física frequente amplifica a transmissão emocional.",
  },
  {
    id: "mae_helena",
    name: "Helena",
    role: "Sua Mãe em Casa",
    environment: "Família",
    degree: 1,
    x: 518,
    y: 318,
    portraitUrl: "/src/assets/images/conn_char_familia_1795873760512.jpg",
    initials: "MH",
    accentHex: "#0F766E",
    parentIds: ["voce"],
    rippleStoryPt:
      "Você chega em casa mais regulado(a) e conta algo bom do dia no jantar. Sua mãe respira aliviada depois de um dia puxado no trabalho.",
    humorLinePt:
      "Plot twist doméstico: ninguém começou uma discussão sobre a toalha molhada em cima da cama.",
    scienceLinkPt:
      "1º grau familiar: laços domésticos próximos mostram forte sincronia afetiva cotidiana.",
  },

  /* ── 2º GRAU (+10%) ── */
  {
    id: "prof_marina",
    name: "Prof. Marina",
    role: "Professora da Escola",
    environment: "Escola",
    degree: 2,
    x: 636,
    y: 192,
    portraitUrl: "/src/assets/images/conn_char_professor_1795873760621.jpg",
    initials: "PM",
    accentHex: "#D96B16",
    parentIds: ["dona_cida"],
    rippleStoryPt:
      "No café dos professores, Dona Cida comenta com alegria o carinho dos alunos. Prof. Marina entra na próxima aula mais leve e paciente.",
    humorLinePt:
      "Resultado prático: até a explicação de mitose ganha energia extra!",
    scienceLinkPt:
      "2º grau (amigo do amigo / colega do contato): associação estimada de +10% mesmo sem interação direta com você.",
  },
  {
    id: "pedro_turma",
    name: "Pedro",
    role: "Colega da Outra Turma",
    environment: "Escola",
    degree: 2,
    x: 124,
    y: 192,
    initials: "PE",
    accentHex: "#D96B16",
    parentIds: ["bia"],
    rippleStoryPt:
      "Bia empresta suas anotações para o Pedro com bom humor, quebrando o gelo antes do trabalho em grupo.",
    humorLinePt:
      "O grupo do trabalho escolar sobrevive sem ninguém sumir 10 minutos antes da entrega.",
    scienceLinkPt:
      "2º grau na rede escolar: ondas pró-sociais atravessam grupos de amigos diferentes.",
  },
  {
    id: "filho_joao",
    name: "Lucas",
    role: "Filho do Seu João",
    environment: "Comunidade",
    degree: 2,
    x: 152,
    y: 368,
    initials: "LU",
    accentHex: "#D96B16",
    parentIds: ["seu_joao"],
    rippleStoryPt:
      "Seu João chega em casa animado com o respeito dos estudantes e ajuda o filho Lucas nos estudos com mais disposição.",
    humorLinePt:
      "Seu bom-dia das 7h da manhã acabou virando incentivo de estudo às 19h em outra casa.",
    scienceLinkPt:
      "2º grau comunitário: o estado emocional cruza a fronteira escola → família.",
  },
  {
    id: "prima_camila",
    name: "Prima Camila",
    role: "Prima da Família",
    environment: "Família",
    degree: 2,
    x: 608,
    y: 368,
    initials: "PC",
    accentHex: "#D96B16",
    parentIds: ["mae_helena"],
    rippleStoryPt:
      "Sua mãe liga mais tranquila para a tia e manda um áudio carinhoso para sua prima Camila, que estava insegura com o vestibular.",
    humorLinePt:
      "Um único áudio acolhedor vale por três horas de conselho genérico.",
    scienceLinkPt:
      "2º grau na rede familiar estendida: efeito cascata observado no Framingham Heart Study.",
  },

  /* ── 3º GRAU (+6%) ── */
  {
    id: "vizinha_clara",
    name: "Dona Clara",
    role: "Vizinha do Bairro",
    environment: "Comunidade",
    degree: 3,
    x: 68,
    y: 112,
    initials: "CL",
    accentHex: "#7C3AED",
    parentIds: ["pedro_turma"],
    rippleStoryPt:
      "Pedro volta para casa animado e ajuda Dona Clara com as sacolas na escada do prédio. Você nem conhece Dona Clara — mas sua onda chegou lá!",
    humorLinePt:
      "Efeito borboleta versão brasileira: gentileza no pátio, sacola carregada três quadras depois.",
    scienceLinkPt:
      "3º grau de separação (amigo do amigo do amigo): associação residual de ~+6% documentada por Fowler & Christakis (2008).",
  },
  {
    id: "turma_tarde",
    name: "Turma da Tarde",
    role: "Estudantes do Outro Turno",
    environment: "Escola",
    degree: 3,
    x: 692,
    y: 112,
    initials: "TT",
    accentHex: "#7C3AED",
    parentIds: ["prof_marina"],
    rippleStoryPt:
      "Prof. Marina leva a energia positiva da manhã para a turma do período da tarde, mudando o clima de uma sala inteira que você nunca encontrou.",
    humorLinePt:
      "Clima escolar coletivo em ação: a turma da tarde nem sabe por que a aula hoje fluiu tão bem.",
    scienceLinkPt:
      "3º grau: limite estatístico da propagação observada antes de se diluir no ruído ambiental.",
  },
];

export interface LivingNetworkEdge {
  fromId: string;
  toId: string;
  degree: SocialDegree;
}

export function getLivingNetworkEdges(): LivingNetworkEdge[] {
  const edges: LivingNetworkEdge[] = [];
  for (const char of LIVING_NETWORK_CHARACTERS) {
    for (const parentId of char.parentIds) {
      edges.push({
        fromId: parentId,
        toId: char.id,
        degree: char.degree,
      });
    }
  }
  return edges;
}

export interface LivingRippleResult {
  gesture: KindnessGesture;
  degree1Boost: number;
  degree2Boost: number;
  degree3Boost: number;
  estimatedPeopleTouched: number;
  illuminatedIds: string[];
}

export function computeLivingNetworkRipple(
  gestureId: string,
  closeFriends: number,
  weeklyMeetings: number,
  activeWave: SocialDegree,
): LivingRippleResult {
  const gesture = KINDNESS_GESTURES.find((g) => g.id === gestureId) ?? KINDNESS_GESTURES[0];
  const base = simulateSocialContagion(closeFriends, weeklyMeetings);

  const illuminatedIds = LIVING_NETWORK_CHARACTERS.filter(
    (c) => c.degree <= activeWave,
  ).map((c) => c.id);

  return {
    gesture,
    degree1Boost: Math.round(base.degree1Boost * gesture.waveBonus),
    degree2Boost: Math.round(base.degree2Boost * gesture.waveBonus),
    degree3Boost: Math.round(base.degree3Boost * gesture.waveBonus),
    estimatedPeopleTouched: Math.round(base.estimatedPeopleTouched * gesture.waveBonus),
    illuminatedIds,
  };
}
