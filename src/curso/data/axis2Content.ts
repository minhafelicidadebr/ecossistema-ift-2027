// Eixo 2: A Ciência da Felicidade como Vetor do Desenvolvimento Sustentável
// Referências revisadas em auditoria de fontes (dez/2026). Números sem fonte primária localizada foram retirados.

import type { ModuleContent, QuizQuestion, Flashcard, Scenario, Debate, Poem, Video, Evidence, TrailStep } from "./axis1Content.ts";

export const axis2Modules: ModuleContent[] = [
  {
    id: "m2-1",
    title: "Bem-estar Humano e os 17 ODS",
    subtitle: "O nexo entre felicidade e sustentabilidade global",
    icon: "🌍",
    content: `A **Agenda 2030 da ONU** (2015) estabeleceu 17 Objetivos de Desenvolvimento Sustentável (ODS), e pesquisas recentes mostram associações entre bem-estar subjetivo e progresso sustentável.

**Jeffrey Sachs** (Columbia University), co-editor do World Happiness Report, argumenta que nações com maiores índices de felicidade tendem a ter melhor desempenho nos ODS.

Associações documentadas (em sua maioria observacionais, o que não prova causa e efeito):
• **ODS 3 (Saúde)** — Bem-estar subjetivo associa-se a menor mortalidade e maior longevidade em coortes de longo prazo (Steptoe, 2019, *Annual Review of Public Health*)
• **ODS 8 (Trabalho Decente)** — Unidades no quartil superior de engajamento têm, em média, 18% mais produtividade em vendas e 23% mais lucratividade que as do quartil inferior (Gallup, meta-análise Q12, 11ª ed., 2024)
• **ODS 10 (Redução das Desigualdades)** — Países com menor desigualdade na distribuição da felicidade tendem a ter médias de bem-estar mais altas (Goff, Helliwell & Mayraz, 2018)
• **ODS 16 (Paz e Justiça)** — A qualidade de governo associa-se fortemente à felicidade média dos países (Ott, 2010, *Journal of Happiness Studies*)`,
    keyInsight: "De Neve & Sachs (2020, Scientific Reports) encontraram associação positiva entre desempenho nos ODS e bem-estar médio dos países, com uma ressalva importante: os ODS de consumo responsável (12) e clima (13) tendem a andar na direção contrária da felicidade atual. Conciliar os dois é o desafio.",
    scientist: "Jeffrey Sachs",
    reference: "De Neve, J.-E. & Sachs, J.D. (2020). The SDGs and human well-being: a global analysis of synergies, trade-offs, and regional differences. Scientific Reports, 10, 15113."
  },
  {
    id: "m2-2",
    title: "Capital Natural e Bem-estar Psicológico",
    subtitle: "A biofilia como ponte entre natureza e felicidade",
    icon: "🌿",
    content: `A **Hipótese da Biofilia** (E.O. Wilson, 1984) postula que os seres humanos possuem uma tendência inata de buscar conexões com a natureza. Pesquisas recentes validam esta hipótese com dados empíricos robustos.

**Evidências-chave:**

• **White et al. (2019)** — Estudo com 20.000 participantes no UK mostrou que 120 minutos/semana na natureza é o limiar para benefícios significativos em saúde e bem-estar
• **Twohig-Bennett & Jones (2018)** — Meta-análise de 143 estudos: maior exposição a áreas verdes associou-se a menor cortisol salivar, menor frequência cardíaca e menor pressão diastólica (estudos em sua maioria observacionais)
• **Bratman et al. (2019, *Science Advances*)** — Revisão de consenso: o contato com a natureza associa-se a mais bem-estar e melhor funcionamento cognitivo
• **ODS 15 (Vida Terrestre)** — Biodiversidade correlaciona positivamente com bem-estar comunitário (Methorst et al., 2021)
• **Shinrin-yoku (Banho de Floresta)** — Li (2010) relatou aumento da atividade de células NK após viagens de 2 a 3 dias em floresta, com efeito que persistiu por dias após a viagem (estudos pequenos, de 12 a 13 participantes)

**Prescrição Verde (Green Prescription):**
Programas como o neozelandês "Green Prescription" encaminham pacientes da atenção primária para atividade física acompanhada, muitas vezes ao ar livre.`,
    keyInsight: "120 minutos semanais na natureza é o 'ponto de virada' para benefícios mensuráveis em saúde mental e bem-estar, segundo o maior estudo já realizado sobre o tema.",
    scientist: "Mathew P. White",
    reference: "White, M.P. et al. (2019). Spending at least 120 minutes a week in nature. Scientific Reports, 9(1)."
  },
  {
    id: "m2-3",
    title: "Economia Circular e Felicidade Sustentável",
    subtitle: "Além do PIB: métricas de prosperidade real",
    icon: "♻️",
    content: `O **Felicidade Nacional Bruta (FNB)** do Butão, criado pelo Rei Jigme Singye Wangchuck em 1972, foi o primeiro índice a substituir o PIB como medida de progresso. Hoje, diversas métricas alternativas complementam esta visão:

**Métricas além do PIB:**

• **FNB do Butão** — 9 domínios: bem-estar psicológico, saúde, educação, governança, vitalidade ecológica, padrão de vida, uso do tempo, resiliência cultural, vitalidade comunitária
• **Better Life Index (OCDE, 2011)** — 11 dimensões comparáveis entre 40 países
• **Genuine Progress Indicator (GPI)** — Desconta custos ambientais e sociais do crescimento econômico
• **Social Progress Index** — Mede necessidades humanas básicas, fundamentos do bem-estar e oportunidade

**Economia Circular e Bem-estar:**
A **Ellen MacArthur Foundation** demonstra que a transição para economia circular pode gerar até €1.8 trilhão em benefícios econômicos para a Europa até 2030, reduzindo emissões de CO₂ em 48%.

**ODS 12 (Consumo Responsável) e Atualização Renda × Bem-Estar (PAA v4.0):**
Kahneman & Deaton (2010) sugeriram inicialmente um platô emocional perto de ~US$ 75.000/ano, mas a **colaboração adversarial de Killingsworth, Kahneman & Mellers (2023, *PNAS*)** demonstrou que o bem-estar emocional continua subindo com a renda para a maioria das pessoas (~80%), estabilizando-se perto de ~US$ 100.000 apenas para a parcela menos feliz (~15–20%).`,
    keyInsight: "O paradoxo de Easterlin (1974) sugeriu que, no longo prazo, o crescimento da renda nacional não vem acompanhado de felicidade média proporcionalmente maior. O achado segue em debate (Stevenson & Wolfers, 2008, encontraram relação positiva entre renda e satisfação de vida), mas reforça a necessidade de métricas além do PIB.",
    scientist: "Richard Easterlin",
    reference: "Easterlin, R.A. (1974). Does Economic Growth Improve the Human Lot? Nations and Households in Economic Growth."
  },
  {
    id: "m2-4",
    title: "Cidades Felizes e Urbanismo do Bem-estar",
    subtitle: "Design urbano que promove florescimento",
    icon: "🏙️",
    content: `**Charles Montgomery** (Happy City, 2013) demonstrou que o design urbano é um dos maiores determinantes silenciosos da felicidade. Cidades podem ser deliberadamente projetadas para promover bem-estar.

**Princípios do Urbanismo Feliz:**

1. **Mobilidade Ativa** — Quem vai ao trabalho a pé ou de bicicleta tende a relatar mais satisfação com o trajeto do que quem usa carro ou transporte público (Olsson et al., 2013, estudo sueco)
2. **Espaços Públicos de Convivência** — Bairros caminháveis e de uso misto associam-se a mais capital social: conhecer vizinhos, confiar e participar (Leyden, 2003)
3. **Espraiamento vs. Compacidade** — O espraiamento urbano associou-se a mais doenças crônicas, embora não a pior saúde mental (Sturm & Cohen, 2004)
4. **Acesso à Natureza Urbana** — ODS 11 (Cidades Sustentáveis): mais verde residencial associou-se a mortalidade por todas as causas cerca de 8% menor (risco relativo ≈ 0,92; Gascon et al., 2016, meta-análise de estudos observacionais)

**Casos de Referência:**
• **Copenhague** — Referência mundial em infraestrutura cicloviária, com metas e contagens públicas no seu "Bicycle Account"
• **Medellín** — Urbanismo social: nos bairros que receberam teleféricos (Metrocable), a queda de homicídios foi 66% maior do que em bairros de comparação (Cerdá et al., 2012)
• **Singapura** — "Cidade em um Jardim": política de longo prazo de verde urbano integrado ao planejamento

**ODS 11:** Cidades e Comunidades Sustentáveis — até 2030, garantir acesso a espaços seguros, inclusivos e verdes.`,
    keyInsight: "Stutzer & Frey (2008) descreveram o 'paradoxo do deslocamento': quem gasta mais tempo no trajeto relata menor satisfação de vida, e essa perda não é compensada por salário ou moradia melhores.",
    scientist: "Charles Montgomery",
    reference: "Montgomery, C. (2013). Happy City: Transforming Our Lives Through Urban Design. Farrar, Straus and Giroux."
  },
  {
    id: "m2-5",
    title: "Ação Climática e Bem-estar Intergeracional",
    subtitle: "ODS 13: o imperativo climático da felicidade",
    icon: "🌡️",
    content: `A crise climática é uma crise de bem-estar. O **Lancet Countdown on Health and Climate Change (2023)** documenta impactos diretos das mudanças climáticas na saúde mental e felicidade global.

**Impactos Documentados:**

• **Eco-ansiedade** — Hickman et al. (2021): 75% dos jovens (16-25 anos) em 10 países reportam que o futuro é "assustador" devido ao clima
• **Calor extremo** — Burke et al. (2018): cada 1°C a mais na temperatura média mensal elevou a taxa de suicídio em 0,7% nos EUA e 2,1% no México; Hsiang, Burke & Miguel (2013) estimaram cerca de 4% mais violência interpessoal por desvio-padrão de aumento de temperatura
• **Desastres naturais** — IPCC (2022): 3.3-3.6 bilhões de pessoas vivem em áreas altamente vulneráveis
• **Migração climática** — Banco Mundial (2021): até 216 milhões de migrantes climáticos internos até 2050

**A Equação Positiva:**
Ações climáticas individuais e coletivas aumentam bem-estar via:
1. **Enfrentamento focado em significado (*meaning-focused coping*)** — Ojala (2012) mostra que engajamento construtivo e esperança ativa associam-se a maior bem-estar e menor afeto negativo diante da crise climática
2. **Comunidade** — Ações coletivas fortalecem laços sociais (ODS 17)
3. **Significado** — Contribuir para causas maiores ativa a dimensão M (Meaning) do PERMA+V

**ODS 13 (Ação Contra a Mudança Global do Clima):**
O Acordo de Paris (2015) e o conceito de "bem-estar planetário" integram saúde humana e saúde ecossistêmica.`,
    keyInsight: "A eco-ansiedade não é patologia — é uma resposta racional a uma ameaça real. A ciência mostra que a ação (não a inação) é o melhor antídoto.",
    scientist: "Susan Clayton",
    reference: "Clayton, S. (2020). Climate anxiety: Psychological responses to climate change. Journal of Anxiety Disorders, 74."
  },
];

