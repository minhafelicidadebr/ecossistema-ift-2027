// Eixo 7: Relatório Mundial da Felicidade (Série Oficial 2012–2026)
// Referências revisadas em auditoria de fontes (dez/2026): 14 edições oficiais (2012–2026) + fontes complementares. Números sem fonte primária localizada foram retirados.

import type { ModuleContent, QuizQuestion, Flashcard, Scenario, Debate, Poem, Video, Evidence, TrailStep } from "./axis1Content.ts";

export const axis7Modules: ModuleContent[] = [
  {
    id: "m7-1",
    title: "O Estado Global da Felicidade (WHR 2012–2026)",
    subtitle: "14 edições oficiais, rankings, tendências e os 6 determinantes",
    icon: "🌐",
    content: `O **World Happiness Report** (WHR), publicado pelo Wellbeing Research Centre da Universidade de Oxford em parceria com Gallup e ONU SDSN, soma **14 edições oficiais (2012–2026, sem edição em 2014)** usando a **Escala de Cantril** (0–10).

**Destaques oficiais da série recente (WHR 2025 & 2026):**
• **Finlândia** mantém a liderança global pelo **9º ano consecutivo (2018–2026)**, consolidando o padrão nórdico de confiança social e suporte mútuo
• **Brasil** mostra recuperação histórica: após o pico em #16 (2015) e o vale pandêmico em #49 (2023), avançou para #44 (2024) e **#36 (2025)**
• **Marco de 2025 ("Caring and Sharing")**: benevolência, refeições compartilhadas, viver com outros, conexão juvenil, apoio mútuo, confiança social e eficácia de doações

Os **6 fatores estruturais** do WHR:
1. PIB per capita 2. Suporte social 3. Expectativa de vida saudável 4. Liberdade de escolha 5. Generosidade 6. Percepção de ausência de corrupção`,
    keyInsight: "Ao longo de 14 edições (2012–2026), o WHR confirma que confiança social, suporte mútuo e benevolência cotidiana explicam a estabilidade nórdica (Finlândia #1 há 9 anos) e a resiliência de países latino-americanos.",
    scientist: "John F. Helliwell, Richard Layard, Jeffrey D. Sachs, Jan-Emmanuel De Neve, Lara B. Aknin & Shun Wang",
    reference: "Helliwell, J.F., Layard, R., Sachs, J.D., De Neve, J.-E., Aknin, L.B. & Wang, S. (Eds.) (2012–2026). World Happiness Report (14 edições oficiais). Oxford: Wellbeing Research Centre."
  },
  {
    id: "m7-2",
    title: "Cuidado: O Pilar Invisível da Felicidade",
    subtitle: "Economia do cuidado e bem-estar coletivo",
    icon: "🤲",
    content: `O tema "Care" (Cuidado) do WHR 2025 destaca a **economia do cuidado** como infraestrutura invisível do bem-estar social.

**Nancy Folbre** (UMass Amherst) é referência na economia do cuidado. Estimativas reunidas pela ONU indicam que o trabalho doméstico e de cuidado não remunerado equivale a **10% a 39% do PIB** dos países, realizado predominantemente por mulheres (ONU, E/CN.6/2017/3).

Evidências sobre cuidado e felicidade:
• **Investimento em primeira infância** — programas de alta qualidade (ABC/CARE) retornaram cerca de US$ 7 por dólar investido, com retorno de cerca de 13% ao ano (García, Heckman et al., 2020, *Journal of Political Economy*)
• **Japão**: o conceito de "ikigai" (razão de ser) — em coorte japonesa, não ter ikigai associou-se a maior mortalidade (Sone et al., 2008, *Psychosomatic Medicine*)

O WHR 2025 argumenta que sociedades que valorizam e remuneram adequadamente o cuidado são sistematicamente mais felizes.`,
    keyInsight: "James Heckman (Nobel de Economia) e colegas estimaram que programas de alta qualidade na primeira infância retornam cerca de US$ 7 por dólar investido, um dos maiores retornos sociais documentados.",
    scientist: "Nancy Folbre & Equipe WHR 2025",
    reference: "Folbre, N. (2021). The Rise and Decline of Patriarchal Systems (Economia do Cuidado); Helliwell et al. (2025), WHR 2025, Cap. 2 (Caring and Sharing) & Cap. 3 (Sharing Meals)."
  },
  {
    id: "m7-3",
    title: "Partilha: Generosidade e Capital Social",
    subtitle: "Como dar e compartilhar amplifica o bem-estar",
    icon: "🎁",
    content: `O pilar "Share" (Partilha) do WHR 2025 evidencia que **generosidade é um dos 6 fatores-chave** da felicidade nacional, e seu impacto transcende a economia.

**Elizabeth Dunn** (UBC) demonstrou experimentalmente que gastar dinheiro com outros gera mais felicidade do que gastar consigo mesmo (Dunn, Aknin & Norton, 2008, *Science*), com resultados semelhantes em países tão diversos quanto Canadá e Uganda (Aknin et al., 2013).

Dados sobre generosidade e bem-estar:
• **Doar para outros** ativa o sistema de recompensa cerebral de forma mais intensa que receber (Harbaugh et al., 2007)
• **Voluntariado** reduz mortalidade em 22% (BMC Public Health, 2013)
• **World Giving Index 2024**: Indonésia lidera (cerca de 90% doaram dinheiro e 65% fizeram voluntariado no último ano)
• **Confiança na bondade alheia** — acreditar que uma carteira perdida seria devolvida associa-se fortemente à felicidade, e as pessoas tendem a subestimar quanta bondade existe (WHR 2025)

O **paradoxo da generosidade**: quanto mais se dá, mais se recebe em termos de bem-estar subjetivo.`,
    keyInsight: "No experimento de Dunn, Aknin & Norton (2008), quem gastou US$ 5 ou US$ 20 com outras pessoas ficou mais feliz ao fim do dia do que quem gastou consigo; o valor não fez diferença. Aknin et al. (2013) encontraram a associação entre gasto pró-social e felicidade em 136 países (dados correlacionais).",
    scientist: "Elizabeth Dunn",
    reference: "Dunn, E.W., Aknin, L.B. & Norton, M.I. (2014). Prosocial Spending and Happiness. Current Directions in Psychological Science, 23(1), 41-47."
  },
  {
    id: "m7-4",
    title: "Conexão: Laços Sociais como Vacina contra a Infelicidade",
    subtitle: "O estudo de Harvard e a solidão como epidemia",
    icon: "🔗",
    content: `O pilar "Connect" (Conexão) do WHR 2025 destaca a **epidemia de solidão** como ameaça central ao bem-estar global.

O **Harvard Study of Adult Development** — um dos estudos longitudinais mais longos já feitos (85+ anos, iniciado em 1938) — concluiu que **relacionamentos de qualidade estão entre os preditores mais consistentes de uma vida longa e feliz** (Waldinger & Schulz, 2023).

**Robert Waldinger** (Harvard), atual diretor do estudo, sintetiza:
• **Relacionamentos de qualidade** protegem contra declínio cognitivo, doenças cardíacas e depressão
• **Vínculos sociais fracos** associam-se a risco de mortalidade comparável ao do tabagismo; quem tinha relações sociais mais fortes teve cerca de 50% mais chance de sobrevivência (Holt-Lunstad, Smith & Layton, 2010, *PLoS Medicine*, 148 estudos)
• **US Surgeon General** (2023) declarou solidão como epidemia de saúde pública
• **Social Media paradox**: Twenge associa o uso intenso de redes sociais a mais solidão em adolescentes; a força e a direção causal do efeito seguem em debate (Orben & Przybylski, 2019)
• **3 tipos de conexão** que importam: íntima (parceiro), relacional (amigos), coletiva (comunidade)
• **Dunbar's Number**: humanos mantêm ~150 relações significativas — mas a qualidade importa mais que a quantidade

O WHR 2025 recomenda políticas públicas de "infraestrutura social" — espaços, programas e sistemas que facilitem conexão genuína.`,
    keyInsight: "O Harvard Study — 85 anos de dados — concluiu que a qualidade dos relacionamentos aos 50 anos prediz melhor a saúde aos 80 do que colesterol, genética ou QI.",
    scientist: "Robert Waldinger",
    reference: "Waldinger, R.J. & Schulz, M.S. (2023). The Good Life: Lessons from the World's Longest Scientific Study of Happiness. Simon & Schuster."
  },
  {
    id: "m7-5",
    title: "O Futuro da Felicidade: Políticas, IA e Bem-estar Global",
    subtitle: "Para onde vai a ciência do bem-estar no século XXI",
    icon: "🚀",
    content: `O WHR 2025 encerra com uma análise prospectiva sobre o futuro da medição e promoção do bem-estar global.

**Jan-Emmanuel De Neve** (Oxford) e **Jeffrey Sachs** (Columbia) propõem uma agenda para 2030:

Tendências emergentes:
• **Beyond GDP Movement**: países adotando indicadores de bem-estar complementares ao PIB (Nova Zelândia, Islândia, Escócia, Finlândia, País de Gales)
• **Well-being Budgets**: Nova Zelândia implementou orçamento baseado em bem-estar desde 2019
• **IA e Felicidade**: riscos (deepfakes, desemprego) e oportunidades (saúde mental digital, educação personalizada)
• **Climate Anxiety**: 75% dos jovens globais consideram o futuro "assustador" (Lancet Planetary Health, 2021)
• **Neurociência do Bem-estar**: Davidson (Wisconsin) demonstra que bem-estar é uma habilidade treinável
• **Desigualdade de Felicidade**: o WHR acompanha a distância entre os mais e os menos felizes dentro de cada país como indicador próprio

Recomendações do WHR 2025:
1. Adotar métricas de bem-estar em todas as decisões políticas
2. Investir em infraestrutura social (não apenas física)
3. Regulamentar impacto de tecnologia no bem-estar
4. Tratar saúde mental como prioridade de saúde pública
5. Educar para o bem-estar desde a primeira infância`,
    keyInsight: "Richard Davidson (Wisconsin) mostra que o bem-estar é uma habilidade emocional treinável — com a importante atualização PAA de Kral, Davidson et al. (2022, Science Advances) de que 8 semanas de MBSR melhoram regulação emocional e estresse percebido sem replicar aumento estrutural de massa cinzenta.",
    scientist: "Jan-Emmanuel De Neve & Jeffrey D. Sachs",
    reference: "Helliwell, Layard, Sachs, De Neve, Aknin & Wang (2025/2026). World Happiness Report & OECD Beyond GDP Framework; Kral, Davidson et al. (2022), Science Advances."
  }
];

