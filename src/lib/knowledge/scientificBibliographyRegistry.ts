/**
 * Registro Bibliográfico Científico da Super Matriz de Intersecção & RAG (v4.0)
 *
 * Consolida e audita as referências científicas extraídas diretamente dos 8 documentos-base
 * institucionais/psicométricos/regulatórios e das 9 metodologias de benchmark adotadas
 * pelo ecossistema Felicidade para Todos (APP-01, APP-02, APP-03).
 *
 * Módulo 100% isomórfico (Node Express + React + Vitest), sem dependências de DOM.
 */

export type BenchmarkMethodologyId =
  | "psychometrics_equating"
  | "reliability_k_anonymity"
  | "demand_control_support"
  | "job_demands_resources"
  | "perma_v_positive_psychology"
  | "via_character_strengths"
  | "happiness_sociology_economics"
  | "learning_science_sdt_xapi"
  | "occupational_risk_nr1_iso";

export type GovernanceEvidenceTier = "N1" | "N2" | "N3" | "N4" | "NORM";

export type AssessmentInstrumentId =
  | "mini_perma_v2"
  | "fib_t_2020"
  | "fib_cidades_2024"
  | "copsoq_ii_media_76"
  | "via_efc_24"
  | "nr1_gro_5x5"
  | "oxford_driver_2025";

export interface BenchmarkMethodologySpec {
  readonly id: BenchmarkMethodologyId;
  readonly order: number;
  readonly namePtBr: string;
  readonly plainSummaryPtBr: string;
  readonly scientificPrinciplePtBr: string;
  readonly ecosystemRolePtBr: string;
  readonly keyAuthors: string;
}

export interface ScientificReferenceRecord {
  readonly id: string;
  readonly code: string;
  readonly authors: string;
  readonly year: number;
  readonly title: string;
  readonly venue: string;
  readonly evidenceTier: GovernanceEvidenceTier;
  readonly methodologyCluster: BenchmarkMethodologyId;
  readonly instrumentIds: readonly AssessmentInstrumentId[];
  readonly empiricalFindingPtBr: string;
  readonly practicalApplicationPtBr: string;
  readonly guardrailPtBr: string;
  readonly sourceDocumentLabel: string;
}