// ===== QUIZ =====
export const axis2Quiz: QuizQuestion[] = [
  { id: "q2-1a", moduleId: "m2-1", question: "Quantos Objetivos de Desenvolvimento Sustentável foram definidos pela Agenda 2030 da ONU?", options: ["8", "12", "17", "21"], correct: 2, explanation: "A Agenda 2030, adotada em 2015, definiu 17 ODS para transformar o mundo até 2030.", difficulty: "basic", source: "ONU. Agenda 2030 para o Desenvolvimento Sustentável (2015)." },
  { id: "q2-1b", moduleId: "m2-1", question: "Na meta-análise Q12 da Gallup (2024), quanto mais lucrativas eram as unidades do quartil superior de engajamento, em relação às do quartil inferior?", options: ["5%", "10%", "23%", "50%"], correct: 2, explanation: "A 11ª edição da meta-análise Q12 (Gallup, 2024) encontrou, em média, 23% mais lucratividade e 18% mais produtividade em vendas no quartil superior de engajamento. É uma associação, não prova de causa.", difficulty: "intermediate", source: "Gallup (2024). The Relationship Between Engagement at Work and Organizational Outcomes. Q12 Meta-Analysis, 11th ed." },
  { id: "q2-1c", moduleId: "m2-1", question: "Quantos fatores o World Happiness Report usa para explicar as diferenças de satisfação de vida entre países?", options: ["3", "6", "10", "17"], correct: 1, explanation: "PIB per capita, apoio social, expectativa de vida saudável, liberdade de escolha, generosidade e percepção de corrupção: juntos explicam cerca de três quartos da variação entre países.", difficulty: "advanced", source: "Helliwell, J.F. et al. (2024). World Happiness Report 2024, cap. 2." },
  { id: "q2-1d", moduleId: "m2-1", question: "Jeffrey Sachs é co-editor de qual publicação global sobre felicidade?", options: ["OECD Better Life Index", "World Happiness Report", "Human Development Report", "Global Wellness Index"], correct: 1, explanation: "Jeffrey Sachs (Columbia University) é co-editor do World Happiness Report desde sua primeira edição em 2012.", difficulty: "basic", source: "Sachs, J.D. (2024). World Happiness Report." },

  { id: "q2-2a", moduleId: "m2-2", question: "Quantos minutos semanais na natureza são necessários para benefícios significativos segundo White et al. (2019)?", options: ["30 min", "60 min", "120 min", "180 min"], correct: 2, explanation: "O estudo com 20.000 participantes identificou 120 minutos semanais como limiar para benefícios em saúde e bem-estar.", difficulty: "basic", source: "White, M.P. et al. (2019). Scientific Reports, 9(1)." },
  { id: "q2-2b", moduleId: "m2-2", question: "A Hipótese da Biofilia foi proposta por:", options: ["Charles Darwin", "E.O. Wilson", "Rachel Carson", "David Attenborough"], correct: 1, explanation: "Edward O. Wilson propôs a Hipótese da Biofilia em 1984: humanos têm tendência inata de buscar conexão com a natureza.", difficulty: "basic", source: "Wilson, E.O. (1984). Biophilia. Harvard University Press." },
  { id: "q2-2c", moduleId: "m2-2", question: "Qual limitação metodológica deve ser considerada nos estudos exploratórios de Shinrin-yoku (Li, 2010) sobre células NK?", options: ["Foram feitos apenas com questionários online", "Usaram amostras pequenas (12–13 participantes), exigindo cautela na generalização", "Não mediram nenhum marcador imunológico", "Foram conduzidos apenas em ambiente fechado"], correct: 1, explanation: "Li (2010) observou elevação de atividade de células NK em viagens de 3 dias em floresta, mas com amostras reduzidas — um achado promissor N3 que complementa, sem substituir, coortes grandes como White et al. (2019).", difficulty: "intermediate", source: "Li, Q. (2010). Environmental Health and Preventive Medicine (N3 exploratório)." },
  { id: "q2-2d", moduleId: "m2-2", question: "Segundo Hunter, Gillespie & Chen (2019, Frontiers in Psychology), qual duração de contato com a natureza apresentou a maior taxa de queda do cortisol salivar?", options: ["2 minutos", "20 a 30 minutos", "4 horas contínuas", "Apenas acima de 1 dia"], correct: 1, explanation: "Hunter et al. (2019) encontraram a queda mais acentuada de cortisol entre 20 e 30 minutos de experiência na natureza; em síntese complementar, Twohig-Bennett & Jones (2018) revisaram 143 estudos sobre espaços verdes e saúde.", difficulty: "intermediate", source: "Hunter, M.R., Gillespie, B.W. & Chen, S.Y.-P. (2019). Frontiers in Psychology; Twohig-Bennett & Jones (2018)." },

  { id: "q2-3a", moduleId: "m2-3", question: "O conceito de Felicidade Nacional Bruta (FNB) foi criado em que país?", options: ["Dinamarca", "Finlândia", "Butão", "Noruega"], correct: 2, explanation: "O Butão, sob o Rei Jigme Singye Wangchuck, criou o FNB em 1972 como alternativa ao PIB.", difficulty: "basic", source: "Centre for Bhutan & GNH Studies." },
  { id: "q2-3b", moduleId: "m2-3", question: "O que a colaboração adversarial Killingsworth, Kahneman & Mellers (2023, PNAS) concluiu ao revisar o antigo limiar de US$ 75.000?", options: ["Dinheiro nunca aumenta bem-estar", "O bem-estar emocional continua subindo além de US$ 75k para a maioria (~80%), com platô apenas no grupo menos feliz (~15–20%)", "A felicidade cai drasticamente acima de US$ 75k", "Renda explica 100% da felicidade humana"], correct: 1, explanation: "A reconciliação de 2023 atualizou Kahneman & Deaton (2010): para a maioria das pessoas a felicidade emocional segue crescendo com a renda (em escala logarítmica), enquanto o platô ocorre principalmente no quintil de maior sofrimento basal.", difficulty: "intermediate", source: "Killingsworth, M.A., Kahneman, D. & Mellers, B. (2023). PNAS, 120(10)." },
  { id: "q2-3c", moduleId: "m2-3", question: "O Better Life Index da OCDE mede quantas dimensões?", options: ["8", "11", "15", "17"], correct: 1, explanation: "O Better Life Index (2011) mede 11 dimensões: habitação, renda, emprego, comunidade, educação, meio ambiente, engajamento cívico, saúde, satisfação, segurança e equilíbrio trabalho-vida.", difficulty: "intermediate", source: "OECD (2011). Better Life Index." },
  { id: "q2-3d", moduleId: "m2-3", question: "O Paradoxo de Easterlin (1974) revelou que:", options: ["Países ricos são sempre mais felizes", "Crescimento econômico gera felicidade infinitamente", "Após certo limiar, crescimento econômico não gera mais felicidade", "Dinheiro é irrelevante para felicidade"], correct: 2, explanation: "Easterlin observou que, no longo prazo, mais crescimento econômico não se traduziu em felicidade média proporcionalmente maior. O achado segue debatido (Stevenson & Wolfers, 2008).", difficulty: "basic", source: "Easterlin, R.A. (1974). Nations and Households in Economic Growth." },

  { id: "q2-4a", moduleId: "m2-4", question: "O que Stutzer & Frey (2008) chamaram de 'paradoxo do deslocamento'?", options: ["Quem se desloca mais é mais feliz", "Quem gasta mais tempo no trajeto relata menor satisfação de vida, sem compensação suficiente em salário ou moradia", "O tempo de deslocamento não afeta o bem-estar", "Só o deslocamento de carro afeta o bem-estar"], correct: 1, explanation: "Com dados do painel socioeconômico alemão, os autores mostraram que deslocamentos longos reduzem a satisfação de vida e que essa perda não é compensada por outras vantagens.", difficulty: "intermediate", source: "Stutzer, A. & Frey, B.S. (2008). Stress that Doesn't Pay: The Commuting Paradox. Scandinavian Journal of Economics, 110(2), 339–366." },
  { id: "q2-4b", moduleId: "m2-4", question: "Qual é a tese central de Charles Montgomery em Happy City (2013)?", options: ["A felicidade urbana depende só da renda dos moradores", "O desenho urbano influencia o bem-estar: deslocamentos, convivência e acesso à natureza podem ser projetados", "Cidades maiores são sempre mais felizes", "Subúrbios dependentes do carro maximizam o bem-estar"], correct: 1, explanation: "Montgomery reúne pesquisas de psicologia e economia da felicidade para defender que decisões de urbanismo moldam o bem-estar cotidiano.", difficulty: "intermediate", source: "Montgomery, C. (2013). Happy City. Farrar, Straus and Giroux." },
  { id: "q2-4c", moduleId: "m2-4", question: "Na meta-análise de Gascon et al. (2016), mais verde residencial associou-se a mortalidade por todas as causas cerca de quanto menor?", options: ["2%", "8%", "25%", "40%"], correct: 1, explanation: "O risco relativo combinado foi de cerca de 0,92, ou seja, aproximadamente 8% menor. Os estudos são observacionais.", difficulty: "advanced", source: "Gascon, M. et al. (2016). Residential green spaces and mortality: a systematic review. Environment International, 86, 60–67." },
  { id: "q2-4d", moduleId: "m2-4", question: "Em Medellín, quanto maior foi a queda de homicídios nos bairros com teleférico (Metrocable) em relação a bairros de comparação?", options: ["33%", "50%", "66%", "80%"], correct: 2, explanation: "Cerdá et al. (2012) compararam bairros que receberam o Metrocable com bairros semelhantes: a queda de homicídios foi 66% maior nos bairros da intervenção.", difficulty: "intermediate", source: "Cerdá, M. et al. (2012). Reducing violence by transforming neighborhoods: a natural experiment in Medellín, Colombia. American Journal of Epidemiology, 175(10), 1045–1053." },

  { id: "q2-5a", moduleId: "m2-5", question: "Segundo Hickman et al. (2021), qual porcentagem de jovens consideram o futuro 'assustador' devido ao clima?", options: ["45%", "60%", "75%", "85%"], correct: 2, explanation: "Estudo em 10 países com jovens de 16-25 anos: 75% reportaram que o futuro é 'assustador' pela crise climática.", difficulty: "basic", source: "Hickman, C. et al. (2021). The Lancet Planetary Health." },
  { id: "q2-5b", moduleId: "m2-5", question: "Burke et al. (2018) demonstraram que cada 1°C acima da média aumenta suicídio em:", options: ["0.3%", "0.5%", "0.7%", "1.0%"], correct: 2, explanation: "Análise de dados de EUA e México: cada 1°C a mais na temperatura média mensal elevou a taxa de suicídio em 0,7% nos EUA (e 2,1% no México).", difficulty: "advanced", source: "Burke, M. et al. (2018). Nature Climate Change." },
  { id: "q2-5c", moduleId: "m2-5", question: "O Banco Mundial estima quantos migrantes climáticos internos até 2050?", options: ["50 milhões", "100 milhões", "216 milhões", "500 milhões"], correct: 2, explanation: "O relatório Groundswell (2021) projeta até 216 milhões de migrantes climáticos internos até 2050 em 6 regiões.", difficulty: "intermediate", source: "World Bank (2021). Groundswell Part 2." },
  { id: "q2-5d", moduleId: "m2-5", question: "Segundo Maria Ojala (2012), qual estratégia de enfrentamento climático associa-se simultaneamente a maior bem-estar subjetivo e engajamento ambiental em jovens?", options: ["Negação completa do problema", "Meaning-focused coping (enfrentamento focado em significado e esperança construtiva)", "Consumo contínuo de notícias catastróficas sem ação", "Isolamento social"], correct: 1, explanation: "Ojala (2012) identificou que o enfrentamento focado em significado (meaning-focused coping) associa-se a esperança construtiva, maior afeto positivo e engajamento pró-ambiental sustentado.", difficulty: "intermediate", source: "Ojala, M. (2012). Global Environmental Change / Environmental Education Research." },
];

