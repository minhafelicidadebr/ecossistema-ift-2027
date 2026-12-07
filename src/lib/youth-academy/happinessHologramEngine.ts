export type HappinessEraId = "era_2005" | "era_2019" | "era_2021";

export type FormulaSliceId = "genetics" | "intentional" | "circumstances";

export type IntentionalVectorId =
  | "gratitude"
  | "connections"
  | "flow"
  | "presence"
  | "vitality"
  | "woop";

export type TemperamentStyleId = "contemplativo" | "relacional" | "cinestesico";

export interface HappinessEraSpec {
  id: HappinessEraId;
  yearLabel: string;
  shortTitle: string;
  authors: string;
  journal: string;
  doi: string;
  doiUrl: string;
  headlinePt: string;
  explanationPt: string;
  humorNotePt: string;
}

export interface FormulaSliceDossier {
  id: FormulaSliceId;
  shortLabel: string;
  title: string;
  classicPctLabel: string;
  colorHex: string;
  softBgClass: string;
  inkClass: string;
  mythPt: string;
  scienceRealityPt: string;
  caseStudyBadge: string;
  caseStudyTitle: string;
  caseStudyCitation: string;
  caseStudyDoiUrl: string;
  caseStudySummaryPt: string;
  caseStudyTakeawayPt: string;
  howItHappensTitle: string;
  howItHappensSteps: readonly {
    step: string;
    title: string;
    detail: string;
  }[];
  eraNotes: Record<HappinessEraId, string>;
}

export interface TemperamentFitProfile {
  id: TemperamentStyleId;
  label: string;
  signalQuestion: string;
  tagline: string;
  biologyNote: string;
  bestPractices: readonly string[];
  recommendedVectorId: IntentionalVectorId;
}

export interface EnvironmentDesignLever {
  id: string;
  title: string;
  category: string;
  impactNote: string;
  actionStep: string;
  evidenceAnchor: string;
}

export interface FormulaCaseChallenge {
  id: string;
  scenarioTitle: string;
  scenarioStory: string;
  question: string;
  options: readonly {
    id: string;
    label: string;
    focusSlice: FormulaSliceId;
  }[];
  correctOptionId: string;
  targetSlice: FormulaSliceId;
  explanationPt: string;
  nuanceAnchor: string;
}

export interface IntentionalVectorSpec {
  id: IntentionalVectorId;
  label: string;
  shortAxisLabel: string;
  accentHex: string;
  descriptionPt: string;
  scienceSummaryPt: string;
  citation: string;
  doiUrl: string;
  practiceRoute: string;
  cursoPracticeRoute: string;
  practiceCtaLabel: string;
}

export interface RoutineBuildPreset {
  id: string;
  name: string;
  tagline: string;
  humorLine: string;
  scores: Record<IntentionalVectorId, number>;
}

export const HAPPINESS_ERAS: HappinessEraSpec[] = [
  {
    id: "era_2005",
    yearLabel: "2005",
    shortTitle: "O Modelo Clássico 50 / 40 / 10",
    authors: "Lyubomirsky, Sheldon & Schkade (2005)",
    journal: "Review of General Psychology, 9(2), 111–131",
    doi: "10.1037/1089-2680.9.2.111",
    doiUrl: "https://doi.org/10.1037/1089-2680.9.2.111",
    headlinePt: "O modelo pioneiro que abriu a ciência das ações intencionais",
    explanationPt:
      "Propôs que cerca de 50% das diferenças populacionais de felicidade vêm da base genética, 10% de circunstâncias de vida e até 40% de atividades intencionais — popularizando o estudo prático de hábitos de bem-estar.",
    humorNotePt:
      "Ponto de partida histórico: ótimo para visualizar a margem prática, mas a ciência evoluiu muito depois de 2005.",
  },
  {
    id: "era_2019",
    yearLabel: "2020",
    shortTitle: "Revisão de Brown & Rohrer",
    authors: "Brown & Rohrer (2020)",
    journal: "Journal of Happiness Studies, 21, 1285–1301",
    doi: "10.1007/s10902-019-00128-4",
    doiUrl: "https://doi.org/10.1007/s10902-019-00128-4",
    headlinePt: "Por que a felicidade não é um bolo dividido em fatias rígidas",
    explanationPt:
      "Demonstrou que genética, condições sociais e hábitos interagem continuamente (não são fatias independentes) e que circunstâncias estruturais — segurança, sono, saúde e pertencimento — pesam bem mais que 10% quando faltam.",
    humorNotePt:
      "Nuance essencial: pensar positivo não substitui dignidade, descanso ou rede de apoio — ambiente e escolhas trabalham juntos.",
  },
  {
    id: "era_2021",
    yearLabel: "2021+",
    shortTitle: "Modelo Atual EAM / HAP",
    authors: "Sheldon & Lyubomirsky (2021)",
    journal: "The Journal of Positive Psychology, 16(2), 145–154",
    doi: "10.1080/17439760.2019.1689421",
    doiUrl: "https://doi.org/10.1080/17439760.2019.1689421",
    headlinePt: "Atualização dos próprios autores: variedade, apreciação e encaixe",
    explanationPt:
      "No Modelo de Manutenção da Felicidade (EAM) e Prevenção da Adaptação Hedônica (HAP), ações intencionais seguem como nossa principal alavanca (~15% a 40% de margem real), mas só sustentam ganhos quando combinam variedade, esforço autêntico e encaixe pessoal.",
    humorNotePt:
      "Fazer a mesma prática no piloto automático perde força; variar as atividades conforme o seu temperamento mantém o cérebro engajado.",
  },
];

