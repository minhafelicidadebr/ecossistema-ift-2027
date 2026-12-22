// Eixo 4: Educação para a Felicidade
// Referências revisadas em auditoria de fontes (dez/2026). Números sem fonte primária localizada foram retirados.

import type { ModuleContent, QuizQuestion, Flashcard, Scenario, Debate, Poem, Video, Evidence, TrailStep } from "./axis1Content.ts";

export const axis4Modules: ModuleContent[] = [
  {
    id: "m4-1", title: "Educação Positiva: Fundamentos", subtitle: "Seligman, Geelong Grammar e o currículo do florescimento", icon: "📚",
    content: `**Martin Seligman** e a Geelong Grammar School (Austrália) criaram o modelo mais completo de **Educação Positiva**: integrar sistematicamente o ensino de habilidades de bem-estar ao currículo acadêmico.

**O modelo GGS (Geelong Grammar School — Norrish, 2015):**
Martin Seligman e a equipe da Geelong Grammar School estruturaram a abordagem *Learn It, Live It, Teach It, Embed It* — formando docentes primeiro para integrar PERMA+V de modo transversal em todo o currículo e na cultura escolar.

**Princípios da Educação Positiva:**
1. Ensinar habilidades de bem-estar com o mesmo rigor que ensina matemática
2. Integrar bem-estar TRANSVERSALMENTE (não como disciplina isolada)
3. Vivenciar antes de conceituar (aprendizado experiencial)
4. Formar professores primeiro (modelo cascata)
5. Medir bem-estar com a mesma seriedade que mede desempenho acadêmico

**Convergência empírica (SEL & Primeira Infância):**
Meta-análises internacionais (Durlak et al., 2011; Cipriano et al., 2023) confirmam ganhos médios de +11 pontos percentis em desempenho acadêmico e melhora no clima escolar; na primeira infância, **James Heckman** e colegas estimaram retorno social anual de 7–10% para o programa Perry Preschool (Heckman et al., 2010, *Journal of Public Economics*).`,
    keyInsight: "Educação Positiva não compete com o currículo acadêmico — potencializa-o. Evidências de 424 estudos (Cipriano et al., 2023) confirmam que bem-estar escolar e aprendizagem caminham juntos.",
    scientist: "Martin Seligman & Jacolyn Norrish", reference: "Norrish, J.M. (2015). Positive Education: The Geelong Grammar School Journey. Oxford University Press."
  },
  {
    id: "m4-2", title: "Competências Socioemocionais (CASEL)", subtitle: "O framework global para educação integral", icon: "🧩",
    content: `O **CASEL** (Collaborative for Academic, Social, and Emotional Learning) definiu 5 competências socioemocionais essenciais, validadas em 213 estudos com 270.000 alunos (Durlak et al., 2011):

**As 5 Competências CASEL:**
1. **Autoconhecimento** — Reconhecer emoções, valores e forças pessoais
2. **Autogestão** — Regular emoções, definir metas, perseverar
3. **Consciência Social** — Empatia, respeito à diversidade, perspectiva do outro
4. **Habilidades de Relacionamento** — Comunicação, cooperação, resolução de conflitos
5. **Tomada de Decisão Responsável** — Ética, segurança, bem-estar

**Meta-análises de referência (Durlak et al., 2011; Cipriano et al., 2023):**
• **Durlak et al. (2011, *Child Development*)** — 213 programas escolares (n = 270.034): ganho médio de **+11 pontos percentis** em desempenho acadêmico, melhora em conduta e redução de sofrimento emocional
• **Cipriano et al. (2023, *Child Development*)** — atualização com **424 estudos em 53 países (n = 575.361)**: confirmou ganhos estatisticamente significativos em habilidades socioemocionais, clima escolar e desempenho acadêmico

**BNCC Brasileira (2018):**
A Base Nacional Comum Curricular integrou competências socioemocionais entre as 10 competências gerais, alinhando o Brasil ao movimento global.`,
    keyInsight: "As meta-análises de Durlak et al. (2011) e Cipriano et al. (2023) — somando mais de 575 mil estudantes em 53 países — comprovam que programas SEL fortalecem simultaneamente o clima escolar e o rendimento acadêmico.",
    scientist: "Joseph Durlak & Christina Cipriano", reference: "Durlak, J.A. et al. (2011), Child Development 82(1); Cipriano, C. et al. (2023), Child Development 94(5): 1181–1204."
  },
  {
    id: "m4-3", title: "Mindfulness na Educação", subtitle: "Atenção plena como ferramenta pedagógica", icon: "🧘",
    content: `A integração de **mindfulness** na educação é uma das intervenções mais pesquisadas da última década. O programa **MindUP** (fundado por Goldie Hawn) e o **.b (Mindfulness in Schools Project)** do Reino Unido lideram a aplicação baseada em evidências.

**Evidências robustas:**
• **Zenner et al. (2014)** — Meta-análise de 24 estudos: mindfulness escolar melhora cognição (d=0.80), regulação emocional (d=0.39) e estresse (d=0.39)
• **Schonert-Reichl et al. (2015)** — Programa MindUP: +15% em matemática, +24% em comportamento pró-social após 12 semanas
• **Kuyken et al. (2013)** — Ensaio não randomizado do programa .b: menos sintomas depressivos e menos estresse no seguimento, com efeito pequeno
• **Kuyken et al. (2022, MYRIAD)** — Maior ensaio randomizado de mindfulness escolar (84 escolas, 8.376 alunos no Reino Unido): **não** encontrou vantagem do treino universal de mindfulness sobre a prática usual das escolas em risco de depressão ou bem-estar

**Neurociência do mindfulness educacional:**
• Estudos iniciais sugeriram mudanças na amígdala e no córtex pré-frontal após 8 semanas de prática, mas dois ensaios randomizados combinados não encontraram mudanças estruturais no cérebro após o MBSR (Kral, Davidson et al., 2022, *Science Advances*)
• Tang et al. (2010, *PNAS*): 11h de treinamento de atenção associaram-se a mudanças na substância branca, em amostra pequena de adultos

**Implementação prática:**
• 3-5 minutos de prática no início de cada aula
• Pausas de regulação emocional ("breathing breaks")
• Integração com conteúdo curricular (mindful reading, mindful math)`,
    keyInsight: "Mindfulness escolar não é meditação religiosa, é treinamento de atenção. Os resultados variam: estudos pequenos como o do MindUP foram positivos, mas o grande ensaio MYRIAD (2022) não encontrou vantagem sobre a prática usual das escolas. Qualidade de implementação e expectativas realistas importam.",
    scientist: "Kimberly Schonert-Reichl", reference: "Schonert-Reichl, K.A. et al. (2015). Enhancing cognitive and social-emotional development. Developmental Psychology, 51(1)."
  },
  {
    id: "m4-4", title: "Forças de Caráter na Escola", subtitle: "VIA Institute e o currículo baseado em virtudes", icon: "💎",
    content: `O **VIA Institute on Character** (Peterson & Seligman, 2004) identificou **24 forças de caráter universais** agrupadas em 6 virtudes. Aplicar este framework na educação transforma a dinâmica escolar.

**6 Virtudes e 24 Forças:**
1. **Sabedoria** — Criatividade, Curiosidade, Julgamento, Amor ao Aprendizado, Perspectiva
2. **Coragem** — Bravura, Perseverança, Honestidade, Zelo
3. **Humanidade** — Amor, Gentileza, Inteligência Social
4. **Justiça** — Trabalho em Equipe, Justiça, Liderança
5. **Temperança** — Perdão, Humildade, Prudência, Autorregulação
6. **Transcendência** — Apreciação da Beleza, Gratidão, Esperança, Humor, Espiritualidade

**Evidências na educação:**
• **Proctor et al. (2011)** — Programa "Strengths Gym": alunos participantes relataram maior satisfação de vida do que o grupo de comparação
• **Seligman et al. (2009, *Oxford Review of Education*)** — Strath Haven High School: o currículo de psicologia positiva associou-se a mais engajamento e prazer em aprender e a melhores habilidades sociais, segundo professores e pais
• **Niemiec (2018)** — Aplicar forças de assinatura no trabalho escolar aumenta Flow e motivação intrínseca

**O diagnóstico VIA:**
Pesquisa gratuita em viacharacter.org (disponível em português) identifica o ranking pessoal das 24 forças. Professores podem mapear forças da turma para atividades diferenciadas.`,
    keyInsight: "Quando alunos descobrem e aplicam suas forças de assinatura, os estudos escolares indicam mais satisfação e engajamento; a evidência ainda vem de poucos ensaios e de amostras pequenas.",
    scientist: "Christopher Peterson", reference: "Peterson, C. & Seligman, M.E.P. (2004). Character Strengths and Virtues. Oxford University Press."
  },
  {
    id: "m4-5", title: "Mentalidade de Crescimento e Grit", subtitle: "Dweck e Duckworth: a psicologia do desenvolvimento acadêmico", icon: "🌱",
    content: `**Carol Dweck** (Stanford) e **Angela Duckworth** (University of Pennsylvania) transformaram a compreensão do sucesso acadêmico com dois conceitos complementares:

**Mentalidade de Crescimento (Dweck, 2006):**
• **Fixed Mindset**: "Inteligência é fixa. Esforço é sinal de fraqueza."
• **Growth Mindset**: "Inteligência é desenvolvível. Esforço é caminho para maestria."

Evidências:
• Blackwell, Trzesniewski & Dweck (2007): uma oficina de 8 sessões sobre o cérebro como músculo interrompeu a queda das notas de matemática de alunos do 7º ano
• Yeager et al. (2019, *Nature*): ensaio nacional com cerca de 12.000 alunos — intervenção online de menos de 1 hora elevou a média de notas dos alunos de menor desempenho em 0,10 ponto (efeito pequeno, mas barato e escalável)
• Sisk et al. (2018, *Psychological Science*): meta-análise encontrou efeito médio muito pequeno das intervenções de mindset (d ≈ 0,08), maior em alunos em desvantagem

**Grit (Duckworth, 2016):**
• **Grit = Paixão + Perseverança por objetivos de longo prazo**
• Estudos em West Point e no National Spelling Bee associaram grit a persistência; a meta-análise de Credé, Tynan & Harms (2017) indicou correlação modesta com desempenho e grande sobreposição com conscienciosidade
• Grit Scale disponível em angeladuckworth.com

**Integração PERMA+V:**
• Growth Mindset ativa E (Engajamento) e A (Conquista)
• Grit ativa M (Significado/propósito de longo prazo) e A (Perseverança)
• Juntos, criam alunos que veem desafios como oportunidades, não ameaças

**O papel do professor:**
Linguagem do professor altera mindset: "Você é inteligente" (fixed) vs. "Você se esforçou de forma inteligente" (growth). Mueller & Dweck (1998): elogiar esforço > elogiar inteligência.`,
    keyInsight: "Intervenções curtas de mindset têm efeito pequeno, concentrado em alunos de menor desempenho (Yeager et al., 2019; Sisk et al., 2018). Funcionam melhor quando a escola também oferece desafio e apoio reais.",
    scientist: "Carol Dweck", reference: "Dweck, C. (2006). Mindset: The New Psychology of Success. Random House."
  },
];

