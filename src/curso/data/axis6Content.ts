// Eixo 6: Felicidade no Trabalho e Bem-estar Organizacional
// Referências revisadas em auditoria de fontes (dez/2026). Números sem fonte primária localizada foram retirados.

import type { ModuleContent, QuizQuestion, Flashcard, Scenario, Debate, Poem, Video, Evidence, TrailStep } from "./axis1Content.ts";

export const axis6Modules: ModuleContent[] = [
  {
    id: "m6-1",
    title: "A Epidemia do Burnout e a Resposta da Ciência",
    subtitle: "Do esgotamento ao florescimento organizacional",
    icon: "🔥",
    content: `A **OMS** classificou o burnout como fenômeno ocupacional (CID-11, 2019). Em pesquisa Gallup com cerca de 7.500 trabalhadores nos EUA (2018), 23% relataram burnout com muita frequência ou sempre e 44% às vezes.

**Christina Maslach** (UC Berkeley), criadora do Maslach Burnout Inventory (MBI), identificou três dimensões: exaustão emocional, despersonalização e redução da realização pessoal.

Dados-chave:
• **63%** mais probabilidade de tirar licença médica entre quem sente burnout com muita frequência (Gallup, 2018)
• **2,6x** mais probabilidade de estar procurando outro emprego ativamente (Gallup, 2018)
• **Modelo JD-R** (Job Demands-Resources) de Bakker & Demerouti demonstra que recursos no trabalho (autonomia, feedback, suporte social) são o principal buffer contra burnout
• As principais causas apontadas pelo Gallup (2018) são organizacionais: tratamento injusto, carga excessiva, falta de clareza de papel, falta de apoio do gestor e pressão de tempo`,
    keyInsight: "O burnout não é uma falha individual, mas um sintoma de disfunção sistêmica organizacional — a solução exige redesenho de sistemas, não apenas resiliência pessoal.",
    scientist: "Christina Maslach",
    reference: "Maslach, C. & Leiter, M.P. (2016). Understanding the burnout experience. World Psychiatry, 15(2), 103-111."
  },
  {
    id: "m6-2",
    title: "Segurança Psicológica e Times de Alta Performance",
    subtitle: "O ingrediente secreto do Projeto Aristóteles",
    icon: "🛡️",
    content: `**Amy Edmondson** (Harvard Business School) cunhou o conceito de **Segurança Psicológica** — a crença compartilhada de que é seguro assumir riscos interpessoais no grupo.

O **Projeto Aristóteles** do Google (2015) analisou 180+ equipes e concluiu que segurança psicológica é o fator nº 1 de alta performance, acima de habilidades individuais ou estrutura.

Pilares da Segurança Psicológica (Edmondson, 2019):
1. **Permissão para errar** — Erro visto como aprendizado, não punição
2. **Voz ativa** — Todos se sentem confortáveis para contribuir
3. **Vulnerabilidade mútua** — Líderes modelam imperfeição
4. **Curiosidade sobre conflito** — Divergência tratada como recurso

Evidências verificadas:
• **r = 0,49 com aprendizado em equipe** — meta-análise de 136 amostras (Frazier et al., 2017, *Personnel Psychology*)
• **+13% de vendas/produtividade em campo** em semanas de maior bem-estar organizacional (Bellet, De Neve & Ward, 2024, *Management Science*)
• **+76% de engajamento** em culturas de alta confiança organizacional (Zak, 2017, *Harvard Business Review*)
• **21% a 51% menos rotatividade** em unidades do quartil superior de engajamento, comparadas às do quartil inferior (Gallup, meta-análise Q12, 2024)`,
    keyInsight: "O Projeto Aristóteles do Google provou que 'quem está na equipe' importa menos que 'como a equipe trabalha junto' — e segurança psicológica é o fator determinante.",
    scientist: "Amy Edmondson",
    reference: "Edmondson, A.C. (2019). The Fearless Organization. Harvard Business Review Press."
  },
  {
    id: "m6-3",
    title: "Flow no Trabalho e Engajamento Profundo",
    subtitle: "De Csikszentmihalyi ao estado ótimo organizacional",
    icon: "🌊",
    content: `**Mihaly Csikszentmihalyi** definiu Flow como estado de absorção completa onde desafio e habilidade estão em equilíbrio ótimo. No contexto organizacional, **Bakker (2008)** demonstrou que flow no trabalho é preditor de performance e satisfação.

O **Modelo de Engajamento de Utrecht (UWES)** — Schaufeli & Bakker — mede três dimensões: vigor, dedicação e absorção.

Condições para Flow Organizacional:
• **Metas claras** — Saber exatamente o que fazer e por quê
• **Feedback imediato** — Compreender em tempo real o progresso
• **Equilíbrio desafio-habilidade** — Zona de desenvolvimento proximal (Vygotsky)
• **Autonomia** — Controle sobre como executar o trabalho (Deci & Ryan, SDT)
• **Significado** — Conexão com propósito maior (Steger, 2012)

Evidências:
• Executivos **relataram** ser até 5x mais produtivos em flow, em pesquisa da McKinsey (2013) — autoavaliação, não medida objetiva
• Unidades no quartil superior de engajamento têm, em média, **23% mais lucratividade** que as do quartil inferior (Gallup, meta-análise Q12, 2024)`,
    keyInsight: "Flow no trabalho associa-se a desempenho e satisfação (Bakker, 2008). Os números de produtividade que circulam (como os '500%' da McKinsey) são autoavaliações, não medidas objetivas.",
    scientist: "Mihaly Csikszentmihalyi",
    reference: "Bakker, A.B. (2008). The work-related flow inventory: Construction and initial validation of the WOLF. Journal of Vocational Behavior, 72(3), 400–414."
  },
  {
    id: "m6-4",
    title: "Liderança Positiva e Capital Psicológico",
    subtitle: "PsyCap como multiplicador de resultados",
    icon: "🧭",
    content: `**Fred Luthans** (University of Nebraska) desenvolveu o conceito de **Capital Psicológico (PsyCap)** — composto por Autoeficácia, Otimismo, Esperança e Resiliência (HERO).

**Kim Cameron** (University of Michigan) demonstrou através da Positive Organizational Scholarship (POS) que organizações com práticas positivas superam significativamente as demais.

Os 4 pilares do PsyCap (HERO):
• **H (Hope/Esperança)** — Capacidade de encontrar caminhos alternativos
• **E (Efficacy/Autoeficácia)** — Confiança para enfrentar desafios
• **R (Resilience/Resiliência)** — Recuperação e superação de adversidades
• **O (Optimism/Otimismo)** — Atribuição positiva sobre sucesso futuro

Resultados do PsyCap:
• Meta-análise de 51 amostras: PsyCap associa-se a melhor desempenho (r ≈ 0,26), mais satisfação e comprometimento e menos intenção de saída (Avey et al., 2011)
• Micro-intervenções de 1 a 3 horas elevaram o PsyCap em estudos iniciais (Luthans et al., 2006)
• Uma estimativa de utilidade em estudo piloto sugeriu retorno de 270% (Luthans et al., 2006): número preliminar, não replicado em ensaio controlado`,
    keyInsight: "O PsyCap associa-se a desempenho e bem-estar no trabalho e pode ser desenvolvido, mas os números de retorno financeiro ainda são preliminares: trate-os como hipótese a testar, não como promessa.",
    scientist: "Fred Luthans",
    reference: "Luthans, F., Youssef-Morgan, C.M. & Avolio, B.J. (2015). Psychological Capital and Beyond. Oxford University Press."
  },
  {
    id: "m6-5",
    title: "Cultura Organizacional Positiva e o Futuro do Trabalho",
    subtitle: "Da Great Resignation à Great Flourishing",
    icon: "🏛️",
    content: `A **Great Resignation** (2021-2023) evidenciou que salário não é suficiente — pesquisas da época apontaram falta de cuidado, de pertencimento e de flexibilidade entre os motivos de saída, além da remuneração.

**Jane Dutton** (University of Michigan) e **Kim Cameron** propõem que organizações virtuosas — baseadas em compaixão, integridade e perdão — superam organizações focadas apenas em lucro.

Pilares da Cultura Organizacional Positiva:
1. **Propósito compartilhado** — Beyond profit (Mackey & Sisodia, Capitalismo Consciente)
2. **Conexões de alta qualidade** — High-Quality Connections (Dutton, 2003)
3. **Práticas de gratidão** — Rituais organizacionais de reconhecimento
4. **Desenvolvimento de forças** — Strengths-based management (Gallup CliftonStrengths)
5. **Flexibilidade e confiança** — Trabalho híbrido como norma, não exceção

Tendências do Futuro do Trabalho:
• **4-Day Work Week** — Teste com 61 empresas no Reino Unido: 39% dos funcionários relataram menos estresse, receita praticamente estável e 56 das 61 empresas mantiveram o modelo (Autonomy, 2023)
• **Chief Happiness Officer (CHO)** — Cargo que surgiu em algumas empresas para coordenar bem-estar e cultura
• **ESG + Well-being** — A dimensão social (S) de relatórios ESG passa a incluir indicadores de saúde e bem-estar dos trabalhadores`,
    keyInsight: "O experimento da semana de 4 dias no Reino Unido demonstrou que é possível reduzir o estresse (39% dos funcionários relataram menos estresse) sem perda de receita — 92% das empresas participantes decidiram manter o modelo.",
    scientist: "Kim Cameron",
    reference: "Cameron, K. (2012). Positive Leadership: Strategies for Extraordinary Performance. Berrett-Koehler."
  }
];

