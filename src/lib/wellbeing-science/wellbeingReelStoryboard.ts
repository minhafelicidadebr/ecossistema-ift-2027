export type WellbeingReelSceneId =
  | "cena-01"
  | "cena-02"
  | "cena-03"
  | "cena-04"
  | "cena-05"
  | "cena-06";

export interface WellbeingReelScene {
  id: WellbeingReelSceneId;
  sceneNumber: string;
  title: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  accentHex: string;
  /** Spoken PT-BR narration used both for Gemini TTS and synced broadcast subtitles */
  narrationPtBr: string;
  /** Concise kinetic motion-design overlay shown over the cinema frame */
  motionOverlay: {
    eyebrow: string;
    bigStat: string;
    statCaption: string;
    chips: readonly string[];
  };
  /** Smooth 3D Ken Burns camera choreography */
  cameraMotion: {
    fromScale: number;
    toScale: number;
    fromX: string;
    toX: string;
    fromY: string;
    toY: string;
  };
  /** Production-ready metadata for Google Flow / Veo 3.1 */
  googleFlowSpec: {
    cameraDirection: string;
    lightingSpec: string;
    audioMood: string;
    veoPromptEn: string;
  };
}

export const WELLBEING_REEL_TOTAL_SECONDS = 68;
export const WELLBEING_REEL_DURATION_LABEL = "01:08";

