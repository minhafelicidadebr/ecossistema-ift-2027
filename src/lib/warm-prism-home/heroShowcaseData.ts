import { FPT_LOGO_PETALS, type AudienceId } from "./knowledgeTreeEngine.ts";

export type HeroCinemaSlideId = "instituto" | AudienceId;
export type HeroStudioVoiceName = "Kore" | "Aoede" | "Leda" | "Zephyr";

export interface HeroSolarSlide {
  id: HeroCinemaSlideId;
  step: string;
  /** Perfil alvo na árvore de decisão (null para o Ato 0 institucional) */
  audienceId: AudienceId | null;
  /** Rota direta opcional quando o CTA navega para outra página */
  directRoute?: string;
  shortTabLabel: string;
  chapterBadge: string;
  audienceLabel: string;
  solutionTitle: string;
  valueHook: string;
  subtitleLine: string;
  highlights: readonly [string, string, string];
  scriptNarration: string;
  voiceName: HeroStudioVoiceName;
  voiceStyleDirection: string;
  voiceLabel: string;
  ctaLabel: string;
  accentHex: string;
  secondaryHex: string;
  durationMs: number;
  kenBurns: {
    fromScale: number;
    toScale: number;
    fromX: number;
    toX: number;
    fromY: number;
    toY: number;
  };
  imageAlt: string;
}

