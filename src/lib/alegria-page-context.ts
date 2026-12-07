import {
  matchCuratedKnowledgeAnswer,
  type CuratedKnowledgeEntry,
  type KnowledgeEntryIconKey,
} from "@/lib/alegria-knowledge-bank";
import { getAlegriaAuthHeaders } from "@/lib/alegria-auth-headers";

export type EcosystemAppId = "portal" | "bem-estar" | "curso-7-eixos" | "escolas" | "demo" | "dashboard";
export type ChatMenuTab = "pagina" | "comparar" | "pratica" | "escolas";
export type CognitiveDepth = "direto" | "academico" | "pratico";

export interface UnifiedCta {
  label: string;
  to: string;
  variant: "primary" | "secondary" | "outline";
  actionType: "route" | "scroll" | "lead";
}

export interface UnifiedTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface UnifiedLearningCard {
  concept: string;
  duration: string;
  practice: string;
  evidence: string;
}

export interface PageContextTag {
  label: string;
  prompt: string;
}

export interface UnifiedChatMessage {
  id: string;
  role: "assistant" | "user";
  empathyLead?: string;
  body: string;
  citations?: string[];
  table?: UnifiedTable;
  learningCard?: UnifiedLearningCard;
  ctas?: UnifiedCta[];
  quickReplies?: string[];
  showInlineLead?: boolean;
  isCrisisGuardrail?: boolean;
  isOfflineFallback?: boolean;
  apiErrorNotice?: string;
  curatedEntryId?: string;
  retryPrompt?: string;
  sourceNote?: string;
  skillBadge?: string;
  poweredByGemini?: boolean;
}

export interface ClientPageContext {
  appId: EcosystemAppId;
  skillTitle: string;
  pageLabel: string;
  pageTagline: string;
  pageIcon: KnowledgeEntryIconKey;
  evidenceBadge: string;
  pageTags: PageContextTag[];
  placeholder: string;
  welcomeMessage: UnifiedChatMessage;
}

const AXIS_CONTEXT_MAP: Record<
  string,
  {
    title: string;
    tagline: string;
    icon: KnowledgeEntryIconKey;
    citations: string[];
    tags: PageContextTag[];
    quickReplies: string[];
  }
> = {
  "1": {
    title: "Eixo 1 · Ciência da Felicidade & Florescimento",
    tagline: "PERMA+V, SPIRE, Broaden-and-Build e neurociência real sem neuromitos (Kral/Davidson 2022).",
    icon: "brain",
    citations: ["Seligman, 2011", "Kral, Davidson et al., 2022", "Brown & Rohrer, 2020"],
    tags: [
      { label: "PERMA+V", prompt: "Explique os 6 pilares do PERMA+V em tabela prática." },
      { label: "Trava Kral 2022", prompt: "O que Kral, Davidson et al. (2022) comprovaram sobre mindfulness em 8 semanas?" },
      { label: "Heurística 50/40/10", prompt: "Por que o modelo 50/40/10 é um heurístico didático segundo Brown & Rohrer (2020)?" },
      { label: "Prática 60s", prompt: "Me dê uma micro-prática de 60 segundos do Eixo 1." },
    ],
    quickReplies: [
      "Resuma o Eixo 1 em tabela",
      "Quais neuromitos devo evitar?",
      "Me dê uma micro-prática de 60s",
    ],
  },
  "2": {
    title: "Eixo 2 · Desenvolvimento Sustentável & Biofilia",
    tagline: "17 ODS da ONU, dose semanal de 120 min em natureza (White et al., 2019) e FIB.",
    icon: "leaf",
    citations: ["White et al., 2019", "Kaplan & Kaplan, 1989", "Agenda 2030 · ONU"],
    tags: [
      { label: "120 min/semana", prompt: "Qual é a evidência da regra dos 120 minutos semanais na natureza?" },
      { label: "Biofilia & Awe", prompt: "Como a biofilia e a Restauração Atencional reduzem fadiga mental?" },
      { label: "17 ODS & FIB", prompt: "Como o Eixo 2 conecta Felicidade Interna Bruta e os ODS da ONU?" },
      { label: "Pausa Biofílica", prompt: "Me ensine uma pausa biofílica de 60 segundos para fazer hoje." },
    ],
    quickReplies: [
      "Resuma o Eixo 2 em tabela",
      "Como cumprir 120 min/sem na cidade?",
      "O que é Restauração Atencional?",
    ],
  },
  "3": {
    title: "Eixo 3 · Progresso Socioeconômico & Flow",
    tagline: "Renda e bem-estar (PNAS 2023), produtividade em campo (+13% Bellet 2024) e Escada Causal.",
    icon: "trending",
    citations: ["Killingsworth, Kahneman & Mellers, 2023", "Bellet, De Neve & Ward, 2024", "Chisholm et al., 2016"],
    tags: [
      { label: "PNAS 2023 (Renda)", prompt: "Dinheiro traz felicidade? Explique a atualização de Killingsworth, Kahneman & Mellers (2023)." },
      { label: "+13% Produtividade", prompt: "Qual foi o achado de campo de Bellet, De Neve & Ward (2024) sobre produtividade?" },
      { label: "Escada Causal P&L", prompt: "Explique a Escada Causal para avaliar retorno de bem-estar sem exageros." },
      { label: "Gasto Prosocial", prompt: "Como usar o dinheiro de forma pró-social segundo Dunn et al. (2008)?" },
    ],
    quickReplies: [
      "Resuma o Eixo 3 em tabela",
      "Como funciona a Escada Causal?",
      "O que é abundância de tempo?",
    ],
  },
  "4": {
    title: "Eixo 4 · Educação para a Felicidade & SEL",
    tagline: "Meta-análise SEL (Cipriano 2023 · 424 estudos), 24 Forças VIA e proteção LGPD Art. 14.",
    icon: "graduation",
    citations: ["Cipriano et al., 2023", "Durlak et al., 2011", "LGPD Art. 14"],
    tags: [
      { label: "Meta-análise SEL", prompt: "Quais resultados a meta-análise de Cipriano et al. (2023) comprovou em escolas?" },
      { label: "LGPD Art. 14", prompt: "Como funciona a proteção de dados de menores pelo Art. 14 da LGPD?" },
      { label: "Forças VIA", prompt: "Como aplicar as 24 Forças de Caráter em sala de aula sem rotular alunos?" },
      { label: "Dinâmica 10 min", prompt: "Sugira uma dinâmica socioemocional de 10 minutos para aplicar em aula." },
    ],
    quickReplies: [
      "Resuma o Eixo 4 em tabela",
      "Monte um piloto escolar de 4 semanas",
      "Como aplicar o Efeito Protégé?",
    ],
  },
  "5": {
    title: "Eixo 5 · Direito Constitucional & Políticas Públicas",
    tagline: "CF/88 Arts. 1º e 6º, ONU A/RES/65/309 (soft law) e histórico real da PEC 19/2010 (arquivada).",
    icon: "scale",
    citations: ["CF/88 Arts. 1º e 6º", "ONU A/RES/65/309 (2011)", "Senado Federal (PEC 19 arquivada)"],
    tags: [
      { label: "PEC 19/2010", prompt: "A PEC da Felicidade (PEC 19/2010) foi aprovada na Constituição brasileira?" },
      { label: "ONU 65/309", prompt: "Qual é o peso jurídico real da Resolução ONU 65/309?" },
      { label: "Capacidades (Sen)", prompt: "Explique a Abordagem das Capacidades de Amartya Sen e Martha Nussbaum." },
      { label: "Wellbeing Budget", prompt: "Como funciona o Wellbeing Budget da Nova Zelândia em políticas públicas?" },
    ],
    quickReplies: [
      "Resuma os marcos jurídicos em tabela",
      "Por que precisão jurídica importa?",
      "Qual o papel da CF/88 no bem-estar?",
    ],
  },
  "6": {
    title: "Eixo 6 · Felicidade no Trabalho, DRIVER & NR-1",
    tagline: "Gestão psicossocial NR-1, 6 domínios DRIVER, Segurança Psicológica e trava Fleming (2024).",
    icon: "briefcase",
    citations: ["Fleming, 2024", "Edmondson, 2019", "Fan & Schor, 2025"],
    tags: [
      { label: "DRIVER & NR-1", prompt: "Como os 6 domínios DRIVER se conectam aos riscos psicossociais da NR-1?" },
      { label: "Trava Fleming 2024", prompt: "Por que intervenções apenas individuais falham segundo Fleming (2024)?" },
      { label: "Segurança Psicológica", prompt: "Como construir Segurança Psicológica real em equipes (Edmondson)?" },
      { label: "Semana 4 Dias", prompt: "O que o estudo de Fan & Schor (2025) mostrou sobre a Semana de 4 Dias?" },
    ],
    quickReplies: [
      "Monte a matriz DRIVER × NR-1",
      "Como prevenir burnout pelo modelo JD-R?",
      "Falar com Facilitador para empresas",
    ],
  },
  "7": {
    title: "Eixo 7 · World Happiness Report 2025",
    tagline: "WHR 2025 'Caring and Sharing' (Finlândia #1 · 7,736), Harvard Study (85+ anos) e Beyond GDP.",
    icon: "globe",
    citations: ["Helliwell et al., 2025 (WHR)", "Waldinger & Schulz, 2023", "Holt-Lunstad, 2015"],
    tags: [
      { label: "WHR 2025", prompt: "Quais são os achados reais do World Happiness Report 2025?" },
      { label: "Refeições & Confiança", prompt: "Por que compartilhar refeições e confiança social aparecem em destaque no WHR 2025?" },
      { label: "Estudo Harvard", prompt: "O que mais de 85 anos do Estudo de Harvard provam sobre saúde e vínculos?" },
      { label: "Missão Prosocial", prompt: "Sugira uma missão prosocial prática baseada no Eixo 7." },
    ],
    quickReplies: [
      "Resuma o Eixo 7 em tabela",
      "Por que a Finlândia lidera há 8 anos?",
      "Abrir Missões do Bem no Lab",
    ],
  },
};

const LAB_TOOL_CONTEXTS: Record<
  string,
  {
    skillTitle: string;
    pageLabel: string;
    tagline: string;
    icon: KnowledgeEntryIconKey;
    citations: string[];
    tags: PageContextTag[];
    ctas: UnifiedCta[];
    quickReplies: string[];
  }
