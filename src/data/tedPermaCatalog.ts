import type { PermaDimension } from "../lib/perma-assessment.ts";

export type TedVideoProvider = "ted" | "youtube";

export interface TedLoteMeta {
  lote: number;
  title: string;
  subtitle: string;
  accentHex: string;
  rangeLabel: string;
}

export interface TedPermaTalk {
  id: string;
  code: string;
  order: number;
  lote: number;
  titlePt: string;
  titleOriginal: string;
  speaker: string;
  year: number;
  slug: string;
  videoProvider: TedVideoProvider;
  youtubeVideoId?: string;
  directUrl: string;
  embedUrl: string;
  transcriptUrl: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl?: string;
  thesis: string;
  insights: string[];
  quotePt: string;
  permaPillars: PermaDimension[];
  permaLabel: string;
  permaJustification: string;
  fibDomain: string;
  fibJustification: string;
  odsLabel: string;
  odsNumbers: number[];
  odsJustification: string;
}

export const TED_LOTES: TedLoteMeta[] = [
  {
    "lote": 1,
    "title": "Pais Fundadores & Pilares Empíricos",
    "subtitle": "Psicologia Positiva, Flow, Estudo de Harvard, Felicidade Sintética e Vulnerabilidade",
    "accentHex": "#D96B16",
    "rangeLabel": "TED-001 a TED-005"
  },
  {
    "lote": 2,
    "title": "Neurociência da Emoção e Meditação",
    "subtitle": "Plasticidade cerebral, regulação emocional, movimento físico e gratidão ativa",
    "accentHex": "#0F766E",
    "rangeLabel": "TED-006 a TED-010"
  },
  {
    "lote": 3,
    "title": "Paradoxos da Escolha e Economia da Felicidade",
    "subtitle": "Vieses de decisão, experiência vs. memória, consumo consciente e Planeta Feliz",
    "accentHex": "#2563EB",
    "rangeLabel": "TED-011 a TED-015"
  },
  {
    "lote": 4,
    "title": "Resiliência e Agilidade Emocional",
    "subtitle": "Coragem emocional, estresse como aliado social, primeiros socorros psicológicos e medo",
    "accentHex": "#E11D48",
    "rangeLabel": "TED-016 a TED-020"
  },
  {
    "lote": 5,
    "title": "Altruísmo, Bondade e Conexão Humana",
    "subtitle": "Gasto pró-social, impacto visível da ajuda, doadores vs. tomadores, empatia e compaixão",
    "accentHex": "#7C3AED",
    "rangeLabel": "TED-021 a TED-025"
  },
  {
    "lote": 6,
    "title": "Hábitos Atômicos e Otimização Pessoal",
    "subtitle": "Garra (Grit), procrastinação, desafios de 30 dias, Tiny Habits e decisões marginais",
    "accentHex": "#B45309",
    "rangeLabel": "TED-026 a TED-030"
  },
  {
    "lote": 7,
    "title": "O Poder da Criatividade e do Brincar",
    "subtitle": "Criatividade na escola, gênio criativo, neurobiologia do brincar e experimentação lúdica",
    "accentHex": "#DB2777",
    "rangeLabel": "TED-031 a TED-035"
  },
  {
    "lote": 8,
    "title": "Natureza, Silêncio e Saúde Mental",
    "subtitle": "Quietude, admiração (awe), contemplação, escuta consciente e sabedoria das florestas",
    "accentHex": "#059669",
    "rangeLabel": "TED-036 a TED-040"
  },
  {
    "lote": 9,
    "title": "Futuro do Trabalho, Propósito e Liderança",
    "subtitle": "Círculo Dourado, autonomia intrínseca, capital social, vantagem da felicidade e propósito",
    "accentHex": "#4F46E5",
    "rangeLabel": "TED-041 a TED-045"
  }
];

