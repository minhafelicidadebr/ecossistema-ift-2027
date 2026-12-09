export interface TedQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TedFlashcard {
  id: string;
  front: string;
  back: string;
}

export interface TedLearningPack {
  talkId: string;
  reflectionQuestion: string;
  rewirement: {
    theme: string;
    action: string;
    challenge: string;
    durationLabel: string;
  };
  quiz: TedQuizQuestion[];
  flashcards: TedFlashcard[];
}

export const TED_LEARNING_PACKS_PART_1: Record<string, TedLearningPack> = {
  "ted-001": {
    talkId: "ted-001",
    reflectionQuestion: "Entre Vida Agradável (prazer), Vida Engajada (Flow) e Vida Significativa (propósito), qual tem recebido menos tempo na sua semana?",
    rewirement: {
      theme: "Forças de Assinatura em Ação",
      action: "Uso Intencional de 1 Força Pessoal",
      challenge: "Escolha uma força natural sua (curiosidade, humor, criatividade ou bondade) e aplique-a de forma nova em uma tarefa escolar ou familiar hoje.",
      durationLabel: "5 min/dia",
    },
    quiz: [
      {
        id: "q_001_1",
        question: "Qual crítica central Martin Seligman faz aos 60 anos anteriores da psicologia tradicional?",
        options: [
          "Ela focou quase exclusivamente na doença mental e negligenciou o estudo científico das forças e do florescimento",
          "Ela estudou felicidade demais e esqueceu a depressão",
          "Ela provou que o prazer sensorial é o único fator de felicidade duradoura",
          "Ela concluiu que virtudes não podem ser treinadas em jovens",
        ],
        correctIndex: 0,
        explanation: "Seligman mostra que a psicologia precisa cuidar das fraquezas, mas também construir o melhor da vida: forças, engajamento e significado.",
      },
      {
        id: "q_001_2",
        question: "Dos três caminhos propostos por Seligman, quais têm maior correlação com satisfação de vida duradoura?",
        options: [
          "Apenas a Vida Agradável (busca contínua por prazer imediato)",
          "A Vida Engajada (Flow com forças pessoais) e a Vida Significativa (servir a algo maior)",
          "Apenas acumular bens de consumo na juventude",
          "Evitar qualquer desafio que exija concentração",
        ],
        correctIndex: 1,
        explanation: "O prazer isolado sofre rápida adaptação; engajamento e significado constroem satisfação profunda e sustentável.",
      },
      {
        id: "q_001_3",
        question: "Qual conceito Seligman apresenta como porta de entrada para o Engajamento (Flow)?",
        options: [
          "Copiar exatamente o talento dos colegas mais populares",
          "Identificar e aplicar suas Forças de Assinatura (Signature Strengths)",
          "Fazer apenas tarefas mecânicas sem esforço",
          "Ignorar qualquer emoção desconfortável",
        ],
        correctIndex: 1,
        explanation: "Usar suas Forças de Assinatura em desafios reais é o caminho mais direto para entrar em Flow e contribuir com sentido.",
      },
    ],
    flashcards: [
      { id: "f_001_1", front: "Os 3 caminhos para a felicidade segundo Martin Seligman", back: "1) Vida Agradável (emoções positivas) · 2) Vida Engajada (Flow via forças) · 3) Vida Significativa (servir a algo maior que o ego)." },
      { id: "f_001_2", front: "O que muda com a Psicologia Positiva?", back: "Ela amplia a psicologia para além de reparar danos: investiga cientificamente forças, virtudes e condições que fazem a vida valer a pena." },
      { id: "f_001_3", front: "Por que a Vida Agradável sozinha não basta?", back: "Porque prazeres sensoriais se adaptam rápido e têm forte componente hereditário; significado e engajamento multiplicam a satisfação real." },
    ],
  },
  "ted-002": {
    talkId: "ted-002",
    reflectionQuestion: "Em qual atividade da sua rotina o tempo parece voar sem você olhar o celular — e como proteger 25 minutos dela nesta semana?",
    rewirement: {
      theme: "Engenharia do Canal do Flow",
      action: "Bloco de 20 min em Monotarefa",
      challenge: "Escolha uma atividade com desafio claro (estudo, música, desenho ou esporte), deixe o celular em outro cômodo e mergulhe por 20 minutos sem interrupção.",
      durationLabel: "20 min",
    },
    quiz: [
      {
        id: "q_002_1",
        question: "Segundo Mihaly Csikszentmihalyi, em que ponto exato surge o estado de Flow?",
        options: [
          "Quando o desafio é muito alto e a habilidade é baixíssima",
          "No equilíbrio dinâmico entre alto desafio e alta habilidade, com foco total",
          "Quando estamos entediados rolando redes sociais",
          "Apenas quando ganhamos muito dinheiro por uma tarefa",
        ],
        correctIndex: 1,
        explanation: "Flow surge na zona de equilíbrio desafio-habilidade, onde ação e consciência se fundem e o senso de tempo se transforma.",
      },
      {
        id: "q_002_2",
        question: "O que acontece com o ego e a autocrítica durante uma experiência genuína de Flow?",
        options: [
          "A autocrítica fica ainda mais barulhenta e ansiosa",
          "A atenção é totalmente absorvida pela ação e a preocupação com o ego desaparece temporariamente",
          "A pessoa perde a capacidade de aprender",
          "O cérebro desliga todas as áreas motoras",
        ],
        correctIndex: 1,
        explanation: "Como o sistema nervoso tem largura de banda limitada (~110 bits/s), a imersão total silencia ruídos de ansiedade e ego.",
      },
      {
        id: "q_002_3",
        question: "Qual achado Csikszentmihalyi destaca sobre dinheiro e felicidade?",
        options: [
          "Quanto mais dinheiro, maior o Flow automaticamente",
          "Acima de um patamar básico de segurança, dinheiro extra traz pouco ganho de felicidade comparado à qualidade das experiências diárias",
          "Segurança material básica não importa nada",
          "Apenas artistas famosos conseguem entrar em Flow",
        ],
        correctIndex: 1,
        explanation: "Atendidas as necessidades materiais básicas, o diferencial do florescimento está no foco e na qualidade do uso do tempo.",
      },
    ],
    flashcards: [
      { id: "f_002_1", front: "Capacidade limitada de atenção segundo Csikszentmihalyi", back: "Processamos cerca de ~110 bits de informação por segundo; por isso não conseguimos sentir ansiedade social e total absorção ao mesmo tempo." },
      { id: "f_002_2", front: "Mapa do Flow: Ansiedade vs. Tédio vs. Fluxo", back: "Desafio alto + habilidade baixa = Ansiedade. Desafio baixo + habilidade alta = Tédio. Desafio alto + habilidade alta = Flow." },
      { id: "f_002_3", front: "O que significa experiência 'autotélica'?", back: "Uma atividade cuja recompensa está em fazê-la (vale a pena por si mesma), gerando motivação intrínseca profunda." },
    ],
  },
  "ted-003": {
    talkId: "ted-003",
    reflectionQuestion: "Qual relação importante da sua vida anda no modo 'depois eu mando mensagem' e merece um gesto real de atenção hoje?",
    rewirement: {
      theme: "Fitness Social (Harvard 85 Anos)",
      action: "1 Contato Genuíno Sem Tela Paralela",
      challenge: "Substitua uma troca rápida de emojis por uma conversa real de 5 minutos (ao vivo ou por áudio/ligação) perguntando com curiosidade como a pessoa está.",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_003_1",
        question: "Qual é a conclusão mais clara de quase 80+ anos do Estudo de Harvard liderado por Robert Waldinger?",
        options: [
          "Riqueza e fama na meia-idade são os maiores protetores contra doenças",
          "Bons relacionamentos nos mantêm mais felizes e fisicamente mais saudáveis",
          "Colesterol aos 50 anos prevê saúde aos 80 melhor que a qualidade dos vínculos",
          "Ter centenas de contatos superficiais elimina a solidão",
        ],
        correctIndex: 1,
        explanation: "A satisfação com os relacionamentos aos 50 anos foi um preditor mais forte de saúde aos 80 do que níveis de colesterol.",
      },
      {
        id: "q_003_2",
        question: "O que o Estudo de Harvard descobriu sobre solidão crônica?",
        options: [
          "Só afeta quem mora sozinho em áreas rurais",
          "É tóxica para a saúde física e cerebral, acelerando declínio mesmo quando se está cercado de pessoas",
          "Não tem nenhum impacto biológico mensurável",
          "Desaparece automaticamente ao ganhar mais seguidores",
        ],
        correctIndex: 1,
        explanation: "Solidão é uma desconexão subjetiva; conexões seguras funcionam como regulador biológico contra estresse crônico.",
      },
      {
        id: "q_003_3",
        question: "Segundo Waldinger, o que importa mais em relacionamentos saudáveis?",
        options: [
          "Nunca ter discordâncias ou discussões",
          "Qualidade e segurança emocional — saber que você pode contar com o outro nos momentos difíceis",
          "Quantidade máxima de amigos cadastrados",
          "Apenas herdar vínculos prontos sem manutenção",
        ],
        correctIndex: 1,
        explanation: "Casais e amigos felizes também discutem, mas mantêm a certeza básica de apoio mútuo e cuidado ativo.",
      },
    ],
    flashcards: [
      { id: "f_003_1", front: "As 3 grandes lições do Estudo de Harvard (Waldinger)", back: "1) Conexões sociais fazem bem e a solidão mata. 2) Qualidade importa mais que quantidade. 3) Bons vínculos protegem o corpo e a memória." },
      { id: "f_003_2", front: "Colesterol vs. Vínculos aos 50 anos", back: "No acompanhamento longitudinal de Harvard, quem estava mais satisfeito nos relacionamentos aos 50 anos chegou mais saudável aos 80." },
      { id: "f_003_3", front: "Por que a boa vida exige 'manutenção'?", back: "Porque relacionamentos são como músculos (fitness social): enfraquecem no piloto automático e florescem com atenção recorrente." },
    ],
  },
  "ted-004": {
    talkId: "ted-004",
    reflectionQuestion: "Lembra de uma frustração do passado que parecia o fim do mundo na hora, mas depois abriu um caminho inesperado? O que seu sistema imune psicológico fez ali?",
    rewirement: {
      theme: "Ativação da Felicidade Sintética",
      action: "Reenquadramento de 1 Plano B",
      challenge: "Escolha uma pequena contrariedade desta semana e escreva 2 aprendizados ou oportunidades reais que só apareceram por causa dela.",
      durationLabel: "4 min",
    },
    quiz: [
      {
        id: "q_004_1",
        question: "Qual a diferença entre 'felicidade natural' e 'felicidade sintética' segundo Dan Gilbert?",
        options: [
          "A sintética é falsa e inferior à natural",
          "A natural ocorre quando conseguimos o que queremos; a sintética é criada pelo nosso sistema imune psicológico quando NÃO conseguimos — e é igualmente real",
          "A natural dura para sempre e a sintética dura segundos",
          "Apenas ganhadores de loteria têm felicidade sintética",
        ],
        correctIndex: 1,
        explanation: "Gilbert prova que nossa mente sintetiza bem-estar genuíno frente a frustrações — nossa previsão emocional (Impact Bias) subestima essa resiliência.",
      },
      {
        id: "q_004_2",
        question: "O que o estudo clássico comparando ganhadores de loteria e pessoas com paraplegia um ano depois revelou?",
        options: [
          "Os dois grupos tendem a níveis muito mais próximos de felicidade do que nossa intuição prevê",
          "Ganhadores de loteria ficam 10x mais felizes para sempre",
          "Ninguém jamais se recupera de perdas",
          "Eventos externos definem 100% do bem-estar",
        ],
        correctIndex: 0,
        explanation: "O 'viés de impacto' exagera quanto tempo um evento bom ou ruim vai alterar nossa felicidade; nossa mente se adapta surpreendentemente bem.",
      },
      {
        id: "q_004_3",
        question: "Qual é o surpreendente inimigo da felicidade sintética nos experimentos de fotografia de Gilbert?",
        options: [
          "Decisões irreversíveis",
          "Excesso de reversibilidade (poder trocar de ideia o tempo todo paralisa a satisfação com o que escolhemos)",
          "Gostar de fotografia artística",
          "Pedir conselho a amigos",
        ],
        correctIndex: 1,
        explanation: "Quando uma escolha é irreversível, o cérebro entra em modo de valorização e sintetiza satisfação; quando tudo é trocável, ficamos presos na dúvida.",
      },
    ],
    flashcards: [
      { id: "f_004_1", front: "O que é o 'Sistema Imune Psicológico' (Dan Gilbert)?", back: "Um conjunto de processos cognitivos amplamente inconscientes que nos ajuda a mudar de perspectiva e reconstruir bem-estar após perdas." },
      { id: "f_004_2", front: "Por que temos tanto medo de errar escolhas?", back: "Porque superestimamos a diferença emocional entre futuros alternativos (Impact Bias) e esquecemos nossa capacidade de sintetizar felicidade." },
      { id: "f_004_3", front: "Liberdade de trocar de ideia vs. Satisfação", back: "Experimentos de Harvard mostram que alunos com escolha definitiva ficaram mais felizes com sua foto do que quem podia trocá-la." },
    ],
  },
  "ted-005": {
    talkId: "ted-005",
    reflectionQuestion: "Em que situação recente você vestiu uma 'armadura' de perfeccionismo com medo de parecer fraco — e como seria pedir ajuda com autenticidade?",
    rewirement: {
      theme: "Coragem da Imperfeição",
      action: "1 Pedido Honesto de Apoio",
      challenge: "Compartilhe uma dúvida ou dificuldade real com alguém de confiança sem tentar parecer '100% resolvido(a)' — observe como isso aproxima o vínculo.",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_005_1",
        question: "O que diferenciava as pessoas com forte senso de amor e pertencimento na pesquisa de Brené Brown?",
        options: [
          "Elas nunca sentiam medo ou vergonha",
          "Elas acreditavam ser dignas de pertencimento e praticavam a coragem de se mostrar imperfeitas (vulnerabilidade)",
          "Elas anestesiavam emoções difíceis para só sentir alegria",
          "Elas buscavam perfeição absoluta antes de se conectar",
        ],
        correctIndex: 1,
        explanation: "Brown descobriu que o senso de merecimento ('eu sou suficiente') e a coragem da vulnerabilidade são a base das conexões genuínas.",
      },
      {
        id: "q_005_2",
        question: "Por que tentar anestesiar apenas emoções difíceis (medo, vergonha, tristeza) sai pela culatra?",
        options: [
          "Porque não é possível anestesiar emoções seletivamente: ao bloquear a dor, bloqueamos também alegria, gratidão e pertencimento",
          "Porque apenas emoções negativas existem no cérebro",
          "Porque vulnerabilidade é sinal de fracasso pessoal",
          "Porque perfeccionismo elimina toda tristeza",
        ],
        correctIndex: 0,
        explanation: "O entorpecimento emocional é global: tentar não sentir dor desliga igualmente nossa capacidade de sentir alegria plena.",
      },
      {
        id: "q_005_3",
        question: "Segundo Brené Brown, a vulnerabilidade é fonte de quê?",
        options: [
          "Apenas fraqueza e risco desnecessário",
          "Inovação, criatividade, mudança, amor e pertencimento genuíno",
          "Isolamento social garantido",
          "Falta de responsabilidade escolar",
        ],
        correctIndex: 1,
        explanation: "Sem assumir o risco de ser visto de verdade, não há criação autêntica nem vínculo profundo.",
      },
    ],
    flashcards: [
      { id: "f_005_1", front: "Vergonha vs. Culpa na obra de Brené Brown", back: "Culpa diz 'eu errei algo' (pode gerar aprendizado); vergonha diz 'eu sou um erro' (desconecta e paralisa)." },
      { id: "f_005_2", front: "Por que o entorpecimento seletivo não existe?", back: "Quando anestesiamos vulnerabilidade e medo (com telas, perfeccionismo ou excessos), anestesiamos também alegria e gratidão." },
      { id: "f_005_3", front: "Etimologia de 'Coragem' destacada por Brown", back: "Vem do latim 'cor' (coração): contar a história de quem você é de coração aberto." },
    ],
  },
  "ted-006": {
    talkId: "ted-006",
    reflectionQuestion: "Quando um pensamento crítico dispara no seu dia, você consegue respirar 90 segundos antes de reagir no piloto automático?",
    rewirement: {
      theme: "Regra Fisiológica dos 90 Segundos",
      action: "Pausa Consciente de Presença",
      challenge: "Da próxima vez que a irritação ou ansiedade subir, observe a sensação no corpo por 90 segundos sem alimentar o pensamento — note a onda química baixar.",
      durationLabel: "2 min",
    },
    quiz: [
      {
        id: "q_006_1",
        question: "Que contraste funcional a neuroanatomista Jill Bolte Taylor vivenciou durante seu AVC no hemisfério esquerdo?",
        options: [
          "Hemisfério esquerdo focado em linguagem linear, tempo e separação; hemisfério direito focado no momento presente, sensoriedade e conexão",
          "Hemisfério esquerdo controla apenas o sono e o direito apenas matemática",
          "Os dois hemisférios não se comunicam nunca",
          "O cérebro adulto não possui neuroplasticidade",
        ],
        correctIndex: 0,
        explanation: "A experiência única de Taylor iluminou como o circuito analítico/verbal se diferencia da percepção presente e integrada.",
      },
      {
        id: "q_006_2",
        question: "Qual mensagem central Jill Bolte Taylor traz sobre nossa agência emocional?",
        options: [
          "Somos vítimas passivas dos nossos circuitos cerebrais",
          "Podemos escolher conscientemente quais circuitos mentais alimentar — sair do loop ansioso e acessar presença e paz",
          "Apenas cirurgias mudam padrões emocionais",
          "Pensar no passado o tempo todo aumenta a vitalidade",
        ],
        correctIndex: 1,
        explanation: "Temos poder de escolha momento a momento sobre qual circuito emocional praticamos e fortalecemos.",
      },
      {
        id: "q_006_3",
        question: "Como essa palestra conecta os pilares M (Significado) e V (Vitalidade)?",
        options: [
          "Ignorando o cérebro e focando só em produtividade",
          "Mostrando que a consciência neurobiológica do presente reduz o estresse crônico e desperta senso profundo de interconexão",
          "Recomendando trabalhar sem pausas",
          "Eliminando qualquer uso da linguagem",
        ],
        correctIndex: 1,
        explanation: "Autoconsciência cerebral une cuidado fisiológico (V) com pertencimento e sentido humano (M).",
      },
    ],
    flashcards: [
      { id: "f_006_1", front: "Insight central de Jill Bolte Taylor sobre presença", back: "O ruído mental incessante sobre passado/futuro pode ser pausado quando voltamos a atenção ao corpo e ao momento presente." },
      { id: "f_006_2", front: "Por que a recuperação de 8 anos de Taylor inspira jovens?", back: "Demonstra na prática a força da neuroplasticidade: o cérebro se reorganiza com paciência, treino e apoio." },
      { id: "f_006_3", front: "Aplicação da escolha de circuito no cotidiano escolar", back: "Notar quando o 'crítico interno' assume o microfone e redirecionar o foco para respiração, curiosidade e presença." },
    ],
  },
  "ted-007": {
    talkId: "ted-007",
    reflectionQuestion: "Se você treina um esporte ou instrumento para ficar bom, quantos minutos por semana dedica hoje para treinar serenidade e compaixão?",
    rewirement: {
      theme: "Treino Mental da Felicidade",
      action: "3 Minutos de Atenção & Benevolência",
      challenge: "Feche os olhos por 3 minutos, acompanhe a respiração e deseje mentalmente bem-estar genuíno a 1 amigo e a 1 pessoa com quem teve atrito leve.",
      durationLabel: "3 min/dia",
    },
    quiz: [
      {
        id: "q_007_1",
        question: "Como Matthieu Ricard define a felicidade autêntica em sua palestra?",
        options: [
          "Uma sequência ininterrupta de prazeres e euforia",
          "Um senso profundo de serenidade e plenitude que permeia a mente como um estado de ser treinável",
          "Um traço fixo determinado no nascimento",
          "Fugir de qualquer responsabilidade social",
        ],
        correctIndex: 1,
        explanation: "Ricard distingue prazer fugaz (que se esgota) de felicidade profunda (um modo de ser cultivado pela mente).",
      },
      {
        id: "q_007_2",
        question: "Por que Ricard compara o bem-estar mental a aprender a tocar piano ou praticar um esporte?",
        options: [
          "Porque só monges conseguem praticar",
          "Porque a neuroplasticidade permite treinar atenção, calma e compaixão com prática diária, transformando circuitos cerebrais",
          "Porque exige equipamentos caros",
          "Porque não precisa de repetição",
        ],
        correctIndex: 1,
        explanation: "Estudos neurocientíficos (como os de Richard Davidson com meditadores) confirmaram mudanças estruturais e funcionais com o treino mental.",
      },
      {
        id: "q_007_3",
        question: "Segundo Ricard, por que a obsessão egoísta ('eu, meu, para mim') produz sofrimento?",
        options: [
          "Porque nos torna hiper-vulneráveis a qualquer ameaça ao ego, enquanto a benevolência altruísta expande paz interior",
          "Porque altruísmo proíbe cuidar de si mesmo",
          "Porque o cérebro não gosta de pensar em objetivos",
          "Porque a meditação apaga a personalidade",
        ],
        correctIndex: 0,
        explanation: "A compaixão desloca o foco da defensividade egocêntrica para uma abertura mental serena e conectada.",
      },
    ],
    flashcards: [
      { id: "f_007_1", front: "Prazer vs. Felicidade Profunda (Matthieu Ricard)", back: "Prazer depende de estímulo externo e se esgota com repetição; felicidade profunda é uma habilidade interna que cresce com cultivo." },
      { id: "f_007_2", front: "O que significa 'treinamento da mente'?", back: "Dedicar poucos minutos diários para fortalecer atenção, equilíbrio emocional e compaixão, aproveitando a neuroplasticidade." },
      { id: "f_007_3", front: "Relação entre altruísmo e serenidade", back: "Pensar com benevolência no bem do outro reduz o ruído defensivo do ego e estabiliza emoções positivas." },
    ],
  },
  "ted-008": {
    talkId: "ted-008",
    reflectionQuestion: "Na próxima vez que sentir um aperto no peito antes de uma prova, você consegue checar se é 'ansiedade' ou 'energia + cansaço físico'?",
    rewirement: {
      theme: "Granularidade Emocional",
      action: "Nomear Emoções com Precisão",
      challenge: "Troque rótulos vagos ('tô mal' ou 'tô estressado') por palavras precisas (frustrado, sobrecarregado, inseguro, cansado) + cheque sono e hidratação.",
      durationLabel: "2 min",
    },
    quiz: [
      {
        id: "q_008_1",
        question: "Qual quebra de paradigma a neurocientista Lisa Feldman Barrett propõe sobre a origem das emoções?",
        options: [
          "Emoções são reações fixas e automáticas disparadas por 'botões' pré-instalados no cérebro",
          "Emoções são previsões construídas pelo cérebro ao dar sentido às sensações internas do corpo (interocepção) + contexto + experiências passadas",
          "Emoções não têm relação nenhuma com o corpo físico",
          "Expressões faciais têm significado universal idêntico em 100% dos casos",
        ],
        correctIndex: 1,
        explanation: "Na Teoria da Emoção Construída, seu cérebro é um arquiteto preditivo, não um refém passivo de circuitos rígidos.",
      },
      {
        id: "q_008_2",
        question: "Por que cuidar do 'orçamento corporal' (sono, água, alimentação, movimento) muda suas emoções segundo Barrett?",
        options: [
          "Porque desconforto físico é frequentemente interpretado pelo cérebro como tristeza, raiva ou ansiedade",
          "Porque o corpo e a mente funcionam separados",
          "Apenas para atletas profissionais",
          "Não existe relação entre orçamento corporal e humor",
        ],
        correctIndex: 0,
        explanation: "Um coração acelerado ou cansaço metabólico pode ser lido como 'pânico' ou apenas 'preciso descansar e beber água'.",
      },
      {
        id: "q_008_3",
        question: "O que significa aumentar sua 'granularidade emocional'?",
        options: [
          "Sentir menos emoções no geral",
          "Ampliar o vocabulário para diferenciar nuances emocionais, permitindo respostas mais precisas e maior regulação",
          "Esconder sentimentos dos amigos",
          "Memorizar termos médicos complexos",
        ],
        correctIndex: 1,
        explanation: "Quanto mais preciso o conceito emocional que seu cérebro usa, mais eficaz é o plano de ação que ele consegue escolher.",
      },
    ],
    flashcards: [
      { id: "f_008_1", front: "Teoria da Emoção Construída (Lisa Feldman Barrett)", back: "Emoções não 'acontecem com você' como reflexos fixos — seu cérebro as constrói combinando sensações corporais, memória e contexto." },
      { id: "f_008_2", front: "O que é 'Orçamento Corporal' (Body Budget)?", back: "A gestão de energia física (sono, nutrição, movimento, estresse). Déficit no orçamento corporal gera mal-estar que o cérebro pode rotular como ansiedade." },
      { id: "f_008_3", front: "Poder prático de aprender novas palavras emocionais", back: "Mais granularidade = mais ferramentas para o cérebro prever, regular e agir com autonomia." },
    ],
  },
  "ted-009": {
    talkId: "ted-009",
    reflectionQuestion: "Qual movimento simples de 15 a 30 minutos (caminhada, dança, pedal ou esporte) você realmente gosta de fazer para blindar seu cérebro nesta semana?",
    rewirement: {
      theme: "Dose Neuroprotetora de Movimento",
      action: "15–30 min de Movimento Aeróbico",
      challenge: "Antes de uma sessão pesada de estudos, faça 15 minutos de caminhada rápida ou dança para ativar dopamina, serotonina e foco pré-frontal.",
      durationLabel: "15–30 min",
    },
    quiz: [
      {
        id: "q_009_1",
        question: "Qual efeito IMEDIATO uma única sessão de exercício produz no cérebro, segundo Wendy Suzuki?",
        options: [
          "Aumenta imediatamente dopamina, serotonina e noradrenalina, melhorando humor e foco por até 2 horas",
          "Causa queda de atenção imediata",
          "Só gera mudanças após 1 ano de academia",
          "Diminui o volume do hipocampo",
        ],
        correctIndex: 0,
        explanation: "Um único treino já funciona como um banho neuroquímico natural de bem-estar, atenção e tempo de reação.",
      },
      {
        id: "q_009_2",
        question: "Quais duas áreas cerebrais críticas o exercício regular fortalece e aumenta de volume a longo prazo?",
        options: [
          "Hipocampo (memória de longo prazo) e Córtex Pré-Frontal (foco, tomada de decisão e regulação emocional)",
          "Apenas o córtex visual",
          "Somente os nervos periféricos das pernas",
          "Nenhuma área cerebral muda na juventude",
        ],
        correctIndex: 0,
        explanation: "Essas são justamente as áreas mais importantes para aprendizagem escolar e mais vulneráveis ao estresse e envelhecimento.",
      },
      {
        id: "q_009_3",
        question: "Qual é a dose mínima prática recomendada por Wendy Suzuki para colher benefícios cerebrais consistentes?",
        options: [
          "Correr maratonas todos os dias",
          "3 a 4 sessões por semana de ~30 minutos de exercício aeróbico que eleve a frequência cardíaca",
          "Apenas 5 minutos por mês",
          "Treinar somente aos domingos à noite",
        ],
        correctIndex: 1,
        explanation: "Não é preciso virar triatleta: movimento aeróbico regular e prazeroso (caminhada acelerada, dança, esporte) já transforma o cérebro.",
      },
    ],
    flashcards: [
      { id: "f_009_1", front: "Banho neuroquímico imediato do exercício (Wendy Suzuki)", back: "Uma única sessão eleva dopamina, serotonina e noradrenalina — elevando humor e foco por cerca de 2 horas." },
      { id: "f_009_2", front: "Efeito 'poupança neural' no Hipocampo e Pré-Frontal", back: "Exercício regular estimula novas células no hipocampo e fortalece o córtex pré-frontal, criando uma reserva contra estresse e declínio cognitivo." },
      { id: "f_009_3", front: "Dose prática para estudantes", back: "3 a 4x por semana, ~30 min elevando batimentos (vale caminhada rápida, futsal, dança, bike ou pular corda)." },
    ],
  },
  "ted-010": {
    talkId: "ted-010",
    reflectionQuestion: "Qual 'semáforo vermelho' do seu dia (espera na fila, ônibus ou intervalo) você pode transformar no método Parar · Olhar · Ir da gratidão?",
    rewirement: {
      theme: "Método Parar · Olhar · Ir",
      action: "3 Pausas de Gratidão por Oportunidade",
      challenge: "Escolha um gatilho diário (ex.: beber água ou sair da aula), pare por 5 segundos, perceba 1 oportunidade presente ali e aja com consciência.",
      durationLabel: "2 min/dia",
    },
    quiz: [
      {
        id: "q_010_1",
        question: "Qual inversão central o monge David Steindl-Rast propõe sobre felicidade e gratidão?",
        options: [
          "Apenas pessoas já felizes conseguem ser gratas",
          "Não é a felicidade que nos torna gratos; é a gratidão que nos torna felizes",
          "Devemos ser gratos inclusive por injustiças e tragédias",
          "Gratidão significa aceitar tudo sem nunca agir",
        ],
        correctIndex: 1,
        explanation: "A gratidão é a causa ativa que abre nossa percepção para o valor do momento presente e gera alegria duradoura.",
      },
      {
        id: "q_010_2",
        question: "Qual nuance ética importante Steindl-Rast destaca sobre momentos difíceis?",
        options: [
          "Não precisamos ser gratos por TUDO (como violência ou dor), mas podemos ser gratos EM cada momento pela oportunidade de aprender, cuidar ou agir",
          "Devemos agradecer por tudo sem distinção",
          "Gratidão só vale quando não existem problemas",
          "É impossível sentir gratidão em dias nublados",
        ],
        correctIndex: 0,
        explanation: "Essa distinção protege contra positividade tóxica: somos gratos pela oportunidade presente em cada momento, não pelo sofrimento em si.",
      },
      {
        id: "q_010_3",
        question: "Quais são os 3 passos práticos do método simples de gratidão ensinado na palestra?",
        options: [
          "Correr, Acumular, Comparar",
          "Parar, Olhar e Ir (Stop, Look, Go)",
          "Falar, Postar e Esquecer",
          "Planejar, Criticar e Esperar",
        ],
        correctIndex: 1,
        explanation: "Parar a pressa automática, olhar com os sentidos para a oportunidade do momento e ir — agir em resposta a ela.",
      },
    ],
    flashcards: [
      { id: "f_010_1", front: "Fórmula da Gratidão Ativa (David Steindl-Rast)", back: "Parar (quebrar a pressa) → Olhar (perceber a oportunidade real do agora) → Ir (fazer algo construtivo com ela)." },
      { id: "f_010_2", front: "Grato POR tudo vs. Grato EM cada momento", back: "Não agradecemos pela dor ou injustiça, mas pela oportunidade de resposta, aprendizado ou solidariedade presente em cada momento." },
      { id: "f_010_3", front: "Por que a gratidão reduz o medo e a escassez?", back: "Um mundo grato percebe suficiência e compartilhamento em vez de competição ansiosa por sempre querer mais." },
    ],
  },
  "ted-011": {
    talkId: "ted-011",
    reflectionQuestion: "Em qual decisão cotidiana (série para ver, roupa, tema de trabalho ou curso) o excesso de opções está roubando sua paz e energia?",
    rewirement: {
      theme: "De Maximizador para 'Suficientista'",
      action: "Limite de 3 Opções",
      challenge: "Na próxima decisão pequena do dia, defina apenas 2 critérios importantes, olhe no máximo 3 alternativas e escolha a primeira que atender bem — sem voltar atrás.",
      durationLabel: "3 min",
    },
    quiz: [
      {
        id: "q_011_1",
        question: "O que define o 'Paradoxo da Escolha' apresentado pelo psicólogo Barry Schwartz?",
        options: [
          "Quanto mais opções existem, sempre mais felizes ficamos",
          "Além de certo ponto, o excesso de opções gera paralisia decisória e MENOR satisfação com o que escolhemos",
          "Não ter liberdade de escolha é o ideal para o bem-estar",
          "Apenas adultos sofrem com excesso de opções",
        ],
        correctIndex: 1,
        explanation: "Mais opções aumentam o custo de oportunidade imaginado, o arrependimento antecipado e a autoculpa se o resultado não for perfeito.",
      },
      {
        id: "q_011_2",
        question: "Por que 'maximizadores' (quem busca a opção absoluta perfeita) costumam ser menos felizes que 'satisficers' (quem busca o bom o suficiente)?",
        options: [
          "Porque maximizadores gastam energia exaustiva comparando alternativas e ficam remoendo o que deixaram para trás",
          "Porque satisficers não têm padrões nenhum",
          "Porque maximizadores nunca conseguem decidir nada",
          "Não existe diferença emocional entre os dois perfis",
        ],
        correctIndex: 0,
        explanation: "Altas expectativas + comparação infinita transformam uma boa escolha em sensação de derrota.",
      },
      {
        id: "q_011_3",
        question: "Segundo Schwartz, qual é o 'segredo da felicidade' frente às expectativas?",
        options: [
          "Ter expectativas irreais de perfeição em tudo",
          "Calibrar expectativas realistas e aceitar limites saudáveis de escolha para saborear o que se tem",
          "Comprar sempre o item mais caro da prateleira",
          "Nunca tomar nenhuma decisão",
        ],
        correctIndex: 1,
        explanation: "Expectativas calibradas criam espaço para surpresas positivas e gratidão, reduzindo arrependimento crônico.",
      },
    ],
    flashcards: [
      { id: "f_011_1", front: "Os 2 efeitos negativos do excesso de escolha (Barry Schwartz)", back: "1) Paralisia (dificuldade de agir) · 2) Insatisfação mesmo após escolher (arrependimento, custo de oportunidade e autoculpa)." },
      { id: "f_011_2", front: "Maximizador vs. Satisficer (Suficientista)", back: "Maximizador exige a melhor opção do universo e sofre comparando. Satisficer define critérios claros e fica feliz com o que atende bem." },
      { id: "f_011_3", front: "Como aplicar na rotina digital jovem?", back: "Reduzir opções artificiais (escolher 1 playlist, 1 método de estudo, 3 referências) devolve foco e calma." },
    ],
  },
  "ted-012": {
    talkId: "ted-012",
    reflectionQuestion: "Nas suas últimas férias ou projetos, você tomou decisões pensando no bem-estar do momento presente ou na 'foto/história' que ia contar depois?",
    rewirement: {
      theme: "Equilíbrio Experiência × Memória",
      action: "Design de um Bom Final (Pico-Fim)",
      challenge: "Ao encerrar um dia de estudos ou encontro com amigos, crie um fechamento positivo intencional de 3 minutos (uma música, agradecimento ou resumo do que avançou).",
      durationLabel: "3 min",
    },
    quiz: [
      {
        id: "q_012_1",
        question: "Quais são os 'dois eus' que o Nobel Daniel Kahneman distingue dentro da nossa mente?",
        options: [
          "O Eu Racional e o Eu Preguiçoso",
          "O Eu que Experimenta (vive o presente momento a momento) e o Eu que Lembra (mantém a narrativa e toma decisões)",
          "O Eu Escolar e o Eu Familiar",
          "O Eu Genético e o Eu Financeiro",
        ],
        correctIndex: 1,
        explanation: "Kahneman mostra que o que gera prazer no presente nem sempre é o mesmo que gera satisfação ao olhar para a história da vida.",
      },
      {
        id: "q_012_2",
        question: "O que estabelece a Regra do Pico-Fim (Peak-End Rule) descoberta por Kahneman?",
        options: [
          "Lembramos cada minuto de uma experiência com peso exatamente igual",
          "O Eu que Lembra avalia uma experiência principalmente pelo seu momento de pico e pelo seu final, quase ignorando a duração total",
          "Experiências mais longas são sempre lembradas como piores",
          "Só o primeiro minuto importa na memória",
        ],
        correctIndex: 1,
        explanation: "Um final ruim pode estragar a memória de férias ótimas — e um encerramento positivo eleva muito a avaliação retrospectiva.",
      },
      {
        id: "q_012_3",
        question: "Por que a distinção de Kahneman é vital para políticas públicas e escolhas de vida?",
        options: [
          "Porque mostra que precisamos cuidar tanto da qualidade do dia a dia (afeto diário) quanto da construção de metas e significado (satisfação com a vida)",
          "Porque prova que memórias não importam",
          "Porque diz que apenas renda anual importa",
          "Porque elimina a necessidade de descanso",
        ],
        correctIndex: 0,
        explanation: "Florescer exige equilibrar Hedonia (como você se sente hoje) e Eudaimonia (a história de sentido que você constrói).",
      },
    ],
    flashcards: [
      { id: "f_012_1", front: "Eu que Experimenta vs. Eu que Lembra (Daniel Kahneman)", back: "O Eu que Experimenta pergunta 'como me sinto agora?'. O Eu que Lembra pergunta 'como foi minha história?' — e é ele quem escolhe nossas férias e metas." },
      { id: "f_012_2", front: "Negligência da Duração + Regra do Pico-Fim", back: "Nossa memória não calcula média minuto a minuto: ela grava o ápice emocional e o desfecho da experiência." },
      { id: "f_012_3", front: "Armadilha das 'memórias antecipadas' nas redes", back: "Às vezes passamos tanto tempo filmando para o Eu que Lembra (postar) que esquecemos de viver o momento com o Eu que Experimenta." },
    ],
  },
  "ted-013": {
    talkId: "ted-013",
    reflectionQuestion: "Qual 'opção padrão' (notificações ligadas, autoplay, apps na primeira tela) está tomando decisões no seu lugar todos os dias?",
    rewirement: {
      theme: "Arquitetura de Escolha a Seu Favor",
      action: "Redesenhar 2 Padrões do Ambiente",
      challenge: "Desative o autoplay de vídeos e mova o app que mais rouba seu foco para a última tela do celular, deixando um livro ou meta visível na mesa.",
      durationLabel: "4 min",
    },
    quiz: [
      {
        id: "q_013_1",
        question: "O que o economista comportamental Dan Ariely demonstra usando ilusões de ótica como metáfora?",
        options: [
          "Nossos erros de decisão são raros e aleatórios",
          "Assim como temos ilusões visuais previsíveis, somos 'previsivelmente irracionais' nas nossas decisões — e entender isso permite desenhar ambientes melhores",
          "Apenas pessoas sem estudo caem em vieses cognitivos",
          "Intuição pura sempre vence dados científicos",
        ],
        correctIndex: 1,
        explanation: "Conhecer nossos limites cognitivos não é pessimismo: é a chave para criar salvaguardas e arquiteturas de escolha mais inteligentes.",
      },
      {
        id: "q_013_2",
        question: "O que o famoso estudo sobre doação de órgãos em países europeus citado por Ariely provou?",
        options: [
          "Países vizinhos têm culturas radicalmente opostas sobre generosidade",
          "A 'opção padrão' (default) no formulário exerce influência gigantesca sobre nossas escolhas, mesmo em decisões importantes",
          "Formulários não alteram comportamento humano",
          "As pessoas leem cada linha de contratos com atenção perfeita",
        ],
        correctIndex: 1,
        explanation: "Quando a decisão é complexa, tendemos fortemente a aceitar o padrão pré-selecionado pelo ambiente.",
      },
      {
        id: "q_013_3",
        question: "Como o 'efeito chamariz' (opção isca) distorce nossas escolhas de compra ou estudo?",
        options: [
          "Uma terceira opção aparentemente inútil serve de referência fácil para nos empurrar para a opção mais cara ou mais chamativa",
          "Ele sempre nos ajuda a economizar dinheiro",
          "Ele elimina a comparação relativa",
          "Só funciona em compras de imóveis",
        ],
        correctIndex: 0,
        explanation: "Não sabemos o valor absoluto das coisas — julgamos por comparação relativa, o que torna a consciência crítica essencial.",
      },
    ],
    flashcards: [
      { id: "f_013_1", front: "Previsivelmente Irracionais (Dan Ariely)", back: "Nossos vieses de decisão são sistemáticos e repetíveis — assim como ilusões ópticas, continuam operando mesmo quando sabemos que existem." },
      { id: "f_013_2", front: "Poder dos Defaults (Opções Padrão)", back: "Mudar o padrão do ambiente (ex.: deixar água na mesa e celular longe) exige menos força de vontade e gera melhores hábitos." },
      { id: "f_013_3", front: "Efeito Chamariz (Decoy Effect)", back: "Comparar opções lado a lado pode induzir escolhas que não faríamos isoladamente; perguntar 'eu realmente preciso disso?' quebra a armadilha." },
    ],
  },
  "ted-014": {
    talkId: "ted-014",
    reflectionQuestion: "Quais das '5 Maneiras para o Bem-Estar' (Conectar, Ser Ativo, Observar, Aprender, Doar) você pode fortalecer hoje sem aumentar seu consumo material?",
    rewirement: {
      theme: "5 Maneiras para o Bem-Estar (HPI)",
      action: "Checklist Sustentável do Dia",
      challenge: "Pratique pelo menos 2 das 5 ações hoje: conectar com alguém, movimentar o corpo, notar a natureza ao redor, aprender algo curioso ou fazer um gesto generoso.",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_014_1",
        question: "Qual fórmula o Índice do Planeta Feliz (Happy Planet Index) de Nic Marks usa para avaliar o sucesso de um país?",
        options: [
          "Apenas PIB per capita multiplicado por exportações",
          "Eficiência ecológica: quanto bem-estar e longevidade um país gera por unidade de pegada ecológica (recursos naturais consumidos)",
          "Número de indústrias pesadas por habitante",
          "Apenas taxa de crescimento do consumo de energia",
        ],
        correctIndex: 1,
        explanation: "O HPI mostra que é possível alcançar vidas longas e felizes sem destruir os limites ecológicos do planeta (ex.: Costa Rica).",
      },
      {
        id: "q_014_2",
        question: "Quais são as '5 Maneiras para o Bem-Estar' baseadas em evidência citadas por Nic Marks?",
        options: [
          "Comprar, Competir, Acumular, Correr, Comparar",
          "Conectar-se, Ser Ativo, Observar (atenção plena), Continuar Aprendendo e Doar",
          "Isolar-se, Trabalhar 14h, Economizar tudo, Evitar erros, Dormir menos",
          "Apenas viajar para o exterior cinco vezes ao ano",
        ],
        correctIndex: 1,
        explanation: "As 5 ações têm baixíssimo impacto ecológico e altíssimo retorno comprovado em saúde mental e vitalidade comunitária.",
      },
      {
        id: "q_014_3",
        question: "Por que Nic Marks critica medir o progresso apenas pelo PIB?",
        options: [
          "Porque o PIB mede atividade econômica (inclusive desastres e excessos), mas não mede se estamos vivendo bem de forma sustentável",
          "Porque economia não tem nenhuma importância",
          "Porque o PIB mede apenas felicidade emocional",
          "Porque países ricos nunca têm problemas ecológicos",
        ],
        correctIndex: 0,
        explanation: "Indicadores como FIB e HPI complementam a economia colocando saúde humana e planeta no centro.",
      },
    ],
    flashcards: [
      { id: "f_014_1", front: "Equação do Happy Planet Index (Nic Marks)", back: "HPI ≈ (Expectativa de Vida × Bem-Estar Percebido) ÷ Pegada Ecológica. Mede prosperidade real dentro dos limites da Terra." },
      { id: "f_014_2", front: "As 5 Maneiras para o Bem-Estar (NEF)", back: "1) Conectar · 2) Ser Ativo · 3) Observar (Take Notice) · 4) Aprender · 5) Doar (Give)." },
      { id: "f_014_3", front: "Lição da Costa Rica no HPI", back: "Demonstrou altíssima expectativa de vida e bem-estar investindo em educação, saúde e energias renováveis com pegada ecológica muito menor." },
    ],
  },
  "ted-015": {
    talkId: "ted-015",
    reflectionQuestion: "Olhando para seu quarto, mochila ou celular: quais 5 'coisas' ou apps só geram ruído e podem ser editados hoje para liberar tempo e calma?",
    rewirement: {
      theme: "Edição Consciente (Menos Coisas)",
      action: "Destralhe Express de 5 Itens",
      challenge: "Remova 5 itens ou notificações/apps inúteis do seu espaço de estudo ou celular hoje e observe o ganho imediato de clareza mental.",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_015_1",
        question: "Qual constatação central Graham Hill apresenta sobre o aumento do tamanho das casas e do acúmulo de objetos nas últimas décadas?",
        options: [
          "A felicidade cresceu na mesma proporção do espaço de armazenamento",
          "Acumulamos muito mais coisas, dívidas e pegada ambiental, mas os índices médios de felicidade estagnaram",
          "Ter menos espaço impede qualquer criatividade",
          "Minimalismo significa viver sem conforto nenhum",
        ],
        correctIndex: 1,
        explanation: "Objetos exigem dinheiro, manutenção, espaço e atenção; editar o excesso devolve liberdade e tempo.",
      },
      {
        id: "q_015_2",
        question: "Quais são as 3 regras práticas de 'Life Edited' propostas por Graham Hill?",
        options: [
          "1) Editar implacavelmente · 2) Pensar pequeno e inteligente · 3) Preferir espaços/objetos multifuncionais",
          "1) Comprar mais caixas · 2) Alugar depósitos · 3) Guardar tudo 'por via das dúvidas'",
          "1) Jogar tudo fora de uma vez · 2) Nunca ter livros · 3) Viver sem móveis",
          "1) Trocar de celular todo mês · 2) Acumular promoções · 3) Ignorar qualidade",
        ],
        correctIndex: 0,
        explanation: "Design inteligente e consumo consciente substituem quantidade por funcionalidade, tempo livre e menos estresse.",
      },
      {
        id: "q_015_3",
        question: "Como 'menos coisas' se conecta ao Pilar P (Emoções Positivas) e ao ODS 12?",
        options: [
          "Reduz sobrecarga visual, estresse financeiro e desperdício, liberando recursos para experiências e relações",
          "Aumenta a ansiedade por compras",
          "Não tem relação com sustentabilidade",
          "Diminui o tempo livre com amigos",
        ],
        correctIndex: 0,
        explanation: "Consumo responsável (ODS 12) anda de mãos dadas com leveza psicológica e mais tempo para o que realmente importa.",
      },
    ],
    flashcards: [
      { id: "f_015_1", front: "As 3 abordagens de Graham Hill para viver mais leve", back: "1) Edite sua vida (fique só com o que ama/usa) · 2) Pense pequeno com design inteligente · 3) Valorize itens multifuncionais." },
      { id: "f_015_2", front: "Custo oculto do excesso de objetos", back: "Cada objeto extra consome dinheiro, espaço, organização e largura de banda mental." },
      { id: "f_015_3", front: "Experiências vs. Coisas", back: "Menos acúmulo libera orçamento e tempo para conexões humanas, viagens simples, aprendizado e tranquilidade." },
    ],
  },
  "ted-016": {
    talkId: "ted-016",
    reflectionQuestion: "Qual emoção desconfortável você costuma tentar 'empurrar para baixo do tapete' — e que valor importante seu ela pode estar sinalizando?",
    rewirement: {
      theme: "Rotulagem de Agilidade Emocional",
      action: "Trocar 'Eu Sou' por 'Estou Notando'",
      challenge: "Quando surgir uma emoção difícil hoje, diga: 'Estou notando que estou sentindo [emoção]' e pergunte: 'Qual valor meu pede cuidado aqui?'",
      durationLabel: "3 min",
    },
    quiz: [
      {
        id: "q_016_1",
        question: "Por que a psicóloga Susan David critica a 'tirania da positividade forçada'?",
        options: [
          "Porque suprimir emoções difíceis as torna mais fortes (efeito amplificação) e nos afasta da coragem para agir alinhado aos nossos valores",
          "Porque alegria faz mal à saúde",
          "Porque devemos ficar presos na tristeza sem agir",
          "Porque emoções não trazem nenhuma informação útil",
        ],
        correctIndex: 0,
        explanation: "Emoções difíceis são dados, não diretivas: negá-las impede o aprendizado e gera fragilidade psicológica.",
      },
      {
        id: "q_016_2",
        question: "Qual mudança linguística simples Susan David recomenda para ganhar distância saudável de uma emoção?",
        options: [
          "Repetir 'eu sou triste / eu sou fracassado'",
          "Trocar 'eu estou/sou X' por 'estou notando que estou sentindo X'",
          "Fingir que o sentimento não existe",
          "Proibir a palavra medo no vocabulário",
        ],
        correctIndex: 1,
        explanation: "Criar espaço entre você e o sentimento impede a fusão emocional e devolve capacidade de escolha baseada em valores.",
      },
      {
        id: "q_016_3",
        question: "Segundo Susan David, o que é 'coragem emocional'?",
        options: [
          "Ausência total de medo ou insegurança",
          "Acolher com curiosidade todas as emoções como bússolas de valores e agir com propósito mesmo sentindo desconforto",
          "Nunca demonstrar vulnerabilidade na escola",
          "Reagir imediatamente a cada impulso",
        ],
        correctIndex: 1,
        explanation: "Coragem não é ausência de medo: é caminhar na direção do que importa mesmo quando o desconforto está presente.",
      },
    ],
    flashcards: [
      { id: "f_016_1", front: "Emoções são DADOS, não DIRETIVAS (Susan David)", back: "Sentir raiva ou medo aponta algo que você valoriza (ex.: justiça ou pertencimento), mas não obriga você a agir no impulso." },
      { id: "f_016_2", front: "Fórmula da Agilidade Emocional", back: "Encarar com precisão ('estou notando...') → Criar distância → Alinhar a seus valores → Dar um pequeno passo corajoso." },
      { id: "f_016_3", front: "Por que 'só gente morta não tem problemas'?", back: "Frase célebre de Susan David: desconforto faz parte de viver uma vida significativa; metas realistas aceitam o desafio." },
    ],
  },
  "ted-017": {
    talkId: "ted-017",
    reflectionQuestion: "Antes da próxima apresentação ou prova, como muda sua postura se você interpretar o coração acelerado como 'meu corpo me dando energia para o desafio'?",
    rewirement: {
      theme: "Reenquadramento do Estresse",
      action: "Resposta de Desafio + Conexão",
      challenge: "Ao sentir nervosismo pré-prova ou apresentação, reconheça em voz baixa: 'Meu corpo está me energizando para mandar bem' — e converse 2 minutos com um colega.",
      durationLabel: "3 min",
    },
    quiz: [
      {
        id: "q_017_1",
        question: "O que revelou o estudo de 8 anos com 30 mil adultos citado por Kelly McGonigal sobre estresse e mortalidade?",
        options: [
          "Estresse alto sempre aumenta o risco de morte igualmente",
          "O risco aumentado apareceu apenas em quem tinha estresse alto E acreditava que o estresse era prejudicial à saúde",
          "Estresse nunca tem efeitos fisiológicos",
          "Acreditar que o estresse é horrível protege o coração",
        ],
        correctIndex: 1,
        explanation: "A mentalidade sobre o estresse altera a própria resposta vascular: ver o estresse como energia de preparo mantém os vasos sanguíneos relaxados.",
      },
      {
        id: "q_017_2",
        question: "Qual hormônio surpreendente é liberado durante o estresse e nos incentiva a buscar apoio e cuidar dos outros?",
        options: [
          "Ocitocina — o 'hormônio do vínculo', que também protege o sistema cardiovascular",
          "Apenas melatonina",
          "Nenhum hormônio social atua sob estresse",
          "Apenas insulina",
        ],
        correctIndex: 0,
        explanation: "A ocitocina estimula conexão humana e ajuda a regenerar células cardíacas — por isso cuidar de alguém sob estresse cria resiliência biológica.",
      },
      {
        id: "q_017_3",
        question: "Qual conselho prático Kelly McGonigal propõe no lugar de 'evite todo estresse'?",
        options: [
          "Fugir de qualquer meta difícil",
          "Perseguir o que traz significado e confiar na capacidade do seu corpo e das suas conexões para atravessar o estresse",
          "Ignorar cansaço físico indefinidamente",
          "Enfrentar todos os problemas totalmente isolado",
        ],
        correctIndex: 1,
        explanation: "O estresse com propósito e apoio social ativa a biologia da coragem (tend-and-befriend), fortalecendo saúde e relações.",
      },
    ],
    flashcards: [
      { id: "f_017_1", front: "Resposta de Ameaça vs. Resposta de Desafio (McGonigal)", back: "Na resposta de ameaça, os vasos contraem; ao reenquadrar o coração acelerado como energia de preparo, os vasos ficam relaxados como em momentos de coragem." },
      { id: "f_017_2", front: "Papel da Ocitocina no Estresse", back: "É um neuro-hormônio de estresse que impulsiona buscar conexão e ajudar os outros — e protege o coração contra danos." },
      { id: "f_017_3", front: "Antídoto biológico para sobrecarga", back: "Ajudar alguém ou conversar com um amigo sob estresse ativa resiliência cardiovascular comprovada em estudos longitudinais." },
    ],
  },
  "ted-018": {
    talkId: "ted-018",
    reflectionQuestion: "Se você escova os dentes todo dia para prevenir cáries, qual prática diária de 'higiene emocional' você usa quando sofre uma rejeição ou ruminação?",
    rewirement: {
      theme: "Primeiros Socorros Emocionais",
      action: "Interromper a Ruminação por 2 Minutos",
      challenge: "Quando um pensamento autocrítico ficar em loop, troque imediatamente por uma tarefa de atenção de 2 minutos (quebra-cabeça, caminhada rápida ou falar com alguém como falaria a um amigo).",
      durationLabel: "3 min",
    },
    quiz: [
      {
        id: "q_018_1",
        question: "Qual desequilíbrio cultural o psicólogo Guy Winch denuncia em sua palestra?",
        options: [
          "Cuidamos demais da mente e esquecemos o corpo",
          "Desde crianças aprendemos higiene física (escovar dentes, curar cortes), mas quase nunca aprendemos higiene emocional para rejeição, fracasso e ruminação",
          "Feridas emocionais se curam sozinhas sem nenhum cuidado",
          "Apenas adultos sentem rejeição ou solidão",
        ],
        correctIndex: 1,
        explanation: "Assim como um corte físico pode infeccionar sem curativo, rejeições e ruminações se agravam quando ignoradas ou pioradas pela autocrítica.",
      },
      {
        id: "q_018_2",
        question: "Por que a ruminação (ficar repassando um evento ruim na cabeça) é perigosa segundo Winch?",
        options: [
          "Ela resolve problemas rapidamente",
          "Transforma rapidamente um desconforto passageiro em um hábito mental que eleva risco de ansiedade, depressão e estresse físico",
          "Ela fortalece a autoestima",
          "Ela só dura 10 segundos",
        ],
        correctIndex: 1,
        explanation: "Quebrar o ciclo da ruminação com uma distração focada de 2 minutos interrompe o 'cutucar a ferida emocional'.",
      },
      {
        id: "q_018_3",
        question: "O que Guy Winch recomenda fazer quando sua autoestima leva um golpe após um fracasso ou rejeição?",
        options: [
          "Se criticar ainda mais duro para 'aprender a lição'",
          "Praticar autocompaixão: falar consigo mesmo com a mesma gentileza e apoio que ofereceria a um grande amigo",
          "Isolar-se de todas as pessoas",
          "Desistir permanentemente da atividade",
        ],
        correctIndex: 1,
        explanation: "A autocrítica severa após um fracasso chuta alguém que já está caído; a autocompaixão restaura clareza e resiliência.",
      },
    ],
    flashcards: [
      { id: "f_018_1", front: "Kit de Primeiros Socorros Emocionais (Guy Winch)", back: "1) Proteger a autoestima com autocompaixão · 2) Interromper ruminação com distração de 2 min · 3) Reagir rápido à solidão · 4) Encontrar sentido após perdas." },
      { id: "f_018_2", front: "Por que precisamos de 'Higiene Emocional'?", back: "Pequenas feridas psicológicas (rejeição, culpa, fracasso) são tão frequentes quanto arranhões físicos — e merecem cuidado precoce." },
      { id: "f_018_3", front: "Teste do Melhor Amigo contra a autocrítica", back: "Antes de se xingar mentalmente por um erro, pergunte: 'Eu falaria assim com meu melhor amigo na mesma situação?'" },
    ],
  },
  "ted-019": {
    talkId: "ted-019",
    reflectionQuestion: "Qual desafio difícil você já atravessou que fortaleceu sua empatia ou sua voz — sem que você precise romantizar a dor?",
    rewirement: {
      theme: "Forjar Significado (Resiliência Narrativa)",
      action: "Carta de Compaixão ao Seu Eu do Passado",
      challenge: "Escreva 4 linhas reconhecendo uma fase difícil que você superou e destacando 1 qualidade humana (empatia, coragem, lucidez) que você construiu a partir dela.",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_019_1",
        question: "Qual distinção profunda Andrew Solomon faz entre 'negar a dor' e 'forjar significado'?",
        options: [
          "Forjar significado é fingir que traumas foram bons",
          "Não romantizamos a dor, mas escolhemos transformar a experiência vivida em identidade consciente, empatia e contribuição",
          "Os piores momentos sempre destroem qualquer chance de felicidade",
          "Identidade não muda com experiências",
        ],
        correctIndex: 1,
        explanation: "Solomon mostra que significado não é encontrado pronto — é forjado ativamente pela forma como integramos nossa história.",
      },
      {
        id: "q_019_2",
        question: "Como a narrativa pessoal e o apoio comunitário atuam no crescimento pós-traumático?",
        options: [
          "Compartilhar a história com honestidade transforma isolamento em pertencimento e solidariedade",
          "Esconder completamente quem você é gera mais pertencimento",
          "O crescimento acontece apenas sem nenhum apoio",
          "Significado depende de nunca ter sofrido",
        ],
        correctIndex: 0,
        explanation: "Dar voz e sentido às adversidades constrói pontes profundas de empatia (Pilar R) e propósito (Pilar M).",
      },
      {
        id: "q_019_3",
        question: "Por que a palestra se conecta diretamente ao ODS 10 (Redução das Desigualdades) e à Diversidade Cultural (FIB)?",
        options: [
          "Porque valoriza identidades diversas e transforma estigmas em dignidade e inclusão humana",
          "Porque trata apenas de finanças pessoais",
          "Porque rejeita a convivência social",
          "Porque defende padronização total das pessoas",
        ],
        correctIndex: 0,
        explanation: "Acolher a pluralidade humana combate preconceitos e fortalece o tecido comunitário.",
      },
    ],
    flashcards: [
      { id: "f_019_1", front: "Forjar Significado segundo Andrew Solomon", back: "Adversidades não são desejáveis, mas podemos construir a partir delas maior compaixão, lucidez e propósito ativo." },
      { id: "f_019_2", front: "Aceitação ativa vs. Resignação passiva", back: "Aceitar a realidade do que houve libera energia para construir o próximo capítulo com agência e dignidade." },
      { id: "f_019_3", front: "Ponte entre vulnerabilidade e comunidade", back: "Quando damos nome honesto às nossas batalhas, descobrimos que não estamos sozinhos e acolhemos melhor o outro." },
    ],
  },
  "ted-020": {
    talkId: "ted-020",
    reflectionQuestion: "Qual decisão importante você está adiando por medo — e o que aconteceria realmente se você escrevesse o pior cenário, como preveni-lo e como repará-lo?",
    rewirement: {
      theme: "Fear-Setting (Estoicismo Prático)",
      action: "Tabela de 3 Colunas contra o Medo",
      challenge: "Pegue 1 medo escolar ou pessoal e preencha em 3 minutos: (1) Qual o pior cenário realista? (2) Como posso prevenir? (3) Como reparo se acontecer?",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_020_1",
        question: "Em que consiste a técnica de 'Fear-Setting' (Definir Medos) inspirada no estoicismo que Tim Ferriss apresenta?",
        options: [
          "Evitar pensar em qualquer risco",
          "Escrever com clareza os piores cenários possíveis, como preveni-los, como repará-los e qual o custo real de NÃO agir",
          "Criar metas impossíveis sem olhar obstáculos",
          "Deixar o medo paralisar decisões importantes",
        ],
        correctIndex: 1,
        explanation: "Trazer medos vagos da imaginação para o papel desmonta o pânico difuso e separa o que está sob nosso controle do que não está.",
      },
      {
        id: "q_020_2",
        question: "Qual pergunta-chave do Fear-Setting costuma destravar pessoas presas na inação?",
        options: [
          "'E se todo mundo rir de mim?'",
          "'Qual será o custo emocional, financeiro ou de crescimento daqui a 6 meses ou 3 anos se eu NÃO tentar?'",
          "'Como garantir 100% de certeza antes de dar o primeiro passo?'",
          "'Por que nunca sinto medo?'",
        ],
        correctIndex: 1,
        explanation: "Costumamos calcular só o risco da ação e esquecer o enorme custo invisível de ficar parado por medo.",
      },
      {
        id: "q_020_3",
        question: "Qual citação clássica de Sêneca ancora a palestra de Tim Ferriss?",
        options: [
          "'Sofremos mais na imaginação do que na realidade'",
          "'Nunca planeje nada'",
          "'O medo nunca pode ser questionado'",
          "'A pressa é inimiga do estoicismo'",
        ],
        correctIndex: 0,
        explanation: "Nomear e analisar medos concretos reduz o sofrimento imaginário e ativa ação serena (Pilares A e E).",
      },
    ],
    flashcards: [
      { id: "f_020_1", front: "As 3 páginas do Fear-Setting (Tim Ferriss)", back: "Pág 1: Definir piores cenários + Prevenir + Reparar · Pág 2: Benefícios de tentar (mesmo sucesso parcial) · Pág 3: Custo da inação (6m, 1a, 3a)." },
      { id: "f_020_2", front: "Por que Fear-Setting lembra o método WOOP?", back: "Ambos evitam otimismo ingênuo e usam antecipação realista de obstáculos para gerar planos práticos de ação." },
      { id: "f_020_3", front: "Frase estoica de Sêneca", back: "'Sofremos mais na imaginação do que na realidade.' Escrever o medo tira o monstro da sombra." },
    ],
  },
  "ted-021": {
    talkId: "ted-021",
    reflectionQuestion: "Da última vez que você investiu um pequeno valor ou tempo em alguém (um lanche, bilhete ou favor), como você se sentiu comparado a comprar algo trivial só para si?",
    rewirement: {
      theme: "Gasto Pró-Social (Micro-Generosidade)",
      action: "Gesto Generoso de Pequeno Porte",
      challenge: "Invista um pequeno gesto ou recurso hoje em outra pessoa (um café, um lanche dividido, um material emprestado com carinho) e observe seu humor depois.",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_021_1",
        question: "O que o experimento dos envelopes com US$ 5 ou US$ 20 de Michael Norton (Harvard) revelou no fim do dia?",
        options: [
          "Quem gastou consigo mesmo ficou muito mais feliz",
          "Quem gastou com outra pessoa (gasto pró-social) relatou maior felicidade — e o valor (US$ 5 ou US$ 20) fez pouca diferença",
          "Apenas quem gastou US$ 20 ficou feliz",
          "O dinheiro não influenciou o humor em nenhum grupo",
        ],
        correctIndex: 1,
        explanation: "Pequenos gestos pró-sociais elevam a felicidade de forma consistente em culturas ricas e em desenvolvimento (Canadá, Uganda, etc.).",
      },
      {
        id: "q_021_2",
        question: "O que aconteceu no estudo com equipes de vendas e times de queimada quando receberam dinheiro para gastar com colegas?",
        options: [
          "O desempenho piorou por distração",
          "Times com gasto pró-social apresentaram maior cooperação e melhor desempenho coletivo",
          "Só funcionou com prêmios milionários",
          "Gerou mais competição interna",
        ],
        correctIndex: 1,
        explanation: "A generosidade fortalece coesão e confiança, gerando retorno positivo tanto para indivíduos quanto para equipes.",
      },
      {
        id: "q_021_3",
        question: "Qual lição prática Norton deixa sobre 'como comprar felicidade'?",
        options: [
          "Precisamos ser bilionários para ajudar",
          "Pequenos investimentos direcionados a outras pessoas (e a experiências compartilhadas) rendem muito mais felicidade que compras egoístas",
          "Nunca gaste nada consigo mesmo",
          "Só grandes doações institucionais importam",
        ],
        correctIndex: 1,
        explanation: "O efeito pró-social funciona com gestos simples e acessíveis no cotidiano escolar e familiar.",
      },
    ],
    flashcards: [
      { id: "f_021_1", front: "Descoberta do 'Gasto Pró-Social' (Norton, Dunn & Aknin)", back: "Gastar até uma pequena quantia com outra pessoa gera um salto mensurável de felicidade maior do que gastar o mesmo valor consigo mesmo." },
      { id: "f_021_2", front: "Universalidade cultural do achado", back: "O benefício emocional da generosidade foi replicado em países de diferentes rendas (como Canadá, África do Sul e Uganda)." },
      { id: "f_021_3", front: "Impacto em grupos e turmas", back: "Micro-gestos de generosidade entre colegas aumentam confiança, pertencimento e performance colaborativa." },
    ],
  },
  "ted-022": {
    talkId: "ted-022",
    reflectionQuestion: "Quando você ajuda alguém, costuma fazer no piloto automático por obrigação ou escolhendo um jeito que gere conexão real e impacto visível?",
    rewirement: {
      theme: "Altruísmo com Conexão & Impacto",
      action: "Ajuda Direta com Nome e Rosto",
      challenge: "Escolha 1 forma voluntária de ajudar alguém esta semana em que você possa conversar com a pessoa e ver de perto a diferença do seu gesto.",
      durationLabel: "10 min",
    },
    quiz: [
      {
        id: "q_022_1",
        question: "Segundo Elizabeth Dunn, por que nem todo ato de ajudar gera o mesmo aumento de felicidade?",
        options: [
          "Porque importa COMO ajudamos: o ganho emocional dispara quando há escolha livre, conexão humana real e impacto visível",
          "Porque ajudar só funciona se ninguém souber",
          "Porque apenas grandes instituições geram impacto",
          "Porque bondade sempre causa exaustão",
        ],
        correctIndex: 0,
        explanation: "Dunn mostra que transformar doações frias/obrigatórias em ações com autonomia, vínculo e clareza de impacto multiplica o bem-estar.",
      },
      {
        id: "q_022_2",
        question: "O que o projeto de acolhimento comunitário de refugiados no Canadá citado por Dunn exemplificou?",
        options: [
          "Que doar dinheiro à distância é sempre mais transformador",
          "Que grupos de cidadãos unidos para acolher diretamente uma família vivem profundo senso de propósito, vínculo e impacto real",
          "Que apenas governos devem agir",
          "Que ajudar diminui o senso de comunidade",
        ],
        correctIndex: 1,
        explanation: "A proximidade humana e o trabalho em grupo transformam a generosidade em uma das experiências mais marcantes da vida.",
      },
      {
        id: "q_022_3",
        question: "Quais 3 ingredientes maximizam a alegria de ajudar segundo a ciência de Dunn?",
        options: [
          "Pressão social, anonimato frio e obrigação",
          "Conexão social, impacto visível e liberdade de escolha (autonomia)",
          "Competição, status e recompensa financeira",
          "Rapidez, distância e silêncio",
        ],
        correctIndex: 1,
        explanation: "Autonomia + Conexão + Impacto Visível alinham perfeitamente altruísmo com a Teoria da Autodeterminação (SDT).",
      },
    ],
    flashcards: [
      { id: "f_022_1", front: "Os 3 ingredientes da generosidade feliz (Elizabeth Dunn)", back: "1) Escolha autônoma (querer ajudar) · 2) Conexão humana real · 3) Enxergar o impacto concreto gerado." },
      { id: "f_022_2", front: "Por que doar por culpa ou pressão não traz alegria?", back: "Quando a ajuda perde autonomia ou fica impessoal demais, o cérebro não registra vínculo nem significado." },
      { id: "f_022_3", front: "Aplicação na escola (ODS 17)", back: "Projetos solidários em equipe onde estudantes conhecem quem apoiam geram muito mais engajamento e empatia." },
    ],
  },
  "ted-023": {
    talkId: "ted-023",
    reflectionQuestion: "Na sua turma ou equipe, você consegue ajudar colegas de forma sustentável (Doador Inteligente) sem se esgotar dizendo sim para tudo?",
    rewirement: {
      theme: "Generosidade Inteligente com Limites",
      action: "Favor de 5 Minutos + 1 Limite Saudável",
      challenge: "Ofereça uma ajuda de alto valor e baixo custo (ex.: compartilhar um resumo ou apresentar dois colegas) — e proteja um bloco de foco pessoal sem culpa.",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_023_1",
        question: "Qual descoberta contraintuitiva o psicólogo organizacional Adam Grant encontrou ao pesquisar Doadores, Tomadores e Compensadores?",
        options: [
          "Tomadores sempre vencem no longo prazo",
          "Os Doadores ocupam tanto a base quanto o TOPO do sucesso — a diferença está em saber proteger energia e evitar exploração",
          "Doadores sempre fracassam",
          "Compensadores são os únicos bem-sucedidos",
        ],
        correctIndex: 1,
        explanation: "Doadores que se esgotam caem na base; Doadores estratégicos (com limites saudáveis) chegam ao topo e elevam toda a equipe.",
      },
      {
        id: "q_023_2",
        question: "Por que Adam Grant diz que manter 'Tomadores' (egoístas) fora de uma equipe é ainda mais importante do que atrair Doadores?",
        options: [
          "Porque um único Tomador contamina a confiança do grupo e faz os Doadores pararem de colaborar por autodefesa",
          "Porque Tomadores não sabem trabalhar",
          "Porque equipes não precisam de regras",
          "Porque Doadores não gostam de excelência",
        ],
        correctIndex: 0,
        explanation: "Um Tomador corrói a segurança psicológica; culturas saudáveis protegem a generosidade e incentivam pedir ajuda.",
      },
      {
        id: "q_023_3",
        question: "O que é um 'Favor de 5 Minutos' recomendado para ser um Doador sustentável?",
        options: [
          "Fazer o trabalho inteiro de outra pessoa de madrugada",
          "Uma ação rápida que custa pouco tempo para você, mas gera grande valor para o outro (ex.: conectar pessoas, revisar uma ideia)",
          "Nunca ajudar ninguém",
          "Cobrar reciprocidade imediata por tudo",
        ],
        correctIndex: 1,
        explanation: "Generosidade inteligente multiplica impacto coletivo sem levar ao burnout.",
      },
    ],
    flashcards: [
      { id: "f_023_1", front: "Os 3 perfis de reciprocidade (Adam Grant)", back: "Tomadores (pegam mais do que dão) · Compensadores (troca exata olho por olho) · Doadores (contribuem sem placar imediato)." },
      { id: "f_023_2", front: "Como ser um Doador no topo (e não esgotado)?", back: "Agrupar momentos de ajuda, praticar Favores de 5 Minutos, saber dizer não a Tomadores e pedir ajuda quando precisar." },
      { id: "f_023_3", front: "Efeito da cultura de generosidade", back: "Equipes com alta frequência de ajuda mútua têm mais inovação, menos conflitos tóxicos e maior bem-estar." },
    ],
  },
  "ted-024": {
    talkId: "ted-024",
    reflectionQuestion: "Com quem você discorda hoje e poderia praticar 2 minutos de escuta curiosa para entender a história dela antes de julgar?",
    rewirement: {
      theme: "Ginástica da Empatia (Habilidade Treinável)",
      action: "1 Pergunta de Curiosidade Genuína",
      challenge: "Converse com alguém fora da sua bolha habitual (um colega diferente ou funcionário da escola) e faça 1 pergunta aberta ouvindo sem interromper.",
      durationLabel: "5 min",
    },
    quiz: [
      {
        id: "q_024_1",
        question: "Qual mito sobre empatia o neurocientista de Stanford Jamil Zaki derruba em sua palestra?",
        options: [
          "A ideia de que empatia é um traço fixo de nascença — na verdade, ela é uma habilidade treinável como um músculo",
          "A ideia de que empatia ajuda em relacionamentos",
          "A ideia de que redes sociais podem influenciar comportamentos",
          "A ideia de que jovens conseguem aprender empatia",
        ],
        correctIndex: 0,
        explanation: "Pessoas que acreditam que a empatia pode ser desenvolvida (mindset de crescimento) se esforçam muito mais para compreender quem pensa diferente.",
      },
      {
        id: "q_024_2",
        question: "Por que estamos vivendo um 'déficit de empatia' nas últimas décadas segundo os estudos citados por Zaki?",
        options: [
          "Porque a biologia humana mudou em 30 anos",
          "Por causa de isolamento, bolhas digitais e polarização que reduzem o contato real com pessoas diferentes",
          "Porque a empatia parou de existir em escolas",
          "Porque o cérebro rejeita cooperação",
        ],
        correctIndex: 1,
        explanation: "Ambientes polarizados encolhem a empatia; contato real, histórias e práticas intencionais a expandem novamente.",
      },
      {
        id: "q_024_3",
        question: "O que acontece quando mudamos nossa crença de 'empatia é fixa' para 'empatia é uma escolha treinável'?",
        options: [
          "Passamos a fugir de conversas difíceis",
          "Aumentamos nossa disposição para ouvir pontos de vista opostos e construir soluções colaborativas",
          "Ficamos mais cínicos",
          "Perdemos nossa própria opinião",
        ],
        correctIndex: 1,
        explanation: "Empatia treinada não significa concordar com tudo — significa compreender a humanidade do outro para dialogar melhor.",
      },
    ],
    flashcards: [
      { id: "f_024_1", front: "Empatia como Músculo (Jamil Zaki)", back: "Empatia não é um dom fixo de poucas pessoas: é uma habilidade que cresce com prática intencional, curiosidade e contato real." },
      { id: "f_024_2", front: "Empatia vs. Concordância", back: "Entender a perspectiva emocional de alguém não exige abrir mão dos seus valores — abre caminho para diálogo produtivo." },
      { id: "f_024_3", front: "Antídoto contra polarização (ODS 16)", back: "Trocar suposições sobre 'o outro lado' por conversas reais baseadas em perguntas abertas e escuta respeitosa." },
    ],
  },
  "ted-025": {
    talkId: "ted-025",
    reflectionQuestion: "Qual atitude concreta de hoje aplicaria a Regra de Ouro — tratar o outro com a mesma dignidade e paciência que você deseja para si?",
    rewirement: {
      theme: "Carta pela Compaixão no Cotidiano",
      action: "1 Gesto de Gentileza sem Julgamento",
      challenge: "Observe quando estiver prestes a julgar ou ironizar alguém hoje; pause e substitua por um gesto concreto de respeito ou acolhimento.",
      durationLabel: "3 min",
    },
    quiz: [
      {
        id: "q_025_1",
        question: "Qual princípio ético universal Karen Armstrong identifica como o núcleo comum das grandes tradições humanas e filosóficas?",
        options: [
          "A competição individual acima de tudo",
          "A Regra de Ouro e a compaixão: não fazer ao outro o que você não gostaria que fizessem a você — e agir para aliviar o sofrimento",
          "O isolamento cultural",
          "A superioridade de um grupo sobre os demais",
        ],
        correctIndex: 1,
        explanation: "Armstrong mostra que a compaixão é a ponte ética universal capaz de sustentar convivência pacífica em sociedades plurais.",
      },
      {
        id: "q_025_2",
        question: "Qual é o sentido etimológico e prático da palavra 'compaixão' destacado pela autora?",
        options: [
          "Sentir pena distante sem fazer nada",
          "'Sentir com' o outro — sair do egocentrismo e agir de forma prática para promover dignidade e justiça",
          "Ignorar problemas globais",
          "Aceitar desrespeito passivamente",
        ],
        correctIndex: 1,
        explanation: "Compaixão não é fraqueza nem pena: é coragem moral aplicada à convivência cotidiana.",
      },
      {
        id: "q_025_3",
        question: "Como a Carta pela Compaixão se conecta ao Pilar M (Significado) e ao ODS 16?",
        options: [
          "Promovendo paz, diálogo intercultural e propósito ético voltado ao bem comum",
          "Focando apenas em desempenho individual",
          "Excluindo culturas diferentes",
          "Eliminando debates saudáveis",
        ],
        correctIndex: 0,
        explanation: "Viver a compaixão diária dá propósito prático às nossas relações e constrói escolas e cidades mais pacíficas.",
      },
    ],
    flashcards: [
      { id: "f_025_1", front: "A Regra de Ouro na visão de Karen Armstrong", back: "Princípio ético presente nas maiores tradições da humanidade: trate o outro com o mesmo cuidado e justiça que deseja para si." },
      { id: "f_025_2", front: "Compaixão ≠ Pena", back: "Pena cria distância ('coitado'); compaixão reconhece igualdade humana e inspira ação prática de cuidado." },
      { id: "f_025_3", front: "Por que a compaixão exige treino diário?", back: "Porque o ego tende à defensividade; praticar compreensão no dia a dia transforma o clima escolar e comunitário." },
    ],
  },
};