export const axis6Quiz: QuizQuestion[] = [
  { id: "q6-1", moduleId: "m6-1", question: "Segundo a OMS (CID-11), o burnout é classificado como:", options: ["Doença mental", "Fenômeno ocupacional", "Transtorno de personalidade", "Síndrome neurológica"], correct: 1, explanation: "A OMS classificou o burnout como 'fenômeno ocupacional' na CID-11 (2019), não como doença mental.", difficulty: "basic", source: "OMS, CID-11, 2019" },
  { id: "q6-2", moduleId: "m6-1", question: "O Maslach Burnout Inventory mede três dimensões. Qual NÃO é uma delas?", options: ["Exaustão emocional", "Despersonalização", "Redução da realização pessoal", "Ansiedade generalizada"], correct: 3, explanation: "As três dimensões do MBI são exaustão emocional, despersonalização e redução da realização pessoal.", difficulty: "intermediate", source: "Maslach & Leiter, 2016" },
  { id: "q6-3", moduleId: "m6-1", question: "Segundo o Gallup (2018), quem sente burnout com muita frequência tem quanto mais probabilidade de tirar licença médica?", options: ["13%", "33%", "63%", "93%"], correct: 2, explanation: "63% mais probabilidade de tirar licença médica e 2,6 vezes mais probabilidade de estar procurando outro emprego.", difficulty: "advanced", source: "Gallup (2018). Employee Burnout, Part 1: The 5 Main Causes." },
  { id: "q6-4", moduleId: "m6-1", question: "O modelo JD-R (Job Demands-Resources) foi desenvolvido por:", options: ["Maslach & Leiter", "Bakker & Demerouti", "Seligman & Peterson", "Luthans & Avolio"], correct: 1, explanation: "O modelo JD-R foi criado por Arnold Bakker e Evangelia Demerouti.", difficulty: "intermediate", source: "Bakker & Demerouti, 2007" },
  { id: "q6-5", moduleId: "m6-2", question: "Qual foi a principal descoberta do Projeto Aristóteles do Google?", options: ["Equipes com QI mais alto performam melhor", "Diversidade de gênero é o fator principal", "Segurança psicológica é o fator nº 1", "Tamanho da equipe determina sucesso"], correct: 2, explanation: "O Projeto Aristóteles concluiu que segurança psicológica é o fator mais importante para alta performance em equipes.", difficulty: "basic", source: "Google, Projeto Aristóteles, 2015" },
  { id: "q6-6", moduleId: "m6-2", question: "Amy Edmondson define segurança psicológica como:", options: ["Ausência de conflito no grupo", "Proteção contra demissão", "Crença de que é seguro assumir riscos interpessoais", "Programa de saúde mental corporativa"], correct: 2, explanation: "Edmondson define como 'a crença compartilhada de que é seguro assumir riscos interpessoais no grupo'.", difficulty: "basic", source: "Edmondson, 2019" },
  { id: "q6-7", moduleId: "m6-2", question: "Em Edmondson (1999), a segurança psicológica favoreceu a performance das equipes por meio de:", options: ["Comportamentos de aprendizado: pedir feedback, admitir erros e experimentar", "Mais horas extras", "Redução de salários", "Competição interna"], correct: 0, explanation: "Em 51 equipes, a segurança psicológica associou-se a comportamentos de aprendizado, que por sua vez se ligaram a melhor desempenho.", difficulty: "advanced", source: "Edmondson, A.C. (1999). Administrative Science Quarterly, 44(2)." },
  { id: "q6-8", moduleId: "m6-2", question: "Qual NÃO é um pilar da segurança psicológica segundo Edmondson?", options: ["Permissão para errar", "Voz ativa", "Competição interna", "Curiosidade sobre conflito"], correct: 2, explanation: "Competição interna contradiz segurança psicológica. Os pilares são: permissão para errar, voz ativa, vulnerabilidade mútua e curiosidade sobre conflito.", difficulty: "intermediate", source: "Edmondson, 2019" },
  { id: "q6-9", moduleId: "m6-3", question: "Na pesquisa da McKinsey (2013), quanto mais produtivos os executivos disseram ser em Flow?", options: ["100%", "200%", "500%", "1000%"], correct: 2, explanation: "Executivos relataram ser até 500% (5x) mais produtivos em Flow. É autoavaliação, não medida objetiva.", difficulty: "intermediate", source: "McKinsey, 2013" },
  { id: "q6-10", moduleId: "m6-3", question: "O UWES (Utrecht Work Engagement Scale) mede três dimensões. Qual NÃO é uma delas?", options: ["Vigor", "Dedicação", "Absorção", "Satisfação"], correct: 3, explanation: "As três dimensões do UWES são vigor, dedicação e absorção (não satisfação).", difficulty: "intermediate", source: "Schaufeli & Bakker, 2004" },
  { id: "q6-11", moduleId: "m6-3", question: "Qual teoria fundamenta a necessidade de autonomia no trabalho para gerar Flow?", options: ["Teoria PERMA", "Teoria da Autodeterminação (SDT)", "Teoria dos Dois Fatores", "Teoria da Expectativa"], correct: 1, explanation: "A Teoria da Autodeterminação (SDT) de Deci & Ryan fundamenta que autonomia é uma necessidade psicológica básica.", difficulty: "advanced", source: "Deci & Ryan, 2000" },
  { id: "q6-12", moduleId: "m6-3", question: "Segundo Csikszentmihalyi, o Flow tende a ocorrer quando:", options: ["O desafio é muito maior que a habilidade", "Desafio e habilidade estão altos e equilibrados", "Não há nenhum desafio", "A pessoa alterna várias tarefas ao mesmo tempo"], correct: 1, explanation: "O 'canal de Flow' aparece quando desafios altos encontram habilidades à altura, com metas claras e feedback.", difficulty: "basic", source: "Csikszentmihalyi, M. (1990). Flow." },
  { id: "q6-13", moduleId: "m6-4", question: "O acrônimo HERO no PsyCap representa:", options: ["Happiness, Energy, Respect, Openness", "Hope, Efficacy, Resilience, Optimism", "Humility, Empathy, Responsibility, Order", "Health, Engagement, Results, Output"], correct: 1, explanation: "HERO = Hope (Esperança), Efficacy (Autoeficácia), Resilience (Resiliência), Optimism (Otimismo).", difficulty: "basic", source: "Luthans et al., 2015" },
  { id: "q6-14", moduleId: "m6-4", question: "Como deve ser lida a estimativa de retorno de 270% atribuída a programas de PsyCap?", options: ["Resultado definitivo de vários ensaios controlados", "Estimativa preliminar de um estudo piloto, ainda não replicada", "Garantia de retorno para qualquer empresa", "Média das empresas da Fortune 500"], correct: 1, explanation: "O número vem de uma análise de utilidade em estudo piloto de micro-intervenção (Luthans et al., 2006). É hipótese promissora, não resultado consolidado.", difficulty: "advanced", source: "Luthans, F. et al. (2006). Journal of Organizational Behavior, 27(3), 387–393." },
  { id: "q6-15", moduleId: "m6-4", question: "Quem desenvolveu a Positive Organizational Scholarship (POS)?", options: ["Martin Seligman", "Kim Cameron", "Fred Luthans", "Amy Edmondson"], correct: 1, explanation: "Kim Cameron (University of Michigan) é o principal desenvolvedor da POS.", difficulty: "intermediate", source: "Cameron, 2012" },
  { id: "q6-16", moduleId: "m6-4", question: "Em Positive Leadership (2012), quais estratégias Kim Cameron propõe?", options: ["Clima, relações, comunicação e significado positivos", "Controle, vigilância e punição", "Apenas aumento salarial", "Corte de custos e reestruturação"], correct: 0, explanation: "Cameron organiza a liderança positiva em quatro estratégias: clima positivo, relações positivas, comunicação positiva e significado positivo.", difficulty: "intermediate", source: "Cameron, K. (2012). Positive Leadership. Berrett-Koehler." },
  { id: "q6-17", moduleId: "m6-5", question: "Segundo o Gallup (2018), qual destes é uma das principais causas de burnout?", options: ["Tratamento injusto no trabalho", "Excesso de pausas", "Salário alto", "Trabalho em equipe"], correct: 0, explanation: "As cinco causas principais foram: tratamento injusto, carga excessiva, falta de clareza de papel, falta de apoio do gestor e pressão de tempo. Todas são organizacionais.", difficulty: "basic", source: "Gallup (2018). Employee Burnout, Part 1: The 5 Main Causes." },
  { id: "q6-18", moduleId: "m6-5", question: "O experimento da semana de 4 dias no UK resultou em:", options: ["Aumento de receita de 20%", "39% menos estresse, 0% perda de receita", "Aumento de 50% na produtividade", "15% mais absenteísmo"], correct: 1, explanation: "O experimento de 61 empresas mostrou 39% menos estresse sem perda de receita.", difficulty: "intermediate", source: "Autonomy, 2023" },
  { id: "q6-19", moduleId: "m6-5", question: "Qual conceito Jane Dutton (Michigan) desenvolveu para relações no trabalho?", options: ["Flow organizacional", "High-Quality Connections", "PsyCap", "Segurança psicológica"], correct: 1, explanation: "Jane Dutton cunhou o conceito de High-Quality Connections (HQC).", difficulty: "advanced", source: "Dutton, 2003" },
  { id: "q6-20", moduleId: "m6-5", question: "No teste britânico da semana de 4 dias, quantas das 61 empresas decidiram manter o modelo ao fim?", options: ["Cerca de 20%", "Cerca de 50%", "Cerca de 92%", "Nenhuma"], correct: 2, explanation: "56 das 61 empresas (92%) decidiram continuar, 18 delas de forma permanente.", difficulty: "intermediate", source: "Autonomy (2023). The results are in: The UK's four-day week pilot." }
];