export const axis7Quiz: QuizQuestion[] = [
  { id: "q7-1", moduleId: "m7-1", question: "Qual país lidera o ranking do World Happiness Report por 9 anos consecutivos (2018–2026)?", options: ["Dinamarca", "Noruega", "Finlândia", "Suíça"], correct: 2, explanation: "A Finlândia mantém a liderança no World Happiness Report desde 2018 (9º ano consecutivo no WHR 2026), impulsionada por confiança social e suporte mútuo.", difficulty: "basic", source: "WHR 2018–2026 (Oxford Wellbeing Research Centre)" },
  { id: "q7-2", moduleId: "m7-1", question: "Qual é o tema oficial do World Happiness Report 2025?", options: ["Wealth, Health, Education", "Caring and Sharing (Cuidado, Partilha e Conexão)", "Peace, Justice, Freedom", "Growth, Innovation, Progress"], correct: 1, explanation: "O tema oficial do WHR 2025 é 'Caring and Sharing' — investigando benevolência, refeições compartilhadas, confiança e vínculos sociais.", difficulty: "basic", source: "WHR 2025 (Oxford Wellbeing Research Centre)" },
  { id: "q7-3", moduleId: "m7-1", question: "A escala utilizada pelo WHR para medir bem-estar subjetivo é:", options: ["Escala de Likert", "Escala de Cantril", "Escala PERMA", "Escala de Diener (SWLS)"], correct: 1, explanation: "O WHR usa a Escala de Cantril (0-10) para medir avaliação de vida.", difficulty: "intermediate", source: "WHR 2025" },
  { id: "q7-4", moduleId: "m7-1", question: "Quantos fatores-chave o WHR utiliza para explicar variações de felicidade?", options: ["3", "5", "6", "8"], correct: 2, explanation: "O WHR usa 6 fatores: PIB per capita, suporte social, expectativa de vida, liberdade, generosidade e percepção de corrupção.", difficulty: "intermediate", source: "WHR 2025" },
  { id: "q7-5", moduleId: "m7-2", question: "Segundo estimativas reunidas pela ONU, o trabalho de cuidado não remunerado equivale a que percentual do PIB?", options: ["1-5%", "5-10%", "10-39%", "40-60%"], correct: 2, explanation: "Estimativas reunidas pela ONU indicam que o trabalho doméstico e de cuidado não remunerado equivale a 10–39% do PIB, conforme o país e o método.", difficulty: "advanced", source: "ONU, Comissão sobre a Situação da Mulher (2017). E/CN.6/2017/3." },
  { id: "q7-6", moduleId: "m7-2", question: "Qual o retorno estimado por García, Heckman et al. (2020) para programas de alta qualidade na primeira infância (ABC/CARE)?", options: ["US$ 1 por dólar", "US$ 3 por dólar", "Cerca de US$ 7 por dólar", "US$ 30 por dólar"], correct: 2, explanation: "Razão benefício-custo de cerca de 7,3 e retorno de cerca de 13% ao ano.", difficulty: "advanced", source: "García, J.L., Heckman, J.J. et al. (2020). Journal of Political Economy, 128(7)." },
  { id: "q7-7", moduleId: "m7-2", question: "Na coorte japonesa de Ohsaki (Sone et al., 2008), não ter 'ikigai' associou-se a:", options: ["Maior produtividade", "Maior mortalidade", "Menor renda apenas", "Nenhuma diferença"], correct: 1, explanation: "Participantes que relataram não ter ikigai (razão de ser) tiveram maior mortalidade por todas as causas no seguimento.", difficulty: "intermediate", source: "Sone, T. et al. (2008). Psychosomatic Medicine, 70(6)." },
  { id: "q7-8", moduleId: "m7-2", question: "Qual foi o tema central do World Happiness Report 2025?", options: ["Inteligência artificial", "Cuidado e partilha (Caring and Sharing)", "Mudança climática", "Mercado financeiro"], correct: 1, explanation: "O WHR 2025 tratou de benevolência, refeições compartilhadas, viver com outros e confiança na bondade alheia.", difficulty: "advanced", source: "Helliwell et al. (2025). World Happiness Report 2025." },
  { id: "q7-9", moduleId: "m7-3", question: "Quem demonstrou que gastar com outros gera mais felicidade que gastar consigo?", options: ["Daniel Kahneman", "Elizabeth Dunn", "Martin Seligman", "Ed Diener"], correct: 1, explanation: "Dunn, Aknin & Norton (2008, Science) mostraram o efeito em experimento; estudos posteriores encontraram resultados semelhantes em outros países.", difficulty: "basic", source: "Dunn, Aknin & Norton (2008). Science, 319(5870)." },
  { id: "q7-10", moduleId: "m7-3", question: "Voluntariado regular reduz mortalidade em:", options: ["5%", "12%", "22%", "35%"], correct: 2, explanation: "Meta-análise publicada em BMC Public Health (2013) encontrou redução de 22% na mortalidade.", difficulty: "intermediate", source: "BMC Public Health, 2013" },
  { id: "q7-11", moduleId: "m7-3", question: "Qual país lidera o World Giving Index 2024?", options: ["Estados Unidos", "Reino Unido", "Indonésia", "Myanmar"], correct: 2, explanation: "A Indonésia lidera o WGI 2024: cerca de 90% doaram dinheiro e 65% fizeram voluntariado no último ano.", difficulty: "intermediate", source: "World Giving Index, 2024" },
  { id: "q7-12", moduleId: "m7-3", question: "Segundo o WHR 2025, o que as pessoas tendem a fazer em relação à bondade alheia?", options: ["Superestimá-la", "Subestimá-la: carteiras perdidas são devolvidas mais do que se espera", "Estimá-la com precisão", "Ignorá-la por completo"], correct: 1, explanation: "As pessoas são mais pessimistas do que a realidade sobre a bondade dos outros, e acreditar nela associa-se a mais felicidade.", difficulty: "advanced", source: "Helliwell et al. (2025). World Happiness Report 2025, cap. 2." },
  { id: "q7-13", moduleId: "m7-4", question: "Há quanto tempo o Harvard Study of Adult Development está em andamento?", options: ["25 anos", "50 anos", "85+ anos", "100+ anos"], correct: 2, explanation: "O estudo de Harvard foi iniciado em 1938, com 85+ anos de dados longitudinais.", difficulty: "basic", source: "Waldinger, 2023" },
  { id: "q7-14", moduleId: "m7-4", question: "Na meta-análise de Holt-Lunstad, Smith & Layton (2010), o risco de mortalidade associado a vínculos sociais fracos foi comparado ao de:", options: ["Sedentarismo apenas", "Tabagismo", "Uso de celular", "Nenhum fator conhecido"], correct: 1, explanation: "Em 148 estudos, relações sociais mais fortes associaram-se a cerca de 50% mais chance de sobrevivência, efeito comparável ao de parar de fumar.", difficulty: "basic", source: "Holt-Lunstad, J., Smith, T.B. & Layton, J.B. (2010). PLoS Medicine, 7(7)." },
  { id: "q7-15", moduleId: "m7-4", question: "O 'Dunbar's Number' sugere que humanos mantêm aproximadamente quantas relações significativas?", options: ["50", "100", "150", "250"], correct: 2, explanation: "Robin Dunbar propôs que o limite cognitivo humano é de ~150 relações significativas.", difficulty: "intermediate", source: "Dunbar, 1992" },
  { id: "q7-16", moduleId: "m7-4", question: "Qual a principal conclusão do Harvard Study sobre felicidade?", options: ["Riqueza é o principal preditor", "Genética determina 50%", "Relacionamentos de qualidade estão entre os preditores mais consistentes", "Exercício físico é o único fator"], correct: 2, explanation: "O estudo concluiu que a qualidade dos relacionamentos é um dos preditores mais consistentes de uma vida longa e feliz.", difficulty: "basic", source: "Waldinger, 2023" },
  { id: "q7-17", moduleId: "m7-5", question: "Quais governos formam a aliança WEGo (Wellbeing Economy Governments)?", options: ["EUA, Reino Unido e Canadá", "Escócia, Nova Zelândia, Islândia, País de Gales e Finlândia", "Butão, Índia e Nepal", "Dinamarca, Suécia e Noruega"], correct: 1, explanation: "A WEGo reúne governos que compartilham práticas de política orientada por bem-estar.", difficulty: "intermediate", source: "Wellbeing Economy Alliance / WEGo." },
  { id: "q7-18", moduleId: "m7-5", question: "Desde quando a Nova Zelândia implementou orçamento baseado em bem-estar?", options: ["2015", "2017", "2019", "2022"], correct: 2, explanation: "A Nova Zelândia implementou o Well-being Budget em 2019 sob liderança de Jacinda Ardern.", difficulty: "intermediate", source: "NZ Treasury, 2019" },
  { id: "q7-19", moduleId: "m7-5", question: "Qual percentual de jovens globais considera o futuro 'assustador' (climate anxiety)?", options: ["25%", "45%", "60%", "75%"], correct: 3, explanation: "Estudo no Lancet Planetary Health (2021) encontrou que 75% dos jovens consideram o futuro 'assustador'.", difficulty: "advanced", source: "Lancet Planetary Health, 2021" },
  { id: "q7-20", moduleId: "m7-5", question: "O que o ECR rigoroso de Kral, Davidson et al. (2022, Science Advances) esclareceu sobre 8 semanas de mindfulness (MBSR)?", options: ["Mindfulness não tem efeito algum no bem-estar", "Melhora regulação emocional e estresse percebido, mas não replicou mudanças estruturais de massa cinzenta em 8 semanas", "Aumenta o QI em 20 pontos automaticamente", "Substitui tratamento médico em quadros graves"], correct: 1, explanation: "Atualização PAA essencial: Kral, Davidson et al. (2022) confirmaram benefícios funcionais/emocionais, mas não replicaram o antigo achado de aumento estrutural de massa cinzenta em 8 semanas.", difficulty: "advanced", source: "Kral, T.R.A., Davis, K., Korponay, C., ... & Davidson, R.J. (2022). Science Advances." }
];

