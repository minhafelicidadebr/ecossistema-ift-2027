import { FPT_LOGO_PETALS, type FptPetalPalette } from "./knowledgeTreeEngine";

export type FtDestinationId = "mim" | "alguem" | "nos" | "sociedade";
export type FtMethodStepId = "mensurar" | "educar" | "transformar" | "evoluir";
export type FtEpistemicLayerId = "evidencia" | "interpretacao" | "hipotese" | "operacional";
export type FtModalTabId =
  | "visao"
  | "destinos"
  | "metodo"
  | "ciencia"
  | "governanca";

export interface FtInfoTooltipItem {
  id: string;
  label: string;
  shortTag: string;
  title: string;
  explanation: string;
  neuroInsight: string;
  petal: FptPetalPalette;
}

export interface FtVitrineDestination {
  id: FtDestinationId;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  neurolearningWhy: string;
  ethicalRule: string;
  transparencyNote: string;
  exampleActions: readonly string[];
  petal: FptPetalPalette;
}

export interface FtMethodStage {
  id: FtMethodStepId;
  stepNumber: string;
  title: string;
  verbTag: string;
  purpose: string;
  ftConnection: string;
  guardrail: string;
  petal: FptPetalPalette;
}

export interface FtEpistemicLayer {
  id: FtEpistemicLayerId;
  code: string;
  title: string;
  summary: string;
  points: readonly string[];
  limitationNote: string;
  petal: FptPetalPalette;
}

export interface FtGovernanceRule {
  id: string;
  code: string;
  title: string;
  description: string;
  safeguard: string;
}

export const FT_INFO_TOOLTIPS: readonly FtInfoTooltipItem[] = [
  {
    id: "o-que-sao-fts",
    label: "O que são os FTs?",
    shortTag: "Reconhecimento, não nota",
    title: "FTs são pontos de reconhecimento e participação",
    explanation:
      "Os FTs (Felicidade para Todos) reconhecem a dedicação em aprender, praticar e contribuir dentro dos aplicativos do Instituto. Eles não representam medida científica da felicidade, valor moral ou saúde mental de ninguém — e não são dinheiro nem doação financeira automática.",
    neuroInsight:
      "Em neuroaprendizagem, sinais claros de progresso reforçam a formação de hábitos saudáveis sem transformar o bem-estar em nota ou julgamento.",
    petal: FPT_LOGO_PETALS.amber,
  },
  {
    id: "autonomia-sem-ranking",
    label: "Por que sem ranking de virtude?",
    shortTag: "Autonomia & equidade",
    title: "Cooperação genuína exige liberdade, não competição",
    explanation:
      "Evitamos rankings públicos por doação, felicidade ou virtude, assim como culpa, exposição ou descontos automáticos. Cada pessoa escolhe livremente como usar seus FTs entre os quatro destinos — sem hierarquia moral entre cuidar de si ou do coletivo.",
    neuroInsight:
      "Pela Teoria da Autodeterminação (Deci & Ryan), pressão externa e comparação social enfraquecem a motivação intrínseca; autonomia e pertencimento a fortalecem.",
    petal: FPT_LOGO_PETALS.cyan,
  },
  {
    id: "rigor-e-limites",
    label: "Ciência sem promessas mágicas",
    shortTag: "Transparência epistêmica",
    title: "Separamos evidência, método, hipótese e operação",
    explanation:
      "Nosso protocolo diferencia explicitamente o que tem respaldo na literatura científica, o que é arquitetura metodológica do ecossistema, o que depende de validação em piloto e o que é regra operacional configurável — sem inflar números nem atribuir causalidade sem prova.",
    neuroInsight:
      "Letramento científico real nasce quando o participante entende também os limites das evidências e distingue movimentação de pontos de impacto social verificável.",
    petal: FPT_LOGO_PETALS.green,
  },
] as const;