export const axis6Flashcards: Flashcard[] = [
  { moduleId: "m6-1", front: "O que é burnout segundo a OMS?", back: "Fenômeno ocupacional (CID-11, 2019) com 3 dimensões: exaustão emocional, despersonalização e redução da realização pessoal." },
  { moduleId: "m6-1", front: "O que é o Modelo JD-R?", back: "Job Demands-Resources (Bakker & Demerouti): recursos no trabalho (autonomia, feedback, suporte) são o principal buffer contra burnout." },
  { moduleId: "m6-1", front: "Qual o tamanho do burnout?", back: "Gallup (2018, EUA): 23% sentem burnout com muita frequência e 44% às vezes; quem sente com frequência tem 63% mais chance de tirar licença médica." },
  { moduleId: "m6-1", front: "Quem criou o MBI?", back: "Christina Maslach (UC Berkeley) criou o Maslach Burnout Inventory, a ferramenta mais usada para medir burnout." },
  { moduleId: "m6-2", front: "O que é Segurança Psicológica?", back: "Crença compartilhada de que é seguro assumir riscos interpessoais no grupo (Amy Edmondson, Harvard)." },
  { moduleId: "m6-2", front: "O que o Projeto Aristóteles descobriu?", back: "Segurança psicológica é o fator nº 1 para alta performance em equipes — acima de habilidades ou estrutura (Google, 2015)." },
  { moduleId: "m6-2", front: "Quais são os 4 pilares da segurança psicológica?", back: "1. Permissão para errar 2. Voz ativa 3. Vulnerabilidade mútua 4. Curiosidade sobre conflito" },
  { moduleId: "m6-2", front: "Qual a evidência meta-analítica sobre segurança psicológica?", back: "Frazier et al. (2017, 136 amostras): r = 0,49 com aprendizado coletivo; culturas de alta confiança reportam +76% engajamento (Zak, 2017, HBR)." },
  { moduleId: "m6-3", front: "O que é Flow no trabalho?", back: "Estado de absorção completa onde desafio e habilidade estão em equilíbrio ótimo (Csikszentmihalyi), medido pelo UWES." },
  { moduleId: "m6-3", front: "Quais as 3 dimensões do UWES?", back: "Vigor (energia), Dedicação (entusiasmo) e Absorção (imersão) — Schaufeli & Bakker." },
  { moduleId: "m6-3", front: "Quanto mais produtivos são executivos em Flow?", back: "Disseram ser até 5x mais produtivos em pesquisa da McKinsey (2013): autoavaliação, não medida objetiva." },
  { moduleId: "m6-3", front: "Quais condições geram Flow organizacional?", back: "Metas claras, feedback imediato, equilíbrio desafio-habilidade, autonomia e significado." },
  { moduleId: "m6-4", front: "O que é PsyCap (Capital Psicológico)?", back: "HERO: Hope (Esperança), Efficacy (Autoeficácia), Resilience (Resiliência), Optimism (Otimismo) — Fred Luthans." },
  { moduleId: "m6-4", front: "Qual o ROI do PsyCap?", back: "Só há estimativa preliminar (270%, estudo piloto de Luthans et al., 2006), não replicada. Trate como hipótese." },
  { moduleId: "m6-4", front: "O que é POS?", back: "Positive Organizational Scholarship — campo de estudo de Kim Cameron (Michigan) sobre organizações virtuosas." },
  { moduleId: "m6-4", front: "Qual o impacto de líderes positivos?", back: "Cameron (2012) associa clima, relações, comunicação e significado positivos a melhor desempenho organizacional; PsyCap associa-se a desempenho e satisfação (Avey et al., 2011)." },
  { moduleId: "m6-5", front: "O que foi a Great Resignation?", back: "Onda de pedidos de demissão voluntária (2021-2023), sobretudo nos EUA, em que bem-estar, flexibilidade e pertencimento ganharam peso ao lado do salário." },
  { moduleId: "m6-5", front: "O que são High-Quality Connections?", back: "Conceito de Jane Dutton (Michigan): conexões no trabalho marcadas por vitalidade, mutualidade e consideração positiva." },
  { moduleId: "m6-5", front: "O que mostrou o experimento da semana de 4 dias?", back: "61 empresas UK: 39% dos funcionários relataram menos estresse, receita estável; 92% das empresas mantiveram o modelo (Autonomy, 2023)." },
  { moduleId: "m6-5", front: "O que é Capitalismo Consciente?", back: "Framework de Mackey & Sisodia: propósito maior, orientação a stakeholders, liderança consciente e cultura consciente." }
];