export const axis7Flashcards: Flashcard[] = [
  { moduleId: "m7-1", front: "O que é a Escala de Cantril?", back: "Escala de 0-10 usada pelo WHR onde 0 = pior vida possível e 10 = melhor vida possível. Principal instrumento de medição do bem-estar subjetivo global." },
  { moduleId: "m7-1", front: "Quais são os 6 fatores-chave do WHR?", back: "1. PIB per capita 2. Suporte social 3. Expectativa de vida saudável 4. Liberdade de escolha 5. Generosidade 6. Percepção de corrupção" },
  { moduleId: "m7-1", front: "Qual o 'paradoxo latino-americano'?", back: "Países da América Latina reportam scores de felicidade altos apesar de indicadores econômicos modestos — sugerindo que capital social e cultural compensam limitações econômicas." },
  { moduleId: "m7-1", front: "O que é a 'youth crisis' no WHR 2025?", back: "Declínio significativo de bem-estar entre jovens (15-24 anos) em países de alta renda, possivelmente ligado a redes sociais e ansiedade climática." },
  { moduleId: "m7-2", front: "O que é economia do cuidado?", back: "Sistema de trabalho (remunerado e não remunerado) dedicado ao cuidado de pessoas — o trabalho não remunerado equivale a 10-39% do PIB (estimativas da ONU), realizado predominantemente por mulheres." },
  { moduleId: "m7-2", front: "Qual o ROI do investimento em primeira infância?", back: "Cerca de US$ 7 por dólar investido em programas de alta qualidade (García, Heckman et al., 2020) — um dos maiores retornos sociais documentados." },
  { moduleId: "m7-2", front: "O que é Ikigai?", back: "Conceito japonês de 'razão de ser'. Em coorte japonesa, não ter ikigai associou-se a maior mortalidade (Sone et al., 2008)." },
  { moduleId: "m7-2", front: "Quem faz o cuidado não remunerado?", back: "Predominantemente mulheres: a ONU estima que elas realizam a maior parte do trabalho doméstico e de cuidado não pago no mundo." },
  { moduleId: "m7-3", front: "O paradoxo da generosidade", back: "Quanto mais se dá, mais se recebe em bem-estar subjetivo — gastar US$ 5 ou US$ 20 com outras pessoas trouxe mais felicidade do que gastar consigo (Dunn, Aknin & Norton, 2008)." },
  { moduleId: "m7-3", front: "Voluntariado e mortalidade", back: "Voluntariado regular reduz mortalidade em 22% (BMC Public Health, 2013)." },
  { moduleId: "m7-3", front: "O que é reciprocidade generalizada?", back: "Disposição de ajudar estranhos. O WHR 2025 mostrou que acreditar na bondade alheia associa-se fortemente à felicidade." },
  { moduleId: "m7-3", front: "Generosidade ativa o quê no cérebro?", back: "Doar ativa o sistema de recompensa cerebral mais intensamente que receber (Harbaugh et al., 2007)." },
  { moduleId: "m7-4", front: "Principal conclusão do Harvard Study", back: "Relacionamentos de qualidade estão entre os preditores mais consistentes de vida longa e feliz (Waldinger & Schulz, 2023). Estudo com 85+ anos de dados." },
  { moduleId: "m7-4", front: "Isolamento social equivale a...", back: "Vínculos sociais fracos têm risco de mortalidade comparável ao do tabagismo (Holt-Lunstad et al., 2010). O US Surgeon General declarou a solidão uma epidemia." },
  { moduleId: "m7-4", front: "O que é Dunbar's Number?", back: "~150 — o limite cognitivo de relações significativas que humanos podem manter. Mas a qualidade importa mais que a quantidade." },
  { moduleId: "m7-4", front: "Social Media paradox", back: "Twenge associa uso intenso de redes sociais a mais solidão em adolescentes; o tamanho e a causalidade do efeito seguem em debate (Orben & Przybylski, 2019)." },
  { moduleId: "m7-5", front: "O que é o Beyond GDP Movement?", back: "Movimento de países que adotam indicadores de bem-estar complementares ao PIB, com destaque para Nova Zelândia, Islândia e Escócia." },
  { moduleId: "m7-5", front: "O que é o Well-being Budget?", back: "Orçamento público baseado em bem-estar implementado pela Nova Zelândia desde 2019 — prioriza investimentos pelo impacto no bem-estar, não apenas no PIB." },
  { moduleId: "m7-5", front: "Felicidade é treinável? (Nota PAA 2022)", back: "Sim, como habilidade de regulação emocional e bem-estar! Atualização PAA: Kral, Davidson et al. (2022, Science Advances) mostraram benefícios psicológicos em 8 semanas sem replicar aumento estrutural de massa cinzenta." },
  { moduleId: "m7-5", front: "Climate Anxiety entre jovens", back: "75% dos jovens globais consideram o futuro 'assustador' (Lancet Planetary Health, 2021) — nova variável no estudo da felicidade." }
];

