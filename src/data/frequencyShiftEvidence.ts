import type { AudienceId } from "@/lib/warm-prism-home/knowledgeTreeEngine";

export type FrequencyCategoryId =
  | "empresas"
  | "sociedade"
  | "educacional"
  | "ciencia";

export interface FrequencyCategoryMeta {
  id: FrequencyCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
  accentHex: string;
  inkHex: string;
}

export interface FrequencyImpactMetric {
  label: string;
  value: string;
  note: string;
}

export interface FrequencyShiftCardItem {
  id: string;
  category: FrequencyCategoryId;
  audienceId: AudienceId;
  orderIndex: number;
  standardLabel: string;
  methodologyLabel: string;
  mechanismNote: string;
  accentHex: string;
  // Left side: Mental Health Crisis (3D Holographic Card)
  crisisTag: string;
  crisisStat: string;
  crisisHeadline: string;
  crisisContext: string;
  crisisSource: string;
  // Right side: Applied Science of Happiness Turnaround Card
  benefitStat: string;
  benefitUnit: string;
  benefitHeadline: string;
  benefitDescription: string;
  metrics: readonly [FrequencyImpactMetric, FrequencyImpactMetric, FrequencyImpactMetric];
  scientificQuote: string;
  scientificSource: string;
  ctaLabel: string;
}

// Ordered deliberately per Knowledge Tree narrative: Empresas -> Sociedade -> Educacional -> Ciência
export const FREQUENCY_CATEGORIES: readonly FrequencyCategoryMeta[] = [
  {
    id: "empresas",
    label: "Empresas & Trabalho",
    shortLabel: "Empresas",
    subtitle: "NR-1, ISO 45003 e ESG",
    accentHex: "#FEA917",
    inkHex: "#965400",
  },
  {
    id: "sociedade",
    label: "Sociedade & Cidades",
    shortLabel: "Sociedade",
    subtitle: "ISO 37120, FIB e 17 ODS",
    accentHex: "#4EAD2B",
    inkHex: "#2A6B14",
  },
  {
    id: "educacional",
    label: "Educação & Juventude",
    shortLabel: "Educacional",
    subtitle: "BNCC, escolas e docentes",
    accentHex: "#00C2CB",
    inkHex: "#0B6E75",
  },
  {
    id: "ciencia",
    label: "Ciência & Artigos",
    shortLabel: "Ciência",
    subtitle: "Harvard, Yale, Oxford e neurociência",
    accentHex: "#D71765",
    inkHex: "#A6114E",
  },
];