// ===== FLASHCARDS =====
export const axis2Flashcards: Flashcard[] = [
  { moduleId: "m2-1", front: "ODS (Objetivos de Desenvolvimento Sustentável)", back: "17 objetivos globais da ONU (Agenda 2030, 2015) para erradicar pobreza, proteger o planeta e garantir prosperidade para todos até 2030." },
  { moduleId: "m2-1", front: "Correlação ODS-Felicidade", back: "De Neve & Sachs (2020): desempenho nos ODS associa-se a mais bem-estar médio, mas os ODS de consumo (12) e clima (13) tendem a andar na direção contrária." },
  { moduleId: "m2-1", front: "ODS 3 — Saúde e Bem-estar", back: "Bem-estar subjetivo associa-se a menor mortalidade em coortes de longo prazo (Steptoe, 2019). A relação é observacional." },
  { moduleId: "m2-1", front: "Jeffrey Sachs", back: "Economista da Columbia University, co-editor do World Happiness Report, defende que felicidade e sustentabilidade são inseparáveis." },
  { moduleId: "m2-2", front: "Biofilia", back: "Hipótese de E.O. Wilson (1984): humanos têm tendência inata de buscar conexão com a natureza e outros seres vivos." },
  { moduleId: "m2-2", front: "Regra dos 120 minutos", back: "White et al. (2019): 120 minutos/semana na natureza é o limiar para benefícios significativos em saúde e bem-estar." },
  { moduleId: "m2-2", front: "Shinrin-yoku (Nota PAA)", back: "Banho de floresta japonês: estudos exploratórios pequenos (Li, 2010) sugerem elevação de células NK e relaxamento; evidência robusta de saúde vem de White et al. (2019, n=19.806) e Twohig-Bennett & Jones (2018, 143 estudos)." },
  { moduleId: "m2-2", front: "Prescrição Verde", back: "Programas como o neozelandês 'Green Prescription' encaminham pacientes da atenção primária para atividade física acompanhada." },
  { moduleId: "m2-3", front: "Felicidade Nacional Bruta (FNB)", back: "Índice criado pelo Butão em 1972 com 9 domínios, substituindo o PIB como medida de progresso nacional." },
  { moduleId: "m2-3", front: "Paradoxo de Easterlin", back: "Richard Easterlin (1974): após certo limiar, crescimento econômico não gera mais felicidade — o PIB não é medida suficiente." },
  { moduleId: "m2-3", front: "Better Life Index (OCDE)", back: "Índice com 11 dimensões para comparar bem-estar entre 40 países: habitação, renda, emprego, saúde, educação, etc." },
  { moduleId: "m2-3", front: "Renda e Felicidade (Atualização 2023)", back: "Killingsworth, Kahneman & Mellers (2023, PNAS) atualizaram o antigo limiar de US$ 75k: a felicidade emocional continua subindo com a renda (em log) para ~80% das pessoas, estabilizando-se apenas no grupo menos feliz." },
  { moduleId: "m2-4", front: "Happy City", back: "Charles Montgomery (2013): design urbano é determinante silencioso da felicidade — cidades podem ser projetadas para bem-estar." },
  { moduleId: "m2-4", front: "Paradoxo do Commuting", back: "Stutzer & Frey (2008): deslocamentos longos reduzem a satisfação de vida, e a perda não é compensada por salário ou moradia melhores." },
  { moduleId: "m2-4", front: "Efeito Copenhague", back: "Copenhague tornou a bicicleta meio de transporte cotidiano com investimento contínuo em ciclovias e acompanhamento público dos resultados." },
  { moduleId: "m2-4", front: "Urbanismo Social de Medellín", back: "Nos bairros com teleférico, a queda de homicídios foi 66% maior que em bairros de comparação (Cerdá et al., 2012)." },
  { moduleId: "m2-5", front: "Eco-ansiedade", back: "Resposta psicológica à crise climática: 75% dos jovens (16-25) em 10 países consideram o futuro 'assustador' (Hickman et al., 2021)." },
  { moduleId: "m2-5", front: "Calor e Violência", back: "Burke et al. (2018): +1°C na média mensal, +0,7% na taxa de suicídio nos EUA. Hsiang, Burke & Miguel (2013): cerca de +4% de violência interpessoal por desvio-padrão de calor." },
  { moduleId: "m2-5", front: "Meaning-Focused Coping", back: "Ojala (2012): transformar preocupação climática em ação significativa e esperança construtiva associa-se a maior bem-estar subjetivo." },
  { moduleId: "m2-5", front: "Migrantes Climáticos", back: "Banco Mundial (2021): até 216 milhões de migrantes climáticos internos projetados para 2050." },
];

