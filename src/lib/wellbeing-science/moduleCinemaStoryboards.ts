export type CinemaDeckId =
  | "mod1-trailer"
  | "mod1-welcome"
  | "escolas-crise-virada"
  | "escolas-piloto-convite";

export type CinemaImageKey =
  | "mod1_trailer_algoritmo"
  | "mod1_trailer_miswanting"
  | "mod1_trailer_gijoe_acao"
  | "mod1_welcome_estudioclaro"
  | "mod1_welcome_prismaclaro"
  | "mod1_welcome_jornadajovem"
  | "reel_cena2_neuroplasticidade"
  | "reel_cena4_jovens_app"
  | "escolas_reel_diretora_abertura"
  | "escolas_reel_professores_roda"
  | "escolas_reel_nr1_ciencia"
  | "escolas_piloto_convite_capa"
  | "escolas_piloto_palestra_mentoria"
  | "escolas_piloto_escola_unida";

export interface CinemaComparisonMetric {
  leftLabel: string;
  leftPercent: number;
  leftColor: string;
  rightLabel: string;
  rightPercent: number;
  rightColor: string;
  footnote: string;
}

export interface CinemaSceneV2 {
  id: string;
  sceneNumber: string;
  shortLabel: string;
  title: string;
  durationSec: number;
  startSec: number;
  accentHex: string;
  imageKey: CinemaImageKey;
  imageAlt: string;
  narrationPtBr: string;
  kickerTag: string;
  bigStat: string;
  statLabel: string;
  microHook: string;
  comparison?: CinemaComparisonMetric;
  cameraMotion: {
    fromScale: number;
    toScale: number;
    fromX: string;
    toX: string;
    fromY: string;
    toY: string;
  };
  googleFlowSpec: {
    cameraAndLens: string;
    lightingMood: string;
    veoPromptEn: string;
  };
}

export interface CinemaDeckDefinition {
  id: CinemaDeckId;
  badgeLabel: string;
  coverTitle: string;
  coverSubtitle: string;
  footerTitle: string;
  durationLabel: string;
  totalSeconds: number;
  voiceName: "Zephyr" | "Kore" | "Puck";
  ttsStyleDirection: string;
  endCardEyebrow: string;
  endCardHeadline: string;
  endCardPrimaryLabel: string;
  endCardSecondaryLabel: string;
  scenes: CinemaSceneV2[];
}