export const axis4Quiz: QuizQuestion[] = [
  { id: "q4-1a", moduleId: "m4-1", question: "Qual abordagem a Geelong Grammar School estruturou para a Educação Positiva?", options: ["Learn It, Live It, Teach It, Embed It", "Apenas uma disciplina optativa de felicidade", "Avaliação punitiva de emoções", "Palestras anuais de motivação"], correct: 0, explanation: "A GGS formou primeiro os educadores e integrou o bem-estar ao currículo e à cultura escolar (aprender, viver, ensinar e incorporar).", difficulty: "basic", source: "Norrish, J.M. (2015). Positive Education." },
  { id: "q4-1b", moduleId: "m4-1", question: "O Prêmio Nobel Heckman e colegas estimaram que um programa de qualidade na primeira infância (Perry Preschool) gera retorno social anual de:", options: ["3-5%", "5-7%", "7-10%", "10-13%"], correct: 2, explanation: "Heckman et al. (2010) estimaram retorno social de 7–10% ao ano para o Perry Preschool, programa de qualidade na primeira infância.", difficulty: "intermediate", source: "Heckman, J.J. et al. (2010). The rate of return to the HighScope Perry Preschool Program. Journal of Public Economics, 94(1–2)." },
  { id: "q4-1c", moduleId: "m4-1", question: "Na Educação Positiva, habilidades de bem-estar devem ser:", options: ["Uma disciplina separada", "Integradas transversalmente a todas as matérias", "Ensinadas apenas em projetos especiais", "Opcionais para alunos interessados"], correct: 1, explanation: "O princípio central é integração transversal: bem-estar permeia TODAS as disciplinas, não é matéria isolada.", difficulty: "basic", source: "Seligman, M.E.P. et al. (2009). Applied Psychology." },
  { id: "q4-1d", moduleId: "m4-1", question: "No modelo GGS, quem é treinado primeiro em Psicologia Positiva?", options: ["Alunos", "Pais", "Professores", "Gestores"], correct: 2, explanation: "Modelo cascata: professores e funcionários são formados primeiro, antes da implementação com alunos.", difficulty: "basic", source: "Norrish, J.M. (2015). Positive Education." },

  { id: "q4-2a", moduleId: "m4-2", question: "A meta-análise de Durlak et al. (2011) analisou quantos alunos?", options: ["50.000", "100.000", "270.000", "500.000"], correct: 2, explanation: "213 estudos com cerca de 270.000 alunos, uma das maiores meta-análises sobre educação socioemocional (atualizada por Cipriano et al., 2023, com 424 estudos).", difficulty: "intermediate", source: "Durlak, J.A. et al. (2011). Child Development, 82(1)." },
  { id: "q4-2b", moduleId: "m4-2", question: "Quantas competências socioemocionais o CASEL define?", options: ["3", "4", "5", "7"], correct: 2, explanation: "CASEL define 5: Autoconhecimento, Autogestão, Consciência Social, Habilidades de Relacionamento, Tomada de Decisão.", difficulty: "basic", source: "CASEL (2020). What is SEL?" },
  { id: "q4-2c", moduleId: "m4-2", question: "Programas SEL melhoram desempenho acadêmico em:", options: ["+5 percentis", "+8 percentis", "+11 percentis", "+15 percentis"], correct: 2, explanation: "Durlak et al. (2011): ganho médio de 11 pontos percentis em desempenho acadêmico (tamanho de efeito ≈ 0,27).", difficulty: "basic", source: "Durlak, J.A. et al. (2011). Child Development." },
  { id: "q4-2d", moduleId: "m4-2", question: "A BNCC brasileira (2018) incluiu competências socioemocionais como:", options: ["Tema transversal", "Uma das 10 competências gerais", "Disciplina obrigatória", "Projeto extracurricular"], correct: 1, explanation: "A BNCC integrou competências socioemocionais como uma das 10 competências gerais da educação básica.", difficulty: "basic", source: "Brasil. Ministério da Educação. BNCC (2018)." },

  { id: "q4-3a", moduleId: "m4-3", question: "O programa MindUP melhorou desempenho em matemática em:", options: ["+5%", "+10%", "+15%", "+20%"], correct: 2, explanation: "Schonert-Reichl et al. (2015): MindUP gerou +15% em matemática e +24% em comportamento pró-social.", difficulty: "intermediate", source: "Schonert-Reichl et al. (2015). Developmental Psychology, 51(1)." },
  { id: "q4-3b", moduleId: "m4-3", question: "Quantas horas de treinamento de atenção são necessárias para alterar substância branca segundo Tang et al.?", options: ["5h", "11h", "20h", "40h"], correct: 1, explanation: "Tang et al. (2010): 11 horas de treinamento integrativo corpo-mente associaram-se a mudanças na substância branca, em amostra pequena de adultos.", difficulty: "advanced", source: "Tang, Y.Y. et al. (2010). PNAS, 107(35), 15649–15652." },
  { id: "q4-3c", moduleId: "m4-3", question: "O que concluiu o ensaio MYRIAD (Kuyken et al., 2022), o maior estudo de mindfulness escolar?", options: ["Mindfulness universal eliminou a depressão adolescente", "Não houve vantagem do treino universal de mindfulness sobre a prática usual das escolas", "Mindfulness piorou o desempenho acadêmico", "O efeito só apareceu em escolas privadas"], correct: 1, explanation: "Em 84 escolas e 8.376 alunos do Reino Unido, o treino universal não superou a prática socioemocional usual. Isso pede expectativas realistas e foco em implementação.", difficulty: "basic", source: "Kuyken, W. et al. (2022). Evidence-Based Mental Health, 25(3), 99–109." },
  { id: "q4-3d", moduleId: "m4-3", question: "O que Kral, Davidson et al. (2022) encontraram ao testar mudanças estruturais no cérebro após 8 semanas de MBSR?", options: ["Aumento grande da amígdala", "Nenhuma mudança estrutural detectável em comparação aos grupos controle", "Redução do cerebelo", "Mudanças apenas no tálamo"], correct: 1, explanation: "Dois ensaios randomizados combinados não encontraram mudanças estruturais após o MBSR, o que relativiza achados iniciais com amostras pequenas.", difficulty: "intermediate", source: "Kral, T.R.A., Davidson, R.J. et al. (2022). Science Advances, 8(20)." },

  { id: "q4-4a", moduleId: "m4-4", question: "Peterson & Seligman (2004) identificaram quantas forças de caráter universais?", options: ["12", "18", "24", "30"], correct: 2, explanation: "24 forças agrupadas em 6 virtudes universais, validadas transculturalmente.", difficulty: "basic", source: "Peterson, C. & Seligman, M.E.P. (2004). Character Strengths and Virtues." },
  { id: "q4-4b", moduleId: "m4-4", question: "O que os participantes do 'Strengths Gym' (Proctor et al., 2011) relataram em comparação ao grupo que não participou?", options: ["Menor satisfação de vida", "Maior satisfação de vida", "Nenhuma diferença em nenhuma medida", "Pior desempenho escolar"], correct: 1, explanation: "Adolescentes que participaram do programa de forças relataram maior satisfação de vida que o grupo de comparação.", difficulty: "intermediate", source: "Proctor, C. et al. (2011). Applied Psychology: Health and Well-being." },
  { id: "q4-4c", moduleId: "m4-4", question: "O diagnóstico VIA está disponível gratuitamente em:", options: ["viacharacter.org", "strengthsfinder.com", "mystrengths.org", "characterlab.org"], correct: 0, explanation: "O VIA Survey of Character Strengths está disponível gratuitamente em viacharacter.org, em vários idiomas, inclusive português.", difficulty: "basic", source: "VIA Institute on Character." },
  { id: "q4-4d", moduleId: "m4-4", question: "As 6 virtudes universais do VIA são: Sabedoria, Coragem, Humanidade, Justiça, Temperança e:", options: ["Criatividade", "Resiliência", "Transcendência", "Integridade"], correct: 2, explanation: "A 6ª virtude é Transcendência: apreciação da beleza, gratidão, esperança, humor e espiritualidade.", difficulty: "intermediate", source: "Peterson & Seligman (2004). Character Strengths and Virtues." },

  { id: "q4-5a", moduleId: "m4-5", question: "Quanto durava a intervenção online de growth mindset testada por Yeager et al. (2019, Nature)?", options: ["Menos de 1 hora", "Um semestre", "Um ano letivo", "Três anos"], correct: 0, explanation: "Menos de uma hora, em duas sessões online. O efeito foi pequeno (+0,10 ponto na média de notas) e concentrado em alunos de menor desempenho.", difficulty: "basic", source: "Yeager, D.S. et al. (2019). A national experiment reveals where a growth mindset improves achievement. Nature, 573, 364–369." },
  { id: "q4-5b", moduleId: "m4-5", question: "Grit (Duckworth) é definido como:", options: ["QI + esforço", "Talento + prática", "Paixão + perseverança por objetivos de longo prazo", "Resiliência + otimismo"], correct: 2, explanation: "Grit = paixão consistente + perseverança por objetivos de longo prazo. A meta-análise de Credé et al. (2017) indica correlação modesta com desempenho.", difficulty: "basic", source: "Duckworth, A. (2016). Grit." },
  { id: "q4-5c", moduleId: "m4-5", question: "O maior estudo randomizado sobre growth mindset (Yeager et al., 2019) envolveu:", options: ["1.000", "5.000", "12.000", "25.000"], correct: 2, explanation: "Cerca de 12.000 alunos em ensaio randomizado nacional: efeito pequeno, concentrado em alunos de menor desempenho.", difficulty: "intermediate", source: "Yeager, D.S. et al. (2019). Nature, 573." },
  { id: "q4-5d", moduleId: "m4-5", question: "Mueller & Dweck (1998) mostraram que elogiar ______ é mais eficaz que elogiar inteligência:", options: ["Resultado", "Esforço", "Talento", "Rapidez"], correct: 1, explanation: "Elogiar esforço ('Você se esforçou bem!') promove growth mindset; elogiar inteligência ('Você é esperto!') promove fixed mindset.", difficulty: "basic", source: "Mueller, C.M. & Dweck, C.S. (1998). Journal of Personality and Social Psychology." },
];

