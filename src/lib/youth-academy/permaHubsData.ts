import type { PermaDimension } from "../perma-assessment.ts";

export type CourseModuleId =
  | "mentiras"
  | "expectativas"
  | "rewirements"
  | "hacks"
  | "habitos";

export type PermaToolKind =
  | "three_good_things"
  | "savoring_hunt"
  | "gratitude_stretch"
  | "flow_calibrator"
  | "focus_sprint"
  | "strengths_spotlight"
  | "nvc_builder"
  | "active_listening"
  | "acr_celebration"
  | "impact_ripple"
  | "mission_builder"
  | "secret_kindness"
  | "one_thing_rule"
  | "woop_domino"
  | "done_list"
  | "breath_4_6"
  | "sunlight_protocol"
  | "energy_hydration";

export interface PermaMicroTool {
  id: PermaToolKind;
  title: string;
  durationLabel: string;
  summary: string;
  scienceCue: string;
  promptLabel: string;
  placeholder: string;
  secondaryPromptLabel?: string;
  secondaryPlaceholder?: string;
  xpReward: number;
  quickChips: string[];
}

export interface PermaHubConfig {
  pillar: PermaDimension;
  letter: string;
  title: string;
  subtitle: string;
  narrativeHook: string;
  accentHex: string;
  accentLightHex: string;
  surfaceTintClass: string;
  linkedModules: CourseModuleId[];
  citation: string;
  nuancePaa: string;
  alegriaPrompt: string;
  tools: PermaMicroTool[];
}

