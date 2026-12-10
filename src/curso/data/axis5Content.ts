// Eixo 5: Felicidade como Direito Constitucional e Humano
// Referências revisadas em auditoria de fontes (dez/2026). Números sem fonte primária localizada foram retirados.
import type { ModuleContent, QuizQuestion, Flashcard, Scenario, Debate, Poem, Video, Evidence, TrailStep } from "./axis1Content.ts";

export const axis5Modules: ModuleContent[] = [
  { id: "m5-1", title: "Felicidade na Constituição: Marcos Globais", subtitle: "Da Declaração de Independência dos EUA ao Butão", icon: "📜",
    content: `O direito à busca da felicidade está inscrito em documentos fundacionais de diversas nações:

**Marcos históricos:**
• **1776** — Declaração de Independência dos EUA: "Life, Liberty, and the pursuit of Happiness" (Thomas Jefferson)
• **1789** — Declaração dos Direitos do Homem e do Cidadão (França): "felicidade de todos" como objetivo da sociedade
• **1947** — Constituição do Japão (Art. 13): "direito à busca da felicidade"
• **1972** — Butão: Felicidade Nacional Bruta como política oficial
• **2008** — Constituição do Equador: "Buen Vivir" (Sumak Kawsay) como direito e princípio organizador do Estado
• **2011** — Resolução 65/309 da ONU: "Felicidade: em direção a uma abordagem holística do desenvolvimento"
• **2012** — Primeiro World Happiness Report

**PEC da Felicidade no Brasil:**
O Senador Cristovam Buarque propôs a PEC da Felicidade (PEC 19/2010) para incluir "a busca da felicidade" entre os direitos sociais do Art. 6° da Constituição Federal. A proposta foi arquivada sem ser aprovada.

**Martha Nussbaum — Capabilities Approach:**
Nussbaum (2011) propôs 10 Capacidades Centrais que o Estado deve garantir para que cada pessoa possa florescer, incluindo: vida, saúde corporal, integridade, emoções, razão prática, afiliação, e controle sobre o ambiente.`, keyInsight: "O direito à felicidade não é utopia: está inscrito em constituições de múltiplas nações e na própria resolução da ONU de 2011.", scientist: "Martha Nussbaum", reference: "Nussbaum, M. (2011). Creating Capabilities. Harvard University Press." },
  { id: "m5-2", title: "Capabilities Approach: Nussbaum e Sen", subtitle: "10 capacidades para o florescimento humano", icon: "⚖️",
    content: `**Amartya Sen** (Nobel de Economia, 1998) e **Martha Nussbaum** (University of Chicago) desenvolveram a **Abordagem das Capacidades** — um framework filosófico para justiça social que transcende o utilitarismo.

**10 Capacidades Centrais (Nussbaum):**
1. **Vida** — Viver uma vida de duração normal
2. **Saúde Corporal** — Boa saúde, nutrição, abrigo
3. **Integridade Corporal** — Movimentar-se livremente, segurança
4. **Sentidos, Imaginação, Pensamento** — Educação, expressão artística
5. **Emoções** — Vínculos afetivos sem medo
6. **Razão Prática** — Concepção de bem e reflexão crítica
7. **Afiliação** — Interação social com dignidade
8. **Outras Espécies** — Relação com natureza e animais
9. **Jogo** — Lazer, diversão e recreação
10. **Controle sobre o Ambiente** — Participação política e propriedade

**Princípio central:**
O Estado deve garantir que CADA pessoa tenha o LIMIAR MÍNIMO de cada capacidade. Não basta média alta — ninguém pode ficar abaixo do limiar.

**PERMA+V e Capabilities:**
As capacidades de Nussbaum mapean diretamente para PERMA+V: Emoções→P, Jogo→E, Afiliação→R, Razão Prática→M, Controle→A, Saúde→V.`, keyInsight: "Nussbaum não pergunta 'as pessoas estão felizes?' mas 'as pessoas TÊM CAPACIDADE de florescer?' — a diferença é crucial para políticas públicas.", scientist: "Amartya Sen", reference: "Sen, A. (1999). Development as Freedom. Knopf." },
  { id: "m5-3", title: "Direitos Humanos e Bem-estar Subjetivo", subtitle: "A felicidade como indicador de direitos cumpridos", icon: "🌐",
    content: `A **Declaração Universal dos Direitos Humanos** (1948) não menciona "felicidade" diretamente, mas seus 30 artigos criam condições para o florescimento humano.

**Pesquisa empírica:**
• **Ott (2010)** — Em 127 países, a felicidade média associou-se fortemente à qualidade técnica de governo (r ≈ 0,75); a qualidade democrática também se associou (r ≈ 0,60), com peso maior nos países mais ricos
• **Helliwell (2024)** — Liberdade de escolha é um dos 6 fatores que explicam 75% da variação de felicidade entre nações

**Artigos da DUDH mais correlacionados com bem-estar:**
• Art. 3 (Vida, liberdade, segurança) → V + segurança
• Art. 18 (Liberdade de pensamento) → M + autonomia
• Art. 23 (Trabalho digno) → A + E
• Art. 24 (Lazer e descanso) → V + E
• Art. 25 (Padrão de vida adequado) → V + P
• Art. 26 (Educação) → E + M + A

**Implicação política:**
Se boa governança e felicidade andam juntas, promover direitos e instituições de qualidade tende também a promover bem-estar. As correlações não provam causa, mas apontam na mesma direção.`, keyInsight: "Ott (2010) mostrou que a qualidade de governo é um dos correlatos mais fortes da felicidade das nações: instituições que funcionam e direitos respeitados criam o chão para o bem-estar.", scientist: "Jan Ott", reference: "Ott, J.C. (2010). Good governance and happiness in nations: technical quality precedes democracy and quality beats size. Journal of Happiness Studies, 11(3), 353–368." },
  { id: "m5-4", title: "Políticas Públicas de Bem-estar", subtitle: "Do Butão à Nova Zelândia: modelos aplicados", icon: "🏛️",
    content: `Diversos países implementaram políticas públicas explicitamente orientadas por bem-estar:

**Modelos de referência:**

🇧🇹 **Butão — FNB (desde 1972):**
• 9 domínios, 33 indicadores, 124 variáveis
• GNH Policy Screening Tool: toda nova política é avaliada pelo impacto no FNB
• Pesquisa FNB 2015: 91,2% da população foi classificada como "feliz" em algum grau pelo próprio índice FNB (critério técnico do índice, não autodeclaração)

🇳🇿 **Nova Zelândia — Wellbeing Budget (2019):**
• Primeiro orçamento nacional guiado por 12 domínios de bem-estar
• Prioridades: saúde mental, pobreza infantil, violência doméstica, meio ambiente
• Alocou NZ$1.9 bilhão em saúde mental após análise de bem-estar

🇫🇮 **Finlândia — 1º lugar no WHR em edições seguidas desde 2018:**
• Educação gratuita e de alta qualidade
• Sistema de saúde universal
• Alta confiança nas instituições e entre pessoas
• "Society of trust" como base do bem-estar

🇦🇪 **Emirados Árabes — Ministério da Felicidade (2016):**
• Ministro de Estado para a Felicidade e o Bem-estar
• National Program for Happiness and Wellbeing
• Happiness meters em serviços públicos

**WEGo — Wellbeing Economy Governments:**
Aliança formada por Escócia, Nova Zelândia, Islândia, País de Gales e Finlândia para compartilhar práticas de governança orientada por bem-estar.`, keyInsight: "A Nova Zelândia alocou NZ$1,9 bilhão em saúde mental no Wellbeing Budget 2019, uma das prioridades definidas a partir de evidências sobre bem-estar, mostrando o poder de medir o que importa.", scientist: "Jacinda Ardern", reference: "New Zealand Treasury (2019). The Wellbeing Budget 2019." },
  { id: "m5-5", title: "Felicidade, Justiça Social e Equidade", subtitle: "Desigualdade como a maior barreira à felicidade coletiva", icon: "🤝",
    content: `**Richard Wilkinson & Kate Pickett** ("The Spirit Level", 2009) demonstraram com dados de 23 países que **desigualdade** — não pobreza absoluta — é a maior corrosora do bem-estar social.

**Evidências robustas:**
• Países mais desiguais têm: +5x mais homicídios, +6x mais encarceramento, +2x mais obesidade, +3x mais doenças mentais
• **Helliwell (2024):** desigualdade de felicidade (não apenas de renda) é o melhor preditor de insatisfação social
• **Wilkinson & Pickett (2009):** Japão e Escandinávia (baixa desigualdade) superam EUA e UK (alta desigualdade) em TODOS os indicadores sociais

**Desigualdade e PERMA+V:**
• P: desigualdade gera medo, inveja e desconfiança
• R: comunidades desiguais têm menor capital social
• M: percepção de injustiça corrói senso de propósito coletivo
• V: desigualdade correlaciona com pior saúde em TODAS as classes (sim, inclusive os ricos)

**Amartya Sen (1999):**
"Desenvolvimento é liberdade." A verdadeira medida de progresso não é o PIB per capita, mas a expansão das liberdades reais que as pessoas desfrutam.

**Implicação para felicidade:**
Promover felicidade sem reduzir desigualdade é como "tratar sintomas ignorando a doença." Políticas de bem-estar devem ser integradas a políticas de equidade.`, keyInsight: "Wilkinson & Pickett provaram: desigualdade prejudica TODOS — inclusive os ricos. Em países mais igualitários, até os mais ricos vivem melhor.", scientist: "Richard Wilkinson", reference: "Wilkinson, R. & Pickett, K. (2009). The Spirit Level. Bloomsbury Press." },
];

