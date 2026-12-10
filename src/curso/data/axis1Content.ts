// Eixo 1: A Ciência da Felicidade como Ferramenta do Florescimento Humano
// Conteúdo por módulo — referências revisadas em auditoria de fontes (dez/2026).
// Regra: todo número precisa apontar a fonte primária; sem fonte localizada, o número sai do texto.

export interface ModuleContent {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  content: string;
  keyInsight: string;
  scientist: string;
  reference: string;
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: "basic" | "intermediate" | "advanced";
  source: string;
}

export interface Flashcard {
  moduleId: string;
  front: string;
  back: string;
}

export interface Scenario {
  id: string;
  moduleId: string;
  title: string;
  context: string;
  options: { text: string; outcome: string; score: string; perma: string }[];
}

export interface Debate {
  id: string;
  moduleId: string;
  topic: string;
  context: string;
  positions: { side: string; argument: string }[];
  synthesis: string;
}

export interface Poem {
  moduleId: string;
  title: string;
  author: string;
  verses: string[];
  reflection: string;
  concept: string;
}

export interface Video {
  moduleId: string;
  title: string;
  speaker: string;
  platform: string;
  duration: string;
  url: string;
  topic: string;
  relevance: string;
}

export interface Evidence {
  moduleId: string;
  title: string;
  stat: string;
  source: string;
  institution: string;
  detail: string;
  category: string;
}

export interface TrailStep {
  id: string;
  moduleId: string;
  dimension: string;
  title: string;
  description: string;
  action: string;
  placeholder: string;
}

// ===== MÓDULOS =====
export const axis1Modules: ModuleContent[] = [
  {
    id: "m1-1",
    title: "Da Filosofia Antiga à Ciência Moderna",
    subtitle: "2.400 anos de busca pela felicidade",
    icon: "📜",
    content: `A busca pela felicidade acompanha a humanidade desde seus primeiros registros filosóficos. Aristóteles, na "Ética a Nicômaco" (c. 350 a.C.), introduziu o conceito de **Eudaimonia** — a felicidade como exercício de virtude e excelência, não mero prazer momentâneo.

Marcos fundamentais desta jornada:

• **Aristóteles (384-322 a.C.)** — Eudaimonia: viver bem e agir bem
• **Epicuro (341-270 a.C.)** — Ataraxia: tranquilidade da alma pela moderação
• **Jeremy Bentham (1748-1832)** — Utilitarismo: "a maior felicidade para o maior número"
• **William James (1890)** — "Princípios da Psicologia": hábitos como base do caráter
• **Abraham Maslow (1943)** — Hierarquia das Necessidades: auto-atualização como ápice
• **Carl Rogers (1961)** — Tendência atualizante: o ser humano tende ao crescimento
• **Martin Seligman (1998)** — Discurso na APA: nasce a Psicologia Positiva`,
    keyInsight: "A felicidade deixou de ser tema filosófico para se tornar ciência empírica a partir de 1998, quando Martin Seligman propôs a Psicologia Positiva como campo de estudo sistemático.",
    scientist: "Martin Seligman",
    reference: "Seligman, M.E.P. (2002). Authentic Happiness. Free Press."
  },
  {
    id: "m1-2",
    title: "Psicologia Positiva: A Ciência do Florescimento",
    subtitle: "Do déficit à potencialidade humana",
    icon: "🔬",
    content: `A Psicologia Positiva, fundada por **Martin Seligman** e **Mihaly Csikszentmihalyi** em 1998, inverteu o paradigma: em vez de focar apenas em patologias, passou a estudar sistematicamente o que faz a vida valer a pena.

**Três pilares fundamentais:**

1. **Experiências Positivas** — Emoções como gratidão, flow, esperança
2. **Traços Positivos** — Forças de caráter (Peterson & Seligman, 2004: 24 forças, 6 virtudes universais)
3. **Instituições Positivas** — Organizações, escolas e comunidades que promovem o florescimento

**Disciplinas basilares:**
- Psicologia Positiva (Seligman, Csikszentmihalyi)
- Neurociência Afetiva (Davidson — meditação altera estrutura cerebral, 2003)
- Economia Comportamental (Kahneman — Nobel 2002)
- Sociologia do Bem-estar (Helliwell — World Happiness Report)`,
    keyInsight: "Peterson & Seligman (2004) identificaram 24 forças de caráter universais agrupadas em 6 virtudes: Sabedoria, Coragem, Humanidade, Justiça, Temperança e Transcendência.",
    scientist: "Mihaly Csikszentmihalyi",
    reference: "Csikszentmihalyi, M. (1990). Flow: The Psychology of Optimal Experience. Harper & Row."
  },
  {
    id: "m1-3",
    title: "Método PERMA+V · Dimensões do Bem-Estar",
    subtitle: "As 6 dimensões do florescimento humano",
    icon: "🌸",
    content: `O modelo PERMA foi proposto por **Martin Seligman (2011)** em "Flourish" e posteriormente expandido com o "+V" (Vitalidade):

**P — Positive Emotions (Emoções Positivas)**
Cultivar alegria, gratidão, serenidade, esperança e amor. Barbara Fredrickson (2009) demonstrou que emoções positivas ampliam nosso repertório cognitivo (Broaden) e constroem recursos pessoais duradouros (Build).

**E — Engagement (Engajamento/Flow)**
Estado de imersão total descrito por Csikszentmihalyi (1990). Ocorre quando habilidades correspondem ao desafio — o tempo parece parar.

**R — Relationships (Relacionamentos Positivos)**
O Estudo de Harvard sobre Desenvolvimento Adulto, iniciado em 1938 e com mais de 85 anos de dados (Waldinger & Schulz, 2023), aponta relacionamentos de qualidade como um dos preditores mais consistentes de saúde e felicidade.

**M — Meaning (Significado/Propósito)**
Pertencer e servir algo maior que o eu. Viktor Frankl (1946) demonstrou que o sentido é essencial mesmo nas circunstâncias mais adversas.

**A — Accomplishment (Conquista/Realização)**
Buscar objetivos pelo valor intrínseco de crescer. Angela Duckworth (2016) propôs o grit (paixão + perseverança por objetivos de longo prazo); uma meta-análise posterior mostrou que ele se sobrepõe à conscienciosidade e prediz desempenho de forma modesta (Credé, Tynan & Harms, 2017).

**V — Vitality (Vitalidade/Saúde)**
Bem-estar físico como fundamento. Exercício, sono e nutrição impactam diretamente a capacidade de florescer.`,
    keyInsight: "O PERMA+V não é uma receita linear — cada dimensão se reforça mutuamente. Uma pessoa pode ter alto engajamento mas baixo significado, e vice-versa.",
    scientist: "Martin Seligman",
    reference: "Seligman, M.E.P. (2011). Flourish: A Visionary New Understanding of Happiness and Well-being. Free Press."
  },
  {
    id: "m1-4",
    title: "Método SPIRE · Bem-Estar Integral",
    subtitle: "Felicidade integral por Tal Ben-Shahar",
    icon: "✨",
    content: `**Tal Ben-Shahar**, que lecionou em Harvard um dos cursos mais procurados da universidade em 2006 ("Positive Psychology"), desenvolveu o método **SPIRE** como modelo holístico de felicidade integral:

**S — Spiritual (Espiritual)**
Viver com propósito e presença mindful. Não necessariamente religioso — é sobre encontrar significado no cotidiano e praticar atenção plena.

**P — Physical (Físico)**
Cuidar do corpo como fundamento do bem-estar. Exercício regular libera BDNF (Brain-Derived Neurotrophic Factor), fortalecendo conexões neurais.

**I — Intellectual (Intelectual)**
Curiosidade profunda e aprendizado contínuo. Carol Dweck (2006) demonstrou que o mindset de crescimento é base para o desenvolvimento intelectual.

**R — Relational (Relacional)**
Nutrir relacionamentos autênticos. John Gottman identificou que a proporção 5:1 de interações positivas/negativas prediz a sustentabilidade de relacionamentos.

**E — Emotional (Emocional)**
Cultivar resiliência emocional. Permitir-se sentir toda a gama de emoções, incluindo as difíceis (Brené Brown — vulnerabilidade como força).`,
    keyInsight: "Ben-Shahar propõe que a felicidade não é um destino, mas uma prática diária em múltiplas dimensões. O SPIRE complementa o PERMA ao enfatizar a integralidade corpo-mente-espírito.",
    scientist: "Tal Ben-Shahar",
    reference: "Ben-Shahar, T. (2021). The SPIRE of Happiness. In: Happiness Studies. Palgrave Macmillan."
  },
  {
    id: "m1-5",
    title: "Broaden-and-Build & Hedonia vs. Eudaimonia",
    subtitle: "Teorias integradoras do bem-estar",
    icon: "🧠",
    content: `**Teoria Broaden-and-Build (Barbara Fredrickson, 2001)**

As emoções positivas não são apenas agradáveis — elas AMPLIAM (broaden) nosso repertório de pensamento-ação e CONSTROEM (build) recursos pessoais duradouros:

• Alegria → criatividade e vontade de brincar/explorar
• Interesse → curiosidade e motivação para aprender
• Serenidade → capacidade de integrar experiências
• Gratidão → fortalecimento de laços sociais

**Nota de Rigor Científico (Brown, Sokal & Friedman, 2013):**
A Teoria Broaden-and-Build (Fredrickson, 1998/2001) é amplamente validada na literatura empírica; porém, a fórmula matemática exata da "razão 2,9013 / 3:1" (Losada) teve a parte matemática retirada pelo *American Psychologist* em 2013, após a crítica de Brown, Sokal & Friedman (2013). A evidência robusta mostra que cultivar mais emoções positivas genuínas fortalece a resiliência, sem um corte matemático fixo universal.

**Florescimento Humano (VanderWeele, 2017, PNAS):**
Tyler VanderWeele (Harvard) integra 6 domínios mensuráveis do florescimento: felicidade e satisfação de vida, saúde física e mental, propósito e sentido, caráter e virtude, relacionamentos sociais próximos e estabilidade material.

**Eudaimonia vs. Hedonia**

• **Hedonia** (Aristipo de Cirene): Prazer, conforto, evitação de dor. Satisfação momentânea.
• **Eudaimonia** (Aristóteles): Virtude, excelência, viver de acordo com o daimon (verdadeira natureza).

**Integração (Huta & Ryan, 2010):**
A felicidade sustentável requer AMBAS: momentos de prazer E busca por significado. Pessoas com orientação eudaimônica reportam maior bem-estar a longo prazo, enquanto a hedonia pura sofre de adaptação hedônica (Brickman & Campbell, 1971).`,
    keyInsight: "A Teoria Broaden-and-Build (Fredrickson, 2001) e o modelo de Florescimento (VanderWeele, 2017) confirmam que emoções positivas ampliam recursos duradouros — e a eudaimonia resiste melhor à adaptação hedônica.",
    scientist: "Barbara Fredrickson & Tyler VanderWeele",
    reference: "Fredrickson, B.L. (2001). American Psychologist, 56(3): 218–226; Brown, Sokal & Friedman (2013), Am. Psychol. 68(9); VanderWeele (2017), PNAS 114(31)."
  },
];

