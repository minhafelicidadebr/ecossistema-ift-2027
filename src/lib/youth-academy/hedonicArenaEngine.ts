export interface HedonicPowerUps {
  /** Kumar, Killingsworth & Gilovich (2014) — Anticipatory consumption T-2..T0 */
  anticipation: boolean;
  /** Bryant & Veroff (2007) — 3-phase Savoring intensity 0..100 */
  savoringLevel: number;
  /** Van Boven & Gilovich (2003) — Shared social experience */
  sharedSocial: boolean;
  /** Quoidbach & Dunn (2013) — 48h temporary abstinence / contrast reset at Week 8 */
  contrastReset48h: boolean;
}

export interface HedonicTimelinePoint {
  stepIndex: number;
  label: string;
  phase: "antecipacao" | "pico" | "adaptacao" | "reset" | "memoria";
  material: number;
  experiential: number;
  materialBeat: string;
  experientialBeat: string;
  neuroExplanation: string;
}

export interface HedonicYouthDuel {
  id: "phone_vs_trip" | "hype_vs_squad" | "likes_vs_stage" | "chocolate_reset";
  shortLabel: string;
  categoryTag: string;
  materialTitle: string;
  experientialTitle: string;
  subtitle: string;
  humorTagline: string;
  materialDecayRate: number;
  experientialRetention: number;
  beats: Array<{
    materialBeat: string;
    experientialBeat: string;
    neuroExplanation: string;
  }>;
}

export interface HedonicStudyBenchmark {
  id: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  doi?: string;
  url: string;
  coreFindingPt: string;
  youthParallelPt: string;
}

export interface HedonicFlashcard {
  id: string;
  tag: string;
  frontMythOrQuestion: string;
  backScienceAnswer: string;
  studyRef: string;
  microHack30s: string;
}

export interface HedonicQuizQuestion {
  id: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  studyRef: string;
  explanation: string;
}

export const HEDONIC_TIMELINE_LABELS: Array<{
  label: string;
  phase: HedonicTimelinePoint["phase"];
}> = [
  { label: "T-2s", phase: "antecipacao" },
  { label: "T-1s", phase: "antecipacao" },
  { label: "Dia 1", phase: "pico" },
  { label: "Sem 2", phase: "adaptacao" },
  { label: "Sem 4", phase: "adaptacao" },
  { label: "Sem 8", phase: "reset" },
  { label: "Sem 12", phase: "memoria" },
  { label: "Sem 16", phase: "memoria" },
];