export const BENCHMARK_METHODOLOGIES_9: readonly BenchmarkMethodologySpec[] = [
  {
    id: "psychometrics_equating",
    order: 1,
    namePtBr: "Harmonização Psicométrica e Normalização de Escalas",
    plainSummaryPtBr:
      "Converte questionários diferentes (escalas 0–4, 1–5, tercis e matrizes 5×5) em uma régua comum de 0 a 100 pontos, preservando os pontos de corte oficiais de cada instrumento.",
    scientificPrinciplePtBr:
      "Baseada na Teoria Clássica dos Testes (CTT), Teoria de Resposta ao Item (TRI) e linear equating com inversão explícita de polaridade para escalas de exposição negativa.",
    ecosystemRolePtBr:
      "Permite comparar indicadores de saúde emocional, clima laboral e território em 4 faixas claras (Fraco, Médio, Bom e Muito Bom) sem distorcer a leitura original.",
    keyAuthors: "Kristensen et al. (2005); Kern et al. (2015); Noronha et al. (2015)",
  },
  {
    id: "reliability_k_anonymity",
    order: 2,
    namePtBr: "Confiabilidade Estatística e Proteção de Privacidade (k ≥ 5)",
    plainSummaryPtBr:
      "Garante que nenhum gestor ou escola consiga identificar uma pessoa isolada a partir dos resultados coletivos, ocultando automaticamente grupos com menos de 5 respondentes.",
    scientificPrinciplePtBr:
      "Combina consistência interna (α de Cronbach / ω de McDonald), supressão por k-anonimato (k ≥ 5) e supressão complementar contra inferência por subtração.",
    ecosystemRolePtBr:
      "Atende integralmente a LGPD (Art. 14 para crianças e adolescentes) e o sigilo ético nas pesquisas psicossociais da NR-1.",
    keyAuthors: "Sweeney (2002); LGPD Lei nº 13.709/2018; Alves & Ambiel (2018)",
  },
  {
    id: "demand_control_support",
    order: 3,
    namePtBr: "Modelo Demanda-Controle-Apoio Social",
    plainSummaryPtBr:
      "Mostra que o adoecimento no trabalho não depende apenas do volume de tarefas, mas da combinação entre alta exigência, baixa autonomia e falta de apoio de líderes e colegas.",
    scientificPrinciplePtBr:
      "Modelo Demand-Control-Support (Karasek & Theorell) operacionalizado internacionalmente pelo Copenhagen Psychosocial Questionnaire (COPSOQ II).",
    ecosystemRolePtBr:
      "Estrutura o diagnóstico psicossocial corporativo e docente, identificando exatamente quando o problema é sobrecarga, falta de clareza ou ausência de suporte.",
    keyAuthors: "Karasek (1979); Di Martino & Karasek (1992/OIT); Kristensen et al. (2005); Silva et al. (2011)",
  },
  {
    id: "job_demands_resources",
    order: 4,
    namePtBr: "Equilíbrio entre Exigências e Recursos (JD-R)",
    plainSummaryPtBr:
      "Distingue fatores que consomem energia (exigências excessivas) daqueles que regeneram motivação (recursos como aprendizado, reconhecimento e propósito).",
    scientificPrinciplePtBr:
      "Teoria Job Demands-Resources (Bakker & Demerouti): demonstra dois caminhos independentes — exaustão por sobrecarga e engajamento por recursos organizacionais.",
    ecosystemRolePtBr:
      "Evita recomendar apenas 'respiração individual' quando o diagnóstico aponta uma falha estrutural de carga de trabalho ou liderança.",
    keyAuthors: "Bakker & Demerouti (2007, 2017); Rugulies et al. (2007); Moncada et al. (2008)",
  },
  {
    id: "perma_v_positive_psychology",
    order: 5,
    namePtBr: "Modelo Multidimensional de Florescimento (PERMA+V)",
    plainSummaryPtBr:
      "Avalia e desenvolve o bem-estar em 6 pilares complementares — Emoções Positivas, Engajamento, Relacionamentos, Significado, Realização e Vitalidade física.",
    scientificPrinciplePtBr:
      "Psicologia Positiva empírica (Seligman; Kern) integrada à fisiologia do sono, movimento, exposição à natureza e regulação respiratória.",
    ecosystemRolePtBr:
      "Conecta cada lacuna diagnóstica a micro-práticas de 1 a 10 minutos, laboratórios interativos e protocolos de 7 dias no PERMA Lab.",
    keyAuthors: "Seligman (2005, 2011); Kern et al. (2015); Walker (2017); White et al. (2019); Balban et al. (2023)",
  },
  {
    id: "via_character_strengths",
    order: 6,
    namePtBr: "Classificação de Virtudes e Forças de Caráter (VIA)",
    plainSummaryPtBr:
      "Em vez de focar apenas no que está faltando, ativa as qualidades naturais da pessoa (como vitalidade, perseverança, autorregulação ou esperança) como ponte para evoluir.",
    scientificPrinciplePtBr:
      "Taxonomia de 6 virtudes e 24 forças de caráter (Peterson & Seligman) com validação empírica brasileira (EFC, α = 0,95) e correlação direta com afetos positivos e negativos.",
    ecosystemRolePtBr:
      "Personaliza trilhas com calibragem etária para estudantes (≤ 19 anos) e utiliza forças assinatura para sustentar mudança de hábito.",
    keyAuthors: "Peterson & Seligman (2004); Noronha et al. (2015); Alves & Ambiel (2018)",
  },
  {
    id: "happiness_sociology_economics",
    order: 7,
    namePtBr: "Sociologia e Economia do Bem-Estar (FIB e DRIVER)",
    plainSummaryPtBr:
      "Amplia o olhar do indivíduo para o ambiente coletivo: governança ética, padrão de vida, cultura, comunidade, meio ambiente e práticas de gestão testadas em grandes empresas.",
    scientificPrinciplePtBr:
      "Felicidade Interna Bruta (9 domínios FIB / FIB-T / FIB Cidades com ODS e ESG) integrada às revisões experimentais do World Wellbeing Movement / Oxford DRIVER.",
    ecosystemRolePtBr:
      "Traduz indicadores territoriais e corporativos em decisões de políticas públicas, cultura organizacional e programas ESG.",
    keyAuthors: "Furtado (2020); Pesquisa FIB Brasília (2024); Regier, De Neve et al. / Oxford WRC (2025)",
  },
  {
    id: "learning_science_sdt_xapi",
    order: 8,
    namePtBr: "Engenharia de Aprendizagem, Autonomia e Rastreio Federado",
    plainSummaryPtBr:
      "Organiza recomendações em passos pequenos, práticos e progressivos, registrando conquistas entre diferentes aplicativos do ecossistema sem conflito de pontuação.",
    scientificPrinciplePtBr:
      "Teoria da Autodeterminação (autonomia, competência, pertencimento), psicologia do Flow, prática distribuída e registro federado de eventos educacionais (padrão xAPI).",
    ecosystemRolePtBr:
      "Permite que PERMA Lab, Artigos Interativos e TED Talks pontuem de forma independente e harmonizada dentro de cada SaaS contratado.",
    keyAuthors: "Deci & Ryan (2000); Csikszentmihalyi (1990); ADL xAPI Specification",
  },
  {
    id: "occupational_risk_nr1_iso",
    order: 9,
    namePtBr: "Gestão de Riscos Ocupacionais e Hierarquia de Prevenção (NR-1 / ISO 45002)",
    plainSummaryPtBr:
      "Conecta sinais psicossociais críticos a medidas preventivas coletivas obrigatórias, com prazos claros e prioridade para corrigir a organização do trabalho antes de exigir esforço isolado do trabalhador.",
    scientificPrinciplePtBr:
      "Ciclo PDCA do Gerenciamento de Riscos Ocupacionais (NR-1 Portaria MTE 1.419/2024), matriz 5×5 Severidade × Probabilidade (ISO 45002:2023) e integração ergonômica NR-17.",
    ecosystemRolePtBr:
      "Transforma diagnósticos agregados em insumos auditáveis para o Inventário de Riscos e Plano de Ação do PGR.",
    keyAuthors: "MTE Portaria nº 1.419/2024 & nº 765/2025; NR-17; ABNT NBR ISO 45002:2023",
  },
];

