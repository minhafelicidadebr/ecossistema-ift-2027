import type { BodyPartId, Sensation } from "./interactiveArticlesData";

export type SomaticCategory = "basic" | "complex";

export interface ThermalHotspot {
  /** Normalized X coordinate inside 0..120 anatomical silhouette viewBox */
  cx: number;
  /** Normalized Y coordinate inside 0..270 anatomical silhouette viewBox */
  cy: number;
  /** Horizontal radius */
  rx: number;
  /** Vertical radius */
  ry: number;
  /** 0.25..1.0 intensity */
  intensity: number;
  /** 'warm' = activation (yellow/orange/red); 'cool' = deactivation (deep blue/cyan) */
  polarity: "warm" | "cool";
}

export interface SomaticAtlasEmotion {
  id: string;
  namePt: string;
  nameEn: string;
  category: SomaticCategory;
  shortTagline: string;
  colorSummaryPt: string;
  physiologyPt: string;
  youthHumorNote: string;
  regulationCue30s: string;
  hotspots: ThermalHotspot[];
  scientificMap: Record<BodyPartId, Sensation>;
  embodyPromptScenario: string;
}

export const PNAS_SOMATIC_REFERENCE = {
  authors: "Nummenmaa, L., Glerean, E., Hari, R., & Hietanen, J. K.",
  year: 2014,
  title: "Bodily maps of emotions",
  journal: "Proceedings of the National Academy of Sciences (PNAS), 111(2), 646–651",
  doi: "10.1073/pnas.1321664111",
  articleUrl: "https://www.pnas.org/doi/10.1073/pnas.1321664111",
  videoUrl: "https://www.youtube.com/watch?v=2nD-OrHrNPI",
  videoTitle: "Paper presentation: Bodily maps of emotions (Nummenmaa et al., 2014 · PNAS)",
  originalAtlasImageUrl: "/assets/aistudio/somatic_atlas_pnas_2014.jpg",
  institutionCredit: "Aalto University & Turku PET Centre (n = 701 · Finlândia, Suécia e Taiwan)",
} as const;