export const HEDONIC_BENCHMARK_STUDIES: HedonicStudyBenchmark[] = [
  {
    id: "brickman-1971",
    authors: "Brickman & Campbell",
    year: 1971,
    title: "Hedonic relativism and planning the good society",
    journal: "Adaptation-Level Theory · Academic Press",
    url: "https://scholar.google.com/scholar?q=Brickman+Campbell+1971+Hedonic+relativism",
    coreFindingPt:
      "Cunharam a 'Esteira Hedônica': após grandes ganhos ou novidades, nosso nível de adaptação se recalibra e voltamos rapidamente à linha de base emocional.",
    youthParallelPt:
      "A empolgação do celular novo dura menos que o boleto — em 3 semanas o cérebro já trata o aparelho como 'só o celular'.",
  },
  {
    id: "van-boven-2003",
    authors: "Van Boven & Gilovich",
    year: 2003,
    title: "To do or to have? That is the question.",
    journal: "Journal of Personality and Social Psychology, 85(6), 1193–1202",
    doi: "10.1037/0022-3514.85.6.1193",
    url: "https://doi.org/10.1037/0022-3514.85.6.1193",
    coreFindingPt:
      "Experiências ('Fazer') geram satisfação mais duradoura que bens materiais ('Ter') porque constroem identidade, fortalecem laços e resistem à comparação social.",
    youthParallelPt:
      "Ninguém compara se a risada na pizza foi '2 megapixels melhor' que a do vizinho — mas todo mundo compara modelo de tênis e celular.",
  },
  {
    id: "bryant-2007",
    authors: "Bryant & Veroff",
    year: 2007,
    title: "Savoring: A New Model of Positive Experience",
    journal: "Lawrence Erlbaum Associates / Routledge",
    doi: "10.4324/9781315088426",
    url: "https://doi.org/10.4324/9781315088426",
    coreFindingPt:
      "Savoring opera em 3 tempos: Antecipação (futuro), Saboreio Pleno (presente) e Reminiscência (memória compartilhada), freando a adaptação.",
    youthParallelPt:
      "Abaixar o celular por 15 segundos no show para ouvir e sentir de verdade transforma um story esquecível em memória viva.",
  },
  {
    id: "sheldon-2012",
    authors: "Sheldon & Lyubomirsky",
    year: 2012,
    title: "The challenge of staying happier: Testing the Hedonic Adaptation Prevention model",
    journal: "Personality and Social Psychology Bulletin, 38(5), 670–680",
    doi: "10.1177/0146167212436400",
    url: "https://doi.org/10.1177/0146167212436400",
    coreFindingPt:
      "O Modelo HAP mostra que Apreciação + Variedade contínua são as duas alavancas que impedem a escalada de aspirações e mantêm ganhos de bem-estar.",
    youthParallelPt:
      "Jogar exatamente o mesmo mapa todo dia enjoa rápido; variar rotas, playlists e hábitos com gratidão mantém o brilho aceso.",
  },
  {
    id: "quoidbach-2013",
    authors: "Quoidbach & Dunn",
    year: 2013,
    title: "Give It Up: A Strategy for Combating Hedonic Adaptation",
    journal: "Social Psychological and Personality Science, 4(5), 563–568",
    doi: "10.1177/1948550612473489",
    url: "https://doi.org/10.1177/1948550612473489",
    coreFindingPt:
      "No famoso experimento do chocolate, participantes que pausaram temporariamente o consumo relataram muito mais prazer e humor positivo ao retornar.",
    youthParallelPt:
      "Dar 48h de folga ao seu jogo favorito, doce ou feed infinito reseta os receptores de novidade e devolve gosto de 'primeira vez'.",
  },
  {
    id: "kumar-2014",
    authors: "Kumar, Killingsworth & Gilovich",
    year: 2014,
    title: "Waiting for Merlot: Anticipatory consumption of experiential and material purchases",
    journal: "Psychological Science, 25(10), 1924–1931",
    doi: "10.1177/0956797614546556",
    url: "https://doi.org/10.1177/0956797614546556",
    coreFindingPt:
      "Esperar por uma experiência gera antecipação prazerosa e empolgante; esperar por um objeto material tende a gerar impaciência e ansiedade.",
    youthParallelPt:
      "Montar a playlist da viagem com a turma já dá felicidade 2 semanas antes — atualizar o rastreio do pacote só dá ansiedade.",
  },
];