export const SCIENTIFIC_BIBLIOGRAPHY_REGISTRY: readonly ScientificReferenceRecord[] = [
  {
    id: "REF-PERMA-01",
    code: "SEL2005",
    authors: "Seligman, M. E. P., Steen, T. A., Park, N., & Peterson, C.",
    year: 2005,
    title: "Positive psychology progress: Empirical validation of interventions",
    venue: "American Psychologist, 60(5), 410–421",
    evidenceTier: "N1",
    methodologyCluster: "perma_v_positive_psychology",
    instrumentIds: ["mini_perma_v2", "via_efc_24"],
    empiricalFindingPtBr:
      "Intervenções estruturadas com especificidade causal (como 'Três Coisas Boas' e uso de forças assinatura) sustentam ganhos de bem-estar por até 6 meses.",
    practicalApplicationPtBr:
      "Fundamenta o Diário das 3 Coisas Boas com explicação de causa e os exercícios de forças assinatura em casos Fraco/Médio de Emoções Positivas.",
    guardrailPtBr:
      "Intervenção educacional de promoção de bem-estar; não substitui tratamento clínico para quadros depressivos graves.",
    sourceDocumentLabel: "Mini PERMA+V – 24 itens & Base Canônica",
  },
  {
    id: "REF-PERMA-02",
    code: "KERN2015",
    authors: "Kern, M. L., Waters, L. E., Adler, A., & White, M. A.",
    year: 2015,
    title: "A multidimensional approach to measuring well-being in students: Application of the PERMA framework",
    venue: "The Journal of Positive Psychology, 10(3), 262–271",
    evidenceTier: "N2",
    methodologyCluster: "perma_v_positive_psychology",
    instrumentIds: ["mini_perma_v2"],
    empiricalFindingPtBr:
      "Validou a medição multidimensional de bem-estar em adolescentes escolares, mostrando que cada pilar PERMA explica variações distintas em engajamento escolar e vitalidade.",
    practicalApplicationPtBr:
      "Sustenta o mapeamento em 6 dimensões do Mini PERMA+V (24 itens) para Ensino Médio, com zonas Atenção (0–39), Desenvolvimento (40–69) e Força (70–100).",
    guardrailPtBr:
      "Uso estritamente formativo e não diagnóstico, com encaminhamento seguro para adulto responsável, psicólogo escolar ou UBS em sinais de sofrimento intenso.",
    sourceDocumentLabel: "Formulario PERMA+V – JSON – Narrativa Estudante",
  },
  {
    id: "REF-VIT-01",
    code: "WALK2017",
    authors: "Walker, M.",
    year: 2017,
    title: "Why We Sleep: Unlocking the Power of Sleep and Dreams",
    venue: "Scribner / Síntese Neurocientífica do Sono",
    evidenceTier: "N2",
    methodologyCluster: "perma_v_positive_psychology",
    instrumentIds: ["mini_perma_v2", "fib_t_2020", "copsoq_ii_media_76"],
    empiricalFindingPtBr:
      "A privação crônica de sono amplia a reatividade emocional da amígdala, reduz a consolidação de memória e prejudica atenção sustentada.",
    practicalApplicationPtBr:
      "Orienta protocolos de higiene do sono e ancoragem circadiana nos níveis Fraco e Médio de Vitalidade (PERMA V), Uso do Tempo (FIB) e Problemas de Sono (COPSOQ).",
    guardrailPtBr:
      "Insônia crônica ou distúrbios persistentes do sono requerem avaliação médica especializada.",
    sourceDocumentLabel: "Protocolo de 7 Dias de Vitalidade & Mini PERMA+V",
  },
  {
    id: "REF-VIT-02",
    code: "WHIT2019",
    authors: "White, M. P., Alcock, I., Grellier, J., Wheeler, B. W., Hartig, T., Warber, S. L., Bone, A., Depledge, M. H., & Fleming, L. E.",
    year: 2019,
    title: "Spending at least 120 minutes a week in nature is associated with good health and wellbeing",
    venue: "Scientific Reports, 9, 7730",
    evidenceTier: "N2",
    methodologyCluster: "perma_v_positive_psychology",
    instrumentIds: ["mini_perma_v2", "fib_cidades_2024", "fib_t_2020"],
    empiricalFindingPtBr:
      "Estudo populacional (N = 19.806) identificou limiar consistente de pelo menos 120 minutos semanais em ambientes naturais associados a melhor saúde e bem-estar.",
    practicalApplicationPtBr:
      "Embasamento direto para a prescrição verde semanal em Vitalidade (V) e Meio Ambiente (FIB Cidades / FIB-T).",
    guardrailPtBr:
      "Associação observacional robusta em grande coorte; adaptar à acessibilidade urbana e segurança local.",
    sourceDocumentLabel: "Protocolo de 7 Dias de Vitalidade & FIB Cidades",
  },
  {
    id: "REF-VIT-03",
    code: "SING2023",
    authors: "Singh, B., Olds, T., Curtis, R., Dumuid, D., Virgara, R., Watson, A., et al.",
    year: 2023,
    title: "Effectiveness of physical activity interventions for improving depression, anxiety and distress: an overview of systematic reviews",
    venue: "British Journal of Sports Medicine (BJSM), 57(18), 1203–1209",
    evidenceTier: "N1",
    methodologyCluster: "perma_v_positive_psychology",
    instrumentIds: ["mini_perma_v2", "fib_t_2020", "copsoq_ii_media_76"],
    empiricalFindingPtBr:
      "Revisão guarda-chuva (97 revisões, >128 mil participantes) confirmou efeitos moderados a expressivos da atividade física regular na redução de estresse e sintomas ansiosos/depressivos.",
    practicalApplicationPtBr:
      "Sustenta micro-rotinas de movimento acessível (10–20 min) para elevação de Vitalidade e manejo de estresse ocupacional e estudantil.",
    guardrailPtBr:
      "Respeitar limites físicos individuais; movimento complementa — não substitui — acompanhamento clínico quando necessário.",
    sourceDocumentLabel: "Protocolo de 7 Dias de Vitalidade",
  },
  {
    id: "REF-VIT-04",
    code: "BALB2023",
    authors: "Balban, M. Y., Neri, E., Kogon, M. M., Weed, L., Nouriani, B., Jo, B., et al.",
    year: 2023,
    title: "Brief structured respiration practices enhance mood and reduce physiological arousal",
    venue: "Cell Reports Medicine, 4(1), 100895",
    evidenceTier: "N1",
    methodologyCluster: "perma_v_positive_psychology",
    instrumentIds: ["mini_perma_v2", "copsoq_ii_media_76", "fib_t_2020"],
    empiricalFindingPtBr:
      "Ensaio randomizado demonstrou que 5 minutos diários de suspiro cíclico (expiração prolongada) melhoram o humor e reduzem a frequência respiratória em repouso mais rapidamente que mindfulness passivo.",
    practicalApplicationPtBr:
      "Micro-intervenção imediata de 2 a 5 minutos para regulação fisiológica aguda em picos de estresse ou sobrecarga.",
    guardrailPtBr:
      "Técnica de autorregulação fisiológica educativa; não é intervenção de emergência psiquiátrica.",
    sourceDocumentLabel: "Protocolo de 7 Dias de Vitalidade",
  },
  {
    id: "REF-FIB-01",
    code: "FURT2020",
    authors: "Furtado, C. A.",
    year: 2020,
    title: "Escala de Felicidade Interna Bruta do Trabalhador (FIB-T) — 32 itens, 3 Fatores e 9 Domínios",
    venue: "FeliCiência · Instrumento Validado no Brasil",
    evidenceTier: "N2",
    methodologyCluster: "happiness_sociology_economics",
    instrumentIds: ["fib_t_2020"],
    empiricalFindingPtBr:
      "Organiza os 9 domínios da FIB em 3 fatores mensuráveis (Padrão de Vida/Educação/Cultura; Bem-Estar/Saúde/Tempo/Comunidade/Meio Ambiente; Satisfação e Governança da Empresa) em escala Likert 0–4 anônima.",
    practicalApplicationPtBr:
      "Base diagnóstica para mensurar simultaneamente dignidade material, qualidade de vida, cultura e transparência gerencial nas organizações.",
    guardrailPtBr:
      "Aplicação estritamente anônima; resultados organizacionais só podem ser exibidos de forma agregada (k ≥ 5).",
    sourceDocumentLabel: "FIB no Trabalho (2) (3).pdf",
  },
  {
    id: "REF-FIB-02",
    code: "FIBC2024",
    authors: "Instituto Felicidade / Pesquisa I FIB Cidades — Brasília",
    year: 2024,
    title: "I Pesquisa de Felicidade Interna Bruta em Cidades (Brasília 2024): 9 Dimensões integradas a ODS, CODESE, ESG e Teoria U",
    venue: "Pesquisa Territorial, Escolar e Socioeducativa — Distrito Federal",
    evidenceTier: "N3",
    methodologyCluster: "happiness_sociology_economics",
    instrumentIds: ["fib_cidades_2024"],
    empiricalFindingPtBr:
      "Mapeia 9 dimensões territoriais da FIB com recorte geracional (estudantes, equipes pedagógicas/adultos e socioeducativo), vinculando indicadores de bem-estar a ODS, ESG e sinais precoces de desconexão social.",
    practicalApplicationPtBr:
      "Orienta políticas públicas locais, projetos comunitários escolares e relatórios de impacto social territorial.",
    guardrailPtBr:
      "Questões que sinalizam estresse, ansiedade ou desconexão social funcionam como alerta coletivo/preventivo e nunca como diagnóstico individual.",
    sourceDocumentLabel: "Questões I Pesquisa FIB cidades em Brasilia 2024.pdf",
  },
  {
    id: "REF-COP-01",
    code: "KRIS2005",
    authors: "Kristensen, T. S., Hannerz, H., Høgh, A., & Borg, V.",
    year: 2005,
    title: "The Copenhagen Psychosocial Questionnaire — a tool for the assessment and improvement of the psychosocial work environment",
    venue: "Scandinavian Journal of Work, Environment & Health, 31(6), 438–449",
    evidenceTier: "N1",
    methodologyCluster: "demand_control_support",
    instrumentIds: ["copsoq_ii_media_76", "nr1_gro_5x5"],
    empiricalFindingPtBr:
      "Estabeleceu o COPSOQ como instrumento internacional de referência, baseado em teoria e livre de custos, cobrindo exigências, organização do trabalho, relações sociais, valores e saúde.",
    practicalApplicationPtBr:
      "Estrutura o rastreamento psicossocial de 8 macro-domínios em programas NR-1 GRO/PGR.",
    guardrailPtBr:
      "Exige leitura fator a fator com atenção rigorosa à polaridade invertida entre fatores de exposição negativa e fatores protetivos.",
    sourceDocumentLabel: "COPSOQ-Manual-Portugal2013 (2).pdf",
  },
  {
    id: "REF-COP-02",
    code: "SILV2011",
    authors: "Silva, C. F., Amaral, V., Pereira, A., Bem-Haja, P., Pereira, A., Rodrigues, V., Cotrim, T., Silvério, J., & Nossa, P.",
    year: 2011,
    title: "Copenhagen Psychosocial Questionnaire (COPSOQ II) — Versão Portuguesa e Aferição Nacional (N = 4.162)",
    venue: "Universidade de Aveiro / Manual COPSOQ II Portugal (2013)",
    evidenceTier: "N2",
    methodologyCluster: "psychometrics_equating",
    instrumentIds: ["copsoq_ii_media_76"],
    empiricalFindingPtBr:
      "Aferiu as versões Curta (41 itens), Média (76 itens / 29 subescalas) e Longa (119 itens), definindo tercis semáforo em 2,33 e 3,66 e benchmarks setoriais — destacando o setor de Ensino com maiores médias de burnout (3,00) e estresse (3,01).",
    practicalApplicationPtBr:
      "Fornece pontos de corte objetivos, itens invertidos (42 e 45 na versão média) e referência comparativa para escolas e empresas lusófonas.",
    guardrailPtBr:
      "Usar preferencialmente a versão média (76 itens) em auditorias de saúde ocupacional; proteger anonimato por setor.",
    sourceDocumentLabel: "COPSOQ-Manual-Portugal2013 (2).pdf",
  },
  {
    id: "REF-COP-03",
    code: "KARA1979",
    authors: "Karasek, R. A., Di Martino, V., Rugulies, R., & Moncada, S.",
    year: 1992,
    title: "Job Demands, Job Decision Latitude, and Mental Strain — Síntese de Intervenções Organizacionais (OIT / COPSOQ)",
    venue: "Administrative Science Quarterly (1979) & OIT / Manual COPSOQ II",
    evidenceTier: "N1",
    methodologyCluster: "demand_control_support",
    instrumentIds: ["copsoq_ii_media_76", "nr1_gro_5x5"],
    empiricalFindingPtBr:
      "Altas demandas combinadas a baixo controle decisório e baixo suporte social elevam significativamente risco de exaustão, distúrbios do sono e afastamentos; intervenções organizacionais superam ações meramente individuais.",
    practicalApplicationPtBr:
      "Guia a priorização de redistribuição de carga, autonomia participativa e clareza de papéis antes de treinamentos comportamentais isolados.",
    guardrailPtBr:
      "Evitar culpabilização individual quando o indicador revela risco estrutural de organização do trabalho.",
    sourceDocumentLabel: "COPSOQ-Manual-Portugal2013 (2).pdf",
  },
  {
    id: "REF-JDR-01",
    code: "BAKK2017",
    authors: "Bakker, A. B., & Demerouti, E.",
    year: 2017,
    title: "Job demands–resources theory: Taking stock and looking forward",
    venue: "Journal of Occupational Health Psychology, 22(3), 273–285",
    evidenceTier: "N1",
    methodologyCluster: "job_demands_resources",
    instrumentIds: ["copsoq_ii_media_76", "oxford_driver_2025", "nr1_gro_5x5"],
    empiricalFindingPtBr:
      "Recursos do trabalho (autonomia, feedback, apoio social, oportunidades de desenvolvimento) amortecem o impacto das demandas e estimulam job crafting e engajamento sustentável.",
    practicalApplicationPtBr:
      "Sustenta a dupla estratégia da matriz: reduzir demandas crônicas no nível Fraco e expandir recursos e job crafting nos níveis Médio e Bom.",
    guardrailPtBr:
      "Recursos não compensam indefinidamente jornadas abusivas ou assédio moral, que exigem eliminação imediata.",
    sourceDocumentLabel: "Work Wellbeing Playbook 2.0 & COPSOQ II",
  },
  {
    id: "REF-VIA-01",
    code: "PETE2004",
    authors: "Peterson, C., & Seligman, M. E. P.",
    year: 2004,
    title: "Character Strengths and Virtues: A Handbook and Classification (Classificação VIA PT-BR 2021)",
    venue: "Oxford University Press / VIA Institute on Character",
    evidenceTier: "N2",
    methodologyCluster: "via_character_strengths",
    instrumentIds: ["via_efc_24", "mini_perma_v2"],
    empiricalFindingPtBr:
      "Sistematizou 6 virtudes transculturais (Sabedoria, Coragem, Humanidade, Justiça, Temperança, Transcendência) e 24 forças de caráter mensuráveis e desenvolvíveis ao longo da vida.",
    practicalApplicationPtBr:
      "Fornece o vocabulário positivo de forças catalisadoras associado a cada célula da Super Matriz.",
    guardrailPtBr:
      "Forças em excesso (sobreuso) também exigem equilíbrio — contemplado nas recomendações do nível Muito Bom.",
    sourceDocumentLabel: "VIA_Classification_Brazillian_Portuguese_12_2021.pdf",
  },
  {
    id: "REF-VIA-02",
    code: "ALVE2018",
    authors: "Alves, B. P., & Ambiel, R. A. M. (baseado em Noronha, Dellazzana-Zanon & Zanon, 2015)",
    year: 2018,
    title: "Forças de caráter e afetos positivos e negativos: evidências empíricas com a Escala de Forças de Caráter (EFC)",
    venue: "Estudo Empírico Brasileiro (N = 350, 71 itens, α = 0,95)",
    evidenceTier: "N2",
    methodologyCluster: "via_character_strengths",
    instrumentIds: ["via_efc_24", "mini_perma_v2"],
    empiricalFindingPtBr:
      "Todas as 24 forças correlacionaram positivamente com Afeto Positivo — destaque para Vitalidade (r = 0,61), Perseverança (r = 0,58) e Esperança (r = 0,51). Autorregulação apresentou maior proteção contra Afeto Negativo (r = -0,43). Jovens ≤ 19 anos pontuaram significativamente menos em forças.",
    practicalApplicationPtBr:
      "Calibra recomendações por faixa etária (scaffolding juvenil) e prioriza Autorregulação para reduzir afeto negativo e Vitalidade/Esperança para elevar afeto positivo.",
    guardrailPtBr:
      "Resultados mais baixos em adolescentes refletem estágio desenvolvimental e não deficiência pessoal.",
    sourceDocumentLabel: "VIA - Pesquisa e estudo.pdf",
  },
  {
    id: "REF-OXF-01",
    code: "REGI2025",
    authors: "Regier, C., Cunningham, S., Fleming, W., Kirienko, A., Kaats, M., & De Neve, J.-E.",
    year: 2025,
    title: "Work Wellbeing Playbook 2.0: A Systematic Review of Evidence-Based Interventions (DRIVER Framework)",
    venue: "Wellbeing Research Centre, University of Oxford / World Wellbeing Movement",
    evidenceTier: "N1",
    methodologyCluster: "happiness_sociology_economics",
    instrumentIds: ["oxford_driver_2025", "copsoq_ii_media_76", "fib_t_2020"],
    empiricalFindingPtBr:
      "Sintetiza ensaios randomizados e meta-análises em 6 pilares e 16 drivers (DRIVER) organizados no ciclo Medir → Compreender → Agir sobre Satisfação, Felicidade, Estresse e Propósito.",
    practicalApplicationPtBr:
      "Alimenta a Camada 4 (intervenções organizacionais baseadas em evidência) com respeito à licença CC BY-NC-ND 4.0 (síntese autoral em português + citação).",
    guardrailPtBr:
      "Separar rigorosamente execução da ação, mudança observada e efeito causal atribuído; jamais prometer retorno financeiro automático.",
    sourceDocumentLabel: "Work-Wellbeing-Playbook-2.0-Full-Deck_compressed.md",
  },
  {
    id: "REF-OXF-02",
    code: "EDMO2018",
    authors: "Edmondson, A. C., Zohar, D., & Polachek, T.",
    year: 2018,
    title: "The Fearless Organization & Discourse-Based Supervisory Communication (Randomized Field Study)",
    venue: "Wiley (2018) / Journal of Applied Psychology, 99(1), 113–124 (2014)",
    evidenceTier: "N1",
    methodologyCluster: "happiness_sociology_economics",
    instrumentIds: ["oxford_driver_2025", "copsoq_ii_media_76", "fib_t_2020"],
    empiricalFindingPtBr:
      "Treinar supervisores em escuta ativa, feedback construtivo e comunicação segura reduz erros, eleva confiança vertical e melhora o clima de segurança e bem-estar.",
    practicalApplicationPtBr:
      "Intervenção prioritária nos níveis Fraco e Médio de Liderança, Confiança Vertical, Governança (FIB-T) e Segurança Psicológica.",
    guardrailPtBr:
      "Exige compromisso real da alta liderança e canais de escuta protegidos contra retaliação.",
    sourceDocumentLabel: "Work-Wellbeing-Playbook-2.0-Full-Deck_compressed.md",
  },
  {
    id: "REF-OXF-03",
    code: "ALAN2023",
    authors: "Alan, S., Corekcioglu, G., & Sutter, M.",
    year: 2023,
    title: "Improving Workplace Climate in Large Corporations: A Clustered Randomized Intervention",
    venue: "The Quarterly Journal of Economics (QJE)",
    evidenceTier: "N1",
    methodologyCluster: "happiness_sociology_economics",
    instrumentIds: ["oxford_driver_2025", "copsoq_ii_media_76", "fib_t_2020"],
    empiricalFindingPtBr:
      "Intervenção randomizada em grandes corporações focada em comunicação relacional e gestão de conflitos reduziu rotatividade, melhorou clima relacional e fortaleceu pertencimento.",
    practicalApplicationPtBr:
      "Referenda programas estruturados de cultura relacional, inclusão e resolução construtiva de conflitos no APP-03 e APP-02.",
    guardrailPtBr:
      "Efeitos sustentáveis exigem acompanhamento contínuo de equipes, não apenas palestras pontuais.",
    sourceDocumentLabel: "Work-Wellbeing-Playbook-2.0-Full-Deck_compressed.md",
  },
  {
    id: "REF-OXF-04",
    code: "KELL2014",
    authors: "Kelly, E. L., Moen, P., Oakes, J. M., Fan, W., Okechukwu, C., Davis, K. D., et al.",
    year: 2014,
    title: "Changing Work and Work-Family Conflict: Evidence from the Work, Family, and Health Network (STAR Intervention)",
    venue: "American Sociological Review, 79(3), 485–516 & Moen et al. (2016)",
    evidenceTier: "N1",
    methodologyCluster: "job_demands_resources",
    instrumentIds: ["oxford_driver_2025", "copsoq_ii_media_76", "fib_t_2020"],
    empiricalFindingPtBr:
      "Intervenção organizacional STAR (maior controle sobre horários + apoio gerencial à vida pessoal) reduziu conflito trabalho-família, estresse percebido e exaustão sem queda de produtividade.",
    practicalApplicationPtBr:
      "Base para redesenho de flexibilidade, acordos de desconexão e equilíbrio trabalho-família no nível Fraco/Médio.",
    guardrailPtBr:
      "Flexibilidade sem limites claros pode gerar disponibilidade permanente; definir acordos explícitos de desconexão.",
    sourceDocumentLabel: "Work-Wellbeing-Playbook-2.0-Full-Deck_compressed.md",
  },
  {
    id: "REF-OXF-05",
    code: "KLEI2011",
    authors: "Kleingeld, A., van Mierlo, H., & Arends, L.",
    year: 2011,
    title: "The effect of goal setting on group performance: A meta-analysis",
    venue: "Journal of Applied Psychology, 96(6), 1289–1304",
    evidenceTier: "N1",
    methodologyCluster: "learning_science_sdt_xapi",
    instrumentIds: ["oxford_driver_2025", "mini_perma_v2", "copsoq_ii_media_76"],
    empiricalFindingPtBr:
      "Metas específicas, desafiadoras e transparentes para equipes elevam clareza de papel, senso de realização e coordenação coletiva (d = 0,56).",
    practicalApplicationPtBr:
      "Orienta micro-metas semanais (WOOP / clareza de papel) para Realização (PERMA A) e Transparência de Papel (COPSOQ II).",
    guardrailPtBr:
      "Metas desproporcionais sem recursos adequados geram ansiedade e sobrecarga; calibrar sempre com capacidade real.",
    sourceDocumentLabel: "Work-Wellbeing-Playbook-2.0-Full-Deck_compressed.md",
  },
  {
    id: "REF-NR1-01",
    code: "MTE2026",
    authors: "Ministério do Trabalho e Emprego (MTE) — Brasil",
    year: 2026,
    title: "Manual de Interpretação e Aplicação do Capítulo 1.5 da NR-1 (GRO/PGR) — Portaria nº 1.419/2024 e Portaria nº 765/2025",
    venue: "Norma Regulamentadora nº 1 · Vigência Obrigatória 26/05/2026",
    evidenceTier: "NORM",
    methodologyCluster: "occupational_risk_nr1_iso",
    instrumentIds: ["nr1_gro_5x5", "copsoq_ii_media_76"],
    empiricalFindingPtBr:
      "Torna obrigatória a inclusão dos fatores de riscos psicossociais relacionados ao trabalho no GRO/PGR, integrados à NR-17 (AEP/AET), com participação da CIPA, matriz 5×5 (ISO 45002:2023) e Hierarquia de Prevenção.",
    practicalApplicationPtBr:
      "Vincula automaticamente resultados críticos (Fraco/Médio) a prazos legais de plano de ação (Imediato, <3m, <9m, ≤12m) e controle coletivo antes de medidas individuais.",
    guardrailPtBr:
      "A matriz apoia tecnicamente o PGR, mas a assinatura e validação legal competem aos responsáveis técnicos de SST/empresa.",
    sourceDocumentLabel: "Guia Oficial MTE 2026 Comentado.md",
  },
  {
    id: "REF-NR1-02",
    code: "ISO45002",
    authors: "ABNT NBR ISO 45001 & ISO 45002",
    year: 2023,
    title: "Sistemas de gestão de saúde e segurança ocupacional — Matriz 5×5 de Severidade × Probabilidade e Ciclo PDCA",
    venue: "International Organization for Standardization / Referenciada no Guia MTE 2026",
    evidenceTier: "NORM",
    methodologyCluster: "occupational_risk_nr1_iso",
    instrumentIds: ["nr1_gro_5x5"],
    empiricalFindingPtBr:
      "Padroniza a classificação de riscos ocupacionais em 4 faixas operacionais (Baixo, Médio, Alto e Muito Alto) com gatilhos de revisão periódica bienal ou imediata após incidentes ou mudanças organizacionais.",
    practicalApplicationPtBr:
      "Serve de âncora regulatória para a equivalência entre os 4 níveis da Super Matriz e os prazos de governança corporativa.",
    guardrailPtBr:
      "Critérios de severidade e probabilidade devem ser documentados e validados no PGR de cada organização.",
    sourceDocumentLabel: "Guia Oficial MTE 2026 Comentado.md",
  },
  {
    id: "REF-LEARN-01",
    code: "DECI2000",
    authors: "Deci, E. L., & Ryan, R. M. / Csikszentmihalyi, M.",
    year: 2000,
    title: "Self-Determination Theory & Flow: Intrinsic Motivation, Competence, Relatedness and Optimal Engagement",
    venue: "American Psychologist, 55(1), 68–78 / Harper & Row (1990)",
    evidenceTier: "N1",
    methodologyCluster: "learning_science_sdt_xapi",
    instrumentIds: ["mini_perma_v2", "oxford_driver_2025"],
    empiricalFindingPtBr:
      "Ambientes que nutrem autonomia, competência progressiva e pertencimento produzem engajamento sustentado e estados de Flow (equilíbrio desafio × habilidade).",
    practicalApplicationPtBr:
      "Estrutura a progressão pedagógica das 4 faixas: estabilizar no Fraco, criar pequenas vitórias no Médio, induzir Flow no Bom e ativar mentoria entre pares no Muito Bom.",
    guardrailPtBr:
      "Gamificação excessivamente punitiva ou comparativa mina motivação intrínseca; priorizar progresso pessoal e autonomia.",
    sourceDocumentLabel: "Arquitetura Pedagógica do Ecossistema",
  },
];

export function getReferenceByCode(code: string): ScientificReferenceRecord | undefined {
  return SCIENTIFIC_BIBLIOGRAPHY_REGISTRY.find((ref) => ref.code === code);
}

export function getReferencesByCodes(codes: readonly string[]): ScientificReferenceRecord[] {
  const seen = new Set<string>();
  const results: ScientificReferenceRecord[] = [];
  for (const code of codes) {
    if (seen.has(code)) continue;
    const found = getReferenceByCode(code);
    if (found) {
      seen.add(code);
      results.push(found);
    }
  }
  return results;
}
