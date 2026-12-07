import {
  prescribeSevenDayProtocol,
  type PrescribedSevenDayProtocol,
} from "./knowledge/permaActivationProtocols.ts";

export type PermaDimensionKey = "P" | "E" | "R" | "M" | "A" | "V";
export type PermaDimension = PermaDimensionKey;
export type PermaZone = "atencao" | "desenvolvimento" | "forca";
export type PermaAssessmentMode = "express" | "completo";

export interface PermaQuestion {
  id: string;
  dimension: PermaDimensionKey;
  chapterIndex: number;
  text: string;
  mode: PermaAssessmentMode;
}

export interface PermaDimensionMeta {
  key: PermaDimensionKey;
  shortLabel: string;
  label: string;
  colorHex: string;
  lightBgHex: string;
  chapterOpener: string;
  plainDescription: string;
  actions24_48h: [string, string];
  correlatedModule: {
    id: string;
    number: number;
    title: string;
    reason: string;
    path: string;
    toolLabel: string;
    toolPath: string;
  };
  correlatedAxis: {
    number: number;
    title: string;
    reason: string;
    path: string;
  };
  zoneCopy: Record<PermaZone, string>;
}

export const INSTITUTE_BRAND = {
  name: "Instituto Felicidade para Todos",
  mission:
    "Organização de impacto social com a missão de ativar e animar ecossistemas sustentáveis de felicidade humana, socioambiental e organizacional.",
  website: "https://www.felicidadeparatodos.com.br",
  websiteDisplay: "www.felicidadeparatodos.com.br",
  instagramHandle: "@felicidadeparatodosbr",
  instagramUrl: "https://instagram.com/felicidadeparatodosbr",
  whatsappDisplay: "+55 61 9 9564-8158",
  whatsappNumber: "5561995648158",
  email: "contato@felicidadeparatodos.org",
  logoHorizontalLocal: "/assets/brand/logo-horizontal.png",
  logoFullLocal: "/assets/brand/logo-full.png",
  logoHorizontalRemote:
    "https://felicidadeparatodos.com.br/assets/logo-horizontal-DkxgTxXi.png",
  logoFullRemote:
    "https://felicidadeparatodos.com.br/assets/logo-full-BcruAUmu.png",
} as const;

export const SCALE_OPTIONS = [
  { value: 1, label: "Quase nunca", short: "1" },
  { value: 2, label: "Poucas vezes", short: "2" },
  { value: 3, label: "Às vezes", short: "3" },
  { value: 4, label: "Muitas vezes", short: "4" },
  { value: 5, label: "Quase sempre", short: "5" },
] as const;

export const MICRO_ENCOURAGEMENTS = [
  "Boa. Resposta registrada.",
  "Fechou. Mais um passo no seu mapa.",
  "Quanto mais sincero(a), mais certeiro fica seu plano.",
  "Você está indo muito bem. Falta pouco.",
] as const;

export const NON_CLINICAL_ESCALATION_NOTE =
  "Este mapa é um retrato educacional das últimas 2 semanas — não substitui avaliação clínica. Se você estiver se sentindo muito sobrecarregado(a) por vários dias, converse com alguém de confiança e procure apoio profissional.";

export const PERMA_METHODOLOGICAL_CREDIT = {
  title: "Pesquisa de Bem-Estar Estudantil",
  subtitle: "Versão simplificada inspirada no modelo PERMA",
  citationTitle: "Modelo teórico PERMA — Martin Seligman (2011)",
  citationSummary:
    "Estrutura da Psicologia Positiva sobre florescimento humano e bem-estar.",
  fullCredit:
    "Esta pesquisa científica de bem-estar educacional é uma versão simplificada inspirada no Modelo teórico PERMA — Martin Seligman (2011), estrutura da Psicologia Positiva sobre florescimento humano e bem-estar, acrescida da dimensão de Vitalidade (+V).",
} as const;