export const FT_VITRINE_DESTINATIONS: readonly FtVitrineDestination[] = [
  {
    id: "mim",
    index: "01",
    title: "Cuidar de Mim",
    subtitle: "Desenvolvimento, aprendizagem, cultura, descanso e bem-estar pessoal",
    summary:
      "Reconhece que sustentar a própria energia emocional, física e cognitiva é legítimo e indispensável — nunca egoísmo.",
    neurolearningWhy:
      "Quando o cérebro associa pausas conscientes, cultura e aprendizagem a reconhecimento concreto, reduz a culpa de descansar em culturas hiperprodutivas.",
    ethicalRule:
      "Tem exatamente o mesmo valor ético que os demais destinos. Escolher cuidar de si é uma decisão autônoma e plenamente respeitada.",
    transparencyNote:
      "Cada benefício exibe custo em FTs, elegibilidade, disponibilidade, quem financia e como ocorre a entrega.",
    exampleActions: [
      "Trilhas aprofundadas de aprendizagem, livros e vivências culturais",
      "Experiências de descanso ativo, recuperação e autocuidado",
      "Ferramentas práticas de desenvolvimento socioemocional",
    ],
    petal: FPT_LOGO_PETALS.sun,
  },
  {
    id: "alguem",
    index: "02",
    title: "Cuidar de Alguém",
    subtitle: "Oferta voluntária de um benefício a outra pessoa, com consentimento e privacidade",
    summary:
      "Permite direcionar voluntariamente um reconhecimento ou benefício a um colega, familiar ou pessoa elegível — fortalecendo laços humanos reais.",
    neurolearningWhy:
      "Gestos intencionais e voluntários de cuidado ativam circuitos de vínculo e reciprocidade social, tornando visível a generosidade cotidiana.",
    ethicalRule:
      "Exige consentimento, privacidade e regras claras de elegibilidade — jamais exposição pública ou obrigação social.",
    transparencyNote:
      "O participante sabe previamente quem pode receber, qual benefício será entregue e qual organização realiza o custeio.",
    exampleActions: [
      "Presentear voluntariamente uma experiência de aprendizagem ou bem-estar",
      "Reconhecer colegas ou familiares sem placar público de comparação",
      "Compartilhar acesso a recursos educativos com privacidade protegida",
    ],
    petal: FPT_LOGO_PETALS.magenta,
  },
  {
    id: "nos",
    index: "03",
    title: "Cuidar de Nós",
    subtitle: "Contribuições para objetivos compartilhados da equipe, escola ou comunidade",
    summary:
      "Conecta esforços individuais a conquistas coletivas de um grupo — como melhorias de convivência, ambientes acolhedores ou vivências em equipe.",
    neurolearningWhy:
      "Metas compartilhadas deslocam o foco do 'eu contra você' para o pertencimento e a cooperação, reduzindo o isolamento organizacional e escolar.",
    ethicalRule:
      "Saldos individuais e coletivos são estritamente separados (sem dupla contagem), com prazo, condição de conclusão e devolução clara se a meta não fechar.",
    transparencyNote:
      "Deixa explícito se o saldo coletivo vem de contribuição voluntária, premiação do grupo ou contrapartida com teto da organização.",
    exampleActions: [
      "Campanhas coletivas para espaços de descompressão e convivência",
      "Vivências culturais, oficinas ou celebrações compartilhadas da equipe",
      "Aportes com contrapartida transparente e teto definido pela organização",
    ],
    petal: FPT_LOGO_PETALS.cyan,
  },
  {
    id: "sociedade",
    index: "04",
    title: "Cuidar da Sociedade",
    subtitle: "Apoio a iniciativas comunitárias e instituições com governança e prestação de contas",
    summary:
      "Transforma participação educativa em apoio concreto a causas comunitárias e instituições elegíveis, conectando florescimento individual ao bem comum.",
    neurolearningWhy:
      "Perceber que o aprendizado próprio reverbera no território amplia o senso de propósito — um dos pilares mais estudados do bem-estar eudaimônico.",
    ethicalRule:
      "FTs não são dinheiro por si mesmos: o impacto só é declarado após entrega verificável financiada por parceiro ou organização, nunca por simples troca de pontos.",
    transparencyNote:
      "Exige parceiros elegíveis, identificação do financiador real, forma de entrega e prestação de contas acessível ao participante.",
    exampleActions: [
      "Apoio a projetos educacionais, culturais e socioambientais auditados",
      "Ações comunitárias vinculadas aos 17 ODS e ao território local",
      "Prestação de contas pública diferenciando pontos movimentados de entrega real",
    ],
    petal: FPT_LOGO_PETALS.green,
  },
] as const;

