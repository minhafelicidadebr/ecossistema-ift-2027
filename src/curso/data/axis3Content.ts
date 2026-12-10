// Eixo 3: A Ciência da Felicidade e o Progresso Socioeconômico
// Referências revisadas em auditoria de fontes (dez/2026). Números sem fonte primária localizada foram retirados.

import type { ModuleContent, QuizQuestion, Flashcard, Scenario, Debate, Poem, Video, Evidence, TrailStep } from "./axis1Content.ts";

export const axis3Modules: ModuleContent[] = [
  {
    id: "m3-1", title: "O ROI da Felicidade no Trabalho", subtitle: "Evidências econômicas de campo sobre bem-estar organizacional", icon: "💰",
    content: `Pesquisas econométricas e meta-análises revisadas por pares demonstram que o bem-estar subjetivo no trabalho produz ganhos mensuráveis de desempenho e sustentabilidade:

• **+13% de produtividade em campo** — estudo quasi-experimental com trabalhadores da British Telecom demonstrou 13% mais vendas nas semanas em que reportavam maior felicidade (Bellet, De Neve & Ward, 2024, *Management Science*)
• **4:1 de ROI em saúde mental** — cada US$ 1 investido em prevenção e tratamento de depressão e ansiedade retorna US$ 4 em saúde e capacidade produtiva em 36 países (Chisholm et al., 2016, *The Lancet Psychiatry* / OMS)
• **Meta-análise de 225 estudos** — afeto positivo frequente precede e se correlaciona consistentemente a melhores avaliações de desempenho, renda e saúde (Lyubomirsky, King & Diener, 2005, *Psychological Bulletin*)
• **+23% de lucratividade e 21% a 51% menos rotatividade** — unidades no quartil superior de engajamento, comparadas às do quartil inferior (Gallup, meta-análise Q12, 11ª ed., 2024; associação, não prova de causa)
• **Melhor precisão diagnóstica** — afeto positivo moderado amplia flexibilidade cognitiva e integração clínica (Isen, Rosenzweig & Young, 1991)

**O custo do desengajamento:**
Gallup (2023) estima que o desengajamento custa à economia global US$ 8,8 trilhões/ano — cerca de 9% do PIB mundial. Investir em bem-estar com método é estratégia econômica de alto retorno.`,
    keyInsight: "Evidência causal de campo (Bellet, De Neve & Ward, 2024, Management Science) confirma +13% de produtividade quando trabalhadores estão mais felizes — e cada US$ 1 em saúde mental retorna US$ 4 (Chisholm et al., 2016).",
    scientist: "Jan-Emmanuel De Neve, Clément Bellet & George Ward", reference: "Bellet, C.S., De Neve, J.-E. & Ward, G. (2024). Does Employee Happiness Have an Impact on Productivity? Management Science, 70(3): 1656–1679."
  },
  {
    id: "m3-2", title: "Psicologia do Flow e Alta Performance", subtitle: "Csikszentmihalyi e o estado ótimo de engajamento", icon: "⚡",
    content: `**Mihaly Csikszentmihalyi** (1990) descreveu o estado de Flow — imersão total em uma atividade desafiadora — e o associou a experiências de alta satisfação e desempenho.

**As 8 condições do Flow:**
1. Metas claras a cada passo
2. Feedback imediato
3. Equilíbrio desafio-habilidade (Canal de Flow)
4. Fusão ação-consciência
5. Exclusão de distrações
6. Sem medo de falhar
7. Autoconsciência desaparece
8. Distorção da percepção temporal

**Impacto organizacional:**
• McKinsey (2013): executivos **relataram** ser até 5x mais produtivos em estado de Flow (autoavaliação em pesquisa da consultoria, não medida objetiva)
• Csikszentmihalyi & LeFevre (1989): experiências de Flow foram cerca de **3x mais frequentes no trabalho** que no lazer

**Flow em equipes (Group Flow):**
Keith Sawyer (2007) estudou improvisação em jazz e descobriu que o Group Flow ocorre quando há: propósito compartilhado, escuta profunda, e confiança para errar.`,
    keyInsight: "Flow não é acidente: suas condições (metas claras, feedback, desafio à altura da habilidade, poucas interrupções) podem ser favorecidas pelo desenho do trabalho.",
    scientist: "Mihaly Csikszentmihalyi", reference: "Csikszentmihalyi, M. (1990). Flow: The Psychology of Optimal Experience. Harper & Row."
  },
  {
    id: "m3-3", title: "Capital Psicológico (PsyCap)", subtitle: "Luthans: Esperança, Eficácia, Resiliência, Otimismo", icon: "🧠",
    content: `**Fred Luthans** (University of Nebraska) desenvolveu o conceito de **Capital Psicológico (PsyCap)** — um recurso mensurável e desenvolvível que prediz performance acima do capital humano (educação/experiência) e social (rede de contatos).

**Os 4 pilares do PsyCap (HERO):**

• **H — Hope (Esperança)** — Capacidade de definir caminhos alternativos para objetivos. Snyder (2002): esperança prediz desempenho acadêmico melhor que QI
• **E — Efficacy (Eficácia)** — Confiança para enfrentar desafios. Bandura (1997): autoeficácia é o preditor mais forte de performance
• **R — Resilience (Resiliência)** — Capacidade de recuperação após adversidades. Masten (2001): resiliência é 'ordinária', não extraordinária
• **O — Optimism (Otimismo)** — Atribuição causal flexível. Seligman (1991): otimistas aprendidos vendem 37% mais que pessimistas

**Meta-análise de Avey et al. (2011):**
51 amostras independentes: PsyCap associou-se a melhor desempenho (r ≈ 0,26), a mais satisfação e comprometimento e a menos intenção de saída e estresse.

PsyCap é tratado como desenvolvível: micro-intervenções de 1 a 3 horas mostraram ganhos em estudos iniciais (Luthans et al., 2006), resultado que ainda pede replicação.`,
    keyInsight: "PsyCap (HERO) associa-se a desempenho e satisfação no trabalho (Avey et al., 2011) e, diferentemente de traços fixos, pode ser desenvolvido, embora as evidências de intervenção ainda sejam iniciais.",
    scientist: "Fred Luthans", reference: "Luthans, F. et al. (2007). Psychological Capital. Oxford University Press."
  },
  {
    id: "m3-4", title: "Inovação e Segurança Psicológica", subtitle: "Edmondson e o motor oculto da inovação", icon: "🚀",
    content: `**Amy Edmondson** (Harvard Business School) revolucionou a compreensão de inovação organizacional com o conceito de **Segurança Psicológica** — a crença compartilhada de que o ambiente é seguro para tomar riscos interpessoais.

**O Projeto Aristotle (Google, 2015):**
Após estudar 180 equipes, Google concluiu que segurança psicológica é o **fator #1** para eficácia de equipes — acima de habilidade individual, estrutura, ou significado do trabalho.

**Evidências verificadas:**
• **Edmondson (1999, *Administrative Science Quarterly*)**: estudo em 51 equipes de trabalho demonstrou que segurança psicológica promove comportamentos de aprendizado que elevam a performance do time
• **Frazier et al. (2017, *Personnel Psychology*)**: meta-análise de 136 amostras independentes confirmou correlação robusta de segurança psicológica com aprendizado (**r = 0,49**), engajamento e desempenho
• **Zak (2017, *Harvard Business Review*)**: culturas de alta confiança organizacional associam-se a +76% de engajamento e menor esgotamento (nota: estudo distinto de Edmondson sobre confiança e ocitocina)

**Como construir segurança psicológica:**
1. Líderes modelam vulnerabilidade (admitem erros primeiro)
2. Perguntas genuínas substituem afirmações
3. Erros são tratados como oportunidades de aprendizado
4. Reconhecimento do esforço, não apenas resultado
5. Feedback é frequente, específico e construtivo`,
    keyInsight: "O Projeto Aristotle do Google provou: segurança psicológica — não talento individual — é o fator #1 para equipes de alta performance.",
    scientist: "Amy Edmondson", reference: "Edmondson, A.C. (2019). The Fearless Organization. Wiley."
  },
  {
    id: "m3-5", title: "Economia da Felicidade: Políticas Baseadas em Evidência", subtitle: "De Layard a Stiglitz: macroeconomia do bem-estar", icon: "📊",
    content: `**Richard Layard** (London School of Economics), pioneiro da "Economia da Felicidade", argumenta em "Happiness: Lessons from a New Science" (2005) que políticas públicas devem maximizar felicidade, não apenas PIB.

**Evidências macroeconômicas:**
• **Helliwell (2024)**: os 6 fatores que explicam 75% da variação de felicidade entre nações: PIB per capita, suporte social, expectativa de vida saudável, liberdade de escolha, generosidade, ausência de corrupção
• **Stiglitz-Sen-Fitoussi (2009)**: relatório encomendado por Sarkozy que formalizou a inadequação do PIB como medida de progresso
• **Layard & Clark (2014, *Thrive*)**: argumentam que a terapia psicológica para depressão e ansiedade tende a se pagar para o Estado, pela volta ao trabalho e menor gasto com benefícios

**Políticas baseadas em bem-estar:**
• **Nova Zelândia (2019)**: primeiro "Wellbeing Budget" — orçamento nacional guiado por bem-estar
• **Islândia (2019)**: indicadores de bem-estar integrados ao orçamento
• **Escócia (2018)**: "Wellbeing Economy Governments" (WEGo) — aliança de governos
• **Finlândia**: 1º lugar no World Happiness Report por vários anos seguidos desde 2018

**O argumento econômico:**
Investir em saúde mental gera retorno de US$4 para cada US$1 investido (OMS, 2016). Uma meta-análise de programas de bem-estar corporativo estimou economia de US$3,27 em custos médicos por US$1 investido (Baicker, Cutler & Song, 2010, *Health Affairs*); porém um ensaio randomizado posterior não encontrou redução significativa de custos em 18 meses (Song & Baicker, 2019, *JAMA*).`,
    keyInsight: "Cada US$1 investido em saúde mental retorna US$4 em produtividade. A felicidade não é custo — é o melhor investimento macroeconômico disponível.",
    scientist: "Richard Layard", reference: "Layard, R. (2005). Happiness: Lessons from a New Science. Penguin Press."
  },
];

