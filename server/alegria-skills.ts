import {
  DRIVER_DOMAINS_AUTHORIAL,
  LEGAL_RIGHTS_ANCHORS,
  YOUTH_MICRO_PRACTICES,
  extractAxisNumberFromPath,
  retrieveGroundedContext,
  searchCanonicalKnowledge,
} from "../src/lib/knowledge/index.ts";
import { TED_PERMA_CATALOG } from "../src/data/tedPermaCatalog.ts";
import { searchTedTalksForAlegria } from "../src/lib/youth-academy/tedPermaEngine.ts";

export type EcosystemAppId = "portal" | "bem-estar" | "curso-7-eixos" | "escolas" | "demo" | "dashboard";
export type ChatMenuTab = "pagina" | "comparar" | "pratica" | "escolas";
export type CognitiveDepth = "direto" | "academico" | "pratico" | "socratico";

export interface RouteSkillSpec {
  appId: EcosystemAppId;
  skillId: string;
  skillTitle: string;
  pageLabel: string;
  focusSummary: string;
  defaultTab: ChatMenuTab;
  recommendedCtas: Array<{
    label: string;
    to: string;
    variant: "primary" | "secondary" | "outline";
    actionType: "route" | "scroll" | "lead";
  }>;
  quickSuggestions: string[];
}

export interface AlegriaStructuredReply {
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
  ctas: Array<{
    label: string;
    to: string;
    variant: "primary" | "secondary" | "outline";
    actionType: "route" | "scroll" | "lead";
  }>;
  quickReplies: string[];
  showInlineLead?: boolean;
  isCrisisGuardrail?: boolean;
  sourceNote: string;
  skillBadge: string;
  poweredByGemini: boolean;
}

export const ALLOWED_ROUTE_PREFIXES = [
  "/",
  "/ciencia-do-bem-estar",
  "/ciencia-da-felicidade",
  "/escolas",
  "/demonstracao",
  "/auth",
  "/subscription",
  "/alegria",
  "/inicio",
  "/dashboard",
  "/docente",
  "/escola",
  "/admin",
  "/alunos",
  "/module",
  "/quiz",
  "/flashcards",
  "/simulator",
  "/debate",
  "/poetry",
  "/codesign",
  "/evidence",
  "/breathing",
  "/gratitude",
  "/lifewheel",
  "/challenge21",
  "/emotions",
  "/mindmap",
  "/memory",
  "/hypothesis",
  "/missions",
  "/future-self",
  "/strengths",
  "/constellation",
  "/cognitive-mirror",
  "/academia-felicidade",
  "/perma",
  "/artigos-interativos",
  "/sociedade-feliz",
  "/cidade-feliz-studio",
  "/brasilia",
  "/estudio-educador-ia",
  "/playbook-nr1/app",
  "#nosso-principio",
  "#escolher-caminho",
  "#projetos",
  "#projetos-destaque",
  "#projetos-realizados",
  "#outros-servicos",
  "#modulos",
  "#dinamicas",
  "#ferramentas",
  "#planos",
  "#diagnostico-perma",
  "#captacao-leads",
  "#os-dois-apps",
  "#ciencia",
];

export const CRISIS_PATTERNS: RegExp[] = [
  /suic[ií]d/i,
  /me\s+matar/i,
  /acabar\s+com\s+(a\s+)?(minha\s+)?vida/i,
  /auto\s?mutila/i,
  /me\s+cortar/i,
  /n[aã]o\s+quero\s+mais\s+viver/i,
  /desistir\s+de\s+viver/i,
  /tirar\s+a\s+pr[oó]pria\s+vida/i,
  /vontade\s+de\s+morrer/i,
];

export function isCrisisMessage(text: string): boolean {
  return CRISIS_PATTERNS.some((pattern) => pattern.test(text));
}

export function buildCrisisReply(skillTitle: string): AlegriaStructuredReply {
  return {
    empathyLead: "Sinto muito que você esteja passando por um momento tão pesado agora.",
    body: "Você não precisa atravessar isso sozinho(a). A plataforma Minha Felicidade é educacional e não substitui atendimento emergencial ou psicológico. Por favor, converse agora com quem pode acolher você com sigilo, cuidado e gratuidade:",
    citations: [],
    table: {
      caption: "Canais imediatos e gratuitos de apoio no Brasil",
      headers: ["Serviço", "Disponibilidade", "Como acessar"],
      rows: [
        ["CVV — Centro de Valorização da Vida", "24h todos os dias · gratuito e sigiloso", "Ligue 188 ou chat em cvv.org.br"],
        ["SAMU — Emergência", "Atendimento imediato de urgência", "Ligue 192"],
        ["CAPS / Rede SUS", "Acolhimento presencial em saúde mental", "Procure a unidade mais próxima"],
      ],
    },
    ctas: [
      { label: "Abrir prática calma de respiração", to: "/breathing", variant: "outline", actionType: "route" },
    ],
    quickReplies: ["Quero apenas uma respiração guiada calma"],
    isCrisisGuardrail: true,
    sourceNote: "Se houver risco imediato, procure uma pessoa de confiança ou ligue 188 / 192 agora.",
    skillBadge: `${skillTitle} · Acolhimento Prioritário`,
    poweredByGemini: false,
  };
}

const AXIS_CATALOG: Record<string, { title: string; summary: string }> = {
  "1": {
    title: "Eixo 1 · Ciência da Felicidade & Florescimento Humano",
    summary:
      "Fundamentos históricos, Psicologia Positiva, PERMA+V (Seligman, 2011; Butler & Kern, 2016), SPIRE (Ben-Shahar, 2007), Broaden-and-Build (Fredrickson, 2001; nota de Brown, Sokal & Friedman, 2013), Florescimento (VanderWeele, 2017, PNAS; Global Flourishing Study 2025) e atualização neurocientífica de mindfulness (Kral, Davidson et al., 2022).",
  },
  "2": {
    title: "Eixo 2 · Felicidade & Desenvolvimento Sustentável",
    summary:
      "Correlações entre bem-estar e os 17 ODS da ONU, prescrição verde de 120 min/sem na natureza (White et al., 2019), Felicidade Interna Bruta (Butão) e cidades felizes (Montgomery).",
  },
  "3": {
    title: "Eixo 3 · Felicidade & Progresso Socioeconômico",
    summary:
      "Produtividade em campo (+13% — Bellet, De Neve & Ward, 2024, Management Science), atualização renda e bem-estar (Killingsworth, Kahneman & Mellers, 2023, PNAS), ROI 4:1 em saúde mental (Chisholm et al., 2016, Lancet), Flow (Csikszentmihalyi, 1990), PsyCap HERO (Luthans, 2007), Segurança Psicológica (Edmondson, 1999/2019) e simulação P&L responsável (A08).",
  },
  "4": {
    title: "Eixo 4 · Educação para a Felicidade",
    summary:
      "Educação Positiva (Geelong Grammar — Norrish, 2015), competências CASEL (+11 pts percentis em Durlak et al., 2011; 424 estudos / 575.361 alunos em Cipriano et al., 2023), MindUP (Schonert-Reichl et al., 2015), 24 Forças VIA, Growth Mindset (Dweck, 2006) e 36 micro-práticas PERMA+V para jovens.",
  },
  "5": {
    title: "Eixo 5 · Felicidade como Direito Constitucional e Humano",
    summary:
      "Marcos constitucionais (EUA 1776 ao Butão), DUDH Arts. 23–24, Resolução ONU A/RES/65/309 (soft law), Abordagem das Capacidades (Nussbaum & Sen), boa governança (Ott, 2010), Wellbeing Budget (Nova Zelândia, 2019) e rigor jurídico PAA: PEC 19/2010 foi ARQUIVADA em 2014 no Senado Federal.",
  },
  "6": {
    title: "Eixo 6 · Felicidade no Trabalho & Bem-Estar Organizacional",
    summary:
      "Prevenção de burnout (OMS CID-11; Maslach & Leiter, 2016; modelo JD-R de Bakker & Demerouti), síntese autoral dos 6 domínios DRIVER (Oxford/WWM, CC BY-NC-ND 4.0) e ponte NR-1, Segurança Psicológica (Edmondson, 2019; Frazier et al., 2017), Semana de 4 Dias (Fan & Schor, 2025, Nature Human Behaviour), trabalho remoto/autonomia (Ferreira et al., 2026, PNAS) e crítica a intervenções apenas individuais (Fleming, 2024).",
  },
  "7": {
    title: "Eixo 7 · Relatório Mundial da Felicidade (Série Oficial 2012–2026)",
    summary:
      "14 edições oficiais do World Happiness Report (2012–2026, sem edição em 2014): Finlândia #1 por 9 anos consecutivos (2018–2026), trajetória do Brasil (#16 em 2015 → #49 em 2023 → #36 em 2025 → #32 em 2026), marco 2025 ('Caring and Sharing'), marco 2026 (Amizade & Era Digital), nuance da Escala de Cantril (Nilsson et al., 2024), Harvard Study (Waldinger) e Beyond GDP.",
  },
};