// ===== CENÁRIOS =====
export const axis2Scenarios: Scenario[] = [
  { id: "s2-1", moduleId: "m2-1", title: "Prefeitura e os ODS", context: "Você é consultor de uma prefeitura que quer integrar os ODS ao planejamento municipal. O prefeito pergunta: 'Por onde começar para maximizar o impacto no bem-estar da população?'", options: [
    { text: "Investir exclusivamente em crescimento econômico (PIB municipal)", outcome: "O Paradoxo de Easterlin mostra que crescimento econômico isolado não garante bem-estar. Sem investimentos em saúde, educação e meio ambiente, os ganhos serão limitados.", score: "P:2 E:3 R:1 M:2 A:3 V:2", perma: "Foco excessivo em A (Conquista econômica)" },
    { text: "Mapear indicadores de bem-estar multidimensionais (saúde, educação, meio ambiente, confiança) e criar metas integradas", outcome: "Excelente! Abordagem alinhada com o Better Life Index da OCDE. Medir múltiplas dimensões permite intervenções sistêmicas que reforçam uns aos outros.", score: "P:8 E:7 R:7 M:9 A:8 V:7", perma: "Abordagem sistêmica ativa todas as dimensões PERMA+V" },
    { text: "Focar apenas em saúde pública (ODS 3)", outcome: "Saúde é fundamental (V — Vitalidade), mas insuficiente isoladamente. Bem-estar requer também educação, emprego, segurança e conexão comunitária.", score: "P:5 E:4 R:3 M:4 A:4 V:9", perma: "Forte em V (Vitalidade) mas negligencia R e M" },
  ]},
  { id: "s2-2", moduleId: "m2-2", title: "Escola sem Natureza", context: "Uma escola urbana não tem áreas verdes. Os professores reportam aumento de ansiedade e dificuldade de concentração nos alunos. Como secretário de educação, que ação você prioriza?", options: [
    { text: "Criar um jardim escolar com participação dos alunos", outcome: "Perfeito! Combina biofilia (Wilson), aprendizado experiencial e senso de agência. O contato com a natureza associa-se a melhor atenção e menos estresse (Bratman et al., 2019).", score: "P:9 E:8 R:8 M:7 A:7 V:8", perma: "Ativa E (Engajamento), R (Comunidade) e V (Vitalidade)" },
    { text: "Instalar mais câmeras de segurança para monitoramento", outcome: "Vigilância pode aumentar segurança percebida, mas não resolve a causa raiz. Bratman et al. (2019) reúnem evidências de que o contato com a natureza associa-se a melhor funcionamento cognitivo e saúde mental.", score: "P:2 E:1 R:1 M:2 A:3 V:1", perma: "Não ativa nenhuma dimensão PERMA+V significativamente" },
    { text: "Aumentar a carga horária de educação física indoor", outcome: "Exercício ajuda (V), mas sem contato com áreas verdes perde-se o efeito restaurador da biofilia e da atenção descrita por Bratman et al. (2019) e White et al. (2019).", score: "P:5 E:5 R:3 M:3 A:5 V:7", perma: "Bom em V e E, mas perde efeito da biofilia" },
  ]},
  { id: "s2-3", moduleId: "m2-3", title: "Medindo Progresso Nacional", context: "Você assessora o governo federal na criação de um índice nacional de bem-estar. O Ministro da Economia insiste em usar apenas o PIB per capita.", options: [
    { text: "Concordar com o PIB per capita como métrica única", outcome: "O PIB não mede desigualdade, saúde mental, qualidade ambiental ou coesão social. O Paradoxo de Easterlin refuta esta abordagem.", score: "P:2 E:2 R:1 M:2 A:4 V:1", perma: "Foco estreito em A (Conquista econômica)" },
    { text: "Propor um índice multidimensional inspirado no FNB do Butão e Better Life Index da OCDE", outcome: "Alinhado com as melhores práticas internacionais. Nova Zelândia e Islândia já implementaram orçamentos de bem-estar com resultados positivos.", score: "P:9 E:7 R:8 M:9 A:7 V:8", perma: "Ativa M (Significado sistêmico) e todas as dimensões" },
    { text: "Usar o Índice de Desenvolvimento Humano (IDH) existente", outcome: "O IDH é melhor que o PIB isolado, mas ainda limitado a 3 dimensões (saúde, educação, renda). Não captura bem-estar subjetivo, confiança social ou sustentabilidade ambiental.", score: "P:5 E:4 R:4 M:5 A:5 V:5", perma: "Razoável mas incompleto — falta R e dimensão subjetiva" },
  ]},
  { id: "s2-4", moduleId: "m2-4", title: "Redesenho Urbano", context: "Uma cidade média quer reduzir o tempo médio de deslocamento (atualmente 75 min/dia) e aumentar satisfação dos moradores. Qual estratégia você recomenda?", options: [
    { text: "Construir mais vias expressas para carros", outcome: "Paradoxo de Braess: mais vias geram mais tráfego (demanda induzida). Montgomery (2013) argumenta que cidades organizadas em torno do carro alongam deslocamentos e isolam; Stutzer & Frey (2008) mostram o custo do trajeto longo para a satisfação de vida.", score: "P:2 E:2 R:1 M:2 A:3 V:2", perma: "Piora R (Isolamento) e V (Sedentarismo)" },
    { text: "Investir em transporte público + ciclovias + uso misto do solo (residências + comércio + trabalho)", outcome: "Combinação ideal! Reduz deslocamento, aumenta atividade física, e cria 'espaços de encontro casual' que fortalecem capital social. Modelo Copenhague.", score: "P:9 E:7 R:9 M:7 A:7 V:9", perma: "Maximiza R (Encontros) e V (Mobilidade ativa)" },
    { text: "Implantar trabalho remoto obrigatório para todos", outcome: "Home office reduz deslocamento mas pode aumentar isolamento social (R). Equilíbrio é necessário: modelo híbrido com espaços de coworking de bairro seria mais eficaz.", score: "P:5 E:5 R:3 M:4 A:5 V:4", perma: "Beneficia P mas prejudica R significativamente" },
  ]},
  { id: "s2-5", moduleId: "m2-5", title: "Eco-ansiedade na Escola", context: "Alunos do ensino médio apresentam alto nível de eco-ansiedade após assistirem documentário sobre mudanças climáticas. Como educador, qual abordagem é mais eficaz?", options: [
    { text: "Evitar o tema para não causar mais ansiedade", outcome: "Evitar o tema invalida emoções legítimas e perde oportunidade educacional. Clayton (2020) mostra que eco-ansiedade é resposta racional, não patologia.", score: "P:2 E:1 R:2 M:1 A:1 V:3", perma: "Nega todas as dimensões PERMA+V" },
    { text: "Canalizar a ansiedade em projetos de ação climática escolar: horta, compostagem, economia circular", outcome: "Perfeito! Ojala (2012) mostrou que o enfrentamento focado em significado (meaning-focused coping) fortalece esperança construtiva e bem-estar. Projetos coletivos ativam Engajamento, Relacionamentos e Significado.", score: "P:8 E:9 R:8 M:9 A:8 V:7", perma: "Ativa E (Engajamento), M (Significado) e R (Comunidade)" },
    { text: "Convidar palestrante para explicar que 'a ciência vai resolver'", outcome: "Delegação passiva pode gerar desempoderamento. Melhor combinar informação com ação: entender o problema E agir sobre ele.", score: "P:4 E:3 R:3 M:3 A:3 V:3", perma: "Passividade prejudica E e A" },
  ]},
];