export const axis3Quiz: QuizQuestion[] = [
  { id: "q3-1a", moduleId: "m3-1", question: "No estudo de campo de Bellet, De Neve & Ward (2024, Management Science), trabalhadores mais felizes apresentaram quanto mais vendas/produtividade?", options: ["+3%", "+13%", "+45%", "+80%"], correct: 1, explanation: "Bellet, De Neve & Ward (2024, Management Science) observaram +13% de vendas em campo nas semanas em que colaboradores da BT relataram maior felicidade.", difficulty: "basic", source: "Bellet, De Neve & Ward (2024). Management Science, 70(3)." },
  { id: "q3-1b", moduleId: "m3-1", question: "Gallup (2023) estima que o desengajamento custa à economia global:", options: ["US$1 trilhão", "US$4.5 trilhões", "US$8.8 trilhões", "US$12 trilhões"], correct: 2, explanation: "State of the Global Workplace 2023: desengajamento custa US$8.8 trilhões/ano — 9% do PIB mundial.", difficulty: "intermediate", source: "Gallup (2023). State of the Global Workplace." },
  { id: "q3-1c", moduleId: "m3-1", question: "O que Chisholm et al. (2016, The Lancet Psychiatry / OMS) encontraram ao analisar 36 países?", options: ["Retorno de US$ 1 para US$ 1", "Retorno de US$ 4 em saúde e produtividade para cada US$ 1 investido em saúde mental", "Sem impacto econômico mensurável", "Retorno apenas em países nórdicos"], correct: 1, explanation: "Chisholm et al. (2016, The Lancet Psychiatry) demonstraram ROI médio de 4:1 no tratamento em escala de depressão e ansiedade.", difficulty: "intermediate", source: "Chisholm et al. (2016). The Lancet Psychiatry." },
  { id: "q3-1d", moduleId: "m3-1", question: "A meta-análise de Lyubomirsky, King & Diener (2005, 225 estudos) concluiu que:", options: ["Sucesso sempre vem antes da felicidade", "Afeto positivo frequente precede e fortalece diversos resultados de sucesso e saúde", "Apenas renda determina desempenho", "Emoções positivas não influenciam trabalho"], correct: 1, explanation: "Lyubomirsky, King & Diener (2005, Psychological Bulletin) mostraram em 225 estudos que bem-estar frequentemente antecede conquistas profissionais e saúde.", difficulty: "basic", source: "Lyubomirsky, King & Diener (2005). Psychological Bulletin." },

  { id: "q3-2a", moduleId: "m3-2", question: "Na pesquisa da McKinsey (2013), quanto mais produtivos os executivos disseram ser quando em Flow?", options: ["2x", "3x", "5x", "10x"], correct: 2, explanation: "Executivos relataram ser até 5x mais produtivos em Flow. É autoavaliação em pesquisa de consultoria, não medida objetiva de produtividade.", difficulty: "basic", source: "McKinsey Quarterly (2013). Increasing the Meaning Quotient of Work." },
  { id: "q3-2b", moduleId: "m3-2", question: "Quantas condições para o Flow Csikszentmihalyi identificou?", options: ["4", "6", "8", "10"], correct: 2, explanation: "Csikszentmihalyi definiu 8 condições: metas claras, feedback imediato, equilíbrio desafio-habilidade, fusão ação-consciência, exclusão de distrações, sem medo de falhar, perda de autoconsciência, distorção temporal.", difficulty: "intermediate", source: "Csikszentmihalyi, M. (1990). Flow." },
  { id: "q3-2c", moduleId: "m3-2", question: "Flow ocorre mais no trabalho ou no lazer, segundo Csikszentmihalyi?", options: ["Igual em ambos", "2x mais no lazer", "3x mais no trabalho", "5x mais no lazer"], correct: 2, explanation: "Csikszentmihalyi & LeFevre (1989): Flow ocorre 3x mais no trabalho que no lazer, contraintuitivamente.", difficulty: "intermediate", source: "Csikszentmihalyi, M. & LeFevre, J. (1989). Journal of Personality and Social Psychology." },
  { id: "q3-2d", moduleId: "m3-2", question: "Keith Sawyer estudou Group Flow a partir de qual contexto?", options: ["Equipes de cirurgia", "Times de futebol", "Improvisação de jazz", "Startups de tecnologia"], correct: 2, explanation: "Sawyer (2007) estudou jazz improvisation para entender como o Flow emerge em grupos.", difficulty: "basic", source: "Sawyer, R.K. (2007). Group Genius. Basic Books." },

  { id: "q3-3a", moduleId: "m3-3", question: "PsyCap de Luthans é composto por qual acrônimo?", options: ["FLOW", "HERO", "GRIT", "WISE"], correct: 1, explanation: "HERO: Hope (Esperança), Efficacy (Eficácia), Resilience (Resiliência), Optimism (Otimismo).", difficulty: "basic", source: "Luthans, F. et al. (2007). Psychological Capital." },
  { id: "q3-3b", moduleId: "m3-3", question: "Seligman (1991) demonstrou que otimistas aprendidos vendem quanto mais?", options: ["15%", "25%", "37%", "50%"], correct: 2, explanation: "Estudo com MetLife: vendedores com estilo explicativo otimista venderam 37% mais que pessimistas.", difficulty: "intermediate", source: "Seligman, M.E.P. (1991). Learned Optimism. Knopf." },
  { id: "q3-3c", moduleId: "m3-3", question: "Snyder (2002) demonstrou que esperança prediz desempenho acadêmico melhor que:", options: ["Notas anteriores", "QI", "Renda familiar", "Motivação"], correct: 1, explanation: "A Teoria da Esperança de Snyder mostrou que esperança supera QI como preditor de desempenho acadêmico.", difficulty: "advanced", source: "Snyder, C.R. (2002). Handbook of Positive Psychology." },
  { id: "q3-3d", moduleId: "m3-3", question: "Intervenções para desenvolver PsyCap requerem quanto tempo?", options: ["30 minutos", "1 hora", "2-3 horas", "1 semana"], correct: 2, explanation: "Luthans et al. demonstraram que intervenções de 2-3 horas são suficientes para desenvolvimento mensurável de PsyCap.", difficulty: "intermediate", source: "Luthans, F. et al. (2007). Psychological Capital." },

  { id: "q3-4a", moduleId: "m3-4", question: "O Projeto Aristotle do Google identificou qual fator #1 para equipes eficazes?", options: ["QI médio da equipe", "Segurança psicológica", "Clareza de papéis", "Diversidade de habilidades"], correct: 1, explanation: "Após estudar 180 equipes, Google concluiu: segurança psicológica é o fator mais importante.", difficulty: "basic", source: "Duhigg, C. (2016). What Google Learned From Its Quest to Build the Perfect Team. NYT." },
  { id: "q3-4b", moduleId: "m3-4", question: "No estudo seminal de Amy Edmondson (1999, Administrative Science Quarterly), qual mecanismo ligou segurança psicológica à alta performance?", options: ["Redução de salários", "Comportamentos de aprendizado da equipe (feedback, admitir erros e experimentar)", "Eliminação de metas", "Aumento da competição interna"], correct: 1, explanation: "Edmondson (1999) demonstrou em 51 equipes que segurança psicológica impulsiona comportamentos de aprendizado coletivo, elevando a performance.", difficulty: "intermediate", source: "Edmondson, A.C. (1999). Administrative Science Quarterly." },
  { id: "q3-4c", moduleId: "m3-4", question: "O primeiro passo para construir segurança psicológica é:", options: ["Definir regras rígidas", "Líderes modelam vulnerabilidade", "Contratar apenas os melhores", "Eliminar conflitos"], correct: 1, explanation: "Edmondson ensina que líderes devem admitir erros primeiro para criar segurança para que outros façam o mesmo.", difficulty: "basic", source: "Edmondson, A.C. (2019). The Fearless Organization." },
  { id: "q3-4d", moduleId: "m3-4", question: "Meta-análise de Frazier et al. (2017) mostrou correlação de segurança psicológica com aprendizado de:", options: ["r=0.21", "r=0.36", "r=0.49", "r=0.65"], correct: 2, explanation: "Segurança psicológica correlaciona r=0.49 com aprendizado e r=0.36 com performance.", difficulty: "advanced", source: "Frazier, M.L. et al. (2017). Psychological safety: A meta-analytic review and extension. Personnel Psychology, 70(1), 113–165." },

  { id: "q3-5a", moduleId: "m3-5", question: "A Nova Zelândia lançou o primeiro 'Wellbeing Budget' em que ano?", options: ["2015", "2017", "2019", "2021"], correct: 2, explanation: "Em 2019, a primeira-ministra Jacinda Ardern lançou o primeiro orçamento nacional guiado por indicadores de bem-estar.", difficulty: "basic", source: "New Zealand Treasury (2019). Wellbeing Budget." },
  { id: "q3-5b", moduleId: "m3-5", question: "A OMS (2016) estima que cada US$1 em saúde mental retorna:", options: ["US$1.50", "US$2", "US$4", "US$7"], correct: 2, explanation: "A OMS estimou retorno de US$4 para cada US$1 investido em tratamento de depressão e ansiedade.", difficulty: "intermediate", source: "WHO (2016). Investing in treatment for depression and anxiety." },
  { id: "q3-5c", moduleId: "m3-5", question: "Quantos fatores explicam 75% da variação de felicidade entre nações (Helliwell)?", options: ["3", "4", "6", "8"], correct: 2, explanation: "6 fatores: PIB per capita, suporte social, expectativa de vida, liberdade, generosidade e ausência de corrupção.", difficulty: "intermediate", source: "Helliwell, J.F. (2024). World Happiness Report." },
  { id: "q3-5d", moduleId: "m3-5", question: "Programas de bem-estar corporativo economizam em custos médicos (Harvard, 2010):", options: ["US$1.50:1", "US$2.50:1", "US$3.27:1", "US$5:1"], correct: 2, explanation: "Baicker, Cutler & Song (2010) estimaram US$3,27 de economia em custos médicos por US$1. Atenção: o ensaio randomizado de Song & Baicker (2019, JAMA) não encontrou redução significativa de custos em 18 meses.", difficulty: "advanced", source: "Baicker, K., Cutler, D. & Song, Z. (2010). Health Affairs, 29(2); Song, Z. & Baicker, K. (2019). JAMA, 321(15)." },
];