export const axis4Flashcards: Flashcard[] = [
  { moduleId: "m4-1", front: "Educação Positiva", back: "Integração sistemática de habilidades de bem-estar ao currículo acadêmico. Modelo GGS: Learn It, Live It, Teach It, Embed It." },
  { moduleId: "m4-1", front: "Modelo Cascata", back: "Princípio da Educação Positiva: treinar professores primeiro, que então modelam e ensinam habilidades para alunos." },
  { moduleId: "m4-1", front: "ROI Heckman", back: "Nobel Heckman (2006): investir em educação socioemocional na primeira infância gera ROI de 7-10% ao ano." },
  { moduleId: "m4-1", front: "Geelong Grammar School", back: "Escola australiana que, com a equipe de Seligman, iniciou a Educação Positiva no fim dos anos 2000. Referência mundial no tema." },
  { moduleId: "m4-2", front: "CASEL", back: "Collaborative for Academic, Social, and Emotional Learning. Define 5 competências socioemocionais essenciais." },
  { moduleId: "m4-2", front: "Meta-análise Durlak (2011)", back: "213 estudos, cerca de 270.000 alunos: programas SEL geram +11 pontos percentis em desempenho acadêmico e ganhos em habilidades socioemocionais." },
  { moduleId: "m4-2", front: "5 Competências CASEL", back: "Autoconhecimento, Autogestão, Consciência Social, Habilidades de Relacionamento, Tomada de Decisão Responsável." },
  { moduleId: "m4-2", front: "BNCC e Socioemocionais", back: "BNCC brasileira (2018) incluiu competências socioemocionais como uma das 10 competências gerais da educação básica." },
  { moduleId: "m4-3", front: "MindUP", back: "Programa de mindfulness escolar: em estudo com cerca de 100 alunos, +15% em matemática e +24% em comportamento pró-social após 12 semanas (Schonert-Reichl et al., 2015)." },
  { moduleId: "m4-3", front: "Mindfulness e Amígdala", back: "Achados iniciais sugeriram menor reatividade da amígdala, mas ensaios randomizados não encontraram mudanças estruturais após 8 semanas de MBSR (Kral, Davidson et al., 2022)." },
  { moduleId: "m4-3", front: ".b Programme", back: "Mindfulness in Schools Project (UK). Estudo inicial positivo (Kuyken et al., 2013), mas o grande ensaio MYRIAD (2022) não encontrou vantagem sobre a prática usual." },
  { moduleId: "m4-3", front: "Regra dos 3-5 minutos", back: "Sugestão prática dos programas escolares: começar com 3-5 minutos no início da aula. A duração ideal ainda não está estabelecida pela pesquisa." },
  { moduleId: "m4-4", front: "VIA Survey", back: "Pesquisa gratuita (viacharacter.org) que identifica o ranking pessoal das 24 forças de caráter, disponível em português." },
  { moduleId: "m4-4", front: "Forças de Assinatura", back: "As forças de caráter mais características de uma pessoa. Usá-las com intenção associa-se a mais satisfação e engajamento." },
  { moduleId: "m4-4", front: "Strengths Gym", back: "Proctor et al. (2011): programa escolar de forças de caráter; participantes relataram maior satisfação de vida que o grupo de comparação." },
  { moduleId: "m4-4", front: "6 Virtudes Universais (VIA)", back: "Sabedoria, Coragem, Humanidade, Justiça, Temperança e Transcendência — validadas transculturalmente." },
  { moduleId: "m4-5", front: "Growth Mindset", back: "Dweck (2006): crença de que inteligência é desenvolvível. Intervenções curtas têm efeito pequeno, concentrado em alunos de menor desempenho (Yeager et al., 2019)." },
  { moduleId: "m4-5", front: "Fixed vs. Growth", back: "Fixed: 'Sou ou não sou inteligente.' Growth: 'Posso desenvolver inteligência com esforço e estratégia.'" },
  { moduleId: "m4-5", front: "Grit", back: "Duckworth (2016): paixão + perseverança por objetivos de longo prazo. Correlação modesta com desempenho (Credé et al., 2017)." },
  { moduleId: "m4-5", front: "Elogio Inteligente", back: "Mueller & Dweck (1998): elogiar ESFORÇO promove growth mindset; elogiar INTELIGÊNCIA promove fixed mindset." },
];