// ===== QUIZ POR MÓDULO =====
export const axis1Quiz: QuizQuestion[] = [
  // --- m1-1: Filosofia Antiga ---
  { id: "q1-1a", moduleId: "m1-1", question: "Qual filósofo grego introduziu o conceito de Eudaimonia como felicidade através da virtude?", options: ["Platão", "Aristóteles", "Sócrates", "Epicuro"], correct: 1, explanation: "Aristóteles, na 'Ética a Nicômaco' (c. 350 a.C.), definiu Eudaimonia como viver bem e agir bem — felicidade como exercício da virtude, não mero prazer.", difficulty: "basic", source: "Aristóteles. Ética a Nicômaco, c. 350 a.C." },
  { id: "q1-1b", moduleId: "m1-1", question: "O conceito de Ataraxia (tranquilidade da alma pela moderação) pertence a qual filósofo?", options: ["Aristóteles", "Sêneca", "Epicuro", "Platão"], correct: 2, explanation: "Epicuro (341-270 a.C.) propôs a Ataraxia como estado ideal — tranquilidade através da moderação dos desejos e apreciação dos prazeres simples.", difficulty: "basic", source: "Epicuro. Carta a Meneceu, c. 300 a.C." },
  { id: "q1-1c", moduleId: "m1-1", question: "Abraham Maslow propôs a Hierarquia das Necessidades em que ano?", options: ["1933", "1943", "1953", "1963"], correct: 1, explanation: "Em 1943, Maslow publicou 'A Theory of Human Motivation', propondo que necessidades humanas se organizam em uma hierarquia, culminando na auto-atualização.", difficulty: "intermediate", source: "Maslow, A.H. (1943). A Theory of Human Motivation. Psychological Review, 50(4)." },
  { id: "q1-1d", moduleId: "m1-1", question: "Em que ano Martin Seligman propôs oficialmente a Psicologia Positiva em seu discurso presidencial da APA?", options: ["1990", "1995", "1998", "2002"], correct: 2, explanation: "Em 1998, Seligman usou seu discurso presidencial na APA para propor que a psicologia deveria estudar também o que faz a vida valer a pena.", difficulty: "basic", source: "Seligman, M.E.P. (1999). The President's Address. American Psychologist, 54(8)." },

  // --- m1-2: Psicologia Positiva ---
  { id: "q1-2a", moduleId: "m1-2", question: "Quantas forças de caráter universais foram identificadas por Peterson & Seligman (2004)?", options: ["12", "18", "24", "30"], correct: 2, explanation: "Peterson & Seligman (2004) identificaram 24 forças de caráter agrupadas em 6 virtudes universais no manual 'Character Strengths and Virtues'.", difficulty: "basic", source: "Peterson, C. & Seligman, M.E.P. (2004). Character Strengths and Virtues. Oxford University Press." },
  { id: "q1-2b", moduleId: "m1-2", question: "Daniel Kahneman recebeu o Prêmio Nobel de Economia em que ano?", options: ["1998", "2000", "2002", "2004"], correct: 2, explanation: "Kahneman ganhou o Nobel de Economia em 2002 por seu trabalho sobre julgamento e tomada de decisão sob incerteza, integrando psicologia e economia.", difficulty: "intermediate", source: "Kahneman, D. (2011). Thinking, Fast and Slow. Farrar, Straus and Giroux." },
  { id: "q1-2c", moduleId: "m1-2", question: "Em Davidson et al. (2003), após quantas semanas de treino em meditação foram observadas maior ativação frontal esquerda (EEG) e melhor resposta imune à vacina?", options: ["2 semanas", "4 semanas", "8 semanas", "12 semanas"], correct: 2, explanation: "Davidson et al. (2003) observaram, após 8 semanas de meditação, maior ativação elétrica frontal esquerda e melhor resposta imune à vacina da gripe. O estudo não mediu estrutura cerebral; mudanças estruturais após 8 semanas não se confirmaram em ensaio rigoroso (Kral, Davidson et al., 2022).", difficulty: "advanced", source: "Davidson, R.J. et al. (2003). Psychosomatic Medicine." },
  { id: "q1-2d", moduleId: "m1-2", question: "Quais são os três pilares da Psicologia Positiva?", options: ["Saúde, Riqueza, Sabedoria", "Experiências Positivas, Traços Positivos, Instituições Positivas", "Corpo, Mente, Espírito", "Hedonia, Eudaimonia, Ataraxia"], correct: 1, explanation: "A Psicologia Positiva se estrutura em: (1) Experiências Positivas, (2) Traços Positivos (forças de caráter), e (3) Instituições Positivas.", difficulty: "basic", source: "Seligman, M.E.P. & Csikszentmihalyi, M. (2000). American Psychologist, 55(1)." },

  // --- m1-3: PERMA+V ---
  { id: "q1-3a", moduleId: "m1-3", question: "Qual o 'R' no método PERMA+V de Seligman?", options: ["Resiliência", "Realização", "Relationships (Relacionamentos)", "Reflexão"], correct: 2, explanation: "O 'R' refere-se a Relationships (Relacionamentos Positivos). O Estudo de Harvard aponta relacionamentos de qualidade como um dos preditores mais consistentes de saúde e felicidade.", difficulty: "basic", source: "Seligman, M.E.P. (2011). Flourish. Free Press." },
  { id: "q1-3b", moduleId: "m1-3", question: "O Estudo de Harvard sobre Desenvolvimento Adulto está ativo há mais de quantos anos?", options: ["25 anos", "50 anos", "85 anos", "120 anos"], correct: 2, explanation: "Iniciado em 1938, o Estudo de Harvard acompanha participantes e suas famílias há mais de 85 anos — um dos estudos longitudinais mais longos sobre a vida adulta.", difficulty: "intermediate", source: "Waldinger, R.J. & Schulz, M.S. (2023). The Good Life. Simon & Schuster." },
  { id: "q1-3c", moduleId: "m1-3", question: "Angela Duckworth mostrou que 'Grit' é a combinação de:", options: ["Inteligência + Esforço", "Determinação + Paixão por objetivos de longo prazo", "Talento + Prática", "Otimismo + Resiliência"], correct: 1, explanation: "Grit, segundo Duckworth (2016), é a combinação de perseverança e paixão por objetivos de longo prazo — conceito influente, mas Credé, Tynan & Harms (2017) mostraram que seu efeito sobre o desempenho é modesto e se sobrepõe à conscienciosidade.", difficulty: "intermediate", source: "Duckworth, A. (2016). Grit: The Power of Passion and Perseverance. Scribner." },
  { id: "q1-3d", moduleId: "m1-3", question: "Viktor Frankl, autor de 'Em Busca de Sentido', representou qual dimensão do PERMA+V?", options: ["P — Emoções Positivas", "E — Engajamento", "M — Significado", "A — Realização"], correct: 2, explanation: "Frankl (1946) é referência central para o 'M' (Meaning/Significado). Ele demonstrou que encontrar propósito é essencial para a sobrevivência psicológica, mesmo em campos de concentração.", difficulty: "basic", source: "Frankl, V. (1946). Man's Search for Meaning." },

  // --- m1-4: SPIRE ---
  { id: "q1-4a", moduleId: "m1-4", question: "No método SPIRE de Tal Ben-Shahar, o que representa o 'I'?", options: ["Intencionalidade", "Intellectual (Intelectual)", "Integridade", "Introspecção"], correct: 1, explanation: "O 'I' em SPIRE representa Intellectual (Intelectual) — curiosidade profunda e aprendizado contínuo como pilar do bem-estar integral.", difficulty: "basic", source: "Ben-Shahar, T. (2021). The SPIRE of Happiness. In: Happiness Studies. Palgrave Macmillan." },
  { id: "q1-4b", moduleId: "m1-4", question: "A proporção de interações positivas/negativas que prediz sustentabilidade de relacionamentos segundo John Gottman é:", options: ["2:1", "3:1", "5:1", "7:1"], correct: 2, explanation: "Gottman identificou que casais estáveis mantêm proporção de 5:1 interações positivas para negativas. Abaixo disso, a relação tende a se deteriorar.", difficulty: "intermediate", source: "Gottman, J. (1994). Why Marriages Succeed or Fail. Simon & Schuster." },
  { id: "q1-4c", moduleId: "m1-4", question: "Carol Dweck é conhecida por seu trabalho sobre:", options: ["Inteligência emocional", "Mindset de crescimento", "Flow", "Grit"], correct: 1, explanation: "Carol Dweck (2006) demonstrou que o mindset de crescimento (crença de que habilidades podem ser desenvolvidas) é fundamental para aprendizado e resiliência.", difficulty: "basic", source: "Dweck, C. (2006). Mindset: The New Psychology of Success. Random House." },
  { id: "q1-4d", moduleId: "m1-4", question: "O BDNF (Brain-Derived Neurotrophic Factor), mencionado na dimensão Physical do SPIRE, é liberado principalmente por:", options: ["Sono profundo", "Meditação", "Exercício físico", "Alimentação saudável"], correct: 2, explanation: "Exercício físico regular é o principal estímulo para liberação de BDNF, uma proteína que fortalece conexões neurais e promove neuroplasticidade.", difficulty: "advanced", source: "Ratey, J. (2008). Spark: The Revolutionary New Science of Exercise and the Brain. Little, Brown." },

  // --- m1-5: Broaden-and-Build ---
  { id: "q1-5a", moduleId: "m1-5", question: "O que a literatura científica (Fredrickson, 2001; Brown, Sokal & Friedman, 2013) confirma sobre a Teoria Broaden-and-Build?", options: ["Existe um corte matemático exato e universal de 2,9013", "Emoções positivas ampliam repertório cognitivo e constroem recursos duradouros, sem depender de uma razão fixa", "Emoções negativas devem ser totalmente eliminadas", "A teoria foi descartada por completo"], correct: 1, explanation: "A Teoria Broaden-and-Build (Fredrickson, 2001) é solidamente validada, enquanto a matemática da razão fixa 2,9013/3:1 foi parcialmente retratada por Brown, Sokal & Friedman (2013).", difficulty: "intermediate", source: "Fredrickson (2001); Brown, Sokal & Friedman (2013), American Psychologist." },
  { id: "q1-5b", moduleId: "m1-5", question: "A 'adaptação hedônica' demonstra que:", options: ["Pessoas se adaptam naturalmente ao frio", "Conquistas materiais geram felicidade duradoura", "O nível de felicidade tende a retornar a uma linha de base após eventos positivos ou negativos", "A hedonia é superior à eudaimonia"], correct: 2, explanation: "A adaptação hedônica (Brickman & Campbell, 1971) demonstra que tanto eventos muito positivos quanto negativos têm impacto emocional temporário.", difficulty: "intermediate", source: "Brickman, P. & Campbell, D.T. (1971). Hedonic relativism and planning the good society." },
  { id: "q1-5c", moduleId: "m1-5", question: "Huta & Ryan (2010) encontraram mais bem-estar em quem combina:", options: ["Hedonia pura", "Eudaimonia pura", "Integração de hedonia e eudaimonia", "Evitação de emoções negativas"], correct: 2, explanation: "A integração de prazer (hedonia) e propósito (eudaimonia) produz o bem-estar mais sustentável e resistente à adaptação hedônica.", difficulty: "advanced", source: "Huta, V. & Ryan, R.M. (2010). Pursuing pleasure or virtue: the differential and overlapping well-being benefits of hedonic and eudaimonic motives. Journal of Happiness Studies, 11, 735–762." },
  { id: "q1-5d", moduleId: "m1-5", question: "O conceito de 'Flow' — estado de imersão total — foi desenvolvido por qual pesquisador?", options: ["Martin Seligman", "Mihaly Csikszentmihalyi", "Daniel Kahneman", "Richard Davidson"], correct: 1, explanation: "Mihaly Csikszentmihalyi descreveu o Flow em 1990 como um estado de absorção completa quando habilidades correspondem ao nível do desafio.", difficulty: "basic", source: "Csikszentmihalyi, M. (1990). Flow: The Psychology of Optimal Experience." },
];