export const TED_PERMA_CATALOG: TedPermaTalk[] = [
  {
    "id": "ted-001",
    "code": "TED-001",
    "order": 1,
    "lote": 1,
    "titlePt": "A nova era da psicologia positiva",
    "titleOriginal": "The new era of positive psychology",
    "speaker": "Martin Seligman",
    "year": 2004,
    "slug": "martin_seligman_the_new_era_of_positive_psychology",
    "directUrl": "https://www.ted.com/talks/martin_seligman_the_new_era_of_positive_psychology",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/martin_seligman_the_new_era_of_positive_psychology",
    "transcriptUrl": "https://www.ted.com/talks/martin_seligman_the_new_era_of_positive_psychology/transcript?language=pt-br",
    "thesis": "Martin Seligman, o fundador da Psicologia Positiva, argumenta que a psicologia passou 60 anos focada apenas na doença (patologia) e negligenciou o florescimento. Ele propõe três caminhos distintos para a felicidade: a Vida Agradável (emoções positivas), a Vida Engajada (Flow/trabalho/parentalidade) e a Vida Significativa (servir a algo maior), demonstrando que as duas últimas contribuem muito mais para a satisfação duradoura do que o mero prazer.",
    "insights": [
      "A psicologia não deve ser apenas o estudo da fraqueza e do dano, mas também o estudo da força e da virtude.",
      "A busca exclusiva pelo prazer (Vida Agradável) tem pouca correlação com a satisfação de vida a longo prazo.",
      "O uso das \"Forças de Assinatura\" (Signature Strengths) é o caminho para o Engajamento (Flow)."
    ],
    "quotePt": "A psicologia deveria ser tão preocupada com a força quanto é com a fraqueza. Deveria ser tão interessada em construir as melhores coisas da vida quanto em reparar as piores. Deveria ser tão interessada em tornar a vida das pessoas normais gratificante e, com o gênio, nutrir o alto talento.",
    "permaPillars": [
      "E",
      "M"
    ],
    "permaLabel": "Significado (Meaning) e Engajamento (Engagement).",
    "permaJustification": "Seligman explicita que o prazer (P) é a forma mais fraca de felicidade, enquanto colocar suas forças a serviço de algo maior (M) e entrar em fluxo (E) são os pilares robustos.",
    "fibDomain": "Bem-estar Psicológico.",
    "fibJustification": "Foca na reestruturação da mente e na satisfação com a vida além das condições materiais.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Promoção direta da saúde mental preventiva e florescimento.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/b828228e-d858-4937-ac69-fa1480e41dd5/MartinSeligman_2004-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/b828228e-d858-4937-ac69-fa1480e41dd5/MartinSeligman_2004-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-002",
    "code": "TED-002",
    "order": 2,
    "lote": 1,
    "titlePt": "Flow, o segredo da felicidade",
    "titleOriginal": "Flow, the secret to happiness",
    "speaker": "Mihaly Csikszentmihalyi",
    "year": 2004,
    "slug": "mihaly_csikszentmihalyi_flow_the_secret_to_happiness",
    "directUrl": "https://www.ted.com/talks/mihaly_csikszentmihalyi_flow_the_secret_to_happiness",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/mihaly_csikszentmihalyi_flow_the_secret_to_happiness",
    "transcriptUrl": "https://www.ted.com/talks/mihaly_csikszentmihalyi_flow_the_secret_to_happiness/transcript?language=pt-br",
    "thesis": "Csikszentmihalyi investiga o que faz a vida valer a pena ao estudar criativos e profissionais de alto desempenho. Ele descobre o estado de \"Flow\" (Fluxo), um estado de concentração absoluta onde a existência temporal é suspensa, o ego desaparece e a ação se funde com a consciência. O Flow ocorre no equilíbrio exato entre o nível de desafio e o nível de habilidade do indivíduo.",
    "insights": [
      "O dinheiro não compra felicidade acima de um nível básico de segurança; a falta dele traz miséria, mas o excesso não garante bem-estar.",
      "O sistema nervoso humano não consegue processar mais de 110 bits de informação por segundo; no Flow, toda essa capacidade é usada na tarefa, fazendo o \"eu\" desaparecer.",
      "Apatia é o oposto do Flow (baixo desafio, baixa habilidade)."
    ],
    "quotePt": "Você está num estado de êxtase a tal ponto que sente que quase não existe. Eu experienciei isso várias vezes. Minha mão parece não pertencer a mim, e eu não tenho nada a ver com o que está acontecendo. Eu apenas sento lá e assisto em um estado de admiração. E a música simplesmente flui.",
    "permaPillars": [
      "E"
    ],
    "permaLabel": "Engajamento (Engagement).",
    "permaJustification": "Esta palestra é a definição canônica do \"E\" do modelo PERMA.",
    "fibDomain": "Uso do Tempo.",
    "fibJustification": "O Flow trata da qualidade da experiência vivida no tempo (trabalho, lazer, criatividade) e como transformar tempo passivo em tempo ótimo.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Aplica-se diretamente à qualidade do ambiente de trabalho e à satisfação produtiva.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/ec28788873dd3e152461bc6c5c35d3694ab69023_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/ec28788873dd3e152461bc6c5c35d3694ab69023_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-003",
    "code": "TED-003",
    "order": 3,
    "lote": 1,
    "titlePt": "Do que é feita uma vida boa? Lições do mais longo estudo sobre felicidade",
    "titleOriginal": "What makes a good life? Lessons from the longest study on happiness",
    "speaker": "Robert Waldinger",
    "year": 2015,
    "slug": "robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness",
    "directUrl": "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness",
    "transcriptUrl": "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness/transcript?language=pt-br",
    "thesis": "Como diretor do Estudo de Harvard sobre Desenvolvimento Adulto (que acompanha vidas há mais de 75 anos), Waldinger revela a conclusão empírica definitiva: bons relacionamentos nos mantêm mais felizes e saudáveis. Não é a fama, o dinheiro ou o trabalho duro. A solidão mata tanto quanto o tabagismo ou o alcoolismo, e a qualidade das relações (não a quantidade) é o que protege o cérebro e o corpo.",
    "insights": [
      "Conexões sociais são benéficas; a solidão é tóxica.",
      "Viver em meio a conflitos é ruim para a saúde; relacionamentos calorosos são protetores.",
      "Bons relacionamentos protegem não apenas o corpo, mas o cérebro (memória)."
    ],
    "quotePt": "A mensagem mais clara que tiramos deste estudo de 75 anos é esta: Bons relacionamentos nos mantêm mais felizes e saudáveis. Ponto final.",
    "permaPillars": [
      "R"
    ],
    "permaLabel": "Relacionamentos (Relationships).",
    "permaJustification": "Validação científica longitudinal absoluta de que \"R\" é o preditor mais forte de bem-estar.",
    "fibDomain": "Vitalidade Comunitária.",
    "fibJustification": "Foca na força dos laços sociais, suporte familiar e interação comunitária.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar (fator preventivo de doenças crônicas).",
    "odsNumbers": [
      3
    ],
    "odsJustification": "O estudo conecta diretamente o isolamento social à deterioração da saúde física.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/1dc3550a-4ff0-44cf-9be6-2aa6ef9c43dd/RobertWaldinger_2015X-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/1dc3550a-4ff0-44cf-9be6-2aa6ef9c43dd/RobertWaldinger_2015X-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-004",
    "code": "TED-004",
    "order": 4,
    "lote": 1,
    "titlePt": "A surpreendente ciência da felicidade",
    "titleOriginal": "The surprising science of happiness",
    "speaker": "Dan Gilbert",
    "year": 2004,
    "slug": "dan_gilbert_the_surprising_science_of_happiness",
    "directUrl": "https://www.ted.com/talks/dan_gilbert_the_surprising_science_of_happiness",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/dan_gilbert_the_surprising_science_of_happiness",
    "transcriptUrl": "https://www.ted.com/talks/dan_gilbert_the_surprising_science_of_happiness/transcript?language=pt-br",
    "thesis": "Dan Gilbert desafia a crença de que precisamos conseguir o que queremos para sermos felizes. Ele apresenta o conceito de \"Felicidade Sintética\" — a capacidade do nosso \"simulador de experiências\" (córtex pré-frontal) de criar felicidade real mesmo quando não obtemos o resultado desejado. Ele prova que a felicidade sintética é neurobiologicamente tão real quanto a felicidade natural (conseguir o que se quer).",
    "insights": [
      "O viés de impacto nos faz superestimar a duração e intensidade de sofrimentos futuros.",
      "A liberdade de escolha (e a capacidade de mudar de ideia) é inimiga da felicidade sintética; estar \"preso\" a uma decisão muitas vezes nos faz amá-la mais.",
      "O sistema imunológico psicológico funciona melhor quando não temos opção de escapar."
    ],
    "quotePt": "Nós sintetizamos felicidade, mas achamos que a felicidade é uma coisa a ser encontrada. [...] A felicidade natural é o que sentimos quando conseguimos o que queremos. A felicidade sintética é o que fazemos quando não conseguimos o que queremos. E na nossa sociedade, temos uma forte crença de que a felicidade sintética é de um tipo inferior.",
    "permaPillars": [
      "P"
    ],
    "permaLabel": "Emoções Positivas (Positive Emotions) e Resiliência.",
    "permaJustification": "Trata da regulação cognitiva da emoção e da capacidade de gerar afeto positivo internamente.",
    "fibDomain": "Bem-estar Psicológico.",
    "fibJustification": "Explora os mecanismos internos de contentamento e satisfação, independentes de fatores materiais (Padrão de Vida).",
    "odsLabel": "ODS 12 - Consumo e Produção Responsáveis.",
    "odsNumbers": [
      12
    ],
    "odsJustification": "(Interpretação transversal) Ao entender que a felicidade não depende de adquirir coisas (felicidade natural), reduz-se o impulso consumista.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/016a827cc0757092a0439ab2a63feca8655b6c29_1600x1200.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/016a827cc0757092a0439ab2a63feca8655b6c29_1600x1200.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-005",
    "code": "TED-005",
    "order": 5,
    "lote": 1,
    "titlePt": "O poder da vulnerabilidade",
    "titleOriginal": "The power of vulnerability",
    "speaker": "Brené Brown",
    "year": 2010,
    "slug": "brene_brown_the_power_of_vulnerability",
    "directUrl": "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/brene_brown_the_power_of_vulnerability",
    "transcriptUrl": "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability/transcript?language=pt-br",
    "thesis": "Brené Brown apresenta sua pesquisa qualitativa sobre conexão humana. Ela descobriu que a diferença entre pessoas que têm um forte senso de amor e pertencimento e aquelas que lutam por isso é a crença de que são dignas de amor (worthiness). A chave para essa conexão é a vulnerabilidade — a coragem de ser imperfeito e deixar-se ver verdadeiramente. Entorpecer a vulnerabilidade (medo/vergonha) entorpece também a alegria e a gratidão.",
    "insights": [
      "Conexão é o propósito da neurobiologia humana; é por isso que estamos aqui.",
      "Você não pode entorpecer seletivamente as emoções; se entorpece o medo, entorpece a alegria.",
      "Pessoas \"Plenas\" (Wholehearted) abraçam a vulnerabilidade como necessária, não como fraqueza."
    ],
    "quotePt": "Vulnerabilidade não é fraqueza. [...] É o berço da alegria, da criatividade, do pertencimento, do amor. [...] Para me deixar ver, profundamente vista, vulneravelmente vista; amar com todo o meu coração, mesmo que não haja garantia.",
    "permaPillars": [
      "R",
      "M"
    ],
    "permaLabel": "Relacionamentos (Relationships) e Significado (Meaning).",
    "permaJustification": "A vulnerabilidade é apresentada como o pré-requisito para relacionamentos autênticos e senso de valor próprio.",
    "fibDomain": "Bem-estar Psicológico e Vitalidade Comunitária.",
    "fibJustification": "Trata da saúde emocional (vergonha vs. coragem) e da capacidade de conectar-se com a comunidade.",
    "odsLabel": "ODS 5 - Igualdade de Gênero e ODS 10 - Redução das Desigualdades (Transversal).",
    "odsNumbers": [
      5,
      10
    ],
    "odsJustification": "O trabalho de Brown é fundamental para a inclusão, empatia e redução do estigma social, bases para sociedades igualitárias. Mapeamento do Ecossistema TED: Lote 2 - Neurociência da Emoção e Meditação Este lote é crucial para o repositório, pois fornece as bases biológicas (Hardware/Cérebro) e as técnicas de treinamento mental (Software/Mente) necessárias para a regulação emocional e a construção de vitalidade.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/9595cdc1-fd8e-4aa1-863a-2c6641ae3cbb/BreneBrown_2010X-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/9595cdc1-fd8e-4aa1-863a-2c6641ae3cbb/BreneBrown_2010X-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-006",
    "code": "TED-006",
    "order": 6,
    "lote": 2,
    "titlePt": "O meu derrame de perspicácia",
    "titleOriginal": "My stroke of insight",
    "speaker": "Jill Bolte Taylor",
    "year": 2008,
    "slug": "jill_bolte_taylor_my_stroke_of_insight",
    "directUrl": "https://www.ted.com/talks/jill_bolte_taylor_my_stroke_of_insight",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/jill_bolte_taylor_my_stroke_of_insight",
    "transcriptUrl": "https://www.ted.com/talks/jill_bolte_taylor_my_stroke_of_insight/transcript?language=pt-br",
    "thesis": "A neuroanatomista Jill Bolte Taylor narra sua experiência em primeira pessoa ao sofrer um grave derrame (AVC) no hemisfério esquerdo do cérebro. Ao perder as funções de linguagem, linearidade e ego (responsabilidades do hemisfério esquerdo), ela acessa a consciência pura do hemisfério direito: um estado de \"Nirvana\", conexão energética total e paz profunda. A palestra é uma prova neurobiológica da nossa capacidade de escolher entre a ansiedade da separação e a paz da conexão.",
    "insights": [
      "O hemisfério direito processa o momento presente e a conexão energética (\"somos todos um\").",
      "O hemisfério esquerdo processa o passado/futuro, a linguagem e a separação (\"eu sou\").",
      "Temos a capacidade cognitiva de \"escolher\" qual circuito neural queremos ativar: a paz do lado direito ou o planejamento do esquerdo."
    ],
    "quotePt": "Eu olhei para o meu braço e percebi que não conseguia mais definir os limites do meu corpo. Eu não conseguia definir onde eu começava e onde eu terminava. Porque os átomos e as moléculas do meu braço se misturaram com os átomos e moléculas da parede. E tudo o que eu conseguia detectar era essa energia. Energia.",
    "permaPillars": [
      "M",
      "V"
    ],
    "permaLabel": "Significado (Meaning) e Vitalidade (Vitality).",
    "permaJustification": "Aborda a conexão espiritual profunda (M) através de uma experiência de saúde crítica (V).",
    "fibDomain": "Bem-estar Psicológico.",
    "fibJustification": "Trata da essência da consciência, paz mental e espiritualidade secular.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Conscientização sobre saúde cerebral (AVC) e recuperação mental.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/eefe30d20338d800bdc70a09dc0f6007e7355a74_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/eefe30d20338d800bdc70a09dc0f6007e7355a74_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-007",
    "code": "TED-007",
    "order": 7,
    "lote": 2,
    "titlePt": "Os hábitos da felicidade",
    "titleOriginal": "The habits of happiness",
    "speaker": "Matthieu Ricard",
    "year": 2004,
    "slug": "matthieu_ricard_the_habits_of_happiness",
    "directUrl": "https://www.ted.com/talks/matthieu_ricard_the_habits_of_happiness",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/matthieu_ricard_the_habits_of_happiness",
    "transcriptUrl": "https://www.ted.com/talks/matthieu_ricard_the_habits_of_happiness/transcript?language=pt-br",
    "thesis": "Matthieu Ricard, monge budista e geneticista (frequentemente chamado de \"o homem mais feliz do mundo\" devido a estudos de neuroimagem), argumenta que a felicidade não é uma sucessão de experiências prazerosas, mas uma \"maneira de ser\". Ele apresenta a felicidade como uma habilidade que pode ser treinada, tal como o xadrez ou o piano, através da neuroplasticidade e da meditação (treinamento da mente).",
    "insights": [
      "Prazer se esgota com o uso; Felicidade (Sukha) é um estado profundo de florescimento que perdura.",
      "Podemos mudar a estrutura do cérebro treinando qualidades como benevolência e atenção plena.",
      "A mente é a tradutora da realidade; mudar a mente muda a experiência do mundo."
    ],
    "quotePt": "Nós gastamos tanta energia tentando consertar o mundo exterior... Se transformarmos nossa maneira de perceber as coisas, transformamos a qualidade de nossas vidas. E essa mudança é possível. É o treinamento da mente.",
    "permaPillars": [
      "P",
      "M"
    ],
    "permaLabel": "Emoções Positivas (Positive Emotions) e Significado (Meaning).",
    "permaJustification": "Foca no cultivo deliberado de estados mentais positivos (compaixão/serenidade).",
    "fibDomain": "Bem-estar Psicológico e Cultura.",
    "fibJustification": "Une a preservação de valores culturais (Budismo) com a ciência moderna do bem-estar.",
    "odsLabel": "ODS 16 - Paz, Justiça e Instituições Eficazes.",
    "odsNumbers": [
      16
    ],
    "odsJustification": "A promoção da paz interior é vista como pré-requisito para a paz social e global.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/e819fff6-a202-484a-a2ab-65c8f736fa3e/MatthieuRicard_2004-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/e819fff6-a202-484a-a2ab-65c8f736fa3e/MatthieuRicard_2004-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-008",
    "code": "TED-008",
    "order": 8,
    "lote": 2,
    "titlePt": "Você não é refém das suas emoções",
    "titleOriginal": "You aren't at the mercy of your emotions",
    "speaker": "Lisa Feldman Barrett",
    "year": 2017,
    "slug": "lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions_your_brain_creates_them",
    "directUrl": "https://www.ted.com/talks/lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions_your_brain_creates_them",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions_your_brain_creates_them",
    "transcriptUrl": "https://www.ted.com/talks/lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions_your_brain_creates_them/transcript?language=pt-br",
    "thesis": "Barrett apresenta a revolucionária \"Teoria da Emoção Construída\". Ela desafia a visão clássica de que as emoções são reações inatas que acontecem conosco. Em vez disso, o cérebro constrói emoções em tempo real, usando experiências passadas para prever e dar significado às sensações corporais. Isso implica que temos muito mais controle (e responsabilidade) sobre nossa vida emocional do que pensávamos.",
    "insights": [
      "Emoções são palpites (previsões) que o cérebro constrói no momento.",
      "\"Granularidade Emocional\" (ter palavras precisas para sentimentos) ajuda o cérebro a construir emoções mais gerenciáveis.",
      "Você é o arquiteto da sua experiência; mudar seus conceitos hoje muda suas emoções amanhã."
    ],
    "quotePt": "Emoções não são embutidas no seu cérebro ao nascer. Elas são apenas construídas. [...] Você tem mais controle sobre suas emoções do que imagina. Não estou dizendo que você pode estalar os dedos e mudar como se sente... mas seu cérebro está programado para que, se você mudar os ingredientes que usa para fazer emoções, você possa transformar sua vida emocional.",
    "permaPillars": [
      "P",
      "A"
    ],
    "permaLabel": "Emoções Positivas (Regulação) e Realização (Accomplishment).",
    "permaJustification": "Ensina a competência de regulação emocional, fundamental para construir uma vida positiva.",
    "fibDomain": "Educação e Bem-estar Psicológico.",
    "fibJustification": "Aumenta a literacia emocional (educação) para melhorar a saúde mental.",
    "odsLabel": "ODS 4 - Educação de Qualidade.",
    "odsNumbers": [
      4
    ],
    "odsJustification": "Desenvolvimento de competências socioemocionais (Soft Skills) essenciais para o século XXI.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/87f61518-d11e-439e-b802-0477e7ceaea1/LisaFeldmanBarrett_2017S-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/87f61518-d11e-439e-b802-0477e7ceaea1/LisaFeldmanBarrett_2017S-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-009",
    "code": "TED-009",
    "order": 9,
    "lote": 2,
    "titlePt": "Os benefícios do exercício para o cérebro",
    "titleOriginal": "The brain-changing benefits of exercise",
    "speaker": "Wendy Suzuki",
    "year": 2017,
    "slug": "wendy_suzuki_the_brain_changing_benefits_of_exercise",
    "directUrl": "https://www.ted.com/talks/wendy_suzuki_the_brain_changing_benefits_of_exercise",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/wendy_suzuki_the_brain_changing_benefits_of_exercise",
    "transcriptUrl": "https://www.ted.com/talks/wendy_suzuki_the_brain_changing_benefits_of_exercise/transcript?language=pt-br",
    "thesis": "A neurocientista Wendy Suzuki explica como o exercício físico é a atitude mais transformadora que você pode tomar pelo seu cérebro hoje. Ela detalha os mecanismos biológicos: o exercício promove a liberação imediata de neurotransmissores (dopamina, serotonina) e, a longo prazo, estimula a neurogênese (nascimento de novas células) no hipocampo, protegendo o cérebro contra doenças neurodegenerativas e depressão.",
    "insights": [
      "Exercício tem efeitos imediatos no humor e foco.",
      "Aumenta o volume do hipocampo (memória) e do córtex pré-frontal (atenção).",
      "Funciona como um \"super plano de aposentadoria\" para o cérebro, fortalecendo-o contra Alzheimer."
    ],
    "quotePt": "O exercício é a coisa mais transformadora que você pode fazer pelo seu cérebro hoje. [...] Não é apenas sobre ter um corpo perfeito ou 'tanquinho'. É sobre a biologia do que acontece no seu cérebro que faz do exercício uma ferramenta tão poderosa.",
    "permaPillars": [
      "V"
    ],
    "permaLabel": "Vitalidade (Vitality).",
    "permaJustification": "Define cientificamente o \"V\" do modelo PERMA+V (saúde física impulsionando a mental).",
    "fibDomain": "Saúde.",
    "fibJustification": "Foca na prevenção de doenças e promoção de saúde física e mental integradas.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Promoção direta de estilos de vida saudáveis e prevenção de doenças não transmissíveis.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/5063f9ae-75ed-4c66-a1aa-38956ba57591/WendySuzuki_2017W-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/5063f9ae-75ed-4c66-a1aa-38956ba57591/WendySuzuki_2017W-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-010",
    "code": "TED-010",
    "order": 10,
    "lote": 2,
    "titlePt": "Quer ser feliz? Seja grato",
    "titleOriginal": "Want to be happy? Be grateful",
    "speaker": "David Steindl-Rast",
    "year": 2013,
    "slug": "david_steindl_rast_want_to_be_happy_be_grateful",
    "directUrl": "https://www.ted.com/talks/david_steindl_rast_want_to_be_happy_be_grateful",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/david_steindl_rast_want_to_be_happy_be_grateful",
    "transcriptUrl": "https://www.ted.com/talks/david_steindl_rast_want_to_be_happy_be_grateful/transcript?language=pt-br",
    "thesis": "O monge e estudioso David Steindl-Rast propõe uma inversão lógica: não é a felicidade que nos torna gratos, é a gratidão que nos torna felizes. Ele define gratidão não apenas como um sentimento, mas como uma prática de reconhecer que cada momento é um \"presente\" (gift) gratuito. Ele oferece um método simples: \"Pare. Olhe. Siga.\" (Stop. Look. Go.) para cultivar essa consciência e reconectar-se com a vida.",
    "insights": [
      "A oportunidade é o presente dentro de cada presente.",
      "A gratidão constrói resiliência; não podemos ser gratos pela violência, mas sim pela oportunidade de responder a ela com coragem.",
      "Uma sociedade grata é uma sociedade que consome menos e compartilha mais (suficiência)."
    ],
    "quotePt": "Não é a felicidade que nos torna gratos. É a gratidão que nos torna felizes. Se você acha que é a felicidade que te faz grato, pense novamente. É a gratidão que nos faz felizes.",
    "permaPillars": [
      "P",
      "M"
    ],
    "permaLabel": "Emoções Positivas e Significado.",
    "permaJustification": "A gratidão é a \"rainha\" das emoções positivas na literatura científica, mas aqui é apresentada também como uma postura de vida (Meaning).",
    "fibDomain": "Bem-estar Psicológico e Vitalidade Comunitária.",
    "fibJustification": "A gratidão promove contentamento individual e generosidade social.",
    "odsLabel": "ODS 12 - Consumo e Produção Responsáveis.",
    "odsNumbers": [
      12
    ],
    "odsJustification": "Steindl-Rast argumenta explicitamente que a gratidão leva a um senso de \"suficiência\", combatendo o consumismo desenfreado e promovendo a partilha. Mapeamento do Ecossistema TED: Lote 3 - Paradoxos da Escolha e Economia da Felicidade Este lote é fundamental para desconstruir a suposição ocidental de que \"mais é melhor\" e para introduzir a Economia Comportamental como uma ferramenta crítica para entender como tomamos decisões que afetam nosso bem-estar.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/02722e8404d9e8dd2ec003b249db0ce3d05bda19_1600x1200.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/02722e8404d9e8dd2ec003b249db0ce3d05bda19_1600x1200.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-011",
    "code": "TED-011",
    "order": 11,
    "lote": 3,
    "titlePt": "O paradoxo da escolha",
    "titleOriginal": "The paradox of choice",
    "speaker": "Barry Schwartz",
    "year": 2005,
    "slug": "barry_schwartz_the_paradox_of_choice",
    "directUrl": "https://www.ted.com/talks/barry_schwartz_the_paradox_of_choice",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/barry_schwartz_the_paradox_of_choice",
    "transcriptUrl": "https://www.ted.com/talks/barry_schwartz_the_paradox_of_choice/transcript?language=pt-br",
    "thesis": "O psicólogo Barry Schwartz ataca o dogma oficial das sociedades industriais ocidentais: a crença de que maximizar a liberdade (através da maximização da escolha) maximiza o bem-estar. Ele demonstra que o excesso de opções produz paralisia em vez de libertação, e insatisfação em vez de alegria, devido ao aumento das expectativas, ao custo de oportunidade e à auto-culpa.",
    "insights": [
      "A paralisia da análise: muitas opções nos fazem adiar ou evitar decisões.",
      "O segredo da felicidade é ter baixas expectativas (ou expectativas realistas).",
      "\"Maximizadores\" (que buscam o melhor absoluto) são mais infelizes que \"Satisfatores\" (que buscam o bom o suficiente)."
    ],
    "quotePt": "Tudo era melhor quando tudo era pior. [...] A razão é que quando você tem 200 tipos de molho de salada para escolher, se você comprar um que não é perfeito, a culpa é sua. Quando havia apenas um tipo e você não gostava, a culpa era do mundo. A escalada de expectativas trazida pela escolha excessiva é a inimiga da satisfação.",
    "permaPillars": [
      "P"
    ],
    "permaLabel": "Emoções Positivas.",
    "permaJustification": "Explica os mecanismos que drenam as emoções positivas (arrependimento e culpa) em sociedades de consumo.",
    "fibDomain": "Bem-estar Psicológico e Padrão de Vida.",
    "fibJustification": "Questiona a relação linear entre riqueza material (opções de consumo) e saúde mental.",
    "odsLabel": "ODS 12 - Consumo e Produção Responsáveis.",
    "odsNumbers": [
      12
    ],
    "odsJustification": "Argumento psicológico central para a redução do consumismo excessivo.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/3b8c98a8-018c-44ed-ab82-821e6789b31b/BarrySchwartz_2005G-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/3b8c98a8-018c-44ed-ab82-821e6789b31b/BarrySchwartz_2005G-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-012",
    "code": "TED-012",
    "order": 12,
    "lote": 3,
    "titlePt": "O enigma da experiência versus memória",
    "titleOriginal": "The riddle of experience vs. memory",
    "speaker": "Daniel Kahneman",
    "year": 2010,
    "slug": "daniel_kahneman_the_riddle_of_experience_vs_memory",
    "directUrl": "https://www.ted.com/talks/daniel_kahneman_the_riddle_of_experience_vs_memory",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/daniel_kahneman_the_riddle_of_experience_vs_memory",
    "transcriptUrl": "https://www.ted.com/talks/daniel_kahneman_the_riddle_of_experience_vs_memory/transcript?language=pt-br",
    "thesis": "O Nobel Daniel Kahneman distingue dois \"eus\" dentro de cada pessoa: o \"Eu que Experimenta\" (que vive o momento presente) e o \"Eu que Lembra\" (que mantém a história da nossa vida). Ele prova que o que faz o Eu que Experimenta feliz (prazer sensorial, clima, conforto) é diferente do que satisfaz o Eu que Lembra (conquistas, significado, mudanças). A confusão entre felicidade (no momento) e satisfação com a vida (reflexão) distorce as políticas públicas e decisões pessoais.",
    "insights": [
      "O \"Eu que Experimenta\" vive o presente sensorial, enquanto o \"Eu que Lembra\" conta a história e toma nossas decisões futuras.",
      "A regra do \"Pico-Fim\" (Peak-End Rule): o final de uma experiência determina como a lembramos, ignorando a duração total.",
      "Dinheiro compra felicidade para o Eu que Experimenta apenas até certo ponto (aprox. $60k/ano nos EUA), mas a correlação com a satisfação do Eu que Lembra não satura."
    ],
    "quotePt": "Nós não escolhemos entre experiências, nós escolhemos entre memórias de experiências. Na verdade, nós nem pensamos no nosso futuro como experiências; nós pensamos no nosso futuro como memórias antecipadas.",
    "permaPillars": [
      "P",
      "M",
      "A"
    ],
    "permaLabel": "Emoções Positivas (Experiência) vs. Significado/Realização (Memória).",
    "permaJustification": "Estabelece a distinção crucial entre Hedonia (Eu Experimentador) e Eudaimonia (Eu Recordador).",
    "fibDomain": "Bem-estar Psicológico.",
    "fibJustification": "Refina a métrica de \"felicidade\", exigindo que governos meçam tanto o afeto diário quanto a satisfação geral.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Informa políticas econômicas sobre o que realmente gera satisfação de vida além do PIB.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/cedfa6cd9d9b0c01b013c3bb4395f57625d5ce69_1600x1200.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/cedfa6cd9d9b0c01b013c3bb4395f57625d5ce69_1600x1200.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-013",
    "code": "TED-013",
    "order": 13,
    "lote": 3,
    "titlePt": "Temos controle sobre nossas próprias decisões?",
    "titleOriginal": "Are we in control of our own decisions?",
    "speaker": "Dan Ariely",
    "year": 2008,
    "slug": "dan_ariely_are_we_in_control_of_our_own_decisions",
    "directUrl": "https://www.ted.com/talks/dan_ariely_are_we_in_control_of_our_own_decisions",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/dan_ariely_are_we_in_control_of_our_own_decisions",
    "transcriptUrl": "https://www.ted.com/talks/dan_ariely_are_we_in_control_of_our_own_decisions/transcript?language=pt-br",
    "thesis": "O economista comportamental Dan Ariely usa ilusões visuais como metáfora para ilustrar \"ilusões cognitivas\". Ele demonstra que nossas decisões — desde doação de órgãos até assinaturas de revistas e escolhas amorosas — não são racionais, mas fortemente influenciadas pelo design do ambiente (\"Arquitetura de Escolha\") e por opções padrão (defaults). Isso prova que não somos os mestres da nossa própria agência como gostamos de acreditar.",
    "insights": [
      "O poder do \"padrão\" (default): países com doação de órgãos presumida têm taxas de adesão próximas a 100%; os outros, próximas a 0%.",
      "Relatividade: nós não sabemos o que queremos a menos que vejamos em contexto.",
      "Entender nossas limitações cognitivas é o primeiro passo para desenhar um mundo melhor."
    ],
    "quotePt": "Nós acordamos de manhã e sentimos que tomamos decisões. [...] Mas o que esses resultados mostram é que muitas dessas decisões não residem dentro de nós. Elas residem em quem desenhou o formulário. [...] Se temos ilusões visuais, não teríamos também ilusões cognitivas?",
    "permaPillars": [
      "E"
    ],
    "permaLabel": "Engajamento (Agência e Tomada de Decisão).",
    "permaJustification": "Revela as barreiras para escolhas autênticas de bem-estar.",
    "fibDomain": "Boa Governança.",
    "fibJustification": "Essencial para políticas públicas (Nudge Theory); como governos podem estruturar escolhas para promover o bem-estar coletivo.",
    "odsLabel": "ODS 12 - Consumo e Produção Responsáveis.",
    "odsNumbers": [
      12
    ],
    "odsJustification": "Explica como o marketing manipula decisões de consumo irracionais.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/bc922644-09d4-47e6-b6e1-c0afb84d050c/DanAriely_2008P-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/bc922644-09d4-47e6-b6e1-c0afb84d050c/DanAriely_2008P-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-014",
    "code": "TED-014",
    "order": 14,
    "lote": 3,
    "titlePt": "O Índice do Planeta Feliz",
    "titleOriginal": "The Happy Planet Index",
    "speaker": "Nic Marks",
    "year": 2010,
    "slug": "nic_marks_the_happy_planet_index",
    "directUrl": "https://www.ted.com/talks/nic_marks_the_happy_planet_index",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/nic_marks_the_happy_planet_index",
    "transcriptUrl": "https://www.ted.com/talks/nic_marks_the_happy_planet_index/transcript?language=pt-br",
    "thesis": "O estatístico Nic Marks questiona por que medimos o sucesso de uma nação pela sua produtividade (PIB) e não pelo bem-estar de seu povo e do planeta. Ele introduz o \"Happy Planet Index\" (HPI), uma métrica de eficiência que calcula quanto bem-estar humano um país gera por unidade de recurso ambiental consumido. Ele apresenta a Costa Rica como líder mundial (alta felicidade, alta longevidade, baixa pegada ecológica).",
    "insights": [
      "O PIB foi criado para medir a produção de guerra, não o bem-estar.",
      "A \"Eficiência da Felicidade\": Bem-estar x Expectativa de Vida / Pegada Ecológica.",
      "5 Ações para o Bem-estar (baseadas em evidências): Conectar, Ser Ativo, Prestar Atenção, Aprender, Doar."
    ],
    "quotePt": "Acredito que paramos de sonhar. [...] O Happy Planet Index é sobre criar uma bússola para as nações, mostrando que podemos ter uma boa vida sem que isso custe a Terra. [...] O PIB mede tudo, exceto o que faz a vida valer a pena.\" (Citando R. Kennedy).",
    "permaPillars": [
      "M",
      "V"
    ],
    "permaLabel": "Significado (Meaning) e Vitalidade.",
    "permaJustification": "Conecta o propósito humano à sustentabilidade planetária.",
    "fibDomain": "Diversidade Ecológica e Padrão de Vida.",
    "fibJustification": "Esta é a tradução direta da filosofia FIB para uma métrica global comparável.",
    "odsLabel": "ODS 13 - Ação Contra a Mudança Global do Clima.",
    "odsNumbers": [
      13
    ],
    "odsJustification": "Propõe um modelo econômico de baixo carbono focado no bem-estar.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/fa8a7f75-7984-4c26-9972-64fd6d432029/NicMarks_2010G-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/fa8a7f75-7984-4c26-9972-64fd6d432029/NicMarks_2010G-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-015",
    "code": "TED-015",
    "order": 15,
    "lote": 3,
    "titlePt": "Menos coisas, mais felicidade",
    "titleOriginal": "Less stuff, more happiness",
    "speaker": "Graham Hill",
    "year": 2011,
    "slug": "graham_hill_less_stuff_more_happiness",
    "directUrl": "https://www.ted.com/talks/graham_hill_less_stuff_more_happiness",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/graham_hill_less_stuff_more_happiness",
    "transcriptUrl": "https://www.ted.com/talks/graham_hill_less_stuff_more_happiness/transcript?language=pt-br",
    "thesis": "Graham Hill, fundador do TreeHugger, defende o \"Minimalismo de Vida\" (Life Editing). Ele argumenta que o excesso de bens materiais não apenas ocupa espaço físico, mas ocupa espaço mental, gerando estresse e dívidas. Ele propõe três regras para editar a vida: eliminar impiedosamente, pensar pequeno (eficiência espacial) e multifuncionalidade. Menos coisas liberam recursos para mais experiências.",
    "insights": [
      "O espaço médio das casas americanas triplicou em 50 anos, mas a felicidade estagnou.",
      "O consumo excessivo leva a dívidas e pegada ecológica insustentável.",
      "\"Editar\" a vida cria espaço para o que realmente importa."
    ],
    "quotePt": "Tenho a sugerir que menos coisas e menos espaço vão resultar em uma pegada menor. É uma ótima maneira de economizar dinheiro. E vai te dar um pouco mais de facilidade na sua vida. [...] Eu aposto que a maioria de nós seria mais feliz com menos coisas e mais liberdade.",
    "permaPillars": [
      "P",
      "E"
    ],
    "permaLabel": "Engajamento (Foco) e Emoções Positivas (Liberdade).",
    "permaJustification": "Reduzir a carga cognitiva do materialismo para focar em experiências.",
    "fibDomain": "Padrão de Vida e Uso do Tempo.",
    "fibJustification": "Redefine \"padrão de vida\" não como acumulação, mas como eficiência e liberdade.",
    "odsLabel": "ODS 12 - Consumo e Produção Responsáveis.",
    "odsNumbers": [
      12
    ],
    "odsJustification": "Promoção de estilos de vida sustentáveis e redução de resíduos. Mapeamento do Ecossistema TED: Lote 4 - Resiliência e Agilidade Emocional Este lote é vital para aprofundar o entendimento de como lidar com a adversidade. Ele conecta a biologia do estresse, a filosofia estoica e a psicologia da regulação emocional para criar um kit de ferramentas de sobrevivência psicológica.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/30ee20be-078b-4630-a9e7-e7db3aac7825/GrahamHill_2011U-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/30ee20be-078b-4630-a9e7-e7db3aac7825/GrahamHill_2011U-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-016",
    "code": "TED-016",
    "order": 16,
    "lote": 4,
    "titlePt": "O dom e o poder da coragem emocional",
    "titleOriginal": "The gift and power of emotional courage",
    "speaker": "Susan David",
    "year": 2017,
    "slug": "susan_david_the_gift_and_power_of_emotional_courage",
    "directUrl": "https://www.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/susan_david_the_gift_and_power_of_emotional_courage",
    "transcriptUrl": "https://www.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage/transcript?language=pt-br",
    "thesis": "A psicóloga Susan David introduz o conceito de \"Agilidade Emocional\". Ela critica a cultura da \"positividade tóxica\", argumentando que suprimir emoções difíceis (\"ser positivo a todo custo\") leva a menor resiliência. A agilidade emocional envolve encarar as emoções não como diretrizes (ordens), mas como dados (informações) que sinalizam nossos valores. A aceitação radical de todas as emoções é o pré-requisito para o florescimento.",
    "insights": [
      "\"Positividade tóxica\" é uma forma de rigidez emocional que nos torna frágeis.",
      "Emoções são dados, não diretrizes; elas apontam para o que nos importa.",
      "Coragem não é a ausência de medo; é caminhar o seu porquê (valores) com o medo ao seu lado."
    ],
    "quotePt": "A positividade forçada é ineficaz. [...] Quando empurramos de lado emoções difíceis para abraçar uma falsa positividade, perdemos a capacidade de desenvolver habilidades para lidar com o mundo como ele é, não como desejamos que ele seja.",
    "permaPillars": [
      "P",
      "M"
    ],
    "permaLabel": "Emoções Positivas (Regulação) e Significado.",
    "permaJustification": "Alinha-se perfeitamente com a \"Segunda Onda da Psicologia Positiva\" (PP 2.0), que integra o sofrimento como parte do crescimento.",
    "fibDomain": "Bem-estar Psicológico.",
    "fibJustification": "Foca na saúde mental autêntica e na redução do estresse causado pela negação emocional.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Aborda a prevenção de transtornos mentais através da aceitação emocional.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/d9aa2e0c-70bf-46e8-ab13-5657d5f3bd4a/SusanDavid_2017W-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/d9aa2e0c-70bf-46e8-ab13-5657d5f3bd4a/SusanDavid_2017W-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-017",
    "code": "TED-017",
    "order": 17,
    "lote": 4,
    "titlePt": "Como fazer do estresse seu amigo",
    "titleOriginal": "How to make stress your friend",
    "speaker": "Kelly McGonigal",
    "year": 2013,
    "slug": "kelly_mcgonigal_how_to_make_stress_your_friend",
    "directUrl": "https://www.ted.com/talks/kelly_mcgonigal_how_to_make_stress_your_friend",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/kelly_mcgonigal_how_to_make_stress_your_friend",
    "transcriptUrl": "https://www.ted.com/talks/kelly_mcgonigal_how_to_make_stress_your_friend/transcript?language=pt-br",
    "thesis": "A psicóloga da saúde Kelly McGonigal confessa que ensinou errado sobre o estresse por anos. Novos estudos revelam que o estresse só faz mal se você acredita que ele faz mal. Ela apresenta a biologia da coragem: sob estresse, o corpo libera oxitocina (o hormônio do abraço), o que nos impulsiona a buscar apoio social. O estresse não é um defeito, é um mecanismo biológico de conexão e preparação para o desafio.",
    "insights": [
      "A crença sobre o estresse altera a fisiologia da resposta ao estresse (vasoconstrição vs. vasodilatação).",
      "Ocitocina é um hormônio de estresse; ela protege o coração e incentiva a conexão social.",
      "Ajudar os outros cria resiliência física contra os danos do estresse."
    ],
    "quotePt": "O seu coração acelerado está preparando você para a ação. Se você respirar mais rápido, não é problema. É mais oxigênio para o seu cérebro. [...] Quando você vê o estresse dessa forma, seu corpo acredita em você e sua resposta ao estresse se torna mais saudável.",
    "permaPillars": [
      "R",
      "V"
    ],
    "permaLabel": "Relacionamentos (Relationships) e Vitalidade (Vitality).",
    "permaJustification": "Redefine a resposta fisiológica (V) como um mecanismo de conexão social (R).",
    "fibDomain": "Saúde e Vitalidade Comunitária.",
    "fibJustification": "Transformação da saúde pública através da educação sobre fisiologia e suporte social.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Redução da mortalidade prematura por doenças não transmissíveis (cardiovasculares).",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/4ebfc94d-c426-4019-9060-20edc54dcec8/KellyMcGonigal_2013G-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/4ebfc94d-c426-4019-9060-20edc54dcec8/KellyMcGonigal_2013G-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-018",
    "code": "TED-018",
    "order": 18,
    "lote": 4,
    "titlePt": "Por que todos nós precisamos praticar primeiros socorros emocionais",
    "titleOriginal": "Why we all need to practice emotional first aid",
    "speaker": "Guy Winch",
    "year": 2014,
    "slug": "guy_winch_why_we_all_need_to_practice_emotional_first_aid",
    "directUrl": "https://www.ted.com/talks/guy_winch_why_we_all_need_to_practice_emotional_first_aid",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/guy_winch_why_we_all_need_to_practice_emotional_first_aid",
    "transcriptUrl": "https://www.ted.com/talks/guy_winch_why_we_all_need_to_practice_emotional_first_aid/transcript?language=pt-br",
    "thesis": "Guy Winch aponta uma disparidade gritante: sabemos aplicar um curativo num corte físico, mas não sabemos tratar a solidão, o fracasso ou a rejeição. Ele defende a \"Higiene Emocional\" — a prática diária de tratar feridas psicológicas antes que infeccionem. Ele foca especificamente em como a ruminação (remoer pensamentos) e a solidão distorcem nossa percepção e causam danos físicos reais.",
    "insights": [
      "A solidão crônica aumenta a chance de morte precoce em 14%.",
      "O fracasso engana a mente, fazendo-nos acreditar que não somos capazes (Indefensibilidade Aprendida).",
      "Devemos parar o sangramento emocional (ruminação) com distração e auto-compaixão."
    ],
    "quotePt": "Nós sustentamos feridas psicológicas muito mais frequentemente do que físicas... Fracasso, rejeição, solidão. E elas pioram se as ignorarmos. [...] Por que priorizamos o corpo sobre a mente? É hora de fechar a lacuna.",
    "permaPillars": [
      "P",
      "V"
    ],
    "permaLabel": "Vitalidade (Vitality) e Emoções Positivas.",
    "permaJustification": "Trata a saúde mental como higiene básica, essencial para a manutenção da vitalidade geral.",
    "fibDomain": "Saúde e Uso do Tempo.",
    "fibJustification": "Envolve parar de gastar tempo em ruminação (Uso do Tempo) para melhorar a saúde mental.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Promoção da saúde mental e bem-estar para todos (Meta 3.4).",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/b33233cca0742b55981bdc8a9b7c8f17eb919268_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/b33233cca0742b55981bdc8a9b7c8f17eb919268_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-019",
    "code": "TED-019",
    "order": 19,
    "lote": 4,
    "titlePt": "Como os piores momentos da vida nos transformam em quem somos",
    "titleOriginal": "How the worst moments in our lives make us who we are",
    "speaker": "Andrew Solomon",
    "year": 2014,
    "slug": "andrew_solomon_how_the_worst_moments_in_our_lives_make_us_who_we_are",
    "directUrl": "https://www.ted.com/talks/andrew_solomon_how_the_worst_moments_in_our_lives_make_us_who_we_are",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/andrew_solomon_how_the_worst_moments_in_our_lives_make_us_who_we_are",
    "transcriptUrl": "https://www.ted.com/talks/andrew_solomon_how_the_worst_moments_in_our_lives_make_us_who_we_are/transcript?language=pt-br",
    "thesis": "Andrew Solomon aborda a construção de significado a partir do trauma. Ele distingue \"superar\" (fechar o capítulo) de \"forjar sentido\" (integrar o capítulo). Ele argumenta que a identidade é construída quando transformamos a humilhação e a dor em narrativas de dignidade. É uma exploração profunda do crescimento pós-traumático e da resiliência.",
    "insights": [
      "Forjar sentido é tomar a matéria-prima do trauma e construir uma identidade.",
      "A diversidade e a adversidade são combustíveis para a identidade; a normalidade é um mito.",
      "O oposto da depressão não é a felicidade, mas a vitalidade."
    ],
    "quotePt": "Forjar sentido é sobre mudar a nós mesmos. Construir significado é sobre mudar o mundo. [...] Se você banir os dragões, você bane os heróis também.",
    "permaPillars": [
      "R",
      "M"
    ],
    "permaLabel": "Significado (Meaning) e Relacionamentos.",
    "permaJustification": "Exemplifica a PP 2.0: encontrar propósito através do sofrimento e da narrativa pessoal.",
    "fibDomain": "Diversidade Cultural e Bem-estar Psicológico.",
    "fibJustification": "Valorização da diversidade de experiências de vida e resiliência psicológica.",
    "odsLabel": "ODS 10 - Redução das Desigualdades.",
    "odsNumbers": [
      10
    ],
    "odsJustification": "Solomon é um ativista central na luta contra o estigma de minorias (LGBTQ+, deficiência, saúde mental).",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/72931947-115c-4263-a0b7-1e65117465b3/AndrewSolomon_2014-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/72931947-115c-4263-a0b7-1e65117465b3/AndrewSolomon_2014-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-020",
    "code": "TED-020",
    "order": 20,
    "lote": 4,
    "titlePt": "Por que você deve definir seus medos em vez de seus objetivos",
    "titleOriginal": "Why you should define your fears instead of your goals",
    "speaker": "Tim Ferriss",
    "year": 2017,
    "slug": "tim_ferriss_why_you_should_define_your_fears_instead_of_your_goals",
    "directUrl": "https://www.ted.com/talks/tim_ferriss_why_you_should_define_your_fears_instead_of_your_goals",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/tim_ferriss_why_you_should_define_your_fears_instead_of_your_goals",
    "transcriptUrl": "https://www.ted.com/talks/tim_ferriss_why_you_should_define_your_fears_instead_of_your_goals/transcript?language=pt-br",
    "thesis": "Tim Ferriss apresenta a técnica do \"Fear-Setting\" (Definição de Medos), baseada na filosofia Estoica (Sêneca). Ele argumenta que o que mais nos paralisa não é a incapacidade de alcançar metas, mas o medo desconhecido das consequências da ação. Ao visualizar detalhadamente os piores cenários possíveis, suas prevenções e reparações, a paralisia se dissolve. É uma ferramenta de gestão de risco emocional para a tomada de decisões difíceis.",
    "insights": [
      "As escolhas difíceis (o que mais tememos fazer) são geralmente o que mais precisamos fazer.",
      "O custo da inação (status quo) é frequentemente maior que o risco da ação, mas é ignorado.",
      "O estoicismo é um sistema operacional para prosperar em ambientes de alto estresse."
    ],
    "quotePt": "Nós sofremos mais na imaginação do que na realidade. (Sêneca) [...] Eu visualizo meus medos em detalhes extremos. O que de pior pode acontecer? Como eu previno? Como eu reparo? E de repente, o medo perde o poder.",
    "permaPillars": [
      "E",
      "A"
    ],
    "permaLabel": "Realização (Accomplishment) e Engajamento.",
    "permaJustification": "Remove barreiras mentais (medo) para permitir a ação e a conquista de objetivos.",
    "fibDomain": "Bem-estar Psicológico e Uso do Tempo.",
    "fibJustification": "Ferramenta prática de governança pessoal para reduzir a ansiedade e otimizar decisões de vida.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Fomenta o empreendedorismo e a tomada de decisão proativa. Mapeamento do Ecossistema TED: Lote 5 - Altruísmo, Bondade e Conexão Humana Este lote aborda a dimensão social do florescimento, utilizando a ciência econômica e psicológica para provar que o comportamento pró-social (dar, ajudar, empatizar) não é apenas moralmente louvável, mas biologicamente recompensador e essencial para a felicidade sustentável.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/6b784c62-b4d0-4b3a-a1de-89de39b002bc/TimFerriss_2017-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/6b784c62-b4d0-4b3a-a1de-89de39b002bc/TimFerriss_2017-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-021",
    "code": "TED-021",
    "order": 21,
    "lote": 5,
    "titlePt": "Como comprar felicidade",
    "titleOriginal": "How to buy happiness",
    "speaker": "Michael Norton",
    "year": 2011,
    "slug": "michael_norton_how_to_buy_happiness",
    "directUrl": "https://www.ted.com/talks/michael_norton_how_to_buy_happiness",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/michael_norton_how_to_buy_happiness",
    "transcriptUrl": "https://www.ted.com/talks/michael_norton_how_to_buy_happiness/transcript?language=pt-br",
    "thesis": "O pesquisador de Harvard Michael Norton desafia a noção de que dinheiro não traz felicidade. Ele apresenta dados empíricos globais (de estudantes no Canadá a agricultores em Uganda) demonstrando que a correlação falha porque gastamos errado: gastamos conosco (consumo pessoal), o que não altera a felicidade a longo prazo. No entanto, o \"gasto pró-social\" (gastar com os outros) causa um aumento causal e significativo no bem-estar, independentemente do valor gasto ou da cultura.",
    "insights": [
      "Ganhar na loteria muitas vezes destrói a vida social e aumenta o isolamento (comportamento antissocial).",
      "Gastar 5 ou 20 dólares com outra pessoa gera o mesmo pico de felicidade; a intenção importa mais que o valor.",
      "Equipes de vendas que praticam gastos pró-sociais (compram presentes uns para os outros) vendem drasticamente mais (ROI positivo)."
    ],
    "quotePt": "Se você acha que dinheiro não pode comprar felicidade, você não está gastando direito. [...] O que vemos repetidamente é que gastar dinheiro com outras pessoas tem um retorno maior para você do que gastar com você mesmo.",
    "permaPillars": [
      "R",
      "M"
    ],
    "permaLabel": "Relacionamentos (Relationships) e Significado (Meaning).",
    "permaJustification": "O ato de dar fortalece laços sociais e gera senso de propósito, ativando circuitos de recompensa.",
    "fibDomain": "Vitalidade Comunitária e Padrão de Vida.",
    "fibJustification": "Redefine o uso da renda (Padrão de Vida) como ferramenta para fortalecer a coesão social (Vitalidade).",
    "odsLabel": "ODS 10 - Redução das Desigualdades.",
    "odsNumbers": [
      10
    ],
    "odsJustification": "Incentiva a redistribuição de recursos e a solidariedade econômica.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/dac773c5-9c88-4502-a01b-454fb89c5d56/MichaelNorton_2011X-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/dac773c5-9c88-4502-a01b-454fb89c5d56/MichaelNorton_2011X-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-022",
    "code": "TED-022",
    "order": 22,
    "lote": 5,
    "titlePt": "Ajudar os outros nos torna mais felizes -- mas importa como fazemos isso",
    "titleOriginal": "Helping others makes us happier -- but it matters how we do it",
    "speaker": "Elizabeth Dunn",
    "year": 2019,
    "slug": "elizabeth_dunn_helping_others_makes_us_happier_but_it_matters_how_we_do_it",
    "directUrl": "https://www.ted.com/talks/elizabeth_dunn_helping_others_makes_us_happier_but_it_matters_how_we_do_it",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/elizabeth_dunn_helping_others_makes_us_happier_but_it_matters_how_we_do_it",
    "transcriptUrl": "https://www.ted.com/talks/elizabeth_dunn_helping_others_makes_us_happier_but_it_matters_how_we_do_it/transcript?language=pt-br",
    "thesis": "A psicóloga Elizabeth Dunn aprofunda a pesquisa sobre altruísmo. Ela descobriu que nem todo ato de dar gera felicidade. A doação \"cega\" ou obrigatória não ativa o sistema de recompensa. Para que a generosidade impulsione o bem-estar, ela precisa ter três componentes: Conexão (social), Volição (escolha livre) e Impacto (ver o resultado). Isso explica por que doações anônimas para caridades burocráticas muitas vezes parecem vazias, enquanto ajudar um vizinho traz alegria.",
    "insights": [
      "O \"brilho caloroso\" (warm glow) do altruísmo é uma adaptação evolutiva detectável até em crianças de 2 anos.",
      "Deixamos de sentir alegria ao doar quando não vemos o impacto (alienação da caridade).",
      "Devemos tratar a filantropia como tratamos nossos investimentos: buscando retorno (emocional e social)."
    ],
    "quotePt": "Nós evoluímos para encontrar alegria em ajudar os outros. [...] Mas não basta apenas dar. Precisamos ver como nossa generosidade faz a diferença. Precisamos nos sentir conectados às pessoas que estamos ajudando.",
    "permaPillars": [
      "R",
      "M"
    ],
    "permaLabel": "Significado (Meaning) e Relacionamentos.",
    "permaJustification": "Enfatiza a necessidade de ver o impacto (Significado) e criar laços (Relacionamentos) no ato de doar.",
    "fibDomain": "Vitalidade Comunitária.",
    "fibJustification": "Promove um modelo de caridade baseado na interação humana direta, não apenas na transação financeira.",
    "odsLabel": "ODS 17 - Parcerias e Meios de Implementação.",
    "odsNumbers": [
      17
    ],
    "odsJustification": "Foca na eficácia da ajuda e na mobilização de recursos humanos para o desenvolvimento.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/ed1ce206-1e22-4324-9d95-f243e510b1ad/ElizabethDunn_2019-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/ed1ce206-1e22-4324-9d95-f243e510b1ad/ElizabethDunn_2019-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-023",
    "code": "TED-023",
    "order": 23,
    "lote": 5,
    "titlePt": "Você é um doador ou um tomador?",
    "titleOriginal": "Are you a giver or a taker?",
    "speaker": "Adam Grant",
    "year": 2016,
    "slug": "adam_grant_are_you_a_giver_or_a_taker",
    "directUrl": "https://www.ted.com/talks/adam_grant_are_you_a_giver_or_a_taker",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/adam_grant_are_you_a_giver_or_a_taker",
    "transcriptUrl": "https://www.ted.com/talks/adam_grant_are_you_a_giver_or_a_taker/transcript?language=pt-br",
    "thesis": "O psicólogo organizacional Adam Grant categoriza as pessoas em três estilos de interação: Tomadores (egoístas), Compensadores (troca justa) e Doadores (altruístas). Ele revela um paradoxo: os Doadores estão tanto no fundo quanto no topo da escala de sucesso. A diferença é que os Doadores de sucesso são estratégicos (não se sacrificam até o burnout). Ele argumenta que organizações prosperam quando eliminam os Tomadores e protegem os Doadores, criando uma cultura de \"ajuda de cinco minutos\".",
    "insights": [
      "Tomadores criam paranoia e destroem a cultura; Doadores criam segurança psicológica.",
      "O impacto negativo de um Tomador é o dobro ou triplo do impacto positivo de um Doador.",
      "O segredo para o sucesso dos Doadores é pedir ajuda também (reciprocidade)."
    ],
    "quotePt": "As pessoas mais bem-sucedidas são Doadores. [...] Mas os Doadores precisam se proteger. Eles precisam aprender a ser especialistas em triagem, para que não sejam explorados pelos Tomadores.",
    "permaPillars": [
      "R",
      "A"
    ],
    "permaLabel": "Relacionamentos (Relationships) e Realização (Accomplishment).",
    "permaJustification": "Aplica a dinâmica social ao sucesso profissional e à construção de ambientes de trabalho saudáveis.",
    "fibDomain": "Uso do Tempo e Vitalidade Comunitária.",
    "fibJustification": "Melhora a cultura organizacional (comunidade de trabalho) e a qualidade do tempo produtivo.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Fomenta ambientes de trabalho éticos, colaborativos e produtivos.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/dccc713c-c5ce-48f1-a1a1-2658703aa52a/AdamGrant_2016S-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/dccc713c-c5ce-48f1-a1a1-2658703aa52a/AdamGrant_2016S-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-024",
    "code": "TED-024",
    "order": 24,
    "lote": 5,
    "titlePt": "Estamos vivendo uma escassez de empatia, mas podemos consertar isso",
    "titleOriginal": "We're experiencing an empathy shortage, but we can fix it",
    "speaker": "Jamil Zaki",
    "year": 2017,
    "slug": "jamil_zaki_we_re_experiencing_an_empathy_shortage_but_we_can_fix_it_together",
    "directUrl": "https://www.ted.com/talks/jamil_zaki_we_re_experiencing_an_empathy_shortage_but_we_can_fix_it_together",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/jamil_zaki_we_re_experiencing_an_empathy_shortage_but_we_can_fix_it_together",
    "transcriptUrl": "https://www.ted.com/talks/jamil_zaki_we_re_experiencing_an_empathy_shortage_but_we_can_fix_it_together/transcript?language=pt-br",
    "thesis": "O psicólogo Jamil Zaki combate a visão de que a empatia é um traço fixo (você tem ou não tem). Ele apresenta pesquisas mostrando que a empatia é uma habilidade treinável, como um músculo. Ele alerta que estamos vivendo uma crise de empatia (níveis caindo drasticamente desde os anos 70), mas prova que, através da neuroplasticidade e prática deliberada, podemos reverter isso e \"escolher\" a empatia mesmo quando é difícil.",
    "insights": [
      "A empatia não é um recurso finito que se esgota; ela pode ser renovável.",
      "Pessoas que acreditam que a empatia pode ser desenvolvida se esforçam mais para entender os outros.",
      "Instituições podem ser projetadas para cultivar empatia (cultura de cuidado)."
    ],
    "quotePt": "A empatia não é algo que acontece com você. É uma escolha que você faz. [...] Se mudarmos nossas crenças sobre a empatia, podemos mudar nossa cultura. Podemos construir um mundo mais gentil.",
    "permaPillars": [
      "R"
    ],
    "permaLabel": "Relacionamentos (Relationships).",
    "permaJustification": "A empatia é a competência fundamental para a qualidade das relações humanas.",
    "fibDomain": "Educação e Vitalidade Comunitária.",
    "fibJustification": "Educação socioemocional para fortalecer o tecido social.",
    "odsLabel": "ODS 16 - Paz, Justiça e Instituições Eficazes.",
    "odsNumbers": [
      16
    ],
    "odsJustification": "A empatia é o antídoto para o conflito, polarização e violência.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/68f1afa7-88c3-466e-bbb4-bfb69ccaca97/lexus+ribbon.005.jpeg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/68f1afa7-88c3-466e-bbb4-bfb69ccaca97/lexus+ribbon.005.jpeg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-025",
    "code": "TED-025",
    "order": 25,
    "lote": 5,
    "titlePt": "Meu desejo: A Carta pela Compaixão",
    "titleOriginal": "My wish: The Charter for Compassion",
    "speaker": "Karen Armstrong",
    "year": 2008,
    "slug": "karen_armstrong_my_wish_the_charter_for_compassion",
    "directUrl": "https://www.ted.com/talks/karen_armstrong_my_wish_the_charter_for_compassion",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/karen_armstrong_my_wish_the_charter_for_compassion",
    "transcriptUrl": "https://www.ted.com/talks/karen_armstrong_my_wish_the_charter_for_compassion/transcript?language=pt-br",
    "thesis": "A historiadora religiosa Karen Armstrong, vencedora do TED Prize, argumenta que todas as grandes tradições religiosas e éticas compartilham o mesmo núcleo: a Regra de Ouro (tratar os outros como gostaria de ser tratado). Ela convoca o mundo a resgatar a Compaixão não como um sentimento de pena, mas como uma determinação prática e racional de se colocar no lugar do outro para desmontar o egoísmo. Seu desejo resultou na criação da \"Carta pela Compaixão\".",
    "insights": [
      "Fundamentalismo não é a essência da fé; a compaixão é.",
      "Compaixão significa \"sentir com\"; destronar-se do centro do seu mundo.",
      "O conhecimento global sem compaixão global leva ao desastre."
    ],
    "quotePt": "Eu quero que vocês ajudem a criar, lançar e propagar uma Carta pela Compaixão... baseada no princípio fundamental da Regra de Ouro. [...] Precisamos aprender a implementar a Regra de Ouro globalmente, de modo que tratemos todas as nações, todos os povos, como gostaríamos de ser tratados.",
    "permaPillars": [
      "M"
    ],
    "permaLabel": "Significado (Meaning).",
    "permaJustification": "Conecta o indivíduo a uma ética universal e transcendente.",
    "fibDomain": "Cultura e Vitalidade Comunitária.",
    "fibJustification": "Resgate de valores espirituais universais para a coesão global.",
    "odsLabel": "ODS 16 - Paz, Justiça e Instituições Eficazes.",
    "odsNumbers": [
      16
    ],
    "odsJustification": "A Carta pela Compaixão é uma ferramenta diplomática e social para a paz mundial. Mapeamento do Ecossistema TED: Lote 6 - Hábitos Atômicos e Otimização Pessoal Este lote instrumentaliza a teoria da mudança comportamental. Ele sai do \"porquê\" (neurociência) para o \"como\" (design comportamental), oferecendo métodos práticos para superar a procrastinação e construir competência.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/e653c223738e3bb9496a323298be3d6b7f72aa32_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/e653c223738e3bb9496a323298be3d6b7f72aa32_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-026",
    "code": "TED-026",
    "order": 26,
    "lote": 6,
    "titlePt": "Garra: O poder da paixão e da perseverança",
    "titleOriginal": "Grit: The power of passion and perseverance",
    "speaker": "Angela Duckworth",
    "year": 2013,
    "slug": "angela_lee_duckworth_grit_the_power_of_passion_and_perseverance",
    "directUrl": "https://www.ted.com/talks/angela_lee_duckworth_grit_the_power_of_passion_and_perseverance",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/angela_lee_duckworth_grit_the_power_of_passion_and_perseverance",
    "transcriptUrl": "https://www.ted.com/talks/angela_lee_duckworth_grit_the_power_of_passion_and_perseverance/transcript?language=pt-br",
    "thesis": "A psicóloga Angela Duckworth, após estudar cadetes militares, professores novatos e vendedores, descobriu que o maior preditor de sucesso não é o QI, o talento social ou a aparência, mas sim a \"Garra\" (Grit). Garra é definida como paixão e perseverança para objetivos de longo prazo. É ter resistência. É viver a vida como uma maratona, não uma corrida de velocidade. O talento não garante a garra; muitas vezes, são inversamente relacionados.",
    "insights": [
      "O talento x esforço = habilidade; habilidade x esforço = conquista (o esforço conta duas vezes).",
      "A melhor maneira de desenvolver garra em crianças é a \"mentalidade de crescimento\" (Carol Dweck).",
      "Sucesso é sustentar o interesse e o esforço por anos, apesar dos fracassos."
    ],
    "quotePt": "Garra é viver a vida como se fosse uma maratona, não uma corrida de 100 metros. [...] Em nossos dados, o talento geralmente não está relacionado ou é até inversamente relacionado à garra.",
    "permaPillars": [
      "E",
      "A"
    ],
    "permaLabel": "Realização (Accomplishment) e Engajamento.",
    "permaJustification": "Define a psicologia do sucesso sustentável e da competência.",
    "fibDomain": "Educação e Uso do Tempo.",
    "fibJustification": "Fundamental para políticas educacionais e desenvolvimento de caráter.",
    "odsLabel": "ODS 4 - Educação de Qualidade.",
    "odsNumbers": [
      4
    ],
    "odsJustification": "Foca em resultados de aprendizagem relevantes e competências para o trabalho.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/49490c34-ef8e-45b1-8037-a4958efc2609/AngelaDuckworth_2013S-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/49490c34-ef8e-45b1-8037-a4958efc2609/AngelaDuckworth_2013S-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-027",
    "code": "TED-027",
    "order": 27,
    "lote": 6,
    "titlePt": "Dentro da mente de um mestre da procrastinação",
    "titleOriginal": "Inside the mind of a master procrastinator",
    "speaker": "Tim Urban",
    "year": 2016,
    "slug": "tim_urban_inside_the_mind_of_a_master_procrastinator",
    "directUrl": "https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/tim_urban_inside_the_mind_of_a_master_procrastinator",
    "transcriptUrl": "https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator/transcript?language=pt-br",
    "thesis": "Tim Urban usa uma metáfora brilhante para explicar a neurociência da procrastinação: o cérebro tem um \"Tomador de Decisões Racional\" e um \"Macaco da Gratificação Instantânea\". O Macaco só se preocupa com o presente fácil e divertido. O único medo do Macaco é o \"Monstro do Pânico\" (prazos finais). O problema real é a procrastinação de longo prazo (sem prazos), onde o Monstro do Pânico nunca acorda, levando a uma vida de espectador e infelicidade.",
    "insights": [
      "Gratificação instantânea sem merecimento gera culpa, ansiedade e auto-ódio (o \"Playground Escuro\").",
      "Existem dois tipos de procrastinação: com prazos (estresse agudo) e sem prazos (arrependimento crônico).",
      "Todos somos procrastinadores em áreas da vida onde não há prazos (saúde, relacionamentos, carreira)."
    ],
    "quotePt": "O Macaco da Gratificação Instantânea não quer que você faça nada produtivo ou difícil. [...] A procrastinação de longo prazo faz as pessoas se sentirem como espectadoras de suas próprias vidas. A frustração não é que elas não conseguiram alcançar seus sonhos; é que elas nem sequer conseguiram começar a persegui-los.",
    "permaPillars": [
      "E",
      "A"
    ],
    "permaLabel": "Realização (Accomplishment) e Engajamento.",
    "permaJustification": "A procrastinação é o principal bloqueio para a realização e o fluxo.",
    "fibDomain": "Uso do Tempo e Bem-estar Psicológico.",
    "fibJustification": "Aborda diretamente a gestão do tempo e a angústia existencial da inação.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Produtividade e saúde mental no trabalho.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/d5d00454-d7aa-434c-8fae-ff2bc97c5f02/TimUrban_2016-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/d5d00454-d7aa-434c-8fae-ff2bc97c5f02/TimUrban_2016-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-028",
    "code": "TED-028",
    "order": 28,
    "lote": 6,
    "titlePt": "Tente algo novo por 30 dias",
    "titleOriginal": "Try something new for 30 days",
    "speaker": "Matt Cutts",
    "year": 2011,
    "slug": "matt_cutts_try_something_new_for_30_days",
    "directUrl": "https://www.ted.com/talks/matt_cutts_try_something_new_for_30_days",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/matt_cutts_try_something_new_for_30_days",
    "transcriptUrl": "https://www.ted.com/talks/matt_cutts_try_something_new_for_30_days/transcript?language=pt-br",
    "thesis": "Em uma das palestras mais curtas e virais do TED, Matt Cutts propõe um método simples de design de vida: desafios de 30 dias. A ideia é que 30 dias é o tempo exato para adicionar um novo hábito ou subtrair um antigo. Ele descobriu que, ao fazer esses desafios, o tempo parou de \"voar\" e tornou-se memorável, e sua autoconfiança cresceu. Pequenas mudanças sustentáveis são mais eficazes que grandes resoluções radicais.",
    "insights": [
      "Mudanças pequenas e sustentáveis têm maior probabilidade de permanecer.",
      "Você pode fazer qualquer coisa por 30 dias (até o que odeia), provando a si mesmo sua capacidade.",
      "A ação cura o medo e constrói identidade."
    ],
    "quotePt": "Aprendi que, quando faço mudanças pequenas e sustentáveis, coisas que consigo manter fazendo, é mais provável que elas durem. [...] Os próximos 30 dias vão passar, você gostando ou não. Então, por que não pensar em algo que você sempre quis tentar e dar uma chance?",
    "permaPillars": [
      "E",
      "A"
    ],
    "permaLabel": "Realização (Accomplishment) e Engajamento.",
    "permaJustification": "Foca na autoeficácia e na quebra da inércia.",
    "fibDomain": "Uso do Tempo e Saúde.",
    "fibJustification": "Otimização do cotidiano e introdução de hábitos saudáveis.",
    "odsLabel": "ODS 12 - Consumo e Produção Responsáveis (hábitos de vida).",
    "odsNumbers": [
      12
    ],
    "odsJustification": "Incentiva mudanças de estilo de vida para a sustentabilidade pessoal.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/424e6719-7627-40bc-ae35-1ed70a66ed2a/MattCutts_2011U-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/424e6719-7627-40bc-ae35-1ed70a66ed2a/MattCutts_2011U-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-029",
    "code": "TED-029",
    "order": 29,
    "lote": 6,
    "titlePt": "Esqueça as grandes mudanças, comece com um minúsculo hábito",
    "titleOriginal": "Forget big change, start with a tiny habit",
    "speaker": "BJ Fogg",
    "year": 2012,
    "slug": "bj_fogg_forget_big_change_start_with_a_tiny_habit",
    "directUrl": "https://www.youtube.com/watch?v=AdKUJxjn-R8",
    "embedUrl": "https://www.youtube-nocookie.com/embed/AdKUJxjn-R8?hl=pt&cc_lang_pref=pt&cc_load_policy=1&rel=0",
    "transcriptUrl": "https://www.youtube.com/watch?v=AdKUJxjn-R8",
    "thesis": "BJ Fogg, fundador do Laboratório de Design de Comportamento de Stanford, argumenta que dependemos demais da \"motivação\", que é instável. Para mudar comportamento a longo prazo, precisamos de: (1) Gatilho, (2) Habilidade (ser fácil) e (3) Motivação. O segredo é tornar o hábito tão minúsculo (ex: passar fio dental em um dente) que não exija motivação. Ele introduz a fórmula: \"Depois de [Hábito Existente], eu irei [Hábito Minúsculo]\".",
    "insights": [
      "A motivação é como uma onda: sobe e desce; não se pode confiar nela para mudanças diárias.",
      "\"Plante uma semente no lugar certo\": ancore o novo hábito a uma rotina já existente.",
      "Celebre imediatamente: a emoção positiva (celebração) é o que \"cimenta\" o hábito no cérebro, não a repetição."
    ],
    "quotePt": "Se você plantar a semente certa no lugar certo, ela crescerá sem adulação. [...] Nós mudamos melhor nos sentindo bem, não nos sentindo mal. [...] Depois de colocar meus pés no chão pela manhã, direi: 'hoje vai ser um ótimo dia'.",
    "permaPillars": [
      "P",
      "A"
    ],
    "permaLabel": "Realização (Accomplishment) e Emoções Positivas.",
    "permaJustification": "A \"celebração\" (P) é o mecanismo neuroquímico para consolidar a conquista (A).",
    "fibDomain": "Saúde e Bem-estar Psicológico.",
    "fibJustification": "Metodologia principal para adesão a tratamentos de saúde e higiene mental.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Ferramenta comportamental para prevenção de doenças.",
    "videoProvider": "youtube",
    "youtubeVideoId": "AdKUJxjn-R8",
    "thumbnailUrl": "https://i.ytimg.com/vi/AdKUJxjn-R8/maxresdefault.jpg",
    "fallbackThumbnailUrl": "https://i.ytimg.com/vi/AdKUJxjn-R8/hqdefault.jpg"
  },
  {
    "id": "ted-030",
    "code": "TED-030",
    "order": 30,
    "lote": 6,
    "titlePt": "Como alcançar seus objetivos mais ambiciosos",
    "titleOriginal": "How to Achieve Your Most Ambitious Goals",
    "speaker": "Stephen Duneier",
    "year": 2017,
    "slug": "stephen_duneier_how_to_achieve_your_most_ambitious_goals",
    "directUrl": "https://www.youtube.com/watch?v=TQMbvJNRpLE",
    "embedUrl": "https://www.youtube-nocookie.com/embed/TQMbvJNRpLE?hl=pt&cc_lang_pref=pt&cc_load_policy=1&rel=0",
    "transcriptUrl": "https://www.youtube.com/watch?v=TQMbvJNRpLE",
    "thesis": "Stephen Duneier, gestor de investimentos, revela como usou \"ajustes marginais\" para aprender alemão, tricotar, pilotar helicópteros e perder peso, apesar de ter dificuldades de concentração. O segredo não é a força de vontade, mas a quebra de grandes metas em micro-decisões binárias. Ele transforma metas impossíveis em uma sequência de escolhas de \"sim ou não\" que duram 5 a 10 minutos. A melhoria marginal agregada leva a resultados exponenciais.",
    "insights": [
      "O caminho para a grandeza é pavimentado por decisões mundanas e pequenas.",
      "Você não precisa mudar sua personalidade; precisa mudar sua abordagem de tomada de decisão.",
      "\"Novak Djokovic não é estatisticamente muito melhor que o 100º do mundo em cada ponto, mas a pequena margem (52% vs 48%) o faz ganhar milhões a mais.\""
    ],
    "quotePt": "O que está entre você e seus objetivos mais ambiciosos não é a falta de talento ou habilidade. É a falta de consistência. É a decisão de parar. [...] Eu pego tarefas realmente grandes e as quebro em pedaços gerenciáveis de 5 a 10 minutos.",
    "permaPillars": [
      "E",
      "A"
    ],
    "permaLabel": "Realização (Accomplishment) e Engajamento.",
    "permaJustification": "Metodologia para alcançar maestria e fluxo através da consistência.",
    "fibDomain": "Educação e Uso do Tempo.",
    "fibJustification": "Aprendizagem ao longo da vida e uso produtivo do tempo.",
    "odsLabel": "ODS 4 - Educação de Qualidade.",
    "odsNumbers": [
      4
    ],
    "odsJustification": "Promoção de oportunidades de aprendizagem ao longo da vida para todos. Mapeamento do Ecossistema TED: Lote 7 - O Poder da Criatividade e do Brincar Este lote explora como a criatividade e o comportamento lúdico (Play) não são atividades frívolas, mas necessidades biológicas essenciais para a saúde mental, a inovação e a conexão humana.",
    "videoProvider": "youtube",
    "youtubeVideoId": "TQMbvJNRpLE",
    "thumbnailUrl": "https://i.ytimg.com/vi/TQMbvJNRpLE/maxresdefault.jpg",
    "fallbackThumbnailUrl": "https://i.ytimg.com/vi/TQMbvJNRpLE/hqdefault.jpg"
  },
  {
    "id": "ted-031",
    "code": "TED-031",
    "order": 31,
    "lote": 7,
    "titlePt": "As escolas matam a criatividade?",
    "titleOriginal": "Do schools kill creativity?",
    "speaker": "Sir Ken Robinson",
    "year": 2006,
    "slug": "sir_ken_robinson_do_schools_kill_creativity",
    "directUrl": "https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/sir_ken_robinson_do_schools_kill_creativity",
    "transcriptUrl": "https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity/transcript?language=pt-br",
    "thesis": "Na palestra mais assistida da história do TED, Sir Ken Robinson argumenta que o sistema educacional global, desenhado para a era industrial, prioriza a conformidade e a hierarquia acadêmica em detrimento da inteligência diversificada. Ele defende que a criatividade é tão importante quanto a alfabetização. O sistema atual estigmatiza o erro, o que mata a capacidade criativa inata das crianças. O objetivo é reformar a educação para cultivar o \"Elemento\" de cada indivíduo.",
    "insights": [
      "Todas as crianças nascem artistas; o problema é permanecer artista enquanto crescemos.",
      "Se você não estiver preparado para errar, nunca terá uma ideia original.",
      "A inteligência é diversa, dinâmica e distinta; a hierarquia atual (matemática > artes) desperdiça talentos."
    ],
    "quotePt": "Minha convicção é que a criatividade agora é tão importante na educação quanto a alfabetização, e devemos tratá-la com o mesmo status. [...] Estamos educando as pessoas para fora de suas capacidades criativas.",
    "permaPillars": [
      "E",
      "A"
    ],
    "permaLabel": "Realização (Accomplishment) e Engajamento.",
    "permaJustification": "Encontrar o seu \"Elemento\" é a chave para o florescimento individual e o estado de Flow.",
    "fibDomain": "Educação e Cultura.",
    "fibJustification": "Crítica estrutural ao modelo educacional que ignora o bem-estar e a diversidade de talentos.",
    "odsLabel": "ODS 4 - Educação de Qualidade.",
    "odsNumbers": [
      4
    ],
    "odsJustification": "Busca uma educação que promova habilidades relevantes para o desenvolvimento humano pleno.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/6b6eb940bceab359ca676a9b486aae475c1df883_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/6b6eb940bceab359ca676a9b486aae475c1df883_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-032",
    "code": "TED-032",
    "order": 32,
    "lote": 7,
    "titlePt": "Seu gênio criativo elusivo",
    "titleOriginal": "Your elusive creative genius",
    "speaker": "Elizabeth Gilbert",
    "year": 2009,
    "slug": "elizabeth_gilbert_your_elusive_creative_genius",
    "directUrl": "https://www.ted.com/talks/elizabeth_gilbert_your_elusive_creative_genius",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/elizabeth_gilbert_your_elusive_creative_genius",
    "transcriptUrl": "https://www.ted.com/talks/elizabeth_gilbert_your_elusive_creative_genius/transcript?language=pt-br",
    "thesis": "A autora de \"Comer, Rezar, Amar\", Elizabeth Gilbert, aborda a saúde mental dos criativos. Ela sugere uma mudança de perspectiva psicológica: em vez de acreditar que uma pessoa é um gênio (o que coloca um peso insuportável no ego), devemos voltar à ideia greco-romana de que a pessoa tem um gênio (uma entidade externa, um espírito que a auxilia). Essa dissociação protege o artista do narcisismo no sucesso e da depressão no fracasso.",
    "insights": [
      "A visão renascentista do indivíduo como o centro da criação gerou ansiedade de desempenho.",
      "Devemos \"aparecer para trabalhar\"; o gênio (inspiração) pode ou não aparecer, mas nossa parte é o trabalho.",
      "Essa estrutura mental promove resiliência e longevidade artística."
    ],
    "quotePt": "Acredito que permitir que alguém, uma mera pessoa, acredite que ele ou ela é o receptáculo, a fonte e a essência de todo o mistério divino, criativo, desconhecido e eterno, é colocar muita responsabilidade sobre uma psique humana frágil. Isso cria expectativas incontroláveis.",
    "permaPillars": [
      "M",
      "V"
    ],
    "permaLabel": "Significado (Meaning) e Vitalidade (Saúde Mental).",
    "permaJustification": "Propõe uma relação espiritual e saudável com o trabalho, prevenindo o burnout.",
    "fibDomain": "Bem-estar Psicológico.",
    "fibJustification": "Foca na preservação da sanidade mental em profissões de alta pressão.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Promoção da saúde mental em carreiras criativas e intelectuais.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/f2f6d094758c36a61b3ee7992a9b197eb4c07979_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/f2f6d094758c36a61b3ee7992a9b197eb4c07979_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-033",
    "code": "TED-033",
    "order": 33,
    "lote": 7,
    "titlePt": "Brincar é mais do que diversão",
    "titleOriginal": "Play is more than just fun",
    "speaker": "Stuart Brown",
    "year": 2008,
    "slug": "stuart_brown_play_is_more_than_just_fun",
    "directUrl": "https://www.ted.com/talks/stuart_brown_play_is_more_than_just_fun",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/stuart_brown_play_is_more_than_just_fun",
    "transcriptUrl": "https://www.ted.com/talks/stuart_brown_play_is_more_than_just_fun/transcript?language=pt-br",
    "thesis": "O Dr. Stuart Brown, psiquiatra e fundador do National Institute for Play, apresenta dados neurocientíficos mostrando que o brincar não é frívolo; é essencial para o desenvolvimento do cérebro, a adaptabilidade e a inteligência social. Ele estudou histórias de assassinos em massa e descobriu um padrão comum: a privação severa de brincadeiras na infância. O oposto de brincar não é trabalhar, é a depressão.",
    "insights": [
      "O brincar estimula a neurogênese (crescimento do cérebro) no córtex frontal.",
      "A brincadeira é o treino da natureza para o inesperado e a adaptabilidade.",
      "Casais que brincam juntos permanecem juntos; o brincar é a base da confiança."
    ],
    "quotePt": "O oposto de brincar não é trabalho. É depressão. [...] Se você olhar para o que produz uma sensação de atemporalidade e prazer... o brincar nos conecta e nos torna mais flexíveis.",
    "permaPillars": [
      "P",
      "R"
    ],
    "permaLabel": "Emoções Positivas e Relacionamentos.",
    "permaJustification": "O brincar é a fonte primária de alegria e o mecanismo de vínculo social (R).",
    "fibDomain": "Uso do Tempo e Saúde.",
    "fibJustification": "Revaloriza o tempo de lazer como tempo de saúde preventiva e desenvolvimento.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Prevenção da violência e promoção da saúde mental através da atividade lúdica.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/e296f49a-2e04-427a-913d-ee7f1bc069b5/StuartBrown_2008P-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/e296f49a-2e04-427a-913d-ee7f1bc069b5/StuartBrown_2008P-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-034",
    "code": "TED-034",
    "order": 34,
    "lote": 7,
    "titlePt": "Meu ano de dizer sim para tudo",
    "titleOriginal": "My year of saying yes to everything",
    "speaker": "Shonda Rhimes",
    "year": 2016,
    "slug": "shonda_rhimes_my_year_of_saying_yes_to_everything",
    "directUrl": "https://www.ted.com/talks/shonda_rhimes_my_year_of_saying_yes_to_everything",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/shonda_rhimes_my_year_of_saying_yes_to_everything",
    "transcriptUrl": "https://www.ted.com/talks/shonda_rhimes_my_year_of_saying_yes_to_everything/transcript?language=pt-br",
    "thesis": "Shonda Rhimes, a gigante da TV americana, descreve a perda do \"Hum\" (o zumbido do trabalho viciante e bem-sucedido) e o burnout. Ela recuperou sua alegria ao dizer \"sim\" para brincar com suas filhas sempre que elas pediam. Ela descobriu que o trabalho não funciona sem a brincadeira. O \"Hum\" é substituído por algo melhor: o amor e a conexão humana real, que é o combustível que permite que o trabalho exista.",
    "insights": [
      "O vício em trabalho (workaholism) pode ser uma fuga da vida real.",
      "15 minutos de brincadeira ininterrupta são suficientes para recarregar a conexão e a criatividade.",
      "Você pode perder o \"Hum\" (sucesso), mas se tiver amor e brincadeira, você sobrevive."
    ],
    "quotePt": "Trabalho não funciona sem brincadeira. [...] Eu disse sim para menos trabalho e mais brincadeira. E de alguma forma, o teto não caiu. A Terra não se abriu.",
    "permaPillars": [
      "R",
      "V"
    ],
    "permaLabel": "Relacionamentos (Relationships) e Vitalidade.",
    "permaJustification": "Recuperação de burnout (V) através da priorização da família e do lazer (R).",
    "fibDomain": "Uso do Tempo.",
    "fibJustification": "O equilíbrio entre vida profissional e pessoal é o cerne deste domínio do FIB.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Promoção de ambientes de trabalho sustentáveis e prevenção de exaustão.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/e15c8db4-8e16-4255-82b6-22e90ec5d6eb/ShondaRhimes_2016-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/e15c8db4-8e16-4255-82b6-22e90ec5d6eb/ShondaRhimes_2016-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-035",
    "code": "TED-035",
    "order": 35,
    "lote": 7,
    "titlePt": "Contos de criatividade e brincadeira",
    "titleOriginal": "Tales of creativity and play",
    "speaker": "Tim Brown",
    "year": 2008,
    "slug": "tim_brown_tales_of_creativity_and_play",
    "directUrl": "https://www.ted.com/talks/tim_brown_tales_of_creativity_and_play",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/tim_brown_tales_of_creativity_and_play",
    "transcriptUrl": "https://www.ted.com/talks/tim_brown_tales_of_creativity_and_play/transcript?language=pt-br",
    "thesis": "Tim Brown, CEO da IDEO, explora a relação entre o pensamento lúdico e o pensamento criativo no design e inovação. Ele demonstra que o medo do julgamento social inibe a criatividade adulta. Para inovar, precisamos de ambientes que permitam a \"brincadeira exploratória\" e a \"brincadeira construtiva\" (prototipagem). A confiança é o pré-requisito para o brincar, e o brincar é o pré-requisito para a inovação.",
    "insights": [
      "Crianças não têm medo de compartilhar ideias ruins; adultos se auto-editam por medo de julgamento.",
      "Prototipar com as mãos (pensar fazendo) é uma forma de brincar que gera soluções.",
      "Ambientes de trabalho sérios demais matam a inovação."
    ],
    "quotePt": "Nós tememos o julgamento dos nossos pares... Isso nos faz ficar conservadores no nosso pensamento. [...] A brincadeira é sobre exploração. É sobre construir para pensar.",
    "permaPillars": [
      "E",
      "A"
    ],
    "permaLabel": "Engajamento e Realização.",
    "permaJustification": "Aplica o brincar como ferramenta de resolução de problemas e inovação.",
    "fibDomain": "Padrão de Vida (Inovação) e Bem-estar Psicológico.",
    "fibJustification": "Criação de ambientes psicologicamente seguros para o desenvolvimento econômico criativo.",
    "odsLabel": "ODS 9 - Indústria, Inovação e Infraestrutura.",
    "odsNumbers": [
      9
    ],
    "odsJustification": "A criatividade é o motor da inovação sustentável. Mapeamento do Ecossistema TED: Lote 8 - Natureza, Silêncio e Saúde Mental Este lote explora o impacto do ambiente físico e auditivo no nosso bem-estar. Ele valida cientificamente a necessidade de \"desconectar para reconectar\", mostrando como a natureza e o silêncio restauram a capacidade cognitiva e a saúde emocional.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/e085c30e-a513-4680-b5aa-6528b9a2a088/TimBrown_2008P-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/e085c30e-a513-4680-b5aa-6528b9a2a088/TimBrown_2008P-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-036",
    "code": "TED-036",
    "order": 36,
    "lote": 8,
    "titlePt": "A arte da quietude",
    "titleOriginal": "The art of stillness",
    "speaker": "Pico Iyer",
    "year": 2014,
    "slug": "pico_iyer_the_art_of_stillness",
    "directUrl": "https://www.ted.com/talks/pico_iyer_the_art_of_stillness",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/pico_iyer_the_art_of_stillness",
    "transcriptUrl": "https://www.ted.com/talks/pico_iyer_the_art_of_stillness/transcript?language=pt-br",
    "thesis": "O escritor de viagens Pico Iyer argumenta que, em uma era de movimento constante e distração digital, a quietude (stillness) tornou-se o luxo supremo. Ele observa que não viajamos para ver lugares, mas para ver com novos olhos, e a melhor maneira de limpar a visão é parar. Ele cita Leonard Cohen e outros criativos que usam o \"Sabbath\" (pausa secular) não como uma prática religiosa, mas como uma estratégia de sanidade e criatividade.",
    "insights": [
      "Em uma época de aceleração, nada é mais revigorante do que ir devagar.",
      "Em uma época de distração, nada é mais luxuoso do que prestar atenção.",
      "A quietude não é o fim do movimento, mas o que dá sentido ao movimento."
    ],
    "quotePt": "Nós temos a sensação de que estamos a poucos centímetros de distância de uma tela gigante... e é apenas dando um passo para trás, para a quietude, que podemos começar a ver o que estamos fazendo e para onde estamos indo.",
    "permaPillars": [
      "M",
      "V"
    ],
    "permaLabel": "Vitalidade (Vitality) e Significado (Meaning).",
    "permaJustification": "Restauração da energia mental e reconexão com o propósito.",
    "fibDomain": "Uso do Tempo e Saúde.",
    "fibJustification": "Revalorização do tempo \"não produtivo\" como essencial para a saúde mental.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar.",
    "odsNumbers": [
      3
    ],
    "odsJustification": "Prevenção de burnout e doenças relacionadas ao estresse.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/bd619eb8f9002797413fb4e886808df331e00608_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/bd619eb8f9002797413fb4e886808df331e00608_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-037",
    "code": "TED-037",
    "order": 37,
    "lote": 8,
    "titlePt": "Nublado com chance de alegria",
    "titleOriginal": "Cloudy with a chance of joy",
    "speaker": "Gavin Pretor-Pinney",
    "year": 2013,
    "slug": "gavin_pretor_pinney_cloudy_with_a_chance_of_joy",
    "directUrl": "https://www.ted.com/talks/gavin_pretor_pinney_cloudy_with_a_chance_of_joy",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/gavin_pretor_pinney_cloudy_with_a_chance_of_joy",
    "transcriptUrl": "https://www.ted.com/talks/gavin_pretor_pinney_cloudy_with_a_chance_of_joy/transcript?language=pt-br",
    "thesis": "Gavin Pretor-Pinney, fundador da \"Sociedade de Apreciação das Nuvens\", faz um manifesto contra a eficiência linear e a favor da contemplação. Ele argumenta que olhar para as nuvens — uma atividade universalmente considerada \"perda de tempo\" — é, na verdade, um exercício vital de imaginação e pausa. Ele conecta a natureza efêmera das nuvens à necessidade humana de sonhar e desconectar do mundo digital.",
    "insights": [
      "Vivemos ocupados demais para olhar para cima; perdemos a conexão com a atmosfera que nos sustenta.",
      "A observação de nuvens é uma forma acessível de meditação mindfulness (atenção plena).",
      "Precisamos de atividades que não tenham \"propósito\" produtivo para nutrir a alma."
    ],
    "quotePt": "As nuvens são para os sonhadores e sua contemplação beneficia a alma. [...] Elas são a poesia da natureza... a parte mais igualitária da natureza, pois todos nós temos uma visão fantástica do céu.",
    "permaPillars": [
      "P",
      "E"
    ],
    "permaLabel": "Emoções Positivas (Admiração/Awe) e Engajamento.",
    "permaJustification": "Cultivo da emoção de \"Awe\" (espanto/admiração), que reduz o ego e aumenta o bem-estar.",
    "fibDomain": "Diversidade Ecológica e Bem-estar Psicológico.",
    "fibJustification": "Conexão estética com o meio ambiente como fonte de paz mental.",
    "odsLabel": "ODS 15 - Vida Terrestre (Consciência Ambiental).",
    "odsNumbers": [
      15
    ],
    "odsJustification": "A apreciação estética da natureza é o primeiro passo para a sua conservação.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/caaeb15db371a5a5c6bdab39d14cec6bb46e7cee_1600x1200.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/caaeb15db371a5a5c6bdab39d14cec6bb46e7cee_1600x1200.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-038",
    "code": "TED-038",
    "order": 38,
    "lote": 8,
    "titlePt": "Natureza. Beleza. Gratidão.",
    "titleOriginal": "Nature. Beauty. Gratitude.",
    "speaker": "Louie Schwartzberg",
    "year": 2011,
    "slug": "louie_schwartzberg_nature_beauty_gratitude",
    "directUrl": "https://www.ted.com/talks/louie_schwartzberg_nature_beauty_gratitude",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/louie_schwartzberg_nature_beauty_gratitude",
    "transcriptUrl": "https://www.ted.com/talks/louie_schwartzberg_nature_beauty_gratitude/transcript?language=pt-br",
    "thesis": "O cineasta Louie Schwartzberg usa a tecnologia de time-lapse para revelar o que o olho humano não consegue ver: a dança contínua da natureza. A palestra é uma meditação visual acompanhada pela narração do monge Beneditino David Steindl-Rast sobre a gratidão. A tese é que a beleza da natureza não é apenas decorativa, mas uma ferramenta de sobrevivência e uma porta de entrada para a conexão espiritual e a gratidão pelo \"agora\".",
    "insights": [
      "A beleza é a ferramenta da natureza para a sobrevivência (polinização).",
      "O \"agora\" é o único momento que temos; desperdiçá-lo é ingratidão.",
      "A tecnologia pode ser usada para nos reconectar com a natureza, não apenas para nos afastar dela."
    ],
    "quotePt": "Você acha que este é apenas mais um dia na sua vida? Não é apenas mais um dia. É o único dia que lhe foi dado. Hoje. Ele é um presente. É o único presente que você tem agora.",
    "permaPillars": [
      "P",
      "M"
    ],
    "permaLabel": "Significado (Meaning) e Emoções Positivas.",
    "permaJustification": "Indução direta de gratidão e transcendência através da beleza natural.",
    "fibDomain": "Diversidade Ecológica e Cultura.",
    "fibJustification": "Integração profunda entre espiritualidade e meio ambiente.",
    "odsLabel": "ODS 15 - Vida Terrestre.",
    "odsNumbers": [
      15
    ],
    "odsJustification": "Sensibilização profunda para a proteção da biodiversidade.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/50cbf740-78e4-4532-85de-2933f611eab7/LouieSchwartzberg_2011X-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/50cbf740-78e4-4532-85de-2933f611eab7/LouieSchwartzberg_2011X-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-039",
    "code": "TED-039",
    "order": 39,
    "lote": 8,
    "titlePt": "5 maneiras de ouvir melhor",
    "titleOriginal": "5 ways to listen better",
    "speaker": "Julian Treasure",
    "year": 2011,
    "slug": "julian_treasure_5_ways_to_listen_better",
    "directUrl": "https://www.ted.com/talks/julian_treasure_5_ways_to_listen_better",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/julian_treasure_5_ways_to_listen_better",
    "transcriptUrl": "https://www.ted.com/talks/julian_treasure_5_ways_to_listen_better/transcript?language=pt-br",
    "thesis": "O especialista em som Julian Treasure alerta que estamos \"perdendo nossa audição\" em sentido figurado: não sabemos mais ouvir conscientemente em meio ao ruído cacofônico do mundo moderno. O som afeta nossa saúde (batimentos cardíacos, hormônios) e produtividade. Ele propõe 5 exercícios para \"limpar os ouvidos\", incluindo o silêncio (3 min/dia) e o \"Savoring\" (saborear sons mundanos), essenciais para a conexão humana e saúde mental.",
    "insights": [
      "Ouvir não é um processo passivo, é ativo; nós criamos o que ouvimos.",
      "O ruído constante suprime nossa capacidade de empatia e compreensão.",
      "\"RASA\" (Receive, Appreciate, Summarize, Ask) é a técnica para ouvir em relacionamentos."
    ],
    "quotePt": "Estamos perdendo nossa capacidade de ouvir. Passamos 60% do nosso tempo de comunicação ouvindo, mas não somos muito bons nisso. [...] A audição consciente cria compreensão.",
    "permaPillars": [
      "E",
      "R"
    ],
    "permaLabel": "Relacionamentos (Relationships) e Engajamento.",
    "permaJustification": "A escuta ativa é a base da empatia e da conexão social.",
    "fibDomain": "Saúde e Vitalidade Comunitária.",
    "fibJustification": "Redução da poluição sonora (saúde) e melhora da comunicação interpessoal (comunidade).",
    "odsLabel": "ODS 11 - Cidades e Comunidades Sustentáveis.",
    "odsNumbers": [
      11
    ],
    "odsJustification": "Melhoria da qualidade ambiental (acústica) nas cidades.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/4415eb5dc26a83bbd642577015adbe86f4fe5837_800x600.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/4415eb5dc26a83bbd642577015adbe86f4fe5837_800x600.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-040",
    "code": "TED-040",
    "order": 40,
    "lote": 8,
    "titlePt": "Como as árvores conversam umas com as outras",
    "titleOriginal": "How trees talk to each other",
    "speaker": "Suzanne Simard",
    "year": 2016,
    "slug": "suzanne_simard_how_trees_talk_to_each_other",
    "directUrl": "https://www.ted.com/talks/suzanne_simard_how_trees_talk_to_each_other",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/suzanne_simard_how_trees_talk_to_each_other",
    "transcriptUrl": "https://www.ted.com/talks/suzanne_simard_how_trees_talk_to_each_other/transcript?language=pt-br",
    "thesis": "A ecologista Suzanne Simard apresenta décadas de pesquisa provando que a floresta não é uma coleção de indivíduos competindo, mas um superorganismo conectado. Debaixo da terra, existe uma \"internet fúngica\" (micorrizas) que permite às árvores trocar carbono, nutrientes e sinais de alerta. As \"Árvores Mães\" nutrem as mais jovens. Essa descoberta muda nossa visão de mundo: a cooperação, e não apenas a competição, é a base da vida e da resiliência dos sistemas.",
    "insights": [
      "As árvores compartilham recursos; as mais ricas doam para as mais pobres (rede de segurança social).",
      "A diversidade e a conexão criam resiliência contra doenças e clima.",
      "A natureza nos ensina que o bem-estar individual depende do bem-estar da comunidade."
    ],
    "quotePt": "Uma floresta é muito mais do que o que você vê... Há um outro mundo, um mundo de infinitas vias biológicas que conectam as árvores e permitem que elas se comuniquem e permitam que a floresta se comporte como se fosse um único organismo.",
    "permaPillars": [
      "R",
      "M"
    ],
    "permaLabel": "Relacionamentos (Relationships) e Significado.",
    "permaJustification": "Metáfora biológica perfeita para a interdependência humana e sistemas de apoio social.",
    "fibDomain": "Diversidade Ecológica e Resiliência Ecológica.",
    "fibJustification": "Compreensão profunda dos sistemas naturais como modelo para sistemas sociais.",
    "odsLabel": "ODS 15 - Vida Terrestre.",
    "odsNumbers": [
      15
    ],
    "odsJustification": "Conservação baseada na ciência de redes ecológicas. Mapeamento do Ecossistema TED: Lote 9 - Futuro do Trabalho, Propósito e Liderança Humanizada Este lote desconstrói o modelo industrial de gestão (comando e controle) e apresenta a nova ciência da motivação intrínseca, provando que a felicidade no trabalho é o precursor do sucesso, e não o resultado dele.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/8815e381-94e2-4223-9a6e-275dfc2a451c/SuzanneSimard_2016T-embed.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/8815e381-94e2-4223-9a6e-275dfc2a451c/SuzanneSimard_2016T-embed.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-041",
    "code": "TED-041",
    "order": 41,
    "lote": 9,
    "titlePt": "Como grandes líderes inspiram ação",
    "titleOriginal": "How great leaders inspire action",
    "speaker": "Simon Sinek",
    "year": 2009,
    "slug": "simon_sinek_how_great_leaders_inspire_action",
    "directUrl": "https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/simon_sinek_how_great_leaders_inspire_action",
    "transcriptUrl": "https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action/transcript?language=pt-br",
    "thesis": "Simon Sinek apresenta o \"Círculo Dourado\" (Porquê, Como, O Que). Ele argumenta biologicamente que a maioria das organizações comunica de fora para dentro (O Que -> Porquê), falando ao neocórtex (razão/linguagem), o que não gera comportamento. Líderes inspiradores (como Apple ou Martin Luther King) comunicam de dentro para fora (Porquê -> O Que), falando diretamente ao sistema límbico (sentimentos/confiança/tomada de decisão). As pessoas não compram o que você faz, compram o porquê você faz.",
    "insights": [
      "O sistema límbico controla o comportamento e a tomada de decisão, mas não a linguagem (\"sentimento visceral\").",
      "A \"Lei da Difusão da Inovação\": para atingir a massa crítica, você precisa primeiro conquistar os inovadores que acreditam no seu \"Porquê\".",
      "Liderança é sobre crença, não apenas estratégia."
    ],
    "quotePt": "As pessoas não compram o que você faz; elas compram o porquê você faz isso. E o que você faz simplesmente prova aquilo em que você acredita. [...] O objetivo não é fazer negócios com todo mundo que precisa do que você tem. O objetivo é fazer negócios com pessoas que acreditam no que você acredita.",
    "permaPillars": [
      "M"
    ],
    "permaLabel": "Significado (Meaning).",
    "permaJustification": "A definição absoluta de propósito organizacional e pessoal como motor de ação.",
    "fibDomain": "Boa Governança e Padrão de Vida.",
    "fibJustification": "Estabelece a base para lideranças éticas e alinhadas com valores profundos.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Transformação da cultura corporativa para ambientes de trabalho com propósito.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/04916ee6e81065c8333e6546184af512eee37bbe_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/04916ee6e81065c8333e6546184af512eee37bbe_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-042",
    "code": "TED-042",
    "order": 42,
    "lote": 9,
    "titlePt": "O quebra-cabeça da motivação",
    "titleOriginal": "The puzzle of motivation",
    "speaker": "Dan Pink",
    "year": 2009,
    "slug": "dan_pink_the_puzzle_of_motivation",
    "directUrl": "https://www.ted.com/talks/dan_pink_the_puzzle_of_motivation",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/dan_pink_the_puzzle_of_motivation",
    "transcriptUrl": "https://www.ted.com/talks/dan_pink_the_puzzle_of_motivation/transcript?language=pt-br",
    "thesis": "O analista de carreira Dan Pink demonstra, através do \"Problema da Vela\" (Duncker), que as recompensas tradicionais (cenoura e chicote) funcionam apenas para tarefas mecânicas. Para tarefas cognitivas e criativas, recompensas financeiras pioram o desempenho porque estreitam o foco. A nova ciência da motivação intrínseca baseia-se em três pilares: Autonomia (o desejo de dirigir nossas próprias vidas), Maestria (o desejo de melhorar em algo que importa) e Propósito (fazer algo maior que nós mesmos).",
    "insights": [
      "Há uma incompatibilidade entre o que a ciência sabe e o que as empresas fazem.",
      "Incentivos contingentes (\"se você fizer isso, ganha aquilo\") matam a criatividade.",
      "O futuro do trabalho depende da motivação intrínseca (fazer porque importa)."
    ],
    "quotePt": "O segredo para o alto desempenho não está em recompensas e punições, mas naquela força intrínseca invisível. A vontade de fazer as coisas por elas mesmas. A vontade de fazer as coisas porque elas têm importância.",
    "permaPillars": [
      "E",
      "M"
    ],
    "permaLabel": "Engajamento (Autonomia/Maestria) e Significado (Propósito).",
    "permaJustification": "Mapeia diretamente os motivadores psicológicos que geram o estado de Flow no trabalho.",
    "fibDomain": "Uso do Tempo e Padrão de Vida.",
    "fibJustification": "Qualidade da experiência laboral e satisfação no emprego.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Fundamental para desenhar políticas de RH humanizadas e produtivas.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/110884_800x600.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/110884_800x600.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-043",
    "code": "TED-043",
    "order": 43,
    "lote": 9,
    "titlePt": "Esqueça a hierarquia no trabalho",
    "titleOriginal": "Forget the pecking order at work",
    "speaker": "Margaret Heffernan",
    "year": 2015,
    "slug": "margaret_heffernan_forget_the_pecking_order_at_work",
    "directUrl": "https://www.ted.com/talks/margaret_heffernan_forget_the_pecking_order_at_work",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/margaret_heffernan_forget_the_pecking_order_at_work",
    "transcriptUrl": "https://www.ted.com/talks/margaret_heffernan_forget_the_pecking_order_at_work/transcript?language=pt-br",
    "thesis": "Margaret Heffernan usa o experimento das \"Supergalinhas\" (Superchickens) de William Muir para destruir o mito de que o sucesso vem de reunir os maiores talentos individuais e fazê-los competir. O bando de supergalinhas se matou; o bando cooperativo prosperou. Ela mostra que o \"Capital Social\" (a confiança e ajuda mútua entre colegas) é o que realmente gera inovação e resiliência. O tempo gasto conversando na máquina de café não é desperdício, é a argamassa que segura a empresa.",
    "insights": [
      "A ajuda mútua é mais preditiva de sucesso do que a inteligência individual.",
      "Nenhuma ideia nasce pronta; ela precisa de generosidade social para crescer.",
      "Empresas sem \"ordem de bicada\" (hierarquia rígida) são mais produtivas."
    ],
    "quotePt": "O que importa é a argamassa, não apenas os tijolos. [...] Capital social é o que dá às empresas ímpeto e o que faz com que sejam robustas. [...] O que isso significa? Significa que o tempo é tudo, porque o capital social constrói-se com o tempo.",
    "permaPillars": [
      "R"
    ],
    "permaLabel": "Relacionamentos (Relationships).",
    "permaJustification": "Prova que a conexão social é o substrato da produtividade coletiva.",
    "fibDomain": "Vitalidade Comunitária.",
    "fibJustification": "Aplicação direta de conceitos de comunidade dentro de organizações econômicas.",
    "odsLabel": "ODS 17 - Parcerias e Meios de Implementação (Colaboração).",
    "odsNumbers": [
      17
    ],
    "odsJustification": "Fomenta a cultura de cooperação em vez de competição destrutiva.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/7f117aeb440b9bc0868e535ebecf676d04adbd62_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/7f117aeb440b9bc0868e535ebecf676d04adbd62_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-044",
    "code": "TED-044",
    "order": 44,
    "lote": 9,
    "titlePt": "O segredo feliz para trabalhar melhor",
    "titleOriginal": "The happy secret to better work",
    "speaker": "Shawn Achor",
    "year": 2011,
    "slug": "shawn_achor_the_happy_secret_to_better_work",
    "directUrl": "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/shawn_achor_the_happy_secret_to_better_work",
    "transcriptUrl": "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work/transcript?language=pt-br",
    "thesis": "O psicólogo positivo Shawn Achor argumenta que temos a fórmula do sucesso invertida. A sociedade diz: \"Se eu trabalhar muito, terei sucesso, e se tiver sucesso, serei feliz\". Mas o cérebro funciona ao contrário: a felicidade (dopamina) liga os centros de aprendizagem. Quando estamos positivos, nosso cérebro tem uma \"Vantagem da Felicidade\" (Happiness Advantage), performando 31% melhor do que quando negativo, neutro ou estressado.",
    "insights": [
      "90% da felicidade a longo prazo é prevista pela maneira como seu cérebro processa o mundo, não pelo mundo externo.",
      "Apenas 25% do sucesso profissional é previsto pelo QI; 75% é otimismo, conexão social e gestão de estresse.",
      "Podemos treinar o cérebro para o otimismo em 21 dias (gratidão, diário, exercício)."
    ],
    "quotePt": "Se a felicidade estiver do lado oposto do sucesso, o seu cérebro nunca chega lá. [...] Mas se elevarmos o nível de positividade de alguém no presente, o cérebro experimenta o que chamamos de vantagem da felicidade.",
    "permaPillars": [
      "P",
      "A"
    ],
    "permaLabel": "Emoções Positivas (Positive Emotions) e Realização.",
    "permaJustification": "Conecta a neuroquímica do afeto positivo diretamente à performance (Realização).",
    "fibDomain": "Bem-estar Psicológico.",
    "fibJustification": "Valida o bem-estar como pré-requisito para o desenvolvimento econômico, não consequência.",
    "odsLabel": "ODS 3 - Saúde e Bem-estar e ODS 8.",
    "odsNumbers": [
      3,
      8
    ],
    "odsJustification": "Integra saúde mental e produtividade econômica.",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/e02ed13dcc2684221ce59429a722479dd13661fb_2880x1620.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/e02ed13dcc2684221ce59429a722479dd13661fb_2880x1620.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  },
  {
    "id": "ted-045",
    "code": "TED-045",
    "order": 45,
    "lote": 9,
    "titlePt": "O que nos faz sentir bem com nosso trabalho?",
    "titleOriginal": "What makes us feel good about our work?",
    "speaker": "Dan Ariely",
    "year": 2012,
    "slug": "dan_ariely_what_makes_us_feel_good_about_our_work",
    "directUrl": "https://www.ted.com/talks/dan_ariely_what_makes_us_feel_good_about_our_work",
    "embedUrl": "https://embed.ted.com/talks/lang/pt-br/dan_ariely_what_makes_us_feel_good_about_our_work",
    "transcriptUrl": "https://www.ted.com/talks/dan_ariely_what_makes_us_feel_good_about_our_work/transcript?language=pt-br",
    "thesis": "Dan Ariely apresenta experimentos engenhosos (como a construção de Legos Bionicles) para provar que a motivação no trabalho não é apenas dinheiro ou alegria, mas \"Significado\". Quando o trabalho de uma pessoa é destruído na frente dela (Condição de Sísifo), a motivação colapsa, mesmo pagando o mesmo. Ele mostra que o reconhecimento e a sensação de progresso são essenciais. Ignorar o desempenho de alguém é quase tão ruim quanto triturar seu trabalho.",
    "insights": [
      "A \"Desvalorização do trabalho\" mata a motivação instantaneamente.",
      "O \"Efeito IKEA\": amamos mais aquilo em que colocamos esforço e trabalho duro.",
      "Significado é barato de dar (reconhecimento), mas muito caro de tirar (desmotivação)."
    ],
    "quotePt": "Quando pensamos em trabalho, geralmente pensamos em motivação e pagamento como a mesma coisa, mas a realidade é que provavelmente deveríamos adicionar todo tipo de coisas: significado, criação, desafios, propriedade, identidade, orgulho.",
    "permaPillars": [
      "M",
      "A"
    ],
    "permaLabel": "Significado (Meaning) e Realização.",
    "permaJustification": "Demonstra experimentalmente a necessidade humana de ver sentido e fruto no próprio esforço.",
    "fibDomain": "Uso do Tempo e Bem-estar Psicológico.",
    "fibJustification": "Qualidade psicológica do tempo investido no trabalho.",
    "odsLabel": "ODS 8 - Trabalho Decente e Crescimento Econômico.",
    "odsNumbers": [
      8
    ],
    "odsJustification": "Define \"Trabalho Decente\" não apenas como remunerado, mas como digno e significativo. Fim do Lote 9. Deseja que eu proceda com o mapeamento do Lote 10 (Vídeos 46 a 50), finalizando com \"Educação Positiva e Parentalidade Consciente\" (ex: Julie Lythcott-Haims, Rita Pierson, Carol Dweck)?",
    "videoProvider": "ted",
    "thumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/e15921c40cf97c7ced77eedd51eb9eaa75d29980_1600x1200.jpg?quality=85&w=640",
    "fallbackThumbnailUrl": "https://pi.tedcdn.com/r/pe.tedcdn.com/images/ted/e15921c40cf97c7ced77eedd51eb9eaa75d29980_1600x1200.jpg?op=%5E&c=560%2C315&gravity=t&u%5Br%5D=2&u%5Bs%5D=0.5&u%5Ba%5D=0.8&u%5Bt%5D=0.03&quality=80&w=560&h=315"
  }
];