export const PERMA_DIMENSIONS: Record<PermaDimensionKey, PermaDimensionMeta> = {
  P: {
    key: "P",
    shortLabel: "P",
    label: "Emoções Positivas",
    colorHex: "#D97706",
    lightBgHex: "#FEF3C7",
    chapterOpener: "Capítulo 1/6: Emoções Positivas. Bora medir o que te dá leveza?",
    plainDescription:
      "Cultivar momentos genuínos de serenidade, alegria e gratidão — mesmo em semanas corridas.",
    actions24_48h: [
      "Anotar 1 coisa boa do dia por 3 dias seguidos antes de dormir.",
      "Fazer uma pausa curta (5 min) sem tela para respirar e resetar o ritmo.",
    ],
    correlatedModule: {
      id: "hacks",
      number: 4,
      title: "Módulo 04 · Hackeando o Cérebro para Sentir-se Melhor",
      reason: "Ensina Savoring, visualização negativa e técnicas científicas para prolongar emoções positivas.",
      path: "/module/hacks",
      toolLabel: "Abrir Diário de Gratidão",
      toolPath: "/gratitude?module=hacks",
    },
    correlatedAxis: {
      number: 1,
      title: "Eixo 01 · A Ciência da Felicidade como Florescimento Humano",
      reason: "Explora PERMA+V, a teoria Broaden-and-Build de Barbara Fredrickson e o papel das emoções positivas.",
      path: "/ciencia-da-felicidade/eixo-1",
    },
    zoneCopy: {
      atencao:
        "Sua reserva de leveza e emoções restauradoras pede respiro intencional nesta semana.",
      desenvolvimento:
        "Você já vive bons momentos, e pequenas práticas de apreciação podem multiplicá-los.",
      forca:
        "Sua capacidade de notar e cultivar emoções positivas está funcionando como âncora protetora.",
    },
  },
  E: {
    key: "E",
    shortLabel: "E",
    label: "Engajamento",
    colorHex: "#0891B2",
    lightBgHex: "#CFFAFE",
    chapterOpener: "Capítulo 2/6: Engajamento. Vamos ver como anda seu modo foco.",
    plainDescription:
      "Entrar em imersão e presença plena (Flow) nas atividades que ativam seus talentos.",
    actions24_48h: [
      "Estudo ou foco em blocos: 15 min de concentração sem celular + 5 min de pausa (2 rodadas).",
      "Separar 1 distração principal e silenciá-la durante um bloco de atividade importante.",
    ],
    correlatedModule: {
      id: "rewirements",
      number: 3,
      title: "Módulo 03 · O Que Realmente Funciona (Os 6 Rewirements)",
      reason: "Mostra como aplicar suas Forças de Caráter para entrar em estado de Flow no dia a dia.",
      path: "/module/rewirements",
      toolLabel: "Explorar Forças de Caráter",
      toolPath: "/strengths?module=rewirements",
    },
    correlatedAxis: {
      number: 4,
      title: "Eixo 04 · Educação para a Felicidade",
      reason: "Conecta engajamento ativo, atenção plena (MindUP) e forças VIA na aprendizagem.",
      path: "/ciencia-da-felicidade/eixo-4",
    },
    zoneCopy: {
      atencao:
        "A fragmentação de atenção pode estar roubando seu prazer de aprender e realizar tarefas.",
      desenvolvimento:
        "Você entra em foco em alguns momentos; proteger blocos curtos sem interrupção eleva seu Flow.",
      forca:
        "Seu nível de absorção e interesse ativo nas atividades é uma fortaleza evidente.",
    },
  },
  R: {
    key: "R",
    shortLabel: "R",
    label: "Relacionamentos",
    colorHex: "#BE185D",
    lightBgHex: "#FCE7F3",
    chapterOpener: "Capítulo 3/6: Relacionamentos. Rede de apoio conta muito.",
    plainDescription:
      "Sentir pertencimento, escuta verdadeira e vínculos confiáveis — o maior preditor de longevidade.",
    actions24_48h: [
      "Mandar mensagem sincera para alguém de confiança e combinar um check-in rápido.",
      "Participar de 1 atividade compartilhada (estudo, conversa, esporte ou cultura) nesta semana.",
    ],
    correlatedModule: {
      id: "rewirements",
      number: 3,
      title: "Módulo 03 · Conexão Social & Atos de Bondade",
      reason: "Traz evidências de Harvard e Dunn/Epley sobre como pequenos gestos elevam vínculo e bem-estar.",
      path: "/module/rewirements",
      toolLabel: "Abrir Missões Sociais",
      toolPath: "/missions?module=rewirements",
    },
    correlatedAxis: {
      number: 7,
      title: "Eixo 07 · Relatório Mundial da Felicidade 2025 (Caring and Sharing)",
      reason: "Aprofunda os dados globais sobre confiança social, cuidado mútuo e impacto de compartilhar.",
      path: "/ciencia-da-felicidade/eixo-7",
    },
    zoneCopy: {
      atencao:
        "Reforçar sua rede de apoio com pequenos contatos reais pode trazer alívio rápido.",
      desenvolvimento:
        "Seus vínculos estão presentes; criar momentos de escuta sem tela vai aprofundar essa base.",
      forca:
        "Você conta com relações nutritivas e senso de apoio — um dos maiores escudos da ciência do bem-estar.",
    },
  },
  M: {
    key: "M",
    shortLabel: "M",
    label: "Significado",
    colorHex: "#6D28D9",
    lightBgHex: "#EDE9FE",
    chapterOpener: "Capítulo 4/6: Significado. O que faz sentido pra você ultimamente?",
    plainDescription:
      "Conectar escolhas diárias aos seus valores pessoais e à contribuição para algo maior.",
    actions24_48h: [
      "Escrever 3 valores que importam para você e escolher 1 atitude alinhada a eles nesta semana.",
      "Conectar um desafio atual de estudo ou trabalho a um propósito real que faça diferença.",
    ],
    correlatedModule: {
      id: "mentiras",
      number: 1,
      title: "Módulo 01 · As Grandes Mentiras Sobre Ser Feliz",
      reason: "Ajuda a separar metas externas vazias (Miswanting) do que realmente gera sentido duradouro.",
      path: "/module/mentiras",
      toolLabel: "Abrir Roda da Vida",
      toolPath: "/lifewheel?module=mentiras",
    },
    correlatedAxis: {
      number: 2,
      title: "Eixo 02 · Felicidade e Desenvolvimento Sustentável",
      reason: "Une propósito pessoal, Felicidade Interna Bruta (FIB) e contribuição socioambiental.",
      path: "/ciencia-da-felicidade/eixo-2",
    },
    zoneCopy: {
      atencao:
        "A rotina no piloto automático pode estar desconectada do que realmente importa para você.",
      desenvolvimento:
        "Você enxerga direção em partes da semana; explicitar seus valores trará ainda mais clareza.",
      forca:
        "Senso de propósito claro: suas escolhas dialogam bem com seus valores e impacto no mundo.",
    },
  },
  A: {
    key: "A",
    shortLabel: "A",
    label: "Realização",
    colorHex: "#1D4ED8",
    lightBgHex: "#DBEAFE",
    chapterOpener: "Capítulo 5/6: Realização. Pequenas vitórias também valem.",
    plainDescription:
      "Perceber progresso concreto, celebrar avanços e transformar intenção em ação consistente.",
    actions24_48h: [
      "Definir 1 meta pequena e específica para amanhã usando o método WOOP e marcar como concluída.",
      "Listar 2 vitórias recentes (mesmo discretas) e reconhecer o esforço investido.",
    ],
    correlatedModule: {
      id: "habitos",
      number: 5,
      title: "Módulo 05 · Virando o Jogo da Vida Real (WOOP & Hábitos)",
      reason: "Ensina o framework WOOP, planos SE-ENTÃO e Design de Ambiente para manter constância.",
      path: "/module/habitos",
      toolLabel: "Iniciar Desafio 21 Dias",
      toolPath: "/challenge21?module=habitos",
    },
    correlatedAxis: {
      number: 6,
      title: "Eixo 06 · Felicidade no Trabalho e Realização Saudável",
      reason: "Trabalha progresso sustentável, segurança psicológica e prevenção de esgotamento.",
      path: "/ciencia-da-felicidade/eixo-6",
    },
    zoneCopy: {
      atencao:
        "Metas grandes demais ou comparação constante podem estar travando sua sensação de avanço.",
      desenvolvimento:
        "Quebrar objetivos em micro-entregas visíveis vai acelerar sua confiança e constância.",
      forca:
        "Você transforma planos em entregas reais e reconhece seu próprio progresso com equilíbrio.",
    },
  },
  V: {
    key: "V",
    shortLabel: "V",
    label: "Vitalidade",
    colorHex: "#047857",
    lightBgHex: "#D1FAE5",
    chapterOpener: "Capítulo 6/6: Vitalidade. Corpo e mente jogam no mesmo time.",
    plainDescription:
      "Cuidar do sono, movimento, pausas e energia física — a base biológica da saúde emocional.",
    actions24_48h: [
      "Ajustar o horário de sono em 15–30 minutos mais cedo por 2 noites seguidas.",
      "Incluir uma pausa de respiração guiada + hidratação e 15 minutos de luz natural no dia.",
    ],
    correlatedModule: {
      id: "expectativas",
      number: 2,
      title: "Módulo 02 · O Bug das Expectativas + Rotina de Sono e Energia",
      reason: "Combina descompressão da comparação mental com práticas somáticas para recuperar energia.",
      path: "/module/expectativas",
      toolLabel: "Praticar Respiração Guiada",
      toolPath: "/breathing?module=expectativas",
    },
    correlatedAxis: {
      number: 3,
      title: "Eixo 03 · Progresso Socioeconômico, Tempo e Qualidade de Vida",
      reason: "Aborda abundância de tempo, equilíbrio de rotina e indicadores reais de saúde integral.",
      path: "/ciencia-da-felicidade/eixo-3",
    },
    zoneCopy: {
      atencao:
        "Seu corpo está sinalizando desgaste — recuperar sono e micro-pausas é a alavanca nº 1 agora.",
      desenvolvimento:
        "Sua energia oscila ao longo da semana; pequenos ajustes de sono e movimento farão diferença rápida.",
      forca:
        "Boa base física e disposição restauradora sustentando seu equilíbrio mental.",
    },
  },
};