export const axis3Flashcards: Flashcard[] = [
  { moduleId: "m3-1", front: "Evidência de Campo (Oxford / BT)", back: "Bellet, De Neve & Ward (2024, Management Science): trabalhadores mais felizes alcançaram +13% de vendas em estudo de campo." },
  { moduleId: "m3-1", front: "Custo do Desengajamento", back: "Gallup (2023): desengajamento global custa US$ 8,8 trilhões/ano — cerca de 9% do PIB mundial." },
  { moduleId: "m3-1", front: "ROI em Saúde Mental (OMS)", back: "Chisholm et al. (2016, The Lancet Psychiatry): cada US$ 1 investido em tratamento de depressão e ansiedade retorna US$ 4." },
  { moduleId: "m3-1", front: "Afeto Positivo e Sucesso", back: "Lyubomirsky, King & Diener (2005, 225 estudos): bem-estar frequente frequentemente precede sucesso profissional e saúde." },
  { moduleId: "m3-2", front: "Estado de Flow", back: "Csikszentmihalyi (1990): imersão total quando habilidade encontra desafio. 8 condições descritas pelo autor." },
  { moduleId: "m3-2", front: "Canal de Flow", back: "Zona entre tédio (habilidade > desafio) e ansiedade (desafio > habilidade). Equilíbrio gera Flow." },
  { moduleId: "m3-2", front: "Flow no trabalho vs. lazer", back: "Csikszentmihalyi & LeFevre (1989): Flow ocorre 3x mais no trabalho que no lazer." },
  { moduleId: "m3-2", front: "Group Flow", back: "Keith Sawyer (2007): Flow coletivo requer propósito compartilhado, escuta profunda e confiança para errar." },
  { moduleId: "m3-3", front: "PsyCap (HERO)", back: "Luthans: Hope + Efficacy + Resilience + Optimism. Prediz performance acima de capital humano e social." },
  { moduleId: "m3-3", front: "Autoeficácia (Bandura)", back: "Bandura (1997): crença na própria capacidade é o preditor mais forte de performance individual." },
  { moduleId: "m3-3", front: "Resiliência Ordinária", back: "Masten (2001): resiliência não é extraordinária — é o resultado de processos adaptativos humanos básicos." },
  { moduleId: "m3-3", front: "Otimismo Aprendido", back: "Seligman (1991): otimistas atribuem fracassos a causas temporárias e específicas, vendendo 37% mais." },
  { moduleId: "m3-4", front: "Segurança Psicológica", back: "Edmondson: crença compartilhada de que o ambiente é seguro para tomar riscos interpessoais. Fator #1 do Google." },
  { moduleId: "m3-4", front: "Projeto Aristotle (Google)", back: "Google (2015): segurança psicológica é mais importante que talento individual para eficácia de equipes." },
  { moduleId: "m3-4", front: "Vulnerabilidade do Líder", back: "Edmondson: líderes que admitem erros primeiro criam segurança para outros fazerem o mesmo." },
  { moduleId: "m3-4", front: "Aprendizado e Segurança", back: "Frazier et al. (2017): correlação r=0.49 entre segurança psicológica e aprendizado organizacional." },
  { moduleId: "m3-5", front: "Wellbeing Budget", back: "Nova Zelândia (2019): primeiro orçamento nacional guiado por indicadores de bem-estar, não apenas PIB." },
  { moduleId: "m3-5", front: "ROI da Saúde Mental", back: "OMS (2016): cada US$1 em saúde mental retorna US$4 em produtividade e saúde." },
  { moduleId: "m3-5", front: "Richard Layard", back: "Economista da LSE, pioneiro da Economia da Felicidade. Defende maximizar felicidade, não PIB." },
  { moduleId: "m3-5", front: "6 Fatores do WHR", back: "Helliwell: PIB per capita, suporte social, expectativa de vida, liberdade, generosidade, ausência de corrupção explicam 75% da variação." },
];