// ===== DEBATES =====
export const axis2Debates: Debate[] = [
  { id: "d2-1", moduleId: "m2-1", topic: "PIB vs. Felicidade Nacional Bruta: Qual deve guiar políticas públicas?", context: "A tensão entre crescimento econômico e bem-estar é central no debate sobre desenvolvimento sustentável.", positions: [
    { side: "Pró-PIB", argument: "O PIB é objetivo, mensurável e comparável globalmente. Crescimento econômico gera empregos, infraestrutura e reduz pobreza absoluta. Métricas subjetivas como 'felicidade' são culturalmente enviesadas." },
    { side: "Pró-FNB", argument: "O PIB ignora desigualdade, degradação ambiental e saúde mental. O Butão, com PIB modesto, tem indicadores de bem-estar superiores a países muito mais ricos. Nova Zelândia já implementou 'wellbeing budget'." },
  ], synthesis: "A evidência sugere complementaridade: PIB mede capacidade econômica, mas bem-estar requer métricas multidimensionais. O ideal é um 'dashboard' que integre PIB, saúde, educação, confiança social e sustentabilidade ambiental — como propõe o Relatório Stiglitz-Sen-Fitoussi (2009)." },
  { id: "d2-2", moduleId: "m2-2", topic: "Natureza como luxo ou direito? O acesso desigual a áreas verdes", context: "Áreas verdes são concentradas em bairros de alta renda. Populações vulneráveis costumam ter menos acesso a espaços naturais de qualidade.", positions: [
    { side: "Mercado decide", argument: "Áreas verdes valorizam imóveis e atraem investimento privado. O mercado é o melhor mecanismo para criar espaços verdes onde há demanda. Intervenção governamental cria ineficiências." },
    { side: "Justiça ambiental", argument: "ODS 11 estabelece que todos devem ter acesso a espaços verdes. 'Desertos verdes' em periferias são forma de desigualdade ambiental que perpetua ciclos de vulnerabilidade em saúde mental." },
  ], synthesis: "Mitchell & Popham (2008, The Lancet) mostraram que a desigualdade de mortalidade por renda era menor nas áreas mais verdes da Inglaterra do que nas menos verdes. O acesso equitativo à natureza é simultaneamente uma questão de justiça social e de saúde pública — não pode depender apenas do mercado." },
  { id: "d2-3", moduleId: "m2-3", topic: "Decrescimento vs. Crescimento Verde: Qual caminho para a sustentabilidade?",  context: "O debate entre defensores do decrescimento econômico e do crescimento verde reflete visões opostas sobre como alcançar sustentabilidade.", positions: [
    { side: "Decrescimento", argument: "Jason Hickel argumenta que crescimento infinito em planeta finito é impossível. Países ricos devem reduzir consumo para que os recursos sejam redistribuídos globalmente. Costa Rica prova que alto bem-estar é possível com baixo PIB." },
    { side: "Crescimento Verde", argument: "Inovação tecnológica pode desacoplar crescimento econômico de impacto ambiental. Energia renovável, economia circular e eficiência permitem crescer sem destruir. Decrescimento é politicamente inviável." },
  ], synthesis: "Raworth (2017) propõe a 'Economia Donut': um espaço seguro entre necessidades sociais mínimas (piso) e limites ecológicos máximos (teto). O objetivo não é crescer ou decrescer, mas 'prosperar dentro dos limites planetários'." },
  { id: "d2-4", moduleId: "m2-4", topic: "Cidades densas vs. subúrbios verdes: Onde as pessoas são mais felizes?", context: "O debate urbanístico contrapõe a vitalidade de centros densos à tranquilidade dos subúrbios.", positions: [
    { side: "Cidades densas", argument: "Densidade gera diversidade, encontros casuais, acesso a cultura e serviços. Jane Jacobs demonstrou que bairros com usos mistos e ruas vivas são mais seguros e vibrantes." },
    { side: "Subúrbios verdes", argument: "Subúrbios oferecem mais espaço, contato com natureza, silêncio e sensação de segurança. Para famílias com crianças, quintais e ruas tranquilas são prioritários." },
  ], synthesis: "Sturm & Cohen (2004) associaram o espraiamento urbano a mais doenças crônicas, ligadas à dependência do carro. A solução ideal é 'densidade com natureza': bairros compactos com abundância de parques e espaços comunitários (modelo Barcelona: 'superblocks')." },
  { id: "d2-5", moduleId: "m2-5", topic: "Responsabilidade climática: Indivíduo vs. Sistema", context: "O Carbon Majors Report (CDP, 2017) atribuiu a 100 produtores de combustíveis fósseis 71% das emissões industriais de gases de efeito estufa desde 1988. Ainda assim, campanhas focam na 'pegada de carbono individual'.", positions: [
    { side: "Ação individual", argument: "Mudanças comportamentais individuais (dieta, transporte, consumo) geram demanda por produtos sustentáveis, pressionam empresas e criam normas sociais. Cada ação conta e inspira outros." },
    { side: "Mudança sistêmica", argument: "O conceito de 'pegada de carbono individual' foi popularizado por uma campanha publicitária da BP nos anos 2000, o que críticos leem como desvio de responsabilidade. Sem regulação de empresas poluidoras e mudanças em infraestrutura, ações individuais são insuficientes." },
  ], synthesis: "A ciência sugere complementaridade: o enfrentamento focado em significado (Ojala, 2012) sustenta esperança construtiva e bem-estar individual, mas mudanças sistêmicas (regulação, investimento público, transição energética) são necessárias para escala. O PERMA+V integra ambos: ação individual ativa M (Significado) e A (Agência), enquanto ação coletiva fortalece R (Comunidade)." },
];