export const axis7Scenarios: Scenario[] = [
  { id: "sc7-1", moduleId: "m7-1", title: "Assessor de política pública analisa ranking WHR", context: "Você é assessor do governo de um país que caiu 15 posições no WHR. O presidente quer subir no ranking rapidamente.", options: [
    { text: "Focar em crescimento do PIB per capita", outcome: "PIB é apenas 1 dos 6 fatores — e o de menor impacto marginal acima de US$ 15.000/capita", score: "+15 IFT", perma: "A" },
    { text: "Investir em suporte social, confiança institucional e combate à corrupção", outcome: "Abordagem baseada nos 3 fatores com maior peso no WHR — impacto em 2-5 anos", score: "+50 IFT", perma: "R+M" },
    { text: "Criar campanha de marketing sobre felicidade nacional", outcome: "Não muda indicadores reais — pode gerar cinismo se desconectada da realidade", score: "+5 IFT", perma: "P" },
    { text: "Copiar políticas nórdicas integralmente", outcome: "Contexto cultural é fundamental — transplante direto raramente funciona sem adaptação", score: "+20 IFT", perma: "M" }
  ]},
  { id: "sc7-2", moduleId: "m7-2", title: "Prefeita decide sobre investimento em cuidado", context: "Você é prefeita e tem orçamento para UM grande investimento: infraestrutura viária OU rede de creches de qualidade.", options: [
    { text: "Rede de creches de qualidade baseada na equação de Heckman", outcome: "Retorno estimado de cerca de US$ 7 por dólar em programas de alta qualidade (García, Heckman et al., 2020). Libera cuidadoras para o mercado de trabalho", score: "+50 IFT", perma: "R+M" },
    { text: "Infraestrutura viária para reduzir tempo de deslocamento", outcome: "Impacto real em qualidade de vida, mas ROI social menor que investimento em primeira infância", score: "+30 IFT", perma: "E" },
    { text: "Dividir o orçamento igualmente entre os dois", outcome: "Pragmático, mas nenhum dos dois projetos terá escala suficiente para impacto transformador", score: "+20 IFT", perma: "A" },
    { text: "Consultar a população em plebiscito", outcome: "Democrático, mas população pode não ter acesso às evidências sobre ROI diferencial", score: "+25 IFT", perma: "R" }
  ]},
  { id: "sc7-3", moduleId: "m7-3", title: "Fundação decide estratégia de generosidade", context: "Você dirige uma fundação filantrópica com US$ 10 milhões. Pesquisas mostram que doações diretas (cash transfers) são mais eficazes que programas tradicionais.", options: [
    { text: "Cash transfers diretos a famílias vulneráveis (modelo GiveDirectly)", outcome: "Evidência robusta de eficácia (RCTs de Banerjee/Duflo). Empoderamento + respeito à autonomia", score: "+50 IFT", perma: "M+A" },
    { text: "Construir escolas e hospitais", outcome: "Impacto visível mas custos administrativos altos — nem sempre alinhado com necessidades locais", score: "+25 IFT", perma: "A" },
    { text: "Criar programa de microcrédito", outcome: "Evidência mista — Banerjee & Duflo mostraram que impacto é menor que o esperado", score: "+20 IFT", perma: "A" },
    { text: "Investir em voluntariado corporativo", outcome: "Beneficia os voluntários (reduz mortalidade 22%), mas impacto nos beneficiários é menor", score: "+15 IFT", perma: "R" }
  ]},
  { id: "sc7-4", moduleId: "m7-4", title: "Combatendo a epidemia de solidão", context: "Você é secretário de saúde de uma cidade onde 40% dos adultos reportam solidão crônica. O US Surgeon General declarou isso como crise de saúde pública.", options: [
    { text: "Criar 'infraestrutura social': espaços comunitários, programas intergeracionais e grupos de interesse", outcome: "Abordagem sistêmica alinhada com recomendações do WHR 2025 — facilita conexão orgânica", score: "+50 IFT", perma: "R" },
    { text: "App de socialização municipal", outcome: "Pode ajudar, mas redes sociais digitais são parte do problema (paradoxo das mídias sociais)", score: "+15 IFT", perma: "R" },
    { text: "Campanha de conscientização sobre solidão", outcome: "Aumenta awareness mas sem estruturas de conexão real, não reduz solidão efetivamente", score: "+20 IFT", perma: "M" },
    { text: "Treinamento de profissionais de saúde para rastrear solidão", outcome: "Importante complemento — 'prescrição social' está crescendo no UK e Canadá", score: "+35 IFT", perma: "R+M" }
  ]},
  { id: "sc7-5", moduleId: "m7-5", title: "Implementando Well-being Budget", context: "Você é ministro das finanças e quer implementar orçamento baseado em bem-estar (modelo Nova Zelândia). O parlamento é cético.", options: [
    { text: "Propor piloto de 2 anos: bem-estar como métrica complementar (não substituta) ao PIB", outcome: "Abordagem incremental que reduz resistência — o modelo adotado pela maioria dos 15+ países que já o fazem", score: "+50 IFT", perma: "M+A" },
    { text: "Substituir PIB por indicador de bem-estar imediatamente", outcome: "Ambicioso demais — gera resistência técnica e política que pode inviabilizar a proposta", score: "+10 IFT", perma: "A" },
    { text: "Criar comissão de especialistas para estudo de 5 anos", outcome: "Prudente mas lento — pode perder janela política de oportunidade", score: "+25 IFT", perma: "M" },
    { text: "Adotar o modelo neozelandês sem adaptação", outcome: "Contextos culturais e institucionais diferentes exigem adaptação — transplante direto tem baixa eficácia", score: "+15 IFT", perma: "A" }
  ]}
];