export const PERMA_ORDER: PermaDimensionKey[] = ["P", "E", "R", "M", "A", "V"];

// 24 itens objetivos (6 capítulos × 4 itens por dimensão PERMA+V)
// Janela temporal: últimas 2 semanas | Escala 1–5 (1 = quase nunca, 5 = quase sempre)
// Os 2 primeiros itens de cada dimensão compõem o Modo Express (12 itens); todos os 24 compõem o Modo Completo.
export const PERMA_QUESTIONS_24: PermaQuestion[] = [
  // P · Emoções Positivas
  {
    id: "p1",
    dimension: "P",
    chapterIndex: 0,
    mode: "express",
    text: "Nas últimas duas semanas, senti momentos genuínos de alegria, leveza ou gratidão no meu dia.",
  },
  {
    id: "p2",
    dimension: "P",
    chapterIndex: 0,
    mode: "express",
    text: "Consegui pausar e apreciar pequenas experiências positivas, mesmo em dias corridos.",
  },
  {
    id: "p3",
    dimension: "P",
    chapterIndex: 0,
    mode: "completo",
    text: "Senti serenidade ou entusiasmo ao iniciar atividades cotidianas, mesmo diante de tarefas comuns.",
  },
  {
    id: "p4",
    dimension: "P",
    chapterIndex: 0,
    mode: "completo",
    text: "Quando surgiu um contratempo, consegui regular minha reação sem perder de vista o que ainda ia bem.",
  },
  // E · Engajamento (Flow)
  {
    id: "e1",
    dimension: "E",
    chapterIndex: 1,
    mode: "express",
    text: "Fiquei tão envolvido(a) em uma atividade de estudo, projeto ou interesse que perdi a noção do tempo.",
  },
  {
    id: "e2",
    dimension: "E",
    chapterIndex: 1,
    mode: "express",
    text: "Consegui manter o foco no que estava fazendo sem me dispersar o tempo todo com notificações.",
  },
  {
    id: "e3",
    dimension: "E",
    chapterIndex: 1,
    mode: "completo",
    text: "Usei meus pontos fortes ou talentos naturais em atividades importantes desta quinzena.",
  },
  {
    id: "e4",
    dimension: "E",
    chapterIndex: 1,
    mode: "completo",
    text: "Senti curiosidade genuína e interesse ativo ao aprender algo novo ou resolver um desafio.",
  },
  // R · Relacionamentos Positivos
  {
    id: "r1",
    dimension: "R",
    chapterIndex: 2,
    mode: "express",
    text: "Senti que tenho pessoas de confiança com quem posso conversar com sinceridade quando preciso.",
  },
  {
    id: "r2",
    dimension: "R",
    chapterIndex: 2,
    mode: "express",
    text: "Tive trocas acolhedoras e momentos de escuta genuína com amigos, família ou colegas.",
  },
  {
    id: "r3",
    dimension: "R",
    chapterIndex: 2,
    mode: "completo",
    text: "Senti que minhas conquistas e preocupações são respeitadas e celebradas por pessoas próximas.",
  },
  {
    id: "r4",
    dimension: "R",
    chapterIndex: 2,
    mode: "completo",
    text: "Pratiquei gestos concretos de cuidado, gentileza ou colaboração com alguém do meu convívio.",
  },
  // M · Significado & Propósito
  {
    id: "m1",
    dimension: "M",
    chapterIndex: 3,
    mode: "express",
    text: "Senti que minhas escolhas e esforços recentes fazem sentido com o que eu realmente valorizo.",
  },
  {
    id: "m2",
    dimension: "M",
    chapterIndex: 3,
    mode: "express",
    text: "Percebi que minhas ações contribuem de alguma forma positiva para mim ou para outras pessoas.",
  },
  {
    id: "m3",
    dimension: "M",
    chapterIndex: 3,
    mode: "completo",
    text: "Tenho clareza sobre a direção que desejo construir nos meus estudos, trabalho ou projeto de vida.",
  },
  {
    id: "m4",
    dimension: "M",
    chapterIndex: 3,
    mode: "completo",
    text: "Senti conexão com uma causa, comunidade ou propósito maior do que apenas metas imediatas.",
  },
  // A · Realização & Conquistas
  {
    id: "a1",
    dimension: "A",
    chapterIndex: 4,
    mode: "express",
    text: "Consegui dar passos concretos em metas importantes para mim e reconhecer meu progresso.",
  },
  {
    id: "a2",
    dimension: "A",
    chapterIndex: 4,
    mode: "express",
    text: "Mesmo diante de obstáculos, encontrei formas práticas de avançar sem desistir de tudo.",
  },
  {
    id: "a3",
    dimension: "A",
    chapterIndex: 4,
    mode: "completo",
    text: "Concluí combinados importantes comigo mesmo(a) em vez de apenas acumular tarefas inacabadas.",
  },
  {
    id: "a4",
    dimension: "A",
    chapterIndex: 4,
    mode: "completo",
    text: "Encarei erros ou dificuldades recentes como oportunidade de ajuste de estratégia, não como fracasso fixo.",
  },
  // V · Vitalidade
  {
    id: "v1",
    dimension: "V",
    chapterIndex: 5,
    mode: "express",
    text: "Acordei com energia suficiente e qualidade de sono adequada para encarar minhas atividades.",
  },
  {
    id: "v2",
    dimension: "V",
    chapterIndex: 5,
    mode: "express",
    text: "Cuidei do meu corpo com pausas, movimento, água ou momentos de respiro fora das telas.",
  },
  {
    id: "v3",
    dimension: "V",
    chapterIndex: 5,
    mode: "completo",
    text: "Mantive horários minimamente regulares de descanso e desconexão digital antes de dormir.",
  },
  {
    id: "v4",
    dimension: "V",
    chapterIndex: 5,
    mode: "completo",
    text: "Senti disposição física e clareza mental para sustentar minha rotina até o fim do dia.",
  },
];