export const axis6Scenarios: Scenario[] = [
  { id: "sc6-1", moduleId: "m6-1", title: "Líder enfrenta equipe com sinais de burnout", context: "Você é gestor de uma equipe de 12 pessoas. Nos últimos 3 meses, absenteísmo subiu 40%, 3 pedidos de demissão e queixas constantes de sobrecarga.", options: [
    { text: "Contratar mais pessoas para dividir a carga", outcome: "Solução parcial — não aborda causas sistêmicas como falta de autonomia e reconhecimento", score: "+20 IFT", perma: "A" },
    { text: "Aplicar o modelo JD-R: mapear demandas vs. recursos e redesenhar processos", outcome: "Abordagem sistêmica que identifica e corrige desequilíbrios estruturais", score: "+50 IFT", perma: "E+M" },
    { text: "Implementar programa de mindfulness e bem-estar", outcome: "Importante mas insuficiente — trata sintomas sem mudar as condições causadoras", score: "+30 IFT", perma: "P" },
    { text: "Reunião motivacional e aumento de bônus", outcome: "Motivação extrínseca tem efeito temporário; não resolve causas estruturais", score: "+10 IFT", perma: "A" }
  ]},
  { id: "sc6-2", moduleId: "m6-2", title: "Criando segurança psicológica em equipe hostil", context: "Você assumiu uma equipe onde erros são punidos publicamente, ninguém questiona decisões e há claro medo de represálias.", options: [
    { text: "Modelar vulnerabilidade: compartilhar seus próprios erros e aprendizados primeiro", outcome: "Estratégia-chave de Edmondson — líderes que mostram vulnerabilidade criam permissão para outros", score: "+50 IFT", perma: "R" },
    { text: "Criar regra formal proibindo críticas em reuniões", outcome: "Regras sem modelagem comportamental são ineficazes — a cultura come a estratégia no café da manhã", score: "+15 IFT", perma: "M" },
    { text: "Fazer treinamento de team building ao ar livre", outcome: "Pode ajudar, mas sem mudança na dinâmica diária, o efeito se dissipa em semanas", score: "+20 IFT", perma: "P" },
    { text: "Substituir os membros mais tóxicos da equipe", outcome: "Pode ser necessário em casos extremos, mas sem mudar a cultura, novos membros reproduzirão o padrão", score: "+25 IFT", perma: "R" }
  ]},
  { id: "sc6-3", moduleId: "m6-3", title: "Projetando ambiente para Flow", context: "Sua empresa tem alta rotatividade de desenvolvedores de software. Pesquisas internas mostram que 70% sentem que nunca conseguem concentração profunda.", options: [
    { text: "Criar 'blocos de flow' — períodos de 3h sem reuniões nem mensagens", outcome: "Alinhado com a pesquisa de Cal Newport (Deep Work) e as condições de Flow", score: "+50 IFT", perma: "E" },
    { text: "Aumentar salários em 20%", outcome: "Fator higiênico (Herzberg) — não resolve o problema de fragmentação do tempo", score: "+10 IFT", perma: "A" },
    { text: "Instalar salas de descompressão com jogos", outcome: "Agradável mas não resolve a causa: interrupções constantes", score: "+15 IFT", perma: "P" },
    { text: "Reduzir a carga de trabalho em 30%", outcome: "Se acompanhada de redesenho de processos, pode funcionar; mas volume não é o principal problema — fragmentação sim", score: "+30 IFT", perma: "E" }
  ]},
  { id: "sc6-4", moduleId: "m6-4", title: "Desenvolvendo PsyCap na liderança", context: "Você é CHRO de uma empresa com 2.000 funcionários. A pesquisa de engajamento revelou que apenas 23% dos gestores são vistos como inspiradores.", options: [
    { text: "Programa de coaching baseado em PsyCap (HERO) para todos os gestores", outcome: "Abordagem com base em evidências iniciais — desenvolve esperança, eficácia, resiliência e otimismo; meça antes e depois para verificar o efeito", score: "+50 IFT", perma: "M+A" },
    { text: "Substituir gestores com baixa avaliação", outcome: "Caro e disruptivo — muitos gestores podem melhorar com desenvolvimento adequado antes de qualquer substituição", score: "+15 IFT", perma: "A" },
    { text: "Criar um prêmio de 'melhor gestor do mês'", outcome: "Competição pode minar colaboração; reconhecimento deve ser contínuo, não pontual", score: "+10 IFT", perma: "P" },
    { text: "Implementar avaliação 360° com feedback mensal", outcome: "Bom complemento, mas sem desenvolvimento de competências positivas, feedback vira apenas diagnóstico", score: "+30 IFT", perma: "R" }
  ]},
  { id: "sc6-5", moduleId: "m6-5", title: "Redesenhando a cultura pós-pandemia", context: "Sua empresa voltou ao presencial 100%. Turnover triplicou, pesquisa de satisfação despencou. O CEO insiste que 'presencial é melhor para cultura'.", options: [
    { text: "Apresentar dados do experimento UK da semana de 4 dias e propor modelo híbrido baseado em evidências", outcome: "Abordagem baseada em dados — 92% das empresas do experimento mantiveram o modelo flexível", score: "+50 IFT", perma: "M+E" },
    { text: "Aceitar a decisão do CEO e criar compensações (benefícios, festas)", outcome: "Band-aid que não endereça a necessidade fundamental de autonomia (SDT)", score: "+10 IFT", perma: "P" },
    { text: "Fazer pesquisa interna anônima e apresentar resultados ao board", outcome: "Boa estratégia de advocacy, mas pode não ser suficiente sem benchmarks externos", score: "+30 IFT", perma: "R" },
    { text: "Propor piloto de 3 meses com métricas claras de produtividade e bem-estar", outcome: "Piloto controlado permite testar hipótese com dados próprios — reduz resistência executiva", score: "+45 IFT", perma: "A+E" }
  ]}
];