export const axis5Quiz: QuizQuestion[] = [
  { id: "q5-1a", moduleId: "m5-1", question: "A Declaração de Independência dos EUA (1776) menciona o direito à busca de:", options: ["Propriedade", "Liberdade religiosa", "Felicidade", "Igualdade"], correct: 2, explanation: "Thomas Jefferson inscreveu 'Life, Liberty, and the pursuit of Happiness' como direitos inalienáveis.", difficulty: "basic", source: "Declaração de Independência dos EUA (1776)." },
  { id: "q5-1b", moduleId: "m5-1", question: "A Resolução 65/309 da ONU sobre felicidade foi aprovada em:", options: ["2005", "2008", "2011", "2015"], correct: 2, explanation: "Em 2011, a ONU adotou resolução reconhecendo felicidade como 'objetivo humano fundamental'.", difficulty: "intermediate", source: "UN Resolution 65/309 (2011)." },
  { id: "q5-1c", moduleId: "m5-1", question: "Martha Nussbaum propôs quantas Capacidades Centrais?", options: ["5", "8", "10", "12"], correct: 2, explanation: "Nussbaum (2011) definiu 10 Capacidades Centrais que o Estado deve garantir para florescimento.", difficulty: "basic", source: "Nussbaum, M. (2011). Creating Capabilities." },
  { id: "q5-1d", moduleId: "m5-1", question: "O conceito de 'Buen Vivir' está inscrito na Constituição de qual país?", options: ["Bolívia", "Equador", "Peru", "Colômbia"], correct: 1, explanation: "A Constituição do Equador (2008) inclui 'Sumak Kawsay' (Buen Vivir) como princípio organizador.", difficulty: "intermediate", source: "Constituição da República do Equador (2008)." },

  { id: "q5-2a", moduleId: "m5-2", question: "Amartya Sen recebeu o Nobel de Economia em que ano?", options: ["1990", "1994", "1998", "2002"], correct: 2, explanation: "Sen recebeu o Nobel em 1998 por suas contribuições à economia do bem-estar.", difficulty: "basic", source: "Nobel Prize (1998)." },
  { id: "q5-2b", moduleId: "m5-2", question: "Na Abordagem das Capacidades, o Estado deve garantir:", options: ["Felicidade média alta", "Limiar mínimo de CADA capacidade para CADA pessoa", "PIB per capita crescente", "Igualdade absoluta de renda"], correct: 1, explanation: "Nussbaum: o princípio é garantir que NINGUÉM fique abaixo do limiar mínimo de cada capacidade.", difficulty: "intermediate", source: "Nussbaum, M. (2011). Creating Capabilities." },
  { id: "q5-2c", moduleId: "m5-2", question: "Qual capacidade de Nussbaum corresponde a 'lazer e recreação'?", options: ["Integridade Corporal", "Jogo", "Afiliação", "Sentidos"], correct: 1, explanation: "A capacidade 'Jogo' inclui lazer, diversão e recreação como direito fundamental.", difficulty: "basic", source: "Nussbaum, M. (2011). Creating Capabilities." },
  { id: "q5-2d", moduleId: "m5-2", question: "Sen (1999) define desenvolvimento como:", options: ["Crescimento do PIB", "Industrialização", "Expansão das liberdades reais", "Redução da pobreza"], correct: 2, explanation: "'Development as Freedom' — desenvolvimento é a expansão das liberdades substantivas.", difficulty: "basic", source: "Sen, A. (1999). Development as Freedom." },

  { id: "q5-3a", moduleId: "m5-3", question: "Em 127 países, Ott (2010) encontrou que a felicidade média se associa mais fortemente a qual aspecto do governo?", options: ["Tamanho do governo", "Qualidade técnica do governo (eficácia, Estado de direito, controle da corrupção)", "Número de ministérios", "Gasto militar"], correct: 1, explanation: "A qualidade técnica de governo teve correlação de cerca de 0,75 com a felicidade média; a qualidade democrática também se associou, com peso maior nos países mais ricos. O subtítulo do artigo resume: qualidade vence tamanho.", difficulty: "intermediate", source: "Ott, J.C. (2010). Journal of Happiness Studies, 11(3), 353–368." },
  { id: "q5-3b", moduleId: "m5-3", question: "A Declaração Universal dos Direitos Humanos tem quantos artigos?", options: ["20", "25", "30", "35"], correct: 2, explanation: "A DUDH (1948) contém 30 artigos que estabelecem direitos fundamentais de toda pessoa.", difficulty: "basic", source: "ONU. DUDH (1948)." },
  { id: "q5-3c", moduleId: "m5-3", question: "Qual destes NÃO é um dos 6 fatores usados pelo World Happiness Report para explicar diferenças de felicidade entre países?", options: ["Liberdade de escolha", "Apoio social", "Percepção de corrupção", "Tamanho do território"], correct: 3, explanation: "Os 6 fatores são PIB per capita, apoio social, expectativa de vida saudável, liberdade de escolha, generosidade e percepção de corrupção.", difficulty: "advanced", source: "Helliwell, J.F. et al. (2024). World Happiness Report 2024." },
  { id: "q5-3d", moduleId: "m5-3", question: "Qual dos 6 fatores do WHR está relacionado a direitos políticos?", options: ["Generosidade", "Suporte social", "Liberdade de escolha", "PIB per capita"], correct: 2, explanation: "Liberdade de escolha (liberdade civil e política) é um dos 6 fatores que explicam felicidade entre nações.", difficulty: "basic", source: "Helliwell, J.F. (2024). World Happiness Report." },

  { id: "q5-4a", moduleId: "m5-4", question: "O FNB do Butão mede quantos domínios?", options: ["5", "7", "9", "12"], correct: 2, explanation: "O FNB mede 9 domínios: bem-estar psicológico, saúde, educação, governança, etc.", difficulty: "basic", source: "Centre for Bhutan & GNH Studies." },
  { id: "q5-4b", moduleId: "m5-4", question: "A Nova Zelândia alocou quanto em saúde mental no Wellbeing Budget?", options: ["NZ$500 milhões", "NZ$1 bilhão", "NZ$1.9 bilhão", "NZ$3 bilhões"], correct: 2, explanation: "O Wellbeing Budget 2019 alocou NZ$1.9 bilhão em saúde mental após análise de prioridades.", difficulty: "intermediate", source: "New Zealand Treasury (2019)." },
  { id: "q5-4c", moduleId: "m5-4", question: "Desde que edição do World Happiness Report a Finlândia ocupa o 1º lugar seguidamente?", options: ["2012", "2015", "2018", "2023"], correct: 2, explanation: "A Finlândia lidera o ranking em todas as edições desde 2018.", difficulty: "basic", source: "World Happiness Report (edições 2018 em diante)." },
  { id: "q5-4d", moduleId: "m5-4", question: "WEGo (Wellbeing Economy Governments) inclui quais países?", options: ["EUA, UK, Canadá", "Escócia, NZ, Islândia, País de Gales, Finlândia", "Butão, Índia, Nepal", "Dinamarca, Suécia, Noruega"], correct: 1, explanation: "WEGo: aliança de Escócia, Nova Zelândia, Islândia, País de Gales e Finlândia.", difficulty: "intermediate", source: "WEGo Alliance." },

  { id: "q5-5a", moduleId: "m5-5", question: "Wilkinson & Pickett (2009) demonstraram que o principal corrosor do bem-estar social é:", options: ["Pobreza absoluta", "Desigualdade", "Desemprego", "Criminalidade"], correct: 1, explanation: "The Spirit Level: desigualdade — não pobreza absoluta — é a maior corrosora do bem-estar.", difficulty: "basic", source: "Wilkinson, R. & Pickett, K. (2009). The Spirit Level." },
  { id: "q5-5b", moduleId: "m5-5", question: "Países mais desiguais têm quantas vezes mais homicídios?", options: ["2x", "3x", "5x", "8x"], correct: 2, explanation: "Wilkinson & Pickett: países mais desiguais têm 5x mais homicídios.", difficulty: "intermediate", source: "Wilkinson & Pickett (2009). The Spirit Level." },
  { id: "q5-5c", moduleId: "m5-5", question: "A desigualdade prejudica a saúde de:", options: ["Apenas os mais pobres", "A classe média", "Todas as classes, inclusive os ricos", "Apenas países em desenvolvimento"], correct: 2, explanation: "Dado surpreendente: em países mais desiguais, ATÉ OS RICOS têm piores indicadores de saúde.", difficulty: "advanced", source: "Wilkinson & Pickett (2009). The Spirit Level." },
  { id: "q5-5d", moduleId: "m5-5", question: "Helliwell (2024) mostrou que o melhor preditor de insatisfação social é:", options: ["Desigualdade de renda", "Desigualdade de felicidade", "Taxa de desemprego", "Taxa de criminalidade"], correct: 1, explanation: "Desigualdade de felicidade (não apenas de renda) é o melhor preditor de insatisfação social.", difficulty: "advanced", source: "Helliwell, J.F. (2024). World Happiness Report." },
];