// ===== FLASHCARDS POR MÓDULO =====
export const axis1Flashcards: Flashcard[] = [
  // m1-1
  { moduleId: "m1-1", front: "Eudaimonia", back: "Conceito aristotélico de felicidade como exercício de virtude e excelência — viver bem e agir bem (Aristóteles, Ética a Nicômaco, c. 350 a.C.)" },
  { moduleId: "m1-1", front: "Ataraxia", back: "Tranquilidade da alma pela moderação dos desejos. Conceito epicurista de estado ideal de paz interior (Epicuro, c. 300 a.C.)" },
  { moduleId: "m1-1", front: "Utilitarismo", back: "Filosofia de Jeremy Bentham (1748-1832): 'a maior felicidade para o maior número'. Base do pensamento consequencialista sobre bem-estar." },
  { moduleId: "m1-1", front: "Auto-atualização", back: "Topo da Hierarquia de Maslow (1943): realização plena do potencial humano. Necessidade de crescimento pessoal e expressão criativa." },

  // m1-2
  { moduleId: "m1-2", front: "Psicologia Positiva", back: "Campo fundado por Seligman & Csikszentmihalyi (1998): estudo científico do que faz a vida valer a pena — experiências, traços e instituições positivas." },
  { moduleId: "m1-2", front: "Forças de Caráter", back: "24 forças universais em 6 virtudes identificadas por Peterson & Seligman (2004): Sabedoria, Coragem, Humanidade, Justiça, Temperança, Transcendência." },
  { moduleId: "m1-2", front: "Neurociência Afetiva", back: "Campo de Richard Davidson: estudo de como emoções se manifestam no cérebro. Davidson et al. (2003): 8 semanas de meditação mudaram a atividade elétrica frontal e a resposta imune." },
  { moduleId: "m1-2", front: "Economia Comportamental", back: "Integração de psicologia e economia. Daniel Kahneman (Nobel 2002) mostrou vieses cognitivos na tomada de decisão sobre bem-estar." },

  // m1-3
  { moduleId: "m1-3", front: "PERMA+V", back: "Método de Seligman (2011): Positive Emotions, Engagement, Relationships, Meaning, Accomplishment + Vitality — 6 dimensões do bem-estar." },
  { moduleId: "m1-3", front: "Flow", back: "Estado de imersão total quando habilidades correspondem ao desafio. O tempo parece parar. (Csikszentmihalyi, 1990) — dimensão E do PERMA." },
  { moduleId: "m1-3", front: "Grit", back: "Combinação de determinação e paixão por objetivos de longo prazo. Prediz desempenho de forma modesta e se sobrepõe à conscienciosidade (Duckworth, 2016; Credé et al., 2017) — dimensão A." },
  { moduleId: "m1-3", front: "Logoterapia", back: "Terapia pelo sentido de Viktor Frankl (1946). Mesmo em sofrimento extremo, encontrar propósito é possível e essencial — dimensão M do PERMA." },

  // m1-4
  { moduleId: "m1-4", front: "SPIRE", back: "Método de Ben-Shahar: Spiritual, Physical, Intellectual, Relational, Emotional — modelo holístico de felicidade integral praticada diariamente." },
  { moduleId: "m1-4", front: "Mindset de Crescimento", back: "Carol Dweck (2006): crença de que habilidades podem ser desenvolvidas com esforço e prática. Oposto do mindset fixo." },
  { moduleId: "m1-4", front: "Proporção 5:1 de Gottman", back: "John Gottman descobriu que casais estáveis mantêm 5 interações positivas para cada negativa. Abaixo disso, relacionamentos se deterioram." },
  { moduleId: "m1-4", front: "BDNF", back: "Brain-Derived Neurotrophic Factor: proteína liberada pelo exercício físico que fortalece conexões neurais e promove neuroplasticidade (Ratey, 2008)." },

  // m1-5
  { moduleId: "m1-5", front: "Broaden-and-Build", back: "Teoria de Fredrickson (2001): emoções positivas AMPLIAM repertório cognitivo e CONSTROEM recursos pessoais duradouros." },
  { moduleId: "m1-5", front: "Nota Crítica sobre a Razão 3:1", back: "A Broaden-and-Build (Fredrickson, 2001) é sólida, mas o limiar matemático exato 2,9013/3:1 foi retratado (Brown, Sokal & Friedman, 2013, American Psychologist)." },
  { moduleId: "m1-5", front: "Adaptação Hedônica", back: "Tendência de retornar a um nível base de felicidade após eventos positivos ou negativos (Brickman & Campbell, 1971). A 'esteira hedônica'." },
  { moduleId: "m1-5", front: "Hedonia vs. Eudaimonia", back: "Hedonia = prazer momentâneo (Aristippus). Eudaimonia = virtude e propósito (Aristóteles). A integração de ambas é ideal (Huta & Ryan, 2010)." },
];