export const HEDONIC_YOUTH_DUELS: HedonicYouthDuel[] = [
  {
    id: "phone_vs_trip",
    shortLabel: "Celular vs. Viagem",
    categoryTag: "Duelo 01 · Clássico",
    materialTitle: "Celular Lançamento",
    experientialTitle: "Viagem / Trilha com Amigos",
    subtitle: "Unboxing de 10 minutos vs. história compartilhada por anos",
    humorTagline: "O celular vira 'só o celular' antes da 2ª parcela; o perrengue na viagem vira lenda no grupo.",
    materialDecayRate: 1.05,
    experientialRetention: 1.04,
    beats: [
      {
        materialBeat: "Atualizando o código de rastreio 14 vezes por dia (impaciência).",
        experientialBeat: "Criando a playlist da viagem no grupo — a alegria já começou!",
        neuroExplanation: "Kumar et al. (2014): esperar por experiências ativa antecipação prazerosa; esperar por objetos gera impaciência.",
      },
      {
        materialBeat: "Comparando reviews no YouTube com medo de sair modelo melhor.",
        experientialBeat: "Contagem regressiva alegre imaginando o pôr do sol com a galera.",
        neuroExplanation: "Objetos sofrem comparação de especificações; experiências ativam imaginação social positiva.",
      },
      {
        materialBeat: "Dia do Unboxing! Pico altíssimo de dopamina fásica e cheiro de caixa nova.",
        experientialBeat: "Chegada no mirante! Presença sensorial, risadas e fotos sem pressa.",
        neuroExplanation: "No Dia 1 ambos empatam alto — é aqui que a ilusão faz você achar que o objeto vai durar para sempre.",
      },
      {
        materialBeat: "Semana 2: já colocou capinha, risco na película, virou rotina automática.",
        experientialBeat: "Semana 2: revendo as fotos e rindo das piadas internas no recreio.",
        neuroExplanation: "Adaptação sensorial rápida (Brickman & Campbell, 1971): o cérebro economiza atenção com estímulos estáticos.",
      },
      {
        materialBeat: "Semana 4: o algoritmo já te mostra o modelo do ano que vem.",
        experientialBeat: "Semana 4: a memória se integra à sua identidade ('nós fomos lá!').",
        neuroExplanation: "Van Boven & Gilovich (2003): experiências se fundem à biografia e sofrem menos comparação destrutiva.",
      },
      {
        materialBeat: "Semana 8: linha de base total — quase zero emoção extra ao desbloquear.",
        experientialBeat: "Semana 8: relembrar ou pausar a rotina renova o brilho emocional!",
        neuroExplanation: "Quoidbach & Dunn (2013) + Bryant & Veroff (2007): pausa de contraste e reminiscência reativam o prazer.",
      },
      {
        materialBeat: "Semana 12: bateria já parece normal, desejo migrando para o próximo gadget.",
        experientialBeat: "Semana 12: laços mais fortes — o grupo planeja a próxima aventura.",
        neuroExplanation: "Experiências compartilhadas geram capital relacional duradouro (efeito cumulativo).",
      },
      {
        materialBeat: "Semana 16: adaptação hedônica completa (esteira girando de novo).",
        experientialBeat: "Semana 16: satisfação sustentada e memória episódica que ainda aquece!",
        neuroExplanation: "Balanço científico: a vantagem real não está no pico do Dia 1, mas na área inteira sob a curva.",
      },
    ],
  },
  {
    id: "hype_vs_squad",
    shortLabel: "Tênis Hype vs. Galera",
    categoryTag: "Duelo 02 · Status",
    materialTitle: "Tênis Hype / Skin Rara",
    experientialTitle: "Noite de Pizza, Violão & Jogos",
    subtitle: "Vitrine de status isolado vs. risada coletiva presencial",
    humorTagline: "Ninguém na escola lembra da sua skin de 3 meses atrás — mas todo mundo lembra quem fez a pizza cair no chão.",
    materialDecayRate: 1.12,
    experientialRetention: 1.0,
    beats: [
      {
        materialBeat: "Ansiedade no drop limitado com medo de esgotar.",
        experientialBeat: "Combinando sabores da pizza e quem leva o violão e o tabuleiro.",
        neuroExplanation: "Escassez artificial dispara urgência estressante, não bem-estar sustentável.",
      },
      {
        materialBeat: "Checando se alguém da escola já comprou um mais caro.",
        experientialBeat: "Empolgação tranquila esperando sexta-feira à noite.",
        neuroExplanation: "Comparação social ascendente sabota bens de status antes mesmo do uso.",
      },
      {
        materialBeat: "Primeiro dia usando: 4 elogios rápidos no corredor.",
        experientialBeat: "Noite épica: música, risada alta e conversa olho no olho.",
        neuroExplanation: "Validação externa evapora rápido; sincronia social libera ocitocina e endorfinas reais.",
      },
      {
        materialBeat: "Semana 2: medo de sujar o tênis ou novo passe de batalha lançado.",
        experientialBeat: "Semana 2: piadas internas daquela noite ainda rendem no intervalo.",
        neuroExplanation: "Bens materiais criam manutenção e apego defensivo; vivências geram conexão.",
      },
      {
        materialBeat: "Semana 4: virou apenas 'o tênis do armário'.",
        experientialBeat: "Semana 4: o grupo se sente mais próximo e unido.",
        neuroExplanation: "Sheldon & Lyubomirsky (2012): novidade estática adapta rápido; relações variam e se renovam.",
      },
      {
        materialBeat: "Semana 8: cérebro já procura a próxima edição limitada.",
        experientialBeat: "Semana 8: pausa estratégica + novo encontro renova o prazer!",
        neuroExplanation: "Reset de Contraste (Quoidbach & Dunn, 2013): espaçar encontros especiais multiplica o encantamento.",
      },
      {
        materialBeat: "Semana 12: desgaste físico + zero novidade dopaminérgica.",
        experientialBeat: "Semana 12: segurança afetiva fortalecida na adolescência.",
        neuroExplanation: "Experiências sociais operam em dupla via: Pilar P (emoções positivas) + Pilar R (vínculos).",
      },
      {
        materialBeat: "Semana 16: a esteira hedônica pede outra compra para sentir o mesmo pico.",
        experientialBeat: "Semana 16: memória viva e pertencimento que resistem ao tempo.",
        neuroExplanation: "Fazer > Ter (Van Boven & Gilovich, 2003) reduz a corrida infinita por status.",
      },
    ],
  },
  {
    id: "likes_vs_stage",
    shortLabel: "Likes vs. Conquista Real",
    categoryTag: "Duelo 03 · Dopamina",
    materialTitle: "Maratona de Likes no Feed",
    experientialTitle: "Apresentar Projeto / Música ao Vivo",
    subtitle: "Notificações que evaporam em 2h vs. maestria + aplauso presencial",
    humorTagline: "100 curtidas somem na manhã seguinte; terminar uma música ou projeto ao vivo sobe seu nível na vida real.",
    materialDecayRate: 1.2,
    experientialRetention: 1.08,
    beats: [
      {
        materialBeat: "Editando foto por 40 min ansioso pelo engajamento.",
        experientialBeat: "Ensaiando com friozinho bom na barriga e foco em Flow.",
        neuroExplanation: "Busca por likes gera ansiedade de avaliação; preparar uma entrega ativa engajamento e propósito.",
      },
      {
        materialBeat: "Postando e atualizando a tela a cada 15 segundos.",
        experientialBeat: "Últimos ajustes com a equipe — senso de competência crescendo.",
        neuroExplanation: "Recompensa variável de redes gera fissura curta (dopamina de busca), não satisfação plena.",
      },
      {
        materialBeat: "Pico de notificações nas primeiras 2 horas!",
        experientialBeat: "Palco conquistado! Aplauso caloroso e orgulho genuíno.",
        neuroExplanation: "No Dia 1 o feed simula recompensa forte, mas sem construção de habilidade interna.",
      },
      {
        materialBeat: "Semana 2: post enterrado no algoritmo — sensação de vazio.",
        experientialBeat: "Semana 2: nova habilidade permanece com você e abre portas.",
        neuroExplanation: "Competência autêntica (Teoria da Autodeterminação) resiste muito melhor à adaptação.",
      },
      {
        materialBeat: "Semana 4: pressão silenciosa para superar o número de likes anterior.",
        experientialBeat: "Semana 4: você relembra a superação sempre que enfrenta um desafio.",
        neuroExplanation: "A escalada de aspirações (HAP, Sheldon & Lyubomirsky 2012) é mais agressiva em métricas numéricas.",
      },
      {
        materialBeat: "Semana 8: cansaço digital e comparação com perfis editados.",
        experientialBeat: "Semana 8: pausa consciente das telas + novo ensaio renova a motivação!",
        neuroExplanation: "Reduzir ruído digital devolve sensibilidade ao prazer de aprender e criar.",
      },
      {
        materialBeat: "Semana 12: zero memória marcante daquele post específico.",
        experientialBeat: "Semana 12: autoconfiança consolidada e novas amizades de projeto.",
        neuroExplanation: "Memórias de maestria reforçam autoeficácia duradoura.",
      },
      {
        materialBeat: "Semana 16: necessidade constante de mais estímulo para o mesmo efeito.",
        experientialBeat: "Semana 16: orgulho vivo e repertório real que ninguém apaga.",
        neuroExplanation: "Dopamina de esforço e conexão sustenta bem-estar muito além da dopamina barata.",
      },
    ],
  },
  {
    id: "chocolate_reset",
    shortLabel: "Efeito Chocolate (48h)",
    categoryTag: "Duelo 04 · Experimento",
    materialTitle: "Consumo no Piloto Automático",
    experientialTitle: "Pausa 48h + Saboreio Consciente",
    subtitle: "O experimento clássico de Quoidbach & Dunn (2013) na sua rotina",
    humorTagline: "Comer chocolate vendo tela todo dia vira hábito invisível; dar 48h de folga faz 1 quadradinho parecer obra de arte.",
    materialDecayRate: 1.08,
    experientialRetention: 1.06,
    beats: [
      {
        materialBeat: "Comendo ou jogando todo dia sem nem prestar atenção.",
        experientialBeat: "Escolhendo pausar 48h de propósito para testar o cérebro.",
        neuroExplanation: "Quoidbach & Dunn (2013): abundância contínua anestesia a resposta hedônica.",
      },
      {
        materialBeat: "Mesma rotina previsível — zero antecipação.",
        experientialBeat: "Curiosidade e expectativa gostosa para o momento do retorno.",
        neuroExplanation: "A pausa cria contraste temporal e reacende a antecipação (Bryant & Veroff, 2007).",
      },
      {
        materialBeat: "Prazer moderado enquanto rola o celular ao mesmo tempo.",
        experientialBeat: "Primeiro quadradinho após a pausa: aroma, textura e sabor em 4K!",
        neuroExplanation: "Savoring sensorial + contraste elevam drasticamente o prazer percebido sem gastar mais.",
      },
      {
        materialBeat: "Semana 2: precisa de doses maiores para sentir metade da graça.",
        experientialBeat: "Semana 2: pequenas doses já trazem satisfação real.",
        neuroExplanation: "A tolerância hedônica cresce com repetição automática e cai com pausas rítmicas.",
      },
      {
        materialBeat: "Semana 4: tédio rápido — 'nada tem graça hoje'.",
        experientialBeat: "Semana 4: alternando sabores e momentos (Variedade HAP).",
        neuroExplanation: "Modelo HAP (Sheldon & Lyubomirsky, 2012): variar contexto impede a saturação.",
      },
      {
        materialBeat: "Semana 8: anestesia hedônica instalada no piloto automático.",
        experientialBeat: "Semana 8: novo Reset de 48h dispara pico renovado de apreciação!",
        neuroExplanation: "Experimento Give It Up (2013): abstinência temporária voluntária é um antídoto barato e replicável.",
      },
      {
        materialBeat: "Semana 12: consumo por hábito, não por prazer genuíno.",
        experientialBeat: "Semana 12: controle consciente sobre atenção e recompensas.",
        neuroExplanation: "Você sai do modo refém do estímulo para piloto do seu próprio prazer.",
      },
      {
        materialBeat: "Semana 16: linha de base achatada.",
        experientialBeat: "Semana 16: prazer sustentável com pequenas pausas inteligentes.",
        neuroExplanation: "Menos excesso + mais presença = mais felicidade com menos desgaste.",
      },
    ],
  },
];