export const axis4Scenarios: Scenario[] = [
  { id: "s4-1", moduleId: "m4-1", title: "Escola em Crise de Saúde Mental", context: "Você é diretor de uma escola com aumento de 40% em casos de ansiedade e depressão entre alunos. O conselho escolar pede soluções.", options: [
    { text: "Contratar mais psicólogos para atendimento individual", outcome: "Necessário mas insuficiente: modelo curativo não previne. GGS mostrou que integrar PERMA ao currículo PREVINE 25% dos casos de depressão.", score: "P:5 E:3 R:4 M:4 A:4 V:6", perma: "Abordagem reativa, forte em V mas fraca em prevenção" },
    { text: "Implementar programa de Educação Positiva transversal: treinar professores, integrar PERMA ao currículo", outcome: "Modelo GGS! Treinar professores primeiro, integrar bem-estar a TODAS as disciplinas. Evidência de -25% depressão, +11% desempenho.", score: "P:9 E:8 R:8 M:9 A:8 V:8", perma: "Ativa todas as dimensões PERMA+V preventivamente" },
    { text: "Proibir celulares para reduzir ansiedade digital", outcome: "Pode ajudar parcialmente, mas não aborda as causas. Ansiedade tem múltiplas fontes. Educação Positiva é mais abrangente.", score: "P:4 E:3 R:3 M:3 A:3 V:4", perma: "Solução superficial, não ativa PERMA+V" },
  ]},
  { id: "s4-2", moduleId: "m4-2", title: "Bullying e Competências SEL", context: "Uma turma apresenta alto índice de bullying. O professor quer implementar competências CASEL. Por qual competência começar?", options: [
    { text: "Autoconhecimento — os alunos reconhecerem suas próprias emoções", outcome: "Bom início! Autoconhecimento é fundamento, mas para bullying, Consciência Social (empatia) é mais diretamente impactante.", score: "P:6 E:5 R:5 M:5 A:5 V:4", perma: "Bom mas não o mais eficaz para bullying" },
    { text: "Consciência Social — desenvolver empatia e perspectiva do outro", outcome: "Excelente! Programas escolares antibullying reduzem a prática de bullying em cerca de 20% em média (Ttofi & Farrington, 2011), e empatia é um componente comum. Combine com Habilidades de Relacionamento.", score: "P:8 E:7 R:9 M:8 A:7 V:6", perma: "Maximiza R (Relacionamentos) e M (respeito ao outro)" },
    { text: "Tomada de Decisão Responsável — regras mais rígidas sobre consequências", outcome: "Regras são necessárias mas insuficientes. Punição sem educação socioemocional trata sintoma, não causa.", score: "P:3 E:3 R:3 M:4 A:4 V:3", perma: "Foco em A (controle) negligencia R e P" },
  ]},
  { id: "s4-3", moduleId: "m4-3", title: "Resistência dos Professores ao Mindfulness", context: "Você quer implementar mindfulness na escola mas professores dizem 'isso é religião' ou 'não tenho tempo'. Como superar a resistência?", options: [
    { text: "Impor por decreto da direção", outcome: "Imposição gera resistência ativa. Edmondson: segurança psicológica requer participação voluntária inicialmente.", score: "P:2 E:2 R:1 M:3 A:3 V:2", perma: "Destrói R e segurança psicológica" },
    { text: "Oferecer workshop vivencial para professores experimentarem primeiro + apresentar evidências científicas", outcome: "Modelo ideal! Professores precisam VIVENCIAR benefícios antes de ensinar. Programas como o .b exigem que o professor pratique mindfulness antes de ensinar.", score: "P:9 E:8 R:7 M:8 A:7 V:8", perma: "Ativa E (experiência) e V (bem-estar do professor)" },
    { text: "Começar apenas com alunos que quiserem", outcome: "Opcional com alunos é bom, mas sem professores treinados, a implementação será superficial.", score: "P:5 E:5 R:4 M:4 A:4 V:5", perma: "Parcial: falta modelo cascata" },
  ]},
  { id: "s4-4", moduleId: "m4-4", title: "Aluno 'sem Forças'", context: "Um aluno de 14 anos diz: 'Eu não tenho nenhuma qualidade. Todo mundo é melhor que eu.' Como usar o framework VIA para ajudá-lo?", options: [
    { text: "Dizer 'claro que você tem qualidades!'", outcome: "Invalidação. Ele não sentirá suas qualidades por ouvir isso. Peterson: descoberta de forças deve ser EXPERIENCIAL.", score: "P:3 E:2 R:4 M:3 A:2 V:3", perma: "Boa intenção mas sem estratégia — fraco em todas as dimensões" },
    { text: "Aplicar o VIA Survey + explorar as forças top-5 com exemplos concretos da vida dele", outcome: "Perfeito! O VIA revela forças que o aluno não percebe. Niemiec (2018): quando alunos aplicam forças de assinatura, experimentam mais Flow e propósito.", score: "P:9 E:8 R:7 M:9 A:8 V:7", perma: "Ativa E (autoconhecimento) e M (senso de valor)" },
    { text: "Encaminhar para o psicólogo", outcome: "Pode ser necessário se há depressão, mas a abordagem VIA pode ser feita por qualquer professor treinado como primeiro suporte.", score: "P:5 E:3 R:5 M:4 A:3 V:5", perma: "Reativo, perde oportunidade pedagógica" },
  ]},
  { id: "s4-5", moduleId: "m4-5", title: "Elogio na Sala de Aula", context: "Uma aluna tirou 10 na prova. Você quer elogiá-la de forma que promova growth mindset (Dweck). O que você diz?", options: [
    { text: "'Parabéns, você é muito inteligente!'", outcome: "Mueller & Dweck (1998): elogiar inteligência promove FIXED mindset. A aluna evitará desafios no futuro para proteger a identidade de 'inteligente'.", score: "P:5 E:3 R:4 M:3 A:3 V:3", perma: "P momentâneo mas prejudica E e A no longo prazo" },
    { text: "'Que estratégia de estudo você usou? Seu esforço e método deram resultado!'", outcome: "Perfeito! Elogiar processo (estratégia, esforço, persistência) promove growth mindset. A aluna buscará desafios e verá erros como aprendizado.", score: "P:8 E:9 R:6 M:7 A:9 V:6", perma: "Maximiza E (engajamento) e A (busca por desafios)" },
    { text: "'Legal, agora estude mais para manter essa nota.'", outcome: "Gera pressão e ansiedade de manutenção. Não reconhece o esforço já feito e cria medo de cair.", score: "P:2 E:3 R:2 M:3 A:4 V:2", perma: "Prejudica P e R, gera ansiedade" },
  ]},
];