// ===== CENÁRIOS DO SIMULADOR POR MÓDULO =====
export const axis1Scenarios: Scenario[] = [
  { id: "s1-1", moduleId: "m1-1", title: "O Dilema de Sócrates: Prazer ou Virtude?", context: "Você é professor de filosofia e recebe duas propostas: dar aulas em uma escola de elite com alto salário (mas currículo rígido sem espaço para pensamento crítico) ou em uma escola pública inovadora (menor salário, mas liberdade para ensinar filosofia prática da felicidade).", options: [
    { text: "Escola de elite (Hedonia — conforto material)", outcome: "O salário alto traz conforto, mas após 6 meses a falta de propósito gera insatisfação. Aristóteles diria que você escolheu 'chrematistike' (acúmulo) em vez de 'eudaimonia' (excelência).", score: "P:4 E:3 R:3 M:2 A:5 V:4", perma: "Baixo Significado (M)" },
    { text: "Escola pública inovadora (Eudaimonia — propósito)", outcome: "Como Carl Rogers (1961) propôs, a tendência atualizante floresce em ambientes de liberdade. Você experimenta Flow (Csikszentmihalyi) ao criar aulas transformadoras.", score: "P:7 E:8 R:7 M:9 A:6 V:6", perma: "Alto Significado (M) e Engajamento (E)" },
    { text: "Negociar meio-período em cada (Integração)", outcome: "William James (1890) argumentou que hábitos moldam o caráter. Ao integrar ambos, você cria hábitos de excelência e sustentabilidade financeira.", score: "P:7 E:7 R:6 M:7 A:7 V:6", perma: "Equilíbrio Hedonia-Eudaimonia" },
  ]},
  { id: "s1-2", moduleId: "m1-2", title: "Forças de Caráter na Prática", context: "Uma colega está desmotivada no trabalho. Usando a classificação VIA de Peterson & Seligman (2004), como você ajudaria ela a descobrir e aplicar suas forças de caráter?", options: [
    { text: "Sugerir o teste VIA e discutir as 5 forças principais", outcome: "A pesquisa de Peterson & Seligman (2004) mostra que usar suas forças de caráter principais diariamente aumenta o bem-estar. A autoconhecimento é o primeiro passo.", score: "P:6 E:7 R:7 M:7 A:6 V:5", perma: "Engajamento (E) elevado" },
    { text: "Focar apenas em corrigir suas fraquezas", outcome: "A abordagem tradicional focava em déficits. Seligman (1998) mostrou que focar em forças é mais eficaz que corrigir fraquezas para o florescimento.", score: "P:3 E:3 R:4 M:4 A:5 V:3", perma: "Abordagem de déficit — menos eficaz" },
    { text: "Redesenhar o trabalho para usar suas forças (Job Crafting)", outcome: "Wrzesniewski & Dutton (2001) demonstraram que 'job crafting' — redesenhar tarefas para alinhar com forças — aumenta significativamente o engajamento e satisfação.", score: "P:8 E:9 R:6 M:8 A:7 V:6", perma: "PERMA+V otimizado pela aplicação prática" },
  ]},
  { id: "s1-3", moduleId: "m1-3", title: "A Escolha de Maria: Eudaimonia vs. Hedonia", context: "Maria recebeu duas ofertas de emprego. A primeira paga 40% mais, mas é trabalho burocrático sem significado pessoal. A segunda paga menos, mas é em uma ONG de educação — algo que ela sempre sonhou.", options: [
    { text: "Aceitar o emprego com maior salário (Hedonia)", outcome: "Maria tem conforto, mas após 6 meses relata 'vazio existencial'. A adaptação hedônica (Brickman & Campbell, 1971) normaliza o prazer do salário.", score: "P:3 E:2 R:4 M:2 A:5 V:3", perma: "Baixo Significado (M)" },
    { text: "Aceitar a ONG (Eudaimonia)", outcome: "Maria experimenta Flow (Csikszentmihalyi, 1990) e sente 'propósito profundo'. Seligman (2011) mostra que significado é mais resistente à adaptação hedônica.", score: "P:7 E:8 R:7 M:9 A:6 V:6", perma: "Alto M e E" },
    { text: "Negociar trabalho meio-período em cada", outcome: "Fredrickson (2009) mostra que emoções positivas ampliam soluções criativas. Maria integra Hedonia e Eudaimonia — a combinação mais sustentável (Huta & Ryan, 2010).", score: "P:8 E:7 R:6 M:8 A:7 V:5", perma: "Integração Hedonia-Eudaimonia" },
  ]},
  { id: "s1-4", moduleId: "m1-4", title: "Burnout vs. SPIRE: O Caso do Executivo", context: "Carlos é um executivo de sucesso financeiro, mas dorme 5h/noite, não pratica exercício, trabalha 12h/dia e seus relacionamentos estão se deteriorando. Usando o SPIRE de Ben-Shahar:", options: [
    { text: "Focar apenas na dimensão Physical (dormir e exercitar)", outcome: "Ratey (2008) mostra que exercício libera BDNF e melhora cognição. Mas o SPIRE é holístico — tratar apenas uma dimensão é insuficiente.", score: "P:5 E:4 R:3 M:3 A:5 V:8", perma: "Vitalidade alta, mas desequilíbrio" },
    { text: "Implementar o SPIRE completo gradualmente", outcome: "Ben-Shahar propõe mudanças em todas as 5 dimensões simultaneamente. Carlos começa com 10min de meditação (S), caminhada (P), leitura (I), jantar em família (R) e diário emocional (E).", score: "P:7 E:7 R:7 M:7 A:6 V:7", perma: "SPIRE equilibrado" },
    { text: "Pedir demissão imediatamente", outcome: "Decisões impulsivas ignoram o princípio de Dweck (2006) do mindset de crescimento. Mudanças graduais e estratégicas são mais sustentáveis que rupturas radicais.", score: "P:6 E:3 R:5 M:5 A:3 V:5", perma: "Risco de nova inadaptação" },
  ]},
  { id: "s1-5", moduleId: "m1-5", title: "O Gestor e o Programa de Bem-estar", context: "Pedro é diretor de empresa com alta produtividade mas burnout crescente. Ele precisa decidir: investir em programa de bem-estar (2h/semana dos funcionários) ou manter foco em metas trimestrais.", options: [
    { text: "Manter foco em metas (curto prazo)", outcome: "Metas são atingidas, mas a rotatividade tende a subir: na meta-análise Q12 da Gallup (2024), equipes no quartil superior de engajamento têm de 21% a 51% menos turnover. A produtividade cai no médio prazo. Fredrickson mostraria: sem emoções positivas, o repertório cognitivo se estreita.", score: "P:2 E:3 R:2 M:3 A:7 V:2", perma: "Desequilíbrio PERMA+V" },
    { text: "Implementar programa de bem-estar", outcome: "Estudos controlados em laboratório mostram ganho de ~12% em produtividade (Oswald, Proto & Sgroi, 2015) e estudo de campo real encontrou +13% em vendas com maior felicidade semanal (Bellet, De Neve & Ward, 2024). A teoria Broaden-and-Build explica como emoções positivas ampliam repertório cognitivo e resiliência.", score: "P:8 E:7 R:8 M:7 A:6 V:8", perma: "PERMA+V equilibrado" },
    { text: "Programa piloto com 1 equipe", outcome: "Abordagem baseada em evidências! O grupo piloto serve como 'prova social' (Cialdini, 2006) e permite medir impacto antes de escalar — a ciência em ação.", score: "P:7 E:8 R:7 M:7 A:8 V:7", perma: "Abordagem científica aplicada" },
  ]},
];