export const axis6Debates: Debate[] = [
  { id: "db6-1", moduleId: "m6-1", topic: "Burnout é responsabilidade do indivíduo ou da organização?", context: "Maslach argumenta que burnout é sistêmico; outros defendem que resiliência individual é a chave.", positions: [
    { side: "Organização", argument: "O modelo JD-R demonstra que burnout resulta de desequilíbrio entre demandas e recursos — a organização controla ambos." },
    { side: "Indivíduo", argument: "Pessoas na mesma organização têm diferentes respostas ao estresse — fatores individuais como coping e resiliência são determinantes." }
  ], synthesis: "Maslach (2016) argumenta que é 'moralmente inaceitável' colocar o peso no indivíduo quando as condições estruturais são a causa principal — mas intervenções individuais complementam reformas sistêmicas." },
  { id: "db6-2", moduleId: "m6-2", topic: "Segurança psicológica pode coexistir com alta exigência de resultados?", context: "Alguns gestores temem que segurança psicológica signifique 'baixar a barra'.", positions: [
    { side: "São complementares", argument: "Edmondson demonstra que as melhores equipes combinam alta segurança com alta responsabilidade — criando 'zonas de aprendizado'." },
    { side: "São contraditórias", argument: "Em ambientes de alta pressão competitiva, tolerância ao erro pode criar complacência e reduzir a urgência necessária." }
  ], synthesis: "Edmondson (2019) mostra que a combinação de alta segurança + alta exigência cria a 'zona de aprendizado e performance' — enquanto alta exigência sem segurança cria 'zona de ansiedade'." },
  { id: "db6-3", moduleId: "m6-3", topic: "Flow contínuo é possível ou é um mito organizacional?", context: "Empresas buscam maximizar estados de flow, mas há limites cognitivos.", positions: [
    { side: "É possível otimizar", argument: "Redesenho de ambiente (blocos de flow, redução de reuniões) pode aumentar substancialmente o tempo em flow — Cal Newport (Deep Work, 2016) defende essa abordagem." },
    { side: "É um mito", argument: "Trabalho real envolve colaboração, coordenação e tarefas administrativas que naturalmente interrompem flow — buscá-lo constantemente gera frustração." }
  ], synthesis: "A meta não é flow contínuo, mas flow suficiente — Csikszentmihalyi sugeria que 2-4 horas diárias de flow profundo são realistas e transformadoras para produtividade e satisfação." },
  { id: "db6-4", moduleId: "m6-4", topic: "Liderança positiva é ingênua em contextos de crise?", context: "Críticos argumentam que POS e liderança positiva ignoram realidades duras do mercado.", positions: [
    { side: "É eficaz sempre", argument: "Cameron demonstra que organizações positivas superam as demais inclusive em crises — virtude organizacional é antifragilidade." },
    { side: "Depende do contexto", argument: "Em crises existenciais (falência, reestruturação), decisões duras são necessárias — positividade excessiva pode atrasar ações urgentes." }
  ], synthesis: "Luthans distingue entre 'Positive Organizational Behavior' (baseado em evidências) e 'pensamento positivo ingênuo' — PsyCap inclui resiliência, que é precisamente a capacidade de enfrentar crises." },
  { id: "db6-5", moduleId: "m6-5", topic: "A semana de 4 dias é viável para todos os setores?", context: "O experimento UK mostrou resultados positivos, mas principalmente em setores de conhecimento.", positions: [
    { side: "É universalizável", argument: "Adaptações são possíveis em qualquer setor — hospitais, fábricas e varejo podem redesenhar turnos com os mesmos princípios de eficiência." },
    { side: "É limitada a setores de conhecimento", argument: "Setores com demanda contínua (saúde, segurança, manufatura) não podem simplesmente 'fechar um dia' sem impacto nos serviços." }
  ], synthesis: "A questão não é 'um dia a menos', mas 'redução de tempo total sem perda de output' — o princípio se aplica universalmente, a implementação varia por setor (turnos rotativos, redistribuição)." }
];