export const HEDONIC_FLASHCARDS: HedonicFlashcard[] = [
  {
    id: "fc-treadmill",
    tag: "Mecanismo Central",
    frontMythOrQuestion: "Por que o celular ou tênis dos sonhos perde a graça antes mesmo de acabar o parcelamento?",
    backScienceAnswer:
      "Por causa da Adaptação Hedônica (Brickman & Campbell, 1971): seu cérebro rapidamente reclassifica o objeto novo como 'normal' para economizar energia de atenção, devolvendo seu humor à linha de base.",
    studyRef: "Brickman & Campbell (1971)",
    microHack30s: "Antes de desejar o próximo item, olhe para 1 coisa que você já tem hoje e lembre o quanto já quis conquistá-la.",
  },
  {
    id: "fc-anticipation",
    tag: "Consumo Antecipatório",
    frontMythOrQuestion: "O que gera mais felicidade na espera: rastrear uma encomenda ou contar os dias para um passeio?",
    backScienceAnswer:
      "Esperar por experiências gera antecipação prazerosa e conversas animadas; esperar por objetos tende a gerar impaciência e ansiedade ('cadê o entregador?!').",
    studyRef: "Kumar, Killingsworth & Gilovich (2014 · Psych. Science)",
    microHack30s: "Agende hoje 1 encontro simples para o fim de semana (filme, trilha ou jogo) só para curtir a antecipação a semana inteira.",
  },
  {
    id: "fc-do-vs-have",
    tag: "Ter vs. Viver",
    frontMythOrQuestion: "Por que experiências vencem bens materiais na satisfação de longo prazo?",
    backScienceAnswer:
      "Porque vivências se tornam parte da sua história pessoal, fortalecem amizades e sofrem muito menos comparação social tóxica do que objetos que ficam 'velhos' no mês seguinte.",
    studyRef: "Van Boven & Gilovich (2003 · JPSP)",
    microHack30s: "Troque uma compra por impulso da semana por 1 atividade compartilhada com alguém de quem você gosta.",
  },
  {
    id: "fc-chocolate",
    tag: "Experimento Give It Up",
    frontMythOrQuestion: "Como ficar 48h SEM algo que você ama pode aumentar sua felicidade?",
    backScienceAnswer:
      "No experimento do chocolate de Quoidbach & Dunn (2013), quem deu uma pausa temporária sentiu significativamente mais prazer ao comer de novo: a ausência curta reseta o ponto de referência.",
    studyRef: "Quoidbach & Dunn (2013 · SPPS)",
    microHack30s: "Escolha 1 hábito gostoso que ficou automático (um doce, jogo ou rede) e teste 24–48h de 'Reset de Contraste'.",
  },
  {
    id: "fc-savoring-3x",
    tag: "Câmera Mental",
    frontMythOrQuestion: "Gravar o show inteiro no celular aumenta ou diminui a memória e o prazer do momento?",
    backScienceAnswer:
      "Quando você assiste só pela tela, divide sua atenção e reduz o Savoring no presente. Bryant & Veroff (2007) mostram que absorver com os 5 sentidos e depois relembrar amplifica muito mais o bem-estar.",
    studyRef: "Bryant & Veroff (2007 · Savoring)",
    microHack30s: "No próximo momento bom, guarde o celular por 15 segundos e faça uma 'foto mental' (1 cor, 1 som e 1 sensação física).",
  },
  {
    id: "fc-paa-nuance",
    tag: "Rigor Científico PAA v2.0",
    frontMythOrQuestion: "A adaptação hedônica é sempre uma vilã ou ela também nos protege?",
    backScienceAnswer:
      "Ela é um mecanismo evolutivo protetor! Sem adaptação hedônica, ficaríamos travados indefinidamente após decepções e perdas. O segredo é desacelerá-la nas coisas boas com Variedade e Apreciação (Modelo HAP).",
    studyRef: "Sheldon & Lyubomirsky (2012 · PSPB)",
    microHack30s: "Mude 1 detalhe na sua rotina hoje (caminho, música ou companhia) para ativar o fator Variedade do Modelo HAP.",
  },
];