// ===== DEBATES POR MÓDULO =====
export const axis1Debates: Debate[] = [
  { id: "d1-1", moduleId: "m1-1", topic: "Aristóteles estava certo? A Eudaimonia é superior ao prazer?", context: "Por 2.400 anos, filósofos debatem: Aristóteles (eudaimonia/virtude) vs. Aristippus de Cirene (hedonia/prazer). A ciência moderna traz dados para este debate milenar.", positions: [
    { side: "Eudaimonia é superior", argument: "Aristóteles argumentava que o prazer é passageiro enquanto a virtude é duradoura. Dados modernos (Huta & Ryan, 2010) indicam que a orientação eudaimônica se associa a bem-estar mais duradouro." },
    { side: "Hedonia é essencial", argument: "Epicuro e pensadores modernos argumentam que sem prazer, não há motivação para agir. Fredrickson (2009) mostra que emoções positivas (prazerosas) são o combustível da cognição expandida." },
  ], synthesis: "A ciência sugere integração: momentos de prazer energizam (hedonia), enquanto propósito sustenta (eudaimonia). Pessoas que cultivam ambas reportam o maior florescimento (Huta & Ryan, 2010)." },

  { id: "d1-2", moduleId: "m1-2", topic: "Felicidade pode ser ensinada ou é inata?", context: "Lyubomirsky, Sheldon & Schkade (2005) propuseram: 50% genética, 10% circunstâncias, 40% atividades intencionais — divisão depois criticada como estatisticamente inválida (Brown & Rohrer, 2019). O que a evidência permite dizer sobre educar para a felicidade?", positions: [
    { side: "A favor do ensino", argument: "Mesmo sem uma porcentagem fixa, intervenções intencionais mostram efeitos mensuráveis, o que abre espaço para a educação. Programas como PERMA de Seligman demonstram resultados mensuráveis em escolas e organizações." },
    { side: "Fator genético predomina", argument: "O set point genético de 50% sugere limites significativos. A adaptação hedônica (Brickman, 1971) mostra que intervenções podem ter efeito apenas temporário." },
  ], synthesis: "Embora genética defina um 'corredor' de felicidade, práticas intencionais nos posicionam no topo desse corredor (Lyubomirsky, 2007). A educação em felicidade é cientificamente justificada." },

  { id: "d1-3", moduleId: "m1-3", topic: "O PERMA+V captura todas as dimensões da felicidade humana?", context: "Seligman (2011) propôs 5 dimensões (PERMA), expandidas para 6 (+V). Mas seria suficiente? Ben-Shahar propõe o SPIRE como alternativa.", positions: [
    { side: "PERMA+V é abrangente", argument: "As 6 dimensões cobrem as principais áreas de pesquisa em bem-estar. É um método empiricamente validado e amplamente utilizado em pesquisa e intervenções." },
    { side: "PERMA+V tem lacunas", argument: "Não aborda explicitamente espiritualidade, curiosidade intelectual ou gestão emocional de forma separada. O SPIRE de Ben-Shahar complementa com dimensões como Spiritual e Intellectual." },
  ], synthesis: "Métodos científicos são mapas, não territórios. PERMA+V e SPIRE são complementares: PERMA enfatiza resultados do florescimento, SPIRE enfatiza práticas diárias. Usar ambos oferece visão mais completa." },

  { id: "d1-4", moduleId: "m1-4", topic: "Mindset de crescimento vs. aceitação: quando cada abordagem é mais apropriada?", context: "Dweck (2006) enfatiza crescimento; tradições contemplativas enfatizam aceitação. Como equilibrar 'melhorar' com 'aceitar quem se é'?", positions: [
    { side: "Mindset de crescimento prevalece", argument: "Dweck (2006) demonstrou que crer na capacidade de crescer leva a maior resiliência e aprendizado. No SPIRE, a dimensão Intellectual depende dessa mentalidade." },
    { side: "Aceitação é igualmente vital", argument: "Brené Brown e tradições contemplativas mostram que aceitar vulnerabilidades é fonte de força. Forçar 'crescimento' constante pode gerar burnout e auto-crítica destrutiva." },
  ], synthesis: "Ben-Shahar propõe a 'aceitação ativa': aceitar quem somos AGORA enquanto nos movemos em direção a quem podemos ser. Ambas posturas são necessárias em momentos diferentes." },

  { id: "d1-5", moduleId: "m1-5", topic: "Emoções negativas devem ser eliminadas ou abraçadas?", context: "Fredrickson (2001) mostra que cultivar emoções positivas amplia o repertório cognitivo, mas a 'positividade tóxica' surge quando se suprime emoções difíceis. Qual o equilíbrio?", positions: [
    { side: "Cultivar mais emoções positivas", argument: "Fredrickson (2001) demonstra pela teoria Broaden-and-Build que emoções positivas ampliam cognição e constroem recursos duradouros (sem depender de uma razão matemática fixa como 3:1, retratada por Brown, Sokal & Friedman, 2013)." },
    { side: "Abraçar a gama completa", argument: "Susan David (2016) argumenta por 'agilidade emocional' — emoções difíceis carregam informação valiosa. Suprimi-las gera problemas maiores a longo prazo." },
  ], synthesis: "A ciência sugere: não suprimir emoções negativas nem ruminar nelas. A teoria Broaden-and-Build (Fredrickson, 2001) sustenta cultivar emoções positivas genuínas sem exigir razão fixa (Brown, Sokal & Friedman, 2013), integrando-as à agilidade emocional." },
];