export const axis3Scenarios: Scenario[] = [
  { id: "s3-1", moduleId: "m3-1", title: "CEO e o Corte de Custos", context: "A empresa está em crise financeira. O CFO propõe cortar 100% do orçamento de bem-estar (programas de mindfulness, ginástica, apoio psicológico). Como CEO, o que você decide?", options: [
    { text: "Cortar 100% como proposto", outcome: "Gallup demonstra que desengajamento custa 9% do PIB. Cortar bem-estar economiza no curto prazo, mas tende a piorar engajamento, rotatividade e absenteísmo.", score: "P:1 E:2 R:1 M:1 A:3 V:1", perma: "Destrói todas as dimensões PERMA+V" },
    { text: "Manter os programas mais impactantes (ROI comprovado) e cortar os demais", outcome: "Estratégico! Baicker et al. (2010) estimaram retorno de 3,27:1, mas um ensaio randomizado (Song & Baicker, 2019) não confirmou economia em 18 meses: avalie cada programa. Priorizar programas com evidência preserva o capital psicológico da organização.", score: "P:7 E:7 R:6 M:7 A:8 V:7", perma: "Equilibra A (Resultado) com P e V" },
    { text: "Triplicar o investimento em bem-estar para compensar a crise", outcome: "Intenção boa mas desalinhada com realidade financeira. Investimento deve ser proporcional e baseado em evidência, não reativo.", score: "P:6 E:4 R:5 M:6 A:3 V:7", perma: "Bom em V mas prejudica A (viabilidade)" },
  ]},
  { id: "s3-2", moduleId: "m3-2", title: "Arquitetando Flow na Equipe", context: "Você é gerente de uma equipe de desenvolvimento. Os membros reclamam de reuniões constantes (6h/dia) que impedem trabalho profundo. Como você reestrutura?", options: [
    { text: "Eliminar todas as reuniões", outcome: "Extremo: sem alinhamento, equipe perde coesão. Flow requer metas claras e feedback, que reuniões estratégicas fornecem.", score: "P:4 E:6 R:2 M:3 A:4 V:5", perma: "Melhora E mas destrói R e comunicação" },
    { text: "Criar 'blocos de foco' de 3h sem interrupções + reuniões curtas (15min standup)", outcome: "Perfeito! Flow depende de concentração sem interrupções (Csikszentmihalyi, 1990); blocos de foco protegidos criam essa condição.", score: "P:8 E:9 R:7 M:7 A:9 V:7", perma: "Maximiza E (Flow) e A (Produtividade)" },
    { text: "Manter as reuniões mas torná-las opcionais", outcome: "Reuniões opcionais geram FOMO e exclusão informacional. Melhor ter menos reuniões, mas obrigatórias e objetivas.", score: "P:5 E:5 R:4 M:4 A:5 V:5", perma: "Mediano em todas dimensões" },
  ]},
  { id: "s3-3", moduleId: "m3-3", title: "Desenvolvendo PsyCap", context: "Sua equipe apresenta baixo otimismo após um projeto fracassado. O estilo explicativo é predominantemente pessimista. Como líder, qual intervenção você aplica?", options: [
    { text: "Workshop de 3h sobre PsyCap (HERO) com exercícios de reestruturação cognitiva", outcome: "Excelente! Luthans demonstrou que intervenções de 2-3h são suficientes para impacto mensurável. Reestruturação cognitiva transforma atribuições pessimistas em otimistas.", score: "P:8 E:7 R:7 M:8 A:8 V:6", perma: "Ativa H (Esperança), E (Eficácia) e O (Otimismo)" },
    { text: "Demitir os mais pessimistas e contratar otimistas", outcome: "Seligman (1991) mostrou que otimismo é APRENDIDO. Demitir pessimistas desperdiça investimento e destrói segurança psicológica.", score: "P:2 E:3 R:1 M:2 A:3 V:2", perma: "Destrói R (confiança) e segurança psicológica" },
    { text: "Ignorar e esperar que o próximo projeto resolva naturalmente", outcome: "Sem intervenção, estilos explanatórios pessimistas se reforçam. A espiral descendente pode se tornar 'desamparo aprendido' (Seligman, 1975).", score: "P:3 E:3 R:3 M:3 A:2 V:3", perma: "Risco de espiral descendente em todas as dimensões" },
  ]},
  { id: "s3-4", moduleId: "m3-4", title: "Erro de Inovação", context: "Um funcionário propôs uma inovação que fracassou, custando R$50.000. A diretoria quer punição exemplar. Como gestor direto, o que você faz?", options: [
    { text: "Punir publicamente para 'dar o exemplo'", outcome: "Edmondson demonstra que punição por erros de inovação mata a segurança psicológica. Ninguém mais ousará inovar. Custo real: milhões em inovação perdida.", score: "P:1 E:1 R:1 M:2 A:2 V:1", perma: "Destrói segurança psicológica e todas as dimensões PERMA+V" },
    { text: "Conduzir 'retrospectiva sem culpa': extrair aprendizados, reconhecer coragem de inovar, ajustar processo", outcome: "Modelo Edmondson! Erros de inovação são investimentos em aprendizado. Google, Pixar e Toyota tratam falhas como dados, não como vergonha.", score: "P:8 E:8 R:9 M:8 A:7 V:7", perma: "Fortalece R (confiança) e E (engajamento para inovar)" },
    { text: "Ignorar o incidente completamente", outcome: "Ignorar nega o aprendizado e cria precedente ambíguo. Melhor criar um 'ritual de aprendizado' que reconheça o erro e extraia valor.", score: "P:4 E:4 R:4 M:3 A:3 V:4", perma: "Perde oportunidade de fortalecer M e aprendizado" },
  ]},
  { id: "s3-5", moduleId: "m3-5", title: "Orçamento de Bem-estar Municipal", context: "Como secretário de planejamento, você deve escolher entre 3 investimentos com mesmo custo. Os dados do WHR indicam que suporte social é o principal preditor de felicidade na sua região.", options: [
    { text: "Shopping center para gerar empregos", outcome: "Empregos são importantes (ODS 8), mas shoppings isolados não criam capital social. Layard demonstra que conexão social supera renda como preditor de felicidade.", score: "P:4 E:4 R:2 M:3 A:5 V:3", perma: "Foco em A econômico, negligencia R" },
    { text: "Centro comunitário com programas de saúde mental, cultura e esporte", outcome: "Alinhado com evidência! Centros comunitários criam 'terceiros lugares' de convivência, e o apoio social é um dos fatores mais fortes da satisfação de vida no World Happiness Report.", score: "P:8 E:7 R:9 M:8 A:7 V:8", perma: "Maximiza R e ativa todas as dimensões PERMA+V" },
    { text: "Viaduto para reduzir trânsito", outcome: "Reduzir deslocamento ajuda (Montgomery), mas viadutos fragmentam bairros e destroem espaços de convivência. Solução limitada.", score: "P:4 E:4 R:2 M:3 A:5 V:3", perma: "Pode melhorar V mas prejudica R" },
  ]},
];