export const axis5Flashcards: Flashcard[] = [
  { moduleId: "m5-1", front: "Pursuit of Happiness (1776)", back: "Thomas Jefferson inscreveu 'Life, Liberty, and the pursuit of Happiness' na Declaração de Independência dos EUA." },
  { moduleId: "m5-1", front: "Resolução ONU 65/309", back: "Resolução de 2011 reconhece felicidade como 'objetivo humano fundamental' e convida nações a medi-la." },
  { moduleId: "m5-1", front: "PEC da Felicidade (Brasil)", back: "PEC 19/2010, que propunha incluir a 'busca da felicidade' no Art. 6° da CF. Foi arquivada sem aprovação." },
  { moduleId: "m5-1", front: "Buen Vivir / Sumak Kawsay", back: "Conceito andino inscrito na Constituição do Equador (2008): harmonia com natureza e comunidade como direito." },
  { moduleId: "m5-2", front: "Capabilities Approach", back: "Sen & Nussbaum: o Estado deve garantir CAPACIDADES para florescer, não impor felicidade." },
  { moduleId: "m5-2", front: "10 Capacidades de Nussbaum", back: "Vida, Saúde, Integridade, Sentidos/Pensamento, Emoções, Razão Prática, Afiliação, Outras Espécies, Jogo, Controle." },
  { moduleId: "m5-2", front: "Development as Freedom (Sen)", back: "Sen (1999): desenvolvimento é expansão das liberdades substantivas, não crescimento do PIB." },
  { moduleId: "m5-2", front: "Limiar Mínimo", back: "Nussbaum: não basta média alta — CADA pessoa deve ter limiar mínimo de CADA capacidade." },
  { moduleId: "m5-3", front: "Boa governança e felicidade", back: "Ott (2010), 127 países: qualidade técnica de governo correlaciona cerca de 0,75 com a felicidade média." },
  { moduleId: "m5-3", front: "DUDH (1948)", back: "30 artigos da Declaração Universal dos Direitos Humanos criam condições para florescimento." },
  { moduleId: "m5-3", front: "Liberdade e Bem-estar", back: "Helliwell: liberdade de escolha é um dos 6 fatores que explicam 75% da variação de felicidade." },
  { moduleId: "m5-3", front: "Desenvolvimento como liberdade", back: "Amartya Sen (1999): o desenvolvimento deve ser medido pela expansão das liberdades reais das pessoas, não só pela renda." },
  { moduleId: "m5-4", front: "Wellbeing Budget (NZ)", back: "Nova Zelândia (2019): primeiro orçamento nacional guiado por bem-estar. NZ$1.9 bi em saúde mental." },
  { moduleId: "m5-4", front: "Finlândia #1 desde 2018", back: "Finlândia lidera o World Happiness Report em todas as edições desde 2018. Base: educação, saúde universal, confiança." },
  { moduleId: "m5-4", front: "WEGo Alliance", back: "Escócia, NZ, Islândia, País de Gales, Finlândia: aliança de governos orientados por bem-estar." },
  { moduleId: "m5-4", front: "GNH Policy Screening Tool", back: "No Butão, propostas de política pública passam por uma triagem de impacto no FNB antes de serem adotadas." },
  { moduleId: "m5-5", front: "The Spirit Level", back: "Wilkinson & Pickett (2009): desigualdade (não pobreza) é a maior corrosora do bem-estar social." },
  { moduleId: "m5-5", front: "Desigualdade afeta TODOS", back: "Em países mais desiguais, até os ricos têm piores indicadores de saúde (Wilkinson)." },
  { moduleId: "m5-5", front: "5x mais homicídios", back: "Países mais desiguais têm 5x mais homicídios que países igualitários (Spirit Level)." },
  { moduleId: "m5-5", front: "Desigualdade de felicidade", back: "Helliwell (2024): desigualdade de felicidade é melhor preditor de insatisfação social que desigualdade de renda." },
];