export const axis7Debates: Debate[] = [
  { id: "db7-1", moduleId: "m7-1", topic: "O WHR é uma ferramenta confiável ou um exercício de marketing político?", context: "Críticos argumentam que o WHR simplifica a felicidade a uma escala de 0-10; defensores dizem que é o melhor instrumento disponível.", positions: [
    { side: "É confiável", argument: "A Escala de Cantril tem validade convergente com medidas objetivas (saúde, renda, expectativa de vida). Os 6 fatores explicam 75% da variação entre países." },
    { side: "É limitado", argument: "Uma única pergunta não captura a complexidade da experiência humana. Vieses culturais na auto-avaliação (latino-americanos tendem a reportar mais alto, asiáticos mais baixo)." }
  ], synthesis: "O WHR é a melhor ferramenta disponível para comparação global, mas deve ser complementado por medidas multidimensionais (PERMA, OECD Better Life Index) para capturar nuances culturais." },
  { id: "db7-2", moduleId: "m7-2", topic: "Cuidado não remunerado deveria ser contabilizado no PIB?", context: "Nancy Folbre argumenta que excluir o cuidado do PIB o invisibiliza; estimativas da ONU o colocam entre 10% e 39% do PIB.", positions: [
    { side: "Sim, deveria", argument: "Invisibilizar o cuidado perpetua desigualdade de gênero e subvaloriza a infraestrutura social que sustenta toda a economia produtiva." },
    { side: "Não, há outras formas melhores", argument: "Incluir no PIB é tecnicamente complexo e pode distorcer comparações internacionais. Melhor criar indicador separado (Conta Satélite de Cuidado)." }
  ], synthesis: "O consenso emergente é a criação de 'Contas Satélites de Cuidado' — complementares ao PIB — como já feito por Uruguai, México e Colômbia, que quantificam o valor sem distorcer o indicador principal." },
  { id: "db7-3", moduleId: "m7-3", topic: "A generosidade é genuinamente altruísta ou uma forma sofisticada de egoísmo?", context: "Neurociência mostra que doar ativa o sistema de recompensa cerebral — seria a generosidade apenas hedonismo sofisticado?", positions: [
    { side: "É altruísmo genuíno", argument: "Matthieu Ricard e Davidson demonstram que praticantes contemplados têm motivação genuinamente altruísta — não buscam recompensa pessoal." },
    { side: "É egoísmo sofisticado", argument: "Se doar ativa recompensa cerebral, a motivação última é o próprio prazer — o que torna o ato formalmente egoísta (paradoxo de Easterlin adaptado)." }
  ], synthesis: "A distinção entre altruísmo e egoísmo pode ser um falso dilema — o que importa é que generosidade cria loops positivos que beneficiam doador e receptor simultaneamente (Dunn, 2014)." },
  { id: "db7-4", moduleId: "m7-4", topic: "Redes sociais conectam ou isolam mais?", context: "Twenge mostra correlação entre uso de social media e solidão em jovens; outros argumentam que redes criam comunidades valiosas.", positions: [
    { side: "Isolam mais", argument: "Twenge associa o uso intenso de redes sociais a mais solidão em adolescentes. Conexões superficiais substituem relacionamentos profundos. Comparação social gera inveja e inadequação." },
    { side: "Conectam mais", argument: "Para minorias, pessoas com deficiência e comunidades geográficamente isoladas, redes sociais são a única forma de pertencimento e suporte social." }
  ], synthesis: "O impacto depende do tipo de uso: passivo (scrolling, comparação) correlaciona com piora; ativo (mensagens diretas, grupos de interesse) correlaciona com melhora — o design das plataformas importa (Verduyn et al., 2017)." },
  { id: "db7-5", moduleId: "m7-5", topic: "A felicidade deveria substituir o PIB como indicador principal de progresso?", context: "O Beyond GDP Movement ganha força, mas economistas tradicionais resistem.", positions: [
    { side: "Sim, deveria substituir", argument: "PIB mede volume econômico, não bem-estar. Pode crescer enquanto desigualdade, depressão e degradação ambiental pioram (Stiglitz-Sen-Fitoussi Report, 2009)." },
    { side: "Não, deveria complementar", argument: "PIB tem virtudes técnicas (objetividade, comparabilidade, alta frequência). Bem-estar subjetivo é vulnerável a vieses culturais e manipulação." }
  ], synthesis: "O consenso é complementaridade, não substituição — o modelo da OCDE (Better Life Index) combina 11 dimensões objetivas e subjetivas, preservando o PIB como indicador econômico enquanto adiciona dimensões de bem-estar." }
];