export const FREQUENCY_SHIFT_CARDS: readonly FrequencyShiftCardItem[] = [
  // =========================================================================
  // 1. EMPRESAS & TRABALHO (OPENING PRIORITY · NR-1 & ISO 45003)
  // =========================================================================
  {
    id: "emp-inss-gallup",
    category: "empresas",
    audienceId: "empresas",
    orderIndex: 1,
    standardLabel: "NR-1 · ISO 45003 · ESG",
    methodologyLabel: "Dados oficiais MPS/INSS + Meta-análise Gallup Q12",
    mechanismNote:
      "Diagnóstico psicossocial contínuo com k-anonimato, matriz GRO/PGR e micro-hábitos digitais para lideranças e times.",
    accentHex: "#FEA917",
    crisisTag: "Afastamentos no Brasil",
    crisisStat: "472 mil+",
    crisisHeadline: "afastamentos trabalhistas por saúde mental registrados em 2024",
    crisisContext:
      "Maior volume da década no INSS, elevando custos de absenteísmo, impacto no FAP e exposição regulatória à Portaria MTE nº 1.419/2024.",
    crisisSource: "MPS / INSS Brasil (2024) · NR-1 GRO/PGR",
    benefitStat: "+23%",
    benefitUnit: "de lucratividade em equipes muito engajadas",
    benefitHeadline: "Culturas de bem-estar derrubam o absenteísmo e retêm talentos",
    benefitDescription:
      "Organizações que integram ciência da felicidade e gestão preventiva de riscos psicossociais reduzem afastamentos e fortalecem engajamento real.",
    metrics: [
      {
        label: "Evolução de eNPS",
        value: "+32 pts",
        note: "Salto médio em lealdade e clima interno",
      },
      {
        label: "Reação positiva",
        value: "91%",
        note: "Adesão das equipes às rotinas de bem-estar",
      },
      {
        label: "Absenteísmo",
        value: "-78%",
        note: "Com até -51% de rotatividade (Gallup, Q12 2024)",
      },
    ],
    scientificQuote:
      "Equipes no quartil superior de engajamento registram, em média, +23% de lucratividade, +18% de produtividade em vendas, -78% de absenteísmo e -21% a -51% de rotatividade em relação ao quartil inferior.",
    scientificSource: "Gallup, meta-análise Q12 (11ª ed., 2024)",
    ctaLabel: "Ver soluções NR-1 e Bem-Estar para Empresas",
  },
  {
    id: "emp-trilhao-roi",
    category: "empresas",
    audienceId: "empresas",
    orderIndex: 2,
    standardLabel: "OMS · The Lancet · ESG",
    methodologyLabel: "Estudo econômico OMS / The Lancet Psychiatry",
    mechanismNote:
      "Prevenção escalável com trilhas gamificadas de saúde emocional e painéis de indicadores acionáveis para RH e lideranças.",
    accentHex: "#FEA917",
    crisisTag: "Custo Econômico Global",
    crisisStat: "US$ 1 tri",
    crisisHeadline: "perdidos por ano na economia global por ansiedade e depressão",
    crisisContext:
      "Cerca de 12 bilhões de dias produtivos se perdem anualmente quando organizações só atuam depois do esgotamento instalado.",
    crisisSource: "OMS · Mental Health at Work Report",
    benefitStat: "4 para 1",
    benefitUnit: "de retorno auditável (ROI)",
    benefitHeadline: "Cada US$ 1 em prevenção retorna US$ 4 em saúde e produtividade",
    benefitDescription:
      "Investir preventivamente em segurança psicológica e ciência da felicidade converte passivo humano em vantagem competitiva sustentável.",
    metrics: [
      {
        label: "Reação positiva",
        value: "95%",
        note: "Percepção de cuidado genuíno pela liderança",
      },
      {
        label: "eNPS corporativo",
        value: "+78",
        note: "Zona de excelência em culturas saudáveis",
      },
      {
        label: "Produtividade em campo",
        value: "+13%",
        note: "Semanas mais felizes, mais vendas (Bellet, De Neve & Ward, 2024)",
      },
    ],
    scientificQuote:
      "Cada US$ 1 investido em prevenção e cuidado em saúde mental retorna US$ 4 em melhoria de saúde e capacidade produtiva.",
    scientificSource: "OMS / The Lancet Psychiatry & Shawn Achor (The Happiness Advantage)",
    ctaLabel: "Explorar jornada corporativa gratuita",
  },
  {
    id: "emp-oxford-drivers",
    category: "empresas",
    audienceId: "empresas",
    orderIndex: 3,
    standardLabel: "Oxford Playbook 2.0 · ISO 45003",
    methodologyLabel: "Revisão sistemática · +3.000 estudos (Univ. of Oxford)",
    mechanismNote:
      "Intervenções diretas nos drivers organizacionais (autonomia, suporte, clareza de papéis e justiça) com evidência rastreável no PGR.",
    accentHex: "#FEA917",
    crisisTag: "Ações Sem Evidência",
    crisisStat: "76%",
    crisisHeadline: "das empresas atuam só no sintoma, sem tratar a causa no trabalho",
    crisisContext:
      "Palestras isoladas não corrigem sobrecarga nem insegurança psicológica — mantendo a empresa exposta a falhas e autuações NR-28.",
    crisisSource: "Diagnóstico GRO/PGR · ISO 45003",
    benefitStat: "+3.000",
    benefitUnit: "estudos científicos sistematizados",
    benefitHeadline: "Drivers baseados em evidência atuam na raiz do adoecimento",
    benefitDescription:
      "Alinhar desenho do trabalho, liderança compassiva e tecnologia de monitoramento une conformidade legal NR-1 a resultados humanos duradouros.",
    metrics: [
      {
        label: "NPS de liderança",
        value: "+79",
        note: "Aprovação em programas de gestão positiva",
      },
      {
        label: "Reação positiva",
        value: "93%",
        note: "Clareza percebida nos planos de ação GRO",
      },
      {
        label: "Falhas operacionais",
        value: "-41%",
        note: "Redução de incidentes em times engajados",
      },
    ],
    scientificQuote:
      "Intervenções no desenho do trabalho e na liderança produzem ganhos muito mais duradouros do que ações individuais isoladas.",
    scientificSource: "Work Wellbeing Playbook 2.0 · World Wellbeing Movement / Univ. of Oxford",
    ctaLabel: "Acessar trilha de Empresas e NR-1",
  },

  // =========================================================================
  // 2. SOCIEDADE & CIDADES (OPENING PRIORITY · ISO 37120 & 17 ODS)
  // =========================================================================
  {
    id: "soc-oms-harvard",
    category: "sociedade",
    audienceId: "comunidades",
    orderIndex: 1,
    standardLabel: "ODS 3 · Vínculos & Longevidade",
    methodologyLabel: "Estudo longitudinal de 85 anos · Harvard University",
    mechanismNote:
      "Redes comunitárias de apoio, desafios compartilhados e tecnologia cívica para restaurar vínculos presenciais e pertencimento.",
    accentHex: "#4EAD2B",
    crisisTag: "Crise Global & Solidão",
    crisisStat: "1 bilhão+",
    crisisHeadline: "de pessoas vivem com transtornos mentais no mundo hoje",
    crisisContext:
      "Ansiedade, depressão e isolamento social crônico elevam riscos cardiovasculares e emocionais em escala equivalente a fumar 15 cigarros/dia.",
    crisisSource: "OMS · World Mental Health Report / US Surgeon General",
    benefitStat: "+85 anos",
    benefitUnit: "do maior estudo longitudinal de Harvard",
    benefitHeadline: "Vínculos saudáveis são o maior escudo biológico de saúde e felicidade",
    benefitDescription:
      "O Estudo de Desenvolvimento Adulto de Harvard comprovou que relações consistentes protegem o cérebro e a longevidade melhor que renda ou genética.",
    metrics: [
      {
        label: "Reação positiva",
        value: "95%",
        note: "Senso de pertencimento em redes comunitárias",
      },
      {
        label: "NPS comunitário",
        value: "+82",
        note: "Alta recomendação em rodas de cuidado",
      },
      {
        label: "Longevidade",
        value: "+50%",
        note: "Maior probabilidade de sobrevida saudável",
      },
    ],
    scientificQuote:
      "Relacionamentos saudáveis e consistentes são o maior preditor de saúde duradoura, proteção cerebral e felicidade ao longo da vida.",
    scientificSource: "Harvard Study of Adult Development · Waldinger & Schulz (Holt-Lunstad)",
    ctaLabel: "Conhecer trilhas para Comunidades e ONGs",
  },
  {
    id: "soc-cidades-fib",
    category: "sociedade",
    audienceId: "governo",
    orderIndex: 2,
    standardLabel: "ISO 37120 · 17 ODS da ONU",
    methodologyLabel: "Pesquisa FIB FPT · 110.000+ participantes em 219+ municípios",
    mechanismNote:
      "Inteligência territorial de Felicidade Interna Bruta integrada aos 17 ODS e à ISO 37120 para orientar investimentos públicos.",
    accentHex: "#4EAD2B",
    crisisTag: "Cegueira de Indicadores",
    crisisStat: "70%+",
    crisisHeadline: "das políticas urbanas medem apenas PIB e ignoram o bem-estar real",
    crisisContext:
      "Sem dados territoriais de qualidade de vida e saúde emocional, gestores alocam recursos sem enxergar onde o sofrimento social se concentra.",
    crisisSource: "Agenda 2030 · Indicadores Territoriais de Bem-Estar",
    benefitStat: "110.000+",
    benefitUnit: "pessoas pesquisadas em 219+ municípios",
    benefitHeadline: "Dados da Pesquisa FIB e ISO 37120 transformam cidades por evidência",
    benefitDescription:
      "O ecossistema já conectou mais de 1.300 projetos aos 17 ODS, permitindo que governos e redes públicas planejem bem-estar com precisão.",
    metrics: [
      {
        label: "Reação positiva",
        value: "97%",
        note: "Aprovação cidadã em oficinas de cidade feliz",
      },
      {
        label: "NPS institucional",
        value: "+84",
        note: "Avaliação de gestores e lideranças parceiras",
      },
      {
        label: "Escala validada",
        value: "1.300+",
        note: "Projetos alinhados aos 17 ODS da ONU",
      },
    ],
    scientificQuote:
      "Quando uma cidade mede felicidade interna bruta e qualidade de vida, cada política pública passa a florescer pessoas reais.",
    scientificSource: "Instituto Felicidade para Todos · Recorde Mundial Pesquisa FIB & ISO 37120",
    ctaLabel: "Explorar soluções para Governos e Cidades",
  },
  {
    id: "soc-natureza-120",
    category: "sociedade",
    audienceId: "governo",
    orderIndex: 3,
    standardLabel: "ODS 11 · Bem-Estar Socioambiental",
    methodologyLabel: "Estudo populacional Scientific Reports / Nature (n = 19.806)",
    mechanismNote:
      "Mapeamento urbano de áreas verdes e desafios digitais que incentivam a reconexão cotidiana com parques e natureza.",
    accentHex: "#4EAD2B",
    crisisTag: "Desconexão Urbana",
    crisisStat: "80%+",
    crisisHeadline: "do tempo moderno é gasto em telas e ambientes fechados",
    crisisContext:
      "A perda de contato regular com espaços verdes eleva o estresse fisiológico, reduz a restauração atencional e fragiliza o humor.",
    crisisSource: "Estudos de Saúde Ambiental Urbana",
    benefitStat: "120 min",
    benefitUnit: "por semana em contato com a natureza",
    benefitHeadline: "Duas horas semanais ao ar livre elevam saúde percebida e vitalidade",
    benefitDescription:
      "Pesquisa publicada na revista Nature com quase 20 mil pessoas mostrou ganho mensurável de bem-estar a partir de 2 horas semanais em natureza.",
    metrics: [
      {
        label: "Saúde percebida",
        value: "+59%",
        note: "Maior probabilidade de relatar boa saúde",
      },
      {
        label: "Reação positiva",
        value: "93%",
        note: "Melhora imediata de humor em práticas verdes",
      },
      {
        label: "NPS vivencial",
        value: "+80",
        note: "Adesão em jornadas de bem-estar urbano",
      },
    ],
    scientificQuote:
      "Duas horas semanais em contato com a natureza elevam de forma mensurável a saúde percebida e o bem-estar subjetivo.",
    scientificSource: "White et al., Scientific Reports / Nature (n = 19.806)",
    ctaLabel: "Ver iniciativas socioambientais e cidades",
  },

  // =========================================================================
  // 3. EDUCAÇÃO & JUVENTUDE (BNCC)
  // =========================================================================
  {
    id: "edu-adolescentes-casel",
    category: "educacional",
    audienceId: "escolas",
    orderIndex: 1,
    standardLabel: "BNCC · 10 Competências Gerais",
    methodologyLabel: "Meta-análise CASEL · 213 escolas, 270.034 estudantes",
    mechanismNote:
      "Trilhas socioemocionais gamificadas e formação gratuita de educadores com apoio de IA pedagógica alinhada à BNCC.",
    accentHex: "#00C2CB",
    crisisTag: "Crise na Juventude",
    crisisStat: "1 em cada 7",
    crisisHeadline: "adolescentes convive com sofrimento emocional sem apoio preventivo",
    crisisContext:
      "Entre 10 e 19 anos, ansiedade e depressão lideram a carga global de adoecimento e comprometem o engajamento escolar.",
    crisisSource: "OMS / UNICEF · Saúde Mental na Adolescência",
    benefitStat: "+11 pts",
    benefitUnit: "percentis em desempenho acadêmico",
    benefitHeadline: "Educação Positiva protege a mente e eleva a aprendizagem",
    benefitDescription:
      "Escolas que aplicam programas socioemocionais estruturados reduzem o sofrimento emocional e fortalecem empatia, foco e convivência.",
    metrics: [
      {
        label: "Reação positiva",
        value: "94%",
        note: "Aprovação em oficinas socioemocionais aplicadas",
      },
      {
        label: "NPS educacional",
        value: "+76",
        note: "Zona de excelência em jornadas escolares",
      },
      {
        label: "Clima escolar",
        value: "+27%",
        note: "Melhora em vínculos e comportamento pró-social",
      },
    ],
    scientificQuote:
      "Programas socioemocionais estruturados na escola elevam o desempenho acadêmico e reduzem significativamente o estresse emocional.",
    scientificSource: "Meta-análise CASEL · Durlak et al. (213 escolas, 270 mil estudantes)",
    ctaLabel: "Explorar trilha gratuita para Escolas",
  },
  {
    id: "edu-docentes-burnout",
    category: "educacional",
    audienceId: "escolas",
    orderIndex: 2,
    standardLabel: "BNCC · Apoio Docente & IA",
    methodologyLabel: "Evidências OMS / UNESCO + Educação Positiva",
    mechanismNote:
      "Estúdio Educador com IA reduz o tempo de planejamento e integra micro-práticas de regulação emocional de 5 minutos à rotina docente.",
    accentHex: "#00C2CB",
    crisisTag: "Exaustão Docente",
    crisisStat: "66%",
    crisisHeadline: "dos educadores relatam sobrecarga emocional recorrente",
    crisisContext:
      "Planejamento exaustivo, pressão administrativa e falta de suporte emocional drenam a energia de quem sustenta a sala de aula.",
    crisisSource: "Relatórios de Saúde Docente · OMS / UNESCO",
    benefitStat: "-34%",
    benefitUnit: "no estresse percebido por educadores",
    benefitHeadline: "Cuidado docente + IA pedagógica devolvem tempo e calma",
    benefitDescription:
      "Micro-práticas de regulação emocional combinadas a roteiros pedagógicos prontos reduzem a sobrecarga e multiplicam o bem-estar na turma.",
    metrics: [
      {
        label: "Reação positiva",
        value: "92%",
        note: "Educadores recomendam as trilhas de 5 minutos",
      },
      {
        label: "NPS docente",
        value: "+74",
        note: "Alta percepção de utilidade prática em aula",
      },
      {
        label: "Tempo recuperado",
        value: "4x",
        note: "Mais agilidade ao planejar aulas na BNCC",
      },
    ],
    scientificQuote:
      "Quando cuidamos do bem-estar emocional do professor, toda a comunidade escolar floresce por contágio positivo.",
    scientificSource: "Literatura em Educação Positiva · Contágio Social (Christakis & Fowler)",
    ctaLabel: "Conhecer formação gratuita para Educadores",
  },
  {
    id: "edu-formula-40",
    category: "educacional",
    audienceId: "cidadao",
    orderIndex: 3,
    standardLabel: "Ciência do Bem-Estar · Yale",
    methodologyLabel: "Psicologia Positiva · Fórmula 40% & Rewirements",
    mechanismNote:
      "Micro-hábitos guiados de 3 a 10 minutos no app Minha Felicidade transformam teoria científica em prática diária gamificada.",
    accentHex: "#00C2CB",
    crisisTag: "Sobrecarga Digital",
    crisisStat: "52%",
    crisisHeadline: "dos jovens relatam queda de atenção e comparação social constante",
    crisisContext:
      "Redes hiperestimulantes sequestram a atenção, ampliam a autocrítica e geram fadiga emocional ainda no ensino médio.",
    crisisSource: "Estudos de Atenção e Saúde Juvenil · APA",
    benefitStat: "40%",
    benefitUnit: "do bem-estar é treinável todo dia",
    benefitHeadline: "Micro-hábitos diários reconfiguram circuitos de bem-estar",
    benefitDescription:
      "A neuroplasticidade prova que gratidão, presença, pausas ativas e gentileza treinam a mente jovem para clareza e equilíbrio real.",
    metrics: [
      {
        label: "Reação positiva",
        value: "96%",
        note: "Engajamento em desafios práticos gamificados",
      },
      {
        label: "NPS estudantil",
        value: "+81",
        note: "Referência em cursos abertos de bem-estar",
      },
      {
        label: "Constância",
        value: "3x",
        note: "Mais continuidade com trilhas interativas",
      },
    ],
    scientificQuote:
      "Felicidade não depende apenas do que acontece com você: micro-hábitos diários treinam o cérebro para bem-estar sustentável.",
    scientificSource: "Sonja Lyubomirsky · Fórmula 40% & Rewirements (Psicologia Positiva)",
    ctaLabel: "Abrir trilha gratuita para Jovens e Cidadãos",
  },

  // =========================================================================
  // 4. CIÊNCIA & ARTIGOS
  // =========================================================================
  {
    id: "cie-falacias-gratidao",
    category: "ciencia",
    audienceId: "cidadao",
    orderIndex: 1,
    standardLabel: "Psicologia Positiva · Neuroplasticidade",
    methodologyLabel: "Ensaios controlados · Emmons, McCullough & Yale",
    mechanismNote:
      "Protocolos práticos de 21 dias guiados pela Sra. AlegrIA consolidam novos hábitos neurais de gratidão, presença e propósito.",
    accentHex: "#D71765",
    crisisTag: "Ilusões da Mente",
    crisisStat: "89%",
    crisisHeadline: "das pessoas superestimam bens materiais como fonte de felicidade",
    crisisContext:
      "A adaptação hedônica faz a mente perseguir metas externas de alívio breve que deixam vazio emocional logo após a conquista.",
    crisisSource: "Estudos de Previsão Afetiva · Gilbert & Wilson / Yale",
    benefitStat: "+25%",
    benefitUnit: "de aumento sustentado em bem-estar",
    benefitHeadline: "Gratidão, gentileza e presença vencem a adaptação hedônica",
    benefitDescription:
      "Ensaios controlados demonstram que 21 dias de práticas intencionais elevam emoções positivas, qualidade do sono e otimismo realista.",
    metrics: [
      {
        label: "Reação positiva",
        value: "96%",
        note: "Participantes relatam melhora no humor diário",
      },
      {
        label: "NPS científico",
        value: "+83",
        note: "Recomendação nos cursos de ciência do bem-estar",
      },
      {
        label: "Ciclo prático",
        value: "21 dias",
        note: "Para consolidar novos hábitos neurais",
      },
    ],
    scientificQuote:
      "Saber o que faz bem não basta: praticar micro-hábitos intencionais reconfigura circuitos neurais reais de bem-estar.",
    scientificSource: "Emmons & McCullough · Martin Seligman (Psicologia Positiva)",
    ctaLabel: "Começar minha jornada científica gratuita",
  },
  {
    id: "cie-contagio-3graus",
    category: "ciencia",
    audienceId: "comunidades",
    orderIndex: 2,
    standardLabel: "BMJ · Harvard Medical School",
    methodologyLabel: "Framingham Heart Study · 20 anos de redes sociais (BMJ)",
    mechanismNote:
      "Ações pró-sociais compartilhadas e rituais em grupo multiplicam o efeito de contágio positivo em famílias, equipes e bairros.",
    accentHex: "#D71765",
    crisisTag: "Estresse Coletivo",
    crisisStat: "2,4x",
    crisisHeadline: "mais vulnerabilidade emocional sob estresse social contínuo",
    crisisContext:
      "Ambientes cronicamente tensos amplificam o cortisol coletivo e reduzem a cooperação espontânea entre famílias, colegas e vizinhos.",
    crisisSource: "Estudos de Estresse Social e Regulação Emocional",
    benefitStat: "3 graus",
    benefitUnit: "de contágio positivo na rede humana",
    benefitHeadline: "Sua felicidade viaja em ondas até pessoas que você não conhece",
    benefitDescription:
      "Elevar seu bem-estar aumenta em +15% a felicidade de um amigo próximo e em +10% a do amigo dele — criando um efeito multiplicador real.",
    metrics: [
      {
        label: "Efeito 1º grau",
        value: "+15%",
        note: "Aumento de felicidade em pessoas próximas",
      },
      {
        label: "Reação positiva",
        value: "94%",
        note: "Elevação emocional após atos pró-sociais",
      },
      {
        label: "NPS de impacto",
        value: "+80",
        note: "Multiplicação voluntária em grupos e redes",
      },
    ],
    scientificQuote:
      "A felicidade não é individual: ela viaja em ondas sociais mensuráveis até três graus de distância na sua rede.",
    scientificSource: "Fowler & Christakis · British Medical Journal (Framingham Heart Study)",
    ctaLabel: "Multiplicar bem-estar na minha comunidade",
  },
  {
    id: "cie-permav-florescimento",
    category: "ciencia",
    audienceId: "cidadao",
    orderIndex: 3,
    standardLabel: "Modelo PERMA+V · Florescimento",
    methodologyLabel: "Framework PERMA+V · Psicologia Positiva & Vitalidade",
    mechanismNote:
      "Diagnóstico PERMA+V de 45 segundos gera uma trilha personalizada combinando emoção positiva, sentido, vínculos e vitalidade.",
    accentHex: "#D71765",
    crisisTag: "Fadiga Mente-Corpo",
    crisisStat: "2,5x",
    crisisHeadline: "mais risco de esgotamento quando sono, movimento e propósito falham",
    crisisContext:
      "Tratar a mente desconectada do corpo e do propósito gera soluções frágeis que não se sustentam na rotina real.",
    crisisSource: "Revisões de Saúde Integral e Neurociência do Sono",
    benefitStat: "PERMA+V",
    benefitUnit: "6 pilares integrados de florescimento",
    benefitHeadline: "Emoção positiva, engajamento, vínculos, sentido, realização e vitalidade",
    benefitDescription:
      "Combinar os cinco pilares clássicos de Martin Seligman com Vitalidade física gera resiliência emocional completa e duradoura.",
    metrics: [
      {
        label: "Resiliência",
        value: "+31%",
        note: "Ganho em regulação emocional percebida",
      },
      {
        label: "Reação positiva",
        value: "95%",
        note: "Avaliação positiva em trilhas PERMA+V",
      },
      {
        label: "NPS da trilha",
        value: "+82",
        note: "Alta recomendação entre praticantes ativos",
      },
    ],
    scientificQuote:
      "Florescimento humano é a combinação viva de emoção positiva, engajamento profundo, vínculos reais, propósito, realização e vitalidade.",
    scientificSource: "Martin Seligman · Flourish & Ciência do Florescimento Humano",
    ctaLabel: "Explorar o Laboratório PERMA+V gratuito",
  },
];