export const axis5Scenarios: Scenario[] = [
  { id: "s5-1", moduleId: "m5-1", title: "Assembleia Constituinte", context: "Você participa de uma assembleia constituinte. O debate é se 'felicidade' deve ser incluída como direito constitucional. Qual posição você defende?", options: [
    { text: "Incluir como direito fundamental, seguindo modelo do Butão e Equador", outcome: "Alinhado com tendência global! A resolução ONU 65/309 e constituições de Japão, Equador e Butão validam esta abordagem. Nussbaum argumenta que capacidades para florescer são direitos.", score: "P:8 E:7 R:7 M:9 A:7 V:7", perma: "Maximiza M (propósito coletivo) e todas as dimensões" },
    { text: "Não incluir — felicidade é subjetiva demais para ser direito", outcome: "Argumento válido sobre subjetividade, mas Nussbaum resolve isso: não é 'impor felicidade' mas garantir CAPACIDADES para que cada um busque sua forma de florescimento.", score: "P:4 E:4 R:4 M:5 A:5 V:4", perma: "Conservador — perde oportunidade de avanço em M e R" },
    { text: "Incluir como 'direito a condições de florescimento' (Capabilities)", outcome: "Solução sofisticada! Combina o espírito da felicidade como direito com a precisão filosófica de Nussbaum. Garante condições sem impor subjetividade.", score: "P:9 E:8 R:8 M:9 A:8 V:8", perma: "Equilíbrio ideal entre todas as dimensões PERMA+V" },
  ]},
  { id: "s5-2", moduleId: "m5-2", title: "Orçamento e Capacidades", context: "Você é consultor do governo. Análise de Capabilities revela que 30% da população está abaixo do limiar em 'Emoções' (capacidade de ter vínculos afetivos sem medo). Qual política priorizar?", options: [
    { text: "Investir em crescimento econômico para elevar renda", outcome: "Renda ajuda em capacidades materiais, mas 'Emoções' requer intervenções em saúde mental, segurança comunitária e programas de conexão social.", score: "P:4 E:4 R:3 M:4 A:5 V:4", perma: "Foco em A econômico, não resolve a capacidade 'Emoções'" },
    { text: "Programa nacional de saúde mental + centros comunitários + formação em competências socioemocionais", outcome: "Excelente! Aborda diretamente a capacidade 'Emoções' de Nussbaum. Combina tratamento (saúde mental), prevenção (comunidade) e educação (CASEL).", score: "P:9 E:7 R:9 M:8 A:7 V:8", perma: "Maximiza P e R, ativa todas as dimensões" },
    { text: "Campanha de comunicação 'Seja feliz'", outcome: "Superficial. Campanhas sem estrutura não mudam condições reais. Nussbaum: capacidades requerem recursos materiais e institucionais, não slogans.", score: "P:3 E:2 R:2 M:3 A:2 V:2", perma: "Ilusão de P sem substância em nenhuma dimensão" },
  ]},
  { id: "s5-3", moduleId: "m5-3", title: "Direitos Humanos e Dados de Felicidade", context: "Um país tem bons indicadores econômicos mas baixa felicidade. Investigação revela: liberdade de expressão e participação política são restringidas.", options: [
    { text: "Focar apenas em mais crescimento econômico", outcome: "PIB alto não compensa liberdades cerceadas. Ott (2010): qualidade de governo é um dos correlatos mais fortes da felicidade das nações.", score: "P:3 E:3 R:2 M:3 A:5 V:3", perma: "Ignora R e M, que requerem liberdade" },
    { text: "Pressionar por reformas de liberdade civil e participação política", outcome: "Alinhado com evidência! Ott (2010): a qualidade democrática associa-se à felicidade, sobretudo em países mais ricos. Sen: desenvolvimento é liberdade.", score: "P:8 E:7 R:8 M:9 A:7 V:7", perma: "Ativa M (participação), R (confiança) e P" },
    { text: "Implementar apenas programas de bem-estar sem mudanças políticas", outcome: "Programas de bem-estar em contextos autoritários são 'maquiagem'. Helliwell: confiança institucional requer liberdade e transparência.", score: "P:4 E:4 R:3 M:3 A:4 V:5", perma: "V pode melhorar mas R e M permanecem bloqueados" },
  ]},
  { id: "s5-4", moduleId: "m5-4", title: "Criando o Wellbeing Budget", context: "Seu país vai implementar um Wellbeing Budget inspirado na Nova Zelândia. Como definir as prioridades?", options: [
    { text: "Usar apenas PIB e indicadores econômicos tradicionais", outcome: "Contradiz o próprio conceito de Wellbeing Budget. O objetivo é ir ALÉM do PIB.", score: "P:2 E:2 R:2 M:2 A:4 V:2", perma: "Não ativa nenhuma dimensão PERMA+V adequadamente" },
    { text: "Consultar cidadãos sobre prioridades de bem-estar + medir com framework multidimensional (OCDE/FNB)", outcome: "Modelo NZ! Participação cidadã + dados multidimensionais revelam necessidades reais. A NZ colocou a saúde mental entre as prioridades do orçamento.", score: "P:8 E:8 R:9 M:9 A:8 V:8", perma: "R (participação) e M (propósito público) maximizados" },
    { text: "Copiar exatamente as prioridades da Nova Zelândia", outcome: "Cada país tem contexto único. O PROCESSO de consulta é tão importante quanto as prioridades resultantes.", score: "P:5 E:4 R:4 M:5 A:5 V:5", perma: "Razoável mas perde R (participação cidadã)" },
  ]},
  { id: "s5-5", moduleId: "m5-5", title: "Desigualdade e Felicidade Corporativa", context: "Uma empresa com alta desigualdade salarial (CEO ganha 300x o operário) implementa programa de felicidade. O que deve priorizar?", options: [
    { text: "Aulas de mindfulness e yoga para todos", outcome: "Programas de bem-estar em ambiente de alta desigualdade são percebidos como 'positividade tóxica'. Wilkinson: desigualdade corrói confiança.", score: "P:4 E:4 R:2 M:3 A:3 V:5", perma: "V parcial mas R destruído pela desigualdade percebida" },
    { text: "Reduzir desigualdade salarial + criar participação nos lucros + programas de bem-estar", outcome: "Abordagem sistêmica! Wilkinson & Pickett: reduzir desigualdade melhora saúde de TODOS, inclusive dos mais ricos. Programas de bem-estar são mais eficazes em ambientes mais igualitários.", score: "P:8 E:7 R:9 M:8 A:8 V:8", perma: "Maximiza R (equidade) e ativa todas as dimensões" },
    { text: "Aumentar salário mínimo sem mexer no topo", outcome: "Ajuda parcialmente, mas sem reduzir o gap, a percepção de injustiça persiste. A proporção importa tanto quanto o valor absoluto.", score: "P:5 E:5 R:5 M:5 A:5 V:6", perma: "Melhora V mas insuficiente para R e P" },
  ]},
];