export const axis7Poems: Poem[] = [
  { moduleId: "m7-1", title: "O Mapa da Felicidade", author: "AlegrIA — Poesia Pedagógica", verses: ["De Cantril a Oxford, o mundo se mede,", "não só pelo que produz, mas pelo que sente.", "A Finlândia sorri — não porque tem mais,", "mas porque confia, cuida e é transparente.", "", "O mapa revela o que números escondem:", "que a riqueza sem laços é solidão dourada.", "Os países mais felizes são os que respondem:", "ao próximo com porta e mesa preparada."], reflection: "O World Happiness Report nos mostra que felicidade é um indicador de saúde social — e que os países mais felizes são os que investem em confiança e conexão.", concept: "WHR e Rankings Globais" },
  { moduleId: "m7-2", title: "Mãos que Cuidam", author: "AlegrIA — Poesia Pedagógica", verses: ["As mãos que cuidam não aparecem no PIB,", "mas sustentam o mundo que o mercado vende.", "Cada fralda trocada, cada abraço a medir", "o valor invisível que a economia não entende.", "", "Heckman provou: cada centavo investido", "em mãos que embalam retorna multiplicado.", "O cuidado não é custo — é semente de sentido,", "é a raiz do futuro mais bem cuidado."], reflection: "A economia do cuidado é o alicerce invisível de todas as outras economias — valorizá-la é valorizar a humanidade.", concept: "Economia do Cuidado" },
  { moduleId: "m7-3", title: "O Paradoxo de Dar", author: "AlegrIA — Poesia Pedagógica", verses: ["Cinco dólares gastos com alguém", "pesam mais que os em si despendidos.", "O paradoxo da mão que abre", "é que recebe mundos desconhecidos.", "", "Generosidade não é subtração —", "é uma multiplicação silenciosa.", "No ato de dar encontra-se a equação:", "menos no bolso, mais na vida venturosa."], reflection: "Dunn e colegas mostraram que gastar com os outros traz mais felicidade do que gastar consigo, e a associação aparece em 136 países.", concept: "Paradoxo da Generosidade" },
  { moduleId: "m7-4", title: "Oitenta e Cinco Primaveras", author: "AlegrIA — Poesia Pedagógica", verses: ["Oitenta e cinco anos — Harvard perguntou", "o que faz uma vida valer a pena.", "Não foi dinheiro, fama ou o que conquistou —", "foi quem esteve ao lado na cena.", "", "Waldinger sorriu ao revelar o segredo:", "não há atalho, pílula ou poção.", "A felicidade, sem mistério nem medo,", "mora na qualidade da conexão."], reflection: "Um dos estudos mais longos da história confirma o que poetas sempre souberam: somos felizes na medida em que amamos e somos amados.", concept: "Harvard Study e Conexão" },
  { moduleId: "m7-5", title: "Além do PIB", author: "AlegrIA — Poesia Pedagógica", verses: ["Além do PIB existe um mundo", "que não cabe em planilhas ou balanços.", "O progresso que importa é mais profundo:", "são laços reais, não apenas avanços.", "", "A ciência ensina com rigor e verdade:", "bem-estar se treina com método e ação.", "Quando um país mede sua humanidade,", "floresce o futuro em cada geração."], reflection: "O futuro da política pública é medir o que realmente importa — e investir no florescimento humano com a mesma seriedade que investimos em crescimento econômico.", concept: "Beyond GDP e Futuro" }
];