export const MODULE_CINEMA_DECKS: Record<CinemaDeckId, CinemaDeckDefinition> = {
  "mod1-trailer": {
    id: "mod1-trailer",
    badgeLabel: "Trailer Oficial · Semana 1",
    coverTitle: "Spoiler: seu cérebro erra o alvo da felicidade",
    coverSubtitle: "O falso algoritmo da vida perfeita · 52 segundos para abrir os olhos",
    footerTitle: "Trailer da Semana 1 · As Grandes Mentiras",
    durationLabel: "00:52",
    totalSeconds: 52,
    voiceName: "Zephyr",
    ttsStyleDirection:
      "Lively, witty, warm young Brazilian Portuguese storyteller with charismatic spark, light natural humor, smiling cadence, and crisp documentary articulation",
    endCardEyebrow: "Semana 1 · 100% Aberta e Gratuita",
    endCardHeadline: "Pronto para hackear as 6 grandes mentiras sobre ser feliz?",
    endCardPrimaryLabel: "Entrar na Semana 1 agora",
    endCardSecondaryLabel: "Ver trailer de novo",
    scenes: [
      {
        id: "t1",
        sceneNumber: "01",
        shortLabel: "Plot Twist",
        title: "Spoiler: o algoritmo da intuição falha",
        durationSec: 10,
        startSec: 0,
        accentHex: "#D71765",
        imageKey: "mod1_trailer_algoritmo",
        imageAlt:
          "Jovem apresentadora brasileira em estúdio iluminado sorrindo com leve ironia ao segurar um smartphone com reflexos prismáticos na parede",
        narrationPtBr:
          "Spoiler rápido antes de começar: o seu cérebro é incrível para quase tudo... menos para adivinhar o que realmente vai te fazer feliz.",
        kickerTag: "PLOT TWIST CIENTÍFICO",
        bigStat: "0% culpa",
        statLabel: "É um bug de fábrica da mente chamado Miswanting",
        microHook: "E a psicologia positiva tem o mapa para corrigir.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.1,
          fromX: "0%",
          toX: "-1.6%",
          fromY: "0%",
          toY: "-1%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · Leica 50mm f/1.4 · push-in sutil",
          lightingMood: "Golden hour matinal high-key com refração prismática na parede creme",
          veoPromptEn:
            "Hollywood high-key sunlit Brazilian studio, charismatic young woman in cream knit holds smartphone tilted with witty playful smile toward camera, delicate rainbow crystal prism flares on pale linen wall, slow smooth dolly-in on ARRI Alexa 65 50mm f/1.4, luminous natural daylight, no text.",
        },
      },
      {
        id: "t2",
        sceneNumber: "02",
        shortLabel: "6 Ilusões",
        title: "O que o feed promete vs. o que a ciência mede",
        durationSec: 11,
        startSec: 10,
        accentHex: "#C2410C",
        imageKey: "mod1_trailer_miswanting",
        imageAlt:
          "Jovem universitário brasileiro em café ensolarado deixando o celular virado na mesa enquanto olha para a luz da manhã com clareza",
        narrationPtBr:
          "Dinheiro infinito, corpo de filtro, nota dez em tudo e status nas redes. A gente jura que isso resolve a vida, mas a ciência mostra que esse brilho dura quase nada.",
        kickerTag: "MITO VS. EVIDÊNCIA",
        bigStat: "6 ilusões",
        statLabel: "desmontadas com estudos reais da ciência do bem-estar",
        microHook: "O cérebro se acostuma rápido ao status — mas não ao propósito.",
        comparison: {
          leftLabel: "O que a intuição aposta",
          leftPercent: 91,
          leftColor: "#FEA917",
          rightLabel: "Ganho real duradouro",
          rightPercent: 14,
          rightColor: "#00C2CB",
          footnote: "Efeito da adaptação hedônica sobre status e bens materiais",
        },
        cameraMotion: {
          fromScale: 1.07,
          toScale: 1.01,
          fromX: "-1.5%",
          toX: "1%",
          fromY: "0%",
          toY: "0%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 50mm f/1.4 · pan lateral luminoso",
          lightingMood: "Sol da manhã atravessando café universitário biofílico",
          veoPromptEn:
            "Radiant morning golden hour in bright Brazilian university cafe with plants and oak tables, young student sets smartphone face-down and looks up toward sunlit window with genuine relief and clarity, friends laughing softly in bokeh background, smooth lateral camera glide, no text.",
        },
      },
      {
        id: "t3",
        sceneNumber: "03",
        shortLabel: "G.I. Joe",
        title: "Saber não muda a rotina — praticar muda",
        durationSec: 11,
        startSec: 21,
        accentHex: "#0B6E75",
        imageKey: "mod1_trailer_gijoe_acao",
        imageAlt:
          "Estudante desenhando esquemas coloridos sobre cartões em mesa de madeira iluminada por sol e facho sutil de prisma",
        narrationPtBr:
          "Na Semana 1 você descobre a Falácia de G.I. Joe: só saber a teoria não muda o humor de ninguém. Por isso aqui você não só assiste — você testa, joga e sente a diferença.",
        kickerTag: "NEUROAPRENDIZAGEM ATIVA",
        bigStat: "Saber ≠ Fazer",
        statLabel: "A teoria abre a porta; a prática muda o circuito neural",
        microHook: "Inspirado no curso mais disputado da história de Yale.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.11,
          fromX: "1%",
          toX: "-1.4%",
          fromY: "0.5%",
          toY: "-1%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.8 · travellings sobre mesa criativa",
          lightingMood: "Luz natural de manhã com feixe prismático sobre caderno aberto",
          veoPromptEn:
            "Bright sunlit creative loft, expressive Brazilian student with curly hair enthusiastically sketches colorful diagrams on tactile cream cards on pale oak desk, delicate rainbow prism streak across notebook, warm yellow mug, dynamic smooth dolly-in, high-key natural daylight, no text.",
        },
      },
      {
        id: "t4",
        sceneNumber: "04",
        shortLabel: "Laboratório",
        title: "7 aulas dinâmicas + 20 práticas interativas",
        durationSec: 10,
        startSec: 32,
        accentHex: "#4EAD2B",
        imageKey: "mod1_welcome_jornadajovem",
        imageAlt:
          "Três jovens brasileiros diversos rindo com autenticidade em pátio escolar ensolarado com cartões coloridos e notebook",
        narrationPtBr:
          "São sete aulas curtas, vinte dinâmicas interativas — de simulador e quiz adaptativo até tutoria com a AlegrIA — tudo no seu ritmo, sem prova chata e sem julgamento.",
        kickerTag: "EXPERIÊNCIA GAMIFICADA",
        bigStat: "7 + 20",
        statLabel: "aulas em vídeo e dinâmicas práticas no seu ritmo",
        microHook: "Privacidade por design · Zero placar punitivo.",
        cameraMotion: {
          fromScale: 1.08,
          toScale: 1.02,
          fromX: "-1.2%",
          toX: "1.2%",
          fromY: "0%",
          toY: "-0.8%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.4 · órbita suave ao redor da mesa",
          lightingMood: "Pátio biofílico brasileiro banhado em luz dourada",
          veoPromptEn:
            "Three diverse Brazilian university students laughing naturally around a sunlit pale timber courtyard table with colorful tactile cards and laptop, warm golden-hour rim light on hair, lush greenery, gentle circular camera orbit, uplifting authentic energy, no text.",
        },
      },
      {
        id: "t5",
        sceneNumber: "05",
        shortLabel: "Vamos Juntos",
        title: "A Semana 1 já está aberta e gratuita para você",
        durationSec: 10,
        startSec: 42,
        accentHex: "#FEA917",
        imageKey: "mod1_welcome_prismaclaro",
        imageAlt:
          "Jovem brasileira sorrindo em perfil iluminado girando um prisma de cristal que projeta arco-íris suave sobre o caderno",
        narrationPtBr:
          "Curioso para descobrir qual das seis mentiras anda pregando peça em você hoje? A Semana 1 está totalmente aberta e gratuita. Clica em entrar e vem com a gente!",
        kickerTag: "SEMANA 1 ABERTA",
        bigStat: "100% Grátis",
        statLabel: "Comece agora e transforme curiosidade em bem-estar real",
        microHook: "Instituto Felicidade para Todos · Ciência compartilhada.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.09,
          fromX: "0%",
          toX: "1.5%",
          fromY: "0%",
          toY: "-0.8%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 50mm f/1.4 · aproximação cinematográfica",
          lightingMood: "Sol dourado refratando espectro limpo através de cristal",
          veoPromptEn:
            "Sunlit Brazilian woman in luminous side profile smiles warmly while rotating a clear glass optical prism on a pale oak table, delicate crisp rainbow light spectrum dances across open cream linen notebook and warm wall, slow cinematic push-in, golden hour clarity, no text.",
        },
      },
    ],
  },

  "mod1-welcome": {
    id: "mod1-welcome",
    badgeLabel: "Boas-Vindas · Módulo 01",
    coverTitle: "Boas-vindas ao Módulo 01 · Comece por aqui",
    coverSubtitle: "O que você vai descobrir antes de apertar o play na Aula 1",
    footerTitle: "Boas-Vindas da Professora · Módulo 01",
    durationLabel: "00:56",
    totalSeconds: 56,
    voiceName: "Kore",
    ttsStyleDirection:
      "Warm, welcoming, intelligent Brazilian Portuguese educator speaking directly to a university student with gentle humor, bright energy, clarity, and authentic human warmth",
    endCardEyebrow: "Tudo pronto para começar",
    endCardHeadline: "Vamos desmontar o falso algoritmo juntos na Aula 1?",
    endCardPrimaryLabel: "Assistir Aula 1 agora",
    endCardSecondaryLabel: "Rever boas-vindas",
    scenes: [
      {
        id: "w1",
        sceneNumber: "01",
        shortLabel: "Boas-Vindas",
        title: "Que bom que você chegou ao Módulo 01",
        durationSec: 11,
        startSec: 0,
        accentHex: "#C2410C",
        imageKey: "mod1_welcome_estudioclaro",
        imageAlt:
          "Educadora brasileira acolhedora de blazer marfim sorrindo para a câmera em biblioteca iluminada pelo sol com arco-íris prismático na janela",
        narrationPtBr:
          "Ei, que bom que você chegou! Antes de dar play na Aula 1, deixa eu te mostrar em menos de um minuto por que este módulo muda a forma como você enxerga a própria rotina.",
        kickerTag: "BEM-VINDO(A) À SEMANA 1",
        bigStat: "Módulo 01",
        statLabel: "As Grandes Mentiras Sobre Ser Feliz",
        microHook: "Respira fundo: aqui não tem sermão, tem ciência leve.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.09,
          fromX: "0%",
          toX: "-1%",
          fromY: "0%",
          toY: "-1%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · Leica 50mm f/1.4 · medium close-up acolhedor",
          lightingMood: "Estúdio claro de madeira e plantas sob sol da manhã com refração na janela",
          veoPromptEn:
            "Warm charismatic Brazilian female educator in tailored ivory linen blazer welcomes viewer directly into camera inside a bright sunlit modern timber library with indoor greenery, soft optical rainbow prism reflection along sunlit window frame, gentle steady dolly-in, luminous Hollywood documentary lighting, no text.",
        },
      },
      {
        id: "w2",
        sceneNumber: "02",
        shortLabel: "Miswanting",
        title: "Quando a mente erra o GPS da alegria",
        durationSec: 12,
        startSec: 11,
        accentHex: "#D71765",
        imageKey: "mod1_welcome_prismaclaro",
        imageAlt:
          "Jovem segurando prisma óptico de cristal sob luz matinal projetando espectro luminoso sobre o caderno",
        narrationPtBr:
          "Você já correu atrás de algo achando que seria o dia mais feliz da vida... e três dias depois a empolgação sumiu? A neurociência chama isso de Miswanting — e aqui a gente entende o porquê.",
        kickerTag: "CONCEITO-CHAVE #1",
        bigStat: "Miswanting",
        statLabel: "Querer com força aquilo que não sustenta o bem-estar",
        microHook: "Quando você vê o prisma certo, a pressão diminui na hora.",
        comparison: {
          leftLabel: "Euforia de status/posse",
          leftPercent: 22,
          leftColor: "#D71765",
          rightLabel: "Bem-estar por hábitos reais",
          rightPercent: 86,
          rightColor: "#0B6E75",
          footnote: "Sustentação emocional medida ao longo das semanas",
        },
        cameraMotion: {
          fromScale: 1.08,
          toScale: 1.02,
          fromX: "1.2%",
          toX: "-1%",
          fromY: "0%",
          toY: "0%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 50mm f/1.4 · detalhe luminoso do prisma",
          lightingMood: "Luz solar matinal atravessando cristal puro sobre carvalho claro",
          veoPromptEn:
            "Golden hour studio sunlight passing through a clear glass crystal prism held by a smiling young Brazilian woman, clean luminous rainbow spectrum dancing over an open cream notebook on pale oak table, serene scientific clarity, slow gentle pull-back, no text.",
        },
      },
      {
        id: "w3",
        sceneNumber: "03",
        shortLabel: "Brócolis?!",
        title: "A Falácia de G.I. Joe na vida real",
        durationSec: 11,
        startSec: 23,
        accentHex: "#0B6E75",
        imageKey: "mod1_trailer_gijoe_acao",
        imageAlt:
          "Estudante criando anotações visuais coloridas sobre mesa iluminada pelo sol da manhã",
        narrationPtBr:
          "E já vai um alerta divertido: saber que brócolis faz bem não faz ninguém correr para a geladeira. Com a mente é igual — por isso neste módulo cada aula já vem com prática rápida.",
        kickerTag: "FALÁCIA DE G.I. JOE",
        bigStat: "Teoria → Ação",
        statLabel: "O conhecimento só vira bem-estar quando entra na prática",
        microHook: "Micro-práticas de 60 segundos a 5 minutos que cabem no dia.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.1,
          fromX: "-1%",
          toX: "1.2%",
          fromY: "0.5%",
          toY: "-1%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.8 · movimento fluido lateral",
          lightingMood: "Alta luminosidade natural em estúdio criativo biofílico",
          veoPromptEn:
            "Bright sunlit creative studio desk, joyful Brazilian student with curly hair sketching colorful visual cards with pen, subtle rainbow prism streak on open sketchbook, natural morning daylight streaming through window, energetic smooth camera move, no text.",
        },
      },
      {
        id: "w4",
        sceneNumber: "04",
        shortLabel: "Seu Mapa",
        title: "Como aproveitar melhor esta página",
        durationSec: 11,
        startSec: 34,
        accentHex: "#4EAD2B",
        imageKey: "mod1_welcome_jornadajovem",
        imageAlt:
          "Grupo diverso de jovens estudantes sorrindo e conversando sobre cartões do curso sob sol da manhã",
        narrationPtBr:
          "Aqui embaixo você tem as sete aulas em vídeo, vinte dinâmicas interativas para treinar e três notas científicas auditadas. Vá no seu ritmo, teste uma dinâmica e converse com a AlegrIA sempre que quiser.",
        kickerTag: "SEU ROTEIRO DE ESTUDO",
        bigStat: "61 min",
        statLabel: "7 aulas + 20 dinâmicas ativas + 3 notas auditadas",
        microHook: "Dica: comece pela Aula 1 e teste o Simulador logo depois.",
        cameraMotion: {
          fromScale: 1.07,
          toScale: 1.01,
          fromX: "1%",
          toX: "-1.2%",
          fromY: "-0.5%",
          toY: "0.5%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.4 · plano aberto acolhedor",
          lightingMood: "Luz dourada matinal em pátio universitário claro com madeira e verde",
          veoPromptEn:
            "Three diverse Brazilian students sharing authentic laughter and discussion over colorful learning cards and laptop at a sunlit wooden courtyard table, biophilic greenery, luminous golden-hour film grade, smooth cinematic pan, no text.",
        },
      },
      {
        id: "w5",
        sceneNumber: "05",
        shortLabel: "Play Aula 1",
        title: "Aperto de mão científico: vamos começar!",
        durationSec: 11,
        startSec: 45,
        accentHex: "#FEA917",
        imageKey: "reel_cena2_neuroplasticidade",
        imageAlt:
          "Jovem estudante sorrindo com clareza em mesa banhada por raios dourados e luz prismática sutil",
        narrationPtBr:
          "Pronto para testar o que realmente move o ponteiro da sua felicidade? Aperta em Assistir Aula 1 aqui ao lado e vamos virar essa chave juntos!",
        kickerTag: "VAMOS JUNTOS",
        bigStat: "Aula 1 →",
        statLabel: "Fique Mais Feliz Aprendendo e Aplicando a Ciência",
        microHook: "12 minutos que reescrevem como você enxerga metas e alegria.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.09,
          fromX: "0%",
          toX: "-1%",
          fromY: "0%",
          toY: "-1%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 50mm f/1.4 · push-in caloroso final",
          lightingMood: "Golden hour solar quente com brilho prismático delicado",
          veoPromptEn:
            "Warm sunlit Brazilian university student looking up from notebook with a genuine spark of realization and warm hopeful smile, delicate golden-hour rays and subtle prism reflections dancing in bright airy room, slow cinematic dolly-in, no text.",
        },
      },
    ],
  },

  "escolas-crise-virada": {
    id: "escolas-crise-virada",
    badgeLabel: "Escolas 2026 · Virada Científica",
    coverTitle: "Alunos engajados, professores cuidados e NR-1 em dia",
    coverSubtitle: "Como o Ecossistema 360° enfrenta a crise emocional na escola · 01:08",
    footerTitle: "Apresentação Escolar · Alunos, Professores & NR-1",
    durationLabel: "01:08",
    totalSeconds: 68,
    voiceName: "Kore",
    ttsStyleDirection:
      "Warm, engaging, upbeat young-institutional Brazilian Portuguese presenter with natural cadence, gentle smile in the voice, inviting participatory energy, motivating tone, and crisp articulation — never slow or heavy",
    endCardEyebrow: "Seleção Institucional 2026 · 5 Escolas Piloto",
    endCardHeadline: "Quer levar o Ecossistema Completo para sua escola em 2026?",
    endCardPrimaryLabel: "Conhecer o Piloto das 5 Escolas",
    endCardSecondaryLabel: "Assistir novamente",
    scenes: [
      {
        id: "ec1",
        sceneNumber: "01",
        shortLabel: "Sinais Reais",
        title: "A crise silenciosa nos corredores e na sala dos professores",
        durationSec: 11,
        startSec: 0,
        accentHex: "#D71765",
        imageKey: "escolas_reel_diretora_abertura",
        imageAlt:
          "Diretora brasileira acolhedora em corredor escolar contemporâneo banhado por luz dourada matinal com jovens ao fundo",
        narrationPtBr:
          "Gestor, você percebe esses sinais todos os dias na escola: jovens ansiosos e professores cansados. Os dados doem, sim, mas existe um caminho científico, leve e participativo para virarmos esse jogo juntos!",
        kickerTag: "REALIDADE ESCOLAR 2024–2026",
        bigStat: "41% · 72%",
        statLabel: "meninas com tristeza frequente e docentes em exaustão",
        microHook: "IBGE PeNSE 2024 · CNTE / Fiocruz 2025.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.09,
          fromX: "0%",
          toX: "-1.4%",
          fromY: "0%",
          toY: "-0.8%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · Leica 50mm f/1.4 · dolly-in contínuo (take 8s B-roll limpo)",
          lightingMood: "Golden hour matinal em corredor escolar de madeira clara com refração prismática",
          veoPromptEn:
            "Hollywood high-key sunlit contemporary Brazilian school hallway, charismatic female principal in warm ivory linen blazer looks gently toward camera with composed empathy and hopeful smile, students walking softly blurred in warm golden background, delicate crystal prism light streak on window glass. SILENT AMBIENT B-ROLL ONLY (no lip-sync speech to prevent cut-off endings), smooth steady slow dolly-in, hold final 1.5s steady frame for clean cross-dissolve, no text.",
        },
      },
      {
        id: "ec2",
        sceneNumber: "02",
        shortLabel: "40% Treinável",
        title: "O cérebro aprende — e bem-estar multiplica o rendimento",
        durationSec: 11,
        startSec: 11,
        accentHex: "#0B6E75",
        imageKey: "mod1_welcome_prismaclaro",
        imageAlt:
          "Prisma óptico de cristal sob sol da manhã projetando espectro luminoso suave sobre mesa de madeira clara",
        narrationPtBr:
          "A ciência da felicidade comprova que quarenta por cento do bem-estar é treinável. E mais: escolas que ensinam essas práticas elevam em até onze pontos percentis o desempenho acadêmico real.",
        kickerTag: "NEUROCIÊNCIA + DESEMPENHO",
        bigStat: "+11 pts",
        statLabel: "ganho percentil acadêmico com 40% treináveis",
        microHook: "Lyubomirsky (2008) · Meta-análise Durlak et al. (270 mil alunos).",
        comparison: {
          leftLabel: "Margem treinável (hábitos)",
          leftPercent: 40,
          leftColor: "#00C2CB",
          rightLabel: "Estabilidade com vínculos",
          rightPercent: 86,
          rightColor: "#4EAD2B",
          footnote: "Evidência em 213 escolas (CASEL) e Estudo do Butão",
        },
        cameraMotion: {
          fromScale: 1.08,
          toScale: 1.01,
          fromX: "1.2%",
          toX: "-1%",
          fromY: "0%",
          toY: "0%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 50mm f/1.4 · macro-to-medium pull-back suave (take 8s)",
          lightingMood: "Raio solar dourado refratando espectro limpo em estúdio biofílico",
          veoPromptEn:
            "Golden morning sunlight passing through a clear glass optical prism on a pale oak school library desk, clean luminous rainbow spectrum gliding over an open cream linen journal, serene scientific clarity. SILENT AMBIENT B-ROLL ONLY (no dialogue), smooth gentle pull-back, hold final 1.5s steady frame for clean edit transition, no text.",
        },
      },
      {
        id: "ec3",
        sceneNumber: "03",
        shortLabel: "Estudantes",
        title: "Ciência do Bem-Estar gamificada na linguagem jovem",
        durationSec: 11,
        startSec: 22,
        accentHex: "#4EAD2B",
        imageKey: "mod1_welcome_jornadajovem",
        imageAlt:
          "Estudantes adolescentes brasileiros sorrindo e colaborando em pátio ensolarado com cartões coloridos e notebook",
        narrationPtBr:
          "Para os estudantes, criamos uma jornada leve e gamificada, inspirada no curso mais concorrido da história de Yale, com temporadas coletivas, sem placar punitivo e proteção total da LGPD.",
        kickerTag: "PILAR 01 · ESTUDANTES",
        bigStat: "5 Semanas",
        statLabel: "trilha jovem gamificada + PERMA Lab + AlegrIA",
        microHook: "Sem placar individual · Privacidade LGPD Art. 14 nativa.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.1,
          fromX: "-1.2%",
          toX: "1.2%",
          fromY: "0.4%",
          toY: "-0.8%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.4 · órbita suave em pátio ensolarado (take 8s)",
          lightingMood: "Luz dourada natural em pátio brasileiro biofílico",
          veoPromptEn:
            "Diverse Brazilian high school teenagers laughing authentically around a sunlit timber courtyard table with tactile colorful activity cards and a laptop, lush green plants and warm morning sunbeams. SILENT AMBIENT B-ROLL ONLY (zero spoken dialogue), smooth gentle orbital camera glide, hold final 1.5s steady joyful frame, no text.",
        },
      },
      {
        id: "ec4",
        sceneNumber: "04",
        shortLabel: "Professores",
        title: "Curso Ciência da Felicidade (7 Eixos) para quem ensina",
        durationSec: 12,
        startSec: 33,
        accentHex: "#C2410C",
        imageKey: "escolas_reel_professores_roda",
        imageAlt:
          "Quatro professores brasileiros sorrindo e trocando ideias em sala dos professores clara e biofílica banhada por luz solar",
        narrationPtBr:
          "E como nenhuma escola floresce com docentes esgotados, o piloto inclui o Curso Completo de Ciência da Felicidade em sete eixos para professores e equipe, devolvendo energia, vínculo e sentido.",
        kickerTag: "PILAR 02 · EDUCADORES & EQUIPE",
        bigStat: "7 Eixos",
        statLabel: "formação docente em Ciência da Felicidade + Estúdio IA",
        microHook: "-78% absenteísmo e -51% rotatividade em equipes muito engajadas (Gallup, Q12 2024).",
        cameraMotion: {
          fromScale: 1.07,
          toScale: 1.01,
          fromX: "1%",
          toX: "-1.3%",
          fromY: "0%",
          toY: "-0.6%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.4 · travelling lateral acolhedor (take 8s)",
          lightingMood: "Sala dos professores clara com plantas, madeira natural e arco-íris sutil na parede",
          veoPromptEn:
            "Four diverse Brazilian school teachers smiling warmly and sharing insights over open linen notebooks and ceramic mugs around a pale oak table in a bright sunlit biophilic teachers lounge, delicate rainbow prism light on cream plaster wall. SILENT AMBIENT B-ROLL ONLY (no dialogue), slow lateral camera glide, hold final 1.5s steady frame, no text.",
        },
      },
      {
        id: "ec5",
        sceneNumber: "05",
        shortLabel: "Base NR-1",
        title: "Mais de 3.000 artigos em drivers de bem-estar no trabalho",
        durationSec: 12,
        startSec: 45,
        accentHex: "#0B6E75",
        imageKey: "escolas_reel_nr1_ciencia",
        imageAlt:
          "Diretor e coordenadora escolar sorrindo confiantes analisando indicadores científicos sobre mesa de madeira iluminada",
        narrationPtBr:
          "Para a gestão e a nova NR-1 de 2026, entregamos uma base científica com mais de três mil artigos organizados em drivers de bem-estar no trabalho, com diagnóstico sigiloso e plano preventivo auditável.",
        kickerTag: "PILAR 03 · GESTÃO & NR-1",
        bigStat: "3.000+",
        statLabel: "artigos científicos em drivers de bem-estar no trabalho",
        microHook: "Adequação NR-1 (GRO/PGR) + painel agregado sigilo k ≥ 5.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.09,
          fromX: "-0.8%",
          toX: "1.2%",
          fromY: "0%",
          toY: "-0.8%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 50mm f/1.4 · push-in executivo luminoso (take 8s)",
          lightingMood: "Escritório escolar moderno de vidro e madeira sob sol dourado com prisma na mesa",
          veoPromptEn:
            "Brazilian male school director and female pedagogical coordinator smiling with relief and clarity while reviewing a tablet and open research journal on a sunlit light-oak conference table, crystal optical prism casting tiny clean rainbow ray on wood, floor-to-ceiling windows with tropical greenery. SILENT AMBIENT B-ROLL ONLY, smooth gentle push-in, hold final 1.5s steady frame, no text.",
        },
      },
      {
        id: "ec6",
        sceneNumber: "06",
        shortLabel: "5 Escolas",
        title: "Seleção 2026: 5 Escolas Piloto no Ecossistema Completo",
        durationSec: 11,
        startSec: 57,
        accentHex: "#FEA917",
        imageKey: "escolas_piloto_escola_unida",
        imageAlt:
          "Estudantes, professores e direção celebrando juntos em pátio escolar brasileiro ensolarado com brilho dourado",
        narrationPtBr:
          "Estamos selecionando cinco escolas pioneiras para viver o Ecossistema Completo Felicidade para Todos, com mentorias e palestras do Instituto. Clique ao lado e veja como candidatar a sua!",
        kickerTag: "SELEÇÃO PILOTO 2026",
        bigStat: "5 Escolas",
        statLabel: "selecionadas com mentorias, palestras e suporte NR-1",
        microHook: "Vagas limitadas para acompanhamento próximo da equipe do Instituto.",
        cameraMotion: {
          fromScale: 1.08,
          toScale: 1.01,
          fromX: "0%",
          toX: "0%",
          fromY: "-0.6%",
          toY: "0.4%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.4 · plano aberto triunfante de encerramento (take 8s)",
          lightingMood: "Pátio tropical brasileiro em Golden Hour radiante com flare prismático sutil",
          veoPromptEn:
            "Joyful Brazilian high school students, smiling teachers and school principal celebrating warmly together in a radiant sunlit tropical school courtyard at golden hour, warm oak benches, soft glowing sunbeams and subtle rainbow lens flare in top corner. SILENT AMBIENT B-ROLL ONLY, slow cinematic pull-back revealing whole community, hold final 2s steady smiling frame for end-card fade, no text.",
        },
      },
    ],
  },

  "escolas-piloto-convite": {
    id: "escolas-piloto-convite",
    badgeLabel: "Convite Exclusivo · 5 Escolas Piloto",
    coverTitle: "Sua escola entre as 5 selecionadas do Piloto 2026",
    coverSubtitle: "Ecossistema Completo + Mentorias + Palestras + Base NR-1 · 01:12",
    footerTitle: "Convite Executivo · Seleção das 5 Escolas Piloto 2026",
    durationLabel: "01:12",
    totalSeconds: 72,
    voiceName: "Kore",
    ttsStyleDirection:
      "Warm, engaging, upbeat young-institutional Brazilian Portuguese presenter with energetic, welcoming, participatory and motivating cadence, bright natural smile in the voice, and crisp articulation — identical energy to Ciência do Bem-Estar",
    endCardEyebrow: "Seleção Aberta · Apenas 5 Escolas nesta Turma",
    endCardHeadline: "Vamos colocar sua escola na vanguarda do bem-estar e da NR-1?",
    endCardPrimaryLabel: "Candidatar minha escola agora",
    endCardSecondaryLabel: "Rever convite",
    scenes: [
      {
        id: "ep1",
        sceneNumber: "01",
        shortLabel: "O Convite",
        title: "Um convite direto para gestores que lideram pelo exemplo",
        durationSec: 12,
        startSec: 0,
        accentHex: "#D71765",
        imageKey: "escolas_piloto_convite_capa",
        imageAlt:
          "Mentora institucional brasileira sorrindo com confiança calorosa em pátio auditório escolar de madeira sob sol dourado",
        narrationPtBr:
          "Olá! Se você sente que a sua escola pode ir muito além de palestras isoladas para engajar estudantes e cuidar dos professores, este convite especial é para vocês participarem com a gente!",
        kickerTag: "CONVITE À DIREÇÃO ESCOLAR",
        bigStat: "5 Vagas",
        statLabel: "para Escolas Piloto no Ecossistema Educacional 2026",
        microHook: "Acompanhamento direto e próximo do Instituto Felicidade para Todos.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.09,
          fromX: "0%",
          toX: "-1.2%",
          fromY: "0%",
          toY: "-0.8%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · Leica 50mm f/1.4 · medium close-up executivo (take 8s)",
          lightingMood: "Pátio auditório contemporâneo em madeira clara, sol dourado e prisma sutil no vidro",
          veoPromptEn:
            "Prestige Hollywood documentary portrait, warm charismatic Brazilian institutional mentor woman in tailored ivory jacket smiling warmly toward camera in a radiant sunlit modern wooden school courtyard, soft bokeh of lush greenery and happy students behind, subtle rainbow prism light on upper window. SILENT AMBIENT B-ROLL ONLY (record PT-BR voiceover separately so zero words get clipped at 8s), smooth steady slow dolly-in, hold final 1.5s steady frame, no text.",
        },
      },
      {
        id: "ep2",
        sceneNumber: "02",
        shortLabel: "A Urgência",
        title: "Crise emocional real + exigência legal NR-1 em 2026",
        durationSec: 12,
        startSec: 12,
        accentHex: "#C2410C",
        imageKey: "escolas_reel_diretora_abertura",
        imageAlt:
          "Diretora escolar atenta e serena em corredor escolar claro refletindo o cuidado com jovens e educadores",
        narrationPtBr:
          "Hoje as escolas vivem dois desafios ao mesmo tempo: cuidar da saúde emocional de jovens e educadores e atender à nova NR-1 com método real. A boa notícia é que dá para transformar isso em energia positiva!",
        kickerTag: "DUPLO DESAFIO 2026",
        bigStat: "NR-1 + Clima",
        statLabel: "cuidado humano que também protege a governança escolar",
        microHook: "Transforme obrigação legal em diferencial admirado pelas famílias.",
        cameraMotion: {
          fromScale: 1.07,
          toScale: 1.01,
          fromX: "-1%",
          toX: "1.2%",
          fromY: "0%",
          toY: "-0.5%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 50mm f/1.4 · steady tracking lateral (take 8s)",
          lightingMood: "Luz matinal natural atravessando corredor escolar acolhedor",
          veoPromptEn:
            "Warm natural morning daylight in contemporary Brazilian school corridor with pale wood walls and indoor greenery, composed female school leader walking gently with thoughtful determined smile while teachers and teenagers converse softly in background. SILENT AMBIENT B-ROLL ONLY (no dialogue), smooth lateral tracking shot, hold final 1.5s clean steady frame, no text.",
        },
      },
      {
        id: "ep3",
        sceneNumber: "03",
        shortLabel: "Base 3.000+",
        title: "Mais de 3.000 artigos científicos em drivers de bem-estar",
        durationSec: 12,
        startSec: 24,
        accentHex: "#0B6E75",
        imageKey: "escolas_reel_nr1_ciencia",
        imageAlt:
          "Diretor e coordenadora analisando indicadores científicos de bem-estar e NR-1 sob luz solar dourada com prisma na mesa",
        narrationPtBr:
          "No nosso ecossistema, você não caminha no escuro: unimos uma base científica com mais de três mil artigos organizados em drivers de bem-estar no trabalho, diagnóstico com sigilo rigoroso e plano de ação prático para a NR-1.",
        kickerTag: "CIÊNCIA AUDITÁVEL · NR-1",
        bigStat: "3.000+",
        statLabel: "artigos científicos divididos em drivers de bem-estar no trabalho",
        microHook: "Diagnóstico sigiloso (k ≥ 5) + Plano GRO/PGR sem burocracia vazia.",
        comparison: {
          leftLabel: "Menor risco de burnout",
          leftPercent: 75,
          leftColor: "#00C2CB",
          rightLabel: "Retenção da equipe",
          rightPercent: 59,
          rightColor: "#4EAD2B",
          footnote: "Benefícios médios em culturas guiadas por ciência do bem-estar",
        },
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.09,
          fromX: "0.8%",
          toX: "-1.2%",
          fromY: "0%",
          toY: "-0.7%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 50mm f/1.4 · push-in elegante sobre mesa de gestão (take 8s)",
          lightingMood: "Sala de direção luminosa com prisma de cristal projetando raio colorido limpo",
          veoPromptEn:
            "Sunlit architectural school leadership office, Brazilian male director and female coordinator smiling confidently over a clean tablet and open scientific book on pale oak table, clear crystal prism projecting subtle rainbow spectrum across table, lush green trees outside glass windows. SILENT AMBIENT B-ROLL ONLY, gentle slow push-in, hold final 1.5s steady frame, no text.",
        },
      },
      {
        id: "ep4",
        sceneNumber: "04",
        shortLabel: "Alunos + Equipe",
        title: "Trilha gamificada para jovens + 7 Eixos para professores",
        durationSec: 12,
        startSec: 36,
        accentHex: "#4EAD2B",
        imageKey: "escolas_reel_professores_roda",
        imageAlt:
          "Professores brasileiros sorrindo e trocando práticas de felicidade e bem-estar em sala iluminada por sol matinal",
        narrationPtBr:
          "Seus alunos vivem a jornada gamificada de Ciência do Bem-Estar, enquanto professores e colaboradores acessam o Curso Completo de Ciência da Felicidade em sete eixos e o Estúdio Educador com inteligência artificial.",
        kickerTag: "ECOSSISTEMA 360° COMPLETO",
        bigStat: "Alunos + Equipe",
        statLabel: "5 Módulos Jovens + Curso 7 Eixos Docentes + Estúdio IA",
        microHook: "Toda a escola falando a mesma linguagem positiva.",
        cameraMotion: {
          fromScale: 1.08,
          toScale: 1.01,
          fromX: "-1%",
          toX: "1.2%",
          fromY: "0%",
          toY: "-0.6%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.4 · pan fluido e caloroso (take 8s)",
          lightingMood: "Sala dos professores ensolarada com plantas tropicais e luz Golden Hour",
          veoPromptEn:
            "Joyful diverse Brazilian teachers collaborating enthusiastically around a sunlit oak desk with open notebooks and warm ceramic cups in a lush biophilic modern school lounge, soft rainbow light reflection on warm cream wall. SILENT AMBIENT B-ROLL ONLY, smooth gentle lateral pan, hold final 1.5s steady frame, no text.",
        },
      },
      {
        id: "ep5",
        sceneNumber: "05",
        shortLabel: "Pacote Piloto",
        title: "Mentorias do Instituto, palestras e acompanhamento próximo",
        durationSec: 12,
        startSec: 48,
        accentHex: "#FEA917",
        imageKey: "escolas_piloto_palestra_mentoria",
        imageAlt:
          "Palestra e mentoria inspiradora do Instituto Felicidade para Todos com gestores, educadores e famílias aplaudindo em auditório luminoso",
        narrationPtBr:
          "E por que apenas cinco escolas nesta seleção? Porque vamos entregar um pacote completo de alto acompanhamento: mentorias estratégicas com nossa equipe, palestras inspiradoras para educadores e famílias e relatório executivo de impacto.",
        kickerTag: "EXCLUSIVO DAS 5 ESCOLAS PILOTO",
        bigStat: "Mentoria + Palestras",
        statLabel: "acompanhamento do Instituto + devolutiva executiva completa",
        microHook: "Escassez real: dedicamos nossa equipe sênior a apenas 5 instituições.",
        cameraMotion: {
          fromScale: 1.02,
          toScale: 1.1,
          fromX: "0.8%",
          toX: "-1.2%",
          fromY: "0.4%",
          toY: "-0.8%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.8 · travellings em auditório escolar luminoso (take 8s)",
          lightingMood: "Pavilhão escolar moderno de madeira e vidro inundado por luz dourada",
          veoPromptEn:
            "Inspiring live educational keynote and mentorship talk inside a luminous contemporary Brazilian school pavilion bathed in warm golden-hour sunlight, charismatic Brazilian speaker gesturing warmly while teachers, principals and parents listen and applaud with genuine joy, biophilic glass and wood hall. SILENT AMBIENT B-ROLL ONLY, smooth slow dolly-in, hold final 1.5s steady frame, no text.",
        },
      },
      {
        id: "ep6",
        sceneNumber: "06",
        shortLabel: "Candidatar",
        title: "Reserve uma conversa e coloque sua escola entre as 5 selecionadas",
        durationSec: 12,
        startSec: 60,
        accentHex: "#D71765",
        imageKey: "escolas_piloto_escola_unida",
        imageAlt:
          "Comunidade escolar inteira — estudantes, professores e direção — celebrando unida em pátio ensolarado sob raios dourados",
        narrationPtBr:
          "Vamos juntos colocar a sua escola entre as cinco selecionadas do Piloto 2026? Clique no botão abaixo, agende uma conversa leve e sem compromisso, e venha construir uma escola referência em felicidade e resultados!",
        kickerTag: "PRÓXIMO PASSO · SEM COMPROMISSO",
        bigStat: "5 Escolas · 2026",
        statLabel: "Candidate sua escola e conheça as condições do Piloto",
        microHook: "Conversa diagnóstica direta com a equipe do Instituto.",
        cameraMotion: {
          fromScale: 1.08,
          toScale: 1.01,
          fromX: "0%",
          toX: "0%",
          fromY: "-0.5%",
          toY: "0.5%",
        },
        googleFlowSpec: {
          cameraAndLens: "ARRI Alexa 65 · 35mm f/1.4 · pull-back cinematográfico de celebração (take 8s)",
          lightingMood: "Golden hour radiante sobre pátio escolar brasileiro com refração prismática sutil",
          veoPromptEn:
            "Uplifting wide-medium cinema shot of joyful Brazilian teenagers, smiling teachers and school principal embracing and celebrating together in a sunlit tropical courtyard at golden hour, lush palms, warm sunbeams and delicate clean rainbow flare in upper left corner. SILENT AMBIENT B-ROLL ONLY, slow graceful pull-back, hold final 2s bright smiling frame for clean fade to CTA card, no text.",
        },
      },
    ],
  },
};