export const axis4Debates: Debate[] = [
  { id: "d4-1", moduleId: "m4-1", topic: "Escola deve ensinar felicidade ou conteúdo acadêmico?", context: "Críticos argumentam que tempo para 'felicidade' reduz tempo para matemática e português.", positions: [
    { side: "Priorizar conteúdo acadêmico", argument: "A escola existe para transmitir conhecimento. Habilidades socioemocionais são responsabilidade da família. Tempo é escasso e deve focar em preparação para vestibular/mercado." },
    { side: "Integrar bem-estar ao currículo", argument: "As meta-análises de SEL (Durlak et al., 2011; Cipriano et al., 2023) mostram ganho acadêmico médio, não perda. Não é 'ou/ou' — é 'e/e'. Saúde mental é pré-condição para aprendizado." },
  ], synthesis: "A evidência converge: programas socioemocionais bem implementados estão associados a ganho acadêmico (Durlak: +11 pontos percentis). O falso dilema 'felicidade vs. conteúdo' ignora que cérebros ansiosos aprendem menos. A integração transversal não reduz tempo acadêmico — transforma sua qualidade." },
  { id: "d4-2", moduleId: "m4-2", topic: "Competências socioemocionais: mensuráveis ou subjetivas demais?", context: "Gestores educacionais questionam se é possível medir e avaliar competências socioemocionais com rigor.", positions: [
    { side: "Mensuráveis", argument: "CASEL desenvolveu ferramentas validadas. SENNA (IAS/OCDE) mede 5 macro-competências com confiabilidade. Se não medimos, não melhoramos." },
    { side: "Subjetivas demais", argument: "Reduzir empatia ou autoconhecimento a números é reducionista. Avaliações podem gerar 'performance de socio-emocional' sem mudança real. Risco de gamificar autenticidade." },
  ], synthesis: "Medição é necessária para accountability, mas deve ser formativa (não punitiva), contextualizada e combinada com observação qualitativa. O instrumento SENNA (Instituto Ayrton Senna/OCDE) demonstra que é possível medir com rigor E sensibilidade." },
  { id: "d4-3", moduleId: "m4-3", topic: "Mindfulness na escola: ciência ou pseudociência?", context: "Pais questionam a base científica do mindfulness escolar e temem viés religioso.", positions: [
    { side: "Ciência sólida", argument: "Meta-análise de Zenner (2014): 24 estudos controlados com efeitos positivos, sobretudo em cognição. Tang et al. (2010) relataram mudanças na substância branca após 11 horas de treino. O programa .b (Mindfulness in Schools Project, UK) foi desenvolvido com pesquisadores." },
    { side: "Cautela necessária", argument: "Van Dam et al. (2018) alertam para 'hype do mindfulness': nem todo programa é baseado em evidências. Alguns são comerciais sem validação. Rigor na implementação é essencial." },
  ], synthesis: "Há resultados positivos em estudos menores (Zenner, 2014; MindUP), mas o maior ensaio escolar, MYRIAD (Kuyken et al., 2022; 84 escolas, 8.376 alunos), não encontrou vantagem do mindfulness universal sobre a prática usual, e ensaios com adultos não acharam mudanças estruturais no cérebro após 8 semanas (Kral, Davidson et al., 2022). O caminho é usar programas avaliados, treinar bem os professores e manter expectativas realistas." },
  { id: "d4-4", moduleId: "m4-4", topic: "Forças de caráter: universais ou culturalmente construídas?", context: "A classificação VIA foi criada com base em pesquisa ocidental. É realmente universal?", positions: [
    { side: "Universais", argument: "Dahlsgaard, Peterson & Seligman (2005) encontraram as 6 virtudes em oito grandes tradições filosóficas e religiosas. McGrath (2015) observou perfis de forças semelhantes entre respondentes de 75 países." },
    { side: "Culturalmente enviesadas", argument: "McGrath (2015) mostra que a PRIORIZAÇÃO de forças varia entre culturas. 'Humildade' é mais valorizada na Ásia; 'autenticidade' no Ocidente. Classificação pode reforçar valores ocidentais." },
  ], synthesis: "As 6 virtudes são provavelmente universais (convergência transcultural), mas a priorização e expressão das 24 forças é culturalmente mediada. A aplicação educacional deve respeitar o contexto cultural local e evitar hierarquizar forças." },
  { id: "d4-5", moduleId: "m4-5", topic: "Growth mindset: solução ou sobrecarga para alunos em desvantagem?", context: "Críticos argumentam que dizer 'você pode crescer com esforço' ignora desigualdades estruturais.", positions: [
    { side: "Solução democrática", argument: "Yeager et al. (2019): growth mindset é MAIS eficaz para alunos de baixa performance. Uma intervenção barata (menos de 1 hora, online), de efeito pequeno, mas que pode ajudar a reduzir desigualdades." },
    { side: "Sobrecarga individualista", argument: "Dizer a uma criança em situação de vulnerabilidade que 'basta se esforçar' pode ser cruel. Desigualdade estrutural (fome, violência, falta de recursos) não se resolve com mindset individual." },
  ], synthesis: "Dweck (2015) concorda: growth mindset não é 'pensamento positivo mágico'. É uma ferramenta DENTRO de um sistema que deve garantir condições mínimas. A intervenção é mais eficaz quando combinada com suporte estrutural (alimentação, segurança, recursos)." },
];