export const PERMA_HUBS: PermaHubConfig[] = [
  {
    pillar: "P",
    letter: "P",
    title: "Emoções Positivas",
    subtitle: "Saborear, agradecer e ampliar o repertório emocional sem positividade tóxica",
    narrativeHook:
      "Emoções positivas não apagam dias difíceis — elas funcionam como uma lente que expande sua criatividade e recupera o sistema nervoso após o estresse.",
    accentHex: "#D96B16",
    accentLightHex: "#FBBF24",
    surfaceTintClass: "text-[#B45309] dark:text-[#FBBF24]",
    linkedModules: ["rewirements", "hacks"],
    citation: "Fredrickson (2001, American Psychologist); Emmons & McCullough (2003, JPSP)",
    nuancePaa:
      "Na teoria Broaden-and-Build, emoções agradáveis ampliam repertórios cognitivos ao longo do tempo, mas reconhecer emoções difíceis com honestidade continua essencial para regulação saudável.",
    alegriaPrompt:
      "Quero praticar o pilar P (Emoções Positivas) do PERMA+V sem cair em positividade tóxica. Pode me guiar em uma reflexão breve de 3 Coisas Boas?",
    tools: [
      {
        id: "three_good_things",
        title: "Diário das 3 Coisas Boas",
        durationLabel: "3 min",
        summary:
          "Treine a atenção para notar pequenos eventos positivos e identificar o que tornou cada momento possível.",
        scienceCue: "Seligman et al. (2005): efeito sustentado quando praticado com especificidade.",
        promptLabel: "Qual foi 1 boa coisa específica que aconteceu nas últimas 24h?",
        placeholder: "Ex.: Um amigo me mandou uma música nova e conversamos rindo no intervalo...",
        secondaryPromptLabel: "Por que esse momento aconteceu ou qual papel você teve nele?",
        secondaryPlaceholder: "Ex.: Porque eu perguntei como ele estava e escutei de verdade.",
        xpReward: 20,
        quickChips: [
          "Uma conversa leve com alguém de confiança",
          "Consegui terminar uma tarefa que estava adiando",
          "Um momento de calma ouvindo música ou olhando o céu",
        ],
      },
      {
        id: "savoring_hunt",
        title: "Caça ao Tesouro da Beleza (Savoring)",
        durationLabel: "2 min",
        summary:
          "Desacelere a adaptação hedônica observando detalhes sensoriais de um momento comum.",
        scienceCue: "Bryant & Veroff (2007): saborear o presente prolonga o afeto positivo.",
        promptLabel: "Descreva uma cena, som, cheiro ou textura agradável ao seu redor agora:",
        placeholder: "Ex.: A luz entrando pela janela e o som tranquilo da chuva lá fora...",
        xpReward: 15,
        quickChips: [
          "Luz natural batendo na mesa",
          "Aroma do café, chá ou comida favorita",
          "Um detalhe de natureza perto de casa ou da escola",
        ],
      },
      {
        id: "gratitude_stretch",
        title: "Carta-Relâmpago de Gratidão",
        durationLabel: "4 min",
        summary:
          "Escreva uma mensagem curta de reconhecimento específico para alguém que ajudou você recentemente.",
        scienceCue: "Emmons & McCullough (2003): gratidão expressa fortalece vínculos e bem-estar.",
        promptLabel: "Para quem você quer agradecer e por qual gesto concreto?",
        placeholder: "Ex.: Obrigado(a) por me explicar matemática sem pressa ontem, fez muita diferença...",
        xpReward: 20,
        quickChips: [
          "Agradecer a um colega que me escutou",
          "Reconhecer o apoio de um familiar",
          "Agradecer a um professor por uma aula marcante",
        ],
      },
    ],
  },
  {
    pillar: "E",
    letter: "E",
    title: "Engajamento & Flow",
    subtitle: "Equilibrar desafio e habilidade para sair do tédio e da ansiedade",
    narrativeHook:
      "Quando uma tarefa é fácil demais, gera tédio; quando é difícil demais sem apoio, gera ansiedade. No ponto de equilíbrio nasce o Flow — foco profundo sem peso.",
    accentHex: "#0F766E",
    accentLightHex: "#5EEAD4",
    surfaceTintClass: "text-[#0F766E] dark:text-[#5EEAD4]",
    linkedModules: ["rewirements", "hacks"],
    citation: "Csikszentmihalyi (1990, Flow); Killingsworth & Gilbert (2010, Science)",
    nuancePaa:
      "Estado de Flow depende de metas claras, feedback imediato e equilíbrio entre desafio e habilidade — reduzir notificações por 15 minutos já melhora a entrada no foco.",
    alegriaPrompt:
      "Me ajude a calibrar meu nível de desafio e habilidade para entrar em estado de Flow nos estudos ou em um projeto criativo hoje.",
    tools: [
      {
        id: "flow_calibrator",
        title: "Calibrador de Canal do Flow",
        durationLabel: "3 min",
        summary:
          "Ajuste uma tarefa escolar ou criativa para o ponto ideal entre desafio estimulante e habilidade atual.",
        scienceCue: "Csikszentmihalyi (1990): desafio ~4% acima da habilidade ativa imersão.",
        promptLabel: "Qual atividade você quer transformar em um bloco de Flow hoje?",
        placeholder: "Ex.: Estudar biologia usando desenhos e perguntas em vez de só reler o caderno...",
        secondaryPromptLabel: "Qual ajuste deixa o desafio no ponto certo (nem chato, nem travado)?",
        secondaryPlaceholder: "Ex.: Dividir em 3 blocos de 15 min e começar pelo tópico que já entendo.",
        xpReward: 20,
        quickChips: [
          "Estudar com celular em outro cômodo por 20 min",
          "Criar um resumo visual ou mapa mental",
          "Praticar música, desenho, esporte ou código sem pressa",
        ],
      },
      {
        id: "focus_sprint",
        title: "Sprint de Atenção Plena (15 min)",
        durationLabel: "2 min",
        summary:
          "Defina um micro-bloco monotarefa com início claro, sem abas extras e com recompensa consciente.",
        scienceCue: "Killingsworth & Gilbert (2010): presença mental correlaciona-se com maior bem-estar.",
        promptLabel: "Qual será sua única tarefa durante os próximos 15 minutos?",
        placeholder: "Ex.: Resolver 4 exercícios de física sem abrir redes sociais...",
        xpReward: 15,
        quickChips: [
          "Ler 5 páginas com foco total",
          "Organizar minhas anotações da semana",
          "Praticar 1 módulo do curso sem distrações",
        ],
      },
      {
        id: "strengths_spotlight",
        title: "Holofote de Forças de Caráter",
        durationLabel: "3 min",
        summary:
          "Use uma de suas forças pessoais (curiosidade, criatividade, coragem, empatia) de forma nova hoje.",
        scienceCue: "Seligman et al. (2005): usar forças de assinatura de modo novo eleva engajamento.",
        promptLabel: "Qual força sua você vai aplicar de um jeito criativo hoje?",
        placeholder: "Ex.: Usar minha curiosidade fazendo 2 perguntas genuínas na aula ou em casa...",
        xpReward: 20,
        quickChips: [
          "Curiosidade: explorar um tema além da tarefa",
          "Criatividade: testar um formato novo de apresentação",
          "Bondade: ajudar alguém silenciosamente",
        ],
      },
    ],
  },
  {
    pillar: "R",
    letter: "R",
    title: "Relacionamentos & Vínculos",
    subtitle: "Comunicação não-violenta, escuta ativa 90/10 e celebração de vitórias",
    narrativeHook:
      "O estudo mais longo sobre felicidade humana (Harvard, 85+ anos) apontou um padrão consistente: vínculos seguros e genuínos protegem tanto o cérebro quanto a saúde física.",
    accentHex: "#BE123C",
    accentLightHex: "#FDA4AF",
    surfaceTintClass: "text-[#BE123C] dark:text-[#FDA4AF]",
    linkedModules: ["rewirements", "expectativas"],
    citation: "Waldinger & Schulz (2023, Harvard Study); Gable et al. (2004, ACR); Sandstrom & Dunn (2014)",
    nuancePaa:
      "Não é a quantidade de seguidores que sustenta o bem-estar, mas a qualidade percebida das relações e até micro-interações cordiais no cotidiano.",
    alegriaPrompt:
      "Quero treinar Comunicação Não-Violenta (CNV) ou Escuta Ativa para melhorar uma conversa importante com amigo ou família.",
    tools: [
      {
        id: "nvc_builder",
        title: "Arquiteto de Conversas (CNV)",
        durationLabel: "4 min",
        summary:
          "Transforme um incômodo em diálogo respeitoso usando Fato → Sentimento → Necessidade → Pedido claro.",
        scienceCue: "Rosenberg (CNV): pedidos concretos reduzem defesa e fortalecem confiança.",
        promptLabel: "Fato + Sentimento (sem julgar): 'Quando acontece X, eu me sinto Y...'",
        placeholder: "Ex.: Quando combinamos o trabalho em grupo e ninguém responde, fico preocupado...",
        secondaryPromptLabel: "Necessidade + Pedido concreto: 'Porque valorizo Z, podemos combinar...'",
        secondaryPlaceholder: "Ex.: Porque valorizo clareza, podemos definir hoje quem faz cada parte?",
        xpReward: 25,
        quickChips: [
          "Combinar divisão justa em trabalho em grupo",
          "Pedir um momento de escuta sem celular em casa",
          "Alinhar expectativas com um amigo próximo",
        ],
      },
      {
        id: "active_listening",
        title: "Protocolo de Escuta 90/10",
        durationLabel: "3 min",
        summary:
          "Em uma conversa hoje, escute 90% do tempo com curiosidade real antes de dar conselhos.",
        scienceCue: "Itzchakov et al. (2018): escuta de alta qualidade reduz ansiedade social.",
        promptLabel: "Com quem você vai praticar escuta genuína hoje e qual pergunta aberta fará?",
        placeholder: "Ex.: Perguntar ao meu amigo 'Como foi a parte mais legal e a mais puxada da sua semana?'",
        xpReward: 20,
        quickChips: [
          "Fazer uma pergunta aberta e esperar sem interromper",
          "Validar o sentimento antes de sugerir soluções",
          "Olhar nos olhos e guardar o celular no bolso",
        ],
      },
      {
        id: "acr_celebration",
        title: "Celebrar Vitórias (Resposta Ativo-Construtiva)",
        durationLabel: "3 min",
        summary:
          "Quando alguém contar uma boa notícia, reaja com entusiasmo genuíno e peça detalhes.",
        scienceCue: "Gable et al. (2004): comemorar boas notícias prediz vínculos mais fortes do que consolar crises.",
        promptLabel: "Qual conquista de um colega ou familiar você pode celebrar de forma sincera hoje?",
        placeholder: "Ex.: Parabenizar minha colega pela apresentação e perguntar qual parte ela mais curtiu fazer...",
        xpReward: 20,
        quickChips: [
          "Enviar um áudio entusiasmado celebrando um amigo",
          "Perguntar detalhes sobre algo de que alguém se orgulha",
          "Reconhecer o esforço invisível de alguém da turma",
        ],
      },
    ],
  },
  {
    pillar: "M",
    letter: "M",
    title: "Propósito & Significado",
    subtitle: "Conectar escolhas diárias a valores maiores e impacto positivo na comunidade",
    narrativeHook:
      "Propósito na adolescência não precisa ser escolher uma profissão para sempre — é descobrir hoje o que importa para você e como sua presença ajuda alguém.",
    accentHex: "#6D28D9",
    accentLightHex: "#C4B5FD",
    surfaceTintClass: "text-[#6D28D9] dark:text-[#C4B5FD]",
    linkedModules: ["mentiras", "habitos"],
    citation: "Damon (2008, The Path to Purpose); Dunn, Aknin & Norton (2008, Science)",
    nuancePaa:
      "Propósito juvenil é dinâmico e se constrói em ação (micro-contribuições reais), não apenas em reflexão abstrata ou pressão precoce por carreira.",
    alegriaPrompt:
      "Me ajude a explorar meus valores pessoais e criar uma micro-ação de propósito para esta semana sem pressão sobre o futuro distante.",
    tools: [
      {
        id: "impact_ripple",
        title: "Efeito Onda de Impacto",
        durationLabel: "3 min",
        summary:
          "Mapeie como uma pequena atitude sua hoje reverbera em você, na sua turma e na comunidade.",
        scienceCue: "Fowler & Christakis (2008): comportamentos pró-sociais se propagam em redes sociais.",
        promptLabel: "Qual pequena ação positiva você pode iniciar hoje na escola, casa ou bairro?",
        placeholder: "Ex.: Incluir na roda um colega novo que costuma ficar sozinho no recreio...",
        secondaryPromptLabel: "Quem mais pode ser beneficiado pelo efeito onda dessa escolha?",
        secondaryPlaceholder: "Ex.: O clima da sala fica mais acolhedor para todos.",
        xpReward: 20,
        quickChips: [
          "Acolher alguém novo na turma",
          "Compartilhar um resumo organizado com colegas",
          "Cuidar de um espaço comum da escola ou casa",
        ],
      },
      {
        id: "mission_builder",
        title: "Bússola de Valores Jovem",
        durationLabel: "4 min",
        summary:
          "Escreva uma frase-guia simples unindo o que você valoriza + como quer tratar as pessoas.",
        scienceCue: "Steger et al. (2009): clareza de valores atua como amortecedor em fases de estresse.",
        promptLabel: "Complete sua bússola: 'Nesta fase da minha vida, quero cultivar...'",
        placeholder: "Ex.: Curiosidade para aprender, coragem para ser autêntico e respeito nas minhas amizades.",
        xpReward: 25,
        quickChips: [
          "Autenticidade sem depender de aprovação constante",
          "Aprender com erros sem me sabotar",
          "Usar minha criatividade para facilitar a vida de alguém",
        ],
      },
      {
        id: "secret_kindness",
        title: "Serviço Secreto de Gentileza",
        durationLabel: "2 min",
        summary:
          "Planeje 1 gesto gentil anônimo ou inesperado — sem buscar likes nem reconhecimento.",
        scienceCue: "Dunn et al. (2008): comportamento pró-social genuíno eleva felicidade mais que ganho próprio.",
        promptLabel: "Qual gesto gentil silencioso você vai fazer nas próximas 24 horas?",
        placeholder: "Ex.: Deixar um bilhete encorajador na mesa de alguém que está nervoso para a prova...",
        xpReward: 20,
        quickChips: [
          "Deixar uma mensagem de incentivo surpresa",
          "Ajudar em casa antes de alguém pedir",
          "Elogiar o talento de alguém que raramente é notado",
        ],
      },
    ],
  },
  {
    pillar: "A",
    letter: "A",
    title: "Realizações & Arquitetura de Hábitos",
    subtitle: "Metas alcançáveis, regra dos 2 minutos, WOOP e progresso visível",
    narrativeHook:
      "Força de vontade acaba rápido. Quem sustenta conquistas sem esgotamento desenha o ambiente, escolhe o primeiro dominó e planeja o obstáculo antes que ele apareça.",
    accentHex: "#1D4ED8",
    accentLightHex: "#93C5FD",
    surfaceTintClass: "text-[#1D4ED8] dark:text-[#93C5FD]",
    linkedModules: ["expectativas", "habitos"],
    citation: "Oettingen (2014, WOOP); Gollwitzer (1999, Implementation Intentions); Amabile & Kramer (2011)",
    nuancePaa:
      "O Princípio do Progresso (Amabile) mostra que pequenas vitórias diárias sustentam a motivação intrínseca muito melhor do que metas perfeccionistas distantes.",
    alegriaPrompt:
      "Me ajude a transformar uma meta difícil em um plano WOOP realista com a Regra dos 2 Minutos para eu começar hoje.",
    tools: [
      {
        id: "one_thing_rule",
        title: "A Meta ÚNICA & Regra dos 2 Minutos",
        durationLabel: "3 min",
        summary:
          "Escolha UMA prioridade real do dia e reduza o início a um passo de 2 minutos impossível de falhar.",
        scienceCue: "Gollwitzer (1999): reduzir a fricção de partida multiplica a taxa de início.",
        promptLabel: "Qual é a 1 prioridade que fará seu dia valer a pena?",
        placeholder: "Ex.: Começar a redação de treino desta semana...",
        secondaryPromptLabel: "Qual é a versão de 2 minutos para destravar o início?",
        secondaryPlaceholder: "Ex.: Abrir o caderno e escrever apenas o título e 3 ideias soltas.",
        xpReward: 20,
        quickChips: [
          "Abrir o material e ler só o primeiro parágrafo",
          "Separar a roupa de exercício antes de dormir",
          "Responder 1 mensagem ou pendência em 2 minutos",
        ],
      },
      {
        id: "woop_domino",
        title: "Primeiro Dominó (Plano SE-ENTÃO)",
        durationLabel: "4 min",
        summary:
          "Antecipe o obstáculo interno (preguiça, celular, cansaço) e programe uma resposta automática.",
        scienceCue: "Oettingen (2014): contraste mental + plano SE-ENTÃO supera pensamento positivo isolado.",
        promptLabel: "SE acontecer este obstáculo interno...",
        placeholder: "Ex.: SE eu sentir vontade de abrir vídeos curtos às 19h em vez de estudar...",
        secondaryPromptLabel: "ENTÃO eu farei esta micro-ação concreta:",
        secondaryPlaceholder: "Ex.: ENTÃO vou colocar o celular no modo avião por 15 min e beber um copo d'água.",
        xpReward: 25,
        quickChips: [
          "SE bater o sono à tarde -> ENTÃO fazer 2 min de alongamento",
          "SE travar na questão -> ENTÃO pedir 1 pista ou revisar exemplo",
          "SE me comparar nas redes -> ENTÃO fechar o app e caminhar 3 min",
        ],
      },
      {
        id: "done_list",
        title: "Checklist 'Feito!' (Progresso Visível)",
        durationLabel: "2 min",
        summary:
          "Registre 3 pequenas vitórias reais de hoje para combater o viés de só enxergar o que faltou.",
        scienceCue: "Amabile & Kramer (2011): registrar micro-progressos fortalece autoeficácia.",
        promptLabel: "Liste até 3 pequenas vitórias reais que você já concluiu hoje:",
        placeholder: "Ex.: 1) Assisti à aula com atenção 2) Bebi água 3) Fui gentil comigo ao errar um exercício",
        xpReward: 15,
        quickChips: [
          "Cumpri um combinado comigo mesmo",
          "Pedi ajuda quando precisei",
          "Tirei uma pausa saudável sem culpa",
        ],
      },
    ],
  },
  {
    pillar: "V",
    letter: "V",
    title: "Vitalidade & Neurobiologia",
    subtitle: "Sono reparador, respiração regulatória, movimento e luz natural",
    narrativeHook:
      "Bem-estar não vive só nos pensamentos — ele começa no corpo. 30 minutos de movimento, luz da manhã e 8–9 horas de sono calibram diretamente a química do humor adolescente.",
    accentHex: "#047857",
    accentLightHex: "#6EE7B7",
    surfaceTintClass: "text-[#047857] dark:text-[#6EE7B7]",
    linkedModules: ["rewirements", "hacks", "habitos"],
    citation: "Walker (2017, Why We Sleep); Balban et al. (2023, Cell Reports Medicine); Babyak et al. (2000)",
    nuancePaa:
      "Adolescentes passam por atraso natural do ritmo circadiano; higiene do sono e luz matinal ajudam muito, mas dificuldades persistentes de sono merecem conversa com família e profissionais de saúde.",
    alegriaPrompt:
      "Me sugira uma micro-rotina realista de Vitalidade (sono, pausa ativa ou respiração 4-6) para eu recuperar energia nesta semana.",
    tools: [
      {
        id: "breath_4_6",
        title: "Respiração 4-6 · Freio Biológico",
        durationLabel: "2 min",
        summary:
          "Inspire em 4 segundos e expire devagar em 6 segundos por 6 ciclos para sinalizar segurança ao nervo vago.",
        scienceCue: "Balban et al. (2023): expiração prolongada reduz ativação fisiológica rapidamente.",
        promptLabel: "Como está seu corpo depois de 6 ciclos de inspirar (4s) e expirar (6s)?",
        placeholder: "Ex.: Ombros mais soltos, batimento mais calmo e mente menos acelerada...",
        xpReward: 20,
        quickChips: [
          "Senti meus ombros e mandíbula relaxarem",
          "Minha respiração ficou mais profunda e ritmada",
          "Consegui pausar antes de reagir no impulso",
        ],
      },
      {
        id: "sunlight_protocol",
        title: "Protocolo Solar & Higiene do Sono",
        durationLabel: "3 min",
        summary:
          "Planeje 10 minutos de luz natural pela manhã e um horário de 'pôr do sol das telas' à noite.",
        scienceCue: "Walker (2017): sincronizar luz matinal e reduzir tela noturna melhora consolidação de memória.",
        promptLabel: "Qual micro-ajuste você vai testar para dormir melhor hoje à noite?",
        placeholder: "Ex.: Deixar o celular carregando fora da cama 30 minutos antes de dormir...",
        xpReward: 20,
        quickChips: [
          "Pegar 10 min de luz natural ao acordar",
          "Colocar filtro noturno e afastar celular 30 min antes de dormir",
          "Definir um horário regular para descansar mesmo na semana corrida",
        ],
      },
      {
        id: "energy_hydration",
        title: "Pausa Ativa & Hidratação Inteligente",
        durationLabel: "2 min",
        summary:
          "Faça 2 minutos de movimento leve + 1 copo de água para restaurar foco e oxigenação cerebral.",
        scienceCue: "Desidratação leve (~1-2%) já afeta atenção sustentada e percepção de fadiga.",
        promptLabel: "Qual pausa ativa de 2 minutos você escolheu fazer agora?",
        placeholder: "Ex.: Levantei, alonguei costas e pescoço, bebi água e olhei para longe da tela...",
        xpReward: 15,
        quickChips: [
          "Alongamento de 2 minutos longe da cadeira",
          "Caminhada rápida pela casa ou pátio",
          "Beber 1 copo cheio de água + descansar os olhos 20s",
        ],
      },
    ],
  },
];