export function getCinemaDeck(deckId: string): CinemaDeckDefinition | null {
  if (
    deckId === "mod1-trailer" ||
    deckId === "mod1-welcome" ||
    deckId === "escolas-crise-virada" ||
    deckId === "escolas-piloto-convite"
  ) {
    return MODULE_CINEMA_DECKS[deckId];
  }
  return null;
}

export function serializeDeckForGoogleFlow(deck: CinemaDeckDefinition): string {
  const header = [
    `ROTEIRO & PROMPTS GOOGLE FLOW / VEO — ${deck.footerTitle.toUpperCase()}`,
    `Instituto Felicidade para Todos · Duração alvo: ${deck.durationLabel} (${deck.scenes.length} cenas redondas) · Formato 16:9 Cinema High-Key Golden Hour`,
    `Direção Vocal PT-BR: ${deck.voiceName} — ${deck.ttsStyleDirection}`,
    "",
    "PROTOCOLO ANTI-CORTE DE FALA & ECONOMIA DE CRÉDITOS (GOOGLE FLOW / VEO):",
    "1. Gere cada cena no Google Flow como B-ROLL CINEMATOGRÁFICO LIMPO (8s por take, sem lip-sync falado) — isso evita 100% os cortes abruptos no final da fala e economiza até 60% dos créditos evitando re-renders.",
    "2. Mantenha o 'respiro final' de 1,5s em quadro estável já incluído em cada prompt para fazer cross-dissolve limpo na edição.",
    "3. Grave ou exporte a locução PT-BR limpa por cima das 6 cenas na edição (CapCut, Premiere ou DaVinci) ajustando levemente a velocidade do B-roll (0,85x–1,0x) para casar com cada bloco de 11–12s.",
    "=".repeat(82),
    "",
  ].join("\n");

  const body = deck.scenes
    .map((scene) =>
      [
        `CENA ${scene.sceneNumber} (${scene.startSec}s–${scene.startSec + scene.durationSec}s) — ${scene.title}`,
        `Overlay Cinético: [${scene.kickerTag}] ${scene.bigStat} — ${scene.statLabel}`,
        `Locução PT-BR (gravar em faixa de áudio separada): "${scene.narrationPtBr}"`,
        `Câmera & Lente: ${scene.googleFlowSpec.cameraAndLens}`,
        `Iluminação: ${scene.googleFlowSpec.lightingMood}`,
        `Google Flow / Veo Prompt (EN — colar direto no Flow):`,
        scene.googleFlowSpec.veoPromptEn,
        "-".repeat(82),
      ].join("\n"),
    )
    .join("\n\n");

  return `${header}${body}`;
}