// Compatibilidade retroativa: versão Express de 12 itens (2 por dimensão)
export const PERMA_QUESTIONS: PermaQuestion[] = PERMA_QUESTIONS_24.filter(
  (q) => q.mode === "express",
);

export function getPermaQuestions(mode: PermaAssessmentMode): PermaQuestion[] {
  return mode === "completo" ? PERMA_QUESTIONS_24 : PERMA_QUESTIONS;
}

export function classifyPermaZone(score: number): PermaZone {
  if (score <= 39) return "atencao";
  if (score <= 69) return "desenvolvimento";
  return "forca";
}

export const ZONE_LABELS: Record<
  PermaZone,
  { label: string; range: string; badgeClass: string; hex: string }
> = {
  atencao: {
    label: "Zona de Atenção",
    range: "0–39%",
    badgeClass:
      "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800/60",
    hex: "#E11D48",
  },
  desenvolvimento: {
    label: "Em Desenvolvimento",
    range: "40–69%",
    badgeClass:
      "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800/60",
    hex: "#D97706",
  },
  forca: {
    label: "Zona de Força",
    range: "70–100%",
    badgeClass:
      "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/60",
    hex: "#059669",
  },
};

export interface PermaDimensionResult {
  key: PermaDimensionKey;
  score: number;
  zone: PermaZone;
  meta: PermaDimensionMeta;
}