// ===== POEMAS =====
export const axis2Poems: Poem[] = [
  { moduleId: "m2-1", title: "Dezessete Sementes", author: "Comitê Pedagógico IBC", verses: ["Dezessete sementes plantadas no chão", "Da Agenda do mundo — a transformação.", "Saúde que floresce, educação que liberta,", "Justiça que acolhe, natureza que desperta.", "", "Cada ODS é raiz de um viver", "Que mede progresso além do ter.", "Pois Sachs nos lembra: felicidade e sustento", "São faces de um mesmo florescimento."], reflection: "Reflita: como os 17 ODS se manifestam na sua comunidade? Quais dimensões do PERMA+V são fortalecidas quando uma cidade avança nos ODS?", concept: "Correlação ODS-Felicidade (Sachs, 2024)" },
  { moduleId: "m2-2", title: "Banho de Floresta", author: "Comitê Pedagógico IBC", verses: ["Wilson disse: somos da terra,", "Biofilia é a chave que encerra", "Nosso exílio de concreto e aço —", "Cento e vinte minutos, um abraço.", "", "Folhas que acalmam o passo apressado,", "Vinte minutos no verde respirado,", "Cortisol que cede entre a sombra e a luz —", "A natureza restaura e reconduz."], reflection: "Quantos minutos por semana você passa em contato com a natureza? Como poderia integrar 'doses de natureza' à sua rotina?", concept: "Biofilia e Regra dos 120 minutos (White et al., 2019)" },
  { moduleId: "m2-3", title: "Além do PIB", author: "Comitê Pedagógico IBC", verses: ["No Butão onde a montanha encontra o céu,", "O rei jovem ao mundo ofereceu", "Uma medida que o ouro não compra:", "Felicidade Nacional, sem sombra.", "", "Easterlin provou: a esteira gira,", "Mais dinheiro, a alma não respira.", "O progresso que importa, afinal,", "É aquele que faz do ser, capital."], reflection: "Se você pudesse criar um 'índice pessoal de progresso', quais dimensões incluiria além da renda?", concept: "Paradoxo de Easterlin e FNB do Butão" },
  { moduleId: "m2-4", title: "Cidade Viva", author: "Comitê Pedagógico IBC", verses: ["Montgomery sonhou uma cidade", "Onde rua é lugar de humanidade,", "Onde pedalar é revolução", "E praça é templo de conexão.", "", "Dez minutos a mais no asfalto cinza", "Roubam mais que renda — tiram a dança.", "Copenhague entendeu: a bicicleta", "É a prescrição mais completa."], reflection: "Qual característica da sua cidade contribui mais para sua felicidade? E qual mais prejudica?", concept: "Urbanismo do Bem-estar (Montgomery, 2013)" },
  { moduleId: "m2-5", title: "Geração Esperança", author: "Comitê Pedagógico IBC", verses: ["Setenta e cinco por cento com medo,", "Jovens que olham o futuro cedo", "E veem tempestade onde havia flor —", "Eco-ansiedade não é menor dor.", "", "Mas a ciência diz: sentido é cuidar,", "Plantar, compostar, transformar.", "Esperança ativa que o coletivo traz", "Quando a mão na terra se refaz."], reflection: "Como você transforma preocupação com o futuro em ação construtiva? Qual é sua 'prescrição de agência'?", concept: "Eco-ansiedade e Meaning-Focused Coping (Ojala, 2012)" },
];