export const WELLBEING_REEL_SCENES: readonly WellbeingReelScene[] = [
  {
    id: "cena-01",
    sceneNumber: "01",
    title: "Felicidade é sorte... ou treino?",
    startSec: 0,
    endSec: 11,
    durationSec: 11,
    accentHex: "#FFBD0C",
    narrationPtBr:
      "Pausa rápida: você sabia que a felicidade não é um bilhete premiado de sorte, mas uma habilidade que o seu cérebro pode treinar, quase como aprender um instrumento ou subir de nível num jogo?",
    motionOverlay: {
      eyebrow: "Neurociência da Felicidade",
      bigStat: "Habilidade",
      statCaption: "Não é sorte — é treino mental diário",
      chips: ["Ciência Aplicada", "Leveza & Humor"],
    },
    cameraMotion: {
      fromScale: 1.02,
      toScale: 1.11,
      fromX: "0%",
      toX: "-1.5%",
      fromY: "0%",
      toY: "-1%",
    },
    googleFlowSpec: {
      cameraDirection: "Medium close-up, ARRI Alexa 65 50mm anamorphic f/1.4, gentle slow push-in",
      lightingSpec: "Golden-hour sunlit Brazilian school veranda, warm hair rim light + subtle rainbow prism flares",
      audioMood: "Warm inviting opening voice, crisp acoustic guitar harmonic pulse underneath",
      veoPromptEn:
        "ARRI Alexa 65 50mm anamorphic slow push-in medium close-up of a charismatic Brazilian female educator in her early 30s wearing a light cream blazer in a sunlit modern Brazilian school courtyard with lush greenery. She smiles warmly directly to camera with playful curiosity and natural hand gesture. Golden-hour sunlight, delicate rainbow prism lens flares in corners, shallow depth of field, documentary prestige cinema grade, 24fps.",
    },
  },
  {
    id: "cena-02",
    sceneNumber: "02",
    title: "O cérebro aprende: 40% é treinável",
    startSec: 11,
    endSec: 22,
    durationSec: 11,
    accentHex: "#00C2CB",
    narrationPtBr:
      "Os dados da crise escolar são reais e doem, mas a neurociência afetiva traz a melhor notícia possível: cerca de quarenta por cento do nosso bem-estar responde aos hábitos, pensamentos e relações que cultivamos todo dia.",
    motionOverlay: {
      eyebrow: "Lyubomirsky (2008) · Neuroplasticidade",
      bigStat: "40%",
      statCaption: "do bem-estar é treinável todos os dias",
      chips: ["50% Genética", "10% Circunstâncias", "40% Hábitos"],
    },
    cameraMotion: {
      fromScale: 1.09,
      toScale: 1.02,
      fromX: "-1.8%",
      toX: "1.2%",
      fromY: "0%",
      toY: "-1.2%",
    },
    googleFlowSpec: {
      cameraDirection: "Medium shot, 35mm anamorphic f/1.8, smooth lateral dolly across sunlit classroom",
      lightingSpec: "Warm late-afternoon sunbeams with subtle chromatic prism rays hitting wooden desk",
      audioMood: "Uplifting empathetic tone rising into clarity and hope",
      veoPromptEn:
        "Cinematic 35mm anamorphic smooth lateral dolly shot inside a luminous modern Brazilian high school classroom bathed in golden sunlight. A diverse 16-year-old Brazilian student leans forward over a notebook with an authentic expression of sudden hopeful insight while classmates smile gently in soft bokeh. Delicate warm prismatic sunlight rays cross the oak desk symbolizing neuroplasticity. Prestige documentary film grade, 24fps.",
    },
  },
  {
    id: "cena-03",
    sceneNumber: "03",
    title: "Neuroaprendizagem em 60 segundos",
    startSec: 22,
    endSec: 34,
    durationSec: 12,
    accentHex: "#D71765",
    narrationPtBr:
      "Na prática, quando você treina atenção intencional, respiração de sessenta segundos ou reconhece três coisas boas do dia, o cérebro fortalece novas rotas neurais, reduzindo a ansiedade e elevando o foco para aprender.",
    motionOverlay: {
      eyebrow: "Exemplo de Neuroaprendizagem",
      bigStat: "60 seg → +11 pts",
      statCaption: "Micro-práticas + ganho acadêmico (Durlak et al.)",
      chips: ["3 Coisas Boas", "Respiração Fisiológica"],
    },
    cameraMotion: {
      fromScale: 1.03,
      toScale: 1.12,
      fromX: "1.5%",
      toX: "-1.5%",
      fromY: "1%",
      toY: "-1%",
    },
    googleFlowSpec: {
      cameraDirection: "Medium wide orbital pan around sunlit wooden table with cooperative card game",
      lightingSpec: "Vibrant natural golden studio fill light + warm wood reflection",
      audioMood: "Playful kinetic rhythm matching collaborative teamwork energy",
      veoPromptEn:
        "Smooth cinematic orbital camera pan around a sunlit wooden table in a modern Brazilian school studio. Diverse Brazilian teenagers and a smiling young educator laugh genuinely while flipping colorful geometric blank cards (teal, amber, magenta, green) in a cooperative Positive Education game. Warm golden window light, lively authentic expressions, shallow focus, ARRI Alexa cinema color grade, 24fps.",
    },
  },
  {
    id: "cena-04",
    sceneNumber: "04",
    title: "O app inspirado no curso de Yale + AlegrIA",
    startSec: 34,
    endSec: 46,
    durationSec: 12,
    accentHex: "#4EAD2B",
    narrationPtBr:
      "É por isso que criamos este app: inspirado nas pesquisas por trás do curso mais concorrido da história de Yale, traduzido para o Brasil com cinco módulos curtos, dinâmicas gamificadas, PERMA Lab e a AlegrIA acolhendo você.",
    motionOverlay: {
      eyebrow: "Ciência do Bem-Estar Educacional",
      bigStat: "5 Módulos",
      statCaption: "PERMA Lab + Tutora AlegrIA + Sem Placar Punitivo",
      chips: ["Grátis para começar", "LGPD Art. 14"],
    },
    cameraMotion: {
      fromScale: 1.1,
      toScale: 1.02,
      fromX: "1.5%",
      toX: "-1%",
      fromY: "-0.8%",
      toY: "0.8%",
    },
    googleFlowSpec: {
      cameraDirection: "Gentle tracking shot in tropical sunlit school courtyard, 35mm f/1.8",
      lightingSpec: "Open-air golden sunlight filtered through Brazilian greenery, warm bounce fill",
      audioMood: "Bright contemporary tempo, warm human connection",
      veoPromptEn:
        "Gentle cinematic tracking shot in a lush sunlit courtyard of a modern Brazilian high school. Two diverse Brazilian teenagers sit on a warm wooden bench briefly smiling at a smartphone tilted away from camera, then look up laughing warmly with a third friend nearby. Authentic mindful connection, golden-hour backlight through tropical trees, crisp documentary cinematography, 24fps.",
    },
  },
  {
    id: "cena-05",
    sceneNumber: "05",
    title: "Ecossistema Instituto Felicidade para Todos",
    startSec: 46,
    endSec: 58,
    durationSec: 12,
    accentHex: "#FEA917",
    narrationPtBr:
      "Tudo isso faz parte do ecossistema do Instituto Felicidade para Todos: democratizar a ciência do bem-estar gratuitamente para jovens, cuidar de professores e apoiar escolas e empresas com evidências reais.",
    motionOverlay: {
      eyebrow: "Proposta de Valor & Impacto Auditável",
      bigStat: "110.000+",
      statCaption: "pessoas pesquisadas · -78% absenteísmo · +23% lucratividade (Gallup, Q12 2024)",
      chips: ["Mensurar → Educar", "Transformar → Evoluir"],
    },
    cameraMotion: {
      fromScale: 1.02,
      toScale: 1.1,
      fromX: "-1.2%",
      toX: "1.2%",
      fromY: "0.5%",
      toY: "-1%",
    },
    googleFlowSpec: {
      cameraDirection: "Wide architectural pull-back/glide inside timber & glass Brazilian pavilion",
      lightingSpec: "Architectural golden-hour sunlight sweeping long warm shadows across slatted wood",
      audioMood: "Inspiring institutional swell with warm piano & strings",
      veoPromptEn:
        "Sweeping wide cinematic glide shot inside a contemporary Brazilian architectural pavilion with warm slatted wood ceilings and tall sunlit glass walls. Two diverse teenagers, a smiling teacher, and a poised school director walk together in uplifting conversation bathed in golden sunlight. Sense of institutional scale, trust, and collective purpose, ARRI Alexa 65, 24fps.",
    },
  },
  {
    id: "cena-06",
    sceneNumber: "06",
    title: "Vamos juntos virar esse jogo",
    startSec: 58,
    endSec: 68,
    durationSec: 10,
    accentHex: "#00C2CB",
    narrationPtBr:
      "Porque felicidade não é privilégio: é ciência compartilhada. Vamos juntos virar esse jogo? Comece agora o Módulo Um gratuitamente aqui na página.",
    motionOverlay: {
      eyebrow: "Instituto Felicidade para Todos",
      bigStat: "Vamos Juntos",
      statCaption: "Comece o Módulo 1 gratuitamente agora",
      chips: ["Sem cartão de crédito", "100% em Português"],
    },
    cameraMotion: {
      fromScale: 1.03,
      toScale: 1.11,
      fromX: "0%",
      toX: "0%",
      fromY: "0.8%",
      toY: "-0.8%",
    },
    googleFlowSpec: {
      cameraDirection: "Medium-wide slow push-in toward welcoming host with diverse community smiling behind",
      lightingSpec: "Radiant golden-hour glow + subtle rainbow prism light flares across frame edges",
      audioMood: "Warm resonant closing call-to-action with gentle bright resolve chord",
      veoPromptEn:
        "Slow inspiring cinematic push-in medium-wide shot of the same Brazilian female host in a light cream blazer standing on a sunlit modern school veranda, smiling warmly to camera with open inviting hands while diverse Brazilian teenagers and smiling educators gather cheerfully behind her. Golden-hour glow, delicate rainbow prism lens flares, joyful hopeful collective finale, 24fps.",
    },
  },
];