export const axis6Poems: Poem[] = [
  { moduleId: "m6-1", title: "A Chama que Consome", author: "AlegrIA — Poesia Pedagógica", verses: ["A chama que ilumina o caminho,", "se não cuidada, consome o viajante.", "Não é fraqueza pedir abrigo —", "é sabedoria reconhecer o instante.", "", "Burnout não é falta de força,", "é excesso de entrega sem retorno.", "Quando o sistema cobra mais que oferta,", "quem se apaga não é quem está em torno."], reflection: "O burnout nos ensina que sustentabilidade pessoal é pré-requisito para qualquer contribuição profissional duradoura.", concept: "Modelo JD-R e Burnout" },
  { moduleId: "m6-2", title: "O Porto Seguro", author: "AlegrIA — Poesia Pedagógica", verses: ["No porto seguro do pertencimento,", "a voz encontra eco, não silêncio.", "Errar não é queda — é experimento,", "e o medo dá lugar à resiliência.", "", "Quem lidera com a armadura aberta", "convida outros a serem verdadeiros.", "Na equipe onde a falha é descoberta,", "os acertos florescem inteiros."], reflection: "Segurança psicológica é o solo fértil onde confiança, inovação e coragem coletiva crescem.", concept: "Segurança Psicológica" },
  { moduleId: "m6-3", title: "O Rio do Flow", author: "AlegrIA — Poesia Pedagógica", verses: ["Quando o rio encontra seu leito,", "não há atrito — só fluir.", "O desafio abraça o sujeito,", "e o tempo esquece de existir.", "", "Não é pressa nem lentidão —", "é o ponto exato entre poder e querer.", "No flow, trabalho é meditação,", "e produzir se torna florescer."], reflection: "Flow no trabalho acontece quando encontramos o equilíbrio entre o que podemos fazer e o que nos desafia — nesse ponto, trabalho deixa de ser obrigação.", concept: "Flow Organizacional" },
  { moduleId: "m6-4", title: "O Líder que Planta", author: "AlegrIA — Poesia Pedagógica", verses: ["O líder que planta esperança", "colhe equipes que não desistem.", "Com autoeficácia e confiança,", "os impossíveis deixam de existir.", "", "HERO não é capa de herói —", "é a coragem quieta de recomeçar.", "Otimismo não é negar o que dói,", "é acreditar que pode melhorar."], reflection: "Capital Psicológico não é positividade ingênua — é a capacidade científica de construir esperança, eficácia, resiliência e otimismo em organizações.", concept: "PsyCap e Liderança Positiva" },
  { moduleId: "m6-5", title: "O Futuro que Escolhemos", author: "AlegrIA — Poesia Pedagógica", verses: ["Quatro dias, não cinco — e ninguém perdeu.", "O estresse caiu, a receita permaneceu.", "Propósito sobre lucro, propósito sobre medo —", "o futuro do trabalho já tem enredo.", "", "Não é menos trabalho — é trabalho melhor.", "Não é menos exigência — é mais vigor.", "O futuro que escolhemos, com sabedoria,", "é aquele onde trabalho rima com alegria."], reflection: "O futuro do trabalho não será definido por tecnologia, mas pela coragem de redesenhar sistemas para o florescimento humano.", concept: "Futuro do Trabalho" }
];