export const axis4Poems: Poem[] = [
  { moduleId: "m4-1", title: "Escola Viva", author: "Comitê Pedagógico IBC", verses: ["Seligman sonhou uma escola diferente:", "Onde a alma aprendesse igualmente.", "Ciência e letra ganham mais firmeza", "Quando o coração aprende com clareza.", "", "Não é trocar conteúdo por sorriso —", "É somar à equação o que é preciso:", "Bem-estar não é luxo, é fundamento", "Para todo verdadeiro aprendimento."], reflection: "Como seria sua escola ideal se bem-estar fosse tratado com o mesmo rigor que matemática?", concept: "Educação Positiva (GGS & Seligman)" },
  { moduleId: "m4-2", title: "Cinco Raízes", author: "Comitê Pedagógico IBC", verses: ["CASEL plantou cinco raízes no chão:", "Conhecer-se, gerir-se, ter compaixão,", "Relacionar-se com arte e decisão —", "Durlak provou: é a melhor educação.", "", "Duzentos e setenta mil vozes", "Confirmaram, em estudos tenazes:", "Socioemocional não é firula ou extra —", "É o alicerce que faz a escola acertar."], reflection: "Qual das 5 competências CASEL você sente que mais precisa desenvolver em si mesmo?", concept: "Framework CASEL (Durlak et al., 2011)" },
  { moduleId: "m4-3", title: "Três Minutos de Silêncio", author: "Comitê Pedagógico IBC", verses: ["No início da aula, um convite sutil:", "Três minutos de silêncio, atenção gentil.", "A amígdala se acalma, o córtex desperta —", "A mente se abre como uma porta aberta.", "", "Não é religião, não é magia —", "É neurociência, é pedagogia.", "MindUP provou: quinze por cento a mais", "Em contas e letras quando a alma tem paz."], reflection: "Experimente 3 minutos de respiração consciente agora. O que mudou na sua atenção?", concept: "Mindfulness Educacional (Schonert-Reichl, 2015)" },
  { moduleId: "m4-4", title: "Vinte e Quatro Diamantes", author: "Comitê Pedagógico IBC", verses: ["Dentro de cada aluno, sem exceção,", "Vinte e quatro diamantes — a coleção", "De forças que Peterson catalogou:", "Do humor à bravura, o que a alma guardou.", "", "Quando um menino diz 'nada tenho de bom',", "O VIA revela um tesouro sem tom:", "Gentileza escondida, criatividade em flor —", "Todo ser humano é um brilho de valor."], reflection: "Você conhece suas forças de assinatura (top-5)? Se não, faça o VIA Survey gratuito em viacharacter.org.", concept: "Forças de Caráter VIA (Peterson & Seligman, 2004)" },
  { moduleId: "m4-5", title: "Ainda Não", author: "Comitê Pedagógico IBC", verses: ["Dweck ensinou a palavra mais poderosa:", "'Ainda não' — a semente preciosa", "Que transforma 'não consigo' em 'estou crescendo',", "'Não sei' em 'estou aprendendo'.", "", "Em menos de uma hora, um estudo mostrou", "Que a nota de quem mais lutava avançou:", "Neuroplasticidade é o nome do segredo —", "Nenhum talento nasce pronto, sem enredo."], reflection: "Identifique algo que você 'ainda não' sabe fazer. Como muda sua percepção ao adicionar o 'ainda não'?", concept: "Growth Mindset (Dweck, 2006)" },
];