export const axis5Debates: Debate[] = [
  { id: "d5-1", moduleId: "m5-1", topic: "Felicidade é direito ou responsabilidade individual?", context: "O debate sobre se o Estado deve garantir felicidade ou apenas não impedi-la.", positions: [
    { side: "Direito coletivo", argument: "Nussbaum: o Estado deve garantir CAPACIDADES para florescer. A ONU reconheceu felicidade como objetivo fundamental (2011). Não é impor felicidade — é remover barreiras." },
    { side: "Responsabilidade individual", argument: "O Estado deve garantir liberdades e direitos básicos, mas felicidade é escolha pessoal. Paternalismo estatal é perigoso: quem define o que é 'feliz'?" },
  ], synthesis: "A síntese está na Abordagem das Capacidades (Sen/Nussbaum): o Estado garante condições (educação, saúde, liberdade, segurança) para que cada pessoa ESCOLHA sua forma de florescer. Não é impor felicidade — é democratizar as condições para buscá-la." },
  { id: "d5-2", moduleId: "m5-2", topic: "Capacidades universais ou culturalmente relativas?", context: "As 10 Capacidades de Nussbaum são válidas para todas as culturas?", positions: [
    { side: "Universais", argument: "Nussbaum: as 10 capacidades foram identificadas por convergência transcultural. Dignidade humana não é relativa. Negar capacidades em nome de 'cultura' é justificar opressão." },
    { side: "Relativas", argument: "Imposição de valores ocidentais como 'universais' é neocolonialismo intelectual. Cada cultura tem sua concepção de boa vida. 'Jogo' e 'recreação' podem ser conceitos ocidentais." },
  ], synthesis: "Nussbaum defende 'universalismo sensível': as capacidades são universais, mas sua IMPLEMENTAÇÃO deve ser contextualizada culturalmente. O limiar mínimo é inegociável (dignidade); acima dele, há espaço para diversidade cultural." },
  { id: "d5-3", moduleId: "m5-3", topic: "Medir felicidade: avanço ou armadilha?", context: "Governos que medem felicidade ganham ferramenta poderosa — mas também um instrumento de controle.", positions: [
    { side: "Avanço", argument: "O que não se mede, não se melhora. Helliwell: dados de felicidade revelam necessidades invisíveis ao PIB. A NZ priorizou saúde mental no Wellbeing Budget." },
    { side: "Armadilha", argument: "Davies ('The Happiness Industry', 2015): medir felicidade pode ser usado para controle social. Governos autoritários podem manipular dados. Reduzir felicidade a números é perder o essencial." },
  ], synthesis: "A medição é necessária para políticas baseadas em evidência, mas deve ser: (1) complementar a indicadores objetivos, (2) transparente metodologicamente, (3) usada para empoderar cidadãos, não controlá-los. O framework deve combinar dados quantitativos (WHR) com qualitativos (narrativas)." },
  { id: "d5-4", moduleId: "m5-4", topic: "FNB do Butão: modelo ou exceção?", context: "O Butão é frequentemente citado como modelo, mas também tem pobreza e problemas sociais.", positions: [
    { side: "Modelo inspirador", argument: "O FNB foi o primeiro índice a operacionalizar bem-estar como política de Estado. Inspirou a resolução ONU, o WHR e o WEGo. O GNH Screening Tool é inovação institucional genuína." },
    { side: "Exceção não replicável", argument: "Butão é monarquia, pequeno (800 mil habitantes), com crise de refugiados Lhotsampa. O FNB pode mascarar problemas reais. Países grandes e democráticos têm desafios diferentes." },
  ], synthesis: "O FNB do Butão é inspiração conceitual, não receita operacional. O valor está nos PRINCÍPIOS (medir o que importa, avaliar políticas por impacto no bem-estar) — não na replicação exata. Nova Zelândia e Finlândia demonstram que os princípios funcionam em democracias diversas." },
  { id: "d5-5", moduleId: "m5-5", topic: "Redistribuição radical ou crescimento inclusivo?", context: "Para reduzir desigualdade que corrói felicidade, qual estratégia é mais eficaz?", positions: [
    { side: "Redistribuição radical", argument: "Wilkinson: só redistribuição resolve. Taxação progressiva, renda básica universal e teto salarial são necessários. Crescimento inclusivo é oximoro no capitalismo atual." },
    { side: "Crescimento inclusivo", argument: "Redistribuir sem crescer reduz o bolo para todos. Educação de qualidade, empreendedorismo e mobilidade social criam igualdade de oportunidades sem desincentivo econômico." },
  ], synthesis: "A evidência sugere que AMBAS são necessárias: redistribuição reduz desigualdade presente (efeito imediato em bem-estar), enquanto investimento em educação e oportunidades cria mobilidade futura. O modelo nórdico combina alta taxação progressiva COM economia de mercado dinâmica." },
];