export const HEDONIC_QUIZ_QUESTIONS: HedonicQuizQuestion[] = [
  {
    id: "hq-1",
    scenario:
      "Você ganhou R$ 150 de aniversário e está em dúvida entre uma skin/item estético que vai enjoar logo ou um passeio + lanche com 2 amigos daqui a 10 dias. Segundo Kumar et al. (2014), o que acontece durante os 10 dias de espera?",
    options: [
      "Esperar pelo passeio já gera antecipação prazerosa e conversas animadas antes mesmo do dia chegar.",
      "Esperar por uma experiência dá mais ansiedade do que esperar uma encomenda.",
      "Não existe diferença emocional antes do dia — só importa o momento exato.",
    ],
    correctIndex: 0,
    studyRef: "Kumar, Killingsworth & Gilovich (2014)",
    explanation:
      "No estudo 'Waiting for Merlot' (Psychological Science, 2014), a espera por experiências gerou muito mais prazer antecipatório e menos impaciência do que a espera por bens materiais.",
  },
  {
    id: "hq-2",
    scenario:
      "Seu jogo favorito (ou chocolate preferido) perdeu totalmente a magia porque você consome todo dia no piloto automático. Qual estratégia tem evidência experimental direta para devolver o brilho?",
    options: [
      "Dobrar a dose diária até a emoção voltar.",
      "Fazer uma pausa voluntária de 48h (Reset de Contraste) e voltar saboreando com atenção plena.",
      "Nunca mais jogar nem comer nada prazeroso na vida.",
    ],
    correctIndex: 1,
    studyRef: "Quoidbach & Dunn (2013)",
    explanation:
      "O experimento 'Give It Up' (2013) provou que uma pausa temporária voluntária reseta a linha de adaptação hedônica e multiplica o prazer no retorno.",
  },
  {
    id: "hq-3",
    scenario:
      "Você está no melhor momento de uma viagem ou show incrível. Como aplicar o Savoring de Bryant & Veroff (2007) para vencer a esteira hedônica?",
    options: [
      "Filmar 100% do evento olhando pela tela e já postar para checar quantas curtidas deu.",
      "Ficar pensando no quanto vai ser triste quando acabar.",
      "Abaixar a tela, absorver sons/cores por alguns segundos (foto mental) e depois relembrar com quem estava junto.",
    ],
    correctIndex: 2,
    studyRef: "Bryant & Veroff (2007)",
    explanation:
      "Savoring combina presença sensorial no agora + compartilhamento + reminiscência positiva, prolongando a curva de satisfação por semanas.",
  },
  {
    id: "hq-4",
    scenario:
      "No Modelo HAP (Prevenção da Adaptação Hedônica) de Sheldon & Lyubomirsky (2012), quais são as duas forças que mantêm um hábito positivo funcionando sem saturar?",
    options: [
      "Repetição idêntica todos os dias + comparação com colegas.",
      "Apreciação consciente + Variedade contínua na forma de praticar.",
      "Comprar equipamentos cada vez mais caros todo mês.",
    ],
    correctIndex: 1,
    studyRef: "Sheldon & Lyubomirsky (2012)",
    explanation:
      "O estudo longitudinal do Modelo HAP confirmou que variar estímulos positivos e continuar apreciando o que já se conquistou freia a escalada de aspirações.",
  },
  {
    id: "hq-5",
    scenario:
      "Qual leitura sobre a Adaptação Hedônica tem maior rigor científico (sem positividade tóxica)?",
    options: [
      "Ela é um defeito humano que prova que nada material presta.",
      "É um mecanismo biológico útil (ajuda a nos recuperar de perdas), mas exige Savoring e variedade para não anestesiar coisas boas.",
      "Ela só acontece com adultos que ganham na loteria, nunca com adolescentes.",
    ],
    correctIndex: 1,
    studyRef: "Brickman & Campbell (1971) · Nuance PAA v2.0",
    explanation:
      "A adaptação nos ajuda a atravessar momentos difíceis; entender como ela funciona permite usá-la a favor do nosso bem-estar cotidiano.",
  },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export interface HedonicArenaResult {
  duel: HedonicYouthDuel;
  points: HedonicTimelinePoint[];
  week16Advantage: number;
  anticipationDelta: number;
  treadmillSpeedKmh: number;
  savoringShieldScore: number;
}

export function simulateHedonicArena(
  duelId: HedonicYouthDuel["id"],
  powerUps: HedonicPowerUps,
): HedonicArenaResult {
  const duel =
    HEDONIC_YOUTH_DUELS.find((d) => d.id === duelId) ?? HEDONIC_YOUTH_DUELS[0];

  const savNorm = clamp(powerUps.savoringLevel, 0, 100) / 100;
  const antBoost = powerUps.anticipation ? 16 : 0;
  const socialBoost = powerUps.sharedSocial ? 11 : 0;
  const resetBoost = powerUps.contrastReset48h ? 14 : 0;

  // 8 checkpoints: T-2, T-1, Dia 1, Sem 2, Sem 4, Sem 8, Sem 12, Sem 16
  const baseMaterial = [56, 53, 88, 70, 58, 52, 49, 47];
  const baseExp = [64, 70, 86, 80, 74, 69, 66, 63];

  const points: HedonicTimelinePoint[] = HEDONIC_TIMELINE_LABELS.map((meta, idx) => {
    const beat = duel.beats[idx] ?? duel.beats[0];
    // Material drops faster with duel.materialDecayRate after Day 1
    let mat = baseMaterial[idx];
    if (idx >= 3) {
      const drop = (baseMaterial[2] - mat) * duel.materialDecayRate;
      mat = baseMaterial[2] - drop;
    }

    // Experiential benefits from anticipation (idx 0..1), savoring (idx >= 2), sharedSocial (all), and contrastReset48h (idx >= 5)
    let exp = baseExp[idx] * duel.experientialRetention;
    if (idx <= 1) {
      exp += antBoost + socialBoost * 0.5;
    } else if (idx === 2) {
      exp += savNorm * 9 + socialBoost * 0.55;
    } else {
      const decayProtection = savNorm * 16 + socialBoost;
      const resetBonus = idx === 5 ? resetBoost : idx >= 6 ? resetBoost * 0.65 : 0;
      exp += decayProtection + resetBonus;
    }

    return {
      stepIndex: idx,
      label: meta.label,
      phase: meta.phase,
      material: clamp(mat, 32, 96),
      experiential: clamp(exp, 42, 98),
      materialBeat: beat.materialBeat,
      experientialBeat: beat.experientialBeat,
      neuroExplanation: beat.neuroExplanation,
    };
  });

  const last = points[points.length - 1];
  const anticipationDelta = points[1].experiential - points[1].material;
  const week16Advantage = last.experiential - last.material;

  // Lower treadmill speed means better control over hedonic adaptation
  const rawSpeed =
    26 -
    savNorm * 9 -
    (powerUps.sharedSocial ? 4 : 0) -
    (powerUps.contrastReset48h ? 5 : 0) -
    (powerUps.anticipation ? 3 : 0);

  const savoringShieldScore = clamp(
    25 +
      savNorm * 35 +
      (powerUps.sharedSocial ? 15 : 0) +
      (powerUps.contrastReset48h ? 15 : 0) +
      (powerUps.anticipation ? 10 : 0),
    0,
    100,
  );

  return {
    duel,
    points,
    week16Advantage,
    anticipationDelta,
    treadmillSpeedKmh: Math.max(4, Math.round(rawSpeed)),
    savoringShieldScore,
  };
}

export function evaluateHedonicQuiz(answers: Record<string, number>): {
  correctCount: number;
  total: number;
  percent: number;
  archetypeTitle: string;
  archetypeSummary: string;
} {
  const total = HEDONIC_QUIZ_QUESTIONS.length;
  let correctCount = 0;
  for (const q of HEDONIC_QUIZ_QUESTIONS) {
    if (answers[q.id] === q.correctIndex) correctCount += 1;
  }
  const percent = Math.round((correctCount / total) * 100);

  if (percent >= 80) {
    return {
      correctCount,
      total,
      percent,
      archetypeTitle: "Mestre do Savoring",
      archetypeSummary:
        "Você já enxerga a esteira hedônica de longe e sabe usar antecipação, presença e pausas estratégicas a seu favor.",
    };
  }
  if (percent >= 60) {
    return {
      correctCount,
      total,
      percent,
      archetypeTitle: "Engenheiro Anti-Esteira",
      archetypeSummary:
        "Boa leitura científica! Pequenos ajustes de variedade e pausas de 48h já elevam muito sua curva de bem-estar.",
    };
  }
  return {
    correctCount,
    total,
    percent,
    archetypeTitle: "Explorador Curioso",
    archetypeSummary:
      "Cada erro aqui revela uma armadilha real do cérebro — revise os 6 Neuro-Flashcards e volte para vencer a esteira!",
  };
}