// ===== POESIAS POR MÓDULO =====
export const axis1Poems: Poem[] = [
  { moduleId: "m1-1", title: "Eudaimonia", author: "Inspirado em Aristóteles", verses: ["Não é no prazer fugaz que a alma se encontra,", "Mas na virtude exercida, dia após dia, sem conta.", "Eudaimonia — viver bem e agir com excelência,", "É o florescer do humano em sua mais bela essência.", "", "O daimon interior, que Aristóteles nos ensinou,", "É a natureza verdadeira que em cada um brotou.", "Buscar a felicidade é cultivar o que há de melhor,", "Na ética, na coragem, na sabedoria e no amor."], reflection: "Aristóteles distinguiu Eudaimonia de mero prazer. Para ele, a felicidade verdadeira exige ação virtuosa contínua. Como você exercita suas virtudes no dia-a-dia?", concept: "Eudaimonia (Aristóteles, c. 350 a.C.)" },

  { moduleId: "m1-2", title: "As 24 Forças", author: "Inspirado em Peterson & Seligman", verses: ["Vinte e quatro forças em seis virtudes alinhadas,", "Sabedoria, Coragem — pelo caráter moldadas.", "Humanidade, Justiça — no outro o espelho se faz,", "Temperança e Transcendência — o que nos dá paz.", "", "Não somos definidos pelo que falta em nós,", "Mas pelo que brilha, mesmo em silêncio, em toda voz.", "Peterson nos mostrou: há ciência na bondade,", "E Seligman confirmou: é possível medir a felicidade."], reflection: "Peterson & Seligman (2004) provaram que forças de caráter são universais. Quais são suas 5 forças principais? Como usá-las mais no dia-a-dia?", concept: "Forças de Caráter (Peterson & Seligman, 2004)" },

  { moduleId: "m1-3", title: "As Seis Pétalas", author: "Inspirado em Seligman", verses: ["Seis pétalas tem a flor do florescimento,", "P de Positivas emoções — o primeiro alento.", "E de Engajamento — quando o tempo para,", "R de Relações — quem a vida ampara.", "", "M de Meaning — propósito que sustenta,", "A de Achievement — a conquista que alimenta.", "V de Vitalidade — corpo-templo, alicerce,", "PERMA+V: a ciência que o ser merece."], reflection: "Qual dimensão do PERMA+V está mais forte em sua vida agora? E qual precisa de mais atenção?", concept: "PERMA+V (Seligman, 2011)" },

  { moduleId: "m1-4", title: "SPIRE — Fogo Interior", author: "Inspirado em Tal Ben-Shahar", verses: ["Espiritual não é templo — é presença no agora,", "Físico não é academia — é o corpo que demora.", "Intelectual não é título — é pergunta sem cessar,", "Relacional não é multidão — é quem te faz brilhar.", "", "Emocional não é máscara — é verdade que liberta,", "SPIRE é a chama que em cada dia desperta.", "Não destino, mas prática; não chegada, mas caminho,", "Harvard nos ensinou: felicidade é cuidar com carinho."], reflection: "Ben-Shahar diz que felicidade é prática diária. Qual dimensão SPIRE você pratica todos os dias? Qual negligencia?", concept: "Método SPIRE (Ben-Shahar)" },

  { moduleId: "m1-5", title: "Broaden and Build", author: "Inspirado em Fredrickson", verses: ["A alegria não é luxo — é expansão,", "Abre a mente, o coração, a imaginação.", "Fredrickson nos mostrou: emoções positivas constroem,", "Recursos que o tempo não destrói nem corroem.", "", "Sem fórmula rígida, sem máscara forçada,", "Cada pequena alegria vira estrada.", "Não negar a dor, mas cultivar a esperança,", "Ampliar o olhar, fortalecer a confiança."], reflection: "Fredrickson (2001) propôs que emoções positivas ampliam cognição e constroem recursos duradouros (sem corte matemático rígido, conforme Brown et al., 2013). Quais são suas 3 fontes mais confiáveis de emoções positivas?", concept: "Teoria Broaden-and-Build (Fredrickson, 2001)" },
];