export const axis6Videos: Video[] = [
  { moduleId: "m6-1", title: "How to make work-life balance work", speaker: "Nigel Marsh", platform: "TED", duration: "10:05", url: "https://www.ted.com/talks/nigel_marsh_how_to_make_work_life_balance_work", topic: "Equilíbrio trabalho-vida", relevance: "Perspectiva prática sobre burnout e redesenho de vida profissional" },
  { moduleId: "m6-2", title: "Building a psychologically safe workplace", speaker: "Amy Edmondson", platform: "TEDx", duration: "11:26", url: "https://www.youtube.com/watch?v=LhoLuui9gX8", topic: "Segurança Psicológica", relevance: "A própria criadora do conceito explicando como construir ambientes seguros" },
  { moduleId: "m6-3", title: "Flow, the secret to happiness", speaker: "Mihaly Csikszentmihalyi", platform: "TED", duration: "18:55", url: "https://www.ted.com/talks/mihaly_csikszentmihalyi_flow_the_secret_to_happiness", topic: "Flow", relevance: "O criador do conceito de Flow explicando sua ciência e aplicações" },
  { moduleId: "m6-4", title: "What makes us feel good about our work?", speaker: "Dan Ariely", platform: "TED", duration: "20:26", url: "https://www.ted.com/talks/dan_ariely_what_makes_us_feel_good_about_our_work", topic: "Motivação no trabalho", relevance: "Economia comportamental aplicada ao significado e motivação profissional" },
  { moduleId: "m6-5", title: "The happy secret to better work", speaker: "Shawn Achor", platform: "TED", duration: "12:20", url: "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work", topic: "Felicidade e produtividade", relevance: "Evidências sobre como felicidade precede (e gera) sucesso profissional" }
];