export const axis3Debates: Debate[] = [
  { id: "d3-1", moduleId: "m3-1", topic: "Felicidade causa produtividade ou produtividade causa felicidade?", context: "A direção causal entre bem-estar e performance é debatida intensamente.", positions: [
    { side: "Felicidade → Produtividade", argument: "Achor e Fredrickson demonstram que emoções positivas ampliam cognição (Broaden-and-Build). Meta-análise de 225 estudos confirma que felicidade PRECEDE sucesso profissional." },
    { side: "Produtividade → Felicidade", argument: "Deci & Ryan (SDT) argumentam que competência e maestria geram satisfação. Csikszentmihalyi mostra que Flow (alta performance) é intrinsecamente recompensador." },
  ], synthesis: "A evidência aponta para um ciclo virtuoso: felicidade amplia capacidades cognitivas → melhor performance → sensação de competência → mais felicidade. A chave é iniciar o ciclo, e Achor demonstra que iniciar pela felicidade é mais eficaz que esperar pelo sucesso." },
  { id: "d3-2", moduleId: "m3-2", topic: "Flow é privilégio de poucos ou democrático?", context: "Críticos argumentam que Flow depende de autonomia e recursos que muitos trabalhadores não possuem.", positions: [
    { side: "Flow é democrático", argument: "Csikszentmihalyi documentou Flow em operários de fábrica, agricultores e artesãos. Flow depende de atitude (buscar desafio-habilidade), não de tipo de trabalho." },
    { side: "Flow é privilégio", argument: "Trabalho precarizado, assédio e falta de autonomia impedem Flow. É injusto pedir 'estado de Flow' a quem luta por sobrevivência. A responsabilidade é sistêmica, não individual." },
  ], synthesis: "Csikszentmihalyi reconhece que condições mínimas (segurança, autonomia parcial) são necessárias. O Flow é potencialmente universal, mas responsabilidade de criar condições é organizacional e política — não apenas individual." },
  { id: "d3-3", moduleId: "m3-3", topic: "PsyCap é 'maquiagem positiva' ou recurso genuíno?", context: "Críticos da Psicologia Positiva argumentam que foco em otimismo ignora problemas estruturais reais.", positions: [
    { side: "PsyCap é recurso genuíno", argument: "Meta-análise de 51 estudos (Avey et al., 2011) confirma correlações robustas com performance e satisfação. PsyCap não ignora problemas — equipa pessoas para enfrentá-los melhor." },
    { side: "É 'positividade tóxica'", argument: "Forçar otimismo em ambientes tóxicos responsabiliza o indivíduo por problemas sistêmicos. Ehrenreich ('Bright-Sided', 2009) argumenta que positividade compulsória silencia críticas legítimas." },
  ], synthesis: "PsyCap autêntico reconhece dificuldades reais enquanto desenvolve recursos para enfrentá-las. Luthans distingue 'otimismo realista' de 'otimismo ingênuo'. O erro está em usar PsyCap para mascarar ambientes tóxicos ao invés de transformá-los." },
  { id: "d3-4", moduleId: "m3-4", topic: "Segurança psicológica vs. accountability: São compatíveis?", context: "Gestores temem que segurança psicológica signifique 'sem consequências para erros'.", positions: [
    { side: "Compatíveis", argument: "Edmondson distingue claramente: segurança psicológica ≠ permissividade. Alta segurança + alta accountability = zona de aprendizado. Google, Pixar e Toyota combinam ambas." },
    { side: "Tensão real", argument: "Em culturas de alta pressão, segurança psicológica pode ser vista como fraqueza. Alguns setores (aviação, medicina) exigem accountability rigorosa que pode inibir vulnerabilidade." },
  ], synthesis: "Edmondson propõe a 'Matriz 2x2': alta segurança + alta accountability = Zona de Aprendizado (ideal). Alta segurança + baixa accountability = Zona de Conforto. Alta accountability + baixa segurança = Zona de Ansiedade. A maestria gerencial está em elevar AMBAS simultaneamente." },
  { id: "d3-5", moduleId: "m3-5", topic: "Investir em felicidade nacional: paternalismo estatal ou obrigação ética?", context: "Governos devem medir e promover felicidade, ou isso é invasão da esfera privada?", positions: [
    { side: "Obrigação ética", argument: "Layard argumenta que maximizar felicidade é a única meta moral defensável para políticas públicas. Se o Estado pode prevenir sofrimento evitável, tem obrigação de agir. OMS mostra ROI de 4:1." },
    { side: "Paternalismo", argument: "Felicidade é subjetiva e privada. O Estado não deve definir o que é 'ser feliz'. Foco em liberdades individuais (Amartya Sen) é mais respeitoso que impor métricas de felicidade." },
  ], synthesis: "Sen & Nussbaum (Capabilities Approach) oferecem síntese: o Estado deve garantir CAPACIDADES (educação, saúde, liberdade) para que cada pessoa ESCOLHA sua forma de felicidade. Não é impor felicidade — é remover barreiras ao florescimento." },
];