export const FORMULA_SLICE_DOSSIERS: Record<FormulaSliceId, FormulaSliceDossier> = {
  genetics: {
    id: "genetics",
    shortLabel: "Genética",
    title: "Base Genética & Faixa de Ajuste (Set Range)",
    classicPctLabel: "~50% (estimativa populacional)",
    colorHex: "#D97706",
    softBgClass: "bg-[#FEA917]/12 dark:bg-[#FEA917]/15",
    inkClass: "text-[#9A5B00] dark:text-[#FFBD0C]",
    mythPt: "“Se 50% é genético, metade da minha felicidade já nasceu travada e não há o que fazer.”",
    scienceRealityPt:
      "A herdabilidade (~35% a 50% em estudos populacionais) não é uma nota fixa — é uma faixa elástica (Set Range) de temperamento. Você não muda o DNA, mas sono, vínculos e práticas movem você do piso para o topo da sua faixa.",
    caseStudyBadge: "Case Clássico · Genética & Temperamento",
    caseStudyTitle: "O Estudo dos Gêmeos de Minnesota (e a virada da Epigenética)",
    caseStudyCitation: "Lykken & Tellegen (1996, Psychological Science) · Bartels (2015, Behavior Genetics)",
    caseStudyDoiUrl: "https://doi.org/10.1111/j.1467-9280.1996.tb00355.x",
    caseStudySummaryPt:
      "Pesquisadores acompanharam mais de 2.300 pares de gêmeos idênticos e fraternos. Gêmeos idênticos — mesmo criados separados — mostraram semelhança marcante no nível basal de humor, revelando o peso do temperamento herdado. Porém, meta-análises modernas (Bartels, 2015) mostraram que genes e ambiente dialogam o tempo todo: experiências de segurança, hábitos e apoio social moldam como essa predisposição se expressa na vida real.",
    caseStudyTakeawayPt:
      "Pense na genética como o ajuste natural de um instrumento musical: ela define o timbre inicial, mas o ambiente e a prática diária definem a afinação e a música.",
    howItHappensTitle: "Como a genética realmente acontece no seu dia a dia",
    howItHappensSteps: [
      {
        step: "01",
        title: "Temperamento & Linha de Base (Set Range)",
        detail:
          "Variações em sistemas de serotonina, dopamina e reatividade da amígdala influenciam o quão rápido você se empolga ou se preocupa — definindo uma faixa natural, nunca um número imutável.",
      },
      {
        step: "02",
        title: "Interação Gene × Ambiente (Expressão Comportamental)",
        detail:
          "Genes não agem no vácuo: a mesma sensibilidade emocional pode virar ansiedade em um ambiente caótico ou alta empatia e criatividade em um ambiente acolhedor e estruturado.",
      },
      {
        step: "03",
        title: "Neuroplasticidade & Tônus Regulador",
        detail:
          "Sono regular, respiração com expiração longa e vínculos seguros treinam circuitos pré-frontais que regulam o estresse — mantendo você consistentemente próximo ao teto do seu potencial.",
      },
    ],
    eraNotes: {
      era_2005:
        "Em 2005, o modelo estimou ~50% de 'ponto de ajuste' (set point) com base nos primeiros estudos de gêmeos.",
      era_2019:
        "Em 2020, Brown & Rohrer destacaram que genética e ambiente são inseparáveis: predisposições influenciam até as circunstâncias que buscamos.",
      era_2021:
        "Hoje falamos em 'faixa de ajuste' (set range) dinâmica: conhecer seu temperamento ajuda a escolher práticas com maior Encaixe Pessoa-Atividade.",
    },
  },
  intentional: {
    id: "intentional",
    shortLabel: "Ações Intencionais",
    title: "Ações Intencionais & Variedade Sustentável (HAP)",
    classicPctLabel: "~40% (margem prática real)",
    colorHex: "#0F766E",
    softBgClass: "bg-[#0F766E]/10 dark:bg-[#2DD4BF]/15",
    inkClass: "text-[#0F766E] dark:text-[#2DD4BF]",
    mythPt: "“Basta repetir uma única frase positiva ou lista de gratidão igual todos os dias.”",
    scienceRealityPt:
      "Ações intencionais são nossa alavanca prática mais direta (~15% a 40% de impacto sustentável), mas sofrem desgaste se virarem rotina mecânica. O segredo científico é combinar Variedade + Apreciação + Encaixe Pessoal.",
    caseStudyBadge: "Case Clássico · Ações Intencionais",
    caseStudyTitle: "O Modelo HAP: por que variar hábitos vence a adaptação hedônica",
    caseStudyCitation: "Sheldon & Lyubomirsky (2012, PSPB; 2021, Journal of Positive Psychology)",
    caseStudyDoiUrl: "https://doi.org/10.1080/17439760.2019.1689421",
    caseStudySummaryPt:
      "Em experimentos longitudinais, grupos que realizaram atos variados de gentileza e práticas diversificadas de gratidão mantiveram ganhos de bem-estar por semanas, enquanto grupos que repetiram exatamente a mesma tarefa de modo automático perderam o efeito rapidamente. O cérebro presta atenção a novidade significativa e propósito genuíno.",
    caseStudyTakeawayPt:
      "Não é fazer 'mais' práticas até se esgotar — é alternar práticas autênticas (conexão, movimento, gratidão, flow) que façam sentido para quem você é.",
    howItHappensTitle: "Como ampliar sua margem intencional sem cair no tédio",
    howItHappensSteps: [
      {
        step: "01",
        title: "Encaixe Pessoa-Atividade (Person-Activity Fit)",
        detail:
          "Uma prática só dura quando combina com seus valores e perfil. Forçar um hábito que parece artificial gera desgaste; adaptar o formato gera fluidez.",
      },
      {
        step: "02",
        title: "Variedade & Apreciação (Modelo HAP)",
        detail:
          "Alternar entre 3 e 4 vetores na semana (ex.: conversa real, caminhada atenta, nota de gratidão específica) impede que o cérebro normalize a recompensa.",
      },
      {
        step: "03",
        title: "Gatilhos SE-ENTÃO (Arquitetura de Hábito)",
        detail:
          "Conectar micro-ações de 2 a 5 minutos a momentos que já existem na rotina elimina a dependência de força de vontade nos dias cansativos.",
      },
    ],
    eraNotes: {
      era_2005:
        "Em 2005, os 40% mostraram pela primeira vez o enorme espaço para intervenções práticas baseadas em evidência.",
      era_2019:
        "Em 2020, ficou claro que a margem real varia entre pessoas (~15% a 40%) e exige esforço contínuo apoiado por bom contexto.",
      era_2021:
        "Na revisão EAM/HAP (2021), variedade + apreciação + esforço autêntico passaram a explicar por que alguns hábitos transformam e outros esfriam.",
    },
  },
  circumstances: {
    id: "circumstances",
    shortLabel: "Circunstâncias",
    title: "Circunstâncias: Brilho Efêmero vs. Base Estrutural",
    classicPctLabel: "~10% (sobe muito sem dignidade)",
    colorHex: "#D71765",
    softBgClass: "bg-[#D71765]/10 dark:bg-[#F472B6]/15",
    inkClass: "text-[#B01252] dark:text-[#F9A8D4]",
    mythPt: "“Circunstâncias só importam 10%, então dinheiro, ambiente e segurança quase não fazem diferença.”",
    scienceRealityPt:
      "Circunstâncias de status ou consumo rápido (celular novo, elogio passageiro) realmente geram efeito curto por adaptação hedônica. Já circunstâncias estruturais — segurança, saúde, sono, renda digna e convivência respeitosa — têm peso enorme.",
    caseStudyBadge: "Case Clássico · Circunstâncias & Dignidade",
    caseStudyTitle: "Ganhadores de Loteria (1978) vs. Renda e Bem-Estar (PNAS 2023)",
    caseStudyCitation: "Brickman et al. (1978, JPSP) · Killingsworth, Kahneman & Mellers (2023, PNAS)",
    caseStudyDoiUrl: "https://doi.org/10.1073/pnas.2208661120",
    caseStudySummaryPt:
      "O clássico estudo de Brickman (1978) mostrou que ganhadores de loteria retornavam perto do humor anterior após meses de adaptação. Porém, a colaboração histórica de Killingsworth, Kahneman e Mellers (2023, PNAS) mostrou que a estabilidade material e a ausência de escassez continuam elevando o bem-estar na maioria das pessoas — provando que condições dignas de vida são a fundação onde os hábitos conseguem florescer.",
    caseStudyTakeawayPt:
      "Pare de apostar sua felicidade em compras de efeito curto e invista energia em desenhar circunstâncias que protegem sua paz todos os dias.",
    howItHappensTitle: "Como redesenhar suas circunstâncias com inteligência",
    howItHappensSteps: [
      {
        step: "01",
        title: "Separar Consumo Fugaz de Fundação Estrutural",
        detail:
          "Objetos novos sofrem adaptação rápida em semanas; já reduzir ruído, melhorar o sono ou encurtar deslocamentos melhora o humor todos os dias.",
      },
      {
        step: "02",
        title: "Design de Ambiente (Menos Fricção para o Bem)",
        detail:
          "Deixar o celular fora da cama, abrir a janela para luz natural pela manhã e ter água/caderno visíveis muda seu comportamento sem esforço heroico.",
      },
      {
        step: "03",
        title: "Ecologia Social & Pertencimento",
        detail:
          "O clima da casa, da escola e do trabalho é uma circunstância coletiva: cultivar ambientes psicologicamente seguros multiplica o efeito de cada hábito individual.",
      },
    ],
    eraNotes: {
      era_2005:
        "Em 2005, o '10%' refletia comparações entre pessoas que já tinham necessidades básicas relativamente atendidas.",
      era_2019:
        "Em 2020, Brown & Rohrer alertaram: quando há privação, insegurança ou ambiente hostil, as circunstâncias pesam muito mais que 10%.",
      era_2021:
        "No modelo atual, circunstâncias favoráveis funcionam como solo fértil que protege e amplifica os ganhos das ações intencionais.",
    },
  },
};