> = {
  respiracao: {
    skillTitle: "Mentora · Respiração Consciente",
    pageLabel: "Laboratório · Respiração Consciente",
    tagline: "Suspiro Fisiológico (N1 · Balban 2023), Box Breathing, 4-7-8 e biofeedback subjetivo de calma.",
    icon: "wind",
    citations: ["Balban, Huberman & Spiegel, 2023 (N1)", "Zaccaro et al., 2018"],
    tags: [
      { label: "Suspiro Fisiológico", prompt: "Qual é a ciência do Suspiro Fisiológico (Balban et al., 2023)?" },
      { label: "Qual protocolo usar?", prompt: "Compare em tabela Suspiro Fisiológico, Box Breathing, 4-7-8 e Coerente." },
      { label: "Biofeedback Calma", prompt: "Como interpretar meu delta de calma (antes × depois)?" },
      { label: "Pilar Vitalidade", prompt: "Como esta prática fortalece o pilar Vitalidade do PERMA+V?" },
    ],
    ctas: [
      { label: "Abrir Diário Emocional 2D", to: "/ciencia-da-felicidade/lab/termometro", variant: "primary", actionType: "route" },
      { label: "Voltar ao Hub do Laboratório", to: "/ciencia-da-felicidade/lab", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Quando usar 4-7-8 vs Box Breathing?", "Por que a expiração longa acalma?", "Ver todos os 9 instrumentos"],
  },
  "roda-da-vida": {
    skillTitle: "Mentora · Roda da Vida PERMA+V",
    pageLabel: "Laboratório · Roda da Vida PERMA+V",
    tagline: "Radar comparativo (Antes × Agora), Índice de Harmonia Sistêmica e ponte para o Protocolo de 7 Dias.",
    icon: "radar",
    citations: ["Butler & Kern, 2016", "Seligman, 2011"],
    tags: [
      { label: "Harmonia Sistêmica", prompt: "Como interpretar o Índice de Harmonia Sistêmica na Roda da Vida?" },
      { label: "Alavanca Prioritária", prompt: "Como escolher meu pilar prioritário para os próximos 7 dias?" },
      { label: "Protocolo 7 Dias", prompt: "Conecte minha Roda da Vida ao Protocolo de Ativação de 7 Dias." },
      { label: "Comparar Snapshots", prompt: "Com qual frequência devo registrar um novo snapshot na Roda?" },
    ],
    ctas: [
      { label: "Ir para Meu Painel PERMA+V", to: "/ciencia-da-felicidade/painel", variant: "primary", actionType: "route" },
      { label: "Abrir Eixo 1 · Fundamentos", to: "/ciencia-da-felicidade/eixo-1", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Resuma os 6 pilares PERMA+V", "Qual micro-prática para Vitalidade?", "Ver meu progresso"],
  },
  gratidao: {
    skillTitle: "Mentora · Diário de Gratidão",
    pageLabel: "Laboratório · Diário de Gratidão",
    tagline: "Protocolo Três Boas Coisas (Fato + Porquê Causal · Seligman 2005) e Cofre de Savoring.",
    icon: "heart",
    citations: ["Seligman et al., 2005", "Davis et al., 2016", "Bryant & Veroff, 2007"],
    tags: [
      { label: "Porquê Causal", prompt: "Por que escrever o 'Porquê Causal' multiplica o efeito do Diário de Gratidão?" },
      { label: "Especificidade", prompt: "Como deixar meu registro de gratidão mais específico e vívido?" },
      { label: "Cofre Savoring", prompt: "Como usar o Cofre de Evidências para praticar Savoring em dias difíceis?" },
      { label: "Adaptação Hedônica", prompt: "Como a gratidão combate a adaptação hedônica?" },
    ],
    ctas: [
      { label: "Abrir Eixo 1 · Emoções Positivas", to: "/ciencia-da-felicidade/eixo-1", variant: "primary", actionType: "route" },
      { label: "Praticar em Missões do Bem", to: "/ciencia-da-felicidade/lab/missoes", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Dê 1 exemplo de Fato + Porquê", "Qual frequência ideal da prática?", "Explique Savoring em 60s"],
  },
  memoria: {
    skillTitle: "Mentora · Memória Científica",
    pageLabel: "Laboratório · Memória Científica (48 pares)",
    tagline: "8 baralhos cobrindo todos os 7 Eixos com cards de consolidação e Modo Revisão Ativa.",
    icon: "brain",
    citations: ["Roediger & Karpicke, 2006", "Paivio, 1990"],
    tags: [
      { label: "Recuperação Ativa", prompt: "Por que a recuperação ativa e a revisão de erros fixam muito mais que reler?" },
      { label: "Notas Científicas", prompt: "Resuma em tabela os principais cuidados científicos presentes nos 8 baralhos." },
      { label: "Eixos 1 a 7", prompt: "Qual baralho combina melhor com o eixo que estou estudando agora?" },
      { label: "Codificação Dual", prompt: "Como combinar Memória Científica com o Mapa Mental?" },
    ],
    ctas: [
      { label: "Abrir Mapa Mental Interativo", to: "/ciencia-da-felicidade/lab/mapa-mental", variant: "primary", actionType: "route" },
      { label: "Ver Mapa dos 7 Eixos", to: "/ciencia-da-felicidade/curso", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Explique a trava Kral/Davidson", "Explique PEC 19/2010", "Ver todos os 7 Eixos"],
  },
  "mapa-mental": {
    skillTitle: "Mentora · Mapa Mental Científico",
    pageLabel: "Laboratório · Mapa Mental Científico",
    tagline: "4 mapas multi-eixo zero-colisão (Bilateral & Constelação), arraste livre e Interrogação Elaborativa.",
    icon: "network",
    citations: ["Paivio, 1990", "Dunlosky et al., 2013"],
    tags: [
      { label: "Interrogação Elaborativa", prompt: "Como escrever uma ótima conexão pessoal na Interrogação Elaborativa?" },
      { label: "Codificação Dual", prompt: "Como usar o arraste visual e o Modo Foco para aprender mais rápido?" },
      { label: "PERMA+V × DRIVER", prompt: "Conecte em tabela o mapa PERMA+V com o mapa DRIVER / NR-1." },
      { label: "4 Mapas", prompt: "Quais conceitos essenciais aparecem nos 4 mapas disponíveis?" },
    ],
    ctas: [
      { label: "Consolidar na Memória Científica", to: "/ciencia-da-felicidade/lab/memoria", variant: "primary", actionType: "route" },
      { label: "Explorar Eixo 6 · DRIVER & NR-1", to: "/ciencia-da-felicidade/eixo-6", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Dê 1 exemplo de conexão elaborativa", "Compare os 4 mapas em tabela", "Testar memória agora"],
  },
  termometro: {
    skillTitle: "Mentora · Diário Emocional 2D",
    pageLabel: "Laboratório · Diário Emocional (Russell/Barrett)",
    tagline: "Matriz Circumplexa 2D (Valência × Energia) com 16 emoções granulares e micro-intervenções.",
    icon: "smile",
    citations: ["Russell, 1980", "Barrett, 2017", "Lieberman et al., 2007"],
    tags: [
      { label: "Granularidade", prompt: "O que é Granularidade Emocional segundo Lisa Feldman Barrett (2017)?" },
      { label: "4 Quadrantes", prompt: "Explique em tabela os 4 quadrantes da Matriz Circumplexa de Russell." },
      { label: "Rotulagem Afetiva", prompt: "Por que nomear uma emoção com precisão reduz a reatividade da amígdala?" },
      { label: "Micro-intervenção", prompt: "Estou com alta energia desagradável agora: qual micro-prática fazer?" },
    ],
    ctas: [
      { label: "Abrir Respiração Consciente", to: "/ciencia-da-felicidade/lab/respiracao", variant: "primary", actionType: "route" },
      { label: "Abrir Diário de Gratidão", to: "/ciencia-da-felicidade/lab/gratidao", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Diferença entre ansioso e sobrecarregado", "Como ler o gráfico de 7 dias?", "Prática de 60s para acalmar"],
  },
  "desafio-21": {
    skillTitle: "Mentora · Desafio 21 Dias",
    pageLabel: "Laboratório · Desafio 21 Dias",
    tagline: "3 fases semanais com planos WOOP / Se–Então e resiliência anti-recaída (Lally et al., 2010 · 66 dias).",
    icon: "flame",
    citations: ["Lally et al., 2010", "Oettingen, 2014", "Gollwitzer, 1999"],
    tags: [
      { label: "Regra 66 Dias", prompt: "Hábitos se formam mesmo em 21 dias? Explique Lally et al. (2010)." },
      { label: "Plano WOOP", prompt: "Me ajude a montar um plano WOOP / Se–Então para o meu hábito." },
      { label: "Anti-Recaída", prompt: "Falhei 1 dia no desafio: o que a ciência diz sobre retomar?" },
      { label: "3 Fases", prompt: "Como evoluir da fase Base para Expansão e Consolidação?" },
    ],
    ctas: [
      { label: "Testar no Lab de Hipóteses", to: "/ciencia-da-felicidade/lab/hipoteses", variant: "primary", actionType: "route" },
      { label: "Voltar ao Laboratório", to: "/ciencia-da-felicidade/lab", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Monte 1 plano Se–Então", "Por que nunca falhar 2 dias seguidos?", "Qual micro-hábito de 2 min começar?"],
  },
  hipoteses: {
    skillTitle: "Mentora · Laboratório de Hipóteses",
    pageLabel: "Laboratório · Hipóteses Científicas",
    tagline: "Experimentos pessoais falseáveis nos 7 Eixos (Popper) e Score de Calibração Epistêmica (Tetlock).",
    icon: "flask",
    citations: ["Popper, 1959", "Tetlock & Gardner, 2015"],
    tags: [
      { label: "Hipótese Falseável", prompt: "Me ajude a criar uma hipótese pessoal falseável de 7 dias." },
      { label: "Calibração Epistêmica", prompt: "O que mede o Score de Calibração Epistêmica (Tetlock/Brier)?" },
      { label: "Celebrar Refutações", prompt: "Por que refutar uma hipótese própria é uma vitória científica?" },
      { label: "Sugestões 7 Eixos", prompt: "Mostre 3 ideias de hipóteses ligadas aos Eixos 1, 2 e 6." },
    ],
    ctas: [
      { label: "Abrir Desafio 21 Dias", to: "/ciencia-da-felicidade/lab/desafio-21", variant: "primary", actionType: "route" },
      { label: "Estudar Eixo 3 · Escada Causal", to: "/ciencia-da-felicidade/eixo-3", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Dê 1 exemplo com métrica clara", "Como registrar observações de campo?", "Qual a janela ideal: 7 ou 14 dias?"],
  },
  missoes: {
    skillTitle: "Mentora · Missões do Bem",
    pageLabel: "Laboratório · Missões do Bem",
    tagline: "Ações prosociais graduadas e Radar Multiplicador de Contágio Social ancorado no WHR 2025.",
    icon: "users",
    citations: ["World Happiness Report, 2025", "Curry et al., 2018", "Dunn et al., 2008"],
    tags: [
      { label: "Contágio Social", prompt: "Qual é a evidência do contágio social positivo e benevolência no WHR 2025?" },
      { label: "Missão 5 min", prompt: "Sugira uma missão prosocial de 5 minutos para eu fazer hoje." },
      { label: "Escuta Ativa (ACR)", prompt: "Como praticar resposta ativa e construtiva nas boas notícias de alguém?" },
      { label: "Eixo 7 · WHR", prompt: "Conecte Missões do Bem aos achados do Eixo 7." },
    ],
    ctas: [
      { label: "Estudar Eixo 7 · WHR 2025", to: "/ciencia-da-felicidade/eixo-7", variant: "primary", actionType: "route" },
      { label: "Abrir Diário de Gratidão", to: "/ciencia-da-felicidade/lab/gratidao", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Por que ajudar faz bem a quem ajuda?", "Como convidar colegas para uma missão?", "Ver evidência de Dunn (2008)"],
  },
};

export function resolveClientPageContext(pathname: string): ClientPageContext {
  const path = (pathname || "/").toLowerCase();

  // 00. Portal Oficial Cidade Feliz · Brasília-DF (35 RAs · 6 Setores · Método FPT · Neuromarketing Ético)
  if (path === "/brasilia" || path.startsWith("/brasilia/")) {
    return {
      appId: "portal",
      skillTitle: "Consultora · Cidade Feliz Brasília-DF",
      pageLabel: "Portal Oficial · Brasília-DF (35 RAs)",
      pageTagline:
        "Triagem por 6 setores e 35 Regiões Administrativas, 4 ferramentas de mensuração (FIB-Cidades, FIB-T, COPSOQ-II/VitalOS NR-1), Método FPT e Observatório Territorial.",
      pageIcon: "globe",
      evidenceBadge: "Brasília-DF · 35 RAs · PAA v4.0",
      pageTags: [
        {
          label: "FIB-DF 9 Domínios",
          prompt:
            "Explique como funciona a pesquisa FIB-Cidades nos 9 domínios e como ela se conecta às 35 Regiões Administrativas de Brasília-DF.",
        },
        {
          label: "NR-1 / VitalOS™",
          prompt:
            "Como empresas do DF integram COPSOQ-II, VitalOS™ e o Playbook NR-1 para atender à Portaria MTE 1.419/2024?",
        },
        {
          label: "BNCC Escolas DF",
          prompt:
            "Como escolas do Distrito Federal alinham os cursos de Ciência do Bem-Estar e o Estúdio Educador IA às 10 competências da BNCC e à LGPD Art. 14?",
        },
        {
          label: "Plano 30/60/90",
          prompt:
            "Resuma o ciclo Mensurar → Educar → Transformar → Evoluir em 30, 60 e 90 dias para uma Região Administrativa de Brasília-DF.",
        },
      ],
      placeholder: "Pergunte sobre as 35 RAs, FIB-DF, NR-1/VitalOS, BNCC, ISO 37120/45003 ou Marketplace...",
      welcomeMessage: {
        id: "welcome-brasilia-df",
        role: "assistant",
        empathyLead: "Bem-vindo(a) ao Portal Oficial Cidade Feliz · Brasília-DF!",
        body: "Atuo como sua consultora territorial para as **35 Regiões Administrativas do DF** nos **6 setores da sociedade** (Cidadão, Educação, Empresas NR-1, Saúde, Governo e Sociedade Civil), integrando o ciclo **Mensurar → Educar → Transformar → Evoluir** do Instituto Felicidade para Todos. Como posso ajudar sua RA ou instituição agora?",
        citations: [
          "Instituto Felicidade para Todos · Recorde Mundial FIB",
          "Portaria MTE 1.419/2024 (NR-1)",
          "ISO 37120 · ISO 45003 · 10 Competências BNCC",
          "Agenda 2030 · 17 ODS",
        ],
        ctas: [
          {
            label: "Abrir Hub NR-1 / PGR",
            to: "/playbook-nr1",
            variant: "primary",
            actionType: "route",
          },
          {
            label: "Explorar Formação 7 Eixos",
            to: "/ciencia-da-felicidade/curso",
            variant: "outline",
            actionType: "route",
          },
        ],
        quickReplies: [
          "Compare as 4 ferramentas de mensuração",
          "Como aplicar o plano de 30/60/90 dias no DF?",
          "Quais normas ISO, BNCC e ODS estão alinhadas?",
        ],
        sourceNote:
          "Portal Oficial Cidade Feliz · Brasília-DF · Base científica verificada PAA v4.0 · Escopo educacional e de gestão (não clínico).",
        skillBadge: "Consultora · Brasília-DF",
      },
    };
  }

  // 0A. Estúdio Educador IA — Professores & Gestores (NotebookLM + 9 IAs + 40 Módulos RAG)
  if (path === "/estudio-educador-ia" || path.startsWith("/estudio-educador-ia/")) {
    return {
      appId: "escolas",
      skillTitle: "Co-Piloto Docente · Estúdio Educador IA",
      pageLabel: "Estúdio Educador IA · NotebookLM + 9 IAs",
      pageTagline:
        "Co-criação de aulas de 15 slides, infográficos, podcasts e campanhas escolares ancoradas na RAG real dos 40 módulos (PAA v4.0).",
      pageIcon: "graduation",
      evidenceBadge: "40 Módulos RAG · PAA v4.0",
      pageTags: [
        {
          label: "NotebookLM 15 Slides",
          prompt:
            "Explique o passo a passo para baixar a Fonte RAG (.md) aqui do Estúdio, subir no Google NotebookLM e gerar uma apresentação de 15 slides com rigor científico.",
        },
        {
          label: "Adaptar p/ Turma",
          prompt:
            "Como adaptar um módulo de Ciência do Bem-Estar para adolescentes do 8º e 9º ano sem parecer palestra moralista?",
        },
        {
          label: "Combinar 10 IAs",
          prompt:
            "Qual a melhor combinação entre NotebookLM, Napkin AI, Canva, Gamma e Imagen/Whisk para criar uma Semana do Bem-Estar em 30 dias?",
        },
        {
          label: "Checklist PAA & LGPD",
          prompt:
            "Quais cuidados do Protocolo Anti-Alucinação (PAA v4.0) e da LGPD Art. 14 devo garantir ao criar materiais escolares com IA?",
        },
      ],
      placeholder: "Pergunte sobre NotebookLM, 15 slides, prompts por módulo, infográficos ou campanhas...",
      welcomeMessage: {
        id: "welcome-estudio-educador-ia",
        role: "assistant",
        empathyLead: "Olá, educador(a)! Estou ativada como sua Co-Piloto Docente no Estúdio Educador IA.",
        body: "Domino os **40 módulos em RAG**, a **arquitetura neuroeducacional de 15 slides para Google NotebookLM** e o fluxo combinado com as **9 IAs complementares** (Gemini, Gamma, Napkin AI, Canva, Imagen/Whisk, Perplexity, ElevenLabs, Suno e Mentimeter). Me diga qual turma, módulo ou campanha você quer construir agora!",
        citations: [
          "Laurie Santos — Yale Science of Well-Being",
          "Seligman (2011) — PERMA+V",
          "Cipriano et al. (2023) — Meta-análise SEL",
          "LGPD Art. 14",
        ],
        ctas: [
          {
            label: "Ver Provinha da Alegria",
            to: "/provinha-da-alegria",
            variant: "primary",
            actionType: "route",
          },
          {
            label: "Explorar Formação 7 Eixos",
            to: "/ciencia-da-felicidade/curso",
            variant: "outline",
            actionType: "route",
          },
        ],
        quickReplies: [
          "Passo a passo no NotebookLM com arquivo .md",
          "Adaptar Módulo 01 para 9º ano em 50 min",
          "Criar campanha escolar de 30 dias com famílias",
        ],
        sourceNote:
          "Co-Piloto Docente especializada no Estúdio Educador IA · Base científica PAA v4.0 · Escopo educacional (não clínico).",
        skillBadge: "Co-Piloto Docente · Estúdio IA",
      },
    };
  }

  // 0. Estúdio White-Label Cidade Feliz & NR-1
  if (path === "/cidade-feliz-studio" || path.startsWith("/cidade-feliz-studio/")) {
    return {
      appId: "portal",
      skillTitle: "Consultora · Estúdio White-Label (Cidades & NR-1)",
      pageLabel: "Estúdio White-Label · Cidade Feliz & NR-1",
      pageTagline:
        "Personalização instantânea pela logomarca da prefeitura ou empresa (WCAG AA/AAA), diagnóstico territorial IA e PDFs oficiais.",
      pageIcon: "globe",
      evidenceBadge: "White-Label · PAA v4.0",
      pageTags: [
        {
          label: "Cores da Logo",
          prompt: "Como o Motor Camaleão extrai as cores da logomarca da prefeitura e garante acessibilidade WCAG?",
        },
        {
          label: "Diagnóstico Local",
          prompt: "Como o Diagnóstico Territorial cruza dados públicos oficiais com os 40 módulos do portal sem inventar estatísticas?",
        },
        {
          label: "NR-1 com Marca",
          prompt: "Como uma empresa aplica sua logomarca nos relatórios PGR/NR-1 e libera cursos gratuitos às famílias?",
        },
        {
          label: "Plano 90 Dias",
          prompt: "Explique os 3 ciclos de 30, 60 e 90 dias para implantar a Cidade Feliz sem onerar o orçamento público.",
        },
      ],
      placeholder: "Pergunte sobre White-Label, diagnóstico local, NR-1 ou implantação em escolas...",
      welcomeMessage: {
        id: "welcome-cidade-feliz-studio",
        role: "assistant",
        empathyLead: "Bem-vindo(a) ao Estúdio White-Label Cidade Feliz & NR-1!",
        body: "Aqui prefeituras e empresas sobem sua **logomarca** para gerar automaticamente toda a identidade visual do portal, dos **PDFs oficiais**, dos **certificados** e do **Diagnóstico Territorial Local**. Quer ajuda para testar um município ou montar o dossiê NR-1?",
        ctas: [
          {
            label: "Ver Estúdio Educador IA",
            to: "/estudio-educador-ia",
            variant: "primary",
            actionType: "route",
          },
          {
            label: "Abrir Hub NR-1 Gratuito",
            to: "/playbook-nr1",
            variant: "secondary",
            actionType: "route",
          },
        ],
        quickReplies: [
          "Por que isso é urgente nas escolas?",
          "Como funciona o Diagnóstico Local?",
          "Como a empresa usa sua marca na NR-1?",
        ],
        sourceNote: "Estúdio White-Label Cidade Feliz & NR-1 · Base PAA v4.0 · LGPD Art. 14.",
        skillBadge: "Consultora · White-Label & NR-1",
      },
    };
  }

  // 0. Modelo Demonstrativo Cívico — Sociedade Mais Feliz
  if (path === "/sociedade-feliz" || path.startsWith("/sociedade-feliz/")) {
    return {
      appId: "portal",
      skillTitle: "Mentora · Modelo Cívico & Municípios",
      pageLabel: "Sociedade Mais Feliz · Modelo Demonstrativo",
      pageTagline:
        "Democratização gratuita da Ciência da Felicidade via PERMA+V Express, Observatório Municipal anonimizado, NR-1 gratuito e rede de parceiros.",
      pageIcon: "globe",
      evidenceBadge: "Modelo Cívico · PAA v4.0",
      pageTags: [
        {
          label: "Observatório PERMA+V",
          prompt: "Como o diagnóstico PERMA+V Express anonimizado ajuda um município a planejar políticas de saúde mental?",
        },
        {
          label: "TV dos Ônibus & Mídia",
          prompt: "Como uma prefeitura pode divulgar cursos gratuitos de felicidade na TV dos ônibus, TV pública e escolas?",
        },
        {
          label: "NR-1 & Empresas",
          prompt: "Como o Hub NR-1 gratuito conecta empresas, colaboradores e famílias no modelo multiplicador?",
        },
        {
          label: "LGPD & Menores",
          prompt: "Quais salvaguardas da LGPD (Art. 14) protegem cidadãos e adolescentes na pesquisa municipal?",
        },
      ],
      placeholder: "Pergunte sobre o modelo cívico, plano municipal de 90 dias, NR-1 ou sorteios...",
      welcomeMessage: {
        id: "welcome-sociedade-feliz",
        role: "assistant",
        empathyLead: "Bem-vindo(a) à versão demonstrativa Sociedade Mais Feliz!",
        body: "Aqui você pode testar a **jornada cidadã completa (PERMA+V Express → trilha gratuita → Observatório Municipal anonimizado)** e abrir o **Plano de Implementação em Municípios (com PDF de 3 páginas)**. Como posso ajudar na sua avaliação?",
        ctas: [
          {
            label: "Testar Provinha da Alegria",
            to: "/provinha-da-alegria",
            variant: "primary",
            actionType: "route",
          },
          {
            label: "Abrir Hub NR-1 Gratuito",
            to: "/playbook-nr1",
            variant: "secondary",
            actionType: "route",
          },
        ],
        quickReplies: [
          "Como funciona o Observatório Municipal?",
          "Resuma o plano de 90 dias para prefeituras",
          "Como empresas e parceiros financiam a gratuidade?",
        ],
        sourceNote: "Modelo Demonstrativo Cívico · Base Científica Verificada (OMS, MTE NR-1, WHR, LGPD).",
        skillBadge: "Mentora · Sociedade Mais Feliz",
      },
    };
  }

  // 1. Formação em Ciência da Felicidade — 7 Eixos + 9 Instrumentos do Lab + Painéis
  if (path.startsWith("/ciencia-da-felicidade")) {
    const axisMatch = path.match(/eixo-(\d)/);
    const axisNum = axisMatch?.[1];
    if (axisNum && AXIS_CONTEXT_MAP[axisNum]) {
      const axis = AXIS_CONTEXT_MAP[axisNum];
      return {
        appId: "curso-7-eixos",
        skillTitle: `Mentora · Eixo ${axisNum}`,
        pageLabel: axis.title,
        pageTagline: axis.tagline,
        pageIcon: axis.icon,
        evidenceBadge: `Eixo ${axisNum} · Fontes Verificadas`,
        pageTags: axis.tags,
        placeholder: `Pergunte sobre o Eixo ${axisNum} ou qualquer tema da formação...`,
        welcomeMessage: {
          id: `welcome-eixo-${axisNum}`,
          role: "assistant",
          empathyLead: `Estou sintonizada com você no ${axis.title}.`,
          body: `${axis.tagline} Posso sintetizar este eixo em **tabela estruturada**, gerar uma **micro-prática de 60s** ou conectar o conteúdo a qualquer outro eixo da **formação completa**.`,
          citations: axis.citations,
          ctas: [
            {
              label: `Estudar Eixo ${axisNum} na prática`,
              to: `/ciencia-da-felicidade/eixo-${axisNum}/aprender`,
              variant: "primary",
              actionType: "route",
            },
            {
              label: "Abrir Laboratório Científico",
              to: "/ciencia-da-felicidade/lab",
              variant: "outline",
              actionType: "route",
            },
          ],
          quickReplies: axis.quickReplies,
          sourceNote: "Mentora contextualizada nesta página com acesso ao acervo científico verificado.",
          skillBadge: `Mentora · Eixo ${axisNum}`,
        },
      };
    }

    if (path.includes("/lab/")) {
      const slug = path.split("/lab/")[1]?.split("/")[0] ?? "";
      const labCtx = LAB_TOOL_CONTEXTS[slug];
      if (labCtx) {
        return {
          appId: "curso-7-eixos",
          skillTitle: labCtx.skillTitle,
          pageLabel: labCtx.pageLabel,
          pageTagline: labCtx.tagline,
          pageIcon: labCtx.icon,
          evidenceBadge: "Laboratório · Fontes Verificadas",
          pageTags: labCtx.tags,
          placeholder: `Tire dúvidas sobre ${labCtx.pageLabel.replace("Laboratório · ", "")}...`,
          welcomeMessage: {
            id: `welcome-lab-${slug}`,
            role: "assistant",
            empathyLead: `Estou acompanhando você em ${labCtx.pageLabel}.`,
            body: `${labCtx.tagline} Toque em qualquer **tag da página** acima ou pergunte livremente — domino tanto esta prática quanto **toda a base científica dos 7 Eixos**.`,
            citations: labCtx.citations,
            ctas: labCtx.ctas,
            quickReplies: labCtx.quickReplies,
            sourceNote: "Acompanhamento contextual do Laboratório Científico · Escopo educacional.",
            skillBadge: labCtx.skillTitle,
          },
        };
      }
    }

    if (path.includes("/lab")) {
      return {
        appId: "curso-7-eixos",
        skillTitle: "Mentora · Laboratório Científico",
        pageLabel: "Laboratório Científico · 9 Instrumentos",
        pageTagline: "9 práticas interativas de neurociência e psicologia comportamental (Iniciante → Mestre).",
        pageIcon: "flask",
        evidenceBadge: "9 Instrumentos · Base Verificada",
        pageTags: [
          { label: "Qual usar agora?", prompt: "Qual dos 9 instrumentos do Laboratório devo fazer em 2 minutos agora?" },
          { label: "Suspiro Fisiológico", prompt: "Explique a ciência do Suspiro Fisiológico (Balban 2023)." },
          { label: "Iniciante → Mestre", prompt: "Como funciona a pontuação IFT e a trilha Iniciante até Mestre?" },
          { label: "Desafio 21 vs 66 dias", prompt: "Por que a ciência fala em 66 dias no Desafio 21 Dias?" },
        ],
        placeholder: "Pergunte sobre os 9 instrumentos, evidências ou rotina...",
        welcomeMessage: {
          id: "welcome-curso-lab",
          role: "assistant",
          empathyLead: "Bem-vindo(a) ao Laboratório Científico — 9 Instrumentos Interativos.",
          body: "Ajudo você a escolher a prática certa para o momento (regulação emocional, foco, hábitos ou consolidação dos 7 Eixos) com **base científica verificada**.",
          table: {
            caption: "Atalho rápido por objetivo (2 a 5 min)",
            headers: ["Objetivo agora", "Instrumento ideal", "Pilar"],
            rows: [
              ["Reduzir tensão imediata", "Respiração Consciente (Suspiro Fisiológico)", "Vitalidade"],
              ["Organizar prioridades", "Roda da Vida PERMA+V", "Sistêmico"],
              ["Fixar os 7 Eixos", "Mapa Mental + Memória (48 pares)", "Engajamento"],
              ["Criar hábito real", "Desafio 21 Dias + Lab de Hipóteses", "Realização"],
            ],
          },
          ctas: [
            { label: "Abrir Respiração Consciente", to: "/ciencia-da-felicidade/lab/respiracao", variant: "primary", actionType: "route" },
            { label: "Abrir Mapa Mental", to: "/ciencia-da-felicidade/lab/mapa-mental", variant: "secondary", actionType: "route" },
          ],
          quickReplies: [
            "Qual prática fazer em 2 minutos?",
            "Como funciona a progressão IFT?",
            "Mostre os 7 Eixos em tabela",
          ],
          sourceNote: "Laboratório Científico · Base Científica Verificada.",
          skillBadge: "Mentora · Laboratório Científico",
        },
      };
    }

    if (path.includes("/painel")) {
      return {
        appId: "curso-7-eixos",
        skillTitle: "Mentora · Meu Painel",
        pageLabel: "Meu Painel · Formação 7 Eixos",
        pageTagline: "Diagnóstico PERMA+V 24 itens, Protocolo de 7 Dias, progresso nos eixos e pontos IFT.",
        pageIcon: "radar",
        evidenceBadge: "PERMA+V + Protocolo 7 Dias",
        pageTags: [
          { label: "PERMA+V 24 itens", prompt: "Como interpretar meu resultado no diagnóstico PERMA+V?" },
          { label: "Protocolo 7 Dias", prompt: "Como executar meu Protocolo de Ativação de 7 Dias com consistência?" },
          { label: "Rotina 15 min/sem", prompt: "Monte uma rotina enxuta de estudo nos 7 Eixos + Laboratório." },
          { label: "Facilitador Humano", prompt: "Como falar com o Facilitador Pedagógico sobre meu progresso?" },
        ],
        placeholder: "Pergunte sobre seu painel, PERMA+V ou próximo passo...",
        welcomeMessage: {
          id: "welcome-curso-painel",
          role: "assistant",
          empathyLead: "Estou conectada ao seu Painel da Formação em Ciência da Felicidade.",
          body: "Posso ajudar a interpretar seu **diagnóstico PERMA+V**, escolher a **alavanca prioritária** para o Protocolo de 7 Dias ou indicar qual módulo e ferramenta praticar hoje.",
          ctas: [
            { label: "Abrir Laboratório Científico", to: "/ciencia-da-felicidade/lab", variant: "primary", actionType: "route" },
            { label: "Ver Mapa dos 7 Eixos", to: "/ciencia-da-felicidade/curso", variant: "secondary", actionType: "route" },
          ],
          quickReplies: [
            "Como funciona o Protocolo de 7 Dias?",
            "Qual ferramenta fazer agora?",
            "Falar com Facilitador Pedagógico",
          ],
          sourceNote: "Painel Pessoal · Formação em Ciência da Felicidade.",
          skillBadge: "Mentora · Meu Painel",
        },
      };
    }

    if (path.includes("/docente")) {
      return {
        appId: "curso-7-eixos",
        skillTitle: "Mentora · Painel Docente",
        pageLabel: "Painel Docente · Formação 7 Eixos",
        pageTagline: "Roteiros de 10 minutos, mediação de turmas nos 7 Eixos e governança LGPD Art. 14.",
        pageIcon: "graduation",
        evidenceBadge: "Docente · SEL (N1) & LGPD",
        pageTags: [
          { label: "Roteiro 10 min", prompt: "Crie um roteiro de 10 minutos para aplicar em sala usando o Eixo 4." },
          { label: "LGPD Art. 14", prompt: "Como explicar aos pais a proteção de dados pela LGPD Art. 14?" },
          { label: "Piloto 4 Semanas", prompt: "Monte um piloto de 4 semanas com os 7 Eixos para minha turma." },
          { label: "Facilitador Humano", prompt: "Quero falar com o Facilitador Pedagógico sobre minha turma." },
        ],
        placeholder: "Pergunte sobre turmas, roteiros de aula ou LGPD...",
        welcomeMessage: {
          id: "welcome-curso-docente",
          role: "assistant",
          empathyLead: "Olá, educador(a)! Estou no modo Painel Docente da Formação.",
          body: "Posso gerar **roteiros prontos de 10 minutos**, conectar os **7 Eixos** às evidências **CASEL/SEL (Cipriano 2023)** e orientar toda a governança **LGPD Art. 14**.",
          ctas: [
            { label: "Explorar Eixo 4 · Educação", to: "/ciencia-da-felicidade/eixo-4", variant: "primary", actionType: "route" },
            { label: "Abrir Portal para Escolas", to: "/escolas", variant: "outline", actionType: "route" },
          ],
          quickReplies: [
            "Sugira dinâmica de 10 min",
            "Evidência SEL para apresentar à direção",
            "Falar com Facilitador Pedagógico",
          ],
          sourceNote: "Suporte pedagógico docente baseado em evidências N1.",
          skillBadge: "Mentora · Painel Docente",
        },
      };
    }

    if (path.includes("/curso")) {
      return {
        appId: "curso-7-eixos",
        skillTitle: "Mentora · Mapa Curricular",
        pageLabel: "Mapa Curricular · 7 Eixos & 35 Módulos",
        pageTagline: "7 pilares científicos, 4 Ciclos Pedagógicos, 10 dinâmicas por módulo e fontes verificadas.",
        pageIcon: "book",
        evidenceBadge: "7 Eixos · 35 Módulos · Fontes Verificadas",
        pageTags: [
          { label: "Tabela 7 Eixos", prompt: "Mostre o mapa completo dos 7 Eixos em tabela executiva." },
          { label: "4 Ciclos", prompt: "Como funcionam os 4 Ciclos Pedagógicos e as 10 dinâmicas ativas?" },
          { label: "Por onde começar?", prompt: "Por qual eixo devo começar conforme meu objetivo atual?" },
          { label: "Rigor Científico", prompt: "Quais cuidados metodológicos garantem o rigor científico neste curso?" },
        ],
        placeholder: "Pergunte sobre qualquer um dos 7 Eixos ou módulos...",
        welcomeMessage: {
          id: "welcome-curso-mapa",
          role: "assistant",
          empathyLead: "Você está no Mapa Curricular completo dos 7 Eixos.",
          body: "Cada eixo combina **5 módulos**, **10 dinâmicas ativas** (915 IFT/módulo) e conexão direta com os **9 instrumentos do Laboratório Científico**. Posso recomendar sua melhor porta de entrada agora.",
          table: {
            caption: "Jornada dos 7 Eixos da Formação",
            headers: ["Bloco", "Eixos e foco científico"],
            rows: [
              ["Eixos 1 e 2", "Florescimento (PERMA+V, Neurociência) + Sustentabilidade (ODS, 120 min)"],
              ["Eixos 3 e 4", "Economia (PNAS 2023, +13% campo) + Educação Positiva (SEL, LGPD)"],
              ["Eixos 5 a 7", "Direito (CF/88, ONU 65/309) + Trabalho (DRIVER/NR-1) + WHR 2025"],
            ],
          },
          ctas: [
            { label: "Começar pelo Eixo 1", to: "/ciencia-da-felicidade/eixo-1", variant: "primary", actionType: "route" },
            { label: "Abrir Laboratório Científico", to: "/ciencia-da-felicidade/lab", variant: "secondary", actionType: "route" },
          ],
          quickReplies: [
            "Por qual eixo devo começar?",
            "Como funcionam os 4 Ciclos?",
            "Quero falar com Facilitador Humano",
          ],
          sourceNote: "Currículo Oficial Verificado · Instituto Felicidade para Todos.",
          skillBadge: "Mentora · Mapa Curricular",
        },
      };
    }

    // Default /ciencia-da-felicidade landing
    return {
      appId: "curso-7-eixos",
      skillTitle: "Mentora · Formação 7 Eixos",
      pageLabel: "Formação em Ciência da Felicidade",
      pageTagline: "Visão geral da Formação: 7 Eixos, pensadores de referência, PERMA+V e Laboratório Científico.",
      pageIcon: "compass",
      evidenceBadge: "Formação Oficial · Fontes Verificadas",
      pageTags: [
        { label: "Mapa 7 Eixos", prompt: "Mostre o mapa oficial dos 7 Eixos da Formação em tabela." },
        { label: "PERMA+V 24 itens", prompt: "Como funciona a avaliação PERMA+V e o Protocolo de 7 Dias?" },
        { label: "9 Labs Práticos", prompt: "Quais são os 9 instrumentos do Laboratório Científico?" },
        { label: "Facilitador Humano", prompt: "Como falar com o Facilitador Pedagógico da Formação?" },
      ],
      placeholder: "Pergunte sobre os 7 Eixos, pensadores, PERMA+V ou Lab...",
      welcomeMessage: {
        id: "welcome-curso-7-eixos",
        role: "assistant",
        empathyLead: "Bem-vindo(a) à Formação em Ciência da Felicidade (7 Eixos).",
        body: "Conheço **todo o conteúdo científico** desta formação (7 Eixos, 9 instrumentos do Laboratório e avaliação PERMA+V) com referências verificadas. Como posso apoiar seus estudos hoje?",
        table: {
          caption: "Jornada oficial dos 7 Eixos (10 dinâmicas/módulo)",
          headers: ["Etapa", "Pilares científicos"],
          rows: [
            ["Eixos 1 e 2", "Florescimento (PERMA+V, SPIRE) + Sustentabilidade (ODS, Biofilia)"],
            ["Eixos 3 e 4", "Progresso Socioeconômico (PNAS 2023, Flow) + Educação (SEL, VIA)"],
            ["Eixos 5 a 7", "Direito (CF/88, ONU 65/309) + Trabalho (DRIVER/NR-1) + WHR 2025"],
          ],
        },
        ctas: [
          { label: "Começar pelo Eixo 1", to: "/ciencia-da-felicidade/eixo-1", variant: "primary", actionType: "route" },
          { label: "Abrir Laboratório Científico", to: "/ciencia-da-felicidade/lab", variant: "secondary", actionType: "route" },
        ],
        quickReplies: [
          "Por qual eixo devo começar?",
          "Me dê uma micro-prática de 60s",
          "Diferença entre os 2 programas",
        ],
        sourceNote: "Base curricular verificada · Instituto Felicidade para Todos.",
        skillBadge: "Mentora · Formação 7 Eixos",
      },
    };
  }

  // 1.5. Academia da Felicidade · GameLab, Arena PERMA+V e 8 Labs Científicos
  if (path.startsWith("/artigos-interativos")) {
    const isSomatic = path.includes("somatic-emotion-map");
    const isContagion = path.includes("christakis-social-contagion");
    const isFormula = path.includes("happiness-formula-nuance");
    const isHedonic = path.includes("hedonic-treadmill-savoring");
    const isHarvard = path.includes("harvard-85-years-life-sim");

    if (isHedonic) {
      return {
        appId: "bem-estar",
        skillTitle: "Mentora · Arena Hedônica",
        pageLabel: "Simulador Hedônico · Ter vs. Viver (6 Estudos)",
        pageTagline: "4 duelos reais, 4 Power-Ups (Antecipação, Savoring 3×, Reset 48h), 6 Flashcards e Quiz.",
        pageIcon: "sparkles",
        evidenceBadge: "GameLab · PAA v2.0",
        pageTags: [
          { label: "Reset 48h (Chocolate)", prompt: "Como o experimento do chocolate de Quoidbach & Dunn (2013) prova que pausar 48h aumenta o prazer?" },
          { label: "Antecipação (2014)", prompt: "Por que esperar por uma viagem dá alegria e rastrear uma compra dá impaciência (Kumar et al., 2014)?" },
          { label: "Savoring 3×", prompt: "Como aplicar os 3 tempos do Savoring (Bryant & Veroff, 2007) no meu dia a dia de estudante?" },
          { label: "Nuance PAA v2.0", prompt: "A adaptação hedônica é sempre vilã ou ela também protege nossa saúde emocional?" },
        ],
        placeholder: "Pergunte sobre os 4 duelos, Reset de 48h, Savoring ou os 6 estudos...",
        welcomeMessage: {
          id: "welcome-lab-hedonic",
          role: "assistant",
          empathyLead: "Bora desacelerar a Esteira Hedônica com ciência e leveza!",
          body: "Na **Arena Hedônica**, você testa **4 duelos reais** com **4 Power-Ups** validados em **6 estudos revisados por pares** (*Van Boven & Gilovich 2003*, *Bryant & Veroff 2007*, *Quoidbach & Dunn 2013*, *Kumar et al. 2014*). Qual duelo ou Power-Up mais te surpreendeu?",
          ctas: [
            { label: "Abrir Estudo de Harvard (85a)", to: "/artigos-interativos/harvard-85-years-life-sim", variant: "primary", actionType: "route" },
            { label: "Treinar Pilar P na Arena", to: "/perma?pillar=P", variant: "secondary", actionType: "route" },
          ],
          quickReplies: [
            "Me explique o Reset de 48h",
            "Por que Viver > Ter?",
            "Sugira 1 Savoring grátis hoje",
          ],
          sourceNote: "Debriefing Científico · 6 Estudos com DOI & Rigor PAA v2.0.",
          skillBadge: "Mentora · Arena Hedônica",
        },
      };
    }

    if (isHarvard) {
      return {
        appId: "bem-estar",
        skillTitle: "Mentora · Estudo de Harvard",
        pageLabel: "Estudo de Harvard (85 Anos) · Encruzilhadas & WISER",
        pageTagline: "Decisões 18→85 anos, Matriz 3h da Manhã (LGPD), Protocolo WISER, Mensagem 60s, Flashcards e Quiz.",
        pageIcon: "users",
        evidenceBadge: "GameLab · PAA v2.0",
        pageTags: [
          { label: "Colesterol vs Vínculos", prompt: "Por que os vínculos aos 50 anos previram saúde aos 80 melhor que o colesterol em Harvard?" },
          { label: "Protocolo WISER", prompt: "Como aplicar os 5 passos do protocolo WISER em um desentendimento com amigo ou família?" },
          { label: "Solidão vs Solitude", prompt: "Qual a diferença científica entre solidão crônica e solitude saudável (Holt-Lunstad, 2015)?" },
          { label: "Aptidão Social 60s", prompt: "Me ajude a treinar Aptidão Social na adolescência sem parecer forçado." },
        ],
        placeholder: "Pergunte sobre seu Legado aos 85, WISER, Aptidão Social ou Holt-Lunstad...",
        welcomeMessage: {
          id: "welcome-lab-harvard",
          role: "assistant",
          empathyLead: "Bem-vindo(a) aos 85 anos do maior estudo longitudinal sobre boa vida!",
          body: "Aqui você vive as **encruzilhadas dos 18 aos 85 anos** (*Waldinger & Schulz, 2023*; *Vaillant, 2012*; *Holt-Lunstad, 2010/2015*), mapeia sua **Matriz das 3h da Manhã** com privacidade LGPD e pratica o **Protocolo WISER**. Quer fazer o debriefing do seu Cartão de Legado?",
          ctas: [
            { label: "Treinar Pilar R na Arena", to: "/perma?pillar=R", variant: "primary", actionType: "route" },
            { label: "Ver Rede Viva 3 Graus", to: "/artigos-interativos/christakis-social-contagion", variant: "secondary", actionType: "route" },
          ],
          quickReplies: [
            "Explique Aptidão Social",
            "Como usar o método WISER?",
            "Qual a limitação histórica (PAA)?",
          ],
          sourceNote: "Harvard Study (1938–2025) & Holt-Lunstad (2010/2015) · Rigor PAA v2.0.",
          skillBadge: "Mentora · Estudo de Harvard",
        },
      };
    }

    if (path.includes("cognitive-illusions-miswanting")) {
      return {
        appId: "bem-estar",
        skillTitle: "Mentora · Museu de Ilusões",
        pageLabel: "Museu de Ilusões · Pódio Prata vs. Bronze & G.I. Joe",
        pageTagline: "Calibrador óptico a laser, Pódio Olímpico (Medvec 1995), Feed & 3 Travas Ambientais, Flashcards e Quiz.",
        pageIcon: "brain",
        evidenceBadge: "GameLab · PAA v2.0",
        pageTags: [
          { label: "Prata vs. Bronze", prompt: "Por que medalhistas de bronze sorriem mais que os de prata (Medvec et al., 1995)?" },
          { label: "Falácia G.I. Joe", prompt: "Por que apenas saber que o feed é filtrado não protege nossa autoestima (Santos & Gendler, 2014)?" },
          { label: "3 Travas Ambientais", prompt: "Me ajude a aplicar as 3 Travas Ambientais contra comparação social nesta semana." },
          { label: "Miswanting", prompt: "O que é miswanting (Wilson & Gilbert, 2005) e como evitar na vida de estudante?" },
        ],
        placeholder: "Pergunte sobre Ebbinghaus, Pódio Olímpico, Falácia G.I. Joe ou Miswanting...",
        welcomeMessage: {
          id: "welcome-lab-illusions",
          role: "assistant",
          empathyLead: "Bem-vindo(a) ao Museu de Ilusões — onde sua intuição é testada ao vivo!",
          body: "Aqui você calibra ilusões ópticas a laser, testa o **Paradoxo do Pódio Olímpico (Medvec et al., 1995)** e desarma a **Falácia G.I. Joe (Santos & Gendler, 2014)** com **3 Travas Ambientais**. Qual ilusão mais te surpreendeu?",
          ctas: [
            { label: "Abrir Radar de Atenção (LAB 07)", to: "/artigos-interativos/wandering-mind-attention", variant: "primary", actionType: "route" },
            { label: "Treinar Pilar M na Arena", to: "/perma?pillar=M", variant: "secondary", actionType: "route" },
          ],
          quickReplies: [
            "Por que Bronze > Prata no pódio?",
            "Explique a Falácia G.I. Joe",
            "Como calibrar meu feed hoje?",
          ],
          sourceNote: "Medvec (1995) · Wilson & Gilbert (2005) · Santos & Gendler (2014) · PAA v2.0.",
          skillBadge: "Mentora · Museu de Ilusões",
        },
      };
    }

    if (path.includes("wandering-mind-attention")) {
      return {
        appId: "bem-estar",
        skillTitle: "Mentora · Radar de Atenção Plena",
        pageLabel: "Radar de Presença · Science 46,9%, DMN & Canal do Flow",
        pageTagline: "Radar vivo de distrações, 4 bipes (Science 2010), Âncora 3-2-1 de 60s, Mapa do Flow, Flashcards e Quiz.",
        pageIcon: "compass",
        evidenceBadge: "GameLab · PAA v2.0",
        pageTags: [
          { label: "Regra 46,9% (Science)", prompt: "O que o estudo de Killingsworth & Gilbert (2010, Science) descobriu sobre mente que divaga?" },
          { label: "Rede DMN", prompt: "O que é a Rede de Modo Padrão (DMN) e quando divagar ajuda vs. atrapalha?" },
          { label: "Canal do Flow", prompt: "Como equilibrar desafio e habilidade para entrar em Flow nos estudos (Csikszentmihalyi)?" },
          { label: "Custo 23 min", prompt: "Por que interrupções de celular cobram cerca de 23 minutos de recuperação (Mark et al., 2008)?" },
        ],
        placeholder: "Pergunte sobre divagação (46,9%), DMN, Âncora 3-2-1 ou Canal do Flow...",
        welcomeMessage: {
          id: "welcome-lab-attention",
          role: "assistant",
          empathyLead: "Vamos tirar sua atenção do modo 12 abas abertas!",
          body: "No **Radar de Presença (LAB 07)**, você compara seu dia com os **46,9% da Science (Killingsworth & Gilbert, 2010)**, pratica a **Âncora 3-2-1 de 60s** e calibra o **Canal do Flow**. Qual foi seu índice nos 4 bipes?",
          ctas: [
            { label: "Abrir Arquiteto WOOP (LAB 08)", to: "/artigos-interativos/woop-if-then-architecture", variant: "primary", actionType: "route" },
            { label: "Treinar Pilar E na Arena", to: "/perma?pillar=E", variant: "secondary", actionType: "route" },
          ],
          quickReplies: [
            "Explique a Rede de Modo Padrão (DMN)",
            "Como entrar em Flow estudando?",
            "Sugira um bloco sem celular hoje",
          ],
          sourceNote: "Killingsworth & Gilbert (2010) · Mark et al. (2008) · Csikszentmihalyi (1990) · PAA v2.0.",
          skillBadge: "Mentora · Radar de Atenção Plena",
        },
      };
    }

    if (path.includes("woop-if-then-architecture")) {
      return {
        appId: "bem-estar",
        skillTitle: "Mentora · Arquiteto WOOP",
        pageLabel: "Estúdio Arquiteto WOOP · Contraste Mental & SE-ENTÃO",
        pageTagline: "Curva 21 dias (Fantasia vs. WOOP), 5 Dominós, Cartão WOOP salvo + Design de Fricção, Flashcards e Quiz.",
        pageIcon: "flame",
        evidenceBadge: "GameLab · PAA v2.0",
        pageTags: [
          { label: "Fantasia vs. WOOP", prompt: "Por que só pensar positivo reduz a energia para agir segundo Oettingen & Mayer (2002)?" },
          { label: "SE-ENTÃO (d=0,65)", prompt: "Como escrever um plano SE-ENTÃO imbatível (Gollwitzer & Sheeran, 2006)?" },
          { label: "Design de Fricção", prompt: "Como usar o ambiente (Wood & Neal, 2007) para depender menos de força de vontade?" },
          { label: "Regra 66 Dias", prompt: "Hábito se forma em 21 ou 66 dias? O que acontece se eu falhar 1 dia (Lally et al., 2010)?" },
        ],
        placeholder: "Pergunte sobre seu Cartão WOOP, SE-ENTÃO, fricção ambiental ou 66 dias...",
        welcomeMessage: {
          id: "welcome-lab-woop",
          role: "assistant",
          empathyLead: "Hora de transformar boa intenção em arquitetura comportamental real!",
          body: "No **Estúdio Arquiteto WOOP (LAB 08)**, você vê por que **Fantasia Pura** trava a ação (**Oettingen & Mayer, 2002**), testa a cascata de **5 Dominós** e salva seu **Cartão WOOP + SE-ENTÃO (d = 0,65)**. Quer revisar seu gatilho comigo?",
          ctas: [
            { label: "Treinar Pilar A na Arena", to: "/perma?pillar=A", variant: "primary", actionType: "route" },
            { label: "Abrir Museu de Ilusões (LAB 01)", to: "/artigos-interativos/cognitive-illusions-miswanting", variant: "secondary", actionType: "route" },
          ],
          quickReplies: [
            "Avalie meu plano SE-ENTÃO",
            "Por que só sonhar trava a ação?",
            "E se eu falhar 1 dia no hábito?",
          ],
          sourceNote: "Oettingen (2014) · Gollwitzer & Sheeran (2006) · Wood & Neal (2007) · Lally (2010).",
          skillBadge: "Mentora · Arquiteto WOOP",
        },
      };
    }

    return {
      appId: "bem-estar",
      skillTitle: isSomatic
        ? "Mentora · Atlas Somático (14 Emoções)"
        : isContagion
          ? "Mentora · Rede Viva (3 Graus)"
          : isFormula
            ? "Mentora · Observatório 40% (HAP)"
            : "Mentora · Artigos GameLab",
      pageLabel: isSomatic
        ? "Laboratório Somático · Nummenmaa et al. (2014)"
        : isContagion
          ? "O Poder das Conexões · Rede Viva 3 Graus"
          : isFormula
            ? "Observatório Holográfico · Fórmula da Felicidade"
            : "Academia da Felicidade · 8 Artigos Interativos",
      pageTagline: isSomatic
        ? "14 emoções mapeadas no corpo (PNAS, n=701), Desafio emBODY e regulação somática de 30s."
        : isContagion
          ? "Personagens reais da escola e família em ondas de 1º (+15%), 2º (+10%) e 3º (+6%) graus."
          : isFormula
            ? "Radar holográfico das 3 eras (2005 · 2019 · 2021+), 6 vetores práticos e score HAP."
            : "Experimente a ciência jogando, abra os dossiês com DOI e faça debriefing ao vivo.",
      pageIcon: isSomatic ? "flame" : isContagion ? "network" : isFormula ? "radar" : "flask",
      evidenceBadge: "GameLab · PAA v2.0",
      pageTags: isSomatic
        ? [
            { label: "Cores das 14 Emoções", prompt: "Explique em tabela o significado das cores quentes e frias no estudo de Nummenmaa (2014, PNAS)." },
            { label: "Ansiedade no Corpo", prompt: "Por que a ansiedade esquenta o peito e esfria as mãos/pernas? Me dê um comando de 30s." },
            { label: "Desafio emBODY", prompt: "Como a ferramenta emBODY (701 pessoas) foi usada no artigo original da PNAS?" },
            { label: "Regulação 4-6", prompt: "Me ensine a respiração 4-6 para acalmar o mapa térmico agora." },
          ]
        : isContagion
          ? [
              { label: "Regra dos 3 Graus", prompt: "Explique como funciona o contágio emocional em 1º (+15%), 2º (+10%) e 3º (+6%) graus (Fowler & Christakis, 2008)." },
              { label: "Clima Escolar", prompt: "Por que agradecer pelo nome à Dona Cida ou ao Seu João muda o clima da escola?" },
              { label: "Nuance Científica", prompt: "Qual a diferença entre contágio emocional real e homofilia na pesquisa do BMJ?" },
              { label: "Micro-gesto Hoje", prompt: "Me sugira 1 micro-gesto de gentileza de 10 segundos para testar hoje na escola." },
            ]
          : isFormula
            ? [
                { label: "Eras 2005→2021", prompt: "Compare em tabela as 3 eras da Fórmula da Felicidade (Lyubomirsky 2005, Brown & Rohrer 2020 e Sheldon & Lyubomirsky 2021)." },
                { label: "Modelo HAP", prompt: "O que é o modelo HAP (Prevenção da Adaptação Hedônica) e por que variedade importa?" },
                { label: "6 Vetores Práticos", prompt: "Por qual dos 6 vetores dos 40% intencionais devo começar hoje?" },
                { label: "Sem Positividade Tóxica", prompt: "Por que a ciência atual diz que circunstâncias e segurança pesam de verdade?" },
              ]
            : [
                { label: "Arena Hedônica", prompt: "Como o Reset de Contraste de 48h e o Savoring vencem a Esteira Hedônica?" },
                { label: "Harvard (85 Anos)", prompt: "Por que vínculos aos 50 anos previram saúde aos 80 melhor que o colesterol em Harvard?" },
                { label: "Atlas Somático 14", prompt: "Como funciona o mapa corporal das 14 emoções de Nummenmaa (2014)?" },
                { label: "Rede Viva 3 Graus", prompt: "Como funciona o contágio emocional em 3 graus na escola (Fowler & Christakis, 2008)?" },
              ],
      placeholder: "Pergunte sobre o experimento, as cores, a rede, os 40% ou o artigo...",
      welcomeMessage: {
        id: `welcome-lab-${isSomatic ? "somatic" : isContagion ? "contagion" : isFormula ? "formula" : "all"}`,
        role: "assistant",
        empathyLead: isSomatic
          ? "Bora traduzir o que seu corpo anda sentindo!"
          : isContagion
            ? "Que legal ver você explorando a Rede Viva de 3 Graus!"
            : isFormula
              ? "Bem-vindo(a) ao Observatório Holográfico dos 40% Intencionais!"
              : "Olá! Estou no modo GameLab Científico da Academia da Felicidade.",
        body: isSomatic
          ? "No **Atlas Somático (Nummenmaa et al., 2014 · PNAS)**, cada cor traduz uma resposta real do seu sistema nervoso. Se quiser, me diga qual emoção você inspecionou ou sua nota no **Desafio emBODY** que eu faço o debriefing com você!"
          : isContagion
            ? "Com base em **Fowler & Christakis (2008, BMJ)**, um gesto simples com a **Dona Cida**, o **Seu João**, a **Bia** ou sua **família** pode ecoar até o **3º grau**. Quer explorar a ciência por trás ou planejar um gesto real para hoje?"
            : isFormula
              ? "Aqui você testa as **3 eras científicas (2005 · 2019 · 2021+)** e calibra os **6 vetores práticos** sem cair na positividade tóxica nem na adaptação hedônica (**modelo HAP**). Qual build você testou?"
              : "Aqui os estudos clássicos viram **experimentos jogáveis** com fontes verificáveis e leveza. Posso fazer o debriefing do seu resultado ou conectar o lab a uma prática rápida de 60s.",
        ctas: [
          { label: "Abrir Arena PERMA+V", to: "/perma", variant: "primary", actionType: "route" },
          { label: "Voltar à Academia", to: "/academia-felicidade", variant: "secondary", actionType: "route" },
        ],
        quickReplies: isSomatic
          ? ["Explique o mapa da Ansiedade", "Como funciona o Desafio emBODY?", "Me dê um comando de 30s"]
          : isContagion
            ? ["Explique a regra dos 3 graus", "Qual a nuance científica (BMJ)?", "Sugira um gesto real hoje"]
            : isFormula
              ? ["Compare 2005, 2019 e 2021+", "Como evitar adaptação hedônica?", "Qual vetor começar hoje?"]
              : ["Como funciona o Reset de 48h?", "Explique o Estudo de Harvard", "Explique o Atlas Somático (PNAS)"],
        sourceNote: "Debriefing Científico · Rigor PAA v2.0 & Fontes Originais.",
        skillBadge: isSomatic
          ? "Mentora · Atlas Somático"
          : isContagion
            ? "Mentora · Rede Viva 3 Graus"
            : isFormula
              ? "Mentora · Observatório 40%"
              : "Mentora · Artigos GameLab",
      },
    };
  }

  if (path.startsWith("/perma") || path.startsWith("/academia-felicidade")) {
    const isPerma = path.startsWith("/perma");
    return {
      appId: "bem-estar",
      skillTitle: isPerma ? "Coach · Arena PERMA+V" : "Mentora · Academia da Felicidade",
      pageLabel: isPerma
        ? "Oficina & Arena PERMA+V (GameLab)"
        : "Academia da Felicidade · Hub GameLab",
      pageTagline: isPerma
        ? "6 arquétipos jogáveis, Bosses Cotidianos, Missões Relâmpago de 60–90s e Radar Longitudinal."
        : "Laboratórios científicos jogáveis, Arena de Hábitos e gamificação ética SDT (sem culpa).",
      pageIcon: isPerma ? "radar" : "sparkles",
      evidenceBadge: "Academia · PERMA+V",
      pageTags: [
        { label: "Bosses Cotidianos", prompt: "Como derrotar o Boss do Scroll Infinito ou da Procrastinação Perfeccionista usando ciência?" },
        { label: "Radar PERMA+V", prompt: "Como interpretar meu Pilar em Recarga no Radar PERMA+V?" },
        { label: "Escudo Anti-Culpa", prompt: "Como funciona a gamificação ética SDT e o Escudo de Constância?" },
        { label: "Missão 60s", prompt: "Me dê uma Missão Relâmpago científica de 60 segundos para agora." },
      ],
      placeholder: "Pergunte sobre os Bosses, Radar PERMA+V, missões ou labs...",
      welcomeMessage: {
        id: isPerma ? "welcome-perma-arena" : "welcome-academia-hub",
        role: "assistant",
        empathyLead: isPerma
          ? "Bem-vindo(a) à Oficina & Arena PERMA+V!"
          : "Bem-vindo(a) à Academia da Felicidade GameLab!",
        body: isPerma
          ? "Aqui os **6 pilares PERMA+V** viram **classes jogáveis** para vencer bosses reais do seu dia (como o *Loop do Scroll Infinito* e o *Modo Zumbi*) com micro-práticas de 60–90s baseadas em ciência. Qual pilar está em recarga hoje?"
          : "Aqui você joga **8 laboratórios científicos interativos** (Rede Viva 3D, Atlas Somático de 14 emoções, Observatório dos 40%), treina na **Arena de Hábitos** e evolui com **gamificação ética SDT** — sem rankings tóxicos nem culpa.",
        ctas: [
          {
            label: isPerma ? "Jogar os 8 Labs Científicos" : "Abrir Arena de Hábitos",
            to: isPerma ? "/artigos-interativos" : "/perma",
            variant: "primary",
            actionType: "route",
          },
          {
            label: "Ver Rede Viva 3D",
            to: "/artigos-interativos/christakis-social-contagion",
            variant: "secondary",
            actionType: "route",
          },
        ],
        quickReplies: [
          "Qual Boss enfrentar hoje?",
          "Como funciona a gamificação ética SDT?",
          "Me dê uma Missão Relâmpago de 60s",
        ],
        sourceNote: "Academia da Felicidade · Seligman (2011), Deci & Ryan (2000) & LGPD Art. 14.",
        skillBadge: isPerma ? "Coach · Arena PERMA+V" : "Mentora · Academia da Felicidade",
      },
    };
  }

  // 2. Ciência do Bem-Estar Educacional
  if (path.startsWith("/ciencia-do-bem-estar")) {
    return {
      appId: "bem-estar",
      skillTitle: "Tutora · Bem-Estar Educacional",
      pageLabel: "Ciência do Bem-Estar Educacional",
      pageTagline: "5 módulos práticos, Academia da Felicidade GameLab e 12+ ferramentas (inspiração independente em Yale).",
      pageIcon: "sparkles",
      evidenceBadge: "5 Módulos · Base Verificada",
      pageTags: [
        { label: "5 Módulos", prompt: "Resuma os 5 Módulos do Ciência do Bem-Estar Educacional em tabela." },
        { label: "Academia GameLab", prompt: "Quais laboratórios jogáveis existem na Academia da Felicidade?" },
        { label: "Ansiedade 60s", prompt: "Estou ansioso com provas ou entregas: me dê uma prática de 60 segundos." },
        { label: "Método WOOP", prompt: "Como aplicar o método WOOP e planos Se–Então na rotina?" },
      ],
      placeholder: "Pergunte sobre os 5 Módulos, Academia GameLab, ansiedade ou WOOP...",
      welcomeMessage: {
        id: "welcome-bem-estar",
        role: "assistant",
        empathyLead: "Olá! Estou no modo Ciência do Bem-Estar Educacional.",
        body: "Este programa brasileiro independente reúne **5 módulos práticos**, a **Academia da Felicidade GameLab** (8 laboratórios jogáveis + Arena PERMA+V) e **12+ ferramentas** para aplicar em 5–10 minutos por dia.",
        table: {
          caption: "Mapa rápido dos 5 Módulos",
          headers: ["Módulo", "Tema científico central"],
          rows: [
            ["1 · Armadilhas da Mente", "Miswanting e Falácia de G.I. Joe"],
            ["2 · Bug das Expectativas", "Adaptação hedônica e comparação social"],
            ["3 · 6 Rewirements", "Conexão, bondade, gratidão, flow, sono e tempo"],
            ["4–5 · Presença & WOOP", "Savoring, atenção plena e hábitos duradouros"],
          ],
        },
        ctas: [
          { label: "Abrir Academia da Felicidade", to: "/academia-felicidade", variant: "primary", actionType: "route" },
          { label: "Ir para os 5 Módulos", to: "#modulos", variant: "secondary", actionType: "scroll" },
        ],
        quickReplies: [
          "Estou ansioso com provas: prática 60s",
          "Quais laboratórios existem na Academia?",
          "Comparar com o Curso 7 Eixos",
        ],
        sourceNote: "Iniciativa brasileira independente (sem afiliação ou endosso da Yale University).",
        skillBadge: "Tutora · Bem-Estar Educacional",
      },
    };
  }

  // 3. Dashboards (Aluno, Docente, Admin)
  if (path.startsWith("/inicio") || path.startsWith("/dashboard")) {
    return {
      appId: "dashboard",
      skillTitle: "Tutora · Painel do Aluno",
      pageLabel: "Dashboard do Estudante",
      pageTagline: "Central unificada com os 5 Módulos, Formação 7 Eixos, check-in e 12+ ferramentas.",
      pageIcon: "compass",
      evidenceBadge: "Painel do Estudante · Base Verificada",
      pageTags: [
        { label: "Rotina 5 min", prompt: "Monte minha rotina de 5 minutos hoje combinando os 2 programas." },
        { label: "Prática 60s", prompt: "Me dê uma micro-prática de 60 segundos para foco agora." },
        { label: "7 Eixos", prompt: "Mostre o resumo dos 7 Eixos da Formação." },
        { label: "Facilitador", prompt: "Como falar com o Facilitador Pedagógico Humano?" },
      ],
      placeholder: "Pergunte sobre seus módulos, 7 Eixos ou prática 60s...",
      welcomeMessage: {
        id: "welcome-dashboard-aluno",
        role: "assistant",
        empathyLead: "Que bom ver você no Dashboard do Estudante!",
        body: "Daqui você navega direto pelos **5 Módulos do Ciência do Bem-Estar**, pela **Formação 7 Eixos** e pelo **Laboratório Científico**. Quer organizar seus próximos 5 minutos?",
        table: {
          caption: "Atalhos rápidos no seu painel",
          headers: ["Área", "O que fazer agora"],
          rows: [
            ["5 Módulos", "Aulas curtas, Quiz Adaptativo e Flashcards"],
            ["Formação 7 Eixos", "Aprofundamento semanal + 9 Instrumentos do Lab"],
            ["Prática 60s", "Suspiro Fisiológico, Roda da Vida e Gratidão"],
          ],
        },
        ctas: [
          { label: "Abrir Formação 7 Eixos", to: "/ciencia-da-felicidade", variant: "primary", actionType: "route" },
          { label: "Abrir Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
        ],
        quickReplies: ["Qual módulo começar hoje?", "Me dê uma prática de 60s agora", "Como combinar os 2 cursos?"],
        sourceNote: "Conectada à sua jornada no Painel do Estudante.",
        skillBadge: "Tutora · Painel do Aluno",
      },
    };
  }

  if (path.startsWith("/docente")) {
    return {
      appId: "dashboard",
      skillTitle: "Mentora · Painel Docente",
      pageLabel: "Dashboard do Professor / Educador",
      pageTagline: "Roteiros de 10 minutos para aula, formação nos 7 Eixos e privacidade LGPD Art. 14.",
      pageIcon: "graduation",
      evidenceBadge: "Docente · Evidência SEL (N1)",
      pageTags: [
        { label: "Dinâmica 10 min", prompt: "Sugira uma dinâmica de 10 minutos para aplicar em sala de aula." },
        { label: "LGPD Art. 14", prompt: "Como funciona a privacidade LGPD Art. 14 das turmas?" },
        { label: "Eixo 4 · Educação", prompt: "Resuma as evidências do Eixo 4 para professores." },
        { label: "Facilitador", prompt: "Quero falar com o Facilitador Pedagógico da plataforma." },
      ],
      placeholder: "Pergunte sobre roteiros de aula, 7 Eixos ou LGPD...",
      welcomeMessage: {
        id: "welcome-dashboard-docente",
        role: "assistant",
        empathyLead: "Bem-vindo(a) ao Painel Docente do Minha Felicidade.",
        body: "Posso ajudar você a planejar **dinâmicas de 10 minutos para sala de aula**, conectar os **5 Módulos dos alunos** à formação docente nos **7 Eixos** ou detalhar a **LGPD Art. 14**.",
        ctas: [
          { label: "Abrir Formação 7 Eixos", to: "/ciencia-da-felicidade", variant: "primary", actionType: "route" },
          { label: "Ver 5 Módulos dos Estudantes", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
        ],
        quickReplies: ["Sugira uma dinâmica de 10 min", "Como aplicar o Módulo 1 na turma?", "Como funciona a LGPD Art. 14?"],
        sourceNote: "Suporte pedagógico baseado em evidências SEL.",
        skillBadge: "Mentora · Painel Docente",
      },
    };
  }

  if (path.startsWith("/admin")) {
    return {
      appId: "dashboard",
      skillTitle: "Consultora · Painel Admin",
      pageLabel: "Dashboard Administrativo",
      pageTagline: "Governança multiperfil (Aluno, Docente, Gestor, Admin), licenças e LGPD Art. 14.",
      pageIcon: "shield",
      evidenceBadge: "Admin · Governança & LGPD",
      pageTags: [
        { label: "4 Perfis", prompt: "Resuma em tabela a arquitetura dos 4 dashboards do ecossistema." },
        { label: "Licenciamento", prompt: "Como funciona o licenciamento escolar e corporativo por volume?" },
        { label: "LGPD Art. 14", prompt: "Quais controles de privacidade protegem alunos menores de idade?" },
        { label: "Facilitador", prompt: "Como configurar o Facilitador Pedagógico Humano para nossa instituição?" },
      ],
      placeholder: "Pergunte sobre licenças, perfis ou governança...",
      welcomeMessage: {
        id: "welcome-dashboard-admin",
        role: "assistant",
        empathyLead: "Estou no modo Administrativo do ecossistema Minha Felicidade.",
        body: "Posso detalhar a estrutura dos **4 perfis (Aluno, Docente, Gestor e Admin)**, o modelo de licenciamento por volume ou os protocolos de conformidade **LGPD Art. 14**.",
        ctas: [
          { label: "Abrir Portal para Escolas", to: "/escolas", variant: "primary", actionType: "route" },
          { label: "Ver Planos e Licenças", to: "/subscription", variant: "secondary", actionType: "route" },
        ],
        quickReplies: ["Resumo da arquitetura multiperfil", "Valores de licenciamento escolar", "Comparar os 2 programas"],
        sourceNote: "Visão administrativa e governança institucional.",
        skillBadge: "Consultora · Painel Admin",
      },
    };
  }

  // 4. Escolas & Demonstração
  if (path.startsWith("/escolas") || path.startsWith("/escola") || path.startsWith("/demonstracao")) {
    const isDemo = path.startsWith("/demonstracao");
    const isGestorDash = path === "/escola" || path.startsWith("/escola/");
    return {
      appId: isDemo ? "demo" : "escolas",
      skillTitle: isDemo ? "Guia · Central Demo" : isGestorDash ? "Consultora · Painel da Escola" : "Consultora · Escolas & LGPD",
      pageLabel: isDemo ? "Central de Demonstração" : isGestorDash ? "Dashboard do Gestor Escolar" : "Portal Institucional para Escolas",
      pageTagline: isDemo
        ? "Explore os 4 dashboards (Aluno, Docente, Gestor e Admin) e os 2 programas em 1 clique."
        : "Implantação escolar com consentimento parental LGPD Art. 14 e formação docente nos 7 Eixos.",
      pageIcon: isDemo ? "compass" : "shield",
      evidenceBadge: isDemo ? "Sandbox Interativo · 4 Perfis" : "Escolas · SEL (N1) & LGPD Art. 14",
      pageTags: [
        { label: "LGPD Art. 14", prompt: "Como funciona a LGPD Art. 14 e privacidade agregada para escolas?" },
        { label: "Piloto 4 Semanas", prompt: "Monte um plano de piloto escolar de 4 semanas em tabela." },
        { label: "Planos Escolares", prompt: "Quais são os valores por aluno e descontos para escolas?" },
        { label: "Facilitador Humano", prompt: "Quero falar com um Facilitador Pedagógico sobre minha escola." },
      ],
      placeholder: "Pergunte sobre LGPD Art. 14, piloto escolar ou painéis...",
      welcomeMessage: {
        id: isDemo ? "welcome-demo" : "welcome-escolas",
        role: "assistant",
        empathyLead: isDemo
          ? "Bem-vindo(a) à Central Interativa de Demonstração!"
          : "Estou no modo institucional — foco em Escolas, Docentes e LGPD.",
        body: isDemo
          ? "Aqui você alterna entre os **4 dashboards** e acessa os **5 Módulos do Ciência do Bem-Estar** e a **Formação 7 Eixos**. Quer um roteiro guiado ou falar com um facilitador humano?"
          : "Posso detalhar o consentimento parental verificável (**LGPD Art. 14**), explicar indicadores agregados sem exposição individual ou desenhar um piloto de 4 semanas.",
        table: {
          caption: "Camadas da implantação escolar segura",
          headers: ["Camada", "Entrega principal"],
          rows: [
            ["Estudantes", "5 Módulos + trilhas de 5 min com LGPD Art. 14"],
            ["Docentes", "Formação nos 7 Eixos + dinâmicas para sala"],
            ["Gestão", "Painel agregado com proteção de privacidade"],
          ],
        },
        ctas: [
          {
            label: isDemo ? "Abrir Formação 7 Eixos" : "Abrir Portal para Escolas",
            to: isDemo ? "/ciencia-da-felicidade" : "/escolas",
            variant: "primary",
            actionType: "route",
          },
          { label: "Ver Planos e Licenciamento", to: "/subscription", variant: "outline", actionType: "route" },
        ],
        quickReplies: ["Como funciona a LGPD Art. 14?", "Monte um piloto escolar de 4 semanas", "Quais são os valores para escolas?"],
        sourceNote: "Governança educacional alinhada à LGPD Art. 14.",
        skillBadge: isDemo ? "Guia · Central Demo" : isGestorDash ? "Consultora · Painel da Escola" : "Consultora · Escolas & LGPD",
      },
    };
  }

  // 5. Portal Principal Unificado (/)
  return {
    appId: "portal",
    skillTitle: "Guia Mestre · Ecossistema Felicidade para Todos",
    pageLabel: "Instituto Felicidade para Todos",
    pageTagline:
      "6 trilhas gratuitas, Projetos em Destaque (VitalOS e Game da Felicidade), marcos históricos e Atendimento Presencial.",
    pageIcon: "compass",
    evidenceBadge: "Ecossistema Completo · Fontes Verificadas",
    pageTags: [
      { label: "6 Trilhas Gratuitas", prompt: "Compare em tabela as 6 trilhas gratuitas para Cidadão, Escolas, Empresas, Cidades, Comunidades e ONGs." },
      { label: "VitalOS · NR-1", prompt: "Como funciona o VitalOS (vitalos.com.br) para adequação à NR-1 e saúde organizacional?" },
      { label: "Game da Felicidade", prompt: "Como o Game da Felicidade (gamedafelicidade.com.br) transforma ciência da felicidade em hábitos?" },
      { label: "Pesquisas & Selo ODS", prompt: "Quais são os grandes projetos realizados pelo Instituto (Selo ODS, FIB Brasília e Maior Pesquisa Educacional)?" },
    ],
    placeholder: "Pergunte sobre as trilhas gratuitas, VitalOS, Game da Felicidade, pesquisas ou atendimento...",
    welcomeMessage: {
      id: "welcome-portal",
      role: "assistant",
      empathyLead: "Que bom ter você aqui! Eu sou a Sra. AlegrIA.",
      body: "Estou aqui para tornar sua descoberta mais leve, clara e no seu ritmo. **Escreva qualquer pergunta aqui embaixo**, toque em uma das sugestões abaixo ou use as abas no topo — clique em **Guias** para explorar temas prontos ou em **Presencial & Humano** se quiser falar direto com a nossa equipe.",
      quickReplies: [
        "Qual trilha gratuita combina comigo hoje?",
        "Como funcionam o VitalOS e o Game da Felicidade?",
        "Quero conhecer o atendimento presencial",
      ],
      sourceNote:
        "Dica: no topo você pode escolher respostas no estilo Objetivo, Aprofundado ou Prático.",
      skillBadge: "Boas-vindas · Sra. AlegrIA",
    },
  };
}

export function getTabPrompt(tab: ChatMenuTab, pageLabel: string): string {
  switch (tab) {
    case "comparar":
      return "Compare em tabela os dois programas do Minha Felicidade (Ciência do Bem-Estar Educacional e Formação 7 Eixos) e me ajude a escolher por onde começar.";
    case "pratica":
      return `Me ensine uma micro-prática científica de 60 segundos relacionada a ${pageLabel}, citando a fonte verificada.`;
    case "escolas":
      return "Como funciona o ecossistema para escolas, docentes e famílias com governança LGPD Art. 14? Mostre em tabela.";
    default:
      return `Explique de forma clara o que posso aprender e fazer agora em ${pageLabel}, com os melhores próximos passos.`;
  }
}

export function buildMessageFromCuratedEntry(
  entry: CuratedKnowledgeEntry,
  pageCtx: ClientPageContext,
  options?: { apiErrorNotice?: string; retryPrompt?: string; isOfflineFallback?: boolean },
): UnifiedChatMessage {
  return {
    id: `curated-${entry.id}-${Date.now()}`,
    role: "assistant",
    empathyLead: entry.empathyLead,
    body: entry.body,
    citations: entry.citations,
    table: entry.table,
    learningCard: entry.learningCard,
    ctas: entry.ctas,
    quickReplies: entry.quickReplies,
    isOfflineFallback: options?.isOfflineFallback ?? false,
    apiErrorNotice: options?.apiErrorNotice,
    curatedEntryId: entry.id,
    retryPrompt: options?.retryPrompt,
    sourceNote: entry.sourceNote,
    skillBadge: `${pageCtx.skillTitle} · Acervo Científico`,
    poweredByGemini: false,
  };
}

export async function requestAlegriaStructuredReply(params: {
  message: string;
  pathname: string;
  activeTab: ChatMenuTab;
  depth?: CognitiveDepth;
  history: Array<{ role: "user" | "assistant"; content: string }>;
}): Promise<UnifiedChatMessage> {
  const pageCtx = resolveClientPageContext(params.pathname);

  // Genuine offline mode: transparently label and deliver curated knowledge entry
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    const { entry } = matchCuratedKnowledgeAnswer(params.message, params.pathname);
    return buildMessageFromCuratedEntry(entry, pageCtx, {
      isOfflineFallback: true,
      apiErrorNotice:
        "Sem conexão com a internet no momento. Exibindo abaixo a resposta verificada diretamente do acervo científico integrado à plataforma.",
      retryPrompt: params.message,
    });
  }

  try {
    const res = await fetch("/api/alegria/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(await getAlegriaAuthHeaders()) },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      const data = (await res.json()) as Omit<UnifiedChatMessage, "id" | "role">;
      if (data && typeof data.body === "string" && data.body.length > 5) {
        return {
          id: `ai-${Date.now()}`,
          role: "assistant",
          ...data,
        };
      }
    }

    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    const { entry } = matchCuratedKnowledgeAnswer(params.message, params.pathname);
    return buildMessageFromCuratedEntry(entry, pageCtx, {
      isOfflineFallback: true,
      apiErrorNotice:
        errBody.error ||
        "A mentoria ao vivo oscilou neste instante. Enquanto isso, exibimos abaixo o conteúdo científico correspondente do acervo da formação (você pode tentar novamente ou falar com o Facilitador Humano).",
      retryPrompt: params.message,
    });
  } catch {
    const { entry } = matchCuratedKnowledgeAnswer(params.message, params.pathname);
    return buildMessageFromCuratedEntry(entry, pageCtx, {
      isOfflineFallback: true,
      apiErrorNotice:
        "Instabilidade de conexão ao contatar a mentoria ao vivo. Exibindo abaixo o conteúdo verificado do acervo da formação.",
      retryPrompt: params.message,
    });
  }
}

export type GlobalAlegriaStudioTab = "mentoria" | "guia" | "salvos" | "facilitador";

export function openGlobalAlegriaChat(
  options?:
    | string
    | {
        prompt?: string;
        tab?: ChatMenuTab;
        studioTab?: GlobalAlegriaStudioTab;
        facilitatorTopic?: string;
      },
) {
  const detail =
    typeof options === "string" ? { prompt: options } : (options ?? {});
  window.dispatchEvent(new CustomEvent("mf:open-alegria", { detail }));
}