export const axis5Poems: Poem[] = [
  { moduleId: "m5-1", title: "A Constituição da Alma", author: "Comitê Pedagógico IBC", verses: ["Jefferson escreveu com pena de águia:", "A busca da felicidade não é mágoa,", "É direito inalienável, gravado em pedra,", "Que nem rei nem tirania pode impedir.", "", "Do Butão ao Equador, de Tóquio a Brasília,", "A felicidade sai da periferia", "E entra na Constituição como semente:", "Direito de florescer para toda gente."], reflection: "Se você pudesse acrescentar um artigo à Constituição sobre felicidade, o que ele diria?", concept: "Felicidade como Direito Constitucional" },
  { moduleId: "m5-2", title: "Dez Capacidades", author: "Comitê Pedagógico IBC", verses: ["Nussbaum não pergunta 'és feliz?'", "Pergunta 'podes ser?' — sutil matiz.", "Dez capacidades como dez portais:", "Vida, saúde, sentidos — e muito mais.", "", "O limiar que ninguém deve cruzar", "Para baixo — esse é o lugar", "Onde o Estado falha em sua missão:", "Garantir a cada alma sua porção."], reflection: "Qual das 10 Capacidades de Nussbaum está mais garantida na sua vida? E qual está mais vulnerável?", concept: "Capabilities Approach (Nussbaum, 2011)" },
  { moduleId: "m5-3", title: "Governo que Cuida", author: "Comitê Pedagógico IBC", verses: ["Ott mediu em cento e vinte e sete nações", "O laço entre governo e corações:", "Onde o Estado é justo e eficaz,", "A vida tende a ser mais feliz e em paz.", "", "Onde há liberdade, há riso.", "Onde há dignidade, há paraíso.", "A DUDH não fala em felicidade —", "Mas cria o chão para ela, com verdade."], reflection: "Como o cumprimento de direitos humanos no seu país impacta diretamente sua capacidade de florescer?", concept: "Direitos Humanos e Felicidade (Ott, 2010)" },
  { moduleId: "m5-4", title: "Orçamento do Coração", author: "Comitê Pedagógico IBC", verses: ["Em Wellington, uma primeira-ministra ousada", "Perguntou: 'O que importa?' — e a resposta calada", "Não foi PIB, não foi taxa, não foi dado frio —", "Foi saúde da mente, contra o vazio.", "", "Um bilhão e novecentos, investidos", "Na alma de um povo comovido.", "O Wellbeing Budget provou ao mundo:", "O orçamento que cura é o mais profundo."], reflection: "Se seu município criasse um 'orçamento de bem-estar', qual seria a prioridade #1 para sua comunidade?", concept: "Wellbeing Budget (Nova Zelândia, 2019)" },
  { moduleId: "m5-5", title: "O Nível do Espírito", author: "Comitê Pedagógico IBC", verses: ["Wilkinson mediu o que ninguém queria ver:", "Não é a pobreza que faz sofrer —", "É a distância entre o chão e o teto,", "O abismo que faz do vizinho um inimigo secreto.", "", "Cinco vezes mais morte onde há mais fenda,", "Seis vezes mais prisão onde a conta assenda.", "Mas a cura é simples, embora radical:", "Igualdade faz bem — a todos, sem igual."], reflection: "Como a desigualdade no seu contexto afeta seu próprio bem-estar, mesmo que você não esteja na base da pirâmide?", concept: "The Spirit Level (Wilkinson & Pickett, 2009)" },
];