// ===== VÍDEOS POR MÓDULO =====
export const axis1Videos: Video[] = [
  { moduleId: "m1-1", title: "The New Era of Positive Psychology", speaker: "Martin Seligman", platform: "TED", duration: "23:42", url: "https://www.ted.com/talks/martin_seligman_the_new_era_of_positive_psychology", topic: "Do modelo de doença ao modelo de florescimento", relevance: "Discurso fundamental sobre a transição da filosofia à ciência do bem-estar" },
  { moduleId: "m1-1", title: "The Surprising Science of Happiness", speaker: "Dan Gilbert", platform: "TED", duration: "21:20", url: "https://www.ted.com/talks/dan_gilbert_the_surprising_science_of_happiness", topic: "Sistema imunológico psicológico e felicidade sintética", relevance: "De Epicuro a Bentham: como a ciência moderna redefine a busca pela felicidade" },

  { moduleId: "m1-2", title: "The Happy Secret to Better Work", speaker: "Shawn Achor", platform: "TED", duration: "12:21", url: "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work", topic: "Felicidade precede sucesso — não o contrário", relevance: "Psicologia Positiva aplicada: evidências de que mindset positivo aumenta produtividade" },
  { moduleId: "m1-2", title: "Flow, the Secret to Happiness", speaker: "Mihaly Csikszentmihalyi", platform: "TED", duration: "18:55", url: "https://www.ted.com/talks/mihaly_csikszentmihalyi_flow_the_secret_to_happiness", topic: "O que é Flow e como alcançá-lo", relevance: "Co-fundador da Psicologia Positiva explica a experiência ótima" },

  { moduleId: "m1-3", title: "What Makes a Good Life?", speaker: "Robert Waldinger", platform: "TED", duration: "12:47", url: "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness", topic: "75+ anos de estudo de Harvard", relevance: "Evidência robusta para Relationships (R) do PERMA+V" },
  { moduleId: "m1-3", title: "The Power of Vulnerability", speaker: "Brené Brown", platform: "TED", duration: "20:19", url: "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability", topic: "Vulnerabilidade como fonte de conexão", relevance: "Complementa R (Relationships) — autenticidade nos vínculos" },

  { moduleId: "m1-4", title: "Grit: The Power of Passion and Perseverance", speaker: "Angela Lee Duckworth", platform: "TED", duration: "6:12", url: "https://www.ted.com/talks/angela_lee_duckworth_grit_the_power_of_passion_and_perseverance", topic: "Grit como preditor de sucesso", relevance: "SPIRE Intelectual: crescimento contínuo e perseverança" },

  { moduleId: "m1-5", title: "The Paradox of Choice", speaker: "Barry Schwartz", platform: "TED", duration: "19:24", url: "https://www.ted.com/talks/barry_schwartz_the_paradox_of_choice", topic: "Excesso de opções reduz satisfação", relevance: "Conexão com adaptação hedônica e a busca eudaimônica por 'suficiente'" },
  { moduleId: "m1-5", title: "Why We All Need to Practice Emotional First Aid", speaker: "Guy Winch", platform: "TED", duration: "17:24", url: "https://www.ted.com/talks/guy_winch_why_we_all_need_to_practice_emotional_first_aid", topic: "Higiene emocional e autocuidado psicológico", relevance: "Equilíbrio hedonia-eudaimonia na gestão emocional diária" },
];

// ===== EVIDÊNCIAS POR MÓDULO =====
export const axis1Evidences: Evidence[] = [
  { moduleId: "m1-1", title: "Psicologia se torna ciência do bem-estar", stat: "1998", source: "Seligman (1998)", institution: "American Psychological Association", detail: "O discurso presidencial de Seligman na APA marcou a fundação oficial da Psicologia Positiva como campo de estudo sistemático.", category: "Marco Histórico" },
  { moduleId: "m1-1", title: "Auto-atualização como necessidade humana", stat: "1943", source: "Maslow (1943)", institution: "Brandeis University", detail: "A Hierarquia das Necessidades propôs que humanos buscam auto-atualização quando necessidades básicas são atendidas.", category: "Teoria" },

  { moduleId: "m1-2", title: "Impacto da Felicidade na Produtividade", stat: "+12% a +13%", source: "Oswald et al. (2015) · Bellet, De Neve & Ward (2024)", institution: "Warwick / Oxford (Management Science)", detail: "Aumento de ~12% em laboratório (Oswald et al., 2015, JOLE) e +13% em estudo de campo com call centers (Bellet, De Neve & Ward, 2024).", category: "Produtividade" },
  { moduleId: "m1-2", title: "Mindfulness e Regulação Emocional (Nota PAA)", stat: "Treinável", source: "Davidson et al. (2003) · Kral, Davidson et al. (2022)", institution: "University of Wisconsin-Madison", detail: "Práticas contemplativas melhoram regulação emocional e estresse percebido; em 2022, ECR rigoroso de Kral & Davidson (Science Advances) não replicou aumento estrutural de massa cinzenta em 8 semanas.", category: "Neurociência" },

  { moduleId: "m1-3", title: "Relacionamentos e Longevidade", stat: "85+ anos", source: "Waldinger & Schulz (2023)", institution: "Harvard Medical School", detail: "O Estudo de Harvard confirma que relações de qualidade são o preditor mais consistente de saúde e felicidade ao longo da vida.", category: "Saúde" },
  { moduleId: "m1-3", title: "Perseverança (Grit) e Conscienciosidade", stat: "Nuance PAA", source: "Duckworth (2016) · Credé, Tynan & Harms (2017)", institution: "UPenn / Iowa State (JPSP)", detail: "Perseverança de esforço prediz desempenho, mas meta-análise de Credé et al. (2017, 88 estudos) mostrou forte sobreposição com Conscienciosidade e que grit não supera habilidade cognitiva universalmente.", category: "Psicologia" },

  { moduleId: "m1-4", title: "Proporção 5:1 para relacionamentos estáveis", stat: "5:1", source: "Gottman (1994)", institution: "University of Washington", detail: "Estudos observacionais de Gottman encontraram ~5 interações positivas para cada negativa em casais estáveis durante discussões de conflito.", category: "Relacionamentos" },
  { moduleId: "m1-4", title: "Exercício Aeróbico e BDNF", stat: "g = 0,46", source: "Szuhany, Bugatti & Otto (2015)", institution: "Boston University (J. Psychiatr. Res.)", detail: "Meta-análise de 29 estudos confirma efeito moderado e consistente do exercício aeróbico agudo na elevação de BDNF e suporte à neuroplasticidade.", category: "Neurociência" },

  { moduleId: "m1-5", title: "Emoções Positivas e Amplitude Cognitiva", stat: "Broaden-and-Build", source: "Fredrickson & Branigan (2005)", institution: "UNC Chapel Hill (Cognition & Emotion)", detail: "Experimentos mostram que emoções positivas ampliam o escopo visual-atencional e o repertório de pensamento-ação, construindo recursos duradouros.", category: "Criatividade" },
  { moduleId: "m1-5", title: "Adaptação Hedônica em Eventos Extremos", stat: "Parcial", source: "Brickman et al. (1978) · Lucas (2007)", institution: "Northwestern / Michigan State", detail: "A adaptação hedônica amortiza impactos emocionais de prêmios, mas estudos longitudinais modernos (Lucas, 2007) mostram que eventos severos (desemprego prolongado, luto, deficiência grave) podem alterar a linha de base por anos.", category: "Psicologia" },
];

