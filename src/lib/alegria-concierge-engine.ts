import {
  DRIVER_DOMAINS_AUTHORIAL,
  LEGAL_RIGHTS_ANCHORS,
  searchCanonicalKnowledge,
} from "@/lib/knowledge";

export type ConciergeMode = "trilha" | "comparar" | "escolas";

export interface ConciergeTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ConciergeLearningCard {
  concept: string;
  practice: string;
  evidence: string;
}

export interface ConciergeCta {
  label: string;
  to: string;
  variant: "primary" | "secondary" | "outline";
  actionType?: "route" | "scroll" | "lead";
}

export interface ConciergeMessage {
  id: string;
  role: "assistant" | "user";
  empathyLead?: string;
  body: string;
  table?: ConciergeTable;
  learningCard?: ConciergeLearningCard;
  ctas?: ConciergeCta[];
  quickReplies?: string[];
  showInlineLead?: boolean;
  isCrisisGuardrail?: boolean;
  sourceNote?: string;
}

const CRISIS_PATTERNS = [
  /suic[ií]d/i,
  /me\s+matar/i,
  /acabar\s+com\s+(a\s+)?(minha\s+)?vida/i,
  /auto\s?mutila/i,
  /me\s+cortar/i,
  /n[aã]o\s+quero\s+mais\s+viver/i,
  /desistir\s+de\s+viver/i,
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function createWelcomeMessage(mode: ConciergeMode = "trilha"): ConciergeMessage {
  if (mode === "comparar") {
    return buildCompareAppsResponse();
  }
  if (mode === "escolas") {
    return buildSchoolsResponse();
  }
  return {
    id: "welcome-trilha",
    role: "assistant",
    empathyLead: "Olá! Sou a AlegrIA, guia instrucional do portal Minha Felicidade.",
    body: "Reunimos dois programas baseados em evidências científicas em uma única casa — ambos abertos para você explorar antes mesmo de criar sua conta.",
    table: {
      caption: "Visão executiva dos 2 programas no Minha Felicidade",
      headers: ["Programa", "Foco principal", "Ritmo ideal"],
      rows: [
        [
          "Ciência do Bem-Estar Educacional",
          "Inspirado no curso mais concorrido de Yale: 5 módulos, 8 dinâmicas ativas e 12+ ferramentas",
          "5–10 min/dia",
        ],
        [
          "Curso 7 Eixos",
          "Formação integral em 7 pilares científicos e projeto de vida",
          "20–30 min/eixo",
        ],
      ],
    },
    ctas: [
      { label: "Explorar Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "primary", actionType: "route" },
      { label: "Explorar Curso 7 Eixos", to: "/ciencia-da-felicidade", variant: "secondary", actionType: "route" },
    ],
    quickReplies: [
      "Comparar os 2 apps em detalhe",
      "Sou gestor escolar ou docente",
      "Quero receber o Guia PERMA+V",
    ],
    sourceNote: "Solução educacional brasileira independente · Baseada em literatura científica publicada (sem afiliação à Yale University).",
  };
}

export function buildCompareAppsResponse(): ConciergeMessage {
  return {
    id: `cmp-${Date.now()}`,
    role: "assistant",
    empathyLead: "Ótima pergunta — os dois programas foram projetados para se complementarem.",
    body: "Enquanto o Ciência do Bem-Estar Educacional (inspirado no curso mais concorrido da história de Yale) ativa 8 dinâmicas gamificadas e hábitos diários, o Curso Ciência da Felicidade aprofunda os 7 Eixos de formação humana.",
    table: {
      caption: "Matriz comparativa — conta unificada Minha Felicidade",
      headers: ["Dimensão", "Ciência do Bem-Estar Educacional", "Curso 7 Eixos"],
      rows: [
        ["Inspiração", "Fenômeno acadêmico da Ciência do Bem-Estar (Yale), em modelo autoral brasileiro", "Formação completa em 7 pilares de florescimento"],
        ["Recursos", "5 módulos, Quiz Adaptativo, Flashcards, Simulador, Debate, AlegrIA e 12+ ferramentas", "Aulas, vídeos selecionados, exercícios e desafios"],
        ["Público", "Pessoas, jovens, escolas e organizações", "Estudantes, docentes, famílias e equipes"],
        ["Exploração", "Aberto em /ciencia-do-bem-estar", "Aberto em /ciencia-da-felicidade"],
      ],
    },
    learningCard: {
      concept: "Efeito Teoria + Micro-Hábito (Fogg B=MAP)",
      practice: "Explore os 5 módulos e dinâmicas do Bem-Estar Educacional no dia a dia e avance 1 eixo do Curso 7 Eixos por semana.",
      evidence: "Fredrickson (2003) & Waldinger — consistência de micro-práticas amplia resiliência emocional.",
    },
    ctas: [
      { label: "Explorar Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "primary", actionType: "route" },
      { label: "Abrir Eixo 1 do Curso 7 Eixos", to: "/ciencia-da-felicidade/eixo-1", variant: "outline", actionType: "route" },
    ],
    quickReplies: [
      "Como funcionam os planos?",
      "Quais são os 7 Eixos do curso?",
      "Fazer teste PERMA+V na página",
    ],
  };
}

export function buildSchoolsResponse(): ConciergeMessage {
  return {
    id: `esc-${Date.now()}`,
    role: "assistant",
    empathyLead: "Educadores e gestores têm um fluxo dedicado e aderente à LGPD.",
    body: "Escolas e redes utilizam o ecossistema para combinar formação docente (Curso 7 Eixos) com acompanhamento socioemocional seguro para estudantes e turmas — sem expor dados sensíveis individuais.",
    table: {
      caption: "Arquitetura para Escolas e Redes de Ensino",
      headers: ["Camada", "O que entrega", "Governança"],
      rows: [
        ["Estudantes", "Trilhas lúdicas, quizzes e micro-práticas de 5 min", "Consentimento LGPD Art. 14"],
        ["Docentes", "Curso 7 Eixos + dinâmicas prontas para sala de aula", "Acesso unificado"],
        ["Gestão", "Indicadores agregados com supressão de privacidade", "Zero exposição individual"],
      ],
    },
    learningCard: {
      concept: "Evidência em Aprendizagem Socioemocional (SEL)",
      practice: "Comece por um piloto de 4 semanas com 1 turma usando 10 min no início da aula + Eixo 1 para professores.",
      evidence: "Schonert-Reichl et al. (2015) registraram +15% em matemática e +24% em conduta pró-social com práticas estruturadas.",
    },
    ctas: [
      { label: "Explorar Portal para Escolas", to: "/escolas", variant: "primary", actionType: "route" },
      { label: "Solicitar diagnóstico institucional", to: "#captacao-leads", variant: "secondary", actionType: "lead" },
    ],
    quickReplies: [
      "Quero receber proposta por e-mail",
      "Como funciona a LGPD para menores?",
      "Comparar plano individual e escola",
    ],
  };
}

export function buildSevenAxesResponse(): ConciergeMessage {
  return {
    id: `eixos-${Date.now()}`,
    role: "assistant",
    empathyLead: "O Curso Ciência da Felicidade organiza a ciência do florescimento em 7 Eixos oficiais.",
    body: "Cada eixo conta com 5 módulos e **10 dinâmicas ativas** (4 ciclos: Compreender, Consolidar, Aplicar e Criar), somando 915 IFT por módulo com referências científicas auditadas.",
    table: {
      caption: "Mapa Oficial dos 7 Eixos da Ciência da Felicidade",
      headers: ["Eixo", "Tema central e referências"],
      rows: [
        ["1 · Florescimento Humano", "PERMA+V (Seligman), SPIRE, Broaden-and-Build e VanderWeele (PNAS)"],
        ["2 · Desenvolvimento Sustentável", "17 ODS, Biofilia (120 min/sem — White et al., 2019), FIB e Cidades Felizes"],
        ["3 · Progresso Socioeconômico", "Produtividade em campo (+13% — Bellet et al., 2024), Flow, PsyCap HERO e ROI 4:1"],
        ["4 · Educação para a Felicidade", "Educação Positiva (GGS), CASEL (Durlak 2011; Cipriano 2023), MindUP e Forças VIA"],
        ["5 · Direito Constitucional", "EUA 1776, Butão, Capacidades (Nussbaum & Sen), Ott (2010) e Wellbeing Budget"],
        ["6 · Felicidade no Trabalho", "Burnout (OMS CID-11; JD-R), Segurança Psicológica (Edmondson) e Cultura Positiva"],
        ["7 · Relatório Mundial 2025", "WHR 2025 Caring and Sharing (Finlândia 7,736 #1), Harvard Study e Beyond GDP"],
      ],
    },
    ctas: [
      { label: "Entrar no Curso 7 Eixos", to: "/ciencia-da-felicidade", variant: "primary", actionType: "route" },
      { label: "Começar pelo Eixo 1", to: "/ciencia-da-felicidade/eixo-1", variant: "outline", actionType: "route" },
    ],
    quickReplies: [
      "Comparar Curso com Bem-Estar",
      "Quanto tempo preciso por dia?",
      "Receber o Guia PERMA+V grátis",
    ],
  };
}

export function buildPricingResponse(): ConciergeMessage {
  return {
    id: `planos-${Date.now()}`,
    role: "assistant",
    empathyLead: "Você pode começar hoje sem cartão de crédito e evoluir no seu ritmo.",
    body: "Nossa escada de valor permite experimentar gratuitamente o ecossistema unificado antes de assinar recursos avançados ou implantar em uma escola/organização. Para propostas personalizadas, fale também no **WhatsApp +55 61 9 9564-8158**.",
    table: {
      caption: "Planos Transparentes Minha Felicidade",
      headers: ["Plano", "Investimento", "Inclui"],
      rows: [
        ["Conta Gratuita", "R$ 0 (sem cartão)", "Acesso inicial aos 2 apps, Módulo 1, Eixo 1 e Teste PERMA+V"],
        ["Aluno Completo", "R$ 29/mês ou R$ 279/ano", "5 Módulos, 8 dinâmicas, 12+ ferramentas, Curso 7 Eixos e AlegrIA"],
        ["Família & Mentoria", "R$ 49/mês", "Até 4 perfis familiares + acompanhamento parental seguro"],
        ["Escolas & Redes", "R$ 19 a R$ 7/aluno/mês", "Formação docente nos 7 Eixos + painel LGPD Art. 14 (até 75% off)"],
      ],
    },
    ctas: [
      { label: "Criar conta gratuita", to: "/auth?redirect=/inicio", variant: "primary", actionType: "route" },
      { label: "Ver planos e assinatura", to: "/subscription", variant: "secondary", actionType: "route" },
    ],
    quickReplies: [
      "Quero plano para minha escola",
      "Falar com atendente no WhatsApp",
      "Receber guia gratuito por e-mail",
    ],
  };
}

export function buildFiveModulesResponse(): ConciergeMessage {
  return {
    id: `modulos-${Date.now()}`,
    role: "assistant",
    empathyLead: "O Ciência do Bem-Estar Educacional organiza a Psicologia Positiva em 5 Módulos práticos.",
    body: "Iniciativa brasileira independente inspirada nas pesquisas do curso mais concorrido de Yale (Santos, 2018), combina aulas curtas, **8 dinâmicas ativas** e **12+ ferramentas cotidianas** para superar a Falácia de G.I. Joe (Santos & Gendler, 2014).",
    table: {
      caption: "Os 5 Módulos do Ciência do Bem-Estar Educacional",
      headers: ["Módulo", "Fundamento científico"],
      rows: [
        ["1 · Armadilhas da Mente", "Miswanting (Wilson & Gilbert, 2003) e Falácia de G.I. Joe"],
        ["2 · Bug das Expectativas", "Adaptação hedônica, Impact Bias e comparação social"],
        ["3 · 6 Rewirements", "Conexão, bondade, gratidão, flow, sono e riqueza de tempo"],
        ["4–5 · Presença & WOOP", "Savoring, mindfulness e hábitos duradouros (Oettingen, 2014)"],
      ],
    },
    ctas: [
      { label: "Explorar os 5 Módulos", to: "/ciencia-do-bem-estar", variant: "primary", actionType: "route" },
      { label: "Começar conta gratuita", to: "/auth?redirect=/inicio", variant: "secondary", actionType: "route" },
    ],
    quickReplies: [
      "Me dê uma micro-prática de 60s",
      "Comparar com o Curso 7 Eixos",
      "Como funcionam os planos?",
    ],
    sourceNote: "Plataforma brasileira independente (sem afiliação ou endosso da Yale University).",
  };
}

export function buildDashboardsResponse(): ConciergeMessage {
  return {
    id: `dash-${Date.now()}`,
    role: "assistant",
    empathyLead: "Todo o ecossistema Minha Felicidade se integra em 4 dashboards dedicados.",
    body: "Seja como estudante, docente, gestor escolar ou administrador, você acessa os **5 Módulos do Ciência do Bem-Estar Educacional**, o **Curso 7 Eixos** e os relatórios agregados protegidos pela **LGPD Art. 14**.",
    table: {
      caption: "Os 4 Dashboards Integrados da Plataforma",
      headers: ["Painel", "O que você encontra lá"],
      rows: [
        ["Estudante (/inicio)", "5 Módulos, Curso 7 Eixos, XP, Quiz, Flashcards e 12+ ferramentas"],
        ["Docente (/docente)", "Roteiros de 10 min para aula + formação nos 7 Eixos"],
        ["Gestor Escolar (/escola)", "Indicadores agregados de turmas com proteção LGPD Art. 14"],
        ["Admin (/admin)", "Gestão de escolas, licenças e visão global do ecossistema"],
      ],
    },
    ctas: [
      { label: "Abrir Central de Demonstração", to: "/demonstracao", variant: "primary", actionType: "route" },
      { label: "Explorar Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
    ],
    quickReplies: [
      "Ver os 5 Módulos do curso",
      "Quais são os 7 Eixos?",
      "Falar com atendente no WhatsApp",
    ],
  };
}

export function buildHumanSupportResponse(): ConciergeMessage {
  return {
    id: `human-${Date.now()}`,
    role: "assistant",
    empathyLead: "Nosso time humano está pronto para conversar com você agora.",
    body: "Clique no botão verde **WhatsApp Humano (+55 61 9 9564-8158)** no topo desta janela para falar direto com um atendente, ou use **Enviar E-mail** (`contato@felicidadeparatodos.org`) / o formulário rápido abaixo.",
    showInlineLead: true,
    ctas: [
      { label: "Ver Planos e Licenciamento", to: "/subscription", variant: "primary", actionType: "route" },
      { label: "Explorar Portal para Escolas", to: "/escolas", variant: "outline", actionType: "route" },
    ],
    quickReplies: [
      "Comparar os 2 apps em detalhe",
      "Como funciona a LGPD Art. 14?",
      "Me dê uma micro-prática de 60s",
    ],
    sourceNote: "WhatsApp Humano: +55 61 9 9564-8158 · E-mail: contato@felicidadeparatodos.org",
  };
}

export function buildWellbeingResponse(): ConciergeMessage {
  return {
    id: `bemestar-${Date.now()}`,
    role: "assistant",
    empathyLead: "Reconhecer sinais de cansaço ou ansiedade já é um passo corajoso de autocuidado.",
    body: "Segundo a OMS, 1 em cada 7 adolescentes convive com sofrimento emocional e o esgotamento afeta milhões de adultos. Pequenas pausas cientificamente estruturadas reduzem a sobrecarga cognitiva quando praticadas com constância.",
    learningCard: {
      concept: "Micro-Pausa de 90 Segundos (Atenção + Natureza)",
      practice: "Expire mais devagar do que inspira (4s inspira / 6s expira) por 5 ciclos e nomeie 1 ação pequena sob seu controle hoje.",
      evidence: "White et al. (Scientific Reports, 2019, n=19.806) associaram 120 min/semana em contato com natureza a maior bem-estar.",
    },
    ctas: [
      { label: "Fazer mini-diagnóstico PERMA+V", to: "#diagnostico-perma", variant: "primary", actionType: "scroll" },
      { label: "Começar trilha gratuita", to: "/auth?redirect=/inicio", variant: "outline", actionType: "route" },
    ],
    quickReplies: [
      "Comparar os 2 aplicativos",
      "Ver os 7 Eixos científicos",
      "Receber Guia PERMA+V grátis",
    ],
    sourceNote: "Apoio educacional de bem-estar. Em caso de sofrimento agudo, procure um profissional de saúde.",
  };
}

export function buildLeadMagnetResponse(): ConciergeMessage {
  return {
    id: `lead-${Date.now()}`,
    role: "assistant",
    empathyLead: "Excelente escolha — vamos liberar o Guia Prático PERMA+V + Mapa dos 7 Eixos.",
    body: "Preencha seus dados abaixo com consentimento LGPD para receber o material introdutório e recomendações sob medida para o seu perfil (pessoal, escola ou empresa).",
    showInlineLead: true,
    ctas: [
      { label: "Ou ir direto para conta gratuita", to: "/auth?redirect=/inicio", variant: "outline", actionType: "route" },
    ],
    quickReplies: [
      "Comparar os 2 aplicativos",
      "Ver Portal para Escolas",
    ],
  };
}

export function buildCrisisGuardrailResponse(): ConciergeMessage {
  return {
    id: `crisis-${Date.now()}`,
    role: "assistant",
    isCrisisGuardrail: true,
    empathyLead: "Sinto muito que você esteja passando por um momento tão difícil agora.",
    body: "Você não precisa enfrentar isso sozinho(a). A plataforma Minha Felicidade é educacional e não substitui atendimento emergencial ou psicológico. Por favor, fale agora com alguém capacitado para acolher você com sigilo e gratuidade:",
    table: {
      caption: "Canais imediatos e gratuitos de acolhimento no Brasil",
      headers: ["Canal", "Atendimento", "Acesso"],
      rows: [
        ["CVV — Centro de Valorização da Vida", "24h todos os dias, gratuito e sigiloso", "Ligue 188 ou cvv.org.br"],
        ["SAMU — Emergência Médica", "Urgência imediata", "Ligue 192"],
        ["CAPS / Rede SUS", "Acolhimento presencial em saúde mental", "Procure a unidade mais próxima"],
      ],
    },
    quickReplies: [
      "Conhecer práticas de respiração calma",
    ],
    sourceNote: "Se estiver em perigo imediato, procure uma pessoa de confiança ou ligue 188 / 192 agora.",
  };
}

export function generateConciergeReply(input: string): ConciergeMessage {
  if (CRISIS_PATTERNS.some((pattern) => pattern.test(input))) {
    return buildCrisisGuardrailResponse();
  }

  const norm = normalize(input);

  if (
    norm.includes("humano") ||
    norm.includes("atendente") ||
    norm.includes("whatsapp") ||
    norm.includes("telefone") ||
    norm.includes("suporte") ||
    norm.includes("falar com alguem")
  ) {
    return buildHumanSupportResponse();
  }

  if (
    norm.includes("comparar") ||
    norm.includes("compare") ||
    norm.includes("diferenca") ||
    norm.includes("dois apps") ||
    norm.includes("2 apps") ||
    norm.includes("2 aplicativos") ||
    norm.includes("dois programas") ||
    norm.includes("2 programas")
  ) {
    return buildCompareAppsResponse();
  }

  if (
    norm.includes("dashboard") ||
    norm.includes("painel") ||
    norm.includes("demonstrac") ||
    norm.includes("demo") ||
    norm.includes("admin")
  ) {
    return buildDashboardsResponse();
  }

  if (
    norm.includes("guia") ||
    norm.includes("e-mail") ||
    norm.includes("email") ||
    norm.includes("proposta") ||
    norm.includes("contato") ||
    norm.includes("diagnostico institucional") ||
    norm.includes("receber")
  ) {
    return buildLeadMagnetResponse();
  }

  if (
    norm.includes("pec 19") ||
    norm.includes("19/2010") ||
    norm.includes("pec da felicidade") ||
    norm.includes("onu 65/309") ||
    norm.includes("65/309") ||
    norm.includes("dudh")
  ) {
    return {
      id: `legal-paa-${Date.now()}`,
      role: "assistant",
      empathyLead: "Rigor jurídico PAA: a PEC 19/2010 foi arquivada em 2014 e não integra a Constituição vigente.",
      body: "No **Eixo 5 (Felicidade como Direito Constitucional e Humano)**, tratamos a **PEC 19/2010** como marco histórico arquivado no Senado Federal em 2014, sem força constitucional vigente. Já a **Resolução ONU A/RES/65/309 (2011)** é *soft law* internacional de políticas públicas e a **DUDH Arts. 23–24** consagra trabalho digno e descanso.",
      table: {
        caption: "Marcos Jurídicos Auditados (D01–D04)",
        headers: ["Código", "Instrumento", "Status"],
        rows: LEGAL_RIGHTS_ANCHORS.map((item) => [
          item.code,
          item.titlePtBr.split(" — ")[0],
          item.legalStatus === "archived-bill-2014" ? "Arquivada em 2014" : item.instrumentType,
        ]),
      },
      ctas: [
        { label: "Abrir Eixo 5 · Direito e Felicidade", to: "/ciencia-da-felicidade/eixo-5", variant: "primary", actionType: "route" },
        { label: "Ver os 7 Eixos completos", to: "/ciencia-da-felicidade", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Quais são os 7 Eixos?", "Indique um TED do Eixo 5", "Comparar os 2 apps"],
      sourceNote: "Referência jurídica verificada · Formação em Ciência da Felicidade.",
    };
  }

  if (
    norm.includes("kahneman") ||
    norm.includes("killingsworth") ||
    norm.includes("75k") ||
    norm.includes("75 mil") ||
    norm.includes("holzel") ||
    norm.includes("kral") ||
    norm.includes("massa cinzenta")
  ) {
    const isMindfulness = norm.includes("holzel") || norm.includes("kral") || norm.includes("massa cinzenta");
    return {
      id: `paa-update-${Date.now()}`,
      role: "assistant",
      empathyLead: isMindfulness
        ? "Atualização neurocientífica sobre mindfulness (Kral, Davidson et al., 2022)."
        : "Atualização científica: o platô de US$ 75 mil foi revisado em 2023.",
      body: isMindfulness
        ? "O estudo randomizado de **Kral, Davidson et al. (2022, Science Advances)** não replicou aumento estrutural de massa cinzenta em 8 semanas de MBSR (Hölzel et al., 2011). O consenso atual destaca ganhos **funcionais** sólidos em atenção, regulação emocional e redução de estresse."
        : "Na colaboração adversarial **Killingsworth, Kahneman & Mellers (2023, PNAS)**, o bem-estar segue crescendo logaritmicamente com a renda para a maioria das pessoas; o platô originalmente associado a US$ 75k/ano (Kahneman & Deaton, 2010) concentra-se no grupo mais infeliz.",
      ctas: [
        {
          label: isMindfulness ? "Explorar Eixo 1 · Fundamentos" : "Explorar Eixo 3 · Socioeconômico",
          to: isMindfulness ? "/ciencia-da-felicidade/eixo-1" : "/ciencia-da-felicidade/eixo-3",
          variant: "primary",
          actionType: "route",
        },
        { label: "Conhecer Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Indique um TED científico", "Quais são os 7 Eixos?", "Me dê uma prática de 60s"],
      sourceNote: "Referência científica verificada · Formação em Ciência da Felicidade.",
    };
  }

  if (norm.includes("ted") || norm.includes("palestra") || norm.includes("videolab")) {
    const teds = searchCanonicalKnowledge({ query: input, kind: "ted", limit: 3 });
    const list = teds.length > 0 ? teds : searchCanonicalKnowledge({ kind: "ted", limit: 3 });
    return {
      id: `ted-curator-${Date.now()}`,
      role: "assistant",
      empathyLead: "Curadoria de TED Talks em português conectada aos 7 Eixos.",
      body: "Nosso acervo reúne **45 TED Talks selecionados** com vídeo oficial em português, contextualização científica e notas críticas contra neuromitos e exageros estatísticos.",
      table: {
        caption: "TED Talks recomendados para sua pergunta",
        headers: ["Código", "Palestra & Palestrante", "Eixos"],
        rows: list.map((t) => [t.code, t.title, t.axisNumbers.map((n) => `Eixo ${n}`).join(", ")]),
      },
      ctas: [
        { label: "Explorar Curso 7 Eixos", to: "/ciencia-da-felicidade", variant: "primary", actionType: "route" },
        { label: "Abrir Laboratório Prático", to: "/ciencia-da-felicidade/lab", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Quais são os 7 Eixos?", "Me dê uma prática de 60s", "Comparar os 2 apps"],
      sourceNote: "Skill ted_curator · 45 TED Talks auditados (Nível N4).",
    };
  }

  if (
    !norm.includes("escola") &&
    !norm.includes("lgpd") &&
    (norm.includes("driver") ||
      norm.includes("nr-1") ||
      norm.includes("nr1") ||
      norm.includes("semana de 4 dias") ||
      norm.includes("4 dias") ||
      norm.includes("psicossoci") ||
      norm.includes("playbook"))
  ) {
    return {
      id: `driver-nr1-${Date.now()}`,
      role: "assistant",
      empathyLead: "Bem-estar corporativo e NR-1 exigem atuação nos 6 domínios DRIVER e no desenho do trabalho.",
      body: "Combinamos síntese **100% autoral em PT-BR** dos 6 domínios **DRIVER** (Oxford/WWM, licença CC BY-NC-ND 4.0) com evidências de campo (**Bellet et al., 2024**: +13% produtividade; **Fan & Schor, 2025**: semana de 4 dias; **Fleming, 2024**: limite de ações apenas individuais) e governança causal clara.",
      table: {
        caption: "Síntese Autoral DRIVER · Ponte NR-1",
        headers: ["Domínio", "Foco na prevenção psicossocial"],
        rows: DRIVER_DOMAINS_AUTHORIAL.slice(0, 4).map((d) => [
          `${d.code} · ${d.namePtBr}`,
          d.subDriversPtBr.slice(0, 3).join(", "),
        ]),
      },
      ctas: [
        { label: "Explorar Eixo 6 · Trabalho", to: "/ciencia-da-felicidade/eixo-6", variant: "primary", actionType: "route" },
        { label: "Ver Planos e Escala", to: "/subscription", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Ver os 7 Eixos completos", "Falar com atendente no WhatsApp", "Comparar os 2 apps"],
      sourceNote: "Skill driver_workplace · CC BY-NC-ND 4.0 (síntese autoral) · Separação Execução vs Efeito vs P&L.",
    };
  }

  if (
    norm.includes("escola") ||
    norm.includes("docente") ||
    norm.includes("professor") ||
    norm.includes("gestor") ||
    norm.includes("turma") ||
    norm.includes("lgpd") ||
    norm.includes("empresa") ||
    norm.includes("equipe") ||
    norm.includes("rh")
  ) {
    return buildSchoolsResponse();
  }

  if (
    norm.includes("5 modulo") ||
    norm.includes("cinco modulo") ||
    norm.includes("modulo") ||
    norm.includes("yale") ||
    norm.includes("woop") ||
    norm.includes("rewirement") ||
    norm.includes("miswanting") ||
    norm.includes("dinamica") ||
    norm.includes("ferramenta")
  ) {
    return buildFiveModulesResponse();
  }

  if (
    norm.includes("7 eixos") ||
    norm.includes("sete eixos") ||
    norm.includes("eixo") ||
    norm.includes("curriculo") ||
    norm.includes("curso")
  ) {
    return buildSevenAxesResponse();
  }

  if (
    norm.includes("plano") ||
    norm.includes("preco") ||
    norm.includes("valor") ||
    norm.includes("assinatura") ||
    norm.includes("cancelar") ||
    norm.includes("gratis") ||
    norm.includes("gratuit") ||
    norm.includes("quanto custa")
  ) {
    return buildPricingResponse();
  }

  if (
    norm.includes("ansied") ||
    norm.includes("estress") ||
    norm.includes("burnout") ||
    norm.includes("cansac") ||
    norm.includes("trist") ||
    norm.includes("respir") ||
    norm.includes("pratica") ||
    norm.includes("60s") ||
    norm.includes("60 seg") ||
    norm.includes("tempo") ||
    norm.includes("perma") ||
    norm.includes("teste")
  ) {
    return buildWellbeingResponse();
  }

  return {
    id: `general-${Date.now()}`,
    role: "assistant",
    empathyLead: "Entendi — vou organizar o caminho mais rápido para você.",
    body: "Com uma única conta você acessa o **Ciência do Bem-Estar Educacional** (5 módulos, 8 dinâmicas e 12+ ferramentas), o **Curso Ciência da Felicidade (7 Eixos)** e os **4 dashboards integrados**. Escolha por onde prefere começar:",
    table: {
      caption: "Próximos passos recomendados",
      headers: ["Se você busca...", "Melhor ponto de partida"],
      rows: [
        ["Prática diária + 5 Módulos", "Ciência do Bem-Estar Educacional"],
        ["Formação científica completa", "Curso Ciência da Felicidade (7 Eixos)"],
        ["Implantação em escola ou equipe", "Portal para Escolas com governança LGPD"],
      ],
    },
    ctas: [
      { label: "Começar gratuitamente", to: "/auth?redirect=/inicio", variant: "primary", actionType: "route" },
      { label: "Explorar Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
    ],
    quickReplies: [
      "Comparar os 2 apps em detalhe",
      "Quais são os 7 Eixos do curso?",
      "Falar com atendente no WhatsApp",
    ],
  };
}