export const axis5Videos: Video[] = [
  { moduleId: "m5-1", title: "What Makes a Good Life?", speaker: "Robert Waldinger", platform: "TED", duration: "13 min", url: "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness", topic: "Relacionamentos e felicidade", relevance: "O diretor do Estudo de Harvard mostra que relacionamentos são o maior preditor de felicidade — base para direitos" },
  { moduleId: "m5-2", title: "Human Rights", speaker: "Martha Nussbaum", platform: "YouTube", duration: "20 min", url: "https://www.youtube.com/watch?v=Qk9UrGqYXiI", topic: "Capabilities Approach", relevance: "Nussbaum explica as 10 Capacidades Centrais como fundamento para justiça e florescimento" },
  { moduleId: "m5-3", title: "Does the World Need the UN Universal Declaration of Human Rights?", speaker: "Eleanor Roosevelt Institute", platform: "YouTube", duration: "10 min", url: "https://www.youtube.com/watch?v=5RR4VXNX3jA", topic: "DUDH e bem-estar", relevance: "Como os 30 artigos da DUDH criam condições estruturais para o florescimento humano" },
  { moduleId: "m5-4", title: "This country isn't just carbon neutral — it's carbon negative", speaker: "Tshering Tobgay", platform: "TED", duration: "19 min", url: "https://www.ted.com/talks/tshering_tobgay_this_country_isn_t_just_carbon_neutral_it_s_carbon_negative", topic: "FNB do Butão", relevance: "O ex-primeiro-ministro do Butão explica como o FNB guia políticas públicas reais" },
  { moduleId: "m5-5", title: "How Economic Inequality Harms Societies", speaker: "Richard Wilkinson", platform: "TED", duration: "17 min", url: "https://www.ted.com/talks/richard_wilkinson_how_economic_inequality_harms_societies", topic: "Desigualdade e bem-estar", relevance: "Wilkinson demonstra com dados que desigualdade prejudica TODOS, inclusive os mais ricos" },
];