export const TEMPERAMENT_FIT_PROFILES: TemperamentFitProfile[] = [
  {
    id: "contemplativo",
    label: "Perfil Contemplativo & Analítico",
    signalQuestion: "Recarrego melhor com silêncio, leitura, escrita reflexiva ou pausas calmas.",
    tagline: "Seu sistema nervoso valoriza clareza interna, ritmo tranquilo e profundidade.",
    biologyNote:
      "Pessoas com maior sensibilidade ao ruído e estímulo excessivo atingem o topo da sua faixa genética quando protegem pausas de recuperação antes de grandes interações.",
    bestPractices: [
      "Diário de 3 detalhes específicos (2x por semana, sem rigidez diária)",
      "Respiração 4-6 com luz natural por 3 minutos ao acordar",
      "Blocos de leitura ou criação monotarefa (Flow silencioso)",
    ],
    recommendedVectorId: "presence",
  },
  {
    id: "relacional",
    label: "Perfil Relacional & Expressivo",
    signalQuestion: "Recarrego melhor conversando, trocando ideias, ajudando ou rindo com pessoas.",
    tagline: "Seu temperamento amplifica bem-estar através de ressonância social e pertencimento.",
    biologyNote:
      "Perfis mais extrovertidos ou orientados a vínculo ativam circuitos de ocitocina e recompensa social com mais intensidade em práticas compartilhadas do que em exercícios solitários.",
    bestPractices: [
      "Carta ou áudio sincero de reconhecimento para alguém da sua semana",
      "Micro-encontro presencial sem telas (café, caminhada ou estudo juntos)",
      "Um gesto prosocial inesperado em grupo (escola, família ou equipe)",
    ],
    recommendedVectorId: "connections",
  },
  {
    id: "cinestesico",
    label: "Perfil Ativo & Explorador",
    signalQuestion: "Recarrego melhor em movimento, projetos práticos, desafios novos ou ao ar livre.",
    tagline: "Seu sistema nervoso responde melhor a ação concreta, movimento corporal e variedade.",
    biologyNote:
      "Perfis com alta busca de novidade tendem a se entediar rápido com técnicas estáticas; integrar movimento físico e metas concretas (WOOP) eleva energia e estabilidade emocional.",
    bestPractices: [
      "Caminhada ativa ao ar livre notando 3 elementos da natureza (Savoring em movimento)",
      "Plano WOOP semanal para um projeto pessoal desafiador",
      "Alternar o cenário da prática toda semana para manter o efeito HAP vivo",
    ],
    recommendedVectorId: "vitality",
  },
];