export const axis7Videos: Video[] = [
  { moduleId: "m7-1", title: "What makes a good life? Lessons from the longest study on happiness", speaker: "Robert Waldinger", platform: "TED", duration: "12:46", url: "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness", topic: "Harvard Study", relevance: "O diretor de um dos estudos mais longos sobre felicidade compartilha as descobertas" },
  { moduleId: "m7-2", title: "What baby boomers can learn from millennials at work — and vice versa", speaker: "Chip Conley", platform: "TED", duration: "11:18", url: "https://www.ted.com/talks/chip_conley_what_baby_boomers_can_learn_from_millennials_at_work_and_vice_versa", topic: "Cuidado intergeracional", relevance: "Como diferentes gerações podem cuidar umas das outras no trabalho" },
  { moduleId: "m7-3", title: "How to buy happiness", speaker: "Michael Norton", platform: "TED", duration: "11:28", url: "https://www.ted.com/talks/michael_norton_how_to_buy_happiness", topic: "Generosidade e felicidade", relevance: "Dados experimentais de Norton e Dunn sobre como gastar dinheiro com outros aumenta felicidade" },
  { moduleId: "m7-4", title: "Connected, but alone?", speaker: "Sherry Turkle", platform: "TED", duration: "19:48", url: "https://www.ted.com/talks/sherry_turkle_connected_but_alone", topic: "Solidão digital", relevance: "Como a tecnologia está mudando a qualidade das conexões humanas" },
  { moduleId: "m7-5", title: "The new urgency of climate change", speaker: "Al Gore", platform: "TED", duration: "28:58", url: "https://www.ted.com/talks/al_gore_the_new_urgency_of_climate_change", topic: "Ansiedade climática e futuro", relevance: "Como mudanças climáticas afetam o bem-estar global e exigem novas métricas de progresso" }
];