// ===== TRILHA DE IMPLEMENTAÇÃO POR MÓDULO =====
export const axis1TrailSteps: TrailStep[] = [
  { id: "t1-1", moduleId: "m1-1", dimension: "M", title: "Reflexão Filosófica Pessoal", description: "Aristóteles perguntava: 'O que é a boa vida para VOCÊ?' Escreva sua definição pessoal de Eudaimonia — felicidade como virtude em ação.", action: "Defina sua Eudaimonia pessoal", placeholder: "Para mim, viver bem e agir bem significa..." },
  { id: "t1-2", moduleId: "m1-2", dimension: "P", title: "Diário de Gratidão Científico", description: "Em Emmons & McCullough (2003), quem listou gratidões uma vez por semana, por 9 semanas, avaliou melhor a própria vida do que os grupos de comparação.", action: "Registre 3 gratidões de hoje", placeholder: "1. Sou grato por...\n2. Sou grato por...\n3. Sou grato por..." },
  { id: "t1-3", moduleId: "m1-3", dimension: "E", title: "Mapa de Flow Pessoal", description: "Identifique 3 atividades onde você experimenta Flow (Csikszentmihalyi, 1990). Liste desafio e habilidade de cada uma.", action: "Descreva suas atividades de Flow", placeholder: "Atividade: [nome]\nDesafio: alto/médio/baixo\nHabilidade: alta/média/baixa" },
  { id: "t1-4", moduleId: "m1-4", dimension: "V", title: "Check-in SPIRE de Vitalidade", description: "Ben-Shahar enfatiza o Physical: sono (7-9h), exercício (150min/semana) e nutrição. Faça seu check-in hoje.", action: "Avalie sua vitalidade", placeholder: "Sono: [h/noite]\nExercício: [min/semana]\nAlimentação: [nota 1-10]" },
  { id: "t1-5", moduleId: "m1-5", dimension: "R", title: "Resposta Ativa-Construtiva", description: "Gable et al. (2004) mostraram que a forma como respondemos a boas notícias prediz qualidade do relacionamento. Pratique hoje!", action: "Descreva sua prática", placeholder: "Pessoa: [nome]\nBoa notícia: ...\nMinha resposta ativa-construtiva: ..." },
];

// ===== PERMA+V COMPLETO (24 questões) =====
export const permaQuestions = [
  // P - Positive Emotions (4 questões)
  { id: "p1", dimension: "P", text: "Com que frequência você experimenta sentimentos de alegria ou contentamento genuíno no seu dia-a-dia?", scale: 10 },
  { id: "p2", dimension: "P", text: "Você consegue identificar e nomear pelo menos 3 momentos de gratidão por dia?", scale: 10 },
  { id: "p3", dimension: "P", text: "Com que frequência você sente esperança e otimismo em relação ao futuro?", scale: 10 },
  { id: "p4", dimension: "P", text: "Você consegue apreciar e saborear momentos agradáveis quando eles acontecem?", scale: 10 },
  // E - Engagement (4 questões)
  { id: "e1", dimension: "E", text: "Com que frequência você entra em estado de 'flow' — tão absorvido em uma atividade que perde a noção do tempo?", scale: 10 },
  { id: "e2", dimension: "E", text: "Suas atividades diárias equilibram bem o nível de desafio com suas habilidades?", scale: 10 },
  { id: "e3", dimension: "E", text: "Você se sente genuinamente curioso e engajado com o que faz profissionalmente?", scale: 10 },
  { id: "e4", dimension: "E", text: "Com que frequência você pratica hobbies ou atividades que o fazem perder a noção do tempo?", scale: 10 },
  // R - Relationships (4 questões)
  { id: "r1", dimension: "R", text: "Você se sente genuinamente conectado e apoiado por pessoas ao seu redor?", scale: 10 },
  { id: "r2", dimension: "R", text: "Você dedica tempo de qualidade para nutrir seus relacionamentos mais importantes?", scale: 10 },
  { id: "r3", dimension: "R", text: "Você se sente à vontade para ser vulnerável e autêntico com pessoas próximas?", scale: 10 },
  { id: "r4", dimension: "R", text: "Você pratica escuta ativa e resposta construtiva nas suas relações?", scale: 10 },
  // M - Meaning (4 questões)
  { id: "m1", dimension: "M", text: "Você sente que sua vida tem um propósito claro e significativo?", scale: 10 },
  { id: "m2", dimension: "M", text: "Suas atividades diárias contribuem para algo maior que você mesmo?", scale: 10 },
  { id: "m3", dimension: "M", text: "Você consegue identificar como seu trabalho ou estudo impacta positivamente outras pessoas?", scale: 10 },
  { id: "m4", dimension: "M", text: "Você se sente parte de uma comunidade ou causa que transcende seus interesses pessoais?", scale: 10 },
  // A - Accomplishment (4 questões)
  { id: "a1", dimension: "A", text: "Você sente que está progredindo em direção aos seus objetivos pessoais?", scale: 10 },
  { id: "a2", dimension: "A", text: "Você celebra suas conquistas, mesmo as pequenas?", scale: 10 },
  { id: "a3", dimension: "A", text: "Você se sente capaz de superar obstáculos quando eles surgem?", scale: 10 },
  { id: "a4", dimension: "A", text: "Você define metas claras e trabalha consistentemente em direção a elas?", scale: 10 },
  // V - Vitality (4 questões)
  { id: "v1", dimension: "V", text: "Como você avalia sua energia física e disposição ao longo do dia?", scale: 10 },
  { id: "v2", dimension: "V", text: "Você mantém hábitos regulares de exercício, sono adequado e alimentação equilibrada?", scale: 10 },
  { id: "v3", dimension: "V", text: "Você se sente fisicamente capaz e forte para realizar suas atividades?", scale: 10 },
  { id: "v4", dimension: "V", text: "Com que frequência você pratica atividades que cuidam do seu corpo (exercício, alongamento, descanso)?", scale: 10 },
];

// ===== CÁLCULOS DE PROGRESSO =====
export const IFT_VALUES = {
  chatbot_ia: 50,
  adaptive_quiz: 100,
  flashcards: 40,
  videolab: 80,
  evidence_explorer: 45,
  implementation_trail: 120,
  pedagogical_poetry: 90,
  decision_simulator: 110,
  codesign_studio: 150,
  debate_arena: 130,
} as const;

export const TOTAL_IFT_PER_MODULE = Object.values(IFT_VALUES).reduce((a, b) => a + b, 0); // 915
export const TOTAL_IFT_AXIS1 = TOTAL_IFT_PER_MODULE * axis1Modules.length; // 915 * 5 = 4575

// Helper: get content for a specific module
export const getModuleQuiz = (moduleId: string) => axis1Quiz.filter(q => q.moduleId === moduleId);
export const getModuleFlashcards = (moduleId: string) => axis1Flashcards.filter(f => f.moduleId === moduleId);
export const getModuleScenarios = (moduleId: string) => axis1Scenarios.filter(s => s.moduleId === moduleId);
export const getModuleDebates = (moduleId: string) => axis1Debates.filter(d => d.moduleId === moduleId);
export const getModulePoems = (moduleId: string) => axis1Poems.filter(p => p.moduleId === moduleId);
export const getModuleVideos = (moduleId: string) => axis1Videos.filter(v => v.moduleId === moduleId);
export const getModuleEvidences = (moduleId: string) => axis1Evidences.filter(e => e.moduleId === moduleId);
export const getModuleTrailSteps = (moduleId: string) => axis1TrailSteps.filter(t => t.moduleId === moduleId);