export const axis4Videos: Video[] = [
  { moduleId: "m4-1", title: "The New Era of Positive Psychology", speaker: "Martin Seligman", platform: "TED", duration: "24 min", url: "https://www.ted.com/talks/martin_seligman_the_new_era_of_positive_psychology", topic: "Psicologia Positiva e Educação", relevance: "Seligman apresenta a visão de integrar bem-estar ao currículo escolar" },
  { moduleId: "m4-2", title: "Why Social-Emotional Learning Matters", speaker: "Committee for Children", platform: "YouTube", duration: "10 min", url: "https://www.youtube.com/watch?v=ikehX9o1JbI", topic: "Competências socioemocionais", relevance: "Vídeo da organização Committee for Children sobre por que o SEL importa para o desempenho acadêmico e social" },
  { moduleId: "m4-3", title: "Just Breathe", speaker: "Julie Bayer Salzman", platform: "YouTube", duration: "4 min", url: "https://www.youtube.com/watch?v=RVA2N6tX2cg", topic: "Mindfulness para crianças", relevance: "Crianças explicam como mindfulness ajuda a regular emoções — aplicação prática" },
  { moduleId: "m4-4", title: "The Power of Vulnerability", speaker: "Brené Brown", platform: "TED", duration: "20 min", url: "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability", topic: "Vulnerabilidade e forças de caráter", relevance: "Brown conecta coragem, vulnerabilidade e autenticidade — pilares do VIA" },
  { moduleId: "m4-5", title: "The Power of Believing That You Can Improve", speaker: "Carol Dweck", platform: "TED", duration: "10 min", url: "https://www.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve", topic: "Growth Mindset", relevance: "Dweck apresenta 'o poder do ainda não' para transformar aprendizado" },
];