export const axis3Poems: Poem[] = [
  { moduleId: "m3-1", title: "A Vantagem da Alegria", author: "Comitê Pedagógico IBC", verses: ["Achor descobriu numa Harvard gelada:", "A alegria não é a chegada,", "É o motor que impulsiona a jornada —", "Que abre caminho e alarga a estrada.", "", "Não espere o sucesso para sorrir,", "Sorria e o sucesso vai surgir.", "Fredrickson provou: a mente se expande", "Quando o coração é grande."], reflection: "Você espera resultados para se sentir feliz, ou cultiva felicidade para gerar resultados? Como inverter essa ordem no seu dia?", concept: "Happiness Advantage (Achor, 2010)" },
  { moduleId: "m3-2", title: "O Rio que Para o Tempo", author: "Comitê Pedagógico IBC", verses: ["Csikszentmihalyi viu no rio do Flow", "Que o tempo não existe no agora profundo.", "Quando a mão encontra o desafio certo,", "A alma se faz inteira num instante aberto.", "", "Não é trabalho, não é lazer —", "É ser aquilo que se quer fazer.", "O canal é estreito entre tédio e medo,", "Mas quem nele navega, encontra o segredo."], reflection: "Quando foi a última vez que você perdeu completamente a noção do tempo numa atividade? O que pode fazer para criar mais desses momentos?", concept: "Estado de Flow (Csikszentmihalyi, 1990)" },
  { moduleId: "m3-3", title: "HERO Interior", author: "Comitê Pedagógico IBC", verses: ["Dentro de cada peito mora um HERO:", "Esperança que traça novos caminhos,", "Eficácia que enfrenta sem rodeios,", "Resiliência que brota dos espinhos.", "", "E o Otimismo — aprendido, não ingênuo —", "Que vê no fracasso um rascunho do gênio.", "Luthans propôs: em poucas horas", "O Capital Psicológico se implora."], reflection: "Qual dos 4 pilares do PsyCap (HERO) é seu mais forte? E qual precisa de mais desenvolvimento?", concept: "Capital Psicológico — HERO (Luthans, 2007)" },
  { moduleId: "m3-4", title: "A Organização sem Medo", author: "Comitê Pedagógico IBC", verses: ["Edmondson pergunta: em sua equipe,", "Errar é vergonha ou aprendizado?", "Google descobriu: o segredo é simples —", "Segurança para ser vulnerável, sem cuidado.", "", "Aristotle mostrou que talento não basta:", "Confiança é a argamassa que não gasta.", "O líder que primeiro admite falha", "É o que mais colhe quando a ideia trabalha."], reflection: "Em qual ambiente profissional você se sente mais seguro para errar? O que esse ambiente tem de diferente?", concept: "Segurança Psicológica (Edmondson, 2019)" },
  { moduleId: "m3-5", title: "Orçamento da Alma", author: "Comitê Pedagógico IBC", verses: ["Nova Zelândia ousou o impossível:", "Medir progresso pelo que é sensível.", "Não só o PIB, fria matemática,", "Mas saúde, conexão — vida prática.", "", "A OMS mostra: cada dólar em mente", "Retorna quatro vezes mais à gente.", "O orçamento que importa de verdade", "É o que investe em felicidade."], reflection: "Se você fosse criar um 'orçamento pessoal de bem-estar', como distribuiria seu tempo e recursos entre as dimensões PERMA+V?", concept: "Economia da Felicidade (Layard, 2005)" },
];