export const HERO_SOLAR_SLIDES: readonly HeroSolarSlide[] = [
  {
    id: "instituto",
    step: "01",
    audienceId: null,
    directRoute: "/proposito-metodologico",
    shortTabLabel: "O Instituto",
    chapterBadge: "Manifesto · Ciência & Propósito",
    audienceLabel: "Instituto Felicidade para Todos",
    solutionTitle: "Da Crise do Esgotamento à Virada Científica dos 40% Treináveis",
    valueHook:
      "Vivemos uma epidemia silenciosa de ansiedade e cansaço emocional — mas a neurociência comprova que até 40% do bem-estar depende de práticas intencionais que podem ser aprendidas. Democratizamos a Ciência da Felicidade unindo rigor científico, tecnologia humana e acesso gratuito.",
    subtitleLine:
      "“Até 40% da nossa felicidade pode ser treinada com ciência, método e comunidade.”",
    highlights: [
      "40% treinável · Neurociência",
      "Acesso gratuito via impacto social",
      "Mensurar · Educar · Transformar · Evoluir",
    ],
    scriptNarration:
      "Bem-vindo ao Instituto Felicidade para Todos! Vivemos tempos desafiadores de ansiedade e esgotamento, mas a ciência traz uma virada real: até quarenta por cento do nosso bem-estar pode ser treinado com hábitos intencionais. Nossa missão é democratizar a Ciência da Felicidade com tecnologia humana e soluções gratuitas para escolas, famílias, empresas e cidades inteiras florescerem juntas.",
    voiceName: "Kore",
    voiceStyleDirection:
      "Warm, radiant, deeply empathetic Brazilian Portuguese female presenter, welcoming smile in voice, uplifting documentary cadence, clear diction, inspiring and energetic",
    voiceLabel: "Estúdio PT-BR · Voz Kore",
    ctaLabel: "Conhecer o Manifesto & Princípios",
    accentHex: FPT_LOGO_PETALS.cyan.hex,
    secondaryHex: FPT_LOGO_PETALS.sun.hex,
    durationMs: 11500,
    kenBurns: {
      fromScale: 1.0,
      toScale: 1.08,
      fromX: -0.7,
      toX: 1.0,
      fromY: 0,
      toY: -0.6,
    },
    imageAlt:
      "Jovens, educadora, famílias e lideranças comunitárias caminhando em diálogo sob luz dourada solar em pavilhão contemporâneo inspirado em Brasília",
  },
  {
    id: "cidadao",
    step: "02",
    audienceId: "cidadao",
    shortTabLabel: "Cidadão",
    chapterBadge: "Jovens & Famílias",
    audienceLabel: "Cidadão, Jovens e Famílias",
    solutionTitle: "Ciência da Felicidade, Provinha da Alegria e Trilhas para Toda a Família",
    valueHook:
      "Descubra seu perfil PERMA+V em minutos, viva formações gratuitas e gamificadas com Diplominha ao vivo, Roleta do Impacto Positivo, poemas ilustrados e vídeos TED para fortalecer laços em casa.",
    subtitleLine:
      "“Aprendizado leve, científico e gratuito que transforma a rotina dentro de casa.”",
    highlights: [
      "Formações gamificadas gratuitas",
      "Diplominha + Roleta + TEDs em família",
      "Diagnóstico PERMA+V imediato",
    ],
    scriptNarration:
      "Para você, jovens e famílias, criamos trilhas leves e gratuitas em Ciência do Bem-Estar e Ciência da Felicidade. Você descobre seu perfil em poucos minutos, gera seu Diplominha ao vivo e ainda gira a Roleta do Impacto Positivo para desbloquear poemas e vídeos TED que aproximam toda a família!",
    voiceName: "Aoede",
    voiceStyleDirection:
      "Warm, lively, joyful Brazilian Portuguese female narrator, friendly conversational intimacy, upbeat rhythmic warmth like a caring mentor speaking directly to families",
    voiceLabel: "Estúdio PT-BR · Voz Aoede",
    ctaLabel: "Começar minha Trilha Gratuita",
    accentHex: FPT_LOGO_PETALS.sun.hex,
    secondaryHex: FPT_LOGO_PETALS.cyan.hex,
    durationMs: 10500,
    kenBurns: {
      fromScale: 1.0,
      toScale: 1.07,
      fromX: -0.6,
      toX: 1.2,
      fromY: 0,
      toY: -0.8,
    },
    imageAlt:
      "Jovem brasileira e mãe sorrindo juntas em mesa iluminada pelo sol com curvas douradas e ciano de ilustração editorial minimalista",
  },
  {
    id: "escolas",
    step: "03",
    audienceId: "escolas",
    directRoute: "/escolas#cenarios",
    shortTabLabel: "Escolas",
    chapterBadge: "Piloto 2027 · BNCC",
    audienceLabel: "Escolas, Educadores e Gestão",
    solutionTitle:
      "Ecossistema de Educação Positiva com Estúdio IA para Professores e Mural de Gentilezas",
    valueHook:
      "Integre Ciência do Bem-Estar para adolescentes, Formação 7 Eixos para docentes, planos de aula em minutos no Estúdio Educador com IA e Mural de Gentilezas protegido pela LGPD — elevando clima escolar e aprendizagem.",
    subtitleLine:
      "“Educação Positiva não concorre com a nota: ela multiplica o aprendizado e protege o professor.”",
    highlights: [
      "Alinhado à BNCC + LGPD Art. 14",
      "Estúdio Educador com IA",
      "5 Escolas Piloto 2027 abertas",
    ],
    scriptNarration:
      "Para escolas e educadores, oferecemos um ecossistema completo alinhado à BNCC. Alunos aprendem regulação emocional e gentileza, professores ganham o Estúdio Educador com inteligência artificial para criar planos de aula em minutos, e a gestão acompanha indicadores reais de florescimento escolar.",
    voiceName: "Kore",
    voiceStyleDirection:
      "Inspiring, confident, warm Brazilian Portuguese female educator voice, bright enthusiasm, clear didactic cadence, empowering and optimistic",
    voiceLabel: "Estúdio PT-BR · Voz Kore",
    ctaLabel: "Conhecer Programa para Escolas",
    accentHex: FPT_LOGO_PETALS.cyan.hex,
    secondaryHex: FPT_LOGO_PETALS.amber.hex,
    durationMs: 10500,
    kenBurns: {
      fromScale: 1.01,
      toScale: 1.08,
      fromX: 0.8,
      toX: -1.0,
      fromY: 0.4,
      toY: -0.6,
    },
    imageAlt:
      "Educadora brasileira orientando adolescentes sorridentes em estúdio escolar ensolarado com arcos luminosos em ciano e âmbar",
  },
  {
    id: "empresas",
    step: "04",
    audienceId: "empresas",
    directRoute: "/playbook-nr1",
    shortTabLabel: "Empresas",
    chapterBadge: "NR-1 Positiva · Base Oxford",
    audienceLabel: "Empresas, RH e Lideranças",
    solutionTitle: "Gestão de NR-1 Humanizada com Ciência do Bem-Estar no Trabalho",
    valueHook:
      "Baseado em mais de 3.000 estudos científicos revisados pela Universidade de Oxford: transforme a adequação obrigatória à NR-1 (GRO/PGR psicossocial) em cultura de confiança, saúde emocional e desempenho sustentável.",
    subtitleLine:
      "“Da obrigação legal da NR-1 a um diferencial humano com evidência científica de Oxford.”",
    highlights: [
      "+3.000 estudos · Base Oxford",
      "Playbook GRO/PGR Psicossocial",
      "Redução de burnout e turnover",
    ],
    scriptNarration:
      "Para empresas e lideranças, transformamos a nova exigência psicossocial da NR-1 em vantagem humana real. Com módulos baseados em mais de três mil estudos revisados pela Universidade de Oxford, sua equipe ganha saúde emocional, segurança jurídica e produtividade sustentável.",
    voiceName: "Leda",
    voiceStyleDirection:
      "Poised, warm, trustworthy executive Brazilian Portuguese female voice, articulate and reassuring, luminous contemporary professionalism with genuine empathy",
    voiceLabel: "Estúdio PT-BR · Voz Leda",
    ctaLabel: "Explorar NR-1 da Felicidade",
    accentHex: FPT_LOGO_PETALS.amber.hex,
    secondaryHex: FPT_LOGO_PETALS.cyan.hex,
    durationMs: 10500,
    kenBurns: {
      fromScale: 1.0,
      toScale: 1.07,
      fromX: -0.8,
      toX: 1.0,
      fromY: -0.4,
      toY: 0.5,
    },
    imageAlt:
      "Equipe diversa brasileira dialogando em escritório envidraçado e arborizado sob luz solar com ondas minimalistas douradas e ciano",
  },
  {
    id: "governo",
    step: "05",
    audienceId: "governo",
    directRoute: "/cidade-feliz-studio",
    shortTabLabel: "Cidades",
    chapterBadge: "FIB · 17 ODS · ISO 37120",
    audienceLabel: "Governos, Prefeituras e Cidades",
    solutionTitle: "Programa Cidade Feliz & Inteligência Territorial de Bem-Estar",
    valueHook:
      "Leve aplicativos e formações white-label para escolas públicas, servidores, bairros e cidadãos, medindo a evolução do território com Felicidade Interna Bruta (FIB), 17 ODS da ONU e norma ISO 37120.",
    subtitleLine:
      "“Políticas públicas guiadas por dados vivos de bem-estar, pertencimento e sustentabilidade.”",
    highlights: [
      "Plataforma White-Label Municipal",
      "Painéis FIB, 17 ODS e ISO 37120",
      "Escala para toda a rede pública",
    ],
    scriptNarration:
      "Para prefeituras, governos e gestores públicos, o Programa Cidade Feliz leva o ecossistema completo para escolas, servidores e bairros, medindo o florescimento do município com Felicidade Interna Bruta, os dezessete ODS e a norma internacional ISO trinta e sete mil cento e vinte.",
    voiceName: "Zephyr",
    voiceStyleDirection:
      "Visionary, bright, energetic Brazilian Portuguese narrator, inspiring civic optimism, crisp modern broadcast clarity, warm and engaging",
    voiceLabel: "Estúdio PT-BR · Voz Zephyr",
    ctaLabel: "Abrir Estúdio Cidade Feliz",
    accentHex: FPT_LOGO_PETALS.green.hex,
    secondaryHex: FPT_LOGO_PETALS.sun.hex,
    durationMs: 10500,
    kenBurns: {
      fromScale: 1.02,
      toScale: 1.09,
      fromX: 0.6,
      toX: -1.2,
      fromY: 0.5,
      toY: -0.5,
    },
    imageAlt:
      "Parque urbano brasileiro ensolarado com famílias caminhando e pedalando sob curvas luminosas verdes, ciano e douradas",
  },
  {
    id: "comunidades",
    step: "06",
    audienceId: "comunidades",
    shortTabLabel: "Comunidades",
    chapterBadge: "Vínculos & Convivência",
    audienceLabel: "Comunidades, Bairros e Condomínios",
    solutionTitle: "Aplicativos e Encontros de Bem-Estar para Todas as Idades",
    valueHook:
      "Ative círculos de convivência, desafios de gentileza e a formação Introdução à Ciência da Felicidade no seu bairro ou condomínio — reduzindo a solidão urbana e construindo redes de apoio reais.",
    subtitleLine:
      "“Cidades mais humanas começam na praça, no condomínio e na vizinhança que se cuida.”",
    highlights: [
      "Apps abertos para todas as idades",
      "Introdução à Ciência da Felicidade",
      "Círculos locais de convivência",
    ],
    scriptNarration:
      "Para comunidades, bairros e condomínios, liberamos aplicativos e formações gratuitas para todas as gerações. É o jeito simples e acolhedor de combater a solidão urbana e transformar vizinhos em uma rede ativa de gentileza e apoio mútuo.",
    voiceName: "Aoede",
    voiceStyleDirection:
      "Affectionate, gentle, bright Brazilian Portuguese female voice, cozy neighborhood warmth, smiling and inviting tone",
    voiceLabel: "Estúdio PT-BR · Voz Aoede",
    ctaLabel: "Ativar na Minha Comunidade",
    accentHex: FPT_LOGO_PETALS.magenta.hex,
    secondaryHex: FPT_LOGO_PETALS.green.hex,
    durationMs: 9500,
    kenBurns: {
      fromScale: 1.0,
      toScale: 1.07,
      fromX: -0.5,
      toX: 0.9,
      fromY: 0.4,
      toY: -0.6,
    },
    imageAlt:
      "Vizinhos brasileiros de diferentes gerações compartilhando café em jardim ensolarado com fitas ilustrativas em magenta, verde e dourado",
  },
  {
    id: "oscs",
    step: "07",
    audienceId: "oscs",
    shortTabLabel: "ONGs & OSCs",
    chapterBadge: "Impacto Social & Redes",
    audienceLabel: "ONGs, OSCs e Parceiros da Educação",
    solutionTitle: "Tecnologia Social Gratuita e Parcerias para Democratizar o Florescimento",
    valueHook:
      "Multiplique o alcance de projetos sociais com nossos aplicativos gratuitos, suporte da Sra. AlegrIA, indicadores de impacto alinhados aos 17 ODS e reconhecimento oficial como Parceiro da Educação.",
    subtitleLine:
      "“Juntos, levamos a Ciência da Felicidade até alcançar 100% de gratuidade para o Brasil.”",
    highlights: [
      "Ecossistema aberto para OSCs",
      "Relatórios de impacto nos 17 ODS",
      "Chancela Parceiro da Educação",
    ],
    scriptNarration:
      "E para ONGs, OSCs e projetos sociais, somamos forças para multiplicar impacto real. Oferecemos tecnologia gratuita, apoio da Sra. AlegrIA e relatórios conectados aos ODS, caminhando lado a lado até que toda a Ciência da Felicidade seja cem por cento acessível a cada estudante brasileiro.",
    voiceName: "Kore",
    voiceStyleDirection:
      "Generous, heartfelt, mobilizing Brazilian Portuguese female presenter, vibrant smile and authentic purpose, warm celebratory close",
    voiceLabel: "Estúdio PT-BR · Voz Kore",
    ctaLabel: "Conectar Projeto Social / OSC",
    accentHex: FPT_LOGO_PETALS.magenta.hex,
    secondaryHex: FPT_LOGO_PETALS.sun.hex,
    durationMs: 10500,
    kenBurns: {
      fromScale: 1.01,
      toScale: 1.08,
      fromX: 0.7,
      toX: -0.8,
      fromY: -0.3,
      toY: 0.5,
    },
    imageAlt:
      "Educadores e voluntários sorrindo em centro cultural iluminado sob um arco prismático solar de cinco cores",
  },
];

export function getHeroSolarSlideById(slideId: string): HeroSolarSlide | undefined {
  return HERO_SOLAR_SLIDES.find((slide) => slide.id === slideId);
}

export function getTotalHeroReelDurationMs(): number {
  return HERO_SOLAR_SLIDES.reduce((acc, s) => acc + s.durationMs, 0);
}