export const ENVIRONMENT_DESIGN_LEVERS: EnvironmentDesignLever[] = [
  {
    id: "env_sleep",
    title: "Santuário do Sono (30–60 min sem telas antes de deitar)",
    category: "Biologia & Energia",
    impactNote: "Protege a regulação emocional da amígdala no dia seguinte.",
    actionStep: "Carregar o celular longe da cama e trocar o último scroll por iluminação quente.",
    evidenceAnchor: "Walker (2017) · Privação de sono eleva reatividade emocional em até 60%",
  },
  {
    id: "env_light",
    title: "Luz Natural & Micro-Dose de Natureza",
    category: "Circunstância Física",
    impactNote: "Calibra o ritmo circadiano e reduz cortisol basal sem exigir esforço mental.",
    actionStep: "Abrir cortinas nos primeiros 20 min do dia ou estudar/trabalhar perto de janela/verde.",
    evidenceAnchor: "White et al. (2019, Scientific Reports) · ~120 min/sem em natureza",
  },
  {
    id: "env_social",
    title: "Curadoria do Ambiente Digital & Social",
    category: "Ponto de Referência",
    impactNote: "Reduz comparação social automática que distorce a satisfação com a própria vida.",
    actionStep: "Silenciar 3 contas que disparam comparação ansiosa e priorizar 1 conversa real.",
    evidenceAnchor: "Fowler & Christakis (2008, BMJ) · Contágio emocional em rede",
  },
  {
    id: "env_cue",
    title: "Gatilho Visual Visível no Espaço",
    category: "Arquitetura de Hábito",
    impactNote: "Transforma a circunstância em aliada silenciosa da ação intencional.",
    actionStep: "Deixar caderno, garrafa de água ou tênis visíveis no ponto exato do hábito.",
    evidenceAnchor: "Wood & Neal (2016) · Pistas ambientais sustentam hábitos de longo prazo",
  },
];