export const axis3Videos: Video[] = [
  { moduleId: "m3-1", title: "The Happy Secret to Better Work", speaker: "Shawn Achor", platform: "TED", duration: "12 min", url: "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work", topic: "Felicidade como precursora do sucesso", relevance: "Achor defende que a felicidade pode preceder o sucesso; a evidência que ele cita é sobretudo correlacional" },
  { moduleId: "m3-2", title: "Flow, the Secret to Happiness", speaker: "Mihaly Csikszentmihalyi", platform: "TED", duration: "19 min", url: "https://www.ted.com/talks/mihaly_csikszentmihalyi_flow_the_secret_to_happiness", topic: "Estado de Flow e felicidade", relevance: "O próprio criador do conceito de Flow explica como alcançar o estado ótimo de engajamento" },
  { moduleId: "m3-3", title: "The Skill of Self-Confidence", speaker: "Ivan Joseph", platform: "TEDx", duration: "14 min", url: "https://www.youtube.com/watch?v=w-HYZv6HzAs", topic: "Autoeficácia e capital psicológico", relevance: "Joseph demonstra como desenvolver autoeficácia — um dos pilares do PsyCap (HERO)" },
  { moduleId: "m3-4", title: "Building a Psychologically Safe Workplace", speaker: "Amy Edmondson", platform: "TEDx", duration: "12 min", url: "https://www.youtube.com/watch?v=LhoLuui9gX8", topic: "Segurança psicológica", relevance: "Edmondson explica como criar ambientes onde pessoas podem tomar riscos sem medo" },
  { moduleId: "m3-5", title: "The New Economics of Happiness", speaker: "Richard Layard", platform: "TED", duration: "18 min", url: "https://www.youtube.com/watch?v=0PQ8aEvUuZ4", topic: "Economia da felicidade", relevance: "Layard argumenta por políticas públicas que maximizem felicidade, não apenas PIB" },
];

