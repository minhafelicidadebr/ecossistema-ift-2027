export interface ScientificSourceLink {
  label: string;
  citation: string;
  url: string;
  type: "doi" | "article" | "video";
}

export interface ScientificDossier {
  articleId: string;
  summary30s: string;
  sampleAndMethod: string;
  youthHumorHook: string;
  paaIntegrityNote: string;
  sources: ScientificSourceLink[];
  alegriaDebriefPrompt: string;
}

export const SCIENTIFIC_DOSSIERS: Record<string, ScientificDossier> = {
  "cognitive-illusions-miswanting": {
    articleId: "cognitive-illusions-miswanting",
    summary30s:
      "Nossa intuição avalia conquistas por comparação relativa (pontos de referência) e superestima quanto bens ou status vão durar. Mesmo sabendo do viés, ele continua atuando — por isso mudar o ambiente e praticar hábitos vence apenas 'saber a teoria'.",
    sampleAndMethod:
      "Experimentos comportamentais clássicos de psicologia social (Medvec et al., 1995 com atletas olímpicos; Gilbert & Wilson, 2000 sobre previsão afetiva; currículo de Psicologia Positiva de Yale, Santos, 2018).",
    youthHumorHook:
      "Seu cérebro jura que aquela coisa nova vai resolver sua vida inteira — spoiler: em 14 dias ele já quer outra.",
    paaIntegrityNote:
      "Vieses perceptivos e cognitivos são tendências médias humanas, não defeitos pessoais. A prática repetida de rewirements reduz o impacto, sem torná-lo zero.",
    sources: [
      {
        label: "Artigo · Medalhistas Olímpicas & Pontos de Referência (JPSP, 1995)",
        citation: "Medvec, Madey & Gilovich (1995), Journal of Personality and Social Psychology, 69(4), 603–610.",
        url: "https://doi.org/10.1037/0022-3514.69.4.603",
        type: "doi",
      },
      {
        label: "Artigo · Miswanting & Previsão Afetiva (Gilbert & Wilson, 2000)",
        citation: "Gilbert, D. T., & Wilson, T. D. (2000). Miswanting: Some problems in the forecasting of future affective states.",
        url: "https://scholar.google.com/scholar?q=Gilbert+Wilson+2000+Miswanting",
        type: "article",
      },
    ],
    alegriaDebriefPrompt:
      "Acabei de testar o Museu de Ilusões (Ebbinghaus e Müller-Lyer). Como a Falácia G.I. Joe e os pontos de referência afetam minha comparação nas redes sociais?",
  },
  "happiness-formula-nuance": {
    articleId: "happiness-formula-nuance",
    summary30s:
      "A famosa divisão 50/40/10 (2005) abriu caminho para o estudo das ações intencionais, mas revisões de 2019–2021 provaram que genética, condições sociais e hábitos interagem dinamicamente — e que variedade de práticas (modelo HAP) é essencial para a mudança durar.",
    sampleAndMethod:
      "Revisão teórica de estudos com gêmeos e intervenções longitudinais (Lyubomirsky et al., 2005), reanálise metodológica crítica (Brown & Rohrer, 2020) e revisão oficial com modelos EAM/HAP/PAM (Sheldon & Lyubomirsky, 2021).",
    youthHumorHook:
      "A boa notícia: você tem margem real para melhorar seu dia. A notícia honesta: felicidade não é planilha fixa nem culpa individual.",
    paaIntegrityNote:
      "PAA v2.0: nunca apresentamos 50/40/10 como fórmula matemática rígida. Circunstâncias estruturais, saúde mental e rede de apoio têm peso real e legítimo.",
    sources: [
      {
        label: "Artigo Original · Modelo 50/40/10 (Lyubomirsky, Sheldon & Schkade, 2005)",
        citation: "Review of General Psychology, 9(2), 111–131.",
        url: "https://doi.org/10.1037/1089-2680.9.2.111",
        type: "doi",
      },
      {
        label: "Crítica Metodológica · Brown & Rohrer (2020)",
        citation: "Journal of Happiness Studies, 21, 1285–1301.",
        url: "https://doi.org/10.1007/s10902-019-00128-4",
        type: "doi",
      },
      {
        label: "Revisão Oficial · EAM / HAP / PAM (Sheldon & Lyubomirsky, 2021)",
        citation: "The Journal of Positive Psychology, 16(2), 145–154.",
        url: "https://doi.org/10.1080/17439760.2019.1689421",
        type: "doi",
      },
    ],
    alegriaDebriefPrompt:
      "Explorei o Observatório Holográfico da Fórmula da Felicidade (2005, 2019 e 2021+). Me explique na prática o modelo HAP e como usar variedade nos meus hábitos sem cair na adaptação hedônica.",
  },
  "hedonic-treadmill-savoring": {
    articleId: "hedonic-treadmill-savoring",
    summary30s:
      "O cérebro se acostuma rápido a objetos comprados (Adaptação Hedônica), mas experiências compartilhadas geram antecipação prazerosa, memórias identitárias e duram muito mais — sobretudo com Savoring 3×, variedade (Modelo HAP) e Reset de Contraste de 48h.",
    sampleAndMethod:
      "6 estudos revisados por pares: Adaptação Hedônica (Brickman & Campbell, 1971), Experiências vs. Bens (Van Boven & Gilovich, 2003), Savoring em 3 tempos (Bryant & Veroff, 2007), Modelo HAP (Sheldon & Lyubomirsky, 2012), Experimento do Chocolate / Pausa 48h (Quoidbach & Dunn, 2013) e Consumo Antecipatório (Kumar, Killingsworth & Gilovich, 2014).",
    youthHumorHook:
      "Celular novo vira 'só o celular' antes da segunda parcela; aquela viagem caótica com amigos vira lenda por 10 anos.",
    paaIntegrityNote:
      "A adaptação hedônica também é um mecanismo evolutivo protetor após perdas; o segredo é desacelerá-la nas coisas boas com Savoring, variedade e pausas conscientes.",
    sources: [
      {
        label: "Artigo · Waiting for Merlot: Antecipação de Experiências vs. Bens (Psych. Science, 2014)",
        citation: "Kumar, A., Killingsworth, M. A., & Gilovich, T. (2014). Psychological Science, 25(10), 1924–1931.",
        url: "https://doi.org/10.1177/0956797614546556",
        type: "doi",
      },
      {
        label: "Artigo · Give It Up: Experimento do Chocolate & Pausa de Contraste (SPPS, 2013)",
        citation: "Quoidbach, J., & Dunn, E. W. (2013). Social Psychological and Personality Science, 4(5), 563–568.",
        url: "https://doi.org/10.1177/1948550612473489",
        type: "doi",
      },
      {
        label: "Artigo · Modelo HAP: Prevenção da Adaptação Hedônica (PSPB, 2012)",
        citation: "Sheldon, K. M., & Lyubomirsky, S. (2012). Personality and Social Psychology Bulletin, 38(5), 670–680.",
        url: "https://doi.org/10.1177/0146167212436400",
        type: "doi",
      },
      {
        label: "Artigo · To Do or to Have? Experiências vs. Posses (JPSP, 2003)",
        citation: "Van Boven, L., & Gilovich, T. (2003). Journal of Personality and Social Psychology, 85(6), 1193–1202.",
        url: "https://doi.org/10.1037/0022-3514.85.6.1193",
        type: "doi",
      },
      {
        label: "Livro-Referência · Savoring: A New Model of Positive Experience (2007)",
        citation: "Bryant, F. B., & Veroff, J. (2007). Lawrence Erlbaum Associates / Routledge.",
        url: "https://doi.org/10.4324/9781315088426",
        type: "doi",
      },
    ],
    alegriaDebriefPrompt:
      "Acabei de jogar a Arena da Esteira Hedônica (4 duelos, 4 Power-Ups, Flashcards e Quiz). Me ajude a escolher um experimento de Reset de Contraste de 48h + Savoring para testar esta semana!",
  },
  "harvard-85-years-life-sim": {
    articleId: "harvard-85-years-life-sim",
    summary30s:
      "Ao acompanhar gerações desde 1938, o Estudo de Harvard comprovou que a qualidade dos relacionamentos confiáveis aos 50 anos prevê saúde física e lucidez aos 80 melhor que o colesterol — exigindo treino contínuo de Aptidão Social e reparo WISER.",
    sampleAndMethod:
      "Estudo longitudinal prospectivo de 85+ anos (Grant Study & Glueck Study + parceiras e 1.300+ descendentes, Harvard Medical School; Vaillant, 2012; Waldinger & Schulz, 2023), corroborado por meta-análises globais de Holt-Lunstad et al. (2010, 148 estudos / ~308 mil pessoas; 2015, 3,4 milhões de participantes).",
    youthHumorHook:
      "Aos 85 anos ninguém se orgulha de quantos likes ganhou no feed — o verdadeiro plano de saúde do cérebro são as pessoas com quem você realmente pode contar.",
    paaIntegrityNote:
      "A coorte original de 1938 começou exclusivamente masculina em Boston (Harvard + bairros vulneráveis do Glueck Study) e foi expandida para parceiras e novas gerações; as meta-análises globais confirmam os achados em populações diversas.",
    sources: [
      {
        label: "Meta-análise Global · Relacionamentos Sociais & Sobrevida +50% (PLOS Medicine, 2010)",
        citation: "Holt-Lunstad, J., Smith, T. B., & Layton, J. B. (2010). PLOS Medicine, 7(7), e1000316.",
        url: "https://doi.org/10.1371/journal.pmed.1000316",
        type: "doi",
      },
      {
        label: "Meta-análise Global · Solidão (+26%) e Isolamento (+29%) em 3,4M Pessoas (2015)",
        citation: "Holt-Lunstad, J., Smith, T. B., Baker, M., Harris, T., & Stephenson, D. (2015). Perspectives on Psychological Science, 10(2), 227–237.",
        url: "https://doi.org/10.1177/1745691614568352",
        type: "doi",
      },
      {
        label: "Portal Oficial · Harvard Study of Adult Development (The Good Life, 2023)",
        citation: "Waldinger, R., & Schulz, M. (2023). The Good Life · Harvard Medical School.",
        url: "https://www.adultdevelopmentstudy.org/",
        type: "article",
      },
      {
        label: "Obra Longitudinal · Triumphs of Experience (Vaillant, 2012)",
        citation: "Vaillant, G. E. (2012). Triumphs of Experience: The Men of the Harvard Grant Study. Harvard University Press.",
        url: "https://www.hup.harvard.edu/books/9780674503816",
        type: "article",
      },
    ],
    alegriaDebriefPrompt:
      "Joguei as Encruzilhadas da Vida (18→85 anos), a Matriz das 3h da Manhã e o Protocolo WISER no Lab de Harvard. Como treinar Aptidão Social na minha rotina de adolescente?",
  },
  "christakis-social-contagion": {
    articleId: "christakis-social-contagion",
    summary30s:
      "Estados emocionais viajam em ondas pelas redes humanas até 3 graus de separação: quando você cuida do seu bem-estar e trata bem quem está perto (amigo, merendeira, porteiro, família), o impacto alcança pessoas que você nem conhece.",
    sampleAndMethod:
      "Análise longitudinal de 20 anos (1983–2003) da rede social de 4.739 participantes do Framingham Heart Study (Fowler & Christakis, 2008, BMJ).",
    youthHumorHook:
      "Um 'obrigado, Dona Cida' ou um 'bom dia, Seu João' literalmente tem alcance de rede maior que muito post viral.",
    paaIntegrityNote:
      "Estudos observacionais em redes mostram associações robustas (+15% 1º grau, +10% 2º grau, +6% 3º grau), combinando contágio social real, homofilia e ambiente compartilhado.",
    sources: [
      {
        label: "Artigo Original · Dynamic spread of happiness in a large social network (BMJ, 2008)",
        citation: "Fowler, J. H., & Christakis, N. A. (2008). BMJ, 337, a2338.",
        url: "https://doi.org/10.1136/bmj.a2338",
        type: "doi",
      },
    ],
    alegriaDebriefPrompt:
      "Explorei a Rede Viva de 3 Graus com Dona Cida, Seu João, Bia e minha família (Fowler & Christakis, 2008). Como um gesto pequeno na escola cria efeito onda na comunidade?",
  },
  "somatic-emotion-map": {
    articleId: "somatic-emotion-map",
    summary30s:
      "Pesquisadores da Finlândia mapearam 14 emoções no corpo humano com 701 participantes de culturas diferentes usando a ferramenta emBODY e encontraram assinaturas térmicas consistentes — da ativação total da Felicidade ao esfriamento global da Depressão.",
    sampleAndMethod:
      "Cinco experimentos com 701 participantes (Finlândia, Suécia e Taiwan) pintando áreas de ativação (calor) e desativação (frio) via ferramenta topográfica emBODY (Nummenmaa et al., 2014, PNAS).",
    youthHumorHook:
      "Seu corpo manda notificação push antes da sua mente perceber o que você está sentindo — aprender a ler as cores é virar tradutor de si mesmo.",
    paaIntegrityNote:
      "Os mapas representam médias estatísticas autorrelatadas e servem para educação emocional (interocepção), nunca para diagnóstico clínico.",
    sources: [
      {
        label: "Artigo Original · Bodily maps of emotions (PNAS, 2014)",
        citation: "Nummenmaa, L., Glerean, E., Hari, R., & Hietanen, J. K. (2014). PNAS, 111(2), 646–651.",
        url: "https://www.pnas.org/doi/10.1073/pnas.1321664111",
        type: "doi",
      },
      {
        label: "Vídeo Acadêmico · Apresentação do Estudo PNAS (YouTube)",
        citation: "Paper presentation on Bodily maps of emotions by Nummenmaa et al. (2014).",
        url: "https://www.youtube.com/watch?v=2nD-OrHrNPI",
        type: "video",
      },
    ],
    alegriaDebriefPrompt:
      "Acabei de explorar o Laboratório Somático das 14 emoções de Nummenmaa (2014, PNAS). Como usar a percepção do corpo (interocepção) para acalmar ansiedade ou raiva na hora H?",
  },
  "wandering-mind-attention": {
    articleId: "wandering-mind-attention",
    summary30s:
      "Em um estudo com 2.250 pessoas respondendo alertas no celular ao longo do dia, a mente vagava fora do presente em 46,9% do tempo — e as pessoas se sentiam menos felizes quando estavam no piloto automático do que presentes na tarefa.",
    sampleAndMethod:
      "Amostragem de experiência em tempo real (Experience Sampling Method) via aplicativo móvel com mais de 250.000 registros de 2.250 participantes (Killingsworth & Gilbert, 2010, Science).",
    youthHumorHook:
      "Ler a mesma página 3 vezes seguidas e não lembrar uma palavra é basicamente o selo oficial de 'mente divagando'.",
    paaIntegrityNote:
      "Sonhar acordado criativamente sobre planos legais é saudável; o desgaste ocorre sobretudo na ruminação ansiosa involuntária.",
    sources: [
      {
        label: "Artigo Original · A Wandering Mind Is an Unhappy Mind (Science, 2010)",
        citation: "Killingsworth, M. A., & Gilbert, D. T. (2010). Science, 330(6006), 932.",
        url: "https://doi.org/10.1126/science.1192439",
        type: "doi",
      },
    ],
    alegriaDebriefPrompt:
      "Usei o Radar de Atenção (Killingsworth & Gilbert, 2010). Como faço para trazer minha mente de volta do piloto automático durante os estudos sem me cobrar demais?",
  },
  "woop-if-then-architecture": {
    articleId: "woop-if-then-architecture",
    summary30s:
      "Apenas fantasiar o resultado relaxa o cérebro e reduz a ação. Combinar Contraste Mental com um plano concreto 'SE [obstáculo interno], ENTÃO [ação imediata]' (WOOP) aumenta significativamente a chance de cumprir metas.",
    sampleAndMethod:
      "Meta-análise de 94 estudos independentes (Gollwitzer & Sheeran, 2006, d = 0,65) e estudos escolares de Contraste Mental com Adolescentes (Oettingen, 2014; Duckworth et al., 2013).",
    youthHumorHook:
      "Força de vontade acaba às 17h; um plano SE-ENTÃO bem montado funciona até quando você está cansado.",
    paaIntegrityNote:
      "WOOP funciona melhor para metas escolhidas com autonomia pelo próprio estudante e ajustadas à sua realidade de tempo e energia.",
    sources: [
      {
        label: "Meta-análise · Implementation Intentions and Goal Achievement (2006)",
        citation: "Gollwitzer, P. M., & Sheeran, P. (2006). Advances in Experimental Social Psychology, 38, 69–119.",
        url: "https://doi.org/10.1016/S0065-2601(06)38002-1",
        type: "doi",
      },
      {
        label: "Estudo em Escolas · WOOP com Adolescentes (Duckworth et al., 2013)",
        citation: "Duckworth, A. L., Kirby, T. A., Gollwitzer, A., & Oettingen, G. (2013). Educational Psychology.",
        url: "https://doi.org/10.1080/01443410.2013.797337",
        type: "doi",
      },
    ],
    alegriaDebriefPrompt:
      "Montei meu plano no Arquiteto WOOP (Oettingen, 2014). Pode me ajudar a transformar um hábito escolar difícil em um plano SE-ENTÃO realista?",
  },
};

export function getScientificDossier(articleId: string): ScientificDossier {
  return (
    SCIENTIFIC_DOSSIERS[articleId] ??
    SCIENTIFIC_DOSSIERS["cognitive-illusions-miswanting"]
  );
}