export interface PermaAssessmentResult {
  participantName: string;
  firstName: string;
  participantEmail: string;
  completedAtIso: string;
  mode: PermaAssessmentMode;
  itemCount: number;
  overallScore: number;
  overallZone: PermaZone;
  dimensions: PermaDimensionResult[];
  strengths: PermaDimensionResult[];
  priorities: PermaDimensionResult[];
  intimateHeadline: string;
  intimateNarrative: string;
  microplan24_48h: {
    dimensionKey: PermaDimensionKey;
    dimensionLabel: string;
    zone: PermaZone;
    action: string;
    colorHex: string;
  }[];
  sevenDayProtocol: PrescribedSevenDayProtocol;
  recommendedModules: PermaDimensionMeta["correlatedModule"][];
  recommendedAxes: PermaDimensionMeta["correlatedAxis"][];
}

export function extractFirstName(fullName: string): string {
  const cleaned = fullName.trim().replace(/\s+/g, " ");
  if (!cleaned) return "você";
  const first = cleaned.split(" ")[0];
  return first.charAt(0).toUpperCase() + first.slice(1);
}

export function computePermaResult(
  answers: Record<string, number>,
  participantName: string,
  participantEmail: string,
  mode?: PermaAssessmentMode,
): PermaAssessmentResult {
  const answeredKeys = Object.keys(answers);
  const inferredMode: PermaAssessmentMode =
    mode ?? (answeredKeys.length > 12 || answeredKeys.some((k) => /[34]$/.test(k)) ? "completo" : "express");
  const activeQuestions = getPermaQuestions(inferredMode);

  const dimensions: PermaDimensionResult[] = PERMA_ORDER.map((key) => {
    const dimQuestions = activeQuestions.filter((q) => q.dimension === key);
    const values = dimQuestions.map((q) => answers[q.id] ?? 3);
    const avg = values.reduce((acc, v) => acc + v, 0) / values.length;
    // Scale 1..5 normalized cleanly to 0..100: ((avg - 1) / 4) * 100
    const score = Math.round(((avg - 1) / 4) * 100);
    return {
      key,
      score,
      zone: classifyPermaZone(score),
      meta: PERMA_DIMENSIONS[key],
    };
  });

  const overallScore = Math.round(
    dimensions.reduce((acc, d) => acc + d.score, 0) / dimensions.length,
  );
  const overallZone = classifyPermaZone(overallScore);

  const sortedAsc = [...dimensions].sort((a, b) => a.score - b.score);
  const sortedDesc = [...dimensions].sort((a, b) => b.score - a.score);

  const strengths = sortedDesc.slice(0, 2);
  // Rule from PDF microplan_engine: pick up to 2 lowest dimensions (preferring atencao/desenvolvimento)
  const needsFocus = sortedAsc.filter((d) => d.zone !== "forca");
  const priorities = (needsFocus.length > 0 ? needsFocus : sortedAsc).slice(0, 2);

  const firstName = extractFirstName(participantName);
  const topStrength = strengths[0];
  const topPriority = priorities[0];

  const intimateHeadline =
    overallZone === "forca"
      ? `${firstName}, seu ecossistema de florescimento está sólido — agora é hora de expandir com leveza.`
      : overallZone === "desenvolvimento"
        ? `${firstName}, você já tem uma base viva em ${topStrength.meta.label} — e uma alavanca clara em ${topPriority.meta.label}.`
        : `${firstName}, obrigado por responder com honestidade: cuidar de ${topPriority.meta.label} traz o maior alívio agora.`;

  const intimateNarrative =
    overallZone === "forca"
      ? `Nas últimas duas semanas, seu índice PERMA+V alcançou ${overallScore}%. ${topStrength.meta.label} (${topStrength.score}%) aparece como sua maior fortaleza atual. Para manter essa consistência sem cair no piloto automático, selecionamos práticas de refinamento em ${topPriority.meta.label} (${topPriority.score}%) conectadas aos nossos módulos e eixos.`
      : `Olhando para as suas últimas duas semanas, ${firstName}, seu índice geral está em ${overallScore}%. Sua âncora mais forte hoje é ${topStrength.meta.label} (${topStrength.score}%), enquanto o ponto que gera maior ganho imediato com pouco esforço é ${topPriority.meta.label} (${topPriority.score}%). Use este mapa como bússola gentil — sem cobrança, um micro-hábito por vez.`;

  const microplan24_48h = priorities.map((p) => ({
    dimensionKey: p.key,
    dimensionLabel: p.meta.label,
    zone: p.zone,
    action: p.meta.actions24_48h[0],
    colorHex: p.meta.colorHex,
  }));

  // Deduplicate recommended modules & axes while preserving priority order
  const seenModIds = new Set<string>();
  const recommendedModules: PermaDimensionMeta["correlatedModule"][] = [];
  for (const item of [...priorities, strengths[0]]) {
    if (!seenModIds.has(item.meta.correlatedModule.id)) {
      seenModIds.add(item.meta.correlatedModule.id);
      recommendedModules.push(item.meta.correlatedModule);
    }
    if (recommendedModules.length >= 2) break;
  }

  const seenAxisNums = new Set<number>();
  const recommendedAxes: PermaDimensionMeta["correlatedAxis"][] = [];
  for (const item of [...priorities, strengths[0]]) {
    if (!seenAxisNums.has(item.meta.correlatedAxis.number)) {
      seenAxisNums.add(item.meta.correlatedAxis.number);
      recommendedAxes.push(item.meta.correlatedAxis);
    }
    if (recommendedAxes.length >= 2) break;
  }

  const scoreRecord = dimensions.reduce<Record<PermaDimensionKey, number>>(
    (acc, d) => {
      acc[d.key] = d.score;
      return acc;
    },
    { P: 50, E: 50, R: 50, M: 50, A: 50, V: 50 },
  );
  const sevenDayProtocol = prescribeSevenDayProtocol({
    scores: scoreRecord,
    participantFirstName: firstName,
  });

  return {
    participantName: participantName.trim(),
    firstName,
    participantEmail: participantEmail.trim().toLowerCase(),
    completedAtIso: new Date().toISOString(),
    mode: inferredMode,
    itemCount: activeQuestions.length,
    overallScore,
    overallZone,
    dimensions,
    strengths,
    priorities,
    intimateHeadline,
    intimateNarrative,
    microplan24_48h,
    sevenDayProtocol,
    recommendedModules,
    recommendedAxes,
  };
}