export const FORMULA_REAL_CASES: FormulaCaseChallenge[] = [
  {
    id: "case_twins",
    scenarioTitle: "Case 1 · Gêmeos idênticos, rotinas opostas",
    scenarioStory:
      "Marina e Sofia são gêmeas idênticas (100% do mesmo DNA). Aos 26 anos, Marina cultiva amigos próximos, dorme bem e varia atividades criativas; Sofia trabalha isolada, dorme 5h e passa horas se comparando online. Hoje, Marina relata bem-estar muito mais alto.",
    question: "O que esse case demonstra sobre a fatia da Genética (~50%)?",
    options: [
      {
        id: "a",
        label: "Que a genética não existe e 100% depende apenas de força de vontade.",
        focusSlice: "intentional",
      },
      {
        id: "b",
        label: "Que a genética define uma faixa elástica (Set Range), mas ambiente e hábitos definem onde você fica nela.",
        focusSlice: "genetics",
      },
      {
        id: "c",
        label: "Que gêmeos idênticos sempre terão exatamente a mesma felicidade a vida inteira.",
        focusSlice: "genetics",
      },
    ],
    correctOptionId: "b",
    targetSlice: "genetics",
    explanationPt:
      "Exato! O DNA cria uma predisposição de temperamento, não uma sentença fixa. Mesmo com a mesma base genética, sono, pertencimento e escolhas intencionais deslocam uma pessoa para o topo da sua faixa de florescimento.",
    nuanceAnchor: "Bartels (2015) · Interação Gene × Ambiente & Set Range",
  },
  {
    id: "case_raise",
    scenarioTitle: "Case 2 · O smartphone novo e a promoção",
    scenarioStory:
      "Rafael comprou o celular que sonhou o ano inteiro e comemorou intensamente na primeira semana. Dois meses depois, o aparelho virou rotina e seu humor diário voltou exatamente ao nível anterior.",
    question: "Por que essa mudança teve impacto tão curto no modelo 50-40-10?",
    options: [
      {
        id: "a",
        label: "Porque circunstâncias de consumo rápido sofrem Adaptação Hedônica acelerada.",
        focusSlice: "circumstances",
      },
      {
        id: "b",
        label: "Porque nenhuma circunstância externa — nem saúde ou segurança — importa para o bem-estar.",
        focusSlice: "circumstances",
      },
      {
        id: "c",
        label: "Porque Rafael deveria comprar um item novo toda semana para manter a felicidade.",
        focusSlice: "intentional",
      },
    ],
    correctOptionId: "a",
    targetSlice: "circumstances",
    explanationPt:
      "Perfeito! O cérebro se acostuma depressa a bens materiais estáticos (Adaptação Hedônica). Já circunstâncias estruturais (segurança, sono, dignidade) e experiências compartilhadas resistem muito mais à adaptação.",
    nuanceAnchor: "Brickman et al. (1978) · Killingsworth, Kahneman & Mellers (2023, PNAS)",
  },
  {
    id: "case_variety",
    scenarioTitle: "Case 3 · A lista de gratidão no piloto automático",
    scenarioStory:
      "Durante 30 dias, Clara escreveu exatamente as mesmas 3 palavras ('família, saúde, casa') todas as noites, com pressa, sem sentir nada. No final do mês, sentiu que o exercício perdeu a graça.",
    question: "Segundo a revisão EAM/HAP (Sheldon & Lyubomirsky, 2021), o que destrava os 40% intencionais aqui?",
    options: [
      {
        id: "a",
        label: "Escrever 50 itens por noite para forçar o cérebro a sentir gratidão.",
        focusSlice: "intentional",
      },
      {
        id: "b",
        label: "Variedade + Apreciação específica + Encaixe com o próprio temperamento (ex.: 2x/sem variando formatos).",
        focusSlice: "intentional",
      },
      {
        id: "c",
        label: "Abandonar qualquer hábito porque gratidão não funciona cientificamente.",
        focusSlice: "genetics",
      },
    ],
    correctOptionId: "b",
    targetSlice: "intentional",
    explanationPt:
      "Brilhante! O Modelo HAP (Prevenção da Adaptação Hedônica) provou que repetir práticas mecanicamente desgasta a emoção positiva. Espaçar a frequência, detalhar fatos específicos e variar entre conexão, movimento e apreciação mantém o ganho vivo.",
    nuanceAnchor: "Sheldon & Lyubomirsky (2021) · Hedonic Adaptation Prevention (HAP)",
  },
];