export const axis3Evidences: Evidence[] = [
  { moduleId: "m3-1", title: "Produtividade em campo e bem-estar", stat: "+13%", source: "Bellet, De Neve & Ward (2024)", institution: "Oxford Saïd / Erasmus / MIT", detail: "Management Science 70(3): trabalhadores mais felizes registraram 13% mais vendas semanais.", category: "Produtividade" },
  { moduleId: "m3-1", title: "Custo global do desengajamento", stat: "US$8.8T", source: "Gallup (2023)", institution: "Gallup Inc.", detail: "Desengajamento custa US$8.8 trilhões/ano — 9% do PIB mundial.", category: "Economia" },
  { moduleId: "m3-2", title: "Executivos em Flow", stat: "5x", source: "McKinsey (2013)", institution: "McKinsey & Company", detail: "Autoavaliação em pesquisa da consultoria: executivos relatam ser até 5x mais produtivos em Flow (não é medida objetiva).", category: "Performance" },
  { moduleId: "m3-2", title: "Flow no trabalho vs. lazer", stat: "3x mais", source: "Csikszentmihalyi & LeFevre (1989)", institution: "University of Chicago", detail: "Flow ocorre 3x mais no trabalho que no lazer, contraintuitivamente.", category: "Flow" },
  { moduleId: "m3-3", title: "PsyCap e desempenho no trabalho", stat: "r≈0.26", source: "Avey et al. (2011)", institution: "Central Washington University (Human Resource Development Quarterly)", detail: "Meta-análise de 51 amostras: PsyCap associa-se a melhor desempenho, mais satisfação e comprometimento e menos intenção de saída.", category: "Capital Psicológico" },
  { moduleId: "m3-3", title: "Otimistas vendem mais", stat: "+37%", source: "Seligman (1991)", institution: "University of Pennsylvania", detail: "Vendedores com estilo explicativo otimista venderam 37% mais na MetLife.", category: "Vendas" },
  { moduleId: "m3-4", title: "Segurança psicológica e aprendizado", stat: "r=0.49", source: "Frazier et al. (2017)", institution: "Personnel Psychology", detail: "Meta-análise (136 amostras): segurança psicológica correlaciona r=0.49 com aprendizado em equipes.", category: "Aprendizado" },
  { moduleId: "m3-4", title: "Cultura de confiança e engajamento", stat: "+76%", source: "Zak (2017, HBR)", institution: "Claremont Graduate University", detail: "Organizações de alta confiança reportam +76% de engajamento em comparação às de baixa confiança.", category: "Organizacional" },
  { moduleId: "m3-5", title: "ROI de saúde mental", stat: "4:1", source: "Chisholm et al. (2016, Lancet)", institution: "World Health Organization", detail: "Cada US$1 investido em tratamento de depressão e ansiedade retorna US$4 em 36 países.", category: "Saúde Pública" },
  { moduleId: "m3-5", title: "ROI de bem-estar corporativo: estimativa e contraprova", stat: "3.27:1 (não confirmado em ECR)", source: "Baicker et al. (2010) · Song & Baicker (2019)", institution: "Harvard University (Health Affairs · JAMA)", detail: "A meta-análise de 2010 estimou US$3,27 de economia médica por US$1; o ensaio randomizado de 2019 não encontrou redução significativa de custos em 18 meses.", category: "Organizacional" },
];

export const axis3TrailSteps: TrailStep[] = [
  { id: "t3-1", moduleId: "m3-1", dimension: "P", title: "Diário da Vantagem da Felicidade", description: "Achor propõe registrar 3 coisas boas do dia por 21 dias consecutivos para reprogramar o padrão cerebral para positividade.", action: "Registre suas 3 vitórias de hoje", placeholder: "1. Algo bom que aconteceu: ...\n2. Algo pelo qual sou grato: ...\n3. Algo que fiz bem: ..." },
  { id: "t3-2", moduleId: "m3-2", dimension: "E", title: "Mapa de Flow Profissional", description: "Identifique 3 atividades profissionais onde você entra em Flow. Liste o nível de desafio e habilidade de cada uma (Csikszentmihalyi).", action: "Mapeie seu Flow profissional", placeholder: "Atividade 1: [nome]\nDesafio: [1-10]\nHabilidade: [1-10]\nFrequência de Flow: [raro/ocasional/frequente]" },
  { id: "t3-3", moduleId: "m3-3", dimension: "A", title: "Auto-avaliação PsyCap (HERO)", description: "Avalie cada pilar do seu Capital Psicológico numa escala de 1-10 (Luthans). Identifique o mais forte e o que precisa de desenvolvimento.", action: "Avalie seu HERO", placeholder: "H (Esperança): [1-10] — ...\nE (Eficácia): [1-10] — ...\nR (Resiliência): [1-10] — ...\nO (Otimismo): [1-10] — ..." },
  { id: "t3-4", moduleId: "m3-4", dimension: "R", title: "Auditoria de Segurança Psicológica", description: "Responda honestamente: na sua equipe/família, você se sente seguro para (1) admitir erros, (2) fazer perguntas, (3) propor ideias arriscadas? (Edmondson)", action: "Avalie sua segurança psicológica", placeholder: "Admitir erros: [sim/parcialmente/não] — exemplo: ...\nFazer perguntas: [sim/parcialmente/não]\nPropor ideias: [sim/parcialmente/não]" },
  { id: "t3-5", moduleId: "m3-5", dimension: "M", title: "Meu Wellbeing Budget Pessoal", description: "Inspirado na Nova Zelândia, crie seu 'orçamento de bem-estar' pessoal: como você distribui seu tempo e energia entre as dimensões PERMA+V?", action: "Monte seu orçamento de bem-estar", placeholder: "P (Emoções Positivas): [%] do tempo — como: ...\nE (Engajamento): [%]\nR (Relacionamentos): [%]\nM (Significado): [%]\nA (Conquistas): [%]\nV (Vitalidade): [%]" },
];

export const IFT_VALUES_AXIS3 = { chatbot_ia: 50, adaptive_quiz: 100, flashcards: 40, videolab: 80, evidence_explorer: 45, implementation_trail: 120, pedagogical_poetry: 90, decision_simulator: 110, codesign_studio: 150, debate_arena: 130 } as const;
export const TOTAL_IFT_PER_MODULE_AXIS3 = Object.values(IFT_VALUES_AXIS3).reduce((a, b) => a + b, 0);
export const TOTAL_IFT_AXIS3 = TOTAL_IFT_PER_MODULE_AXIS3 * axis3Modules.length;

export const getModuleQuiz = (moduleId: string) => axis3Quiz.filter(q => q.moduleId === moduleId);
export const getModuleFlashcards = (moduleId: string) => axis3Flashcards.filter(f => f.moduleId === moduleId);
export const getModuleScenarios = (moduleId: string) => axis3Scenarios.filter(s => s.moduleId === moduleId);
export const getModuleDebates = (moduleId: string) => axis3Debates.filter(d => d.moduleId === moduleId);
export const getModulePoems = (moduleId: string) => axis3Poems.filter(p => p.moduleId === moduleId);
export const getModuleVideos = (moduleId: string) => axis3Videos.filter(v => v.moduleId === moduleId);
export const getModuleEvidences = (moduleId: string) => axis3Evidences.filter(e => e.moduleId === moduleId);
export const getModuleTrailSteps = (moduleId: string) => axis3TrailSteps.filter(t => t.moduleId === moduleId);