export const SOMATIC_ATLAS_14: SomaticAtlasEmotion[] = [
  /* ── ROW 1: 7 BASIC EMOTIONS ── */
  {
    id: "anger",
    namePt: "Raiva",
    nameEn: "Anger",
    category: "basic",
    shortTagline: "Calor intenso na cabeça, peito, braços e punhos",
    colorSummaryPt:
      "Amarelo vivo no rosto, tórax e mãos indica forte aumento de fluxo sanguíneo e tensão muscular preparatória. Pernas permanecem quase neutras.",
    physiologyPt:
      "Ativação simpática de luta/defesa: adrenalina acelera o coração e envia energia para membros superiores e mandíbula.",
    youthHumorNote:
      "Seu cérebro basicamente liga o 'modo boss fight' mesmo quando o problema foi só alguém furar a fila ou mandar um áudio de 6 minutos.",
    regulationCue30s:
      "Solte a mandíbula, abra as mãos fechadas e faça 3 expirações longas (4s inspira, 6s expira) antes de responder.",
    hotspots: [
      { cx: 60, cy: 25, rx: 14, ry: 15, intensity: 0.96, polarity: "warm" },
      { cx: 60, cy: 76, rx: 24, ry: 24, intensity: 0.95, polarity: "warm" },
      { cx: 31, cy: 96, rx: 11, ry: 28, intensity: 0.82, polarity: "warm" },
      { cx: 89, cy: 96, rx: 11, ry: 28, intensity: 0.82, polarity: "warm" },
      { cx: 25, cy: 138, rx: 10, ry: 14, intensity: 0.98, polarity: "warm" },
      { cx: 95, cy: 138, rx: 10, ry: 14, intensity: 0.98, polarity: "warm" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "HEAT",
      HANDS: "HEAT",
      STOMACH: "NEUTRAL",
      LEGS: "NEUTRAL",
      FEET: "NEUTRAL",
    },
    embodyPromptScenario:
      "Quando alguém passa dos limites com você ou faz uma injustiça na frente da turma.",
  },
  {
    id: "fear",
    namePt: "Medo",
    nameEn: "Fear",
    category: "basic",
    shortTagline: "Pulso concentrado no peito e esfriamento nas pernas",
    colorSummaryPt:
      "Amarelo-alaranjado concentrado no centro do peito e cabeça, enquanto abdômen inferior e pernas escurecem ou esfriam ligeiramente.",
    physiologyPt:
      "O organismo prioriza órgãos vitais (coração e pulmões) em estado de alerta, podendo gerar sensação de 'pernas bambas' ou mãos geladas.",
    youthHumorNote:
      "Aquele clássico instante em que o professor diz 'guardem o material, prova surpresa' e seu coração tenta bater recorde olímpico.",
    regulationCue30s:
      "Apoie bem os dois pés no chão, nomeie 3 objetos reais na sala e prolongue a expiração para avisar o cérebro que há segurança.",
    hotspots: [
      { cx: 60, cy: 24, rx: 13, ry: 14, intensity: 0.65, polarity: "warm" },
      { cx: 60, cy: 76, rx: 22, ry: 22, intensity: 0.96, polarity: "warm" },
      { cx: 60, cy: 112, rx: 18, ry: 16, intensity: 0.55, polarity: "warm" },
      { cx: 48, cy: 205, rx: 12, ry: 36, intensity: 0.42, polarity: "cool" },
      { cx: 72, cy: 205, rx: 12, ry: 36, intensity: 0.42, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "NEUTRAL",
      HANDS: "COLD",
      STOMACH: "HEAT",
      LEGS: "COLD",
      FEET: "COLD",
    },
    embodyPromptScenario:
      "Segundos antes de falar em público ou ouvir um barulho inesperado no escuro.",
  },
  {
    id: "disgust",
    namePt: "Nojo",
    nameEn: "Disgust",
    category: "basic",
    shortTagline: "Foco quente na garganta, rosto e sistema digestivo",
    colorSummaryPt:
      "Vermelho-amarelado intenso na face, garganta e estômago — sinalizando o reflexo evolutivo de rejeição protetora.",
    physiologyPt:
      "Ativação do córtex insular e trato gastrointestinal para afastar substâncias ou situações percebidas como contaminantes.",
    youthHumorNote:
      "O alarme biológico anti-comida estragada (e que também dispara quando alguém conta uma mentira muito descarada).",
    regulationCue30s:
      "Beba um gole de água fresca, mude o foco visual e respire pelo nariz por 20 segundos para acalmar a ínsula.",
    hotspots: [
      { cx: 60, cy: 28, rx: 14, ry: 15, intensity: 0.9, polarity: "warm" },
      { cx: 60, cy: 52, rx: 12, ry: 12, intensity: 0.8, polarity: "warm" },
      { cx: 60, cy: 82, rx: 18, ry: 18, intensity: 0.65, polarity: "warm" },
      { cx: 60, cy: 116, rx: 20, ry: 20, intensity: 0.92, polarity: "warm" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "NEUTRAL",
      HANDS: "NEUTRAL",
      STOMACH: "HEAT",
      LEGS: "NEUTRAL",
      FEET: "NEUTRAL",
    },
    embodyPromptScenario:
      "Sentir um cheiro muito forte de algo estragado ou presenciar uma atitude antiética.",
  },
  {
    id: "happiness",
    namePt: "Felicidade",
    nameEn: "Happiness",
    category: "basic",
    shortTagline: "Única emoção que acende o corpo inteiro da cabeça aos pés",
    colorSummaryPt:
      "Brilho amarelo-dourado radiante na cabeça e peito, acompanhado de calor vermelho-alaranjado contínuo nos braços, mãos, barriga e pernas.",
    physiologyPt:
      "Estado de abertura e vitalidade disponível: maior tônus vagal, circulação fluida e prontidão para explorar e conectar.",
    youthHumorNote:
      "Literalmente o único 'full body buff' da tabela científica — quando você ri até doer a barriga com quem gosta.",
    regulationCue30s:
      "Pratique Savoring por 20 segundos: note onde o calor aparece no seu corpo e guarde mentalmente 2 detalhes desse momento.",
    hotspots: [
      { cx: 60, cy: 25, rx: 15, ry: 16, intensity: 1.0, polarity: "warm" },
      { cx: 60, cy: 78, rx: 25, ry: 28, intensity: 0.98, polarity: "warm" },
      { cx: 60, cy: 122, rx: 21, ry: 22, intensity: 0.82, polarity: "warm" },
      { cx: 30, cy: 102, rx: 11, ry: 34, intensity: 0.72, polarity: "warm" },
      { cx: 90, cy: 102, rx: 11, ry: 34, intensity: 0.72, polarity: "warm" },
      { cx: 48, cy: 196, rx: 13, ry: 44, intensity: 0.68, polarity: "warm" },
      { cx: 72, cy: 196, rx: 13, ry: 44, intensity: 0.68, polarity: "warm" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "HEAT",
      HANDS: "HEAT",
      STOMACH: "HEAT",
      LEGS: "HEAT",
      FEET: "HEAT",
    },
    embodyPromptScenario:
      "Rir de verdade com amigos depois de vencer um desafio difícil juntos.",
  },
  {
    id: "sadness",
    namePt: "Tristeza",
    nameEn: "Sadness",
    category: "basic",
    shortTagline: "Peso leve no peito/olhos + esfriamento marcante nos membros",
    colorSummaryPt:
      "Azul intenso em braços, mãos e pernas mostra queda de energia motora, enquanto um foco avermelhado suave no peito e olhos marca o aperto emocional.",
    physiologyPt:
      "Redução de atividade motora que sinaliza necessidade de recolhimento, descanso e apoio social seguro.",
    youthHumorNote:
      "Os braços e pernas entram em 'modo economia de bateria 5%' — não é preguiça, é o corpo pedindo acolhimento.",
    regulationCue30s:
      "Não lute contra o cansaço com culpa: tome água, caminhe 2 minutos ou mande uma mensagem sincera para alguém de confiança.",
    hotspots: [
      { cx: 60, cy: 25, rx: 12, ry: 10, intensity: 0.52, polarity: "warm" },
      { cx: 60, cy: 78, rx: 18, ry: 18, intensity: 0.65, polarity: "warm" },
      { cx: 30, cy: 108, rx: 11, ry: 38, intensity: 0.85, polarity: "cool" },
      { cx: 90, cy: 108, rx: 11, ry: 38, intensity: 0.85, polarity: "cool" },
      { cx: 48, cy: 196, rx: 14, ry: 48, intensity: 0.88, polarity: "cool" },
      { cx: 72, cy: 196, rx: 14, ry: 48, intensity: 0.88, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "COLD",
      HANDS: "COLD",
      STOMACH: "NEUTRAL",
      LEGS: "COLD",
      FEET: "COLD",
    },
    embodyPromptScenario:
      "Receber uma notícia decepcionante ou sentir saudade forte de alguém importante.",
  },
  {
    id: "surprise",
    namePt: "Surpresa",
    nameEn: "Surprise",
    category: "basic",
    shortTagline: "Clarão rápido na cabeça e tórax com pausa nas pernas",
    colorSummaryPt:
      "Vermelho-laranja focado na cabeça e centro do peito, com leve tom azulado nas pernas refletindo a pausa instantânea de orientação.",
    physiologyPt:
      "Reflexo de orientação: o cérebro interrompe o movimento por milissegundos para reavaliar um estímulo inesperado.",
    youthHumorNote:
      "A tela azul temporária do cérebro quando você abre a nota da prova que achou que tinha ido mal e tirou 9,5.",
    regulationCue30s:
      "Faça uma respiração profunda para transformar o sobressalto em curiosidade ativa.",
    hotspots: [
      { cx: 60, cy: 25, rx: 14, ry: 14, intensity: 0.86, polarity: "warm" },
      { cx: 60, cy: 78, rx: 20, ry: 20, intensity: 0.78, polarity: "warm" },
      { cx: 48, cy: 208, rx: 12, ry: 36, intensity: 0.52, polarity: "cool" },
      { cx: 72, cy: 208, rx: 12, ry: 36, intensity: 0.52, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "NEUTRAL",
      HANDS: "NEUTRAL",
      STOMACH: "NEUTRAL",
      LEGS: "COLD",
      FEET: "NEUTRAL",
    },
    embodyPromptScenario:
      "Receber uma festa surpresa ou descobrir uma virada inesperada numa história.",
  },
  {
    id: "neutral",
    namePt: "Neutro",
    nameEn: "Neutral",
    category: "basic",
    shortTagline: "Linha de base equilibrada, sem picos térmicos fortes",
    colorSummaryPt:
      "Corpo quase totalmente preto com sombras azuis discretíssimas: representa o estado basal de referência usado pelos pesquisadores.",
    physiologyPt:
      "Equilíbrio autonômico basal — o 'zero estatístico' com o qual todas as outras 13 emoções são comparadas no estudo.",
    youthHumorNote:
      "Aquele momento raro em que nada está pegando fogo e nenhum grupo da escola mandou 94 mensagens.",
    regulationCue30s:
      "Use momentos neutros para observar sua postura e respiração sem pressa — é um ótimo ponto de ancoragem.",
    hotspots: [
      { cx: 48, cy: 112, rx: 10, ry: 22, intensity: 0.25, polarity: "cool" },
      { cx: 72, cy: 112, rx: 10, ry: 22, intensity: 0.25, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "NEUTRAL",
      CHEST: "NEUTRAL",
      ARMS: "NEUTRAL",
      HANDS: "NEUTRAL",
      STOMACH: "NEUTRAL",
      LEGS: "NEUTRAL",
      FEET: "NEUTRAL",
    },
    embodyPromptScenario:
      "Esperar tranquilamente o sinal tocar olhando a janela em um dia comum.",
  },

  /* ── ROW 2: 7 COMPLEX EMOTIONS ── */
  {
    id: "anxiety",
    namePt: "Ansiedade",
    nameEn: "Anxiety",
    category: "complex",
    shortTagline: "Forte aperto quente no peito e estômago + pernas frias",
    colorSummaryPt:
      "Núcleo amarelo-brilhante muito concentrado no peito e topo do estômago, enquanto braços e pernas ficam azulados por redução periférica.",
    physiologyPt:
      "Antecipação contínua de ameaça ativa batimentos cardíacos e tensão torácica, gerando sensação de falta de ar ou 'nó na barriga'.",
    youthHumorNote:
      "Quando o cérebro resolve simular 17 cenários catastróficos para amanhã às 23h48, justo na hora de dormir.",
    regulationCue30s:
      "Ative o Freio Biológico 4-6 (4s inspira pelo nariz, 6s expira devagar) por 6 ciclos para reduzir a frequência cardíaca.",
    hotspots: [
      { cx: 60, cy: 25, rx: 12, ry: 12, intensity: 0.55, polarity: "warm" },
      { cx: 60, cy: 84, rx: 24, ry: 28, intensity: 0.98, polarity: "warm" },
      { cx: 60, cy: 122, rx: 18, ry: 16, intensity: 0.68, polarity: "warm" },
      { cx: 48, cy: 204, rx: 13, ry: 40, intensity: 0.62, polarity: "cool" },
      { cx: 72, cy: 204, rx: 13, ry: 40, intensity: 0.62, polarity: "cool" },
      { cx: 28, cy: 118, rx: 9, ry: 24, intensity: 0.45, polarity: "cool" },
      { cx: 92, cy: 118, rx: 9, ry: 24, intensity: 0.45, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "COLD",
      HANDS: "COLD",
      STOMACH: "HEAT",
      LEGS: "COLD",
      FEET: "COLD",
    },
    embodyPromptScenario:
      "Na véspera de uma prova decisiva ou esperando uma resposta importante no celular.",
  },
  {
    id: "love",
    namePt: "Amor",
    nameEn: "Love",
    category: "complex",
    shortTagline: "Calor radiante da cabeça ao quadril — segurança e vínculo",
    colorSummaryPt:
      "Brilho amarelo intenso espalhado por cabeça, peito, barriga e região pélvica, estendendo-se suavemente pelos braços — quase tudo aquecido, exceto parte inferior das pernas.",
    physiologyPt:
      "Liberação de ocitocina e endorfinas associadas a apego seguro, acolhimento e redução do cortisol.",
    youthHumorNote:
      "O 'frio na barriga' que, na termografia científica, na verdade aparece pegando fogo de calor bom!",
    regulationCue30s:
      "Envie uma mensagem curta de reconhecimento genuíno para alguém que faz você se sentir seguro(a).",
    hotspots: [
      { cx: 60, cy: 25, rx: 14, ry: 15, intensity: 0.96, polarity: "warm" },
      { cx: 60, cy: 78, rx: 25, ry: 28, intensity: 1.0, polarity: "warm" },
      { cx: 60, cy: 126, rx: 22, ry: 26, intensity: 0.95, polarity: "warm" },
      { cx: 31, cy: 100, rx: 10, ry: 30, intensity: 0.62, polarity: "warm" },
      { cx: 89, cy: 100, rx: 10, ry: 30, intensity: 0.62, polarity: "warm" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "HEAT",
      HANDS: "NEUTRAL",
      STOMACH: "HEAT",
      LEGS: "NEUTRAL",
      FEET: "NEUTRAL",
    },
    embodyPromptScenario:
      "Dar um abraço apertado em alguém querido ou sentir-se verdadeiramente compreendido(a).",
  },
  {
    id: "depression",
    namePt: "Depressão",
    nameEn: "Depression",
    category: "complex",
    shortTagline: "Esfriamento amplo da cabeça aos pés — queda global de energia",
    colorSummaryPt:
      "Azul e ciano dominam quase todo o corpo (cabeça, braços, mãos, pernas e pés), mostrando desativação física acentuada e sensação de vazio/peso.",
    physiologyPt:
      "Redução drástica de energia percebida e motivação motora. É um sinal biológico legítimo — jamais 'frescura'.",
    youthHumorNote:
      "Aqui o humor dá espaço ao cuidado real: se esse mapa azul durar semanas, pedir ajuda a um adulto ou profissional é ato de coragem.",
    regulationCue30s:
      "Comece micro: abra a janela para luz natural por 2 minutos e converse com alguém de confiança (ou CVV 188 em momentos difíceis).",
    hotspots: [
      { cx: 60, cy: 25, rx: 14, ry: 15, intensity: 0.72, polarity: "cool" },
      { cx: 60, cy: 82, rx: 22, ry: 26, intensity: 0.55, polarity: "cool" },
      { cx: 30, cy: 106, rx: 12, ry: 40, intensity: 0.92, polarity: "cool" },
      { cx: 90, cy: 106, rx: 12, ry: 40, intensity: 0.92, polarity: "cool" },
      { cx: 48, cy: 196, rx: 15, ry: 52, intensity: 0.98, polarity: "cool" },
      { cx: 72, cy: 196, rx: 15, ry: 52, intensity: 0.98, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "COLD",
      CHEST: "COLD",
      ARMS: "COLD",
      HANDS: "COLD",
      STOMACH: "COLD",
      LEGS: "COLD",
      FEET: "COLD",
    },
    embodyPromptScenario:
      "Semanas de desânimo profundo em que até tarefas simples parecem pesar uma tonelada.",
  },
  {
    id: "contempt",
    namePt: "Desprezo",
    nameEn: "Contempt",
    category: "complex",
    shortTagline: "Ativação focada na cabeça e desativação na parte inferior",
    colorSummaryPt:
      "Laranja-avermelhado concentrado na cabeça e rosto (avaliação crítica), com tom frio na região pélvica/pernas e tronco neutro.",
    physiologyPt:
      "Emoção predominantemente cognitiva e distanciadora: menos engajamento corporal do que a raiva, mais julgamento mental.",
    youthHumorNote:
      "A famosa 'sobrancelha levantada' traduzida em gráfico térmico — o corpo nem sai do lugar, só a mente julga.",
    regulationCue30s:
      "Troque julgamento automático por uma pergunta curiosa: 'Que parte da história dessa pessoa eu ainda não conheço?'",
    hotspots: [
      { cx: 60, cy: 25, rx: 14, ry: 15, intensity: 0.85, polarity: "warm" },
      { cx: 60, cy: 146, rx: 20, ry: 18, intensity: 0.62, polarity: "cool" },
      { cx: 48, cy: 196, rx: 11, ry: 28, intensity: 0.45, polarity: "cool" },
      { cx: 72, cy: 196, rx: 11, ry: 28, intensity: 0.45, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "NEUTRAL",
      ARMS: "NEUTRAL",
      HANDS: "NEUTRAL",
      STOMACH: "COLD",
      LEGS: "COLD",
      FEET: "NEUTRAL",
    },
    embodyPromptScenario:
      "Ver alguém desrespeitar regras básicas de convivência achando graça.",
  },
  {
    id: "pride",
    namePt: "Orgulho",
    nameEn: "Pride",
    category: "complex",
    shortTagline: "Cabeça erguida e tórax brilhante — sensação de conquista",
    colorSummaryPt:
      "Amarelo intenso na cabeça, ombros e peito superior, refletindo postura expansiva e confiança; parte inferior permanece neutra.",
    physiologyPt:
      "Ativação da parte superior do tronco associada à percepção de competência e realização autêntica (pilar A do PERMA+V).",
    youthHumorNote:
      "Quando você finalmente resolve aquela questão impossível de matemática sem olhar o gabarito.",
    regulationCue30s:
      "Reconheça o esforço específico que gerou a conquista e compartilhe o crédito com quem ajudou você no caminho.",
    hotspots: [
      { cx: 60, cy: 24, rx: 15, ry: 16, intensity: 0.98, polarity: "warm" },
      { cx: 60, cy: 74, rx: 26, ry: 25, intensity: 0.98, polarity: "warm" },
      { cx: 34, cy: 76, rx: 10, ry: 16, intensity: 0.72, polarity: "warm" },
      { cx: 86, cy: 76, rx: 10, ry: 16, intensity: 0.72, polarity: "warm" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "HEAT",
      HANDS: "NEUTRAL",
      STOMACH: "NEUTRAL",
      LEGS: "NEUTRAL",
      FEET: "NEUTRAL",
    },
    embodyPromptScenario:
      "Entregar um projeto escolar do qual você realmente se orgulha após dias de esforço.",
  },
  {
    id: "shame",
    namePt: "Vergonha",
    nameEn: "Shame",
    category: "complex",
    shortTagline: "Rosto queimando (rubor) + esfriamento em braços e pernas",
    colorSummaryPt:
      "Amarelo brilhante nas bochechas/rosto (rubor facial) e calor moderado no peito, combinado com azul nos braços e pernas (vontade de sumir).",
    physiologyPt:
      "Vasodilatação facial rápida + reflexo de retração postural diante de exposição social percebida.",
    youthHumorNote:
      "Aquele momento em que você chama o professor de 'mãe' na frente da sala toda e deseja um portal de teletransporte.",
    regulationCue30s:
      "Lembre-se do Efeito Holofote (Gilovich): as pessoas notam e lembram muito menos do nosso tropeço do que imaginamos. Respire e ria com leveza.",
    hotspots: [
      { cx: 52, cy: 28, rx: 9, ry: 10, intensity: 0.95, polarity: "warm" },
      { cx: 68, cy: 28, rx: 9, ry: 10, intensity: 0.95, polarity: "warm" },
      { cx: 60, cy: 78, rx: 19, ry: 18, intensity: 0.62, polarity: "warm" },
      { cx: 30, cy: 112, rx: 10, ry: 32, intensity: 0.65, polarity: "cool" },
      { cx: 90, cy: 112, rx: 10, ry: 32, intensity: 0.65, polarity: "cool" },
      { cx: 48, cy: 198, rx: 13, ry: 38, intensity: 0.68, polarity: "cool" },
      { cx: 72, cy: 198, rx: 13, ry: 38, intensity: 0.68, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "COLD",
      HANDS: "COLD",
      STOMACH: "NEUTRAL",
      LEGS: "COLD",
      FEET: "COLD",
    },
    embodyPromptScenario:
      "Tropeçar no corredor cheio ou errar uma fala bem na hora em que todos estavam olhando.",
  },
  {
    id: "envy",
    namePt: "Inveja",
    nameEn: "Envy",
    category: "complex",
    shortTagline: "Pressão quente na cabeça e peito com esfriamento nas pernas",
    colorSummaryPt:
      "Vermelho-alaranjado concentrado na cabeça (comparação social) e centro do tórax, enquanto pernas esfriam em azul escuro.",
    physiologyPt:
      "Comparação social ascendente ativa áreas cerebrais ligadas à dor social e alerta competitivo no peito.",
    youthHumorNote:
      "Efeito colateral oficial de ficar 40 minutos comparando seus bastidores reais com o melhor destaque editado dos outros.",
    regulationCue30s:
      "Transforme comparação em bússola: pergunte 'o que essa conquista mostra que EU valorizo e posso treinar esta semana?'",
    hotspots: [
      { cx: 60, cy: 25, rx: 14, ry: 15, intensity: 0.88, polarity: "warm" },
      { cx: 60, cy: 78, rx: 19, ry: 18, intensity: 0.72, polarity: "warm" },
      { cx: 48, cy: 204, rx: 12, ry: 36, intensity: 0.56, polarity: "cool" },
      { cx: 72, cy: 204, rx: 12, ry: 36, intensity: 0.56, polarity: "cool" },
    ],
    scientificMap: {
      HEAD: "HEAT",
      CHEST: "HEAT",
      ARMS: "NEUTRAL",
      HANDS: "NEUTRAL",
      STOMACH: "NEUTRAL",
      LEGS: "COLD",
      FEET: "NEUTRAL",
    },
    embodyPromptScenario:
      "Ver um colega ganhar exatamente a oportunidade ou reconhecimento que você queria.",
  },
];

export interface EmbodyScoreResult {
  accuracyPercent: number;
  exactMatches: number;
  totalParts: number;
  rankLabel: string;
  feedbackPt: string;
}

export function getSomaticEmotionById(id: string): SomaticAtlasEmotion {
  return SOMATIC_ATLAS_14.find((e) => e.id === id) ?? SOMATIC_ATLAS_14[0];
}

export function scoreEmbodyHypothesis(
  userMap: Record<BodyPartId, Sensation>,
  emotionId: string,
): EmbodyScoreResult {
  const target = getSomaticEmotionById(emotionId);
  const parts: BodyPartId[] = ["HEAD", "CHEST", "ARMS", "HANDS", "STOMACH", "LEGS", "FEET"];
  let exactMatches = 0;

  for (const part of parts) {
    if (userMap[part] === target.scientificMap[part]) {
      exactMatches += 1;
    }
  }

  const accuracyPercent = Math.round((exactMatches / parts.length) * 100);

  if (accuracyPercent >= 85) {
    return {
      accuracyPercent,
      exactMatches,
      totalParts: parts.length,
      rankLabel: "Radar Somático Nível Mestre",
      feedbackPt: `Excelente sintonia! Você acertou ${exactMatches} de ${parts.length} zonas do mapa médio de ${target.namePt} (Nummenmaa et al., 2014).`,
    };
  }
  if (accuracyPercent >= 55) {
    return {
      accuracyPercent,
      exactMatches,
      totalParts: parts.length,
      rankLabel: "Explorador Interoceptivo",
      feedbackPt: `Boa leitura! Você convergiu em ${exactMatches} de ${parts.length} regiões. Compare lado a lado com o atlas PNAS para notar as nuances.`,
    };
  }
  return {
    accuracyPercent,
    exactMatches,
    totalParts: parts.length,
    rankLabel: "Descoberta Surpreendente",
    feedbackPt: `Sua hipótese divergiu em algumas áreas (${exactMatches}/${parts.length}) — e isso é ótimo! Emoções têm variações individuais e testar a intuição treina sua escuta corporal.`,
  };
}