export function serializeGoogleFlowScript(): string {
  const header = [
    "ROTEIRO & STORYBOARD TÉCNICO PARA GOOGLE FLOW (VEO)",
    "Projeto: Ciência do Bem-Estar Educacional — Instituto Felicidade para Todos",
    `Duração total estimada: ${WELLBEING_REEL_DURATION_LABEL} (6 cenas)`,
    "Tom de voz: Jovem-institucional, caloroso, com leve humor inteligente, ancorado em neurociência.",
    "Nota de independência: Iniciativa brasileira independente inspirada em pesquisas acadêmicas públicas (sem afiliação ou endosso de Yale University).",
    "================================================================",
    "",
  ].join("\n");

  const body = WELLBEING_REEL_SCENES.map((scene) =>
    [
      `CENA ${scene.sceneNumber} (${String(Math.floor(scene.startSec / 60)).padStart(2, "0")}:${String(scene.startSec % 60).padStart(2, "0")} – ${String(Math.floor(scene.endSec / 60)).padStart(2, "0")}:${String(scene.endSec % 60).padStart(2, "0")}) — ${scene.title}`,
      `Locução PT-BR: "${scene.narrationPtBr}"`,
      `Motion Graphic: [${scene.motionOverlay.eyebrow}] ${scene.motionOverlay.bigStat} — ${scene.motionOverlay.statCaption}`,
      `Câmera: ${scene.googleFlowSpec.cameraDirection}`,
      `Iluminação: ${scene.googleFlowSpec.lightingSpec}`,
      `Trilha/Áudio: ${scene.googleFlowSpec.audioMood}`,
      `Prompt Google Flow / Veo (EN):`,
      scene.googleFlowSpec.veoPromptEn,
      "----------------------------------------------------------------",
    ].join("\n"),
  ).join("\n\n");

  return `${header}${body}`;
}
