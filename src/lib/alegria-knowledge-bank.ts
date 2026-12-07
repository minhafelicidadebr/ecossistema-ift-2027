import { searchCanonicalKnowledge } from "@/lib/knowledge";

export type KnowledgeEntryIconKey =
  | "compass"
  | "brain"
  | "leaf"
  | "trending"
  | "graduation"
  | "scale"
  | "briefcase"
  | "globe"
  | "wind"
  | "radar"
  | "heart"
  | "sparkles"
  | "network"
  | "smile"
  | "flame"
  | "flask"
  | "users"
  | "shield"
  | "book";

export interface CuratedKnowledgeCta {
  label: string;
  to: string;
  variant: "primary" | "secondary" | "outline";
  actionType: "route" | "scroll" | "lead";
}

export interface CuratedKnowledgeEntry {
  id: string;
  question: string;
  shortTitle: string;
  category: "Formação 7 Eixos" | "Laboratório Científico" | "Rigor Científico" | "Ecossistema & Escolas";
  pageScopes: string[];
  tags: string[];
  icon: KnowledgeEntryIconKey;
  evidenceLevel: "N1" | "N2" | "PAA" | "LGPD";
  empathyLead: string;
  body: string;
  citations: string[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  learningCard?: {
    concept: string;
    duration: string;
    practice: string;
    evidence: string;
  };
  ctas: CuratedKnowledgeCta[];
  quickReplies: string[];
  sourceNote: string;
}

/**
 * Banco Curado de Conhecimento Técnico-Científico & Resiliência (100% Auditado PAA v2.0).
 * Alimenta a aba "Guia da Página & RAG" e serve como respaldo transparente caso a API de IA
 * enfrente instabilidade ou modo offline — sempre identificando claramente sua origem.
 */
export const CURATED_KNOWLEDGE_BANK: readonly CuratedKnowledgeEntry[] = [
  // ── PROJETOS EM DESTAQUE, MARCOS DO INSTITUTO & ATENDIMENTO PRESENCIAL ──────
  {
    id: "faq-vitalos-nr1",
    question: "Como funciona o VitalOS (vitalos.com.br) para NR-1 e saúde organizacional?",
    shortTitle: "VitalOS · Vitalidade Organizacional & NR-1",
    category: "Ecossistema & Escolas",
    pageScopes: ["/", "/playbook-nr1/app", "/ciencia-da-felicidade/eixo-6"],
    tags: ["VitalOS", "NR-1", "GRO/PGR", "ESG & ODS", "k-anonimato"],
    icon: "shield",
    evidenceLevel: "N1",
    empathyLead:
      "O VitalOS transforma a conformidade legal da NR-1 em inteligência contínua de florescimento organizacional.",
    body: "Desenvolvido no ecossistema de impacto do Instituto, o **VitalOS (vitalos.com.br)** conecta a gestão obrigatória de riscos psicossociais (**NR-1 / GRO / PGR**) à Ciência da Felicidade aplicada. Com diagnóstico protegido por **k-anonimato**, planos de ação mensuráveis e evidências para relatórios **ESG e 17 ODS**, ajuda empresas a reduzir absenteísmo, turnover e burnout.",
    citations: ["Portaria MTE nº 1.419/2024", "Lei 14.831/2024", "Oxford / WWM DRIVER"],
    table: {
      caption: "Arquitetura de Valor do VitalOS",
      headers: ["Dimensão", "Entrega prática", "Resultado esperado"],
      rows: [
        ["Conformidade NR-1", "Mapeamento psicossocial e dossiê GRO/PGR", "Segurança jurídica e auditoria"],
        ["Privacidade Ética", "Métricas agregadas com k-anonimato", "Confiança psicológica das equipes"],
        ["Governança ESG/ODS", "Indicadores de vitalidade e bem-estar", "Decisão executiva orientada a dados"],
      ],
    },
    ctas: [
      { label: "Ver VitalOS nos Projetos", to: "#projetos", variant: "primary", actionType: "scroll" },
      { label: "Abrir Playbook NR-1 Gratuito", to: "/playbook-nr1/app", variant: "secondary", actionType: "route" },
    ],
    quickReplies: [
      "Como o VitalOS reduz risco de NR-1?",
      "Quero agendar atendimento presencial",
      "Como funciona o Game da Felicidade?",
    ],
    sourceNote: "Projeto em Destaque · Ecossistema Instituto Felicidade para Todos (vitalos.com.br).",
  },
  {
    id: "faq-game-da-felicidade",
    question: "O que é o Game da Felicidade (gamedafelicidade.com.br) e como gera engajamento?",
    shortTitle: "Game da Felicidade · Jornada Gamificada",
    category: "Ecossistema & Escolas",
    pageScopes: ["/", "/escolas", "/ciencia-do-bem-estar", "/academia-felicidade"],
    tags: ["Game da Felicidade", "Gamificação", "PERMA+V", "Hábitos"],
    icon: "sparkles",
    evidenceLevel: "N1",
    empathyLead:
      "O Game da Felicidade transforma evidências de Psicologia Positiva em missões diárias que as pessoas realmente gostam de cumprir.",
    body: "Ancorado em **PERMA+V (Seligman, 2011)**, **24 Forças de Caráter VIA** e **Teoria da Autodeterminação (Deci & Ryan, 2000)**, o **Game da Felicidade (gamedafelicidade.com.br)** vence a queda de engajamento de cursos tradicionais por meio de desafios cotidianos, trilhas narrativas, ligas saudáveis e premiações — aplicável em escolas, famílias, empresas e comunidades.",
    citations: ["Seligman, 2011 (PERMA+V)", "Deci & Ryan, 2000 (SDT)", "Cipriano et al., 2023"],
    table: {
      caption: "Mecânica Científica do Game da Felicidade",
      headers: ["Elemento", "Base científica", "Impacto comportamental"],
      rows: [
        ["Missões Diárias", "Micro-hábitos e WOOP", "Adesão contínua em 5 min/dia"],
        ["Conquistas & Prêmios", "Autonomia e competência (SDT)", "Motivação intrínseca sem culpa"],
        ["Jornada Coletiva", "Contágio social (Fowler & Christakis)", "Cultura compartilhada de cuidado"],
      ],
    },
    ctas: [
      { label: "Ver Game da Felicidade", to: "#projetos", variant: "primary", actionType: "scroll" },
      { label: "Experimentar Academia Gamificada", to: "/academia-felicidade", variant: "secondary", actionType: "route" },
    ],
    quickReplies: [
      "Como aplicar em escolas ou empresas?",
      "Qual a diferença para o VitalOS?",
      "Quero atendimento presencial",
    ],
    sourceNote: "Projeto em Destaque · Ecossistema Instituto Felicidade para Todos (gamedafelicidade.com.br).",
  },
  {
    id: "faq-projetos-realizados-fpt",
    question: "Quais são os grandes projetos realizados pelo Instituto Felicidade para Todos?",
    shortTitle: "Marcos Históricos · Selo ODS, FIB Brasília & Pesquisa Educacional",
    category: "Ecossistema & Escolas",
    pageScopes: ["/", "/brasilia", "/cidade-feliz-studio", "/sociedade-feliz"],
    tags: ["Selo ODS", "Conferência Internacional", "FIB Brasília", "Pesquisa Educacional"],
    icon: "globe",
    evidenceLevel: "PAA",
    empathyLead:
      "O Instituto Felicidade para Todos reúne marcos pioneiros no Brasil em pesquisas territoriais, educação e Agenda 2030.",
    body: "Entre os principais projetos realizados estão o **Selo ODS e a 1ª Conferência Internacional Felicidade para Todos**, a **1ª Pesquisa de Felicidade Interna Bruta (FIB) de Brasília** e a **Maior Pesquisa de Felicidade Educacional do Mundo** — base empírica que sustenta mais de **110.000 pessoas pesquisadas**, **219+ municípios**, **700+ organizações** e **1.300+ projetos conectados aos 17 ODS**.",
    citations: ["Instituto Felicidade para Todos", "Agenda 2030 · 17 ODS", "Metodologia FIB (9 Domínios)"],
    table: {
      caption: "Projetos Realizados e Indicadores Verificados FPT",
      headers: ["Marco Realizado", "Escopo", "Legado"],
      rows: [
        ["Selo ODS & 1ª Conferência Internacional", "Articulação internacional em Brasília", "Conexão ciência, educação e 17 ODS"],
        ["1ª Pesquisa FIB de Brasília", "9 domínios de Felicidade Interna Bruta", "Referência territorial do DF"],
        ["Maior Pesquisa Educacional do Mundo", "+110.000 participantes · +219 municípios", "Maior banco de dados de bem-estar da AL"],
      ],
    },
    ctas: [
      { label: "Ver Projetos Realizados", to: "#projetos", variant: "primary", actionType: "scroll" },
      { label: "Explorar Brasília Cidade Feliz", to: "/brasilia", variant: "secondary", actionType: "route" },
    ],
    quickReplies: [
      "Como levar a pesquisa FIB para minha cidade?",
      "Quais serviços o Instituto oferece?",
      "Agendar atendimento presencial",
    ],
    sourceNote: "Indicadores institucionais auditados · Instituto Felicidade para Todos.",
  },
  {
    id: "faq-atendimento-presencial-fpt",
    question: "Como agendar atendimento presencial ou falar com um especialista do Instituto?",
    shortTitle: "Atendimento Presencial · Brasília & Todo o Brasil",
    category: "Ecossistema & Escolas",
    pageScopes: ["/", "/escolas", "/brasilia", "/cidade-feliz-studio"],
    tags: ["Atendimento Presencial", "Brasília", "Impact HUB", "WhatsApp"],
    icon: "users",
    evidenceLevel: "PAA",
    empathyLead:
      "Você pode agendar atendimento presencial em nossa sede em Brasília ou solicitar visita técnica em qualquer região do Brasil.",
    body: "O **Instituto Felicidade para Todos** atende presencialmente no **Impact HUB Brasília (Asa Norte)**, realiza **visitas técnicas, diagnósticos e mentorias in-company** para escolas, empresas e prefeituras em todo o país, e também oferece reuniões executivas online. Use a aba **Atendimento Presencial** aqui na janela para escolher o formato e enviar seu contexto diretamente para nossa equipe.",
    citations: ["Instituto Felicidade para Todos · Brasília/DF"],
    table: {
      caption: "Canais Oficiais de Atendimento Presencial & Humano",
      headers: ["Modalidade", "Indicação", "Canal direto"],
      rows: [
        ["Presencial em Brasília", "Reuniões executivas e parcerias institucionais", "Impact HUB Brasília · Asa Norte"],
        ["Visita Técnica / In-Company", "Escolas, empresas (NR-1/VitalOS) e prefeituras", "WhatsApp +55 61 9 9564-8158"],
        ["Reunião Online Guiada", "Diagnóstico rápido e proposta personalizada", "contato@felicidadeparatodos.org"],
      ],
    },
    ctas: [
      { label: "Ver Serviços do Instituto", to: "#outros-servicos", variant: "primary", actionType: "scroll" },
    ],
    quickReplies: [
      "Quais serviços de consultoria existem?",
      "Como funciona o VitalOS para minha empresa?",
      "Qual trilha gratuita posso começar hoje?",
    ],
    sourceNote: "Atendimento humano oficial · Seg a Sex, 09h às 18h (Horário de Brasília).",
  },
  // ── VISÃO GERAL DA FORMAÇÃO & 7 EIXOS ───────────────────────────────────────
  {
    id: "faq-formacao-7-eixos",
    question: "Como funciona a Formação em Ciência da Felicidade e os 7 Eixos?",
    shortTitle: "Mapa Oficial dos 7 Eixos",
    category: "Formação 7 Eixos",
    pageScopes: ["/ciencia-da-felicidade", "/ciencia-da-felicidade/curso", "/ciencia-da-felicidade/painel", "/"],
    tags: ["7 Eixos", "Currículo", "PERMA+V", "4 Ciclos"],
    icon: "compass",
    evidenceLevel: "PAA",
    empathyLead: "A Formação organiza a Ciência da Felicidade em 7 Eixos estruturados com 10 dinâmicas ativas por módulo.",
    body: "Cada eixo reúne **5 módulos progressivos** divididos em **4 Ciclos Pedagógicos** (*Compreender, Consolidar, Aplicar e Criar*) + **9 Instrumentos no Laboratório Científico**, somando **915 IFT por módulo** com referências científicas verificadas.",
    citations: ["Seligman, 2011", "VanderWeele, 2017 (PNAS)", "WHR 2025 (Oxford)"],
    table: {
      caption: "Arquitetura Curricular dos 7 Eixos",
      headers: ["Eixo", "Foco científico", "Âncora empírica"],
      rows: [
        ["1 · Fundamentos", "PERMA+V, SPIRE, Neurociência real", "Seligman (2011); Kral et al. (2022)"],
        ["2 · Sustentabilidade", "17 ODS, Biofilia e Cidades Felizes", "White et al. (2019 · 120 min/sem)"],
        ["3 · Socioeconomia", "Produtividade, Renda e Escada Causal", "Bellet et al. (2024); PNAS (2023)"],
        ["4 · Educação Positiva", "CASEL, Forças VIA e LGPD Art. 14", "Cipriano et al. (2023 · 424 estudos)"],
        ["5 · Direito & Políticas", "CF/88, ONU 65/309, PEC 19 arquivada", "Nussbaum & Sen; Senado (2014)"],
        ["6 · Trabalho & NR-1", "Burnout, DRIVER e Segurança Psicológica", "Edmondson (2019); Fleming (2024)"],
        ["7 · WHR 2025", "Caring & Sharing, Harvard Study 85+ anos", "Oxford WHR (2025); Waldinger"],
      ],
    },
    ctas: [
      { label: "Abrir Mapa dos 7 Eixos", to: "/ciencia-da-felicidade/curso", variant: "primary", actionType: "route" },
      { label: "Entrar no Laboratório Científico", to: "/ciencia-da-felicidade/lab", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Por qual eixo começar hoje?", "Como funciona o PERMA+V 24 itens?", "Quais são os 9 instrumentos do Lab?"],
    sourceNote: "Acervo Científico Verificado · Currículo Oficial Formação em Ciência da Felicidade.",
  },
  {
    id: "faq-perma-v-protocolo",
    question: "Como funciona a avaliação PERMA+V (24 itens) e o Protocolo de 7 Dias?",
    shortTitle: "Diagnóstico PERMA+V & Protocolo 7 Dias",
    category: "Formação 7 Eixos",
    pageScopes: ["/ciencia-da-felicidade", "/ciencia-da-felicidade/painel", "/ciencia-da-felicidade/eixo-1", "/ciencia-da-felicidade/lab/roda-da-vida", "/"],
    tags: ["PERMA+V", "Protocolo 7 Dias", "Diagnóstico", "Vitalidade"],
    icon: "radar",
    evidenceLevel: "N1",
    empathyLead: "O PERMA+V mede 6 pilares do florescimento e prescreve um plano prático de 7 dias no pilar prioritário.",
    body: "Inspirado no *PERMA-Profiler* (**Butler & Kern, 2016**), o instrumento educacional avalia **Emoções Positivas (P), Engajamento (E), Relacionamentos (R), Significado (M), Realização (A) e Vitalidade (V)**. A partir da sua menor pontuação (alavanca de maior ganho marginal), a plataforma recomenda um **Protocolo de Ativação de 7 Dias** com micro-práticas de 2 a 10 minutos.",
    citations: ["Seligman, 2011", "Butler & Kern, 2016", "VanderWeele, 2017"],
    table: {
      caption: "Os 6 Pilares PERMA+V e suas micro-alavancas",
      headers: ["Pilar", "O que cultiva", "Micro-ação de 60s"],
      rows: [
        ["P · Emoções Positivas", "Gratidão, serenidade e savoring", "Registrar 1 fato bom + porquê causal"],
        ["E · Engajamento", "Flow, atenção e forças VIA", "Bloco de 25 min sem notificações"],
        ["R · Relacionamentos", "Escuta ativa (ACR) e pertencimento", "Celebrar 1 boa notícia de alguém"],
        ["M · Significado", "Propósito, valores vivos e serviço", "Conectar a tarefa de hoje a quem ajuda"],
        ["A · Realização", "Autoeficácia e plano WOOP", "Definir 1 plano Se–Então concreto"],
        ["V · Vitalidade", "Sono, movimento e freio vagal", "3 ciclos de Suspiro Fisiológico"],
      ],
    },
    learningCard: {
      concept: "Regra da Alavanca Prioritária",
      duration: "60s",
      practice: "Escolha apenas 1 pilar com menor nota hoje e execute a micro-ação correspondente na tabela acima antes de dormir.",
      evidence: "Butler & Kern (2016) — medir dimensões separadamente orienta intervenções comportamentais mais precisas.",
    },
    ctas: [
      { label: "Abrir Roda da Vida PERMA+V", to: "/ciencia-da-felicidade/lab/roda-da-vida", variant: "primary", actionType: "route" },
      { label: "Ir para Meu Painel", to: "/ciencia-da-felicidade/painel", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Qual a diferença entre 50/40/10 e PERMA+V?", "Fazer prática de respiração 60s", "Ver Protocolo de Vitalidade"],
    sourceNote: "Instrumento educacional de autoavaliação — não constitui diagnóstico clínico.",
  },

  // ── 7 EIXOS ESPECÍFICOS ─────────────────────────────────────────────────────
  {
    id: "faq-eixo-1-neurociencia",
    question: "O que a neurociência realmente comprova no Eixo 1 (sem neuromitos)?",
    shortTitle: "Eixo 1 · Neurociência sem Neuromitos",
    category: "Formação 7 Eixos",
    pageScopes: ["/ciencia-da-felicidade/eixo-1", "/ciencia-da-felicidade/lab/memoria", "/ciencia-da-felicidade/lab/mapa-mental"],
    tags: ["Eixo 1", "Neurociência", "Kral/Davidson 2022", "50/40/10"],
    icon: "brain",
    evidenceLevel: "N1",
    empathyLead: "O Eixo 1 separa evidência robusta de neuromitos populares sobre cérebro, mindfulness e genética.",
    body: "Na revisão científica mais atual, destacamos três pontos essenciais: (1) **Kral, Davidson et al. (2022, Science Advances)** mostraram que 8 semanas de MBSR geram **ganhos funcionais** de atenção e regulação, sem replicar aumento volumétrico estrutural garantido; (2) o modelo **50/40/10** é tratado como **heurístico didático** (**Brown & Rohrer, 2020**); (3) **Broaden-and-Build** permanece sólida sem a razão matemática 3:1 (**Brown, Sokal & Friedman, 2013**).",
    citations: ["Kral, Davidson et al., 2022", "Brown & Rohrer, 2020", "Brown, Sokal & Friedman, 2013"],
    table: {
      caption: "Mitos vs. Consenso Científico no Eixo 1",
      headers: ["Afirmação popular", "Consenso científico verificado"],
      rows: [
        ["Mindfulness muda massa cinzenta em 8 sem.", "Ganhos funcionais consistentes; mudança estrutural não replicada (Kral 2022)"],
        ["40% da felicidade é matemática fixa", "50/40/10 é metáfora populacional, não fórmula individual (Brown & Rohrer 2020)"],
        ["Razão 3:1 de emoções positivas", "Broaden-and-Build é válida; equação 2,9013/3:1 foi retratada (Brown 2013)"],
      ],
    },
    ctas: [
      { label: "Estudar Eixo 1 na prática", to: "/ciencia-da-felicidade/eixo-1/aprender", variant: "primary", actionType: "route" },
      { label: "Abrir Mapa Mental do Eixo 1", to: "/ciencia-da-felicidade/lab/mapa-mental", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Resuma o Eixo 1 em tabela", "Como funciona o Broaden-and-Build?", "Quais são os 6 pilares PERMA+V?"],
    sourceNote: "Referências científicas verificadas · Eixo 1.",
  },
  {
    id: "faq-eixo-2-natureza",
    question: "Qual a evidência dos 120 minutos semanais em natureza no Eixo 2?",
    shortTitle: "Eixo 2 · Regra 120 min & Biofilia",
    category: "Formação 7 Eixos",
    pageScopes: ["/ciencia-da-felicidade/eixo-2", "/ciencia-da-felicidade/lab/mapa-mental"],
    tags: ["Eixo 2", "120 min/semana", "Biofilia", "ODS"],
    icon: "leaf",
    evidenceLevel: "N2",
    empathyLead: "O Eixo 2 integra florescimento humano, saúde planetária (ODS) e a prescrição de contato com a natureza.",
    body: "No estudo populacional de **White et al. (2019, Scientific Reports)** com quase 20 mil pessoas, acumular ao menos **120 minutos por semana** em ambientes naturais (parques, praças, praias ou trilhas) associou-se a maiores índices de saúde percebida e bem-estar — independentemente de ser em 1 bloco longo ou várias pausas curtas. Pela **Teoria da Restauração Atencional (Kaplan & Kaplan, 1989)**, ambientes naturais recuperam a atenção dirigida fatigada por telas.",
    citations: ["White et al., 2019 (Scientific Reports)", "Kaplan & Kaplan, 1989", "Wilson, 1984"],
    table: {
      caption: "Conexão Natureza, Bem-Estar e ODS (Eixo 2)",
      headers: ["Conceito", "Mecanismo", "Evidência / Referência"],
      rows: [
        ["Dose 120 min/sem", "Efeito cumulativo em áreas verdes ou azuis", "White et al. (2019 · N2 observacional)"],
        ["Restauração Atencional", "Fascinação suave alivia fadiga de foco", "Kaplan & Kaplan (1989)"],
        ["FIB (Butão) & ODS", "Prosperidade além do PIB (ODS 3, 11, 13, 15)", "Agenda 2030 · ONU"],
      ],
    },
    learningCard: {
      concept: "Micro-Pausa Biofílica (Awe & Luz Natural)",
      duration: "90s",
      practice: "Olhe para o céu, árvores ou horizonte natural por 90 segundos sem celular, notando 3 cores e 2 sons do ambiente.",
      evidence: "Kaplan & Kaplan (1989); Keltner (2023) — pequenas doses de natureza restauram atenção.",
    },
    ctas: [
      { label: "Estudar Eixo 2 · Sustentabilidade", to: "/ciencia-da-felicidade/eixo-2/aprender", variant: "primary", actionType: "route" },
      { label: "Abrir Laboratório Científico", to: "/ciencia-da-felicidade/lab", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Como conectar Eixo 2 aos ODS?", "O que é Felicidade Interna Bruta?", "Prática de 60s de presença"],
    sourceNote: "Nota PAA: estudo de White et al. (2019) é observacional (associação forte, não causalidade isolada).",
  },
  {
    id: "faq-eixo-3-economia",
    question: "Dinheiro traz felicidade? O que dizem PNAS 2023 e a Escada Causal do Eixo 3?",
    shortTitle: "Eixo 3 · Renda (PNAS 2023) & Produtividade",
    category: "Formação 7 Eixos",
    pageScopes: ["/ciencia-da-felicidade/eixo-3"],
    tags: ["Eixo 3", "PNAS 2023", "Produtividade +13%", "Escada Causal"],
    icon: "trending",
    evidenceLevel: "N1",
    empathyLead: "O Eixo 3 atualiza o debate sobre renda, produtividade real em campo e rigor econômico (Escada Causal).",
    body: "A famosa ideia do platô de US$ 75 mil (**Kahneman & Deaton, 2010**) foi revisada na colaboração adversarial **Killingsworth, Kahneman & Mellers (2023, PNAS)**: o bem-estar segue crescendo em escala logarítmica para a maioria, com achatamento concentrado no grupo mais infeliz. Em organizações, o estudo de campo de **Bellet, De Neve & Ward (2024, Management Science)** encontrou **+13% de produtividade** em trabalhadores mais felizes — sempre respeitando a **Escada Causal PAA** (Execução → Mudança → Efeito → P&L).",
    citations: ["Killingsworth, Kahneman & Mellers, 2023 (PNAS)", "Bellet, De Neve & Ward, 2024", "Chisholm et al., 2016 (Lancet)"],
    table: {
      caption: "Evidências Socioeconômicas Auditadas (Eixo 3)",
      headers: ["Tema", "Dado verificado", "Fonte"],
      rows: [
        ["Renda e Felicidade", "Cresce logaritmicamente além de US$ 75k (maioria)", "Killingsworth, Kahneman & Mellers (2023)"],
        ["Produtividade em campo", "+13% em vendas com maior bem-estar subjetivo", "Bellet, De Neve & Ward (2024)"],
        ["Retorno em saúde mental", "ROI estimado de 4:1 em 36 países", "Chisholm et al. (2016 · Lancet)"],
      ],
    },
    ctas: [
      { label: "Estudar Eixo 3 na prática", to: "/ciencia-da-felicidade/eixo-3/aprender", variant: "primary", actionType: "route" },
      { label: "Testar hipótese no Laboratório", to: "/ciencia-da-felicidade/lab/hipoteses", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["O que é a Escada Causal PAA?", "Como aplicar Flow no trabalho?", "Explique gasto prosocial"],
    sourceNote: "Trava PAA-01 aplicada · Atualização PNAS 2023 obrigatória.",
  },
  {
    id: "faq-eixo-4-educacao",
    question: "Quais as evidências da Educação Positiva, SEL e LGPD Art. 14 no Eixo 4?",
    shortTitle: "Eixo 4 · Educação Positiva, SEL & LGPD",
    category: "Formação 7 Eixos",
    pageScopes: ["/ciencia-da-felicidade/eixo-4", "/escolas", "/escola", "/docente", "/ciencia-da-felicidade/docente"],
    tags: ["Eixo 4", "SEL (N1)", "LGPD Art. 14", "Escolas"],
    icon: "graduation",
    evidenceLevel: "N1",
    empathyLead: "A Aprendizagem Socioemocional (SEL) possui uma das maiores bases meta-analíticas da ciência educacional.",
    body: "A meta-análise de **Cipriano et al. (2023, Child Development)** revisou **424 estudos em 53 países (575.361 estudantes)** e confirmou ganhos consistentes em clima escolar, comportamento pró-social e rendimento acadêmico (alinhada a **Durlak et al., 2011**, +11 pontos percentis). No Brasil, toda implantação escolar no ecossistema segue o **Art. 14 da LGPD**: consentimento parental verificável e painéis **estritamente agregados** sem exposição individual de menores.",
    citations: ["Cipriano et al., 2023 (Child Development)", "Durlak et al., 2011", "LGPD Lei 13.709/2018 Art. 14"],
    table: {
      caption: "Pilares da Educação Positiva Segura",
      headers: ["Dimensão", "Evidência / Norma", "Aplicação prática"],
      rows: [
        ["Meta-análise SEL", "424 estudos · 575.361 alunos (N1)", "Rotinas de 10 min em sala (CASEL)"],
        ["MindUP (Escolas)", "+15% matemática · +24% pró-social", "Schonert-Reichl et al. (2015)"],
        ["LGPD Art. 14", "Proteção reforçada a crianças/adolescentes", "Consentimento parental + dados agregados"],
      ],
    },
    ctas: [
      { label: "Estudar Eixo 4 · Educação", to: "/ciencia-da-felicidade/eixo-4/aprender", variant: "primary", actionType: "route" },
      { label: "Abrir Portal para Escolas", to: "/escolas", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Monte um piloto escolar de 4 semanas", "Sugira dinâmica de 10 min para aula", "Falar com Facilitador Pedagógico"],
    sourceNote: "Evidência N1 (Cipriano 2023) + Conformidade LGPD Art. 14.",
  },
  {
    id: "faq-eixo-5-direito",
    question: "A PEC da Felicidade (PEC 19/2010) foi aprovada na Constituição brasileira?",
    shortTitle: "Eixo 5 · PEC 19/2010 & ONU 65/309",
    category: "Rigor Científico",
    pageScopes: ["/ciencia-da-felicidade/eixo-5"],
    tags: ["Eixo 5", "PEC 19 Arquivada", "ONU 65/309", "CF/88"],
    icon: "scale",
    evidenceLevel: "PAA",
    empathyLead: "Não — a PEC 19/2010 foi arquivada em 2014 no Senado Federal e não integra a Constituição de 1988.",
    body: "É fundamental evitar esse equívoco comum: a 'PEC da Felicidade' não virou emenda constitucional. O alicerce jurídico real do bem-estar no Brasil reside na **Dignidade da Pessoa Humana (CF/88, Art. 1º, III)** e nos **Direitos Sociais (Art. 6º)**. No plano internacional, a **Resolução ONU A/RES/65/309 (2011)** atua como *soft law* orientadora de políticas públicas, somada à **DUDH Arts. 23–24**.",
    citations: ["Senado Federal — PEC 19/2010 (Arquivada 2014)", "ONU A/RES/65/309 (2011)", "CF/88 Arts. 1º e 6º"],
    table: {
      caption: "Status Jurídico Verificado (Eixo 5)",
      headers: ["Norma / Marco", "Status real", "Papel no Eixo 5"],
      rows: [
        ["PEC 19/2010 (Brasil)", "Arquivada em 2014", "Histórico legislativo (não vigente)"],
        ["CF/88 Arts. 1º e 6º", "Vigente (Constituição)", "Dignidade e direitos sociais reais"],
        ["Res. ONU 65/309", "Soft law (2011)", "Diretriz de indicadores além do PIB"],
        ["DUDH Arts. 23–24", "Direitos Humanos (1948)", "Trabalho digno, lazer e descanso"],
      ],
    },
    ctas: [
      { label: "Estudar Eixo 5 · Direito e Ética", to: "/ciencia-da-felicidade/eixo-5/aprender", variant: "primary", actionType: "route" },
      { label: "Ver Mapa dos 7 Eixos", to: "/ciencia-da-felicidade/curso", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["O que é a Abordagem das Capacidades?", "Como funciona o Wellbeing Budget?", "Resuma o Eixo 5"],
    sourceNote: "Referência jurídica verificada · Eixo 5.",
  },
  {
    id: "faq-eixo-6-trabalho-nr1",
    question: "Como o Eixo 6 conecta Framework DRIVER, NR-1 Psicossocial e a crítica de Fleming (2024)?",
    shortTitle: "Eixo 6 · Trabalho, DRIVER & NR-1",
    category: "Formação 7 Eixos",
    pageScopes: ["/ciencia-da-felicidade/eixo-6", "/ciencia-da-felicidade/lab/mapa-mental"],
    tags: ["Eixo 6", "DRIVER", "NR-1", "Fleming 2024"],
    icon: "briefcase",
    evidenceLevel: "N1",
    empathyLead: "Bem-estar no trabalho exige redesenho organizacional (NR-1 + DRIVER), não apenas apps individuais.",
    body: "No **Eixo 6**, integramos o modelo **JD-R (Demandas–Recursos)**, a **Segurança Psicológica (Edmondson, 2019)**, os **6 domínios DRIVER** (síntese autoral PT-BR da Oxford/WWM) e a atualização da **NR-1** (inclusão de riscos psicossociais no PGR). Aplicamos a **Trava Fleming (2024, Industrial Relations Journal)**: intervenções focadas apenas no indivíduo, sem corrigir sobrecarga, falta de autonomia ou assédio, têm efeito médio próximo de zero.",
    citations: ["Fleming, 2024", "Edmondson, 2019", "Fan & Schor, 2025 (Nature Human Behaviour)"],
    table: {
      caption: "Ponte DRIVER × Riscos Psicossociais NR-1",
      headers: ["Domínio DRIVER", "Fator de risco evitado (NR-1)", "Ação organizacional"],
      rows: [
        ["D · Direção", "Ambiguidade de papéis", "Prioridades claras e autonomia"],
        ["R · Relações", "Assédio e silêncio defensivo", "Segurança psicológica e escuta"],
        ["V · Vitalidade", "Sobrecarga crônica e burnout", "Dimensionamento real e desconexão"],
        ["R · Reconhecimento", "Injustiça processual", "Critérios transparentes e feedback"],
      ],
    },
    ctas: [
      { label: "Estudar Eixo 6 · Trabalho & NR-1", to: "/ciencia-da-felicidade/eixo-6/aprender", variant: "primary", actionType: "route" },
      { label: "Abrir Mapa Mental DRIVER", to: "/ciencia-da-felicidade/lab/mapa-mental", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["O que diz o estudo da Semana de 4 Dias?", "Como criar segurança psicológica?", "Falar com Facilitador Pedagógico"],
    sourceNote: "Síntese autoral PT-BR (CC BY-NC-ND 4.0) · Trava Fleming (2024) aplicada.",
  },
  {
    id: "faq-eixo-7-whr2025",
    question: "Quais são os achados reais do World Happiness Report 2025 no Eixo 7?",
    shortTitle: "Eixo 7 · WHR 2025 (Caring & Sharing)",
    category: "Formação 7 Eixos",
    pageScopes: ["/ciencia-da-felicidade/eixo-7", "/ciencia-da-felicidade/lab/missoes"],
    tags: ["Eixo 7", "WHR 2025", "Finlândia 7,736", "Harvard Study"],
    icon: "globe",
    evidenceLevel: "N2",
    empathyLead: "O WHR 2025 ('Caring and Sharing') mostra que confiança social e cuidado mútuo são motores centrais do bem-estar.",
    body: "Publicado pelo **Oxford Wellbeing Research Centre**, o **World Happiness Report 2025** avaliou 147 países/territórios na Escala de Cantril (0–10): a **Finlândia** manteve o **1º lugar pelo 8º ano consecutivo (7,736)**. O relatório destaca que subestimamos a bondade real das pessoas (teste da carteira perdida), que **compartilhar refeições** tem forte associação positiva com bem-estar e reforça o **Harvard Study (85+ anos)** de Waldinger & Schulz sobre vínculos protetores.",
    citations: ["Helliwell et al., 2025 (WHR · Oxford)", "Waldinger & Schulz, 2023 (Harvard Study)", "Holt-Lunstad, 2015"],
    table: {
      caption: "Destaques Auditados do Eixo 7 (WHR 2025)",
      headers: ["Indicador", "Achado verificado", "Implicação prática"],
      rows: [
        ["Liderança global", "Finlândia #1 pelo 8º ano (7,736)", "Confiança institucional e social elevam a base"],
        ["Refeições compartilhadas", "Forte preditor de bem-estar subjetivo", "Proteger 1 refeição sem telas por semana"],
        ["Benevolência", "Ajuda a estranhos e doações elevam quem doa", "Cultivar missões prosocial semanais"],
      ],
    },
    ctas: [
      { label: "Estudar Eixo 7 · WHR 2025", to: "/ciencia-da-felicidade/eixo-7/aprender", variant: "primary", actionType: "route" },
      { label: "Praticar em Missões do Bem", to: "/ciencia-da-felicidade/lab/missoes", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Como funciona o contágio social?", "Qual o achado do Harvard Study?", "Abrir Missões do Bem"],
    sourceNote: "Dados verificados do World Happiness Report 2025 (Oxford Wellbeing Research Centre).",
  },

  // ── OS 9 INSTRUMENTOS DO LABORATÓRIO CIENTÍFICO ─────────────────────────────
  {
    id: "faq-lab-hub",
    question: "Como usar os 9 instrumentos do Laboratório Científico e evoluir de Iniciante a Mestre?",
    shortTitle: "Guia dos 9 Instrumentos do Lab",
    category: "Laboratório Científico",
    pageScopes: ["/ciencia-da-felicidade/lab", "/ciencia-da-felicidade/painel"],
    tags: ["Laboratório", "9 Instrumentos", "IFT", "Iniciante a Mestre"],
    icon: "flask",
    evidenceLevel: "PAA",
    empathyLead: "O Laboratório transforma teoria em hábito real por meio de 9 práticas curtas com progressão transparente.",
    body: "Cada instrumento combina **neurociência aplicada**, **evidência científica verificada** e **pontuação IFT consistente** (que valoriza prática real no seu ritmo), guiando você de **Iniciante → Explorador → Praticante → Mestre** em micro-sessões de 2 a 8 minutos.",
    citations: ["Balban et al., 2023 (N1)", "Seligman et al., 2005", "Lally et al., 2010"],
    table: {
      caption: "Escolha rápida por necessidade agora",
      headers: ["Se você precisa de...", "Instrumento recomendado", "Tempo"],
      rows: [
        ["Alívio rápido de tensão", "Respiração Consciente (Suspiro Fisiológico)", "2–5 min"],
        ["Clareza de prioridades", "Roda da Vida PERMA+V (Antes × Agora)", "4 min"],
        ["Treinar olhar positivo", "Diário de Gratidão (Fato + Porquê Causal)", "3 min"],
        ["Consolidar os 7 Eixos", "Mapa Mental + Memória Científica (48 pares)", "5 min"],
      ],
    },
    ctas: [
      { label: "Iniciar Respiração Consciente", to: "/ciencia-da-felicidade/lab/respiracao", variant: "primary", actionType: "route" },
      { label: "Abrir Roda da Vida", to: "/ciencia-da-felicidade/lab/roda-da-vida", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Como funciona o Suspiro Fisiológico?", "Qual a regra dos 66 dias?", "Me dê uma prática de 60s agora"],
    sourceNote: "Laboratório Científico · 9 Instrumentos Integrados ao Ecossistema IFT.",
  },
  {
    id: "faq-lab-respiracao",
    question: "Qual a ciência do Suspiro Fisiológico e qual protocolo respiratório escolher?",
    shortTitle: "Respiração · Suspiro Fisiológico (N1)",
    category: "Laboratório Científico",
    pageScopes: ["/ciencia-da-felicidade/lab/respiracao", "/breathing"],
    tags: ["Suspiro Fisiológico", "Balban 2023 (N1)", "Nervo Vago", "Biofeedback"],
    icon: "wind",
    evidenceLevel: "N1",
    empathyLead: "O Suspiro Fisiológico (dupla inspiração + expiração longa) é o protocolo com maior evidência rápida de redução de alerta.",
    body: "No ensaio clínico randomizado de **Balban, Huberman & Spiegel (2023, Cell Reports Medicine — N1)**, 5 minutos diários de **Suspiro Fisiológico cíclico** superaram meditação mindfulness na melhora de humor e redução da frequência respiratória de repouso. A segunda inspiração curta reabre alvéolos pulmonares, e a expiração prolongada ativa o **freio vagal parassimpático**. Registre seu nível de calma (1–10) antes e depois para acompanhar seu delta real.",
    citations: ["Balban, Huberman & Spiegel, 2023 (Cell Reports Medicine)", "Zaccaro et al., 2018"],
    table: {
      caption: "Qual protocolo escolher nesta sessão",
      headers: ["Protocolo", "Ritmo", "Melhor uso"],
      rows: [
        ["Suspiro Fisiológico (N1)", "2 inspirações + expiração longa", "Estresse agudo e reset rápido"],
        ["Box Breathing", "4–4–4–4", "Foco estável antes de provas/reuniões"],
        ["4–7–8 Relaxante", "4–7–8", "Desaceleração noturna pré-sono"],
        ["Coerente", "5,5s – 5,5s", "Equilíbrio autonômico sustentado"],
      ],
    },
    learningCard: {
      concept: "Suspiro Fisiológico em 3 Ciclos",
      duration: "45s",
      practice: "Inspire fundo pelo nariz até encher ~80%, faça uma segunda puxada curta de ar pelo nariz para completar e solte lentamente pela boca até esvaziar.",
      evidence: "Balban et al. (2023 · N1) — maior redução imediata de ativação fisiológica.",
    },
    ctas: [
      { label: "Praticar Respiração Consciente", to: "/ciencia-da-felicidade/lab/respiracao", variant: "primary", actionType: "route" },
      { label: "Mapear emoção no Termômetro", to: "/ciencia-da-felicidade/lab/termometro", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Quando usar Box vs 4-7-8?", "Como funciona o biofeedback de calma?", "Ligar com o pilar Vitalidade"],
    sourceNote: "Prática educacional de autorregulação (não substitui cuidado médico em crises respiratórias).",
  },
  {
    id: "faq-lab-gratidao",
    question: "Por que o protocolo Três Boas Coisas exige escrever o 'Porquê Causal'?",
    shortTitle: "Gratidão · Fato + Porquê Causal",
    category: "Laboratório Científico",
    pageScopes: ["/ciencia-da-felicidade/lab/gratidao", "/gratitude"],
    tags: ["Gratidão", "Seligman 2005", "Especificidade", "Savoring"],
    icon: "heart",
    evidenceLevel: "N1",
    empathyLead: "Explicar por que algo bom aconteceu é o mecanismo que treina o cérebro a notar agência e vínculo.",
    body: "No estudo clássico de **Seligman et al. (2005)** e na meta-análise de **Davis et al. (2016)**, listas genéricas ('sou grato pela saúde') produzem efeito fraco. O ganho sustentado surge quando você descreve um **fato concreto do dia** + **por que ele aconteceu** (seu esforço, cuidado de alguém ou oportunidade aproveitada). Use o **Medidor de Especificidade Cognitiva** e revisite memórias no **Cofre de Evidências (Savoring)**.",
    citations: ["Seligman et al., 2005", "Davis et al., 2016", "Bryant & Veroff, 2007"],
    learningCard: {
      concept: "Fórmula Fato + Porquê (Três Boas Coisas)",
      duration: "60s",
      practice: "Escreva 1 evento específico de hoje (com nome, hora ou detalhe sensorial) e complete: 'Isso aconteceu porque...'",
      evidence: "Seligman et al. (2005) — 1 semana de prática manteve melhora de humor em follow-up de até 6 meses.",
    },
    ctas: [
      { label: "Abrir Diário de Gratidão", to: "/ciencia-da-felicidade/lab/gratidao", variant: "primary", actionType: "route" },
      { label: "Explorar Eixo 1 · Emoções Positivas", to: "/ciencia-da-felicidade/eixo-1", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Como funciona o Savoring?", "Por que gratidão evita adaptação hedônica?", "Abrir Roda da Vida"],
    sourceNote: "Protocolo baseado em Seligman et al. (2005) e Davis et al. (2016).",
  },
  {
    id: "faq-lab-mapa-mental",
    question: "Como usar o Mapa Mental Interativo e a Interrogação Elaborativa para fixar os 7 Eixos?",
    shortTitle: "Mapa Mental · Codificação Dual",
    category: "Laboratório Científico",
    pageScopes: ["/ciencia-da-felicidade/lab/mapa-mental", "/mindmap"],
    tags: ["Mapa Mental", "Codificação Dual", "Interrogação Elaborativa", "Arrastar"],
    icon: "network",
    evidenceLevel: "N1",
    empathyLead: "Combinar organização visual espacial com síntese própria cria duas vias independentes de memória.",
    body: "Pela **Teoria da Codificação Dual (Paivio, 1990)** e pela **Interrogação Elaborativa (Dunlosky et al., 2013)**, navegar visualmente entre os 4 mapas (PERMA+V, Eixo 1, DRIVER/NR-1 e Eixos 2–5 & 7), **arrastar os ramos para organizar seu próprio modelo mental** e escrever 1 frase conectando o conceito à sua rotina multiplica a retenção de longo prazo.",
    citations: ["Paivio, 1990", "Dunlosky et al., 2013"],
    table: {
      caption: "Recursos interativos do Mapa Mental",
      headers: ["Recurso", "Como usar"],
      rows: [
        ["Bilateral / Constelação", "Alterne entre fluxo horizontal limpo e visão radial anti-colisão"],
        ["Arraste livre (⋮⋮)", "Arraste qualquer ramo (move filhos juntos) ou conceito individual"],
        ["Modo Foco + Tela Ampla", "Isole 1 ramo por vez para reduzir carga cognitiva"],
        ["Interrogação Elaborativa", "Registre sua conexão pessoal (+6 IFT idempotente)"],
      ],
    },
    ctas: [
      { label: "Abrir Mapa Mental", to: "/ciencia-da-felicidade/lab/mapa-mental", variant: "primary", actionType: "route" },
      { label: "Testar Memória Científica (48 pares)", to: "/ciencia-da-felicidade/lab/memoria", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Quais 4 mapas existem aqui?", "O que é Interrogação Elaborativa?", "Como testar minha memória agora?"],
    sourceNote: "Ciência da Aprendizagem aplicada · Paivio (1990) & Dunlosky et al. (2013).",
  },
  {
    id: "faq-lab-termometro",
    question: "O que é Granularidade Emocional e como ler a Matriz Circumplexa 2D (Russell)?",
    shortTitle: "Emoções · Matriz 2D & Granularidade",
    category: "Laboratório Científico",
    pageScopes: ["/ciencia-da-felicidade/lab/termometro", "/emotions"],
    tags: ["Granularidade", "Russell 1980", "Barrett 2017", "Rotulagem Afetiva"],
    icon: "smile",
    evidenceLevel: "N1",
    empathyLead: "Nomear com precisão o que você sente ('apreensivo' vs 'estressado') reduz a reatividade impulsiva.",
    body: "A **Matriz Circumplexa de Russell (1980)** cruza dois eixos biológicos — **Valência** (desagradável ↔ agradável) e **Energia/Ativação** (baixa ↔ alta) — formando 4 quadrantes com **16 emoções granulares** (*Lisa Feldman Barrett, 2017*). Estudos de neuroimagem de **Lieberman et al. (2007)** mostram que a **rotulagem afetiva** (*affect labeling*) atenua a ativação da amígdala e ativa o córtex pré-frontal ventrolateral.",
    citations: ["Russell, 1980", "Barrett, 2017", "Lieberman et al., 2007"],
    table: {
      caption: "Os 4 Quadrantes da Matriz Emocional",
      headers: ["Quadrante", "Exemplos granulares", "Micro-intervenção ideal"],
      rows: [
        ["Alta Energia + Agradável", "Entusiasmado, Inspirado, Grato", "Canalizar em bloco de Flow ou serviço"],
        ["Baixa Energia + Agradável", "Sereno, Contente, Aliviado", "Savoring de 60s para consolidar"],
        ["Alta Energia + Desagradável", "Apreensivo, Frustrado, Sobrecarregado", "3 ciclos de Suspiro Fisiológico"],
        ["Baixa Energia + Desagradável", "Esgotado, Desanimado, Solitário", "Pausa gentil + contato social seguro"],
      ],
    },
    ctas: [
      { label: "Abrir Diário Emocional 2D", to: "/ciencia-da-felicidade/lab/termometro", variant: "primary", actionType: "route" },
      { label: "Praticar Respiração Guiada", to: "/ciencia-da-felicidade/lab/respiracao", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Estou sobrecarregado: o que fazer em 60s?", "Por que intensidade 1–5 importa?", "Ver Desafio 21 Dias"],
    sourceNote: "Instrumento educacional de autoconhecimento emocional (não clínico).",
  },
  {
    id: "faq-lab-desafio-21",
    question: "Hábitos se formam mesmo em 21 dias? O que diz Lally et al. (2010)?",
    shortTitle: "Desafio 21 Dias · Ciência dos 66 Dias",
    category: "Rigor Científico",
    pageScopes: ["/ciencia-da-felicidade/lab/desafio-21", "/challenge21"],
    tags: ["Lally 2010", "66 Dias", "WOOP", "Anti-Recaída"],
    icon: "flame",
    evidenceLevel: "N1",
    empathyLead: "Os 21 dias são o ciclo de ignição — a ciência mostra média de ~66 dias para automatização real.",
    body: "No estudo longitudinal de **Lally et al. (2010, European Journal of Social Psychology)**, o tempo para automatizar um hábito variou de **18 a 254 dias** (mediana de **66 dias**). A boa notícia descoberta pelos autores: **falhar um único dia não destrói a curva de aprendizagem** — o segredo é a regra anti-recaída *'nunca falhe dois dias seguidos'* combinada a gatilhos **WOOP / Se–Então (Oettingen, 2014; Gollwitzer, 1999)**.",
    citations: ["Lally et al., 2010", "Oettingen, 2014 (WOOP)", "Gollwitzer, 1999"],
    learningCard: {
      concept: "Plano Se–Então Anti-Recaída",
      duration: "60s",
      practice: "Complete mentalmente: 'SE eu perder minha prática no horário habitual, ENTÃO farei uma versão de 60 segundos logo após o jantar.'",
      evidence: "Gollwitzer (1999); Lally et al. (2010) — planos de contingência protegem a retomada após falhas isoladas.",
    },
    ctas: [
      { label: "Abrir Desafio 21 Dias", to: "/ciencia-da-felicidade/lab/desafio-21", variant: "primary", actionType: "route" },
      { label: "Criar hipótese comportamental", to: "/ciencia-da-felicidade/lab/hipoteses", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Como funciona o método WOOP?", "Falhei ontem: perdi meu progresso?", "Conectar hábito a um gatilho"],
    sourceNote: "Evidência científica sobre formação de hábitos · Lally et al. (2010).",
  },
  {
    id: "faq-lab-hipoteses-memoria-missoes",
    question: "Como usar Hipóteses (Popper/Tetlock), Memória Científica e Missões do Bem juntos?",
    shortTitle: "Hipóteses, Memória & Missões Sociais",
    category: "Laboratório Científico",
    pageScopes: [
      "/ciencia-da-felicidade/lab/hipoteses",
      "/ciencia-da-felicidade/lab/memoria",
      "/ciencia-da-felicidade/lab/missoes",
      "/hypothesis",
      "/memory",
      "/missions",
    ],
    tags: ["Popper", "Calibração Epistêmica", "48 Pares", "Contágio Social"],
    icon: "sparkles",
    evidenceLevel: "N2",
    empathyLead: "Esses três instrumentos fecham o ciclo científico: memorizar evidências, testar na própria vida e multiplicar na comunidade.",
    body: "Na **Memória Científica**, você consolida **48 pares auditados** dos 7 Eixos com revisão ativa dos erros. No **Laboratório de Hipóteses**, formula experimentos pessoais falseáveis (*Karl Popper*) e acompanha seu **Score de Calibração Epistêmica** (*Tetlock/Brier* — celebrar refutações é tão científico quanto confirmar!). Nas **Missões do Bem**, transforma aprendizado em **contágio social positivo** (*WHR 2025*).",
    citations: ["Popper, 1959", "Tetlock & Gardner, 2015", "WHR 2025 · Caring & Sharing"],
    table: {
      caption: "Tríade de Consolidação e Impacto",
      headers: ["Instrumento", "Princípio científico", "Ganho prático"],
      rows: [
        ["Memória Científica", "Recuperação ativa + revisão de erros", "Domínio dos 7 Eixos (48 pares)"],
        ["Lab de Hipóteses", "Falseabilidade & calibração epistêmica", "Testar hábitos reais em 7–14 dias"],
        ["Missões do Bem", "Prosocialidade e contágio social", "Impacto concreto na rede/comunidade"],
      ],
    },
    ctas: [
      { label: "Abrir Lab de Hipóteses", to: "/ciencia-da-felicidade/lab/hipoteses", variant: "primary", actionType: "route" },
      { label: "Explorar Missões do Bem", to: "/ciencia-da-felicidade/lab/missoes", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Sugira 1 hipótese para o Eixo 1", "Por que refutar uma hipótese é bom?", "Ver Missões de 5 minutos"],
    sourceNote: "Integração de Ciência da Aprendizagem e Empirismo Pessoal · Laboratório IFT.",
  },

  // ── ECOSSISTEMA, COMPARAÇÃO & FACILITADOR HUMANO ────────────────────────────
  {
    id: "faq-ecossistema-2-programas",
    question: "Qual a diferença entre Ciência do Bem-Estar Educacional e Formação 7 Eixos?",
    shortTitle: "Comparativo: 2 Programas em 1 Conta",
    category: "Ecossistema & Escolas",
    pageScopes: ["/", "/ciencia-do-bem-estar", "/ciencia-da-felicidade", "/inicio", "/demonstracao"],
    tags: ["2 Programas", "Yale (Inspiração)", "7 Eixos", "Planos"],
    icon: "book",
    evidenceLevel: "PAA",
    empathyLead: "Os dois programas se complementam em uma única conta unificada — prática diária + formação aprofundada.",
    body: "O **Ciência do Bem-Estar Educacional** (iniciativa brasileira independente inspirada nas pesquisas acadêmicas publicadas por trás do curso mais concorrido de Yale, sem afiliação institucional) foca em **5 módulos, 8 dinâmicas e hábitos de 5–10 min/dia**. Já a **Formação em Ciência da Felicidade (7 Eixos)** oferece o aprofundamento integral em **7 pilares científicos + 9 instrumentos no Laboratório**.",
    citations: ["Santos & Gendler, 2014", "Seligman, 2011", "Instituto Felicidade para Todos"],
    table: {
      caption: "Comparativo Oficial — 1 Conta Unificada",
      headers: ["Dimensão", "Ciência do Bem-Estar", "Formação 7 Eixos"],
      rows: [
        ["Estrutura", "5 Módulos + 8 Dinâmicas", "7 Eixos (35 módulos) + 9 Labs"],
        ["Ritmo ideal", "5–10 min/dia", "20–30 min/módulo"],
        ["Foco central", "Miswanting, Rewirements, WOOP", "PERMA+V, ODS, Economia, SEL, Direito, NR-1, WHR"],
        ["Acesso inicial", "Gratuito sem cartão", "Gratuito no Eixo 1 + Lab aberto"],
      ],
    },
    ctas: [
      { label: "Abrir Formação 7 Eixos", to: "/ciencia-da-felicidade", variant: "primary", actionType: "route" },
      { label: "Ver Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Quais são os planos e valores?", "Como implantar na minha escola?", "Falar com Facilitador Pedagógico"],
    sourceNote: "Plataforma brasileira independente · Sem afiliação ou endosso da Yale University.",
  },
  {
    id: "faq-facilitador-humano",
    question: "Como falar com o Facilitador Pedagógico Humano ou solicitar apoio para turma/escola?",
    shortTitle: "Falar com Facilitador Pedagógico",
    category: "Ecossistema & Escolas",
    pageScopes: ["/", "/ciencia-da-felicidade", "/ciencia-do-bem-estar", "/escolas", "/docente", "/ciencia-da-felicidade/docente"],
    tags: ["Facilitador Humano", "Mentoria", "WhatsApp", "Suporte Pedagógico"],
    icon: "users",
    evidenceLevel: "LGPD",
    empathyLead: "A AlegrIA complementa — nunca substitui — o acolhimento e a mediação do Facilitador Pedagógico Humano.",
    body: "Sempre que desejar aprofundar um projeto pedagógico, adaptar os 7 Eixos para sua turma/equipe ou conversar com uma pessoa real, acesse a aba **Facilitador** no topo desta janela. Enviamos automaticamente o resumo da página onde você está para agilizar o atendimento via **WhatsApp**, **E-mail** ou solicitação de retorno LGPD.",
    citations: ["Diretrizes Éticas da Formação", "LGPD Lei 13.709/2018"],
    table: {
      caption: "Canais de Escalonamento Humano",
      headers: ["Canal", "Uso recomendado", "Atendimento"],
      rows: [
        ["WhatsApp Facilitador", "Dúvidas rápidas de trilha, turma ou projeto", "+55 61 9 9564-8158"],
        ["E-mail Pedagógico", "Propostas escolares, NR-1 e roteiros", "contato@felicidadeparatodos.org"],
        ["Apoio Emocional Agudo", "Acolhimento emergencial 24h (não educacional)", "CVV 188 · SAMU 192"],
      ],
    },
    ctas: [
      { label: "Abrir Portal para Escolas", to: "/escolas", variant: "primary", actionType: "route" },
      { label: "Ver Planos e Licenças", to: "/subscription", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Monte um piloto escolar de 4 semanas", "Quais os valores por aluno?", "Voltar ao conteúdo da página"],
    sourceNote: "Os dados nominais do facilitador da turma podem ser configurados diretamente pela gestão.",
  },
  // ── ACADEMIA DA FELICIDADE · GAMELAB CIENTÍFICO (v4.5) ───────────────────────
  {
    id: "gamelab-atlas-somatico-14",
    question: "Como funciona o Atlas Somático das 14 emoções (Nummenmaa et al., 2014, PNAS) e o Desafio emBODY?",
    shortTitle: "Atlas Somático · 14 Emoções (PNAS 2014)",
    category: "Laboratório Científico",
    pageScopes: ["/artigos-interativos/somatic-emotion-map", "/artigos-interativos", "/academia-felicidade"],
    tags: ["SomaticLab", "Nummenmaa", "PNAS", "emBODY", "14 emoções", "ansiedade", "interocepção", "cores"],
    icon: "flame",
    evidenceLevel: "N1",
    empathyLead: "Seu corpo envia sinais físicos antes mesmo de você conseguir colocar a emoção em palavras!",
    body: "No estudo clássico de **Nummenmaa, Glerean, Hari & Hietanen (2014, PNAS)**, **701 participantes** da Finlândia, Suécia e Taiwan usaram a ferramenta **emBODY** para mapear **14 emoções** (7 básicas e 7 complexas). **Cores quentes (amarelo/laranja/vermelho)** mostram aumento de sensação/ativação (ex.: peito acelerado na ansiedade ou corpo todo aceso na felicidade); **cores frias (azul/ciano)** mostram redução de energia (ex.: braços e pernas na tristeza e depressão). Treinar essa escuta (**interocepção**) permite acionar a regulação corporal cedo.",
    citations: ["Nummenmaa et al., 2014 (PNAS, DOI 10.1073/pnas.1321664111)", "Balban et al., 2023 (Cell Reports Medicine)"],
    table: {
      caption: "Guia Rápido de Leitura Térmica (Aalto University / PNAS)",
      headers: ["Emoção", "Assinatura Térmica", "Comando de 30s"],
      rows: [
        ["Felicidade", "Calor global da cabeça aos pés", "Savoring: guarde 2 detalhes sensoriais"],
        ["Raiva", "Calor forte na cabeça, peito e punhos", "Abra as mãos + 3 expirações 4-6"],
        ["Ansiedade / Medo", "Núcleo quente no peito + pernas/mãos frias", "Pés firmes no chão + Freio Biológico 4-6"],
        ["Tristeza / Depressão", "Esfriamento amplo em membros e corpo", "Luz natural + pedir apoio (ou CVV 188)"],
      ],
    },
    learningCard: {
      concept: "Interocepção & Freio Biológico 4-6",
      duration: "30–60 segundos",
      practice: "Nomeie 1 zona quente ou fria do seu corpo agora e faça 4 ciclos inspirando 4s pelo nariz e expirando 6s pela boca.",
      evidence: "Nummenmaa et al. (2014, PNAS) · Balban et al. (2023)",
    },
    ctas: [
      { label: "Abrir Atlas Somático 14 Emoções", to: "/artigos-interativos/somatic-emotion-map", variant: "primary", actionType: "route" },
      { label: "Praticar Respiração 4-6 no Pilar V", to: "/perma?pillar=V", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Por que ansiedade esfria as pernas?", "Qual a diferença entre Raiva e Medo no mapa?", "Me guie no Freio Biológico 4-6"],
    sourceNote: "Estudo original PNAS (2014) · Uso estritamente educacional (não diagnóstico).",
  },
  {
    id: "gamelab-contagio-3-graus",
    question: "Como funciona a Rede Viva de 3 Graus e o contágio emocional na escola (Fowler & Christakis, 2008)?",
    shortTitle: "Rede Viva · Contágio Social em 3 Graus (BMJ)",
    category: "Laboratório Científico",
    pageScopes: ["/artigos-interativos/christakis-social-contagion", "/artigos-interativos", "/academia-felicidade"],
    tags: ["Contágio Social", "3 Graus", "Fowler", "Christakis", "BMJ", "Dona Cida", "Seu João", "gentileza"],
    icon: "network",
    evidenceLevel: "N2",
    empathyLead: "Aquele 'obrigado, Dona Cida' ou um bom-dia sincero ao Seu João viaja muito mais longe do que parece!",
    body: "Ao analisar a rede social de **4.739 pessoas por 20 anos** (*Framingham Heart Study*), **Fowler & Christakis (2008, BMJ)** observaram que estados de bem-estar se propagam como ondas por até **3 graus de separação**: ~**+15%** em amigos/contatos diretos (1º grau), ~**+10%** em amigos de amigos (2º grau) e ~**+6%** no 3º grau — alcançando pessoas que você nem conhece. **Nota PAA v2.0:** em estudos observacionais, o efeito combina contágio social real, ambiente compartilhado e afinidade (homofilia).",
    citations: ["Fowler & Christakis, 2008 (BMJ, DOI 10.1136/bmj.a2338)", "Waldinger & Schulz, 2023 (Harvard Study)"],
    table: {
      caption: "Efeito Onda na Comunidade Escolar e Familiar",
      headers: ["Grau", "Quem recebe na Rede Viva", "Associação observada"],
      rows: [
        ["1º Grau", "Bia (amiga), Dona Cida (merendeira), Seu João (porteiro), Mãe", "~ +15%"],
        ["2º Grau", "Prof. Marina, Pedro (outra turma), Lucas, Prima Camila", "~ +10%"],
        ["3º Grau", "Dona Clara (vizinha), Turma da Tarde", "~ +6%"],
      ],
    },
    learningCard: {
      concept: "Micro-gesto Pró-Social de 10 Segundos",
      duration: "10 segundos hoje",
      practice: "Olhe nos olhos, chame pelo nome e agradeça alguém do seu cotidiano escolar ou familiar sem olhar o celular.",
      evidence: "Fowler & Christakis (2008, BMJ) · Dunn, Aknin & Norton (2008, Science)",
    },
    ctas: [
      { label: "Abrir Rede Viva 3D", to: "/artigos-interativos/christakis-social-contagion", variant: "primary", actionType: "route" },
      { label: "Treinar Vínculos no Pilar R", to: "/perma?pillar=R", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Explique a nuance sobre homofilia", "Como melhorar o clima da minha turma?", "Me dê um desafio de gentileza hoje"],
    sourceNote: "BMJ (2008) · Simulação educacional aplicada à cultura escolar brasileira.",
  },
  {
    id: "gamelab-observatorio-40-hap",
    question: "O que a ciência atual (2005, 2019 e 2021) diz sobre a Fórmula da Felicidade, os 40% intencionais e o modelo HAP?",
    shortTitle: "Observatório 40% · Trilogia 2005 / 2019 / 2021",
    category: "Rigor Científico",
    pageScopes: ["/artigos-interativos/happiness-formula-nuance", "/artigos-interativos", "/academia-felicidade"],
    tags: ["40%", "50/40/10", "Lyubomirsky", "Brown", "Rohrer", "Sheldon", "HAP", "EAM", "adaptação hedônica"],
    icon: "radar",
    evidenceLevel: "PAA",
    empathyLead: "A fórmula 50/40/10 teve um verdadeiro 'plot twist' científico — e a versão atualizada é ainda melhor para você!",
    body: "Em **2005**, **Lyubomirsky, Sheldon & Schkade** propuseram a heurística 50% genética / 10% circunstâncias / 40% ações intencionais. Em **2020**, **Brown & Rohrer** demonstraram que esses fatores interagem dinamicamente (não são fatias independentes) e que condições dignas importam muito. Em **2021**, **Sheldon & Lyubomirsky** publicaram a revisão oficial (**modelos EAM, HAP e PAM**): ações intencionais seguem como nossa maior alavanca prática (~15% a 40% de margem), mas só duram quando você combina **variedade + apreciação + esforço autêntico** para vencer a adaptação hedônica.",
    citations: [
      "Lyubomirsky, Sheldon & Schkade, 2005 (Rev. Gen. Psychol.)",
      "Brown & Rohrer, 2020 (J. Happiness Studies)",
      "Sheldon & Lyubomirsky, 2021 (J. Positive Psychology)",
    ],
    table: {
      caption: "Evolução das 3 Eras da Fórmula da Felicidade",
      headers: ["Era", "Autores", "Lição central"],
      rows: [
        ["2005", "Lyubomirsky et al.", "Abriu o campo das ações intencionais (50/40/10)"],
        ["2019/2020", "Brown & Rohrer", "Genética × ambiente interagem; contexto importa muito"],
        ["2021+", "Sheldon & Lyubomirsky", "Modelos EAM/HAP: variedade impede adaptação hedônica"],
      ],
    },
    learningCard: {
      concept: "Regra da Variedade HAP",
      duration: "2 minutos",
      practice: "Em vez de repetir mecanicamente a mesma prática, alterne 2 vetores esta semana (ex.: 1 conexão real + 1 pausa de sono/respiração 4-6).",
      evidence: "Sheldon & Lyubomirsky (2021) · DOI 10.1080/17439760.2019.1689421",
    },
    ctas: [
      { label: "Abrir Observatório Holográfico", to: "/artigos-interativos/happiness-formula-nuance", variant: "primary", actionType: "route" },
      { label: "Calibrar minha Build na Arena PERMA+V", to: "/perma", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Por qual dos 6 vetores começar?", "O que é adaptação hedônica?", "Por que evitar positividade tóxica?"],
    sourceNote: "Trilogia auditada PAA v2.0 · Sem promessas mágicas ou culpa individual.",
  },
  {
    id: "gamelab-arena-perma-bosses",
    question: "Como funcionam os Bosses Cotidianos, o Pilar em Recarga e a gamificação ética SDT na Academia da Felicidade?",
    shortTitle: "Arena PERMA+V · Bosses & Gamificação Ética SDT",
    category: "Laboratório Científico",
    pageScopes: ["/perma", "/academia-felicidade", "/ciencia-do-bem-estar"],
    tags: ["Arena PERMA", "Bosses", "Scroll Infinito", "Procrastinação", "SDT", "Escudo de Constância", "Quick Quest"],
    icon: "sparkles",
    evidenceLevel: "N1",
    empathyLead: "A ideia aqui é usar o melhor dos games — clareza, feedback e diversão — sem nenhum truque viciante ou culpa!",
    body: "A **Arena PERMA+V** transforma os 6 pilares de **Seligman (2011)** em **arquétipos jogáveis** para enfrentar desafios reais da rotina adolescente (*Loop do Scroll Infinito*, *Procrastinação Perfeccionista*, *Modo Zumbi*) com **Missões Relâmpago de 60–90s**. Toda a gamificação segue a **Teoria da Autodeterminação (Deci & Ryan, 2000)**: foco em autonomia, competência e vínculo, **Escudo de Constância** que protege contra culpa em dias difíceis e teto ético de multiplicador (1,5x).",
    citations: ["Seligman, 2011 (Flourish)", "Deci & Ryan, 2000 (Self-Determination Theory)", "Oettingen, 2014 (WOOP)"],
    learningCard: {
      concept: "Primeiro Dominó de 90 Segundos",
      duration: "90 segundos",
      practice: "Escolha seu Pilar em Recarga no Radar, inicie o cronômetro da Missão Relâmpago e faça apenas os primeiros 90 segundos sem buscar perfeição.",
      evidence: "Gollwitzer & Sheeran (2006, d = 0,65) · Deci & Ryan (2000)",
    },
    ctas: [
      { label: "Entrar na Arena PERMA+V", to: "/perma", variant: "primary", actionType: "route" },
      { label: "Abrir Hub Academia da Felicidade", to: "/academia-felicidade", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Como derrotar o Scroll Infinito?", "Me guie no Reset Vagal 4-6", "Como usar o plano SE-ENTÃO (WOOP)?"],
    sourceNote: "Gamificação Ética SDT · LGPD Art. 14.",
  },
  {
    id: "gamelab-esteira-hedonica-savoring",
    question: "Como vencer a Esteira Hedônica usando Reset de Contraste de 48h, Antecipação e Savoring 3×?",
    shortTitle: "Arena Hedônica · 4 Power-Ups & 6 Estudos (Pilar P)",
    category: "Laboratório Científico",
    pageScopes: ["/artigos-interativos/hedonic-treadmill-savoring", "/artigos-interativos", "/academia-felicidade"],
    tags: ["Esteira Hedônica", "Savoring", "Reset 48h", "Chocolate", "Quoidbach", "Kumar", "Van Boven", "Gilovich", "Ter vs Viver"],
    icon: "sparkles",
    evidenceLevel: "N1",
    empathyLead: "O celular novo vira 'só o celular' antes da segunda parcela — mas a ciência tem 4 freios práticos para a Esteira Hedônica!",
    body: "A **Adaptação Hedônica** (**Brickman & Campbell, 1971**) faz o cérebro recalibrar rápido qualquer objeto estático. Na **Arena Hedônica**, quatro alavancas comprovadas mudam a curva: (1) **Experiências compartilhadas** (**Van Boven & Gilovich, 2003**) viram identidade e sofrem menos comparação; (2) **Antecipação consciente** (**Kumar, Killingsworth & Gilovich, 2014**) gera prazer já antes do evento; (3) **Savoring 3×** (**Bryant & Veroff, 2007**) prolonga o momento; e (4) **Reset de Contraste de 48h** (**Quoidbach & Dunn, 2013**, experimento do chocolate) reacende o prazer ao pausar temporariamente um estímulo automático.",
    citations: [
      "Kumar, Killingsworth & Gilovich, 2014 (Psych. Science)",
      "Quoidbach & Dunn, 2013 (SPPS · Chocolate)",
      "Van Boven & Gilovich, 2003 (JPSP)",
      "Bryant & Veroff, 2007 (Savoring)",
    ],
    table: {
      caption: "Os 4 Power-Ups Científicos Anti-Esteira",
      headers: ["Power-Up", "O que faz", "Estudo"],
      rows: [
        ["Antecipação (T-2s)", "Cria prazer durante a espera por vivências", "Kumar et al. (2014)"],
        ["Câmera Mental (Savoring 3×)", "Absorve sons/cores sem filtrar pela tela", "Bryant & Veroff (2007)"],
        ["Experiência Compartilhada", "Constrói memória e reduz comparação tóxica", "Van Boven & Gilovich (2003)"],
        ["Reset de Contraste 48h", "Pausa voluntária devolve gosto de 1ª vez", "Quoidbach & Dunn (2013)"],
      ],
    },
    learningCard: {
      concept: "Experimento Reset de Contraste 48h + Foto Mental",
      duration: "30s hoje + 48h de teste",
      practice: "Escolha 1 prazer que virou automático (doce, jogo ou feed) para pausar 48h e, no retorno, faça uma foto mental de 15s sem celular.",
      evidence: "Quoidbach & Dunn (2013, DOI 10.1177/1948550612473489) · Bryant & Veroff (2007)",
    },
    ctas: [
      { label: "Jogar Arena Hedônica (4 Duelos)", to: "/artigos-interativos/hedonic-treadmill-savoring", variant: "primary", actionType: "route" },
      { label: "Treinar Savoring no Pilar P", to: "/perma?pillar=P", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Explique o experimento do chocolate", "Por que experiências vencem objetos?", "Qual o lado bom da adaptação?"],
    sourceNote: "Nuance PAA v2.0: adaptação hedônica também nos protege após perdas; o objetivo é aplicá-la com consciência.",
  },
  {
    id: "gamelab-harvard-85-social-fitness",
    question: "O que 85 anos do Estudo de Harvard revelam sobre colesterol vs. vínculos, Aptidão Social e Protocolo WISER?",
    shortTitle: "Estudo de Harvard (85 Anos) · Aptidão Social & WISER",
    category: "Laboratório Científico",
    pageScopes: ["/artigos-interativos/harvard-85-years-life-sim", "/artigos-interativos", "/academia-felicidade"],
    tags: ["Harvard", "85 anos", "Waldinger", "Schulz", "Vaillant", "Holt-Lunstad", "WISER", "Aptidão Social", "colesterol", "solidão", "solitude"],
    icon: "users",
    evidenceLevel: "N1",
    empathyLead: "Plot twist dos 85 anos de Harvard: vínculos confiáveis são o melhor plano de saúde para o cérebro e o coração!",
    body: "Desde **1938**, o **Estudo de Harvard** (*Grant & Glueck Study*; **Vaillant, 2012**; **Waldinger & Schulz, 2023**) descobriu que a **satisfação nos relacionamentos aos 50 anos** previu saúde física e lucidez aos **80 anos melhor do que o colesterol**. Meta-análises globais de **Holt-Lunstad et al. (2010, 148 estudos / ~308k pessoas; 2015, 3,4M pessoas)** confirmam **+50% de sobrevida** com vínculos fortes, enquanto solidão (+26%) e isolamento (+29%) desgastam o organismo. Por isso Harvard propõe **Aptidão Social** (treino ativo de laços) e o **Protocolo WISER** (*Watch, Interpret, Select, Engage, Reflect*) para reparar conflitos.",
    citations: [
      "Waldinger & Schulz, 2023 (The Good Life · Harvard)",
      "Holt-Lunstad et al., 2010 (PLOS Medicine)",
      "Holt-Lunstad et al., 2015 (Persp. Psych. Sci.)",
      "Vaillant, 2012 (Triumphs of Experience)",
    ],
    table: {
      caption: "Protocolo WISER de Harvard para Conflitos Reais",
      headers: ["Passo", "Ação prática", "Na vida adolescente"],
      rows: [
        ["W · Watch", "Observar o fato sem pânico", "Separar resposta seca de 'ele me odeia'"],
        ["I · Interpret", "Gerar 2 hipóteses gentis", "Pode estar cansado ou preocupado com prova"],
        ["S · Select", "Escolher resposta pró-vínculo", "Perguntar direto em vez de mandar indireta"],
        ["E · Engage", "Falar em 1ª pessoa com calma", "'Te senti quieto hoje, tá tudo bem?'"],
        ["R · Reflect", "Aprender com o reparo", "Notar como a conversa fortaleceu a confiança"],
      ],
    },
    learningCard: {
      concept: "Micro-Missão de Aptidão Social (60 Segundos)",
      duration: "60 segundos hoje",
      practice: "Envie uma mensagem curta e genuína de 2 linhas dizendo 'lembrei de você' ou agradecendo algo específico a alguém da sua Matriz das 3h da Manhã.",
      evidence: "Waldinger & Schulz (2023) · Holt-Lunstad et al. (2010, DOI 10.1371/journal.pmed.1000316)",
    },
    ctas: [
      { label: "Jogar Encruzilhadas 18→85 Anos", to: "/artigos-interativos/harvard-85-years-life-sim", variant: "primary", actionType: "route" },
      { label: "Treinar Vínculos no Pilar R", to: "/perma?pillar=R", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Diferença entre solidão e solitude", "Qual a limitação histórica (PAA)?", "Me ajude a usar o WISER agora"],
    sourceNote: "PAA v2.0: coorte original de 1938 começou masculina em Boston e foi depois expandida para parceiras e 1.300+ descendentes, replicada globalmente.",
  },
  {
    id: "gamelab-illusions-gijoe-podium",
    question: "Por que medalhistas de bronze sorriem mais que os de prata e o que é a Falácia G.I. Joe?",
    shortTitle: "Museu de Ilusões · Pódio Olímpico & Falácia G.I. Joe",
    category: "Laboratório Científico",
    pageScopes: ["/artigos-interativos/cognitive-illusions-miswanting", "/artigos-interativos", "/academia-felicidade"],
    tags: ["Ebbinghaus", "Müller-Lyer", "bronze", "prata", "Medvec", "G.I. Joe", "miswanting", "comparação social", "travas ambientais"],
    icon: "brain",
    evidenceLevel: "N1",
    empathyLead: "Seu cérebro julga conquistas como uma ilusão óptica: tudo depende do ponto de referência!",
    body: "Em **Medvec, Madey & Gilovich (1995, JPSP)**, medalhistas olímpicos de **bronze** demonstraram mais alegria imediata do que os de **prata** por causa do *pensamento contrafactual*: o bronze celebra 'quase fiquei sem medalha', enquanto a prata sofre com 'quase fui ouro'. E pela **Falácia G.I. Joe (Santos & Gendler, 2014)**, apenas SABER que redes sociais têm filtro não desliga a comparação automática — é preciso aplicar **3 Travas Ambientais** (curar o feed, criar fricção na tela e comparar você com você de 30 dias atrás).",
    citations: [
      "Medvec, Madey & Gilovich, 1995 (JPSP · DOI 10.1037/0022-3514.69.4.603)",
      "Wilson & Gilbert, 2005 (Affective Forecasting)",
      "Santos & Gendler, 2014 (G.I. Joe Fallacy)",
      "Vogel et al., 2014 (Social Media Comparison)",
    ],
    learningCard: {
      concept: "Protocolo de 3 Travas Ambientais (Anti-G.I. Joe)",
      duration: "3 minutos hoje",
      practice: "Silencie 5 contas que disparam comparação vazia, tire redes de rolagem infinita da 1ª tela e anote 1 habilidade sua melhor hoje do que há 30 dias.",
      evidence: "Santos & Gendler (2014) · Vogel et al. (2014)",
    },
    ctas: [
      { label: "Explorar Museu de Ilusões", to: "/artigos-interativos/cognitive-illusions-miswanting", variant: "primary", actionType: "route" },
      { label: "Treinar Propósito no Pilar M", to: "/perma?pillar=M", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Como funciona o Efeito Medalhista de Prata?", "O que é Miswanting?", "Me dê 1 exercício de régua interna"],
    sourceNote: "Nuance PAA v2.0: segurança básica e dignidade importam de verdade (Killingsworth et al., 2023); miswanting refere-se a superestimar status infinito.",
  },
  {
    id: "gamelab-attention-radar-dmn-flow",
    question: "Por que a mente divaga 46,9% do tempo, o que é a DMN e como entrar em Flow?",
    shortTitle: "Radar de Atenção Plena · Science 46,9%, DMN & Flow",
    category: "Laboratório Científico",
    pageScopes: ["/artigos-interativos/wandering-mind-attention", "/artigos-interativos", "/academia-felicidade"],
    tags: ["divagação", "46,9%", "Killingsworth", "DMN", "Rede de Modo Padrão", "Mark 2008", "23 minutos", "Flow", "Csikszentmihalyi", "âncora 3-2-1"],
    icon: "compass",
    evidenceLevel: "N1",
    empathyLead: "Se sua mente vive com 12 abas abertas, a ciência mostra exatamente como recuperar o leme!",
    body: "No estudo clássico da *Science*, **Killingsworth & Gilbert (2010)** mostraram via *Experience Sampling* que divagamos **46,9% do tempo** e nos sentimos mais felizes quando estamos presentes. Cada notificação cobra ~**23 minutos** de custo cognitivo de retomada (**Mark, Gudith & Klocke, 2008**). A **Rede de Modo Padrão (DMN)** é ótima para criatividade intencional (**Smallwood & Schooler, 2015**), mas drena humor quando vira ruminação involuntária — por isso a **Âncora 3-2-1 (60s)** e o equilíbrio **Desafio × Habilidade (Flow, Csikszentmihalyi)** restauram foco e prazer.",
    citations: [
      "Killingsworth & Gilbert, 2010 (Science · DOI 10.1126/science.1192439)",
      "Mark, Gudith & Klocke, 2008 (ACM CHI · DOI 10.1145/1357054.1357072)",
      "Smallwood & Schooler, 2015 (Annu. Rev. Psychol.)",
      "Csikszentmihalyi, 1990 (Flow)",
    ],
    learningCard: {
      concept: "Âncora Sensorial 3-2-1 (60 Segundos)",
      duration: "60 segundos",
      practice: "Perceba 3 sons ao redor (20s), sinta 2 apoios físicos no corpo (20s) e faça 1 expiração longa 4-6 (20s) antes de começar um bloco de foco sem alertas.",
      evidence: "Killingsworth & Gilbert (2010) · Smallwood & Schooler (2015)",
    },
    ctas: [
      { label: "Abrir Radar de Atenção Plena", to: "/artigos-interativos/wandering-mind-attention", variant: "primary", actionType: "route" },
      { label: "Treinar Engajamento no Pilar E", to: "/perma?pillar=E", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Divagar é sempre ruim?", "Como calibrar Desafio × Habilidade?", "Monte um bloco de 25 min de foco"],
    sourceNote: "Nuance PAA v2.0: divagação deliberada/criativa difere de ruminação ansiosa involuntária.",
  },
  {
    id: "gamelab-woop-if-then-architecture",
    question: "Como o método WOOP, planos SE-ENTÃO e design de ambiente vencem a fantasia pura?",
    shortTitle: "Estúdio Arquiteto WOOP · Contraste Mental & SE-ENTÃO",
    category: "Laboratório Científico",
    pageScopes: ["/artigos-interativos/woop-if-then-architecture", "/artigos-interativos", "/academia-felicidade"],
    tags: ["WOOP", "Oettingen", "Gollwitzer", "SE-ENTÃO", "fantasia", "contraste mental", "Wood & Neal", "fricção", "66 dias", "Lally"],
    icon: "flame",
    evidenceLevel: "N1",
    empathyLead: "Constância não nasce de força de vontade infinita — nasce de arquitetura comportamental inteligente!",
    body: "**Oettingen & Mayer (2002, JPSP)** provaram que fantasiar só o final feliz relaxa a energia fisiológica e reduz a ação. O método **WOOP** (*Wish, Outcome, Obstacle, Plan*) une inspiração ao obstáculo interno real e acopla um gatilho **SE-ENTÃO** (*Implementation Intentions*, **Gollwitzer & Sheeran, 2006**, 94 estudos, efeito médio-alto **d = 0,65**). Somado ao **Design de Fricção Ambiental (Wood & Neal, 2007)** e à paciência realista da mediana de **66 dias (Lally et al., 2010)** — onde falhar 1 dia NÃO zera o hábito — suas metas finalmente saem do papel.",
    citations: [
      "Oettingen & Mayer, 2002 (JPSP · DOI 10.1037/0022-3514.83.5.1198)",
      "Gollwitzer & Sheeran, 2006 (94 estudos · d = 0,65)",
      "Wood & Neal, 2007 (Psychol. Rev. · DOI 10.1037/0033-295X.114.4.843)",
      "Lally et al., 2010 (Eur. J. Soc. Psychol. · 66 dias)",
    ],
    learningCard: {
      concept: "Cartão WOOP + Regra dos 20 Segundos",
      duration: "2 minutos hoje",
      practice: "Escreva 'SE [obstáculo interno], ENTÃO [micro-ação de 2 min]' e deixe o celular a +20s de distância enquanto o caderno já fica aberto na mesa.",
      evidence: "Oettingen (2014) · Gollwitzer & Sheeran (2006) · Wood & Neal (2007)",
    },
    ctas: [
      { label: "Montar meu Cartão WOOP", to: "/artigos-interativos/woop-if-then-architecture", variant: "primary", actionType: "route" },
      { label: "Treinar Realizações no Pilar A", to: "/perma?pillar=A", variant: "secondary", actionType: "route" },
    ],
    quickReplies: ["Avalie meu gatilho SE-ENTÃO", "Por que 66 dias e não 21?", "Como reduzir fricção para estudar?"],
    sourceNote: "PAA v2.0: metas WOOP funcionam melhor quando escolhidas com autonomia pelo estudante e ajustadas à sua realidade.",
  },
];

const PT_STOPWORDS = new Set([
  "como",
  "funciona",
  "funcionam",
  "qual",
  "quais",
  "para",
  "pelo",
  "pela",
  "com",
  "sem",
  "que",
  "uma",
  "uns",
  "umas",
  "sobre",
  "entre",
  "mais",
  "menos",
  "pode",
  "posso",
  "quero",
  "esta",
  "este",
  "isso",
  "aqui",
  "onde",
  "quando",
  "porque",
  "por",
]);

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function getCuratedEntriesForPage(pathname: string): CuratedKnowledgeEntry[] {
  const path = (pathname || "/").toLowerCase();
  const scored = CURATED_KNOWLEDGE_BANK.map((entry) => {
    let score = 0;
    for (const scope of entry.pageScopes) {
      const s = scope.toLowerCase();
      if (path === s) score = Math.max(score, 100 + s.length);
      else if (s !== "/" && path.startsWith(s)) score = Math.max(score, 50 + s.length);
      else if (s === "/" && path === "/") score = Math.max(score, 60);
    }
    return { entry, score };
  });

  const direct = scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.entry);

  if (direct.length >= 3) return direct;
  const ids = new Set(direct.map((e) => e.id));
  const extras = CURATED_KNOWLEDGE_BANK.filter((e) => !ids.has(e.id)).slice(0, 4 - direct.length);
  return [...direct, ...extras];
}

/**
 * Busca híbrida local sobre o Banco Curado + Corpus Canônico RAG (100% PAA v2.0).
 * Usada tanto na aba "Guia da Página & RAG" quanto como respaldo transparente em indisponibilidade.
 */
export function matchCuratedKnowledgeAnswer(
  query: string,
  pathname: string,
): { entry: CuratedKnowledgeEntry; ragSnippetCount: number } {
  const normQ = normalizeText(query);
  const tokens = normQ
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !PT_STOPWORDS.has(t));
  const path = (pathname || "/").toLowerCase();

  let bestEntry = getCuratedEntriesForPage(pathname)[0] ?? CURATED_KNOWLEDGE_BANK[0];
  let bestScore = -1;

  for (const entry of CURATED_KNOWLEDGE_BANK) {
    const haystack = normalizeText(
      `${entry.question} ${entry.shortTitle} ${entry.tags.join(" ")} ${entry.body} ${entry.citations.join(" ")}`,
    );
    const normTags = normalizeText(entry.tags.join(" "));
    const normQuestion = normalizeText(entry.question);

    let score = 0;
    for (const token of tokens) {
      if (haystack.includes(token)) score += 3;
      if (normTags.includes(token)) score += 6;
      if (normQuestion.includes(token)) score += 5;
    }

    // Specific route match gives stronger signal than broad parent prefix
    let routeBonus = 0;
    for (const scope of entry.pageScopes) {
      const s = scope.toLowerCase();
      if (path === s) routeBonus = Math.max(routeBonus, 6);
      else if (s !== "/" && path.startsWith(s)) routeBonus = Math.max(routeBonus, 2);
    }
    score += routeBonus;

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  // Enrich dynamically from the full canonical RAG corpus when the user asks a specific concept
  const ragHits = searchCanonicalKnowledge({ query, limit: 3 });
  if (bestScore < 6 && ragHits.length > 0) {
    const top = ragHits[0];
    return {
      ragSnippetCount: ragHits.length,
      entry: {
        id: `rag-hit-${top.id}`,
        question: query,
        shortTitle: top.title,
        category: "Rigor Científico",
        pageScopes: [pathname],
        tags: [
          ...top.permaPillars.map((p) => `PERMA ${p}`),
          ...top.axisNumbers.map((a) => `Eixo ${a}`),
          top.evidenceLevel,
        ].slice(0, 4),
        icon: "book",
        evidenceLevel: top.evidenceLevel === "N1" || top.evidenceLevel === "N2" ? top.evidenceLevel : "PAA",
        empathyLead: `Encontrei referência direta no acervo científico da Formação: ${top.title}.`,
        body: top.summaryPtBr,
        citations: [top.citation],
        table: {
          caption: "Referências encontradas no Acervo Científico",
          headers: ["Referência", "Nível", "Fonte / Síntese"],
          rows: ragHits.map((r) => [r.title.slice(0, 42), r.evidenceLevel, r.citation.slice(0, 56)]),
        },
        ctas: bestEntry.ctas,
        quickReplies: bestEntry.quickReplies,
        sourceNote: `Acervo Científico da Formação (${ragHits.length} referências verificadas).`,
      },
    };
  }

  return { entry: bestEntry, ragSnippetCount: ragHits.length };
}