export const axis6Evidences: Evidence[] = [
  { moduleId: "m6-1", title: "Burnout e busca por outro emprego", stat: "2,6x", source: "Gallup, 2018", institution: "Gallup", detail: "Quem sente burnout com muita frequência tem 2,6 vezes mais probabilidade de estar procurando outro emprego", category: "Impacto Econômico" },
  { moduleId: "m6-1", title: "Prevalência de Burnout (EUA)", stat: "23% frequente · 44% às vezes", source: "Gallup, 2018", institution: "Gallup", detail: "Cerca de 7.500 trabalhadores em tempo integral nos EUA", category: "Epidemiologia" },
  { moduleId: "m6-2", title: "Segurança Psicológica & Aprendizado", stat: "r = 0,49", source: "Frazier et al., 2017", institution: "Personnel Psychology", detail: "Meta-análise de 136 amostras: segurança psicológica impulsiona aprendizado e eficácia de equipe (Edmondson, 1999/2019).", category: "Engajamento" },
  { moduleId: "m6-3", title: "Produtividade percebida em Flow", stat: "até 5x (autoavaliação)", source: "McKinsey, 2013", institution: "McKinsey & Company", detail: "Executivos relataram ser até 5x mais produtivos em Flow; não é medida objetiva", category: "Produtividade" },
  { moduleId: "m6-3", title: "Lucratividade e Engajamento", stat: "+23% lucratividade", source: "Gallup, meta-análise Q12, 2024", institution: "Gallup", detail: "Unidades do quartil superior de engajamento vs. quartil inferior (associação)", category: "Resultados Financeiros" },
  { moduleId: "m6-4", title: "PsyCap e desempenho", stat: "r ≈ 0,26", source: "Avey et al., 2011", institution: "Human Resource Development Quarterly", detail: "Meta-análise de 51 amostras: PsyCap associa-se a desempenho, satisfação e comprometimento", category: "Desempenho" },
  { moduleId: "m6-5", title: "Semana de 4 Dias", stat: "-39% estresse, 0% perda receita", source: "Autonomy, 2023", institution: "Autonomy Research", detail: "Resultado do experimento com 61 empresas no Reino Unido", category: "Inovação Organizacional" },
  { moduleId: "m6-5", title: "Semana de 4 dias: adesão", stat: "56 de 61 empresas", source: "Autonomy, 2023", institution: "Autonomy Research", detail: "Empresas do teste britânico que decidiram manter a semana de 4 dias", category: "Tendências" }
];

export const axis6TrailSteps: TrailStep[] = [
  { id: "t6-1", moduleId: "m6-1", dimension: "Burnout", title: "Auditoria de Burnout Organizacional", description: "Aplique o MBI em sua equipe/organização e mapeie o nível de burnout usando o modelo JD-R", action: "Identifique as 3 maiores demandas e os 3 recursos mais escassos na sua organização", placeholder: "Demandas: ... / Recursos escassos: ..." },
  { id: "t6-2", moduleId: "m6-2", dimension: "Segurança Psicológica", title: "Diagnóstico de Segurança Psicológica", description: "Use o questionário de 7 itens de Edmondson para medir segurança psicológica na sua equipe", action: "Pontue cada item de 1-7 e calcule a média. Abaixo de 4.0 indica risco significativo", placeholder: "Score médio: ... / Área mais fraca: ..." },
  { id: "t6-3", moduleId: "m6-3", dimension: "Flow", title: "Mapeamento de Flow", description: "Durante uma semana, registre quando você entrou em estado de Flow (e quando foi interrompido)", action: "Use o ESM de Csikszentmihalyi: alarmes aleatórios 8x/dia para registrar estado", placeholder: "Horas de flow/semana: ... / Principal interruptor: ..." },
  { id: "t6-4", moduleId: "m6-4", dimension: "PsyCap", title: "Avaliação PsyCap (HERO)", description: "Auto-avalie suas 4 dimensões de Capital Psicológico usando o PCQ-24 de Luthans", action: "Pontue Esperança, Autoeficácia, Resiliência e Otimismo (1-6 cada) e identifique o pilar mais fraco", placeholder: "H: ... / E: ... / R: ... / O: ... / Pilar mais fraco: ..." },
  { id: "t6-5", moduleId: "m6-5", dimension: "Cultura", title: "Plano de Cultura Positiva", description: "Desenhe um plano de 90 dias para implementar uma prática de cultura positiva", action: "Escolha: Rituais de gratidão, HQC, Forças (CliftonStrengths), ou Semana comprimida", placeholder: "Prática escolhida: ... / Métricas: ... / Prazo: ..." }
];

export const IFT_VALUES_AXIS6 = { quiz: 200, flashcards: 100, scenarios: 250, debates: 200, poems: 45, videos: 40, evidences: 30, trail: 50 };
export const TOTAL_IFT_PER_MODULE_AXIS6 = Object.values(IFT_VALUES_AXIS6).reduce((a, b) => a + b, 0);
export const TOTAL_IFT_AXIS6 = TOTAL_IFT_PER_MODULE_AXIS6 * axis6Modules.length;

export const getModuleQuiz = (moduleId: string) => axis6Quiz.filter(q => q.moduleId === moduleId);
export const getModuleFlashcards = (moduleId: string) => axis6Flashcards.filter(f => f.moduleId === moduleId);
export const getModuleScenarios = (moduleId: string) => axis6Scenarios.filter(s => s.moduleId === moduleId);
export const getModuleDebates = (moduleId: string) => axis6Debates.filter(d => d.moduleId === moduleId);
export const getModulePoems = (moduleId: string) => axis6Poems.filter(p => p.moduleId === moduleId);
export const getModuleVideos = (moduleId: string) => axis6Videos.filter(v => v.moduleId === moduleId);
export const getModuleEvidences = (moduleId: string) => axis6Evidences.filter(e => e.moduleId === moduleId);
export const getModuleTrailSteps = (moduleId: string) => axis6TrailSteps.filter(t => t.moduleId === moduleId);