export const axis4Evidences: Evidence[] = [
  { moduleId: "m4-1", title: "SEL e desempenho acadêmico", stat: "+11 percentis", source: "Durlak et al. (2011)", institution: "Loyola University Chicago (Child Development)", detail: "Meta-análise de 213 programas escolares: ganho médio de 11 pontos percentis em desempenho acadêmico.", category: "Educação" },
  { moduleId: "m4-1", title: "Retorno da educação na primeira infância", stat: "7-10%/ano", source: "Heckman et al. (2010)", institution: "University of Chicago (Journal of Public Economics)", detail: "Retorno social anual estimado de 7–10% para o programa Perry Preschool.", category: "Economia" },
  { moduleId: "m4-2", title: "Meta-análise SEL", stat: "+11 pts", source: "Durlak et al. (2011)", institution: "Loyola University", detail: "Cerca de 270.000 alunos: programas SEL melhoram desempenho acadêmico em 11 pontos percentis.", category: "Educação" },
  { moduleId: "m4-2", title: "Redução de problemas de conduta", stat: "ES ≈ 0,22", source: "Durlak et al. (2011)", institution: "Loyola University", detail: "Programas SEL reduziram problemas de conduta (efeito ≈ 0,22) e sofrimento emocional (efeito ≈ 0,24).", category: "Comportamento" },
  { moduleId: "m4-3", title: "MindUP e matemática", stat: "+15%", source: "Schonert-Reichl et al. (2015)", institution: "UBC", detail: "Programa MindUP: +15% em matemática e +24% em comportamento pró-social após 12 semanas.", category: "Mindfulness" },
  { moduleId: "m4-3", title: "MYRIAD: mindfulness escolar em larga escala", stat: "84 escolas · sem superioridade", source: "Kuyken et al. (2022)", institution: "University of Oxford (Evidence-Based Mental Health)", detail: "Ensaio randomizado com 8.376 alunos: o treino universal de mindfulness não superou a prática socioemocional usual das escolas.", category: "Saúde Mental" },
  { moduleId: "m4-4", title: "Forças de caráter e satisfação", stat: "↑ satisfação", source: "Proctor et al. (2011)", institution: "Applied Psychology: Health and Well-Being", detail: "Participantes do Strengths Gym relataram maior satisfação de vida que o grupo de comparação.", category: "Forças" },
  { moduleId: "m4-4", title: "Forças de caráter em 75 países", stat: "75 países", source: "McGrath (2015)", institution: "VIA Institute (Journal of Positive Psychology)", detail: "Perfis de forças de caráter semelhantes entre respondentes de 75 países.", category: "Psicologia" },
  { moduleId: "m4-5", title: "Efeito médio das intervenções de mindset", stat: "d ≈ 0,08", source: "Sisk et al. (2018)", institution: "Psychological Science", detail: "Meta-análise: efeito médio muito pequeno sobre desempenho acadêmico, maior em alunos em desvantagem.", category: "Mindset" },
  { moduleId: "m4-5", title: "Maior estudo de growth mindset", stat: "12.000 alunos", source: "Yeager et al. (2019)", institution: "University of Texas at Austin", detail: "Ensaio nacional com cerca de 12.000 alunos: intervenção online de menos de 1 hora elevou em 0,10 ponto a média de notas dos alunos de menor desempenho.", category: "Mindset" },
];

export const axis4TrailSteps: TrailStep[] = [
  { id: "t4-1", moduleId: "m4-1", dimension: "M", title: "Minha Missão Educacional", description: "Seligman pergunta: qual é o PROPÓSITO da educação? Não apenas 'o que ensinar' mas 'para que ensinar'. Defina sua missão educacional pessoal.", action: "Escreva sua missão educacional", placeholder: "Acredito que a educação deve...\nMeu papel como educador/aprendiz é...\nO florescimento para mim significa..." },
  { id: "t4-2", moduleId: "m4-2", dimension: "R", title: "Prática CASEL: Roda de Sentimentos", description: "Conduza uma 'roda de sentimentos' com sua turma ou família: cada pessoa compartilha uma emoção e uma necessidade do momento.", action: "Registre a experiência", placeholder: "Participantes: [número]\nEmoções mais citadas: ...\nO que aprendi sobre escuta ativa: ..." },
  { id: "t4-3", moduleId: "m4-3", dimension: "V", title: "Minha Prática Mindful", description: "Pratique 3 minutos de atenção plena na respiração. Anote: O que notou? Onde estava sua mente? Como se sentiu depois?", action: "Registre sua prática", placeholder: "Antes: minha mente estava em...\nDurante: percebi que...\nDepois: me senti..." },
  { id: "t4-4", moduleId: "m4-4", dimension: "A", title: "Descobrindo Minhas Forças VIA", description: "Faça o VIA Survey gratuito (viacharacter.org). Identifique suas 5 forças de assinatura e como pode aplicá-las no aprendizado.", action: "Liste suas forças top-5", placeholder: "1. [Força]: como uso no aprendizado: ...\n2. [Força]: ...\n3. [Força]: ...\n4. [Força]: ...\n5. [Força]: ..." },
  { id: "t4-5", moduleId: "m4-5", dimension: "E", title: "Transformando 'Não Consigo' em 'Ainda Não'", description: "Dweck propõe substituir 'não consigo' por 'ainda não'. Identifique 3 áreas onde você pode aplicar growth mindset.", action: "Liste seus 'ainda não'", placeholder: "1. Ainda não sei [habilidade], mas vou aprender...\n2. Ainda não consigo [desafio], então vou praticar...\n3. Ainda não domino [área], minha estratégia será..." },
];

export const IFT_VALUES_AXIS4 = { chatbot_ia: 50, adaptive_quiz: 100, flashcards: 40, videolab: 80, evidence_explorer: 45, implementation_trail: 120, pedagogical_poetry: 90, decision_simulator: 110, codesign_studio: 150, debate_arena: 130 } as const;
export const TOTAL_IFT_PER_MODULE_AXIS4 = Object.values(IFT_VALUES_AXIS4).reduce((a, b) => a + b, 0);
export const TOTAL_IFT_AXIS4 = TOTAL_IFT_PER_MODULE_AXIS4 * axis4Modules.length;

export const getModuleQuiz = (moduleId: string) => axis4Quiz.filter(q => q.moduleId === moduleId);
export const getModuleFlashcards = (moduleId: string) => axis4Flashcards.filter(f => f.moduleId === moduleId);
export const getModuleScenarios = (moduleId: string) => axis4Scenarios.filter(s => s.moduleId === moduleId);
export const getModuleDebates = (moduleId: string) => axis4Debates.filter(d => d.moduleId === moduleId);
export const getModulePoems = (moduleId: string) => axis4Poems.filter(p => p.moduleId === moduleId);
export const getModuleVideos = (moduleId: string) => axis4Videos.filter(v => v.moduleId === moduleId);
export const getModuleEvidences = (moduleId: string) => axis4Evidences.filter(e => e.moduleId === moduleId);
export const getModuleTrailSteps = (moduleId: string) => axis4TrailSteps.filter(t => t.moduleId === moduleId);