// ===== VÍDEOS =====
export const axis2Videos: Video[] = [
  { moduleId: "m2-1", title: "Creating a happier world", speaker: "Jeffrey Sachs", platform: "Action for Happiness", duration: "palestra (2017)", url: "https://www.actionforhappiness.org/talk/Creating-a-happier-world-Jeffrey-Sachs", topic: "Felicidade e desenvolvimento sustentável", relevance: "Sachs, co-editor do World Happiness Report, discute felicidade, desenvolvimento sustentável e políticas públicas" },
  { moduleId: "m2-2", title: "Making Spaces of Awe and Restoration", speaker: "Florence Williams", platform: "TEDxNavesink", duration: "palestra TEDx", url: "https://www.youtube.com/watch?v=bmmnEJ4rtCI", topic: "Biofilia e saúde mental", relevance: "Williams, autora de The Nature Fix (2017), discute evidências sobre natureza, atenção e restauração" },
  { moduleId: "m2-3", title: "What the Social Progress Index can reveal about your country", speaker: "Michael Green", platform: "TED", duration: "15 min", url: "https://www.ted.com/talks/michael_green_what_the_social_progress_index_can_reveal_about_your_country", topic: "Métricas além do PIB", relevance: "Green apresenta o Social Progress Index como alternativa ao PIB para medir progresso real" },
  { moduleId: "m2-4", title: "4 ways to make a city more walkable", speaker: "Jeff Speck", platform: "TED", duration: "17 min", url: "https://www.ted.com/talks/jeff_speck_4_ways_to_make_a_city_more_walkable", topic: "Urbanismo e bem-estar", relevance: "Speck demonstra como cidades caminháveis promovem saúde, economia e felicidade" },
  { moduleId: "m2-5", title: "The inside story of the Paris climate agreement", speaker: "Christiana Figueres", platform: "TED", duration: "15 min", url: "https://www.ted.com/talks/christiana_figueres_the_inside_story_of_the_paris_climate_agreement", topic: "Ação climática e esperança", relevance: "Figueres mostra como ação coletiva transforma desespero em agência e significado" },
];