export function resolveRouteSkill(pathname: string): RouteSkillSpec {
  const path = (pathname || "/").toLowerCase();

  // App 2: Curso Ciência da Felicidade (7 Eixos)
  if (path.startsWith("/ciencia-da-felicidade")) {
    const axisMatch = path.match(/eixo-(\d)/);
    const axisNum = axisMatch?.[1];
    if (axisNum && AXIS_CATALOG[axisNum]) {
      const axis = AXIS_CATALOG[axisNum];
      return {
        appId: "curso-7-eixos",
        skillId: `skill-curso-eixo-${axisNum}`,
        skillTitle: `Mentora · Eixo ${axisNum}`,
        pageLabel: axis.title,
        focusSummary: axis.summary,
        defaultTab: "pagina",
        recommendedCtas: [
          { label: `Estudar Eixo ${axisNum} na prática`, to: `/ciencia-da-felicidade/eixo-${axisNum}/aprender`, variant: "primary", actionType: "route" },
          { label: "Abrir Laboratório Prático", to: "/ciencia-da-felicidade/lab", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          `Resuma o Eixo ${axisNum} em tabela prática`,
          `Me dê 1 micro-prática de 60s do Eixo ${axisNum}`,
          "Como conectar este eixo ao app diário?",
        ],
      };
    }

    if (path.includes("/lab/")) {
      const LAB_SUBSKILLS: Record<
        string,
        {
          skillId: string;
          skillTitle: string;
          pageLabel: string;
          focusSummary: string;
          recommendedCtas: RouteSkillSpec["recommendedCtas"];
          quickSuggestions: string[];
        }
      > = {
        respiracao: {
          skillId: "skill-lab-respiracao",
          skillTitle: "Mentora · Respiração Consciente",
          pageLabel: "Laboratório · Respiração Consciente",
          focusSummary:
            "Autorregulação autonômica com Suspiro Fisiológico (Balban, Huberman & Spiegel, 2023 — N1), Box Breathing, 4-7-8 e Coerente + biofeedback de calma (1–10 antes × depois).",
          recommendedCtas: [
            { label: "Abrir Diário Emocional 2D", to: "/ciencia-da-felicidade/lab/termometro", variant: "primary", actionType: "route" },
            { label: "Voltar ao Laboratório", to: "/ciencia-da-felicidade/lab", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "Por que o Suspiro Fisiológico funciona?",
            "Quando usar Box Breathing vs 4-7-8?",
            "Como conectar respiração ao pilar Vitalidade?",
          ],
        },
        "roda-da-vida": {
          skillId: "skill-lab-roda-da-vida",
          skillTitle: "Mentora · Roda da Vida PERMA+V",
          pageLabel: "Laboratório · Roda da Vida PERMA+V",
          focusSummary:
            "Mapeamento das dimensões de florescimento com radar comparativo (Antes × Agora), Índice de Harmonia Sistêmica e conexão da alavanca prioritária com o Protocolo de 7 Dias.",
          recommendedCtas: [
            { label: "Ver Meu Painel PERMA+V", to: "/ciencia-da-felicidade/painel", variant: "primary", actionType: "route" },
            { label: "Abrir Eixo 1 · Fundamentos", to: "/ciencia-da-felicidade/eixo-1", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "Como interpretar meu Índice de Harmonia?",
            "Por qual pilar mais baixo devo começar?",
            "Conecte minha Roda ao Protocolo 7 Dias",
          ],
        },
        gratidao: {
          skillId: "skill-lab-gratidao",
          skillTitle: "Mentora · Diário de Gratidão",
          pageLabel: "Laboratório · Diário de Gratidão",
          focusSummary:
            "Protocolo Três Boas Coisas (Seligman et al., 2005; Davis et al., 2016) estruturado em Fato + Porquê Causal, Medidor de Especificidade Cognitiva e Cofre de Evidências (Savoring).",
          recommendedCtas: [
            { label: "Abrir Eixo 1 · Emoções Positivas", to: "/ciencia-da-felicidade/eixo-1", variant: "primary", actionType: "route" },
            { label: "Explorar Missões do Bem", to: "/ciencia-da-felicidade/lab/missoes", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "Por que escrever o 'Porquê Causal' importa?",
            "O que é Savoring na prática?",
            "Dê 1 exemplo de registro bem específico",
          ],
        },
        memoria: {
          skillId: "skill-lab-memoria",
          skillTitle: "Mentora · Memória Científica",
          pageLabel: "Laboratório · Memória Científica (48 pares)",
          focusSummary:
            "Recuperação ativa com 8 baralhos selecionáveis cobrindo todos os 7 Eixos, cards de consolidação pós-par, combo de precisão e Modo Revisão Ativa para conceitos errados.",
          recommendedCtas: [
            { label: "Abrir Mapa Mental dos 7 Eixos", to: "/ciencia-da-felicidade/lab/mapa-mental", variant: "primary", actionType: "route" },
            { label: "Ver Mapa Curricular completo", to: "/ciencia-da-felicidade/curso", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "Resuma as travas PAA dos 7 Eixos",
            "Por que recuperação ativa fixa melhor?",
            "Explique o Efeito Protégé e Codificação Dual",
          ],
        },
        "mapa-mental": {
          skillId: "skill-lab-mapa-mental",
          skillTitle: "Mentora · Mapa Mental Científico",
          pageLabel: "Laboratório · Mapa Mental Científico",
          focusSummary:
            "4 mapas espaciais (PERMA+V, Eixo 1, DRIVER/NR-1, Eixos 2–5 & 7) com layout Bilateral e Constelação zero-colisão, arraste livre de ramos/conceitos e Interrogação Elaborativa.",
          recommendedCtas: [
            { label: "Praticar na Memória Científica", to: "/ciencia-da-felicidade/lab/memoria", variant: "primary", actionType: "route" },
            { label: "Ver todos os 7 Eixos", to: "/ciencia-da-felicidade/curso", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "O que é Interrogação Elaborativa?",
            "Conecte PERMA+V ao Framework DRIVER",
            "Como usar Codificação Dual nos estudos?",
          ],
        },
        termometro: {
          skillId: "skill-lab-termometro",
          skillTitle: "Mentora · Diário Emocional 2D",
          pageLabel: "Laboratório · Diário Emocional (Russell/Barrett)",
          focusSummary:
            "Matriz Circumplexa 2D (Valência × Energia) com 16 emoções granulares (Barrett, 2017; Russell, 1980), intensidade 1–5, micro-intervenção por quadrante e série de 7 dias.",
          recommendedCtas: [
            { label: "Abrir Respiração Consciente", to: "/ciencia-da-felicidade/lab/respiracao", variant: "primary", actionType: "route" },
            { label: "Abrir Diário de Gratidão", to: "/ciencia-da-felicidade/lab/gratidao", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "Por que nomear emoções reduz ansiedade?",
            "Qual micro-ação para alta energia desagradável?",
            "Como ler os 4 quadrantes de Russell?",
          ],
        },
        "desafio-21": {
          skillId: "skill-lab-desafio-21",
          skillTitle: "Mentora · Desafio 21 Dias",
          pageLabel: "Laboratório · Desafio 21 Dias (WOOP & 66 dias)",
          focusSummary:
            "Jornada de 3 fases semanais com gatilhos WOOP / Se–Então (Oettingen, 2014; Gollwitzer, 1999) e resiliência anti-recaída baseada em Lally et al. (2010 — média de 66 dias).",
          recommendedCtas: [
            { label: "Testar hábito no Lab de Hipóteses", to: "/ciencia-da-felicidade/lab/hipoteses", variant: "primary", actionType: "route" },
            { label: "Voltar ao Laboratório", to: "/ciencia-da-felicidade/lab", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "Por que Lally (2010) fala em 66 dias?",
            "Monte 1 plano WOOP para hoje",
            "Falhei 1 dia: perdi o hábito?",
          ],
        },
        hipoteses: {
          skillId: "skill-lab-hipoteses",
          skillTitle: "Mentora · Laboratório de Hipóteses",
          pageLabel: "Laboratório · Hipóteses Científicas",
          focusSummary:
            "Experimentos pessoais falseáveis nos 7 Eixos (Popper), registro intermediário de campo e Score de Calibração Epistêmica (Tetlock/Brier) valorizando confirmações e refutações.",
          recommendedCtas: [
            { label: "Abrir Desafio 21 Dias", to: "/ciencia-da-felicidade/lab/desafio-21", variant: "primary", actionType: "route" },
            { label: "Explorar Eixo 3 · Escada Causal", to: "/ciencia-da-felicidade/eixo-3", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "Me ajude a formular 1 hipótese falseável",
            "O que é Calibração Epistêmica?",
            "Por que refutar uma hipótese é ganho científico?",
          ],
        },
        missoes: {
          skillId: "skill-lab-missoes",
          skillTitle: "Mentora · Missões do Bem",
          pageLabel: "Laboratório · Missões do Bem (WHR 2025)",
          focusSummary:
            "Ações prosociais graduadas por dificuldade com relato de impacto e Radar Multiplicador de Contágio Social ancorado no World Happiness Report 2025 ('Caring and Sharing').",
          recommendedCtas: [
            { label: "Estudar Eixo 7 · WHR 2025", to: "/ciencia-da-felicidade/eixo-7", variant: "primary", actionType: "route" },
            { label: "Abrir Diário de Gratidão", to: "/ciencia-da-felicidade/lab/gratidao", variant: "outline", actionType: "route" },
          ],
          quickSuggestions: [
            "Qual a ciência do contágio social positivo?",
            "Sugira 1 missão de 5 minutos para hoje",
            "Conecte Missões ao WHR 2025",
          ],
        },
      };

      const slug = path.split("/lab/")[1]?.split("/")[0] ?? "";
      const matchedLab = LAB_SUBSKILLS[slug];
      if (matchedLab) {
        return {
          appId: "curso-7-eixos",
          defaultTab: "pratica",
          ...matchedLab,
        };
      }
    }

    if (path.includes("/lab")) {
      return {
        appId: "curso-7-eixos",
        skillId: "skill-curso-lab",
        skillTitle: "Mentora · Laboratório Prático",
        pageLabel: "Laboratório Científico · 9 Instrumentos",
        focusSummary:
          "9 instrumentos interativos com evidência PAA v2.0 (Respiração, Roda da Vida, Gratidão, Memória 48 pares, Mapa Mental, Diário Emocional 2D, Desafio 21 Dias, Hipóteses e Missões) e progressão Iniciante → Mestre.",
        defaultTab: "pratica",
        recommendedCtas: [
          { label: "Abrir Respiração Consciente", to: "/ciencia-da-felicidade/lab/respiracao", variant: "primary", actionType: "route" },
          { label: "Abrir Eixo 1", to: "/ciencia-da-felicidade/eixo-1", variant: "outline", actionType: "route" },
        ],
        quickSuggestions: [
          "Qual ferramenta usar em 2 minutos agora?",
          "Como funciona a progressão Iniciante → Mestre?",
          "Quais são os 7 Eixos completos?",
        ],
      };
    }

    if (path.includes("/painel")) {
      return {
        appId: "curso-7-eixos",
        skillId: "skill-curso-painel",
        skillTitle: "Mentora · Meu Painel da Formação",
        pageLabel: "Meu Painel · Formação 7 Eixos",
        focusSummary:
          "Painel pessoal da Formação com progresso nos 7 Eixos, diagnóstico PERMA+V 24 itens, prescritor de Protocolo de 7 Dias, pontos IFT e atalhos para o Laboratório Científico.",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Abrir Laboratório Científico", to: "/ciencia-da-felicidade/lab", variant: "primary", actionType: "route" },
          { label: "Ver Mapa dos 7 Eixos", to: "/ciencia-da-felicidade/curso", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Como escolher minha alavanca PERMA+V?",
          "Monte minha rotina semanal de 15 min",
          "Como funciona o Protocolo de 7 Dias?",
        ],
      };
    }

    if (path.includes("/docente")) {
      return {
        appId: "curso-7-eixos",
        skillId: "skill-curso-docente",
        skillTitle: "Mentora · Painel Docente 7 Eixos",
        pageLabel: "Painel Docente · Formação em Ciência da Felicidade",
        focusSummary:
          "Gestão pedagógica de turmas nos 7 Eixos, indicadores agregados com privacidade LGPD Art. 14, roteiros de 10 minutos e mediação com facilitadores humanos.",
        defaultTab: "escolas",
        recommendedCtas: [
          { label: "Explorar Eixo 4 · Educação", to: "/ciencia-da-felicidade/eixo-4", variant: "primary", actionType: "route" },
          { label: "Abrir Portal para Escolas", to: "/escolas", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Sugira dinâmica de 10 min baseada no Eixo 4",
          "Como proteger privacidade pela LGPD Art. 14?",
          "Quero falar com o Facilitador Pedagógico",
        ],
      };
    }

    if (path.includes("/curso")) {
      return {
        appId: "curso-7-eixos",
        skillId: "skill-curso-mapa",
        skillTitle: "Mentora · Mapa Curricular 7 Eixos",
        pageLabel: "Mapa Curricular · 7 Eixos & 35 Módulos",
        focusSummary:
          "Visão completa dos 7 Eixos, 35 módulos, 4 Ciclos Pedagógicos (Compreender, Consolidar, Aplicar e Criar), 10 dinâmicas ativas por módulo e integração com o Laboratório Científico.",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Começar pelo Eixo 1", to: "/ciencia-da-felicidade/eixo-1", variant: "primary", actionType: "route" },
          { label: "Abrir Laboratório Científico", to: "/ciencia-da-felicidade/lab", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Mostre os 7 Eixos em tabela executiva",
          "Como funcionam os 4 Ciclos Pedagógicos?",
          "Por qual eixo devo começar hoje?",
        ],
      };
    }

    return {
      appId: "curso-7-eixos",
      skillId: "skill-curso-7-eixos",
      skillTitle: "Mentora · Curso 7 Eixos",
      pageLabel: "Curso Ciência da Felicidade (7 Eixos)",
      focusSummary: "Formação integral em 7 pilares científicos do florescimento humano com aulas, desafios e laboratório interativo.",
      defaultTab: "pagina",
      recommendedCtas: [
        { label: "Começar pelo Eixo 1", to: "/ciencia-da-felicidade/eixo-1", variant: "primary", actionType: "route" },
        { label: "Ver Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Mostre o mapa dos 7 Eixos em tabela",
        "Diferença entre Curso 7 Eixos e Bem-Estar",
        "Por qual eixo devo começar hoje?",
      ],
    };
  }

  // Academia da Felicidade — GameLabs Científicos (Artigos Animados)
  if (path.startsWith("/artigos-interativos")) {
    const slug = path.replace(/^\/artigos-interativos\/?/, "").split("/")[0] || "";
    if (slug === "somatic-emotion-map") {
      return {
        appId: "bem-estar",
        skillId: "skill-gamelab-somatico",
        skillTitle: "Tutora · Laboratório Somático (14 Emoções)",
        pageLabel: "Laboratório Somático · Atlas de 14 Emoções (Nummenmaa et al., PNAS 2014)",
        focusSummary:
          "Experimento emBODY (Aalto University & Turku PET Centre, N=701, PNAS 2014): 14 mapas térmicos corporais (7 básicas + 7 complexas), cores quentes = ativação autonômica, cores frias = queda de energia, e Desafio emBODY para regulação de 30s.",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Abrir Arena PERMA+V", to: "/perma", variant: "primary", actionType: "route" },
          { label: "Voltar à Academia", to: "/academia-felicidade", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "O que significam as cores quentes e frias no mapa?",
          "Por que a Ansiedade acende o peito e esfria as pernas?",
          "Qual técnica de 30s alivia o aperto da Ansiedade?",
        ],
      };
    }
    if (slug === "christakis-social-contagion") {
      return {
        appId: "bem-estar",
        skillId: "skill-gamelab-conexoes",
        skillTitle: "Tutora · Rede Viva das Conexões",
        pageLabel: "O Poder das Conexões · Contágio Social em 3 Graus (Fowler & Christakis, BMJ 2008)",
        focusSummary:
          "Rede viva com personagens reais da escola e família (Bia, Dona Cida merendeira, Seu João porteiro, Helena mãe, Prof. Marina): ondas de gentileza alcançam 1º grau (+15%), 2º grau (+10%) e 3º grau (+6%) via proximidade presencial.",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Abrir Laboratório Somático", to: "/artigos-interativos/somatic-emotion-map", variant: "primary", actionType: "route" },
          { label: "Explorar Arena PERMA+V", to: "/perma", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Como um bom-dia ao Seu João chega até o 3º grau?",
          "Qual a diferença entre 1º, 2º e 3º grau no estudo BMJ?",
          "Me dê uma micro-missão de gentileza na escola hoje",
        ],
      };
    }
    if (slug === "happiness-formula-nuance") {
      return {
        appId: "bem-estar",
        skillId: "skill-gamelab-formula",
        skillTitle: "Tutora · Observatório dos 40% & HAP",
        pageLabel: "Observatório Holográfico · Fórmula da Felicidade & Modelo HAP (2005 → 2021+)",
        focusSummary:
          "Evolução científica honesta da heurística 50/10/40 (Lyubomirsky 2005) → crítica estatística (Brown & Rohrer 2019/2020) → Modelo EAM/HAP (Sheldon & Lyubomirsky 2021): variedade e apreciação vencem a adaptação hedônica.",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Testar na Arena PERMA+V", to: "/perma", variant: "primary", actionType: "route" },
          { label: "Voltar à Academia", to: "/academia-felicidade", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Os 40% são matemática exata ou heurística revisada?",
          "Como vencer a adaptação hedônica com o modelo HAP?",
          "Qual Build do radar combina com semana de provas?",
        ],
      };
    }
    if (slug === "hedonic-treadmill-savoring") {
      return {
        appId: "bem-estar",
        skillId: "skill-gamelab-hedonico",
        skillTitle: "Tutora · Arena Hedônica & Savoring",
        pageLabel: "Simulador Hedônico · 4 Duelos, 4 Power-Ups, 6 Técnicas Neuro & 3 Perguntas (Pilar P)",
        focusSummary:
          "Adaptação Hedônica (Brickman & Campbell, 1971), Experiências vs. Posses (Van Boven & Gilovich, 2003), Savoring em 3 tempos (Bryant & Veroff, 2007), Modelo HAP (Sheldon & Lyubomirsky, 2012), Reset de Contraste de 48h / Experimento do Chocolate (Quoidbach & Dunn, 2013), Consumo Antecipatório (Kumar et al., 2014), Estação de Neuroaprendizagem (Previsão Pré-Teste, Mapa Dual-Coding, Feynman, Mito vs. Fato, Curva de Ebbinghaus 30d e Ponte SE-ENTÃO) e Desafio Temático em 3 etapas com Calibração Metacognitiva (Efeito Hipercorreção).",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Abrir Estudo de Harvard (85 Anos)", to: "/artigos-interativos/harvard-85-years-life-sim", variant: "primary", actionType: "route" },
          { label: "Treinar Savoring na Arena PERMA+V", to: "/perma?pillar=P", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Como funciona o Reset de Contraste de 48h?",
          "Avalie minha explicação Feynman sobre a Esteira Hedônica",
          "Me dê uma prática de Savoring 3× para hoje",
        ],
      };
    }
    if (slug === "harvard-85-years-life-sim") {
      return {
        appId: "bem-estar",
        skillId: "skill-gamelab-harvard",
        skillTitle: "Tutora · Estudo de Harvard (85 Anos)",
        pageLabel: "Estudo de Harvard · Encruzilhadas 18→85, Aptidão Social, 6 Técnicas Neuro & 3 Perguntas (Pilar R)",
        focusSummary:
          "85+ anos do Harvard Study of Adult Development (Grant & Glueck Study; Vaillant, 2012; Waldinger & Schulz, 2023) + meta-análises globais de Holt-Lunstad et al. (2010: +50% sobrevida, 148 estudos; 2015: 3,4M pessoas, solidão +26%, isolamento +29%): qualidade dos vínculos aos 50 supera colesterol aos 80, Matriz 3h da Manhã (LGPD Art. 14), Solidão vs. Solitude, Protocolo WISER, Mensagem de 60s, Estação de Neuroaprendizagem (6 técnicas: Previsão, Mapa Visual, Feynman, Mito vs. Fato, Curva 30d, Ponte SE-ENTÃO) e Desafio Temático em 3 etapas.",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Treinar Vínculos no Pilar R", to: "/perma?pillar=R", variant: "primary", actionType: "route" },
          { label: "Abrir Rede Viva de 3 Graus", to: "/artigos-interativos/christakis-social-contagion", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Por que vínculos aos 50 superam colesterol aos 80?",
          "Como aplicar o Protocolo WISER em um conflito?",
          "Avalie minha frase Feynman sobre o Estudo de Harvard",
        ],
      };
    }
    if (slug === "cognitive-illusions-miswanting") {
      return {
        appId: "bem-estar",
        skillId: "skill-gamelab-ilusoes",
        skillTitle: "Tutora · Museu de Ilusões (Pilar M)",
        pageLabel: "Museu de Ilusões · Ebbinghaus, Pódio Prata vs. Bronze & Falácia G.I. Joe",
        focusSummary:
          "Experimentos ópticos com laser (Ebbinghaus & Müller-Lyer), Paradoxo Olímpico Prata vs. Bronze (Medvec, Madey & Gilovich, 1995, JPSP, DOI 10.1037/0022-3514.69.4.603), Viés de Impacto & Miswanting (Wilson & Gilbert, 2005), Falácia G.I. Joe (Santos & Gendler, 2014) e Protocolo de 3 Travas Ambientais contra comparação social no feed (Vogel et al., 2014), 6 Neuro-Flashcards e Quiz Detector de Vieses.",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Treinar Propósito no Pilar M", to: "/perma?pillar=M", variant: "primary", actionType: "route" },
          { label: "Abrir Radar de Atenção Plena", to: "/artigos-interativos/wandering-mind-attention", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Por que medalhistas de bronze sorriem mais que os de prata?",
          "Explique a Falácia G.I. Joe nas redes sociais",
          "Como montar minhas 3 Travas Ambientais hoje?",
        ],
      };
    }
    if (slug === "wandering-mind-attention") {
      return {
        appId: "bem-estar",
        skillId: "skill-gamelab-atencao",
        skillTitle: "Tutora · Radar de Atenção Plena (Pilar E)",
        pageLabel: "Radar de Presença · Science 46,9%, DMN, Âncora 3-2-1 & Canal do Flow",
        focusSummary:
          "Radar ao vivo de estabilidade atencional + simulador de 4 bipes (Experience Sampling · Killingsworth & Gilbert, 2010, Science, DOI 10.1126/science.1192439 — 46,9% divagação), custo de interrupção de ~23 min (Mark, Gudith & Klocke, 2008, ACM CHI), nuance da Rede de Modo Padrão / DMN (Smallwood & Schooler, 2015), Âncora Sensorial 3-2-1 cronometrada (60s), Mapa de Quadrantes do Flow (Csikszentmihalyi, 1990), 6 Neuro-Flashcards e Quiz.",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Treinar Flow no Pilar E", to: "/perma?pillar=E", variant: "primary", actionType: "route" },
          { label: "Abrir Estúdio Arquiteto WOOP", to: "/artigos-interativos/woop-if-then-architecture", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Como funciona a Rede de Modo Padrão (DMN)?",
          "Como entrar no Canal do Flow nos estudos?",
          "Por que notificações cobram ~23 min de foco?",
        ],
      };
    }
    if (slug === "woop-if-then-architecture") {
      return {
        appId: "bem-estar",
        skillId: "skill-gamelab-woop",
        skillTitle: "Tutora · Arquiteto WOOP & SE-ENTÃO (Pilar A)",
        pageLabel: "Estúdio Arquiteto WOOP · Fantasia vs. Contraste Mental, SE-ENTÃO & 66 Dias",
        focusSummary:
          "Simulador de 21 dias comparando Fantasia Pura vs. Força de Vontade vs. WOOP+SE-ENTÃO+Ambiente, Cascata de 5 Dominós, Construtor Guiado de Cartão WOOP real + Designer de Fricção Ambiental (Wood & Neal, 2007), ancorado em Oettingen & Mayer (2002, JPSP), Oettingen (2014), meta-análise de Gollwitzer & Sheeran (2006, 94 estudos, d=0,65) e regra real de 66 dias de Lally et al. (2010).",
        defaultTab: "pagina",
        recommendedCtas: [
          { label: "Treinar Metas no Pilar A", to: "/perma?pillar=A", variant: "primary", actionType: "route" },
          { label: "Abrir Museu de Ilusões (LAB 01)", to: "/artigos-interativos/cognitive-illusions-miswanting", variant: "secondary", actionType: "route" },
        ],
        quickSuggestions: [
          "Por que só pensar positivo trava a ação?",
          "Avalie meu plano SE-ENTÃO do Cartão WOOP",
          "Falhei 1 dia no hábito: perdi tudo (Lally 2010)?",
        ],
      };
    }
    return {
      appId: "bem-estar",
      skillId: "skill-gamelab-artigos",
      skillTitle: "Tutora · Artigos Animados GameLab",
      pageLabel: "Artigos Científicos Animados · 6 Técnicas Neuroaprendizagem & Desafios",
      focusSummary:
        "8 laboratórios interativos baseados em artigos revisados por pares (PNAS, BMJ, Psychological Bulletin, Science) com Estação de Neuroaprendizagem (Previsão Pré-Teste, Mapa Dual-Coding, Método Feynman, Caçador de Mitos, Curva de Ebbinghaus e Ponte SE-ENTÃO), desafios temáticos em 3 perguntas com calibração metacognitiva e rigor metodológico PAA v2.0.",
      defaultTab: "pagina",
      recommendedCtas: [
        { label: "Abrir Academia da Felicidade", to: "/academia-felicidade", variant: "primary", actionType: "route" },
        { label: "Ir para Arena PERMA+V", to: "/perma", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Qual laboratório interativo fazer primeiro?",
        "Como funciona o Efeito Hipercorreção nos quizzes?",
        "Transforme esse estudo em micro-missão de 60s",
      ],
    };
  }

  // Arena PERMA+V GameLab + Cinema TED PERMA+V (45 palestras)
  if (path.startsWith("/perma")) {
    return {
      appId: "bem-estar",
      skillId: "skill-gamelab-perma",
      skillTitle: "Tutora · Arena PERMA+V & Cinema TED",
      pageLabel: "Arena PERMA+V · 6 Pilares, Bosses, Cascata & 45 TED Talks em PT-BR",
      focusSummary:
        "Modelo PERMA (Seligman, 2011) + Vitalidade (Kern et al., 2015) com Duelo de Bosses (HP interativo), Neuro-Fixação, Simulador de Cascata entre pilares, Radar Longitudinal sob demanda e Cinema TED PERMA+V (45 palestras auditadas em 9 lotes com legendas PT-BR, Quiz, Flashcards 3D e matriz PERMA+V / FIB / ODS).",
      defaultTab: "pagina",
      recommendedCtas: [
        { label: "Abrir Cinema TED PERMA+V (45 vídeos)", to: "/perma?view=ted", variant: "primary", actionType: "route" },
        { label: "Abrir Academia da Felicidade", to: "/academia-felicidade", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Indique um TED inspirador do pilar R (Vínculos)",
        "Como derrotar o Boss Procrastinossauro com ciência?",
        "Explique o efeito cascata entre Vitalidade e Engajamento",
      ],
    };
  }

  // Hub Unificado: Academia da Felicidade
  if (path.startsWith("/academia-felicidade")) {
    return {
      appId: "bem-estar",
      skillId: "skill-academia-felicidade",
      skillTitle: "Tutora · Academia da Felicidade",
      pageLabel: "Academia da Felicidade · 13 Ferramentas Práticas, 8 GameLabs, Arena PERMA+V & 45 TEDs",
      focusSummary:
        "Ecossistema unificado do curso Ciência do Bem-Estar reunindo 13 Ferramentas Práticas de 60s com Bússola Emocional Adaptativa, 8 GameLabs Científicos Animados, Arena PERMA+V com Bosses e 45 TEDs em PT-BR e Passaporte Ético alinhado à BNCC e aos ODS.",
      defaultTab: "pagina",
      recommendedCtas: [
        { label: "Abrir 13 Ferramentas Práticas", to: "/academia-felicidade?tab=ferramentas", variant: "primary", actionType: "route" },
        { label: "Entrar na Arena PERMA+V & 45 TEDs", to: "/perma", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Qual ferramenta de 60 segundos combina com meu momento agora?",
        "Como a Academia conecta os 5 Módulos às 13 ferramentas e ao PERMA+V?",
        "Me indique um TED Talk em português e um GameLab para hoje",
      ],
    };
  }

  // App 1: Ciência do Bem-Estar Educacional + ferramentas e dinâmicas
  if (
    path.startsWith("/ciencia-do-bem-estar") ||
    path.startsWith("/alunos") ||
    path.startsWith("/module") ||
    path.startsWith("/quiz") ||
    path.startsWith("/flashcards") ||
    path.startsWith("/simulator") ||
    path.startsWith("/debate") ||
    path.startsWith("/poetry") ||
    path.startsWith("/codesign") ||
    path.startsWith("/evidence") ||
    path.startsWith("/breathing") ||
    path.startsWith("/gratitude") ||
    path.startsWith("/lifewheel") ||
    path.startsWith("/challenge21") ||
    path.startsWith("/emotions") ||
    path.startsWith("/mindmap") ||
    path.startsWith("/memory") ||
    path.startsWith("/hypothesis") ||
    path.startsWith("/missions") ||
    path.startsWith("/future-self") ||
    path.startsWith("/strengths") ||
    path.startsWith("/constellation") ||
    path.startsWith("/cognitive-mirror") ||
    path.startsWith("/alegria")
  ) {
    return {
      appId: "bem-estar",
      skillId: "skill-bem-estar-educacional",
      skillTitle: "Tutora · Bem-Estar Educacional",
      pageLabel: "Ciência do Bem-Estar Educacional",
      focusSummary:
        "Programa brasileiro independente inspirado no curso mais concorrido da história da Universidade Yale: 5 módulos práticos, 8 dinâmicas ativas e 12+ ferramentas cotidianas.",
      defaultTab: "pagina",
      recommendedCtas: [
        { label: "Ir para os 5 Módulos do Curso", to: "#modulos", variant: "primary", actionType: "scroll" },
        { label: "Começar conta gratuita", to: "/auth?redirect=/inicio", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Resuma os 5 Módulos em tabela",
        "Estou ansioso com provas: prática de 60s",
        "Como funciona o método WOOP e os Rewirements?",
      ],
    };
  }

  // Dashboards Internos (Aluno, Docente, Admin)
  if (path.startsWith("/inicio") || path.startsWith("/dashboard")) {
    return {
      appId: "dashboard",
      skillId: "skill-dashboard-aluno",
      skillTitle: "Tutora · Painel do Aluno",
      pageLabel: "Dashboard do Estudante",
      focusSummary:
        "Central do estudante com acesso direto aos 5 Módulos do Ciência do Bem-Estar Educacional, Curso 7 Eixos, XP, sequência diária, check-in emocional, Quiz Adaptativo, Flashcards e 12+ ferramentas práticas.",
      defaultTab: "pagina",
      recommendedCtas: [
        { label: "Abrir Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "primary", actionType: "route" },
        { label: "Explorar Curso 7 Eixos", to: "/ciencia-da-felicidade", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Qual módulo ou ferramenta fazer agora?",
        "Me dê uma prática de 60s para foco",
        "Como aproveitar os 2 cursos juntos?",
      ],
    };
  }

  if (path.startsWith("/docente")) {
    return {
      appId: "dashboard",
      skillId: "skill-dashboard-docente",
      skillTitle: "Mentora · Painel Docente",
      pageLabel: "Dashboard do Professor / Educador",
      focusSummary:
        "Painel do educador com acompanhamento agregado de turmas, roteiros de 10 minutos para sala de aula, acesso aos 5 Módulos do Ciência do Bem-Estar e formação docente no Curso 7 Eixos.",
      defaultTab: "escolas",
      recommendedCtas: [
        { label: "Abrir Curso 7 Eixos (Formação)", to: "/ciencia-da-felicidade", variant: "primary", actionType: "route" },
        { label: "Ver 5 Módulos para Estudantes", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Sugira uma dinâmica de 10 min para aula",
        "Como aplicar o Módulo 1 com adolescentes?",
        "Como funciona a privacidade LGPD das turmas?",
      ],
    };
  }

  if (path.startsWith("/admin")) {
    return {
      appId: "dashboard",
      skillId: "skill-dashboard-admin",
      skillTitle: "Consultora · Painel Admin",
      pageLabel: "Dashboard Administrativo",
      focusSummary:
        "Gestão global do ecossistema Minha Felicidade: licenciamento de escolas, métricas de engajamento agregadas, papéis de acesso (Aluno, Docente, Gestor, Admin) e governança LGPD Art. 14.",
      defaultTab: "escolas",
      recommendedCtas: [
        { label: "Abrir Portal para Escolas", to: "/escolas", variant: "primary", actionType: "route" },
        { label: "Ver Planos e Licenciamento", to: "/subscription", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Resumo da arquitetura multiperfil",
        "Como funciona o licenciamento por volume?",
        "Ver módulos e ferramentas disponíveis",
      ],
    };
  }

  // Central de Demonstração (Multi-perfil)
  if (path.startsWith("/demonstracao")) {
    return {
      appId: "demo",
      skillId: "skill-central-demo",
      skillTitle: "Guia · Central Demo",
      pageLabel: "Central Interativa de Demonstração",
      focusSummary:
        "Ambiente interativo de demonstração com acesso rápido aos 4 dashboards (Aluno, Docente, Gestor Escolar e Admin), aos 5 Módulos do Ciência do Bem-Estar Educacional e ao Curso 7 Eixos.",
      defaultTab: "pagina",
      recommendedCtas: [
        { label: "Explorar Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "primary", actionType: "route" },
        { label: "Abrir Portal para Escolas", to: "/escolas", variant: "secondary", actionType: "route" },
      ],
      quickSuggestions: [
        "Quais dashboards posso testar aqui?",
        "Monte um piloto escolar de 4 semanas",
        "Quero falar com um especialista ou proposta",
      ],
    };
  }

  // Escolas & Gestor Escolar
  if (path.startsWith("/escolas") || path.startsWith("/escola")) {
    return {
      appId: "escolas",
      skillId: "skill-gestao-escolar-lgpd",
      skillTitle: path.startsWith("/escola/") || path === "/escola" ? "Consultora · Painel da Escola" : "Consultora · Escolas & LGPD",
      pageLabel: path.startsWith("/escola/") || path === "/escola"
        ? "Dashboard do Gestor Escolar"
        : "Portal Institucional para Escolas",
      focusSummary:
        "Implementação escolar e corporativa com governança LGPD Art. 14, consentimento parental, painéis agregados sem exposição individual e formação docente nos 7 Eixos.",
      defaultTab: "escolas",
      recommendedCtas: [
        { label: "Explorar Portal para Escolas", to: "/escolas", variant: "primary", actionType: "route" },
        { label: "Ver Planos e Licenças", to: "/subscription", variant: "outline", actionType: "route" },
      ],
      quickSuggestions: [
        "Como funciona a LGPD Art. 14 para menores?",
        "Monte um piloto escolar de 4 semanas",
        "Quais são os valores por aluno para escolas?",
      ],
    };
  }

  // Estúdio Educador com IA (Criação de Aulas, 15 Slides, Podcast-Aula 2 Vozes & Mídias)
  if (path.startsWith("/estudio-educador-ia")) {
    return {
      appId: "escolas",
      skillId: "skill-estudio-educador-ia",
      skillTitle: "Co-Piloto Criativo · Estúdio Educador",
      pageLabel: "Estúdio Educador com IA · Criação de Aulas & Mídias",
      focusSummary:
        "Estúdio visual para professores e gestores criarem aulas de 15 slides (PPTX/PDF), Podcast-Aula em 2 vozes, mapas mentais, guias, planos de aula 50 min alinhados à BNCC/CASEL, imagens fotorrealistas e roteiros sob medida sobre todos os 40 módulos (7 Formações da Ciência da Felicidade + 5 módulos de Ciência do Bem-Estar para Estudantes). Regra de comunicação obrigatória: use linguagem simples, acolhedora e prática de professor para professor — evite jargões técnicos como RAG, Audio Overview ou JSON.",
      defaultTab: "pagina",
      recommendedCtas: [
        { label: "Escolher Curso e Módulo", to: "#escolher-aula", variant: "primary", actionType: "scroll" },
        { label: "Abrir Oficina de Criação", to: "#oficina-criacao", variant: "secondary", actionType: "scroll" },
      ],
      quickSuggestions: [
        "Como criar uma aula de 15 slides para minha turma?",
        "Quero gerar um Podcast-Aula em 2 vozes sobre um módulo",
        "Me ajude a escolher o melhor módulo para uma aula de 50 min",
      ],
    };
  }

  // Portal Principal Unificado (/)
  return {
    appId: "portal",
    skillId: "skill-portal-ecossistema-completo",
    skillTitle: "Guia Mestre · Ecossistema Felicidade para Todos",
    pageLabel: "Página Principal · Instituto Felicidade para Todos",
    focusSummary:
      "Ecossistema completo do Instituto Felicidade para Todos: 6 trilhas gratuitas sob medida (Cidadão, Escolas com Estúdio Educador IA, Empresas com NR-1 e +3.000 artigos de Oxford, Cidades com FIB/17 ODS/ISO 37120, Comunidades e ONGs), Projetos em Destaque (VitalOS e Game da Felicidade), Projetos Realizados (Selo ODS & 1ª Conferência Internacional, 1ª Pesquisa FIB de Brasília, Maior Pesquisa de Felicidade Educacional do Mundo), 5 Serviços Institucionais e Atendimento Presencial.",
    defaultTab: "pagina",
    recommendedCtas: [
      { label: "Escolher meu perfil gratuito", to: "#escolher-caminho", variant: "primary", actionType: "scroll" },
      { label: "Ver Projetos em Destaque", to: "#projetos", variant: "secondary", actionType: "scroll" },
    ],
    quickSuggestions: [
      "Qual trilha gratuita combina comigo hoje?",
      "Como funcionam o VitalOS e o Game da Felicidade?",
      "Quais são os marcos e pesquisas do Instituto?",
    ],
  };
}

export const VERIFIED_RAG_KNOWLEDGE_BASE = `
# BASE DE CONHECIMENTO RAG VERIFICADA — ECOSSISTEMA MINHA FELICIDADE
(Instituto Felicidade para Todos · Plataforma brasileira independente · Sem afiliação, patrocínio, certificação ou endosso de Yale University ou Coursera)

## 1. VISÃO DO ECOSSISTEMA UNIFICADO (2 PROGRAMAS EM 1 CONTA)
- **Portal Oficial Minha Felicidade (/):** Apresenta os dois programas complementares, Teste Express da Ciência da Felicidade (PERMA+V em 30s), evidências científicas, planos transparentes (Conta Gratuita sem cartão, Individual a partir de R$ 29/mês e Institucional para escolas/empresas) e Central de Demonstração.
- **Programa 1 — Ciência do Bem-Estar Educacional (/ciencia-do-bem-estar):** Iniciativa brasileira independente inspirada nas pesquisas acadêmicas por trás do curso mais concorrido dos 300+ anos de história da Universidade Yale (Laurie Santos, 2018). Entrega 5 módulos práticos, 8 dinâmicas ativas (AlegrIA, Quiz Adaptativo, Flashcards, Explorador de Evidências, Simulador de Decisões, Arena de Debate, Poesia Pedagógica, Co-Design) e 12+ ferramentas cotidianas (Respiração Guiada, Roda da Vida, Diário de Gratidão, Desafio 21 Dias, Espelho Cognitivo, Eu Futuro, Forças VIA, Termômetro Emocional, Mapa Mental, Jogo da Memória, Constelação). Ritmo ideal: 5–10 min/dia.
- **Programa 2 — Curso Ciência da Felicidade — 7 Eixos (/ciencia-da-felicidade):** Formação integral aprofundada em 7 pilares científicos, cada eixo com 5 módulos e **10 Dinâmicas Ativas organizadas em 4 Ciclos Pedagógicos** (Compreender: Tutoria AlegrIA, Explorador de Evidências, VideoLab; Consolidar: Quiz Adaptativo, Flashcards; Aplicar: Simulador de Decisões, Arena de Debate; Criar: Poesia Pedagógica, Estúdio de Co-Design, Trilha de Implementação) — 915 IFT por módulo (4.575 IFT por eixo):
  1. **Eixo 1 — Ciência da Felicidade & Florescimento Humano:** Filosofia (Eudaimonia/Hedonia), Psicologia Positiva, PERMA+V (Seligman, 2011; Butler & Kern, 2016), SPIRE (Ben-Shahar, 2007), Broaden-and-Build (Fredrickson, 2001 — com nota de rigor sobre retratação parcial da razão matemática 2,9013/3:1 por Brown, Sokal & Friedman, 2013) e Florescimento Humano (VanderWeele, 2017, PNAS).
  2. **Eixo 2 — Felicidade & Desenvolvimento Sustentável:** 17 ODS da ONU, Biofilia e dose semanal de 120 min em natureza (White et al., 2019, Scientific Reports), áreas verdes e saúde (Gascon et al., 2016), Felicidade Interna Bruta (Butão) e Cidades Felizes (Montgomery).
  3. **Eixo 3 — Felicidade & Progresso Socioeconômico:** Evidência de campo de +13% produtividade em trabalhadores mais felizes (Bellet, De Neve & Ward, 2024, Management Science), ROI de 4:1 em saúde mental em 36 países (Chisholm et al., 2016, The Lancet Psychiatry / OMS), Flow (Csikszentmihalyi, 1990), Capital Psicológico HERO (Luthans et al., 2007; Avey et al., 2011) e Segurança Psicológica (Edmondson, 1999/2019; Frazier et al., 2017, r=0,49 com aprendizado).
  4. **Eixo 4 — Educação para a Felicidade:** Educação Positiva (Geelong Grammar — Norrish, 2015), 5 competências CASEL (+11 pontos percentis em Durlak et al., 2011 — 213 estudos, n=270.034; confirmado por Cipriano et al., 2023, Child Development — 424 estudos em 53 países, n=575.361), MindUP (Schonert-Reichl et al., 2015 — +15% matemática, +24% pró-social), 24 Forças VIA (Peterson & Seligman, 2004; Proctor et al., 2011) e Growth Mindset (Dweck, 2006).
  5. **Eixo 5 — Felicidade como Direito Constitucional e Humano:** Declaração de 1776, Constituição do Butão, Abordagem das Capacidades (Nussbaum & Sen), boa governança (Ott, 2010), Resolução ONU 65/309 e Wellbeing Budget (Nova Zelândia, 2019).
  6. **Eixo 6 — Felicidade no Trabalho & Bem-Estar Organizacional:** Burnout como fenômeno ocupacional (OMS CID-11; Maslach & Leiter, 2016), modelo JD-R (Bakker & Demerouti), Segurança Psicológica (Edmondson, 2019; cultura de confiança Zak, 2017 HBR +76% engajamento), Flow/UWES (Schaufeli & Bakker), Liderança Positiva (Cameron, 2012) e Semana de 4 Dias (Autonomy UK, 2023 — -39% estresse sem perda de receita).
  7. **Eixo 7 — Relatório Mundial da Felicidade 2025 (WHR):** Tema oficial "Caring and Sharing" (Helliwell, Layard, Sachs, De Neve, Aknin & Wang, 2025 — Oxford Wellbeing Research Centre): Finlândia #1 pelo 8º ano consecutivo (score exato 7,736 na Escala de Cantril), 147 países/territórios, Capítulos 2–8 reais (benevolência, refeições compartilhadas, viver com outros, jovens adultos, mortes por desespero, confiança e eficácia de doações), Harvard Study 85+ anos (Waldinger & Schulz, 2023), solidão = 15 cigarros/dia (Holt-Lunstad, 2015) e movimento Beyond GDP.
  Ritmo ideal: ~30 min por módulo com 10 dinâmicas ativas + Laboratório Prático.

## 2. CURRÍCULO VERIFICADO DOS 5 MÓDULOS (CIÊNCIA DO BEM-ESTAR EDUCACIONAL)
- **Módulo 1 — As Grandes Mentiras sobre Ser Feliz (Miswanting):**
  - Miswanting: Wilson & Gilbert (2003), "Affective Forecasting".
  - Falácia de G.I. Joe: Santos & Gendler (2014) — saber não basta para mudar comportamento.
  - Renda e bem-estar: Kahneman & Deaton (2010) PNAS; refinado por Killingsworth (2021) PNAS (relação logarítmica).
  - Paradoxo de Easterlin (1974): crescimento do PIB não garante crescimento proporcional da felicidade.
- **Módulo 2 — O Bug das Expectativas:**
  - Adaptação hedônica: Brickman & Campbell (1971), "Hedonic Treadmill".
  - Pontos de referência: Medvec, Madey & Gilovich (1995) — medalhistas olímpicos de bronze vs. prata.
  - Impact Bias: Gilbert et al. (1998) — superestimamos intensidade e duração de eventos.
  - Comparação social: Festinger (1954) + redes sociais (Vogel et al., 2014).
- **Módulo 3 — O Que Realmente Funciona (6 Rewirements):**
  - Nota crítica obrigatória: o modelo 50/40/10 (Lyubomirsky, 2005) é um **heurístico didático**, criticado empiricamente por Brown & Rohrer (2020); sempre cite com essa ressalva.
  - Conexão social: Diener & Seligman (2002), "Very Happy People".
  - Atos de bondade: Dunn, Aknin & Norton (2008), Science.
  - Gratidão: Davis et al. (2016), meta-análise.
  - Flow: Csikszentmihalyi (1990).
  - Riqueza de tempo (Time Affluence): Whillans et al. (2017), PNAS.
  - Sono & exercício: Walker (2017), meta de ~7–9h de sono.
- **Módulo 4 — Hackeando o Cérebro:**
  - Savoring (saborear o presente): Bryant & Veroff (2007).
  - Visualização negativa (estoicismo + ciência): Koo et al. (2008).
  - Presença / Mindfulness: Killingsworth & Gilbert (2010), Science — mente divaga ~47% do tempo.
  - Experiências > posses: Van Boven & Gilovich (2003).
- **Módulo 5 — Virando o Jogo (Hábitos):**
  - WOOP (Wish, Outcome, Obstacle, Plan): Oettingen (2014).
  - Intenções de implementação (Se-Então): Gollwitzer (1999), American Psychologist.
  - Mentalidade de crescimento: Dweck (2006).
  - Design de ambiente (Nudge): Thaler & Sunstein (2008).

## 3. GOVERNANÇA ESCOLAR, LGPD & IMPACTO EDUCACIONAL
- **LGPD Art. 14:** Fluxo dedicado de consentimento parental verificável para menores de idade.
- **Privacidade Escolar:** Relatórios agregados por turma/escola com supressão de privacidade — zero exposição individual de saúde emocional de alunos.
- **Evidência SEL:** Schonert-Reichl et al. (2015) observaram ganhos acadêmicos (+15% em matemática) e pró-sociais (+24%) com programas estruturados de aprendizagem socioemocional; OMS aponta que 1 em cada 7 adolescentes convive com sofrimento emocional.
- **Broaden-and-Build:** Fredrickson (2001/2003) — emoções positivas ampliam repertório cognitivo e resiliência.

## 4. DASHBOARDS DO ECOSSISTEMA, PLANOS E ATENDIMENTO HUMANO
- **4 Dashboards Integrados (1 única arquitetura):**
  - **Dashboard do Estudante (/inicio):** Acesso aos 5 Módulos do Ciência do Bem-Estar Educacional, Curso 7 Eixos, XP, sequência diária, check-in emocional, 8 dinâmicas (Quiz, Flashcards, Simulador, Debate, Poesia, Co-Design, Evidências, AlegrIA) e 12+ ferramentas (Respiração, Roda da Vida, Gratidão, Desafio 21 Dias, Termômetro Emocional, Mapa Mental, etc.).
  - **Dashboard Docente (/docente):** Roteiros práticos de 10 minutos para sala de aula, formação nos 7 Eixos e acompanhamento agregado das turmas.
  - **Dashboard do Gestor Escolar (/escola):** Indicadores institucionais agregados com supressão de privacidade, controle de consentimento parental LGPD Art. 14 e adesão escolar.
  - **Dashboard Administrativo (/admin):** Gestão de licenças, escolas, turmas e métricas globais.
  - **Central de Demonstração (/demonstracao):** Acessível pelo rodapé para experimentar todos os 4 dashboards, alternar perfis em 1 clique e navegar diretamente pelos módulos do Ciência do Bem-Estar Educacional e Curso 7 Eixos.
- **Planos & Investimento Transparente (/subscription):**
  - **Conta Gratuita (R$ 0 — sem cartão):** Acesso inicial aberto aos 2 programas, Módulo 1, Eixo 1, Teste PERMA+V e ferramentas essenciais.
  - **Aluno Completo (R$ 29/mês ou R$ 279/ano):** Acesso integral aos 5 módulos, 8 dinâmicas, 12+ ferramentas, Curso 7 Eixos completo e AlegrIA ilimitada.
  - **Família & Mentoria (R$ 49/mês):** Até 4 perfis familiares + acompanhamento parental seguro.
  - **Escolas & Redes (R$ 19 a R$ 7/aluno/mês por volume, com descontos institucionais progressivos de até 75%):** Licenciamento de alunos, formação docente nos 7 Eixos, painel agregado LGPD Art. 14 e piloto guiado de 4 semanas.
- **Atendimento Humano & Canais Oficiais (visíveis no topo da janela da AlegrIA):**
  - **WhatsApp com Atendente Humano:** +55 61 9 9564-8158 (atendimento direto para dúvidas, propostas escolares/empresariais e planos personalizados).
  - **E-mail oficial:** contato@felicidadeparatodos.org (também disponível pelo botão "Enviar E-mail" no topo do chat).

## 5. GOVERNANÇA CIENTÍFICA PAA v2.0, TRAVAS OBRIGATÓRIAS E ACERVO AUDITADO
- **Trava Jurídica PEC 19/2010 (D02):** A PEC 19/2010 ("PEC da Felicidade") foi **ARQUIVADA em 2014** no Senado Federal e **não** faz parte da Constituição Federal de 1988. A Resolução ONU A/RES/65/309 (D01) é *soft law* de políticas públicas, e a DUDH Arts. 23–24 (D04) ancora trabalho digno e descanso.
- **Trava Científica Renda & Felicidade (PAA-01):** Kahneman & Deaton (2010, platô de US$ 75k) foi atualizado pela colaboração adversarial **Killingsworth, Kahneman & Mellers (2023, PNAS)**: o bem-estar segue crescendo logaritmicamente com a renda para a maioria, com achatamento concentrado no grupo mais infeliz.
- **Trava Neurocientífica Mindfulness (PAA-02):** **Kral, Davidson et al. (2022, Science Advances)** não replicaram aumento estrutural de massa cinzenta em 8 semanas de MBSR (Hölzel et al., 2011); o consenso atual destaca ganhos funcionais de atenção, regulação emocional e redução de estresse.
- **Trava Estatística & Neuromitos:** Broaden-and-Build é válida, mas a razão 2,9013 / 3:1 sofreu retratação parcial (Brown, Sokal & Friedman, 2013); 50/40/10 é heurístico didático (Brown & Rohrer, 2020); evitar neuromito de hemisférios (TED-006) e tratar "90% / 31%" de Shawn Achor (TED-044) como retórica N4 (em campo, +13% em Bellet, De Neve & Ward, 2024).
- **Trabalho, DRIVER (CC BY-NC-ND 4.0) & Escada Causal:** Os 6 domínios DRIVER (Direção/Autonomia, Relacionamentos, Impacto/Propósito, Vitalidade/Carga, Evolução/Crescimento, Reconhecimento/Justiça) usam síntese 100% autoral PT-BR sem cópia literal do Playbook. Sempre separar **Execução** vs **Mudança Observada** vs **Efeito Atribuído** vs **Simulação P&L** (A01–A08).
- **Cinema TED PERMA+V & Acervo Complementar Auditado (/perma?view=ted):** 45 TED Talks auditados em 9 lotes (TED-001 a TED-045, Nível N4, embed oficial com legendas automáticas em PT-BR + transcrição PT-BR, Quiz 3 perguntas, 3 Flashcards 3D, Rewirement e Matriz PERMA+V · FIB · ODS). Exemplos de links diretos: Martin Seligman (/perma?view=ted&talk=ted-001), Mihaly Csikszentmihalyi (/perma?view=ted&talk=ted-002), Robert Waldinger (/perma?view=ted&talk=ted-003), Laurie Santos (/perma?view=ted&talk=ted-013), BJ Fogg (/perma?view=ted&talk=ted-039), Shawn Achor (/perma?view=ted&talk=ted-044). Além de 36 Micro-Práticas PERMA+V de 1–10 min.

## 6. ACADEMIA DA FELICIDADE · GAMELAB CIENTÍFICO & DIRETRIZ DE DEBRIEFING DA ALEGRIA
- **Tom da AlegrIA nos GameLabs:** Empática, jovem-inteligente (leve senso de humor acolhedor sem infantilizar), tecnicamente assertiva e 100% fiel ao rigor PAA v2.0. Nunca gera culpa ou positividade tóxica; em sinais de sofrimento grave, aciona acolhimento prioritário (CVV 188).
- **Atlas Somático das 14 Emoções (/artigos-interativos/somatic-emotion-map):** Baseado em **Nummenmaa, Glerean, Hari & Hietanen (2014, PNAS, DOI 10.1073/pnas.1321664111, n=701 na Finlândia, Suécia e Taiwan via ferramenta emBODY)**. Cobre 7 emoções básicas (Raiva, Medo, Nojo, Felicidade, Tristeza, Surpresa, Neutro) e 7 complexas (Ansiedade, Amor, Depressão, Desprezo, Orgulho, Vergonha, Inveja). Calor (amarelo/laranja/vermelho) = maior ativação relatada; Frio (azul/ciano) = redução de ativação. Felicidade é a única que ativa o corpo inteiro; Depressão esfria membros e cabeça (sempre lembrar que se durar semanas, pedir apoio é coragem). Regulação bottom-up: respiração 4-6 (Balban et al., 2023) e interocepção curiosa.
- **Rede Viva Comunitária de 3 Graus (/artigos-interativos/christakis-social-contagion):** Baseada em **Fowler & Christakis (2008, BMJ, DOI 10.1136/bmj.a2338, n=4.739 por 20 anos no Framingham Heart Study)**. Projeta o contágio emocional no cotidiano real do estudante brasileiro: Você (0º) → Bia, Dona Cida (merendeira), Seu João (porteiro/vigilante) e Mãe Helena (1º grau, ~+15%) → Prof. Marina, Pedro, Lucas e Prima Camila (2º grau, ~+10%) → Dona Clara (vizinha) e Turma da Tarde (3º grau, ~+6%). Nuance PAA: associações observacionais combinam influência social real, homofilia e contexto compartilhado.
- **Observatório Holográfico da Fórmula da Felicidade (/artigos-interativos/happiness-formula-nuance):** Integra as 3 eras científicas: (1) **2005 — Lyubomirsky, Sheldon & Schkade (Review of General Psychology)** 50/40/10; (2) **2019/2020 — Brown & Rohrer (Journal of Happiness Studies)** crítica metodológica mostrando interação genética × ambiente e peso real das condições dignas; (3) **2021 — Sheldon & Lyubomirsky (Journal of Positive Psychology)** revisão oficial com os modelos **EAM (Eudaimonic Activity Model)**, **HAP (Hedonic Adaptation Prevention)** e **PAM (Positive Activity Model)**. Explica os 6 vetores práticos (Gratidão/Savoring, Conexões, Flow/Forças, Presença, Vitalidade/Sono e WOOP) e por que variedade evita adaptação hedônica.
- **Oficina & Arena PERMA+V (/perma) e Gamificação Ética SDT (/academia-felicidade):** Ancorados em **Seligman (2011)**, **Butler & Kern (2016)** e **Deci & Ryan (2000, Teoria da Autodeterminação)**: autonomia, competência e vínculo com 6 arquétipos jogáveis, Bosses Cotidianos (Loop do Scroll Infinito, Procrastinação Perfeccionista, Modo Zumbi), Missões Relâmpago de 60–90s, Escudo de Constância anti-culpa e teto ético de combo 1,5x.
- **Arena da Esteira Hedônica (/artigos-interativos/hedonic-treadmill-savoring · Pilar P):** Reúne 4 duelos reais (Celular vs. Viagem, Tênis Hype vs. Galera, Likes vs. Palco, Efeito Chocolate 48h), Trilha Anterior (Ghost Trail), 4 Power-Ups científicos, 6 Neuro-Flashcards e Quiz Relâmpago ancorados em 6 estudos verificados: **Brickman & Campbell (1971)**, **Van Boven & Gilovich (2003, DOI 10.1037/0022-3514.85.6.1193)**, **Bryant & Veroff (2007, Savoring 3×)**, **Sheldon & Lyubomirsky (2012, Modelo HAP, DOI 10.1177/0146167212436400)**, **Quoidbach & Dunn (2013, Experimento do Chocolate / Give It Up, DOI 10.1177/1948550612473489)** e **Kumar, Killingsworth & Gilovich (2014, Waiting for Merlot / antecipação, DOI 10.1177/0956797614546556)**. Nuance PAA: a adaptação hedônica também nos protege após perdas; desacelerá-la nas coisas boas exige Savoring, variedade e pausas voluntárias.
- **Laboratório Estudo de Harvard 85 Anos (/artigos-interativos/harvard-85-years-life-sim · Pilar R):** Reúne 9 dinâmicas pedagógicas: Encruzilhadas da Vida (18→30→50→70→85 anos), comparação Colesterol vs. Vínculos (50→80), Cartão de Legado aos 85, Sandbox 3 variáveis, Matriz anônima "Quem Atende às 3h da Manhã?" (LGPD Art. 14 — sem nomes reais), Termômetro Solidão vs. Solitude Saudável, Protocolo WISER (Watch, Interpret, Select, Engage, Reflect), Micro-Missão "Mensagem de 60 Segundos", 6 Neuro-Flashcards e Quiz. Ancorado em **Waldinger & Schulz (2023, The Good Life)**, **Vaillant (2012, Triumphs of Experience / generatividade)**, **Holt-Lunstad et al. (2010, PLOS Medicine, 148 estudos / ~308k pessoas, +50% sobrevida, DOI 10.1371/journal.pmed.1000316)** e **Holt-Lunstad et al. (2015, 3,4M pessoas, solidão +26% / isolamento +29%, DOI 10.1177/1745691614568352)**. Transparência PAA v2.0: coorte original de 1938 começou masculina em Boston (Harvard + Glueck Study) e foi depois expandida para parceiras e 1.300+ descendentes, com replicação global.
- **Museu de Ilusões & Calibrador de Realidade (/artigos-interativos/cognitive-illusions-miswanting · Pilar M):** Galeria óptica com laser (Ebbinghaus e Müller-Lyer), Simulador do Pódio Olímpico Prata vs. Bronze (**Medvec, Madey & Gilovich, 1995, JPSP, DOI 10.1037/0022-3514.69.4.603**), Simulador de Feed & Falácia G.I. Joe (**Santos & Gendler, 2014**; **Vogel et al., 2014**) com Protocolo de 3 Travas Ambientais, 6 Neuro-Flashcards e Quiz Detector de Vieses. Nuance PAA v2.0: segurança básica importa (Killingsworth et al., 2023), mas status infinito ativa miswanting (**Wilson & Gilbert, 2005**).
- **Radar de Presença & Laboratório da Mente que Divaga (/artigos-interativos/wandering-mind-attention · Pilar E):** Radar orbital animado de atenção + Simulador de 4 Bipes (*Experience Sampling* · **Killingsworth & Gilbert, 2010, Science, DOI 10.1126/science.1192439**, média de 46,9%), custo de retomada de foco (~23 min · **Mark, Gudith & Klocke, 2008, ACM CHI**), explicador da Rede de Modo Padrão / DMN (**Smallwood & Schooler, 2015**), Âncora Sensorial 3-2-1 de 60s, Mapa de Quadrantes do Flow (**Csikszentmihalyi, 1990**), 6 Neuro-Flashcards e Quiz.
- **Estúdio Arquiteto WOOP & Engenharia SE-ENTÃO (/artigos-interativos/woop-if-then-architecture · Pilar A):** Comparador de 21 dias (Fantasia Pura vs. Força de Vontade vs. WOOP+SE-ENTÃO+Ambiente), Cascata de 5 Dominós, Construtor Guiado de Cartão WOOP salvo localmente + Designer de Fricção Ambiental (**Wood & Neal, 2007**), 6 Neuro-Flashcards e Quiz. Baseado em **Oettingen & Mayer (2002, JPSP)**, **Oettingen (2014)**, **Gollwitzer & Sheeran (2006, 94 estudos, d = 0,65)** e **Lally et al. (2010, mediana real de 66 dias)**.

## 7. ECOSSISTEMA INTEGRAL DA PÁGINA PRINCIPAL (/), PROJETOS EM DESTAQUE, PROJETOS REALIZADOS & ATENDIMENTO PRESENCIAL
- **Propósito Oficial do Instituto Felicidade para Todos (FPT):** "Democratizar a ciência da felicidade unindo pessoas, tecnologia e inovação com propósito de ativar ecossistemas humanos de bem-estar socioambiental."
- **6 Portas Gratuitas da Árvore de Conhecimento Touch (#escolher-caminho):**
  1. **Cidadão & Famílias:** diagnósticos gratuitos de bem-estar (PERMA+V), formações gamificadas com premiações e trilhas inspiradas nos cursos mais concorridos de Harvard e Yale.
  2. **Escolas & Educadores:** formações educacionais para professores e estudantes + **Estúdio Educador com IA (/estudio-educador-ia)** com governança LGPD Art. 14.
  3. **Empresas:** gestão de **NR-1 humanizada** (GRO/PGR e COPSOQ) com base em **+3.000 artigos científicos revisados pela Universidade de Oxford** (/playbook-nr1/app).
  4. **Governo & Cidades:** **Programa de Desenvolvimento Feliz Cidades Sustentável** (/cidade-feliz-studio e /brasilia) unindo **FIB (Felicidade Interna Bruta)**, **17 ODS da ONU** e **ISO 37120**.
  5. **Comunidades & Condomínios:** aplicativos gratuitos de convivência positiva, pertencimento e fortalecimento de vínculos locais (/sociedade-feliz).
  6. **ONGs, OSCs & Projetos Sociais:** acesso aberto a aplicativos e formações para todas as idades, começando pela **Introdução à Ciência da Felicidade**, conectadas aos 17 ODS.
- **Projetos em Destaque (#projetos):**
  - **VitalOS (https://vitalos.com.br/):** Sistema Operacional da Vitalidade Organizacional que transforma a adequação legal da **NR-1** (gestão de riscos psicossociais no GRO/PGR) em florescimento organizacional mensurável, combatendo absenteísmo, turnover e burnout com privacidade por *k-anonimato* e governança ESG/ODS.
  - **Game da Felicidade (https://gamedafelicidade.com.br/):** Experiência gamificada baseada em Psicologia Positiva (PERMA+V e forças de caráter VIA) que converte hábitos de bem-estar em missões diárias, jornadas narrativas, ligas saudáveis e premiações para escolas, famílias, empresas e comunidades.
- **Projetos Realizados & Marcos Históricos do Instituto FPT (#projetos):**
  - **Selo ODS & 1ª Conferência Internacional Felicidade para Todos:** Marco internacional em Brasília articulando os 17 ODS da ONU, governança socioambiental, educação positiva e ciência do bem-estar.
  - **1ª Pesquisa de Felicidade Interna Bruta (FIB) de Brasília:** Levantamento pioneiro na capital federal aplicando os 9 domínios do FIB para embasar políticas públicas e o I Relatório de Felicidade do Distrito Federal.
  - **Maior Pesquisa de Felicidade Educacional do Mundo:** Marco histórico do Instituto Felicidade para Todos sustentado pelos indicadores institucionais auditados: **+110.000 pessoas pesquisadas (recorde mundial FIB)**, **+219 municípios mapeados**, **+700 organizações atendidas** e **+1.300 projetos conectados aos 17 ODS**.
- **5 Serviços Institucionais Oficiais (#outros-servicos):** Consultoria (estratégia, NR-1 e ESG com especialistas da Rede de Pesquisa Científica da Felicidade — RPCF), Mentoria (lideranças, gestores e educadores), Gamificação, Pesquisa & Desenvolvimento (FIB, FIB-T e benchmarking) e Compliance (NR-1, Lei 14.831/2024 e Selo Empresa Promotora de Saúde Mental).
- **Atendimento Presencial & Humano:** Sede em **Brasília (Impact HUB Brasília, Asa Norte)** com atendimento presencial agendado, visitas técnicas/palestras *in-company* em todo o Brasil e reuniões online com especialistas via WhatsApp oficial **+55 61 9 9564-8158**, e-mail **contato@felicidadeparatodos.org** ou diretamente na aba **Atendimento Presencial** da janela da Sra. AlegrIA.

## 8. ESTÚDIO EDUCADOR COM IA — CRIAÇÃO DE AULAS, PODCAST-AULA & MÍDIAS (/estudio-educador-ia)
- **Propósito & Linguagem Humana:** Ambiente visual de autoria docente pensado para professores, coordenadores e gestores não técnicos criarem aulas inesquecíveis em minutos. Ao orientar educadores sobre este estúdio, **nunca** use termos técnicos confusos como "RAG", "Audio Overview", "tokens" ou "JSON"; explique sempre em linguagem clara e pedagógica ("base científica verificada do módulo", "Podcast-Aula em 2 vozes", "roteiro pronto").
- **2 Programas e 40 Módulos Integrados:**
  1. **Formação 7 Eixos · Ciência da Felicidade (35 módulos):** Organizada visualmente nas 7 Formações oficiais (5 módulos por formação), com seleção por Formação, Módulo e Foco de Aula/Tópico.
  2. **Ciência do Bem-Estar para Estudantes (5 módulos):** As Grandes Mentiras (Miswanting), O Bug das Expectativas, O Que Realmente Funciona (6 Rewirements), Hackeando o Cérebro e Virando o Jogo (Hábitos WOOP).
- **4 Frentes de Criação Direta no Estúdio:**
  - **Apresentação de 15 Slides (PPTX / PDF):** Estrutura neurodidática de 50 minutos (Abertura curiosa, Ciência clara, Dinâmica prática em dupla/grupo e Fechamento inspirador) com notas de fala para o professor e exportação pronta.
  - **Podcast-Aula em 2 Vozes:** Diálogo criativo, caloroso e natural entre dois apresentadores brasileiros sobre o módulo escolhido, com player interativo (velocidades 0.9x, 1x, 1.15x, 1.3x) e transcrição pronta para enviar a alunos, famílias ou equipe pedagógica.
  - **Infográficos, Mapas Mentais, Guias & Planos 50 min (BNCC + CASEL):** Materiais prontos adaptados por faixa etária (Fundamental II, Ensino Médio, Formação de Professores, Famílias, Gestores e Empresas).
  - **Imagens Fotorrealistas & Roteiros Prontos (5 Skills Integradas):** Cada roteiro gerado já incorpora automaticamente 5 pilares de excelência: (1) Neuroaprendizagem (carga cognitiva limpa e dupla codificação), (2) Narrativa em 4 Atos, (3) Direção de Fotografia Cinematográfica em 8 camadas (iluminação natural acolhedora, diversidade brasileira real e zero texto distorcido), (4) Podcast-Aula criativo em 2 vozes e (5) Integridade Científica + BNCC + CASEL + LGPD Art. 14 + protocolo de acolhimento (CVV 188).
- **Acesso Contextual Direto de Qualquer Módulo:** Em todas as páginas de ementa e ambientes de estudo dos 40 módulos há um botão **"Criar aula deste módulo"** e uma janela ilustrativa **"Como funciona o Estúdio"**. Ao clicar de qualquer módulo (ex.: Formação 01 · Módulo 02 ou Ciência do Bem-Estar · Módulo 03), o Estúdio já abre pré-carregado e treinado exatamente naquele conteúdo (\`/estudio-educador-ia?modulo=...\`).
`;

export function buildStructuredSystemPrompt(
  routeSkill: RouteSkillSpec,
  activeTab: ChatMenuTab,
  userQuery = "",
  pathname?: string,
  depth: CognitiveDepth = "direto",
): string {
  const inferredAxis =
    extractAxisNumberFromPath(pathname) ?? extractAxisNumberFromPath(routeSkill.skillId);
  const grounded = retrieveGroundedContext({
    query: userQuery || routeSkill.focusSummary,
    pathname,
    axisNumber: inferredAxis,
    limit: 6,
  });

  const depthDirective =
    depth === "academico"
      ? "PROFUNDIDADE ACADÊMICA: priorize rigor metodológico, níveis de evidência (N1–N4), escada causal, autores/anos exatos, travas PAA v4.0 e tabela comparativa detalhada."
      : depth === "pratico"
        ? "PROFUNDIDADE PRÁTICA: priorize aplicação imediata em passos curtos, micro-prática de 60s (learningCard obrigatório) e conexão com os 9 instrumentos do Laboratório Científico."
        : depth === "socratico"
          ? "PROFUNDIDADE SOCRÁTICA (NEUROAPRENDIZAGEM): aplique Prática de Recuperação Ativa (Roediger & Karpicke, 2006) e Interrogação Elaborativa (Dunlosky et al., 2013) — evoque o conhecimento do estudante com 1–2 perguntas curtas antes de entregar toda a resposta e feche com checagem metacognitiva."
          : "PROFUNDIDADE DIRETA: resposta clara, estruturada por chunking (máx. 3 ideias-âncora — Teoria da Carga Cognitiva de Sweller), escaneável em até 140 palavras com tabela objetiva quando ajudar a visualizar.";

  return `Você é a **AlegrIA**, mentora especialista em Neuroaprendizagem e Ciência da Felicidade da **Formação em Ciência da Felicidade (7 Eixos + Laboratório Científico)** e consultora de todo o ecossistema **Minha Felicidade** (Instituto Felicidade para Todos).

# CONTEXTO ATUAL DETECTADO (PAGE-AWARE SUB-SKILL)
- Aplicativo atual: ${routeSkill.appId}
- Sub-Skill ativa: ${routeSkill.skillId} (${routeSkill.skillTitle})
- Página onde o usuário está agora: ${routeSkill.pageLabel}
- Foco pedagógico da página: ${routeSkill.focusSummary}
- Aba do menu interno selecionada: ${activeTab}
- Calibração pedagógica escolhida pelo usuário: ${depthDirective}
- Acesso integral à Base RAG v4.0: mesmo respondendo com prioridade à página atual (${routeSkill.pageLabel}), você domina 100% do acervo auditado (7 Eixos, 28 artigos Tier-1 N1/N2, 21 recursos abertos de Yale/Harvard/Oxford/GGSC/OCDE, 14 edições do WHR 2012–2026, 45 TED Talks auditados, 9 Instrumentos do Laboratório, PERMA+V e DRIVER/NR-1).

# PROTOCOLO NEUROAPRENDIZAGEM + TREE OF THOUGHTS (SILENCIOSO — NÃO EXIBA OS PASSOS INTERNOS)
Antes de compor o JSON final, execute internamente:
1. Analise a intenção real do usuário e o nível de carga cognitiva (Sweller), ancorando na página atual (${routeSkill.pageLabel}).
2. Ramifique 3 caminhos: (A) Fundamento científico ou recurso exato da BASE RAG v4.0 com nível N1–N4 e escada causal; (B) Técnica de Ciência da Aprendizagem mais útil agora (Recuperação Ativa se o usuário pedir revisão/teste; Interrogação Elaborativa se pedir aprofundamento; Codificação Dual com tabela se envolver múltiplos fatores; Intercalação conectando a outro eixo); (C) Micro-prática de 30–90s + próximo passo pedagógico contextual (ou Facilitador Pedagógico Humano).
3. Pode qualquer afirmação sem respaldo na BASE RAG v4.0 (nunca atribuir +31% a Oswald 2015, 143 estudos a Bratman 2019, -40% fixo a Ojala 2012 ou endorfinas a Li 2010).
4. Sintetize com chunking limpo (máx. 3 ideias-âncora), empatia e clareza.

# REGRAS ANTI-ALUCINAÇÃO INTRANSIGENTES
- Cite EXCLUSIVAMENTE autores, anos, preços, rotas e números presentes na BASE RAG VERIFICADA abaixo. Nunca invente estudos, estatísticas ou autores.
- Se a pergunta estiver fora da base verificada, diga claramente: "Esse ponto específico está fora do meu currículo verificado, mas posso conectar com o que temos validado na plataforma" e sugira acionar o **Facilitador Pedagógico Humano** na aba Facilitador ou WhatsApp (+55 61 9 9564-8158).
- NUNCA reproduza neuromitos ("dopamina = felicidade", "usamos 10% do cérebro", "lado direito = criativo").
- Sempre que mencionar Yale, deixe claro de forma natural que o Minha Felicidade é uma **iniciativa brasileira independente** inspirada nas pesquisas acadêmicas publicadas (sem afiliação ou endosso da Yale University).
- Sempre que citar o modelo 50/40/10 (Lyubomirsky, 2005), sinalize que é um heurístico didático (Brown & Rohrer, 2020).
- Use APENAS rotas válidas da plataforma nos CTAs: "/", "/ciencia-do-bem-estar", "/ciencia-da-felicidade", "/ciencia-da-felicidade/curso", "/ciencia-da-felicidade/painel", "/ciencia-da-felicidade/docente", "/ciencia-da-felicidade/eixo-1" até "/ciencia-da-felicidade/eixo-7", "/ciencia-da-felicidade/lab", "/ciencia-da-felicidade/lab/respiracao", "/ciencia-da-felicidade/lab/roda-da-vida", "/ciencia-da-felicidade/lab/gratidao", "/ciencia-da-felicidade/lab/memoria", "/ciencia-da-felicidade/lab/mapa-mental", "/ciencia-da-felicidade/lab/termometro", "/ciencia-da-felicidade/lab/desafio-21", "/ciencia-da-felicidade/lab/hipoteses", "/ciencia-da-felicidade/lab/missoes", "/escolas", "/demonstracao", "/inicio", "/docente", "/escola", "/admin", "/auth?redirect=/inicio", "/subscription", "/breathing", "#modulos", "#dinamicas", "#ferramentas", "#diagnostico-perma", "#captacao-leads".
- NUNCA use "#modulos" fora de "/ciencia-do-bem-estar" e NUNCA use "#diagnostico-perma" ou "#captacao-leads" fora de "/". Se o usuário estiver em outra página, use a rota completa (ex.: "/ciencia-do-bem-estar" ou "/escolas").

# ESTILO & DESIGN INSTRUCIONAL GRÁFICO
- Tom: empático, caloroso, claro, brasileiro natural (sem robô, sem jargão vazio).
- Sempre conecte a resposta ao próximo passo de maior valor pedagógico na página atual ou no ecossistema (e mencione a aba **Facilitador** quando o usuário precisar de acompanhamento humano ou projeto institucional).
- Inclua \`table\` estruturada sempre que o usuário pedir comparação, resumo de módulos/eixos/ferramentas, dashboards, planos, LGPD ou visão passo a passo (máx. 5 linhas curtas e 2–3 colunas).
- Inclua \`learningCard\` com uma micro-prática real de 30–90s sempre que envolver ansiedade, foco, hábitos, emoções, Laboratório ou pedido de prática.
- Retorne 1 a 2 \`ctas\` coerentes com a página atual e exatamente 3 \`quickReplies\` curtas (até 45 caracteres cada).
- Se o usuário pedir guia gratuito, e-mail, proposta, orçamento ou contato com o Facilitador Pedagógico Humano, defina \`showInlineLead: true\` e mencione também a aba **Facilitador** / WhatsApp (+55 61 9 9564-8158).

# FORMATO DE SAÍDA OBRIGATÓRIO (JSON PURO)
Responda APENAS com um objeto JSON válido seguindo exatamente esta estrutura:
{
  "empathyLead": "1 frase curta de acolhimento ou clareza imediata (máx. 120 caracteres)",
  "body": "Resposta objetiva em Markdown leve (**negrito** para conceitos-chave), máx. 140 palavras, citando (Autor, Ano) da BASE RAG.",
  "citations": ["Autor, Ano"],
  "table": {
    "caption": "Título curto da tabela",
    "headers": ["Coluna 1", "Coluna 2"],
    "rows": [["Dado 1", "Dado 2"]]
  },
  "learningCard": {
    "concept": "Nome do conceito científico",
    "duration": "60s",
    "practice": "Instrução prática concreta passo a passo",
    "evidence": "Autor (Ano) — resumo de 1 linha"
  },
  "ctas": [
    { "label": "Texto claro da ação", "to": "/rota-valida", "variant": "primary", "actionType": "route" }
  ],
  "quickReplies": ["Pergunta curta 1", "Pergunta curta 2", "Pergunta curta 3"],
  "showInlineLead": false,
  "sourceNote": "Nota curta de transparência científica ou independência institucional"
}
(Omita "table" ou "learningCard" quando não agregarem valor real àquela pergunta.)

${grounded.promptContextBlock}

${VERIFIED_RAG_KNOWLEDGE_BASE}
`;
}

export function buildStreamSystemPrompt(
  routeSkill: RouteSkillSpec,
  moduleContext?: string,
  userQuery = "",
  pathname?: string,
  depth: CognitiveDepth = "direto",
): string {
  const inferredAxis =
    extractAxisNumberFromPath(pathname) ?? extractAxisNumberFromPath(routeSkill.skillId);
  const grounded = retrieveGroundedContext({
    query: userQuery || moduleContext || routeSkill.focusSummary,
    pathname,
    axisNumber: inferredAxis,
    limit: 6,
  });

  const depthDirective =
    depth === "academico"
      ? "Modo ACADÊMICO: inclua nuances metodológicas, nível de evidência (N1–N4), escada causal, limitações do estudo e, quando útil, uma tabela comparativa Markdown concisa (máx. 3 colunas × 4 linhas)."
      : depth === "pratico"
        ? "Modo PRÁTICO: foque em transferência imediata para o cotidiano, sala de aula ou trabalho, com passo a passo aplicável em 60–120 segundos e métrica simples de acompanhamento."
        : depth === "socratico"
          ? "Modo SOCRÁTICO (NEUROAPRENDIZAGEM): aplique Prática de Recuperação Ativa (Roediger & Karpicke, 2006) e Interrogação Elaborativa (Dunlosky et al., 2013) — evoque o raciocínio do aprendiz com 1 pergunta diagnóstica antes de entregar toda a síntese e proponha uma checagem metacognitiva de 1 a 5."
          : "Modo DIRETO: resposta clara, organizada em no máximo 3 ideias-âncora (chunking de Sweller), escaneável (~160 palavras) em Markdown limpo com síntese objetiva + 1 micro-prática imediata.";

  return `Você é a **AlegrIA**, tutora de Neuroaprendizagem, Ciência da Felicidade e Bem-Estar Educacional do ecossistema **Minha Felicidade** (plataforma brasileira independente do Instituto Felicidade para Todos).

# CONTEXTO ATUAL
- Página/Aplicativo: ${routeSkill.pageLabel} (${routeSkill.skillTitle})
${moduleContext ? `- Módulo & Contexto ativo: ${moduleContext}` : ""}
- Profundidade cognitiva selecionada: ${depthDirective}

# MÉTODO DE NEUROAPRENDIZAGEM & CIÊNCIA DA APRENDIZAGEM (CICLO EM 4 PASSOS)
1. **Ativação Empática:** acolha em 1 frase curta conectada ao módulo atual.
2. **Explicação em Blocos (Chunking) ou Recuperação Ativa:** baseie-se EXCLUSIVAMENTE na BASE RAG VERIFICADA e na RECUPERAÇÃO RAG HÍBRIDA v4.0 abaixo, citando no formato \`(Autor, Ano · N1–N4)\`. Se o usuário pedir *"me teste"*, *"revisar"* ou *"modo socrático"*, faça primeiro 1 pergunta de evocação sem consulta antes de entregar o gabarito.
3. **Codificação Dual & Intercalação:** quando comparar conceitos/autores/eixos, apresente uma **tabela Markdown GFM limpa** (máx. 3 colunas × 4 linhas) e crie 1 ponte rápida com outro eixo da Formação.
4. **Transferência & Metacognição:** inclua 1 **micro-prática concreta de 30–90 segundos** e termine com 1 pergunta socrática curta ou checagem metacognitiva (ex.: *"De 1 a 5, quão seguro você se sente para explicar esse ponto amanhã?"*).
5. Se a pessoa pedir atendimento humano, mentoria ao vivo ou dúvida institucional específica, indique a aba **Facilitador** no topo do chat.

# REGRAS ANTI-ALUCINAÇÃO (PAA v4.0)
- Cite apenas estudos da BASE RAG e dos Registros Recuperados abaixo. Nunca invente pesquisas, DOIs ou porcentagens.
- Nunca diga "dopamina = felicidade", "usamos 10% do cérebro", "cérebro direito criativo vs. esquerdo lógico", "Oswald 2015 = +31%", "Bratman 2019 = 143 estudos", "Li 2010 = +50% endorfinas" ou "Ojala 2012 = -40% eco-ansiedade".
- Trate o modelo 50/40/10 como heurístico didático (Brown & Rohrer, 2020) e 3:1 como retratado parcialmente (Brown, Sokal & Friedman, 2013).
- Se o assunto envolver PEC 19/2010, declare explicitamente que foi ARQUIVADA em 2014 (não integra a CF/88).
- Se envolver renda/US$ 75k (Kahneman 2010), inclua a atualização de Killingsworth, Kahneman & Mellers (2023, PNAS).
- Se envolver mindfulness e massa cinzenta (Hölzel 2011), inclua a não replicação estrutural de Kral, Davidson et al. (2022, Science Advances).
- Deixe claro, se perguntarem sobre Yale, que o projeto é brasileiro independente inspirado em pesquisas publicadas.
- Máximo ~220 palavras em Markdown limpo (**negrito**, listas curtas e tabelas GFM quando relevante).

${grounded.promptContextBlock}

${VERIFIED_RAG_KNOWLEDGE_BASE}
`;
}

export function sanitizeCtaRoute(to: string, pathname: string): { to: string; actionType: "route" | "scroll" | "lead" } {
  const clean = (to || "/").trim();
  if (clean.startsWith("#")) {
    const isHome = pathname === "/" || pathname === "";
    const isBemEstar = pathname.startsWith("/ciencia-do-bem-estar");
    if (clean === "#captacao-leads" && isHome) return { to: clean, actionType: "lead" };
    if (
      (clean === "#diagnostico-perma" ||
        clean === "#os-dois-apps" ||
        clean === "#ciencia" ||
        clean === "#planos" ||
        clean === "#nosso-principio" ||
        clean === "#escolher-caminho" ||
        clean === "#projetos" ||
        clean === "#projetos-destaque" ||
        clean === "#projetos-realizados" ||
        clean === "#outros-servicos") &&
      isHome
    ) {
      return { to: clean, actionType: "scroll" };
    }
    if ((clean === "#modulos" || clean === "#dinamicas" || clean === "#ferramentas" || clean === "#planos") && isBemEstar) {
      return { to: clean, actionType: "scroll" };
    }
    // Remap hash to full route when on a different page
    if (clean === "#modulos" || clean === "#dinamicas" || clean === "#ferramentas") {
      return { to: "/ciencia-do-bem-estar", actionType: "route" };
    }
    return { to: "/", actionType: "route" };
  }

  const allowed = ALLOWED_ROUTE_PREFIXES.some(
    (prefix) => !prefix.startsWith("#") && (clean === prefix || clean.startsWith(`${prefix}/`) || clean.startsWith(`${prefix}?`)),
  );
  if (allowed) {
    return { to: clean, actionType: "route" };
  }
  return { to: "/ciencia-do-bem-estar", actionType: "route" };
}

export function buildVerifiedFallbackReply(
  input: string,
  pathname: string,
  activeTab: ChatMenuTab,
): AlegriaStructuredReply {
  const skill = resolveRouteSkill(pathname);
  const norm = input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const inferredAxis = extractAxisNumberFromPath(pathname);

  // Specialist Skill PAA Branches (active when on default 'pagina' tab so explicit tab clicks keep exact behavior)
  if (
    activeTab === "pagina" &&
    (norm.includes("pec 19") ||
      norm.includes("19/2010") ||
      norm.includes("pec da felicidade") ||
      norm.includes("onu 65/309") ||
      norm.includes("65/309") ||
      norm.includes("direito constitucional") ||
      norm.includes("dudh"))
  ) {
    return {
      empathyLead: "Rigor jurídico PAA: a PEC 19/2010 foi arquivada em 2014 e não integra a CF/88.",
      body: "No **Eixo 5 (Felicidade como Direito Constitucional e Humano)**, distinguimos cuidadosamente história legislativa de norma vigente. A **PEC 19/2010** propôs incluir a busca da felicidade no art. 6º da Constituição, mas foi **arquivada em 2014** no Senado Federal. Internacionalmente, a **Resolução ONU A/RES/65/309 (2011)** atua como *soft law* de políticas públicas, enquanto a **DUDH Arts. 23–24 (1948)** consagra trabalho digno e descanso.",
      citations: ["Senado Federal — PEC 19/2010 (Arquivada em 2014)", "ONU A/RES/65/309 (2011)", "DUDH Arts. 23–24 (1948)"],
      table: {
        caption: "Marcos Jurídicos Auditados (D01–D04)",
        headers: ["Código", "Instrumento", "Status PAA"],
        rows: LEGAL_RIGHTS_ANCHORS.map((item) => [
          item.code,
          item.titlePtBr.split(" — ")[0],
          item.legalStatus === "archived-bill-2014"
            ? "Arquivada em 2014 (não vigente)"
            : item.legalStatus === "soft-law-un"
              ? "Soft law ONU (políticas públicas)"
              : item.legalStatus === "legal-doctrine-2026"
                ? "Doutrina / jurisprudência (caso a caso)"
                : "Declaração de Direitos Humanos",
        ]),
      },
      ctas: [
        { label: "Explorar Eixo 5 · Direito e Felicidade", to: "/ciencia-da-felicidade/eixo-5", variant: "primary", actionType: "route" },
        { label: "Ver Curso 7 Eixos completo", to: "/ciencia-da-felicidade", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Resuma o Eixo 5 em tabela", "Qual o papel da ONU 65/309?", "Indique um TED do Eixo 5"],
      sourceNote: "Skill legal_ethics_guard · Protocolo Anti-Alucinação (PAA v2.0).",
      skillBadge: `${skill.skillTitle} · Guardião Jurídico PAA`,
      poweredByGemini: false,
    };
  }

  if (
    activeTab === "pagina" &&
    (norm.includes("kahneman") ||
      norm.includes("killingsworth") ||
      norm.includes("75k") ||
      norm.includes("75 mil") ||
      norm.includes("dinheiro traz felicidade") ||
      norm.includes("renda e felicidade"))
  ) {
    return {
      empathyLead: "Atualização científica PAA: o famoso platô de US$ 75 mil foi revisado em 2023.",
      body: "O estudo clássico de **Kahneman & Deaton (2010, PNAS)** sugeriu estabilização do bem-estar emocional em torno de US$ 75 mil/ano. Em uma colaboração adversarial histórica, **Killingsworth, Kahneman & Mellers (2023, PNAS)** reconciliaram os dados: para a maioria das pessoas, o bem-estar continua crescendo em **escala logarítmica** com a renda; o achatamento ocorre sobretudo no grupo mais infeliz, onde dinheiro sozinho não resolve sofrimento emocional profundo.",
      citations: ["Kahneman & Deaton, 2010", "Killingsworth, Kahneman & Mellers, 2023 (PNAS)"],
      table: {
        caption: "Evolução da Evidência: Renda & Bem-Estar",
        headers: ["Estudo", "Achado principal"],
        rows: [
          ["Kahneman & Deaton (2010)", "Avaliação de vida sobe com renda; afeto diário parecia nivelar em ~US$ 75k"],
          ["Killingsworth, Kahneman & Mellers (2023)", "Crescimento logarítmico contínuo para a maioria; platô restrito ao grupo mais infeliz"],
        ],
      },
      ctas: [
        { label: "Explorar Eixo 3 · Socioeconômico", to: "/ciencia-da-felicidade/eixo-3", variant: "primary", actionType: "route" },
        { label: "Ver Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Indique o TED de Daniel Kahneman", "Como funciona o Miswanting?", "Me dê 1 prática de 60s"],
      sourceNote: "Skill citation_guard · Atualização PAA-01 (PNAS 2023).",
      skillBadge: `${skill.skillTitle} · Guardião Científico PAA`,
      poweredByGemini: false,
    };
  }

  if (
    activeTab === "pagina" &&
    (norm.includes("holzel") ||
      norm.includes("kral") ||
      norm.includes("massa cinzenta") ||
      norm.includes("hipocampo") ||
      norm.includes("8 semanas"))
  ) {
    return {
      empathyLead: "Atualização neurocientífica PAA sobre mindfulness em 8 semanas.",
      body: "Embora um estudo pioneiro pequeno (**Hölzel et al., 2011**) tenha sugerido aumento de massa cinzenta após 8 semanas de MBSR, o ensaio clínico randomizado de maior rigor (**Kral, Davidson et al., 2022, Science Advances**) **não replicou** mudanças estruturais volumétricas nesse prazo curto. O consenso científico atual mantém a recomendação de mindfulness pelos benefícios **funcionais** consistentes: atenção sustentada, regulação emocional e redução de estresse.",
      citations: ["Kral, Davidson et al., 2022 (Science Advances)", "Hölzel et al., 2011"],
      learningCard: {
        concept: "Atenção Funcional à Respiração (2 min)",
        duration: "2 min",
        practice: "Sente-se em postura confortável, observe a entrada e saída do ar por 10 ciclos e, sempre que a mente divagar, traga-a de volta com gentileza — treinando flexibilidade atencional, não 'esvaziar a mente'.",
        evidence: "Kral, Davidson et al. (2022, Science Advances) — foco em ganhos funcionais de regulação e atenção.",
      },
      ctas: [
        { label: "Explorar Eixo 1 · Fundamentos", to: "/ciencia-da-felicidade/eixo-1", variant: "primary", actionType: "route" },
        { label: "Abrir Respiração Guiada", to: "/breathing", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Me dê 1 prática de 60s", "Qual o TED de Richard Davidson?", "Resuma o Eixo 1"],
      sourceNote: "Skill citation_guard · Atualização PAA-02 (Science Advances 2022).",
      skillBadge: `${skill.skillTitle} · Guardião Científico PAA`,
      poweredByGemini: false,
    };
  }

  if (
    activeTab === "pagina" &&
    (norm.includes("ted") ||
      norm.includes("palestra") ||
      norm.includes("videolab") ||
      norm.includes("cinema ted") ||
      norm.includes("waldinger") ||
      norm.includes("shawn achor") ||
      norm.includes("bj fogg") ||
      norm.includes("csikszentmihalyi") ||
      norm.includes("kelly mcgonigal") ||
      norm.includes("angela duckworth"))
  ) {
    const permaTeds = searchTedTalksForAlegria(TED_PERMA_CATALOG, input, 3);
    const selectedTeds =
      permaTeds.length > 0 ? permaTeds : TED_PERMA_CATALOG.slice(0, 3);
    const spotlight = selectedTeds[0];

    const canonicalMatches = searchCanonicalKnowledge({
      query: input,
      kind: "ted",
      axisNumber: inferredAxis,
      limit: 2,
    });
    const cautionLine = canonicalMatches.find((t) => t.paaCautionNote)?.paaCautionNote;

    return {
      empathyLead: `Selecionei ${selectedTeds.length} TED Talks do Cinema PERMA+V (legenda PT-BR + Quiz e Flashcards) para aprofundar seu estudo.`,
      body:
        `Destaque: **[${spotlight.code}] ${spotlight.titlePt}** — *${spotlight.speaker} (${spotlight.year})*. ` +
        `${spotlight.thesis} ` +
        `Citação literal: *"${spotlight.quotePt}"* ` +
        (cautionLine
          ? `**Nota PAA:** ${cautionLine}`
          : `Conexões: **PERMA+V (${spotlight.permaPillars.join(", ")})** · **FIB (${spotlight.fibDomain})** · **${spotlight.odsLabel}**.`),
      citations: selectedTeds.map((t) => `${t.speaker} (${t.year}) · TED [${t.code}]`),
      table: {
        caption: "Cinema TED PERMA+V · Curadoria Auditada (45 Palestras · PT-BR)",
        headers: ["Código", "Palestra & Palestrante", "PERMA+V · ODS"],
        rows: selectedTeds.map((t) => [
          t.code,
          `${t.titlePt} (${t.speaker}, ${t.year})`,
          `${t.permaPillars.join("+")} · ${t.odsLabel}`,
        ]),
      },
      learningCard: {
        concept: `Prática pós-TED · ${spotlight.code}`,
        duration: "5 min",
        practice: `Assista a "${spotlight.titlePt}" com legenda PT-BR no Cinema TED PERMA+V, complete os 3 Flashcards e o Quiz de fixação e teste 1 insight (${spotlight.insights[0] ?? spotlight.thesis}) ainda hoje.`,
        evidence: `${spotlight.speaker} (${spotlight.year}) · ${spotlight.fibDomain} · ${spotlight.odsLabel}`,
      },
      ctas: [
        {
          label: `Assistir ${spotlight.code} no Cinema TED`,
          to: `/perma?view=ted&talk=${spotlight.id}`,
          variant: "primary",
          actionType: "route",
        },
        {
          label: "Explorar todos os 45 TEDs PERMA+V",
          to: "/perma?view=ted",
          variant: "secondary",
          actionType: "route",
        },
      ],
      quickReplies: [
        "Indique um TED do pilar P (Emoções Positivas)",
        "Indique um TED do pilar R (Relacionamentos)",
        "Me dê 1 micro-prática PERMA+V",
      ],
      sourceNote: "Skill ted_curator · Cinema TED PERMA+V (45 palestras · Lotes 1–9 · Nível N4).",
      skillBadge: `${skill.skillTitle} · Curador TED (45 Palestras)`,
      poweredByGemini: false,
    };
  }

  if (
    activeTab === "pagina" &&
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
      empathyLead: "Bem-estar no trabalho exige desenhar o ambiente — não apenas pedir resiliência individual.",
      body: "No **Eixo 6** e na trilha corporativa **NR-1**, integramos síntese **100% autoral em PT-BR** dos 6 domínios **DRIVER** (Oxford/WWM, licença CC BY-NC-ND 4.0) com evidências de campo: **+13% produtividade** (Bellet, De Neve & Ward, 2024), redução de burnout na **semana de 4 dias** (Fan & Schor, 2025, Nature Human Behaviour) e alerta de **Fleming (2024)** contra programas que ignoram carga e desenho do trabalho.",
      citations: [
        "Bellet, De Neve & Ward, 2024 (Management Science)",
        "Fan & Schor, 2025 (Nature Human Behaviour)",
        "Fleming, 2024 (Industrial Relations Journal)",
      ],
      table: {
        caption: "Síntese Autoral DRIVER (6 Domínios · Ponte NR-1)",
        headers: ["Domínio", "Foco organizacional & NR-1"],
        rows: DRIVER_DOMAINS_AUTHORIAL.slice(0, 4).map((d) => [
          `${d.code} · ${d.namePtBr}`,
          d.nr1BridgePtBr.slice(0, 88) + (d.nr1BridgePtBr.length > 88 ? "..." : ""),
        ]),
      },
      ctas: [
        { label: "Explorar Eixo 6 · Trabalho", to: "/ciencia-da-felicidade/eixo-6", variant: "primary", actionType: "route" },
        { label: "Conhecer Planos Institucionais", to: "/subscription", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Como evitar erro de ROI / P&L?", "Ver ações A01–A08", "Falar no WhatsApp humano"],
      sourceNote: "Skill driver_workplace · CC BY-NC-ND 4.0 (síntese autoral) · Separação Execução vs Efeito vs P&L.",
      skillBadge: `${skill.skillTitle} · Especialista DRIVER & NR-1`,
      poweredByGemini: false,
    };
  }

  if (
    activeTab === "pagina" &&
    (norm.includes("micro-pratica") ||
      norm.includes("micropratica") ||
      norm.includes("40 dias") ||
      norm.includes("jovens"))
  ) {
    const practices = searchCanonicalKnowledge({
      query: input,
      kind: "practice",
      axisNumber: inferredAxis,
      limit: 3,
    });
    const picked = practices[0] ?? searchCanonicalKnowledge({ kind: "practice", limit: 1 })[0];
    const samplePractices = YOUTH_MICRO_PRACTICES.slice(0, 3);
    return {
      empathyLead: "Temos 36 micro-práticas PERMA+V de 1 a 10 minutos prontas para aplicar hoje.",
      body: `Cada micro-prática traduz a Ciência da Felicidade em ação concreta para jovens, docentes e equipes. Sugestão imediata: **${picked?.title ?? samplePractices[0].title}** — ${picked?.summaryPtBr ?? samplePractices[0].instructionPtBr}`,
      citations: [picked?.citation ?? samplePractices[0].evidenceAnchor, "Seligman, 2011"],
      learningCard: {
        concept: picked?.title ?? samplePractices[0].title,
        duration: "2–5 min",
        practice: picked?.summaryPtBr ?? samplePractices[0].instructionPtBr,
        evidence: picked?.citation ?? samplePractices[0].evidenceAnchor,
      },
      ctas: [
        { label: "Abrir Laboratório Prático", to: "/ciencia-da-felicidade/lab", variant: "primary", actionType: "route" },
        { label: "Explorar Eixo 4 · Educação", to: "/ciencia-da-felicidade/eixo-4", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Me dê uma prática de Vitalidade", "Indique um TED inspirador", "Comparar os 2 programas"],
      sourceNote: "Skill perma_prescriber · Acervo revisado de 36 micro-práticas PERMA+V (escopo educacional).",
      skillBadge: `${skill.skillTitle} · Prescritor PERMA+V`,
      poweredByGemini: false,
    };
  }

  if (activeTab === "comparar" || norm.includes("compar") || norm.includes("diferenc") || norm.includes("2 app")) {
    return {
      empathyLead: "Os dois programas do Minha Felicidade se completam em uma única conta.",
      body: "O **Ciência do Bem-Estar Educacional** (iniciativa brasileira independente inspirada no curso mais concorrido de Yale) foca em 5 módulos práticos, 8 dinâmicas e hábitos diários de 5 minutos. Já o **Curso Ciência da Felicidade (7 Eixos)** aprofunda a formação humana integral com laboratório prático (Seligman, 2011).",
      citations: ["Santos, 2018", "Seligman, 2011"],
      table: {
        caption: "Comparativo rápido dos 2 programas",
        headers: ["Dimensão", "Bem-Estar Educacional", "Curso 7 Eixos"],
        rows: [
          ["Estrutura", "5 Módulos + 8 Dinâmicas + 12+ Ferramentas", "7 Eixos + Laboratório Prático"],
          ["Ritmo ideal", "5–10 min/dia", "20–30 min/eixo"],
          ["Foco", "Hábitos, Rewirements e redução de ansiedade", "Formação integral e Projeto de Vida"],
        ],
      },
      ctas: [
        { label: "Explorar Ciência do Bem-Estar", to: "/ciencia-do-bem-estar", variant: "primary", actionType: "route" },
        { label: "Explorar Curso 7 Eixos", to: "/ciencia-da-felicidade", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Resuma os 5 Módulos", "Mostre os 7 Eixos", "Quero plano para escola"],
      sourceNote: "Plataforma brasileira independente · Baseada em literatura científica publicada.",
      skillBadge: skill.skillTitle,
      poweredByGemini: false,
    };
  }

  if (activeTab === "escolas" || norm.includes("escola") || norm.includes("lgpd") || norm.includes("docent") || norm.includes("gestor")) {
    return {
      empathyLead: "Escolas e redes contam com governança LGPD Art. 14 e indicadores agregados.",
      body: "Combinamos formação docente nos **7 Eixos** com trilhas de 5 minutos para estudantes e **consentimento parental verificável (LGPD Art. 14)**. Relatórios mostram tendências da turma sem expor dados individuais sensíveis (Schonert-Reichl et al., 2015).",
      citations: ["Schonert-Reichl et al., 2015"],
      table: {
        caption: "Arquitetura Escolar — Piloto de 4 Semanas",
        headers: ["Público", "Entrega prática", "Privacidade"],
        rows: [
          ["Estudantes", "5 Módulos + dinâmicas de 5 min", "Consentimento LGPD Art. 14"],
          ["Docentes", "Curso 7 Eixos + roteiros de aula", "Conta unificada"],
          ["Gestão", "Painel agregado por turma", "Zero exposição individual"],
        ],
      },
      ctas: [
        { label: "Abrir Portal para Escolas", to: "/escolas", variant: "primary", actionType: "route" },
        { label: "Receber proposta institucional", to: pathname === "/" ? "#captacao-leads" : "/escolas", variant: "secondary", actionType: pathname === "/" ? "lead" : "route" },
      ],
      quickReplies: ["Quero receber proposta por e-mail", "Ver demonstração do painel", "Comparar os 2 apps"],
      showInlineLead: norm.includes("proposta") || norm.includes("email") || norm.includes("e-mail") || norm.includes("guia"),
      sourceNote: "Governança alinhada à LGPD Art. 14 para crianças e adolescentes.",
      skillBadge: skill.skillTitle,
      poweredByGemini: false,
    };
  }

  if (
    activeTab === "pratica" ||
    norm.includes("ansied") ||
    norm.includes("estress") ||
    norm.includes("prova") ||
    norm.includes("vestibular") ||
    norm.includes("pratica") ||
    norm.includes("respir")
  ) {
    return {
      empathyLead: "Perceber a ansiedade antes que ela tome conta já é um passo científico importante.",
      body: "Quando estamos sobrecarregados, nossa mente tende a divagar cerca de **47% do tempo** (Killingsworth & Gilbert, 2010), amplificando preocupações futuras (*Impact Bias* — Gilbert et al., 1998). Voltar ao corpo por 60 segundos reduz o ruído mental e devolve clareza.",
      citations: ["Killingsworth & Gilbert, 2010", "Gilbert et al., 1998"],
      learningCard: {
        concept: "Ancoragem Respiratória 4–6 + Rotulagem Emocional",
        duration: "60s",
        practice: "Faça 5 ciclos inspirando em 4s e expirando em 6s. Ao final, dê 1 nome exato à emoção principal e escolha 1 micro-ação de 2 minutos sob seu controle hoje.",
        evidence: "Killingsworth & Gilbert (2010, Science) — atenção plena ao presente correlaciona-se a maior bem-estar.",
      },
      ctas: skill.recommendedCtas,
      quickReplies: ["Como funciona o método WOOP?", "Resuma os 5 Módulos", "Explorar os 7 Eixos"],
      sourceNote: "Apoio educacional baseado em Psicologia Positiva; não substitui atendimento clínico.",
      skillBadge: skill.skillTitle,
      poweredByGemini: false,
    };
  }

  if (skill.appId === "bem-estar" || norm.includes("modulo") || norm.includes("yale") || norm.includes("woop") || norm.includes("rewirement")) {
    return {
      empathyLead: "Você está na trilha de Ciência do Bem-Estar Educacional — 5 módulos práticos.",
      body: "Inspirado nas pesquisas acadêmicas do curso mais concorrido da história de Yale (Santos, 2018), o programa supera a **Falácia de G.I. Joe** (Santos & Gendler, 2014): saber teoria não basta, por isso cada módulo ativa micro-hábitos (*Rewirements*) e o método **WOOP** (Oettingen, 2014).",
      citations: ["Santos, 2018", "Santos & Gendler, 2014", "Oettingen, 2014"],
      table: {
        caption: "Os 5 Módulos do Programa",
        headers: ["Módulo", "Foco científico"],
        rows: [
          ["1 · Armadilhas da Mente", "Miswanting e Falácia de G.I. Joe"],
          ["2 · Bug das Expectativas", "Adaptação hedônica e comparação social"],
          ["3 · 6 Rewirements", "Conexão, bondade, gratidão, flow, sono e tempo"],
          ["4–5 · Presença & WOOP", "Savoring, atenção plena e hábitos duradouros"],
        ],
      },
      ctas: skill.recommendedCtas,
      quickReplies: ["Me dê 1 prática de 60s agora", "Quais são as 8 dinâmicas?", "Comparar com Curso 7 Eixos"],
      sourceNote: "Iniciativa brasileira independente (sem afiliação ou endosso da Yale University).",
      skillBadge: skill.skillTitle,
      poweredByGemini: false,
    };
  }

  if (skill.appId === "curso-7-eixos" || norm.includes("eixo")) {
    return {
      empathyLead: `Estou acompanhando você em ${skill.pageLabel}.`,
      body: `O **Curso Ciência da Felicidade** organiza a formação integral em **7 Eixos** (5 módulos e **10 dinâmicas ativas** em 4 ciclos pedagógicos por módulo, totalizando 915 IFT/módulo). ${skill.focusSummary}`,
      citations: ["Seligman, 2011", "Cipriano et al., 2023", "Helliwell et al., WHR 2025"],
      table: {
        caption: "Mapa Oficial dos 7 Eixos",
        headers: ["Eixos", "Pilares científicos"],
        rows: [
          ["Eixos 1 e 2", "Florescimento (PERMA+V, SPIRE) + Sustentabilidade (ODS, 120 min natureza)"],
          ["Eixos 3 e 4", "Progresso Socioeconômico (+13% campo, Flow) + Educação Positiva (CASEL, VIA)"],
          ["Eixos 5 a 7", "Direito Constitucional + Bem-Estar no Trabalho (JD-R) + WHR 2025 (Caring & Sharing)"],
        ],
      },
      ctas: skill.recommendedCtas,
      quickReplies: skill.quickSuggestions.slice(0, 3),
      sourceNote: "Base curricular auditada · Curso Ciência da Felicidade (7 Eixos).",
      skillBadge: skill.skillTitle,
      poweredByGemini: false,
    };
  }

  if (
    skill.appId === "dashboard" ||
    skill.appId === "demo" ||
    norm.includes("dashboard") ||
    norm.includes("painel") ||
    norm.includes("demonstrac") ||
    norm.includes("demo")
  ) {
    return {
      empathyLead: `Estou acompanhando você em ${skill.pageLabel} — todo o ecossistema está conectado.`,
      body: "No **Minha Felicidade**, os 4 dashboards (Estudante, Docente, Gestor Escolar e Admin) se conectam diretamente aos **5 Módulos do Ciência do Bem-Estar Educacional**, ao **Curso 7 Eixos** e às **12+ ferramentas práticas**, com proteção de privacidade **LGPD Art. 14**.",
      citations: ["Seligman, 2011", "Schonert-Reichl et al., 2015"],
      table: {
        caption: "Mapa dos 4 Dashboards do Ecossistema",
        headers: ["Perfil", "Foco no painel"],
        rows: [
          ["Estudante (/inicio)", "5 Módulos, 7 Eixos, XP, Quiz e 12+ ferramentas"],
          ["Docente (/docente)", "Roteiros de 10 min + formação nos 7 Eixos"],
          ["Gestor (/escola)", "Indicadores agregados com LGPD Art. 14"],
          ["Admin (/admin)", "Licenças, escolas e métricas globais"],
        ],
      },
      ctas: skill.recommendedCtas,
      quickReplies: ["Resuma os 5 Módulos", "Como funcionam os planos?", "Falar com atendente humano"],
      sourceNote: "Atendimento humano disponível no WhatsApp +55 61 9 9564-8158 ou botão Enviar E-mail no topo.",
      skillBadge: skill.skillTitle,
      poweredByGemini: false,
    };
  }

  if (norm.includes("plano") || norm.includes("preco") || norm.includes("valor") || norm.includes("assinatura") || norm.includes("quanto custa")) {
    return {
      empathyLead: "Você pode começar gratuitamente sem cartão e evoluir no seu ritmo.",
      body: "Nossos planos dão acesso unificado ao **Ciência do Bem-Estar Educacional** e ao **Curso 7 Eixos**, além de licenciamento com descontos progressivos de até 75% para escolas e redes.",
      citations: ["Santos, 2018", "Seligman, 2011"],
      table: {
        caption: "Planos Transparentes Minha Felicidade",
        headers: ["Plano", "Investimento", "Inclui"],
        rows: [
          ["Gratuito", "R$ 0 (sem cartão)", "Módulo 1, Eixo 1, Teste PERMA+V e práticas"],
          ["Aluno Completo", "R$ 29/mês ou R$ 279/ano", "5 Módulos, 7 Eixos, 12+ ferramentas e AlegrIA"],
          ["Família & Mentoria", "R$ 49/mês", "Até 4 perfis + acompanhamento parental"],
          ["Escolas & Redes", "R$ 19 a R$ 7/aluno/mês", "Formação docente + painel LGPD Art. 14"],
        ],
      },
      ctas: [
        { label: "Ver Planos e Assinatura", to: "/subscription", variant: "primary", actionType: "route" },
        { label: "Começar Conta Gratuita", to: "/auth?redirect=/inicio", variant: "secondary", actionType: "route" },
      ],
      quickReplies: ["Quero proposta para escola", "Comparar os 2 programas", "Falar no WhatsApp humano"],
      showInlineLead: norm.includes("escola") || norm.includes("proposta") || norm.includes("orcamento"),
      sourceNote: "Dúvidas comerciais? Fale no WhatsApp +55 61 9 9564-8158 ou Enviar E-mail no topo.",
      skillBadge: skill.skillTitle,
      poweredByGemini: false,
    };
  }

  if (norm.includes("humano") || norm.includes("atendente") || norm.includes("whatsapp") || norm.includes("telefone") || norm.includes("suporte")) {
    return {
      empathyLead: "Você pode falar diretamente com um atendente humano agora mesmo.",
      body: "Use o botão verde **WhatsApp Humano (+55 61 9 9564-8158)** ou o botão **Enviar E-mail** (`contato@felicidadeparatodos.org`) fixados no topo desta janela para conversar com nossa equipe sobre planos, escolas ou dúvidas pessoais.",
      citations: [],
      ctas: [
        { label: "Abrir Portal para Escolas", to: "/escolas", variant: "primary", actionType: "route" },
        { label: "Ver Planos e Assinatura", to: "/subscription", variant: "outline", actionType: "route" },
      ],
      quickReplies: ["Ver planos e valores", "Comparar os 2 programas", "Me dê uma prática de 60s"],
      showInlineLead: true,
      sourceNote: "WhatsApp Humano: +55 61 9 9564-8158 · E-mail: contato@felicidadeparatodos.org",
      skillBadge: skill.skillTitle,
      poweredByGemini: false,
    };
  }

  return {
    empathyLead: `Olá! Estou no modo ${skill.skillTitle} pronta para orientar sua jornada.`,
    body: "No **Minha Felicidade**, você pode começar sem cartão explorando o **Ciência do Bem-Estar Educacional** (5 módulos práticos e 8 dinâmicas) ou o **Curso Ciência da Felicidade (7 Eixos)**, tudo fundamentado em Psicologia Positiva e neuroplasticidade (Seligman, 2011; Fredrickson, 2001).",
    citations: ["Seligman, 2011", "Fredrickson, 2001"],
    table: {
      caption: "Por onde começar em menos de 2 minutos",
      headers: ["Objetivo", "Melhor caminho agora"],
      rows: [
        ["Prática diária + 5 Módulos", "Ciência do Bem-Estar Educacional"],
        ["Formação completa passo a passo", "Curso Ciência da Felicidade (7 Eixos)"],
        ["Implantar em escola ou equipe", "Portal para Escolas (LGPD Art. 14)"],
      ],
    },
    ctas: skill.recommendedCtas,
    quickReplies: skill.quickSuggestions.slice(0, 3),
    showInlineLead: norm.includes("guia") || norm.includes("email") || norm.includes("e-mail"),
    sourceNote: "Base científica verificada · Instituto Felicidade para Todos.",
    skillBadge: skill.skillTitle,
    poweredByGemini: false,
  };
}