export const FT_METHOD_STAGES: readonly FtMethodStage[] = [
  {
    id: "mensurar",
    stepNumber: "01",
    title: "Mensurar",
    verbTag: "Diagnóstico com privacidade",
    purpose:
      "Acompanhar contexto, oportunidades reais de participação e indicadores adequados de bem-estar, sempre com finalidade definida e proteção de privacidade.",
    ftConnection:
      "Reconhece o tempo dedicado a participar de diagnósticos voluntários e ciclos de escuta.",
    guardrail:
      "Jamais premia respostas 'mais felizes' nem incentiva a exposição de dados sensíveis.",
    petal: FPT_LOGO_PETALS.cyan,
  },
  {
    id: "educar",
    stepNumber: "02",
    title: "Educar",
    verbTag: "Letramento científico acessível",
    purpose:
      "Oferecer conteúdos claros sobre ciência do bem-estar, relações saudáveis, autonomia, generosidade e cooperação — incluindo os limites das evidências.",
    ftConnection:
      "Reconhece a jornada de aprendizagem contínua em linguagem acessível a todas as idades e perfis.",
    guardrail:
      "Sem promessas clínicas, sem jargões vazios e sem vender hipóteses como verdades absolutas.",
    petal: FPT_LOGO_PETALS.amber,
  },
  {
    id: "transformar",
    stepNumber: "03",
    title: "Transformar",
    verbTag: "Ação ética e inclusiva",
    purpose:
      "Viabilizar escolhas pessoais, interpessoais, coletivas e sociais por meio da Vitrine do Bem Comum, respeitando diferentes condições de participação.",
    ftConnection:
      "Converte FTs conquistados em escolhas livres entre Cuidar de Mim, de Alguém, de Nós e da Sociedade.",
    guardrail:
      "Alternativas acessíveis para diferentes jornadas, funções, deficiências e rotinas de cuidado.",
    petal: FPT_LOGO_PETALS.magenta,
  },
  {
    id: "evoluir",
    stepNumber: "04",
    title: "Evoluir",
    verbTag: "Reflexão & ajuste de protocolo",
    purpose:
      "Apoiar reflexão voluntária, continuidade das práticas, avaliação honesta de resultados e revisão periódica das regras do ecossistema.",
    ftConnection:
      "Acompanha consistência de longo prazo e monitora se o protocolo está gerando autonomia ou pressão indevida.",
    guardrail:
      "Nunca infere felicidade a partir do saldo de FTs e diferencia satisfação imediata de bem-estar sustentável.",
    petal: FPT_LOGO_PETALS.green,
  },
] as const;

export const FT_EPISTEMIC_LAYERS: readonly FtEpistemicLayer[] = [
  {
    id: "evidencia",
    code: "Camada A",
    title: "Evidência científica",
    summary:
      "Fundamentos consolidados da psicologia positiva, ciência do bem-estar e motivação humana que orientam nossas decisões de design.",
    points: [
      "Teoria da Autodeterminação (Deci & Ryan): autonomia, competência e vínculo sustentam motivação intrínseca; recompensas controladoras ou vigilância podem reduzi-la.",
      "Literatura sobre comportamento pró-social e gasto pró-social (ex.: Dunn, Aknin & Norton): atos voluntários de apoio ao outro tendem a associar-se a maior bem-estar subjetivo quando há escolha genuína e percepção de impacto.",
      "Aprendizagem ativa e hábitos: micropráticas recorrentes com feedback informativo favorecem retenção mais do que ações pontuais isoladas.",
    ],
    limitationNote:
      "Limitações registradas: resultados variam conforme contexto cultural, socioeconômico e organizacional; não atribuímos percentuais mágicos nem promessas clínicas.",
    petal: FPT_LOGO_PETALS.cyan,
  },
  {
    id: "interpretacao",
    code: "Camada B",
    title: "Interpretação metodológica do ecossistema",
    summary:
      "Como o Instituto Felicidade para Todos e o ecossistema VitalOS traduzem a ciência em experiência prática de letramento.",
    points: [
      "Articulação dos FTs ao ciclo Mensurar → Educar → Transformar → Evoluir.",
      "Organização da Vitrine do Bem Comum em quatro destinos horizontais (Mim, Alguém, Nós, Sociedade) sem hierarquia moral.",
      "Uso da gamificação ética como ponte cultural para valorizar cuidado, aprendizagem e cooperação onde a cultura padrão só premia urgência.",
    ],
    limitationNote:
      "Trata-se de arquitetura pedagógica aplicada, continuamente revisável à luz de evidências de campo.",
    petal: FPT_LOGO_PETALS.amber,
  },
  {
    id: "hipotese",
    code: "Camada C",
    title: "Hipóteses a validar em piloto",
    summary:
      "Perguntas empíricas que precisam ser medidas com linha de base e acompanhamentos reais antes de qualquer afirmação causal.",
    points: [
      "Avaliar se a Vitrine amplia autonomia percebida, pertencimento, experiência de contribuição e continuidade das práticas.",
      "Monitorar acessibilidade real e distribuição justa de oportunidades entre diferentes jornadas e perfis.",
      "Rastrear ativamente efeitos indesejados: pressão social, culpa, exclusão ou competição disfarçada.",
    ],
    limitationNote:
      "Compromisso científico: não atribuir causalidade a comparações observacionais simples e não prometer propagação automática da felicidade por graus de conexão.",
    petal: FPT_LOGO_PETALS.magenta,
  },
  {
    id: "operacional",
    code: "Camada D",
    title: "Decisões operacionais configuráveis",
    summary:
      "Parâmetros de governança ajustáveis por escola, empresa, município ou organização — sempre explícitos para quem participa.",
    points: [
      "Orçamento, catálogo e eventuais contrapartidas da organização entre os quatro destinos (sem apresentar qualquer divisão percentual como 'cientificamente ideal').",
      "Regras de campanhas coletivas: prazo, condição de conclusão, teto, destino das contribuições e devolução automática se a meta não for atingida.",
      "Separação contábil entre FTs emitidos, disponíveis, reservados e utilizados — com trilha de auditoria e isolamento entre organizações.",
    ],
    limitationNote:
      "Valores demonstrativos em simulações são sempre sinalizados como ilustrativos, nunca como padrão científico universal.",
    petal: FPT_LOGO_PETALS.green,
  },
] as const;