export const INTENTIONAL_VECTORS: IntentionalVectorSpec[] = [
  {
    id: "gratitude",
    label: "Gratidão & Savoring",
    shortAxisLabel: "Gratidão",
    accentHex: "#FEA917",
    descriptionPt:
      "Notar detalhes bons específicos e saborear momentos presentes em vez de correr para a próxima pendência.",
    scienceSummaryPt:
      "Diários de gratidão específicos e práticas de Savoring desaceleram a adaptação hedônica e elevam emoções positivas sustentáveis.",
    citation: "Emmons & McCullough (2003) · JPSP · Bryant & Veroff (2007)",
    doiUrl: "https://doi.org/10.1037/0022-3514.84.2.377",
    practiceRoute: "/perma?pillar=P",
    cursoPracticeRoute: "/ciencia-da-felicidade/lab?aba=perma&pillar=P",
    practiceCtaLabel: "Praticar no Pilar P",
  },
  {
    id: "connections",
    label: "Conexões & Prosocialidade",
    shortAxisLabel: "Conexões",
    accentHex: "#0F766E",
    descriptionPt:
      "Investir tempo real em vínculos confiáveis, conversas presenciais e pequenos atos de gentileza.",
    scienceSummaryPt:
      "O Estudo de Harvard (85 anos) e experimentos de prosocialidade apontam vínculos calorosos como o maior preditor longitudinal de bem-estar.",
    citation: "Waldinger & Schulz (2023) · Dunn, Aknin & Norton (2008, Science)",
    doiUrl: "https://doi.org/10.1126/science.1150952",
    practiceRoute: "/artigos-interativos/christakis-social-contagion",
    cursoPracticeRoute: "/ciencia-da-felicidade/artigos/christakis-social-contagion",
    practiceCtaLabel: "Abrir Contágio 3 Graus",
  },
  {
    id: "flow",
    label: "Flow & Forças Pessoais",
    shortAxisLabel: "Flow",
    accentHex: "#00A3AD",
    descriptionPt:
      "Mergulhar em atividades desafiadoras na medida certa usando suas forças naturais (criatividade, curiosidade, coragem).",
    scienceSummaryPt:
      "Usar forças de caráter de formas novas gera absorção profunda (Flow) e reduz comparação social ansiosa.",
    citation: "Csikszentmihalyi (1990) · Seligman et al. (2005, American Psychologist)",
    doiUrl: "https://doi.org/10.1037/0003-066X.60.5.410",
    practiceRoute: "/perma?pillar=E",
    cursoPracticeRoute: "/ciencia-da-felicidade/lab?aba=perma&pillar=E",
    practiceCtaLabel: "Treinar no Pilar E",
  },
  {
    id: "presence",
    label: "Presença vs. Divagação",
    shortAxisLabel: "Presença",
    accentHex: "#D71765",
    descriptionPt:
      "Perceber quando a mente entrou no piloto automático ansioso e ancorar a atenção em blocos monotarefa.",
    scienceSummaryPt:
      "Killingsworth & Gilbert (2010, Science) mostraram que divagamos ~46,9% do tempo e relatamos menor humor durante ruminações automáticas.",
    citation: "Killingsworth & Gilbert (2010) · Science, 330(6006), 932",
    doiUrl: "https://doi.org/10.1126/science.1192439",
    practiceRoute: "/artigos-interativos/wandering-mind-attention",
    cursoPracticeRoute: "/ciencia-da-felicidade/artigos/wandering-mind-attention",
    practiceCtaLabel: "Abrir Radar de Atenção",
  },
  {
    id: "vitality",
    label: "Vitalidade, Sono & Corpo",
    shortAxisLabel: "Vitalidade",
    accentHex: "#4EAD2B",
    descriptionPt:
      "Proteger sono reparador, movimento físico regular e respiração 4-6 para regular o sistema nervoso.",
    scienceSummaryPt:
      "Privação de sono amplifica reatividade da amígdala; respiração com expiração prolongada (Balban et al., 2023) reduz estresse fisiológico rápido.",
    citation: "Balban et al. (2023, Cell Reports Medicine) · Walker (2017)",
    doiUrl: "https://doi.org/10.1016/j.xcrm.2022.100895",
    practiceRoute: "/perma?pillar=V",
    cursoPracticeRoute: "/ciencia-da-felicidade/lab?aba=perma&pillar=V",
    practiceCtaLabel: "Respirar 4-6 no Pilar V",
  },
  {
    id: "woop",
    label: "Hábitos WOOP & SE-ENTÃO",
    shortAxisLabel: "WOOP",
    accentHex: "#D96B16",
    descriptionPt:
      "Transformar boas intenções em gatilhos concretos ('SE X acontecer, ENTÃO faço Y') e reduzir fricção do ambiente.",
    scienceSummaryPt:
      "Meta-análise de 94 estudos (Gollwitzer & Sheeran, 2006) confirma efeito médio-grande (d = 0,65) das intenções de implementação.",
    citation: "Oettingen (2014) · Gollwitzer & Sheeran (2006)",
    doiUrl: "https://doi.org/10.1016/S0065-2601(06)38002-1",
    practiceRoute: "/artigos-interativos/woop-if-then-architecture",
    cursoPracticeRoute: "/ciencia-da-felicidade/artigos/woop-if-then-architecture",
    practiceCtaLabel: "Montar Plano WOOP",
  },
];

