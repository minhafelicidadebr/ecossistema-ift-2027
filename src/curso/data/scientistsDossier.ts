export type PetalTone = "magenta" | "cyan" | "sun" | "green";

export interface ScientistPublication {
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi?: string;
  url: string;
  insight: string;
}

export interface ScientistDossier {
  id: string;
  order: string;
  name: string;
  institution: string;
  contribution: string;
  milestone: string;
  petal: PetalTone;
  quote: string;
  bio: string;
  keyConceptTitle: string;
  keyConceptSummary: string;
  courseApplication: string;
  relatedRoute: string;
  relatedRouteLabel: string;
  publications: ScientistPublication[];
}

export const SCIENTISTS_DOSSIER: readonly ScientistDossier[] = [
  {
    id: "martin-seligman",
    order: "01",
    name: "Martin Seligman",
    institution: "University of Pennsylvania",
    contribution: "Fundador da Psicologia Positiva, Teoria PERMA",
    milestone: "Ex-Presidente da APA · Pai da Psicologia Positiva Moderna",
    petal: "sun",
    quote:
      "O bem-estar não é apenas a ausência de sofrimento; é a construção deliberada de uma vida que vale a pena ser vivida.",
    bio: "Psicólogo, pesquisador e diretor do Positive Psychology Center da Universidade da Pensilvânia. Após décadas estudando o desamparo aprendido, redirecionou a psicologia contemporânea em 1998 para investigar cientificamente o florescimento humano, as forças de caráter e o modelo multidimensional PERMA.",
    keyConceptTitle: "Modelo PERMA & Forças de Caráter",
    keyConceptSummary:
      "Demonstra que o florescimento sustentável repousa em cinco pilares mensuráveis — Emoções Positivas, Engajamento, Relacionamentos, Significado e Realização — expandidos na formação com Vitalidade (PERMA+V).",
    courseApplication:
      "Estrutura o diagnóstico individual PERMA+V do seu painel, os protocolos de gratidão (Três Coisas Boas) e os fundamentos do Pilar 01 e Pilar 04.",
    relatedRoute: "/ciencia-da-felicidade/eixo-1",
    relatedRouteLabel: "Explorar Pilar 01",
    publications: [
      {
        title: "Positive Psychology: An Introduction",
        authors: "Seligman, M. E. P., & Csikszentmihalyi, M.",
        journal: "American Psychologist, 55(1), 5–14",
        year: 2000,
        doi: "10.1037/0003-066X.55.1.5",
        url: "https://doi.org/10.1037/0003-066X.55.1.5",
        insight:
          "Artigo manifesto que inaugurou oficialmente a Psicologia Positiva como campo empírico rigoroso.",
      },
      {
        title: "Positive Psychology Progress: Empirical Validation of Interventions",
        authors: "Seligman, M. E. P., Steen, T. A., Park, N., & Peterson, C.",
        journal: "American Psychologist, 60(5), 410–421",
        year: 2005,
        doi: "10.1037/0003-066X.60.5.410",
        url: "https://doi.org/10.1037/0003-066X.60.5.410",
        insight:
          "Ensaio clínico randomizado que comprovou ganhos duradouros de felicidade com exercícios práticos validados.",
      },
    ],
  },
  {
    id: "mihaly-csikszentmihalyi",
    order: "02",
    name: "Mihaly Csikszentmihalyi",
    institution: "Claremont Graduate University",
    contribution: "Teoria do Flow",
    milestone: "Cofundador da Psicologia Positiva · Pioneiro do Estado de Fluxo",
    petal: "cyan",
    quote:
      "Os melhores momentos de nossas vidas acontecem quando corpo e mente são esticados ao limite em um esforço voluntário por algo difícil e valioso.",
    bio: "Psicólogo húngaro-americano, professor emérito da Universidade de Chicago e fundador do Quality of Life Research Center na Claremont Graduate University. Desenvolveu o Método de Amostragem de Experiência (ESM) para mapear em tempo real quando as pessoas alcançam foco absoluto e realização intrínseca.",
    keyConceptTitle: "Estado de Flow (Experiência Ótima)",
    keyConceptSummary:
      "Ocorre no ponto exato de equilíbrio entre alto desafio e alta habilidade, com metas claras e feedback imediato — eliminando a ruminação e elevando criatividade e desempenho.",
    courseApplication:
      "Baseia a dimensão Engajamento (E) do PERMA+V, o desenho de blocos de foco profundo no Pilar 03 e os desafios progressivos do Laboratório Científico.",
    relatedRoute: "/ciencia-da-felicidade/eixo-3",
    relatedRouteLabel: "Explorar Pilar 03",
    publications: [
      {
        title: "Optimal Experience in Work and Leisure",
        authors: "Csikszentmihalyi, M., & LeFevre, J.",
        journal: "Journal of Personality and Social Psychology, 56(5), 815–822",
        year: 1989,
        doi: "10.1037/0022-3514.56.5.815",
        url: "https://doi.org/10.1037/0022-3514.56.5.815",
        insight:
          "Revelou o paradoxo do trabalho: pessoas entram em Flow com muito mais frequência em tarefas desafiadoras do que no lazer passivo.",
      },
      {
        title: "Positive Psychology: An Introduction",
        authors: "Seligman, M. E. P., & Csikszentmihalyi, M.",
        journal: "American Psychologist, 55(1), 5–14",
        year: 2000,
        doi: "10.1037/0003-066X.55.1.5",
        url: "https://doi.org/10.1037/0003-066X.55.1.5",
        insight:
          "Marco fundador coassinado com Seligman que posicionou o engajamento e a criatividade no centro da ciência do bem-estar.",
      },
    ],
  },
  {
    id: "barbara-fredrickson",
    order: "03",
    name: "Barbara Fredrickson",
    institution: "UNC Chapel Hill",
    contribution: "Teoria Broaden-and-Build",
    milestone: "Diretora do PEP Lab · Referência Mundial em Emoções Positivas",
    petal: "magenta",
    quote:
      "Emoções positivas não são apenas sinais momentâneos de bem-estar; elas ampliam nossa mente e constroem recursos duradouros para toda a vida.",
    bio: "Professora titular de Psicologia e Neurociência na University of North Carolina at Chapel Hill e diretora do Positive Emotions and Psychophysiology Laboratory (PEP Lab). Suas pesquisas revolucionaram a compreensão evolutiva e fisiológica de emoções como alegria, gratidão, serenidade e conexão.",
    keyConceptTitle: "Teoria Broaden-and-Build (Ampliar e Construir)",
    keyConceptSummary:
      "Enquanto o estresse estreita o repertório mental para luta ou fuga, emoções positivas expandem a atenção visual e cognitiva, aceleram a recuperação cardiovascular e acumulam resiliência.",
    courseApplication:
      "Fundamenta o Diário de Gratidão, os micro-momentos de ressonância positiva e as práticas de regulação emocional no Laboratório.",
    relatedRoute: "/ciencia-da-felicidade/lab",
    relatedRouteLabel: "Abrir Laboratório",
    publications: [
      {
        title:
          "The Role of Positive Emotions in Positive Psychology: The Broaden-and-Build Theory of Positive Emotions",
        authors: "Fredrickson, B. L.",
        journal: "American Psychologist, 56(3), 218–226",
        year: 2001,
        doi: "10.1037/0003-066X.56.3.218",
        url: "https://doi.org/10.1037/0003-066X.56.3.218",
        insight:
          "Um dos artigos mais influentes da psicologia moderna, demonstrando como micro-emoções positivas geram espirais ascendentes de saúde.",
      },
      {
        title: "Positive Emotions Broaden the Scope of Attention and Thought-Action Repertoires",
        authors: "Fredrickson, B. L., & Branigan, C.",
        journal: "Cognition & Emotion, 19(3), 313–332",
        year: 2005,
        doi: "10.1080/02699930441000238",
        url: "https://doi.org/10.1080/02699930441000238",
        insight:
          "Experimentos controlados comprovando que estados positivos ampliam literalmente a amplitude atencional e a flexibilidade criativa.",
      },
    ],
  },
  {
    id: "richard-davidson",
    order: "04",
    name: "Richard Davidson",
    institution: "University of Wisconsin-Madison",
    contribution: "Neurociência contemplativa",
    milestone: "Fundador do Center for Healthy Minds · Neuroplasticidade do Bem-Estar",
    petal: "green",
    quote:
      "O bem-estar é fundamentalmente uma habilidade treinável — assim como aprender a tocar um instrumento musical, ele remodela o cérebro.",
    bio: "Neurocientista afetivo, professor da Universidade de Wisconsin-Madison e fundador do Center for Healthy Minds. Pioneiro no uso de neuroimagem (fMRI e EEG) para demonstrar como atenção plena, compaixão e regulação respiratória promovem neuroplasticidade positiva e fortalecem o sistema imunológico.",
    keyConceptTitle: "Neuroplasticidade Emocional & 4 Pilares da Mente Saudável",
    keyConceptSummary:
      "Comprova que Consciência, Conexão, Insight e Propósito alteram circuitos pré-frontais e a resposta inflamatória ao estresse em poucas semanas de treino sistemático.",
    courseApplication:
      "Sustenta cientificamente as práticas guiadas de Respiração Consciente (4-7-8, Box Breathing, Coerente) e o eixo de vitalidade neurobiológica.",
    relatedRoute: "/ciencia-da-felicidade/lab/respiracao",
    relatedRouteLabel: "Praticar Respiração",
    publications: [
      {
        title: "Alterations in Brain and Immune Function Produced by Mindfulness Meditation",
        authors: "Davidson, R. J., Kabat-Zinn, J., Schumacher, J., et al.",
        journal: "Psychosomatic Medicine, 65(4), 564–570",
        year: 2003,
        doi: "10.1097/01.psy.0000077505.67574.e3",
        url: "https://doi.org/10.1097/01.psy.0000077505.67574.e3",
        insight:
          "Estudo marco que registrou maior ativação pré-frontal esquerda e maior resposta de anticorpos após 8 semanas de treino contemplativo.",
      },
      {
        title: "Buddha's Brain: Neuroplasticity and Meditation",
        authors: "Davidson, R. J., & Lutz, A.",
        journal: "IEEE Signal Processing Magazine, 25(1), 176–174",
        year: 2008,
        doi: "10.1109/MSP.2008.4431873",
        url: "https://doi.org/10.1109/MSP.2008.4431873",
        insight:
          "Síntese seminal sobre como práticas mentais regulares induzem mudanças estruturais e funcionais mensuráveis no cérebro adulto.",
      },
    ],
  },
  {
    id: "tal-ben-shahar",
    order: "05",
    name: "Tal Ben-Shahar",
    institution: "Harvard University",
    contribution: "Método SPIRE",
    milestone: "Criador do Curso Mais Popular da História de Harvard · Happiness Studies",
    petal: "sun",
    quote:
      "A felicidade não é um ponto de chegada estático, mas a experiência integrada de sentido, prazer e crescimento integral.",
    bio: "Ph.D. em Comportamento Organizacional por Harvard, onde lecionou dois dos cursos mais concorridos da história da universidade (Psicologia Positiva e Psicologia da Liderança). Cofundador da Happiness Studies Academy, consolidou os Estudos da Felicidade como disciplina interdisciplinar baseada no modelo SPIRE.",
    keyConceptTitle: "Método SPIRE (Bem-Estar Integral)",
    keyConceptSummary:
      "Integra cinco dimensões interdependentes — Espiritual (propósito), Física (vitalidade), Intelectual (curiosidade), Relacional (vínculos) e Emocional (permissão para ser humano).",
    courseApplication:
      "Dialoga diretamente com o PERMA+V no Pilar 01 e orienta a pedagogia de aplicação prática em escolas, liderança e cultura organizacional (Pilares 04 e 06).",
    relatedRoute: "/ciencia-da-felicidade/eixo-4",
    relatedRouteLabel: "Explorar Pilar 04",
    publications: [
      {
        title: "Happiness Studies: An Introduction",
        authors: "Ben-Shahar, T.",
        journal: "Palgrave Macmillan / Springer Nature (Obra Fundacional SPIRE)",
        year: 2021,
        url: "https://scholar.google.com/scholar?q=%22Happiness+Studies:+An+Introduction%22+%22Tal+Ben-Shahar%22",
        insight:
          "Formaliza a arquitetura interdisciplinar do modelo SPIRE unindo filosofia, psicologia, biologia, educação e economia.",
      },
      {
        title: "Happier: Learn the Secrets to Daily Joy and Lasting Fulfillment",
        authors: "Ben-Shahar, T.",
        journal: "McGraw-Hill Education (Referência do Curso de Harvard)",
        year: 2007,
        url: "https://scholar.google.com/scholar?q=%22Happier%22+%22Tal+Ben-Shahar%22+Harvard",
        insight:
          "Traduz pesquisas empíricas de Psicologia Positiva em rituais cotidianos de aprendizado, trabalho com sentido e superação do perfeccionismo.",
      },
    ],
  },
  {
    id: "sonja-lyubomirsky",
    order: "06",
    name: "Sonja Lyubomirsky",
    institution: "UC Riverside",
    contribution: "Arquitetura da felicidade sustentável",
    milestone: "Professora Distinta da UC Riverside · Ciência das Atividades Intencionais",
    petal: "green",
    quote:
      "Pequenas escolhas intencionais, praticadas com variedade e ajuste pessoal, exercem impacto mais duradouro que grandes mudanças externas.",
    bio: "Professora distinta de Psicologia na University of California, Riverside e diretora do Positive Activities and Well-Being Laboratory. Seus estudos longitudinais decifraram por que nos adaptamos rapidamente a conquistas materiais (adaptação hedônica) e como atividades intencionais sustentam níveis mais altos de bem-estar.",
    keyConceptTitle: "Arquitetura da Mudança Sustentável & Atividades Intencionais",
    keyConceptSummary:
      "Demonstra que atos deliberados de bondade, gratidão, saboreio e engajamento superam a adaptação hedônica e antecedem — em vez de apenas suceder — o sucesso profissional e a saúde.",
    courseApplication:
      "Inspira o Desafio 21 Dias, as Missões Sociais colaborativas e o desenho de micro-hábitos sustentáveis em todo o Laboratório Científico.",
    relatedRoute: "/ciencia-da-felicidade/lab/missoes",
    relatedRouteLabel: "Ver Missões Sociais",
    publications: [
      {
        title: "Pursuing Happiness: The Architecture of Sustainable Change",
        authors: "Lyubomirsky, S., Sheldon, K. M., & Schkade, D.",
        journal: "Review of General Psychology, 9(2), 111–131",
        year: 2005,
        doi: "10.1037/1089-2680.9.2.111",
        url: "https://doi.org/10.1037/1089-2680.9.2.111",
        insight:
          "Artigo clássico que estruturou o modelo dos determinantes da felicidade crônica e o papel central das atividades intencionais.",
      },
      {
        title: "The Benefits of Frequent Positive Affect: Does Happiness Lead to Success?",
        authors: "Lyubomirsky, S., King, L., & Diener, E.",
        journal: "Psychological Bulletin, 131(6), 803–855",
        year: 2005,
        doi: "10.1037/0033-2909.131.6.803",
        url: "https://doi.org/10.1037/0033-2909.131.6.803",
        insight:
          "Meta-análise de mais de 225 estudos comprovando que pessoas mais felizes alcançam maior desempenho, renda, saúde e vínculos.",
      },
    ],
  },
  {
    id: "daniel-kahneman",
    order: "07",
    name: "Daniel Kahneman",
    institution: "Princeton University",
    contribution: "Economia comportamental — Nobel 2002",
    milestone: "Prêmio Nobel de Economia 2002 · Psicologia da Decisão & Bem-Estar",
    petal: "cyan",
    quote:
      "Nada na vida é tão importante quanto você pensa que é enquanto está pensando nisso — distinguir o eu que vivencia do eu que lembra muda tudo.",
    bio: "Psicólogo israelense-americano, professor emérito da Universidade de Princeton e laureado com o Prêmio Nobel de Economia em 2002. Ao lado de Amos Tversky e Angus Deaton, desvendou os vieses cognitivos da tomada de decisão (Sistemas 1 e 2) e a distinção científica entre bem-estar emocional diário e avaliação de vida.",
    keyConceptTitle: "Eu Experienciador vs. Eu Memorizador & Economia do Bem-Estar",
    keyConceptSummary:
      "Separa a qualidade emocional vivida momento a momento da avaliação retrospectiva da vida, revelando os limites da renda isolada e o peso decisivo da atenção e da tomada de decisão.",
    courseApplication:
      "Embaseia o Simulador de Decisões, o Pilar 03 (Progresso Socioeconômico) e a leitura crítica do Relatório Mundial da Felicidade no Pilar 07.",
    relatedRoute: "/ciencia-da-felicidade/eixo-7",
    relatedRouteLabel: "Explorar Pilar 07",
    publications: [
      {
        title: "High Income Improves Evaluation of Life but Not Emotional Well-Being",
        authors: "Kahneman, D., & Deaton, A.",
        journal: "Proceedings of the National Academy of Sciences (PNAS), 107(38), 16489–16493",
        year: 2010,
        doi: "10.1073/pnas.1011492107",
        url: "https://doi.org/10.1073/pnas.1011492107",
        insight:
          "Estudo de 450 mil respostas demonstrando que renda eleva a avaliação de vida, mas a alegria diária depende de fatores emocionais e sociais.",
      },
      {
        title: "Prospect Theory: An Analysis of Decision under Risk",
        authors: "Kahneman, D., & Tversky, A.",
        journal: "Econometrica, 47(2), 263–291",
        year: 1979,
        doi: "10.2307/1914185",
        url: "https://doi.org/10.2307/1914185",
        insight:
          "Artigo laureado com o Nobel que fundou a economia comportamental ao explicar a aversão à perda e os desvios da racionalidade.",
      },
    ],
  },
];