export const axis5Evidences: Evidence[] = [
  { moduleId: "m5-1", title: "Felicidade na Constituição do Japão", stat: "Art. 13", source: "Constituição do Japão (1947)", institution: "Governo do Japão", detail: "O Art. 13 garante o direito à vida, à liberdade e à busca da felicidade, desde que não contrarie o bem-estar público.", category: "Jurídico" },
  { moduleId: "m5-1", title: "Resolução ONU sobre felicidade", stat: "2011", source: "UN Resolution 65/309", institution: "United Nations", detail: "Resolução reconhece felicidade como 'objetivo humano fundamental' e convida nações a medi-la.", category: "Política" },
  { moduleId: "m5-2", title: "10 Capacidades de Nussbaum", stat: "10", source: "Nussbaum (2011)", institution: "University of Chicago", detail: "10 Capacidades Centrais que o Estado deve garantir como limiar mínimo para florescimento.", category: "Filosofia" },
  { moduleId: "m5-2", title: "Development as Freedom", stat: "1998", source: "Amartya Sen", institution: "Harvard/Cambridge", detail: "Nobel de Economia por demonstrar que desenvolvimento é expansão de liberdades, não crescimento do PIB.", category: "Economia" },
  { moduleId: "m5-3", title: "Boa governança e felicidade", stat: "r≈0.75", source: "Ott (2010)", institution: "Erasmus University (Journal of Happiness Studies)", detail: "127 países: a qualidade técnica de governo correlaciona cerca de 0,75 com a felicidade média; a qualidade democrática também se associa.", category: "Política" },
  { moduleId: "m5-4", title: "Wellbeing Budget NZ", stat: "NZ$1.9B", source: "New Zealand Treasury (2019)", institution: "Government of New Zealand", detail: "Primeiro orçamento guiado por bem-estar alocou NZ$1.9 bilhão em saúde mental.", category: "Política" },
  { moduleId: "m5-4", title: "Finlândia #1 desde 2018", stat: "1º lugar", source: "World Happiness Report", institution: "Oxford Wellbeing Research Centre", detail: "A Finlândia lidera o ranking mundial de felicidade em todas as edições desde 2018.", category: "Ranking" },
  { moduleId: "m5-5", title: "Desigualdade e homicídios", stat: "5x", source: "Wilkinson & Pickett (2009)", institution: "University of York", detail: "Países mais desiguais têm 5x mais homicídios, 6x mais encarceramento.", category: "Sociologia" },
  { moduleId: "m5-5", title: "Desigualdade de felicidade", stat: "Melhor preditor", source: "Helliwell (2024)", institution: "University of British Columbia", detail: "Desigualdade de felicidade (não renda) é o melhor preditor de insatisfação social.", category: "Economia" },
];

export const axis5TrailSteps: TrailStep[] = [
  { id: "t5-1", moduleId: "m5-1", dimension: "M", title: "Meu Artigo Constitucional", description: "Se você pudesse escrever um artigo constitucional sobre felicidade, o que ele diria? Inspire-se em Nussbaum e nos modelos do Butão/Equador.", action: "Redija seu artigo", placeholder: "Art. __: Todo ser humano tem direito a...\nParágrafo único: O Estado garantirá..." },
  { id: "t5-2", moduleId: "m5-2", dimension: "R", title: "Auditoria de Capacidades Pessoais", description: "Avalie cada uma das 10 Capacidades de Nussbaum na sua vida (1-10). Identifique onde está abaixo do limiar.", action: "Avalie suas capacidades", placeholder: "Vida: [1-10]\nSaúde: [1-10]\nIntegridade: [1-10]\nSentidos/Pensamento: [1-10]\nEmoções: [1-10]\nRazão Prática: [1-10]\nAfiliação: [1-10]\nOutras Espécies: [1-10]\nJogo: [1-10]\nControle: [1-10]" },
  { id: "t5-3", moduleId: "m5-3", dimension: "P", title: "Mapa de Direitos e Felicidade", description: "Identifique 3 direitos humanos que, quando garantidos, mais contribuem para sua felicidade pessoal.", action: "Conecte direitos a felicidade", placeholder: "1. Direito a [Art. __]: impacta minha felicidade porque...\n2. Direito a [Art. __]: ...\n3. Direito a [Art. __]: ..." },
  { id: "t5-4", moduleId: "m5-4", dimension: "A", title: "Meu Wellbeing Budget Comunitário", description: "Imagine que você tem R$1 milhão para investir no bem-estar da sua comunidade. Como distribuiria, baseado no que aprendeu?", action: "Monte seu orçamento", placeholder: "Saúde mental: R$[valor] — porque...\nEspaços comunitários: R$[valor]\nEducação: R$[valor]\nMeio ambiente: R$[valor]\nOutro: R$[valor]" },
  { id: "t5-5", moduleId: "m5-5", dimension: "V", title: "Minha Contribuição para Equidade", description: "Wilkinson mostra que desigualdade afeta todos. Identifique 3 ações pessoais para contribuir com uma sociedade mais igualitária.", action: "Planeje suas ações de equidade", placeholder: "1. No trabalho: ...\n2. Na comunidade: ...\n3. No consumo: ..." },
];

export const IFT_VALUES_AXIS5 = { chatbot_ia: 50, adaptive_quiz: 100, flashcards: 40, videolab: 80, evidence_explorer: 45, implementation_trail: 120, pedagogical_poetry: 90, decision_simulator: 110, codesign_studio: 150, debate_arena: 130 } as const;
export const TOTAL_IFT_PER_MODULE_AXIS5 = Object.values(IFT_VALUES_AXIS5).reduce((a, b) => a + b, 0);
export const TOTAL_IFT_AXIS5 = TOTAL_IFT_PER_MODULE_AXIS5 * axis5Modules.length;

export const getModuleQuiz = (moduleId: string) => axis5Quiz.filter(q => q.moduleId === moduleId);
export const getModuleFlashcards = (moduleId: string) => axis5Flashcards.filter(f => f.moduleId === moduleId);
export const getModuleScenarios = (moduleId: string) => axis5Scenarios.filter(s => s.moduleId === moduleId);
export const getModuleDebates = (moduleId: string) => axis5Debates.filter(d => d.moduleId === moduleId);
export const getModulePoems = (moduleId: string) => axis5Poems.filter(p => p.moduleId === moduleId);
export const getModuleVideos = (moduleId: string) => axis5Videos.filter(v => v.moduleId === moduleId);
export const getModuleEvidences = (moduleId: string) => axis5Evidences.filter(e => e.moduleId === moduleId);
export const getModuleTrailSteps = (moduleId: string) => axis5TrailSteps.filter(t => t.moduleId === moduleId);