export const ROUTINE_BUILD_PRESETS: RoutineBuildPreset[] = [
  {
    id: "zumbi_madrugada",
    name: "Rotina no Piloto Automático",
    tagline: "Pouco sono, excesso de telas e raras pausas presenciais",
    humorLine: "Bateria emocional no limite — começar por 1 micro-hábito de 2 minutos já vira o jogo.",
    scores: {
      gratitude: 28,
      connections: 35,
      flow: 30,
      presence: 22,
      vitality: 18,
      woop: 25,
    },
  },
  {
    id: "semana_prova",
    name: "Hiperfoco Sem Recarga",
    tagline: "Alta produtividade e metas, mas sono e vínculos em segundo plano",
    humorLine: "Foco alto sem variedade acelera o cansaço e a adaptação hedônica.",
    scores: {
      gratitude: 45,
      connections: 38,
      flow: 84,
      presence: 62,
      vitality: 32,
      woop: 78,
    },
  },
  {
    id: "florescimento_pro",
    name: "Rotina Variada Sustentável (HAP)",
    tagline: "Equilíbrio realista nos 6 vetores com prevenção do tédio",
    humorLine: "Sem perfeição artificial: variedade gentil e constância que se sustenta ao longo dos meses.",
    scores: {
      gratitude: 80,
      connections: 86,
      flow: 78,
      presence: 74,
      vitality: 82,
      woop: 76,
    },
  },
];

export interface EraSliceMetric {
  id: FormulaSliceId;
  label: string;
  shortLabel: string;
  pct: number;
  color: string;
  detail: string;
}

export interface HologramComputedMetrics {
  era: HappinessEraSpec;
  averageVectorScore: number;
  varietyBalanceIndex: number;
  hapSustainabilityScore: number;
  hedonicAlert: string | null;
  strongestVector: IntentionalVectorSpec;
  weakestVector: IntentionalVectorSpec;
  eraSlices: EraSliceMetric[];
}