export const axis7Evidences: Evidence[] = [
  { moduleId: "m7-1", title: "Liderança Histórica da Finlândia", stat: "9 anos #1 (2018–2026)", source: "WHR 2012–2026", institution: "Oxford Wellbeing Research Centre", detail: "Finlândia lidera por 9 edições consecutivas (7,736 em 2025; mantida em #1 em 2026); Brasil sobe de #49 (2023) para #36 (2025).", category: "Rankings" },
  { moduleId: "m7-1", title: "Série Oficial WHR (14 Edições)", stat: "14 edições · 147 países", source: "WHR 2012–2026", institution: "Oxford / Gallup / UN SDSN", detail: "6 fatores estruturais explicam cerca de 75% da variação nacional de avaliação de vida ao longo da série.", category: "Tendências" },
  { moduleId: "m7-2", title: "Economia do Cuidado", stat: "10-39% do PIB", source: "ONU (E/CN.6/2017/3)", institution: "UN Women / Comissão sobre a Situação da Mulher", detail: "Valor estimado do trabalho de cuidado não remunerado", category: "Economia" },
  { moduleId: "m7-2", title: "Retorno da Primeira Infância", stat: "≈ US$ 7 por dólar", source: "García, Heckman et al., 2020", institution: "University of Chicago (Journal of Political Economy)", detail: "Razão benefício-custo de cerca de 7,3 nos programas ABC/CARE (retorno de cerca de 13% ao ano)", category: "ROI" },
  { moduleId: "m7-3", title: "Voluntariado e Mortalidade", stat: "-22%", source: "BMC Public Health, 2013", institution: "BMC", detail: "Redução de mortalidade com voluntariado regular", category: "Saúde" },
  { moduleId: "m7-3", title: "Gasto pró-social e felicidade", stat: "136 países", source: "Aknin et al., 2013", institution: "Journal of Personality and Social Psychology", detail: "Gastar com outros associa-se a mais felicidade em 136 países (correlacional), com experimentos no Canadá e em Uganda", category: "Capital Social" },
  { moduleId: "m7-4", title: "Vínculos sociais e sobrevivência", stat: "≈ +50% de sobrevivência", source: "Holt-Lunstad, Smith & Layton, 2010", institution: "Brigham Young University (PLoS Medicine)", detail: "Meta-análise de 148 estudos: relações sociais mais fortes associam-se a cerca de 50% mais chance de sobrevivência, efeito comparável ao do tabagismo", category: "Saúde Pública" },
  { moduleId: "m7-4", title: "Redes sociais e bem-estar adolescente", stat: "Associação pequena", source: "Orben & Przybylski, 2019", institution: "University of Oxford (Nature Human Behaviour)", detail: "Em grandes bases de dados, o uso de tecnologia digital explicou fração pequena da variação do bem-estar adolescente; a causalidade segue em debate", category: "Tecnologia" },
  { moduleId: "m7-5", title: "Beyond GDP", stat: "11 dimensões", source: "OECD Better Life Index", institution: "OCDE", detail: "Índice que combina dimensões objetivas e subjetivas de bem-estar, complementar ao PIB", category: "Políticas Públicas" },
  { moduleId: "m7-5", title: "Climate Anxiety", stat: "75% dos jovens", source: "Lancet Planetary Health, 2021", institution: "The Lancet", detail: "Jovens que consideram o futuro 'assustador'", category: "Saúde Mental" }
];

export const axis7TrailSteps: TrailStep[] = [
  { id: "t7-1", moduleId: "m7-1", dimension: "Rankings", title: "Análise Comparativa WHR", description: "Compare o ranking do seu país no WHR 2025 com os 6 fatores-chave", action: "Acesse worldhappiness.report e identifique os 2 fatores onde seu país mais pode melhorar", placeholder: "País: ... / Fatores a melhorar: ..." },
  { id: "t7-2", moduleId: "m7-2", dimension: "Cuidado", title: "Mapeamento de Cuidado", description: "Faça um inventário do trabalho de cuidado não remunerado na sua família/comunidade", action: "Registre durante 1 semana: quem cuida de quem, quantas horas, sem remuneração", placeholder: "Cuidador: ... / Horas/semana: ... / Valor estimado: ..." },
  { id: "t7-3", moduleId: "m7-3", dimension: "Generosidade", title: "Experimento de Generosidade", description: "Realize o experimento de Dunn: gaste uma quantia com outra pessoa e compare", action: "Dia 1: gaste R$ 20 consigo. Dia 2: gaste R$ 20 com outro. Registre felicidade (0-10)", placeholder: "Felicidade dia 1: ... / Felicidade dia 2: ..." },
  { id: "t7-4", moduleId: "m7-4", dimension: "Conexão", title: "Auditoria de Conexões", description: "Mapeie seus relacionamentos usando o modelo de Dunbar (círculos concêntricos)", action: "Desenhe: 5 íntimos → 15 próximos → 50 amigos → 150 conhecidos. Onde há lacunas?", placeholder: "Íntimos: ... / Próximos: ... / Lacuna principal: ..." },
  { id: "t7-5", moduleId: "m7-5", dimension: "Políticas Públicas", title: "Proposta Beyond GDP", description: "Elabore uma proposta de 3 indicadores de bem-estar para seu município", action: "Pesquise o OECD Better Life Index e selecione 3 dimensões relevantes", placeholder: "Indicador 1: ... / Indicador 2: ... / Indicador 3: ..." }
];

export const IFT_VALUES_AXIS7 = { quiz: 200, flashcards: 100, scenarios: 250, debates: 200, poems: 45, videos: 40, evidences: 30, trail: 50 };
export const TOTAL_IFT_PER_MODULE_AXIS7 = Object.values(IFT_VALUES_AXIS7).reduce((a, b) => a + b, 0);
export const TOTAL_IFT_AXIS7 = TOTAL_IFT_PER_MODULE_AXIS7 * axis7Modules.length;

export const getModuleQuiz = (moduleId: string) => axis7Quiz.filter(q => q.moduleId === moduleId);
export const getModuleFlashcards = (moduleId: string) => axis7Flashcards.filter(f => f.moduleId === moduleId);
export const getModuleScenarios = (moduleId: string) => axis7Scenarios.filter(s => s.moduleId === moduleId);
export const getModuleDebates = (moduleId: string) => axis7Debates.filter(d => d.moduleId === moduleId);
export const getModulePoems = (moduleId: string) => axis7Poems.filter(p => p.moduleId === moduleId);
export const getModuleVideos = (moduleId: string) => axis7Videos.filter(v => v.moduleId === moduleId);
export const getModuleEvidences = (moduleId: string) => axis7Evidences.filter(e => e.moduleId === moduleId);
export const getModuleTrailSteps = (moduleId: string) => axis7TrailSteps.filter(t => t.moduleId === moduleId);