// ===== EVIDÊNCIAS =====
export const axis2Evidences: Evidence[] = [
  { moduleId: "m2-1", title: "ODS e bem-estar: sinergias e tensões", stat: "ODS 12 e 13 em tensão", source: "De Neve & Sachs (2020)", institution: "Oxford / Columbia (Scientific Reports)", detail: "Desempenho nos ODS associa-se positivamente ao bem-estar médio dos países; os ODS de consumo responsável e clima tendem a se correlacionar negativamente com a felicidade atual.", category: "Sustentabilidade" },
  { moduleId: "m2-1", title: "6 Fatores Estruturais & Desigualdade de Felicidade", stat: "~75% variância", source: "Helliwell et al. (WHR 2016–2026)", institution: "Oxford / UBC", detail: "Os 6 fatores do WHR explicam ~75% da variação de bem-estar entre nações, e menor desigualdade na distribuição de felicidade associa-se a médias nacionais mais elevadas (Goff, Helliwell & Mayraz, 2018).", category: "Economia" },
  { moduleId: "m2-2", title: "Regra dos 120 minutos na natureza", stat: "120 min/sem", source: "White et al. (2019)", institution: "University of Exeter (Scientific Reports)", detail: "Estudo com 19.806 participantes: 120 minutos/semana na natureza é o limiar associado a melhor saúde e bem-estar.", category: "Natureza" },
  { moduleId: "m2-2", title: "Áreas Verdes, Saúde & Cortisol (Síntese N1/N2)", stat: "143 estudos · 20–30 min", source: "Twohig-Bennett & Jones (2018) · Hunter et al. (2019) · Bratman et al. (2019)", institution: "UEA / Michigan / Stanford", detail: "Meta-análise de 143 estudos (Twohig-Bennett & Jones, 2018) associa áreas verdes a menor cortisol e risco cardiovascular; Hunter et al. (2019) observaram maior taxa de queda do cortisol salivar em 20–30 min na natureza.", category: "Neurociência" },
  { moduleId: "m2-3", title: "Renda e Bem-Estar Emocional (Atualização PAA)", stat: "Reconciliação 2023", source: "Killingsworth, Kahneman & Mellers (2023)", institution: "UPenn / Princeton (PNAS)", detail: "Colaboração adversarial atualiza Kahneman & Deaton (2010): o bem-estar emocional continua subindo com a renda (em escala logarítmica) para ~80% das pessoas, com platô principalmente no grupo menos feliz.", category: "Economia" },
  { moduleId: "m2-3", title: "Economia circular: benefícios para Europa", stat: "€1.8 tri", source: "Ellen MacArthur Foundation", institution: "Ellen MacArthur Foundation", detail: "Transição para economia circular pode gerar €1.8 trilhão em benefícios até 2030.", category: "Economia" },
  { moduleId: "m2-4", title: "Áreas verdes reduzem mortalidade", stat: "≈ -8% (RR 0,92)", source: "Gascon et al. (2016)", institution: "ISGlobal Barcelona", detail: "Meta-análise de estudos observacionais: mais verde residencial associou-se a mortalidade por todas as causas cerca de 8% menor.", category: "Saúde" },
  { moduleId: "m2-4", title: "O paradoxo do deslocamento", stat: "Perda não compensada", source: "Stutzer & Frey (2008)", institution: "Universidade de Zurique (Scandinavian Journal of Economics)", detail: "Quem gasta mais tempo no trajeto relata menor satisfação de vida, e a perda não é compensada por salário ou moradia melhores.", category: "Urbanismo" },
  { moduleId: "m2-5", title: "Eco-ansiedade em jovens", stat: "75%", source: "Hickman et al. (2021)", institution: "University of Bath", detail: "75% dos jovens (16-25) em 10 países consideram o futuro 'assustador' pela crise climática.", category: "Saúde Mental" },
  { moduleId: "m2-5", title: "Migrantes climáticos projetados", stat: "216M", source: "World Bank (2021)", institution: "World Bank Group", detail: "Groundswell Part 2 projeta até 216 milhões de migrantes climáticos internos até 2050.", category: "Clima" },
];

// ===== TRILHA =====
export const axis2TrailSteps: TrailStep[] = [
  { id: "t2-1", moduleId: "m2-1", dimension: "M", title: "Mapeamento ODS Pessoal", description: "Identifique 3 ODS que mais impactam sua vida ou comunidade. Sachs argumenta que progresso sustentável começa com consciência local.", action: "Liste seus 3 ODS prioritários", placeholder: "1. ODS [número]: porque...\n2. ODS [número]: porque...\n3. ODS [número]: porque..." },
  { id: "t2-2", moduleId: "m2-2", dimension: "V", title: "Prescrição Verde Pessoal", description: "White et al. (2019) mostraram que 120 min/semana na natureza é transformador. Crie seu plano de 'doses de natureza' semanal.", action: "Monte sua agenda verde", placeholder: "Segunda: [atividade na natureza, duração]\nQuarta: ...\nSábado: ..." },
  { id: "t2-3", moduleId: "m2-3", dimension: "P", title: "Meu Índice Pessoal de Progresso", description: "O FNB do Butão mede 9 domínios além da renda. Crie seu próprio 'dashboard de progresso' com dimensões que importam para você.", action: "Defina suas métricas pessoais", placeholder: "1. [dimensão]: nota atual [1-10]\n2. [dimensão]: nota atual [1-10]\n..." },
  { id: "t2-4", moduleId: "m2-4", dimension: "R", title: "Auditoria de Terceiros Lugares", description: "Ray Oldenburg (1989) definiu 'terceiros lugares' como espaços comunitários entre casa e trabalho. Mapeie seus terceiros lugares.", action: "Identifique seus espaços de conexão", placeholder: "1. [local]: frequência [por semana]\n2. [local]: tipo de conexão que proporciona\n..." },
  { id: "t2-5", moduleId: "m2-5", dimension: "A", title: "Ação Climática com Significado", description: "Ojala (2012) mostrou que o enfrentamento focado em significado (meaning-focused coping) associa-se a maior esperança construtiva e bem-estar. Identifique 3 ações climáticas que ativam seu PERMA+V.", action: "Planeje suas ações", placeholder: "1. Ação: [descrição]\n   Dimensão PERMA+V ativada: ...\n2. Ação: ..." },
];

// ===== CÁLCULOS =====
export const IFT_VALUES_AXIS2 = { chatbot_ia: 50, adaptive_quiz: 100, flashcards: 40, videolab: 80, evidence_explorer: 45, implementation_trail: 120, pedagogical_poetry: 90, decision_simulator: 110, codesign_studio: 150, debate_arena: 130 } as const;
export const TOTAL_IFT_PER_MODULE_AXIS2 = Object.values(IFT_VALUES_AXIS2).reduce((a, b) => a + b, 0);
export const TOTAL_IFT_AXIS2 = TOTAL_IFT_PER_MODULE_AXIS2 * axis2Modules.length;

// Helpers
export const getModuleQuiz = (moduleId: string) => axis2Quiz.filter(q => q.moduleId === moduleId);
export const getModuleFlashcards = (moduleId: string) => axis2Flashcards.filter(f => f.moduleId === moduleId);
export const getModuleScenarios = (moduleId: string) => axis2Scenarios.filter(s => s.moduleId === moduleId);
export const getModuleDebates = (moduleId: string) => axis2Debates.filter(d => d.moduleId === moduleId);
export const getModulePoems = (moduleId: string) => axis2Poems.filter(p => p.moduleId === moduleId);
export const getModuleVideos = (moduleId: string) => axis2Videos.filter(v => v.moduleId === moduleId);
export const getModuleEvidences = (moduleId: string) => axis2Evidences.filter(e => e.moduleId === moduleId);
export const getModuleTrailSteps = (moduleId: string) => axis2TrailSteps.filter(t => t.moduleId === moduleId);