export const FT_GOVERNANCE_RULES: readonly FtGovernanceRule[] = [
  {
    id: "sem-hierarquia",
    code: "01",
    title: "Liberdade de escolha e zero culpa",
    description:
      "Os quatro destinos da Vitrine possuem igual legitimidade. Nenhum FT é descontado automaticamente para doações.",
    safeguard:
      "Proibido usar constrangimento, exposição pública ou perda de direitos para estimular generosidade.",
  },
  {
    id: "sem-ranking",
    code: "02",
    title: "Progresso e cooperação sem rankings de virtude",
    description:
      "Reconhecemos avanços pessoais e conquistas coletivas sem criar pódios de quem doou mais ou 'é mais feliz'.",
    safeguard:
      "Preserva a dignidade do cuidado e evita transformar relações humanas em disputa por pontos.",
  },
  {
    id: "equidade",
    code: "03",
    title: "Equidade de participação e acessibilidade",
    description:
      "O protocolo considera diferentes jornadas, funções, deficiências e responsabilidades familiares de cuidado.",
    safeguard:
      "Não premia apenas disponibilidade extra de horas nem capacidade financeira individual.",
  },
  {
    id: "direitos",
    code: "04",
    title: "Proteção de direitos essenciais",
    description:
      "A participação na Vitrine e em ações comunitárias é sempre voluntária e complementar.",
    safeguard:
      "Benefícios essenciais, direitos trabalhistas e avaliação profissional nunca dependem de voluntariado ou saldo de FTs.",
  },
  {
    id: "economia",
    code: "05",
    title: "Economia íntegra sem dupla contagem",
    description:
      "Separamos explicitamente conquista individual, conquista coletiva, saldo disponível, reservas e devoluções.",
    safeguard:
      "FTs não são dinheiro: cada item deixa claro quem financia, quem entrega e qual o status real do resgate.",
  },
  {
    id: "privacidade-impacto",
    code: "06",
    title: "Privacidade agregada e impacto verificável",
    description:
      "Painéis de gestão exibem dados agregados com proteção contra reidentificação, separando adesão, entrega e bem-estar.",
    safeguard:
      "Nunca expomos dados individuais sensíveis a gestores e nunca declaramos impacto social sem comprovação da entrega real.",
  },
] as const;

export const FT_IS_VS_IS_NOT = {
  is: [
    "Pontos de reconhecimento e participação em jornadas educativas e de bem-estar.",
    "Ponte prática entre letramento em Ciência da Felicidade e ações reais de cuidado.",
    "Ferramenta transparente que preserva autonomia, equidade e liberdade de escolha.",
    "Protocolo aberto à avaliação em piloto, revisão contínua e prestação de contas.",
  ],
  isNot: [
    "Não é medida científica da felicidade, da saúde mental ou do valor moral de ninguém.",
    "Não é dinheiro, salário indireto nem doação financeira automática por si mesmo.",
    "Não é ranking de virtude, competição individual nem pressão velada por generosidade.",
    "Não substitui direitos trabalhistas, políticas públicas nem cuidado clínico profissional.",
  ],
} as const;