export function computeHologramMetrics(
  eraId: HappinessEraId,
  scores: Record<IntentionalVectorId, number>,
): HologramComputedMetrics {
  const era = HAPPINESS_ERAS.find((e) => e.id === eraId) ?? HAPPINESS_ERAS[2];
  const values = INTENTIONAL_VECTORS.map((v) => Math.max(0, Math.min(100, scores[v.id] ?? 50)));
  const avg = values.reduce((a, b) => a + b, 0) / values.length;

  // Standard deviation measures imbalance across the 6 vectors (HAP model emphasizes variety)
  const variance = values.reduce((acc, v) => acc + (v - avg) ** 2, 0) / values.length;
  const stdDev = Math.sqrt(variance);
  const varietyBalanceIndex = Math.max(25, Math.min(100, Math.round(100 - stdDev * 1.45)));

  // HAP Sustainability Score combines level (72%) + variety balance (28%)
  const hapSustainabilityScore = Math.max(
    10,
    Math.min(100, Math.round(avg * 0.72 + varietyBalanceIndex * 0.28)),
  );

  let strongestVector = INTENTIONAL_VECTORS[0];
  let weakestVector = INTENTIONAL_VECTORS[0];
  for (const vec of INTENTIONAL_VECTORS) {
    if ((scores[vec.id] ?? 0) > (scores[strongestVector.id] ?? 0)) strongestVector = vec;
    if ((scores[vec.id] ?? 0) < (scores[weakestVector.id] ?? 0)) weakestVector = vec;
  }

  let hedonicAlert: string | null = null;
  if (stdDev >= 22) {
    hedonicAlert = `Alerta HAP (Adaptação Hedônica): você concentrou energia demais em ${strongestVector.shortAxisLabel} e deixou ${weakestVector.shortAxisLabel} no mínimo. Variar as práticas evita que o cérebro se acostume.`;
  } else if (avg < 40) {
    hedonicAlert = `Modo Recarga Necessário: comece por apenas 1 micro-hábito em ${weakestVector.shortAxisLabel} (2 minutos já iniciam a virada sem sobrecarregar).`;
  }

  const intentionalShare =
    eraId === "era_2005"
      ? 40
      : eraId === "era_2019"
        ? Math.round(18 + (hapSustainabilityScore / 100) * 18)
        : Math.round(16 + (hapSustainabilityScore / 100) * 24);

  const eraSlices: EraSliceMetric[] =
    eraId === "era_2005"
      ? [
          {
            id: "genetics",
            label: "Base Genética (Estimativa 2005)",
            shortLabel: "Genética",
            pct: 50,
            color: "#D97706",
            detail: "Diferenças herdadas de temperamento e faixa de ajuste.",
          },
          {
            id: "intentional",
            label: "Ações Intencionais",
            shortLabel: "Ações Intencionais",
            pct: 40,
            color: "#0F766E",
            detail: "Margem prática para hábitos conscientes e variados.",
          },
          {
            id: "circumstances",
            label: "Circunstâncias de Vida",
            shortLabel: "Circunstâncias",
            pct: 10,
            color: "#D71765",
            detail: "Eventos externos no modelo clássico de 2005.",
          },
        ]
      : eraId === "era_2019"
        ? [
            {
              id: "genetics",
              label: "Interação Genética × Ambiente",
              shortLabel: "Genética × Ambiente",
              pct: 44,
              color: "#D97706",
              detail: "Biologia e contexto moldam-se mutuamente ao longo da vida.",
            },
            {
              id: "intentional",
              label: "Alavanca de Ações Intencionais",
              shortLabel: "Ações Intencionais",
              pct: intentionalShare,
              color: "#0F766E",
              detail: "Impacto prático contínuo apoiado por ambiente saudável.",
            },
            {
              id: "circumstances",
              label: "Condições Sociais & Segurança",
              shortLabel: "Circunstâncias",
              pct: 56 - intentionalShare,
              color: "#D71765",
              detail: "Saúde, sono, dignidade e pertencimento pesam de verdade.",
            },
          ]
        : [
            {
              id: "genetics",
              label: "Temperamento & Faixa Base",
              shortLabel: "Genética (Set Range)",
              pct: 42,
              color: "#D97706",
              detail: "Ponto de partida dinâmico afinável pelo ambiente (EAM, 2021).",
            },
            {
              id: "intentional",
              label: "Margem Intencional (Modelo HAP)",
              shortLabel: "Ações Intencionais",
              pct: intentionalShare,
              color: "#0F766E",
              detail: `Score HAP atual: ${hapSustainabilityScore}/100 (variedade + apreciação).`,
            },
            {
              id: "circumstances",
              label: "Suporte Ambiental & Vínculos",
              shortLabel: "Circunstâncias",
              pct: 58 - intentionalShare,
              color: "#D71765",
              detail: "Solo fértil que protege os ganhos das práticas diárias.",
            },
          ];

  return {
    era,
    averageVectorScore: Math.round(avg),
    varietyBalanceIndex,
    hapSustainabilityScore,
    hedonicAlert,
    strongestVector,
    weakestVector,
    eraSlices,
  };
}