export function getPermaHubByPillar(pillar: PermaDimension): PermaHubConfig {
  return PERMA_HUBS.find((h) => h.pillar === pillar) ?? PERMA_HUBS[0];
}

export function getPermaHubsForModule(moduleId: string): PermaHubConfig[] {
  const matched = PERMA_HUBS.filter((h) =>
    h.linkedModules.includes(moduleId as CourseModuleId),
  );
  return matched.length > 0 ? matched : [PERMA_HUBS[0], PERMA_HUBS[2]];
}

export interface PermaSnapshot {
  timestamp: string;
  scores: Record<PermaDimension, number>;
  overall: number;
}

export function computePermaDelta(
  baseline: PermaSnapshot | null,
  latest: PermaSnapshot | null,
): Record<PermaDimension, number> | null {
  if (!baseline || !latest) return null;
  const dims: PermaDimension[] = ["P", "E", "R", "M", "A", "V"];
  const delta = {} as Record<PermaDimension, number>;
  for (const d of dims) {
    delta[d] = Number((latest.scores[d] - baseline.scores[d]).toFixed(1));
  }
  return delta;
}

export function computePermaHubMastery(
  completedToolIds: string[],
): Record<PermaDimension, { completed: number; total: number; percent: number }> {
  const doneSet = new Set(completedToolIds);
  const result = {} as Record<
    PermaDimension,
    { completed: number; total: number; percent: number }
  >;
  for (const hub of PERMA_HUBS) {
    const total = hub.tools.length;
    const completed = hub.tools.filter((t) => doneSet.has(t.id)).length;
    result[hub.pillar] = {
      completed,
      total,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }
  return result;
}
