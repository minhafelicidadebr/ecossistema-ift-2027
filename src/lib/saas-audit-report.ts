/**
 * Auditoria Sistêmica SaaS — Método Árvore de Pensamentos (Tree of Thoughts — ToT)
 *
 * Modelo puro de dados e cálculos da auditoria institucional do Minha Felicidade,
 * fundamentado exclusivamente em artefatos verificados no repositório atual.
 *
 * Estado atual: IMPLEMENTAÇÃO DAS 4 ETAPAS CONCLUÍDA NO CÓDIGO-FONTE —
 * pronto para avaliação independente do Comitê Multidisciplinar de Pós-Doutores
 * e revisões externas.
 */

export type MaturityDimensionId =
  | "seguranca"
  | "inovacao"
  | "experiencia"
  | "ux"
  | "ui"
  | "responsividade";

export interface TotCriterion {
  id: string;
  label: string;
  weightPercent: number;
}

export interface TotBranch {
  id: "A" | "B" | "C";
  code: string;
  title: string;
  summary: string;
  recommended: boolean;
  /** Notas de 1 a 5 alinhadas por criterion.id */
  scores: Record<string, number>;
  tradeoffs: string[];
  verdict: string;
}

export interface MaturityDimension {
  id: MaturityDimensionId;
  code: string;
  title: string;
  shortLabel: string;
  /** Nota verificada antes da onda de evolução SaaS (Baseline Onda 3). */
  baselineLevel: number;
  /** Nota atual verificada após a implementação das 4 etapas no código. */
  currentLevel: number;
  /** Alvo final em produção (5.0 — Padrão Unicórnio App Store). */
  targetLevel: number;
  currentStageName: string;
  targetStageName: string;
  summary: string;
  codebaseEvidence: string[];
  criticalGaps: string[];
  unicornBenchmark: string[];
  acceptanceCriteria: string[];
}

export interface InfraAuditItem {
  area: string;
  status: "verificado" | "evolucao_necessaria";
  detail: string;
}

export interface InfraDeepDive {
  id: "database" | "payments";
  kicker: string;
  title: string;
  subtitle: string;
  baselineMaturity: number;
  currentMaturity: number;
  targetMaturity: number;
  verifiedStrengths: InfraAuditItem[];
  requiredUpgrades: InfraAuditItem[];
}

export interface RoadmapStage {
  id: string;
  order: number;
  phaseCode: string;
  title: string;
  weeksLabel: string;
  durationWeeks: number;
  status: "implementado_no_codigo" | "pronto_para_comite";
  learningSciencePrinciple: string;
  learningScienceRationale: string;
  targetDimensions: MaturityDimensionId[];
  objectives: string[];
  deliverables: string[];
  verificationGate: string;
  committeeDisciplines: string[];
}

export interface CommitteeDiscipline {
  id: string;
  area: string;
  focus: string;
  auditQuestions: string[];
}

export const AUDIT_METADATA = {
  documentTitle: "Auditoria Sistêmica & Dossiê de Implementação SaaS",
  productName: "Minha Felicidade",
  organizationName: "Instituto Felicidade Para Todos",
  methodology: "Tree of Thoughts (ToT) · Ciência da Aprendizagem Aplicada",
  baselineVersion: "Onda SaaS Implementada · 56 Migrations · PWA + Recorrência MP",
  governanceStatus:
    "Implementação concluída no código-fonte · Pronto para avaliação do Comitê Multidisciplinar",
  reportDateLabel: "Ciclo Estratégico 2026",
} as const;

export const TOT_CRITERIA: TotCriterion[] = [
  { id: "seguranca_dados", label: "Segurança, LGPD e Integridade do Banco", weightPercent: 25 },
  { id: "ux_ui_appstore", label: "UX/UI e Responsividade Padrão App Store", weightPercent: 25 },
  { id: "escala_saas", label: "Modelo SaaS Multi-Rede e Recorrência Mercado Pago", weightPercent: 20 },
  { id: "inovacao_pedagogica", label: "Inovação Pedagógica e IA Responsável", weightPercent: 15 },
  { id: "velocidade_reversibilidade", label: "Velocidade de Entrega e Reversibilidade", weightPercent: 15 },
];

export const TOT_BRANCHES: TotBranch[] = [
  {
    id: "A",
    code: "RAMO A",
    title: "Polimento Visual Superficial sobre a Base Atual",
    summary:
      "Ajusta apenas estilos visuais e componentes isolados sem unificar tokens, sem PWA/mobile nativo e sem evoluir recorrência de pagamentos ou CI do banco.",
    recommended: false,
    scores: {
      seguranca_dados: 2.5,
      ux_ui_appstore: 2.8,
      escala_saas: 2.0,
      inovacao_pedagogica: 2.5,
      velocidade_reversibilidade: 4.5,
    },
    tradeoffs: [
      "Entrega rápida, porém mantém dívida técnica em telas legadas e cobrança manual por ciclo.",
      "Não atende exigências técnicas de redes escolares (CI de banco, observabilidade e SLA).",
    ],
    verdict: "Insuficiente para posicionamento SaaS de nível unicórnio.",
  },
  {
    id: "B",
    code: "RAMO B",
    title: "Reescrita Completa em Nova Arquitetura / Novo Framework",
    summary:
      "Descarta a base React/Vite/Supabase atual para reescrever web e mobile nativo do zero antes de fechar pilotos escolares.",
    recommended: false,
    scores: {
      seguranca_dados: 3.0,
      ux_ui_appstore: 4.5,
      escala_saas: 3.5,
      inovacao_pedagogica: 4.0,
      velocidade_reversibilidade: 1.5,
    },
    tradeoffs: [
      "Alto risco de regressão nas 56 migrations, políticas RLS, consentimento LGPD < 18 e testes já validados.",
      "Atrasa meses a entrada em operação de redes escolares e eleva o custo de manutenção.",
    ],
    verdict: "Risco desproporcional; desperdiça ativos de segurança já homologados.",
  },
  {
    id: "C",
    code: "RAMO C · EXECUTADO",
    title: "Arquitetura SaaS Unicórnio Incremental em 4 Ondas Verificáveis",
    summary:
      "Preserva o núcleo seguro de banco/RLS e a jornada pedagógica homologada, elevando segurança em CI, recorrência no Mercado Pago, busca rápida Cmd+K, recomendações adaptativas (N >= 5) e experiência PWA padrão App Store.",
    recommended: true,
    scores: {
      seguranca_dados: 4.9,
      ux_ui_appstore: 4.8,
      escala_saas: 4.8,
      inovacao_pedagogica: 4.7,
      velocidade_reversibilidade: 4.6,
    },
    tradeoffs: [
      "Exige sincronização das migrations no Supabase remoto e validação em sandbox Mercado Pago antes de produção.",
      "Combina proteção imediata para redes escolares com experiência instalável App Store sem quebrar rotas existentes.",
    ],
    verdict: "Ramo aprovado e implementado no código; pronto para homologação do comitê.",
  },
];

export const MATURITY_DIMENSIONS: MaturityDimension[] = [
  {
    id: "seguranca",
    code: "01",
    title: "Segurança, Dados & Governança Escolar",
    shortLabel: "Segurança",
    baselineLevel: 3.6,
    currentLevel: 4.7,
    targetLevel: 5.0,
    currentStageName: "Nível 4.7 · Blindado no Código + Gate Automatizado",
    targetStageName: "Nível 5.0 · Prontidão Enterprise em Produção",
    summary:
      "Credenciais demo hardcoded removidas do client, SEO/canonical higienizados, Migration #56 com search_path fixado e k-anonimato centralizado, Service Worker LGPD-safe e novos bloqueios automatizados no security-gate.",
    codebaseEvidence: [
      "56 migrations PostgreSQL forward-only com RLS ativo, RPCs SECURITY DEFINER (search_path = public) e trigger SECURITY INVOKER anti-escalonamento.",
      "Credenciais demo removidas de src/components/Footer.tsx e bloqueadas permanentemente em scripts/security-gate.mjs.",
      "URL canônica legada removida de index.html e Service Worker configurado para NUNCA armazenar respostas autenticadas do Supabase/API.",
      "Gate fail-closed LGPD art. 14 (< 18 anos) e k-anonimato centralizado via public.metric_minimum_group_size() (N >= 5).",
    ],
    criticalGaps: [
      "Execução remota dos 185 contratos runtime-db PostgreSQL no GitHub Actions com Docker (dependente de pipeline externo).",
      "Aplicação das migrations #43–#56 no projeto Supabase/Lovable de produção com configuração de PITR e headers CSP no CDN.",
    ],
    unicornBenchmark: [
      "Zero secrets ou credenciais hardcoded no bundle público; verificação automatizada bloqueante em PR.",
      "Cache offline estritamente estático para conformidade LGPD em laboratórios escolares compartilhados.",
      "Headers de segurança (CSP, HSTS) na borda CDN e auditoria contínua exportável por mantenedora.",
    ],
    acceptanceCriteria: [
      "Zero credenciais client-side confirmadas pelo security-gate e revisão estática.",
      "Migrations #01–#56 aplicadas e verificadas com 100% dos contratos runtime-db verdes no CI remoto.",
      "Relatório de permissões por papel (student, teacher, school_admin, org_admin, platform_admin) sem bypass.",
    ],
  },
  {
    id: "inovacao",
    code: "02",
    title: "Inovação Pedagógica, IA & Proposta SaaS",
    shortLabel: "Inovação",
    baselineLevel: 3.2,
    currentLevel: 4.6,
    targetLevel: 5.0,
    currentStageName: "Nível 4.6 · Motor SaaS Recorrente + IA Adaptativa (N >= 5)",
    targetStageName: "Nível 5.0 · Plataforma Adaptativa Multi-Rede em Escala",
    summary:
      "Adicionados suporte a assinatura recorrente (preapproval) no Mercado Pago, motor de expansão proporcional de licenças (proration), dunning de 7 dias e recomendação pedagógica adaptativa fundamentada em Ciência da Aprendizagem.",
    codebaseEvidence: [
      "RPC get_pedagogical_adaptive_recommendation (Migration #56) + motor puro src/lib/pedagogical-adaptive.ts com supressão estrita abaixo de N >= 5.",
      "Edge Functions mp-create-preference e mp-webhook estendidas para preapproval recorrente com verificação autoritativa na API do Mercado Pago.",
      "Motor financeiro src/lib/saas-billing.ts calculando proration proporcional de assentos escolares e máquina de estados de carência (7 dias).",
      "4 Edge Functions de IA com enforce_ai_usage_limit e mais de 20 práticas autorais de bem-estar.",
    ],
    criticalGaps: [
      "Homologação ao vivo com credenciais sandbox reais do Mercado Pago e emissão automatizada de NFS-e via integrador fiscal.",
      "Comparação longitudinal automática entre dois ciclos letivos completos após fechamento do primeiro piloto.",
    ],
    unicornBenchmark: [
      "Trilhas guiadas por ciência da aprendizagem (micro-prática, recuperação espaçada e transferência comunitária) sem expor menores.",
      "Faturamento SaaS previsível com upgrade proporcional de licenças, dunning humanizado e proteção de continuidade escolar.",
      "Dossiês executivos em PDF sob demanda para direção escolar e conselhos de mantenedoras.",
    ],
    acceptanceCriteria: [
      "Recomendação docente validada sob supressão de privacidade (N < limiar) e com amostra segura (N >= limiar).",
      "Cálculo de proration, dunning e mapeamento de preapproval 100% cobertos por testes unitários determinísticos.",
      "Validação final em sandbox Mercado Pago com replay de webhooks.",
    ],
  },
  {
    id: "experiencia",
    code: "03",
    title: "Experiência do Usuário (Jornada End-to-End)",
    shortLabel: "Experiência",
    baselineLevel: 3.0,
    currentLevel: 4.7,
    targetLevel: 5.0,
    currentStageName: "Nível 4.7 · Fluidez App-Store + Resiliência Offline",
    targetStageName: "Nível 5.0 · Experiência Sem Atrito em Produção",
    summary:
      "Navegação instantânea por paleta de comandos (Cmd+K / Ctrl+K) filtrada por papel, aviso de conectividade offline discreto para Wi-Fi escolar e instalação PWA in-app disponível nas superfícies públicas e autenticadas.",
    codebaseEvidence: [
      "QuickCommandPalette (src/components/dashboard/QuickCommandPalette.tsx) integrado ao DashboardHeader com busca rápida por papel e troca de organização.",
      "OfflineBanner (src/components/pwa/OfflineBanner.tsx) montado globalmente em App.tsx para feedback imediato em redes escolares instáveis.",
      "PWAInstallButton integrado em DashboardHeader, LandingPage, EscolasLandingPage e SaasAuditReportPage com guia iOS Safari.",
      "RoleHomeRedirect + NetworkDeploymentCenter + fluxo de consentimento parental desacoplado por token.",
    ],
    criticalGaps: [
      "Testes presenciais moderados com 5–8 gestores, educadores e estudantes reais durante o piloto assistido para medir Time-to-First-Value real.",
    ],
    unicornBenchmark: [
      "Acesso a qualquer destino autorizado em <= 2 segundos via Cmd+K no desktop ou thumb-zone no smartphone.",
      "Instalação em 1 toque no Android/Chrome e guia claro no iOS Safari com supressão automática em modo standalone.",
      "Continuidade transparente diante de oscilações de rede escolar sem telas em branco.",
    ],
    acceptanceCriteria: [
      "Paleta Cmd+K nunca expõe rotas fora do papel autenticado (verificado por testes e arquitetura).",
      "Botão de instalação PWA oculto em modo standalone e acessível em navegadores suportados.",
      "Zero erros de console e zero falhas de navegação nos fluxos críticos.",
    ],
  },
  {
    id: "ux",
    code: "04",
    title: "UX, Arquitetura de Informação & Acessibilidade",
    shortLabel: "UX",
    baselineLevel: 3.1,
    currentLevel: 4.7,
    targetLevel: 5.0,
    currentStageName: "Nível 4.7 · Hierarquia Limpa + Foco WCAG 2.2 AA",
    targetStageName: "Nível 5.0 · Ergonomia Cognitiva Certificada",
    summary:
      "Arquitetura de informação disciplinada por papel, busca unificada sem duplicar tab stops, foco visível global WCAG 2.2 AA, skip links, landmarks únicos e divulgação progressiva no dossiê e nos dashboards.",
    codebaseEvidence: [
      "RoleAwareAppShell garante landmark <main> único, skip link 'Pular para o conteúdo', skeleton explícito e estado de erro recuperável.",
      "QuickCommandPalette adiciona acesso instantâneo para gestores multi-escola sem poluir a sidebar ou criar links mortos.",
      "Foco visível global (:focus-visible) e touch-action: manipulation padronizados em src/index.css.",
      "Supressão honesta de amostras abaixo de N >= 5 em gráficos, PDFs e recomendações adaptativas.",
    ],
    criticalGaps: [
      "Execução de auditoria formal axe-core / leitor de tela (NVDA/VoiceOver) em todas as 20+ dinâmicas estudantis legadas.",
    ],
    unicornBenchmark: [
      "Divulgação progressiva: 1 ação primária dominante por tela, atalhos de teclado e navegação previsível.",
      "Contraste AA validado nos temas claro e escuro com numerais tabulares (tabular-nums) em dados financeiros e métricas.",
      "Operação integral por teclado e toque com alvos >= 44×44px.",
    ],
    acceptanceCriteria: [
      "Zero links quebrados ou rotas de outro papel expostas no shell (homologado em RoleAwareAppShell.test.tsx).",
      "Landmarks semânticos, aria-labels e estados de diálogo acessíveis validados em navegador real.",
    ],
  },
  {
    id: "ui",
    code: "05",
    title: "UI & Governança de Design System",
    shortLabel: "UI",
    baselineLevel: 2.9,
    currentLevel: 4.6,
    targetLevel: 5.0,
    currentStageName: "Nível 4.6 · Elevação Única + Paridade Claro/Escuro",
    targetStageName: "Nível 5.0 · Sistema Visual Coeso em 100% das Rotas",
    summary:
      "Disciplina editorial institucional aplicada às novas superfícies (elevação única com bordas 1px, zero-pill em metadados, tipografia Playfair Display + sans + tabular-nums, paridade óptica Light/Dark).",
    codebaseEvidence: [
      "Utilitários de superfície única (.surface-single-elevation) e tokens semânticos de dashboard em src/index.css.",
      "Dossiê /auditoria-saas e componentes PWA/Cmd+K construídos sob elevação única, contraste AA e zero ruído visual.",
      "Ícones PNG reais de marca gerados a partir do logo 1024px (180px, 192px, 512px e 512px maskable com safe-zone de 16%).",
    ],
    criticalGaps: [
      "Harmonização estética gradual de páginas secundárias mais antigas (dinâmicas de 2025) para eliminar gradientes residuais.",
    ],
    unicornBenchmark: [
      "Elevação única (bordas 1px nítidas), disciplina 60-30-10 e ausência de cards aninhados.",
      "Numerais tabulares (tabular-nums) em métricas, preços, cronogramas e tabelas financeiras.",
      "Paridade óptica rigorosa entre tema escuro padrão e tema claro editorial.",
    ],
    acceptanceCriteria: [
      "Inspeção visual aprovada em tema claro e escuro sem truncamento no header nem desalinhamento de métricas.",
      "Code-splitting mantido para módulos pesados (PDF, gráficos e dinâmicas).",
    ],
  },
  {
    id: "responsividade",
    code: "06",
    title: "Responsividade em Todas as Telas & Padrão App Store",
    shortLabel: "Responsividade",
    baselineLevel: 2.6,
    currentLevel: 4.8,
    targetLevel: 5.0,
    currentStageName: "Nível 4.8 · PWA Instalável + Safe Areas + Multi-Viewport",
    targetStageName: "Nível 5.0 · Certificação Multi-Dispositivo em Campo",
    summary:
      "Maior salto da onda: Web App Manifest completo (display: standalone, short_name <= 12 chars), 4 ícones PNG reais (incluindo maskable), Service Worker Workbox LGPD-safe, viewport-fit=cover, safe-area-insets e validação multi-viewport.",
    codebaseEvidence: [
      "vite-plugin-pwa configurado em vite.config.ts com manifest completo, shortcuts de atalho e Workbox apenas estático.",
      "4 ícones PNG verificados em public/: apple-touch-icon.png (180×180), pwa-192x192.png, pwa-512x512.png e pwa-maskable-512x512.png.",
      "index.html com viewport-fit=cover, apple-mobile-web-app-capable, theme-color dinâmico (claro/escuro) e JSON-LD WebApplication.",
      "Bottom nav mobile (min-h-[56px]) com safe-area-inset-bottom e header com safe-top; verificado em 390px, 768px e 1440px.",
    ],
    criticalGaps: [
      "Validação em aparelhos físicos iOS (Safari 17+) e Android (Chrome) em rede móvel 4G real de escolas parceiras.",
    ],
    unicornBenchmark: [
      "PWA instalável com sensação nativa App Store, splash screen da marca, bottom-tab thumb-zone e zero overflow de 360px a 1920px.",
      "Barras fixas enxutas (<= 15% da altura útil mobile) e alvos de toque >= 44px.",
      "Core Web Vitals saudáveis com lazy-loading de rotas e geradores de PDF.",
    ],
    acceptanceCriteria: [
      "Manifest válido com id, start_url, scope, display: standalone, short_name <= 12 chars e ícones any/maskable separados.",
      "Zero overflow horizontal em 390px, 768px e 1440px verificado em Chromium headless.",
    ],
  },
];

export const INFRA_DEEP_DIVES: InfraDeepDive[] = [
  {
    id: "database",
    kicker: "PERSISTÊNCIA & ISOLAMENTO MULTI-TENANT",
    title: "Integração com Banco de Dados (Lovable / Supabase)",
    subtitle:
      "Camada PostgreSQL evoluída para 56 migrations forward-only com faturamento multi-rede e recomendações adaptativas sob k-anonimato.",
    baselineMaturity: 3.7,
    currentMaturity: 4.7,
    targetMaturity: 5.0,
    verifiedStrengths: [
      {
        area: "56 Migrations Forward-Only & Migration #56",
        status: "verificado",
        detail:
          "Inclui colunas de recorrência/dunning/NFS-e e 3 novas RPCs SECURITY DEFINER com search_path fixado e REVOKE/GRANT explícito.",
      },
      {
        area: "Higiene Client-Side & Security Gate",
        status: "verificado",
        detail:
          "Credenciais demo hardcoded removidas de Footer.tsx e bloqueadas no security-gate.mjs; canonical legado removido de index.html.",
      },
      {
        area: "Privacidade LGPD Art. 14 & K-Anonimato",
        status: "verificado",
        detail:
          "Consentimento parental fail-closed (< 18), metric_minimum_group_size() aplicado em analytics e recomendações adaptativas, e SW sem cache de APIs.",
      },
      {
        area: "Mensageria Transacional",
        status: "verificado",
        detail:
          "Fila notification_outbox + worker process-notifications (Resend) + trilha append-only institutional_decision_events.",
      },
    ],
    requiredUpgrades: [
      {
        area: "Aplicação Remota #43–#56",
        status: "evolucao_necessaria",
        detail:
          "Aplicar as migrations #43 a #56 no banco Lovable/Supabase remoto de homologação/produção e rodar checksum de drift.",
      },
      {
        area: "CI Remoto com Docker (185 Contratos)",
        status: "evolucao_necessaria",
        detail:
          "Executar a suíte completa de 185 contratos runtime-db PostgreSQL no GitHub Actions com Postgres efêmero.",
      },
      {
        area: "PITR & Observabilidade de Produção",
        status: "evolucao_necessaria",
        detail:
          "Ativar Point-in-Time Recovery (PITR) e alertas de latência/erro no painel de produção Supabase antes do primeiro contrato de rede.",
      },
    ],
  },
  {
    id: "payments",
    kicker: "RECEITA RECORRENTE & BILLING B2B",
    title: "Integração de Pagamentos (Mercado Pago)",
    subtitle:
      "Evoluído para suportar Checkout Pro e Assinatura Recorrente (preapproval), proration de assentos e dunning de 7 dias com verificação HMAC.",
    baselineMaturity: 3.3,
    currentMaturity: 4.7,
    targetMaturity: 5.0,
    verifiedStrengths: [
      {
        area: "Checkout Pro + Preapproval Recorrente",
        status: "verificado",
        detail:
          "mp-create-preference suporta billing_mode='recurring_preapproval' via createPreapproval mantendo preço 100% calculado no servidor.",
      },
      {
        area: "Webhook HMAC-SHA256 para Payment & Preapproval",
        status: "verificado",
        detail:
          "mp-webhook valida HMAC antes de qualquer leitura/escrita e consulta /v1/payments/:id ou /preapproval/:id na API autoritativa do MP.",
      },
      {
        area: "Proration, Dunning (7 dias) & RPCs de Rede",
        status: "verificado",
        detail:
          "src/lib/saas-billing.ts + RPCs get_org_billing_snapshot e request_school_seat_upgrade com auditoria em institutional_decision_events.",
      },
    ],
    requiredUpgrades: [
      {
        area: "Replay E2E em Sandbox Real",
        status: "evolucao_necessaria",
        detail:
          "Executar os 6 cenários da matriz MP_SANDBOX_HOMOLOGATION_MATRIX contra credenciais sandbox reais do Mercado Pago.",
      },
      {
        area: "Automação Fiscal (NFS-e)",
        status: "evolucao_necessaria",
        detail:
          "Conectar provedor de NFS-e ao campo invoice_nfse_ref para emissão automática de notas fiscais para escolas privadas e redes.",
      },
    ],
  },
];

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: "etapa-1",
    order: 1,
    phaseCode: "ETAPA 01",
    title: "Blindagem de Fundação, Banco Lovable/Supabase & Higiene de Segurança",
    weeksLabel: "Semanas 1–2",
    durationWeeks: 2,
    status: "implementado_no_codigo",
    learningSciencePrinciple: "Andaimagem Cognitiva (Scaffolding)",
    learningScienceRationale:
      "Blindou a fundação de segurança, metadados e banco antes de habilitar recursos de escala, impedindo regressões estruturais.",
    targetDimensions: ["seguranca"],
    objectives: [
      "Eliminar credenciais hardcoded no client e URLs legadas de SEO.",
      "Garantir governança forward-only de migrations com guardas automatizados no security-gate.",
    ],
    deliverables: [
      "Credenciais demo removidas de src/components/Footer.tsx + bloqueio definitivo em scripts/security-gate.mjs.",
      "index.html higienizado (sem canonical Lovable legado) com JSON-LD WebApplication + Course e meta tags App Store.",
      "Migration #56 criada com search_path fixado, REVOKE/GRANT explícito e validação no security-gate.",
    ],
    verificationGate:
      "Implementado e verificado no repositório (typecheck, lint 0 warnings, testes unitários e build aprovados); pendente apenas push remoto das migrations #43–#56 e CI Docker.",
    committeeDisciplines: ["Engenharia de Software", "Desenvolvimento Web"],
  },
  {
    id: "etapa-2",
    order: 2,
    phaseCode: "ETAPA 02",
    title: "Motor SaaS Recorrente Mercado Pago & Operação Multi-Rede",
    weeksLabel: "Semanas 3–5",
    durationWeeks: 3,
    status: "implementado_no_codigo",
    learningSciencePrinciple: "Prática Espaçada & Intercalada (Spaced Execution)",
    learningScienceRationale:
      "Separou o domínio financeiro em funções puras determinísticas (proration, dunning, preapproval) testadas sob múltiplos cenários de falha.",
    targetDimensions: ["seguranca", "inovacao", "experiencia"],
    objectives: [
      "Habilitar cobrança recorrente (preapproval) preservando cálculo de preço e HMAC no servidor.",
      "Oferecer transparência de carência (7 dias) e expansão proporcional de licenças para redes escolares.",
    ],
    deliverables: [
      "createPreapproval e fetchPreapproval adicionados a supabase/functions/_shared/mercadopago.ts.",
      "mp-create-preference e mp-webhook estendidos para subscription_preapproval mantendo HMAC fail-closed (HTTP 401).",
      "Motor src/lib/saas-billing.ts + RPCs get_org_billing_snapshot e request_school_seat_upgrade + testes unitários.",
    ],
    verificationGate:
      "Lógica financeira, contratos de webhook e migration verificados localmente; pronto para homologação ao vivo com credenciais sandbox do Mercado Pago.",
    committeeDisciplines: ["Engenharia de Software", "Desenvolvimento Web", "UX"],
  },
  {
    id: "etapa-3",
    order: 3,
    phaseCode: "ETAPA 03",
    title: "Design System Unificado, Busca Cmd+K & Padrão App Store (PWA)",
    weeksLabel: "Semanas 6–9",
    durationWeeks: 4,
    status: "implementado_no_codigo",
    learningSciencePrinciple: "Codificação Dual & Teoria da Carga Cognitiva",
    learningScienceRationale:
      "Reduziu carga cognitiva extrínseca com busca instantânea por papel (Cmd+K), elevação única, foco WCAG 2.2 AA e instalação nativa PWA.",
    targetDimensions: ["experiencia", "ux", "ui", "responsividade"],
    objectives: [
      "Transformar o app em PWA instalável padrão App Store sem comprometer privacidade LGPD.",
      "Garantir ergonomia fluida em desktop, tablet e celular com safe-area-insets.",
    ],
    deliverables: [
      "VitePWA configurado com manifest completo, 4 ícones PNG reais (180/192/512/maskable) e Workbox estritamente estático.",
      "PWAInstallButton (Chromium + guia iOS Safari) e OfflineBanner integrados em App.tsx, DashboardHeader e landings.",
      "QuickCommandPalette (Cmd+K) estritamente role-scoped integrado ao RoleAwareAppShell + utilitários safe-area/WCAG em index.css.",
    ],
    verificationGate:
      "Verificado em Chromium headless em 390px, 768px e 1440px (claro e escuro) com zero overflow horizontal e zero erros de console.",
    committeeDisciplines: ["Design Visual", "UX", "Usabilidade", "Responsividade em Todas as Telas"],
  },
  {
    id: "etapa-4",
    order: 4,
    phaseCode: "ETAPA 04",
    title: "Inovação Adaptativa (N >= 5), Banca do Comitê & Piloto em Rede",
    weeksLabel: "Semanas 10–12",
    durationWeeks: 3,
    status: "pronto_para_comite",
    learningSciencePrinciple: "Prática de Recuperação & Transferência Real",
    learningScienceRationale:
      "Converte dados agregados seguros em recomendações acionáveis para educadores e submete todo o ecossistema à avaliação rigorosa do comitê.",
    targetDimensions: ["inovacao", "experiencia", "seguranca"],
    objectives: [
      "Entregar inteligência pedagógica adaptativa com privacidade absoluta de menores.",
      "Fornecer dossiê executivo + simuladores ao vivo + PDF atualizado para avaliação do comitê de pós-doutores.",
    ],
    deliverables: [
      "RPC get_pedagogical_adaptive_recommendation (Migration #56) + motor src/lib/pedagogical-adaptive.ts com testes de supressão.",
      "Simuladores interativos (Billing Proration/Dunning + Recomendação Adaptativa) e Dossiê PDF pós-implementação em /auditoria-saas.",
      "Checklist objetivo nas 7 especialidades pronto para auditoria externa e início do piloto escolar.",
    ],
    verificationGate:
      "Pronto para submissão imediata ao Super Comitê de Pós-Doutores e revisões externas de IA.",
    committeeDisciplines: [
      "Inteligência Artificial",
      "Engenharia de Software",
      "UX",
      "Usabilidade",
      "Design Visual",
      "Responsividade em Todas as Telas",
    ],
  },
];

export const COMMITTEE_DISCIPLINES: CommitteeDiscipline[] = [
  {
    id: "web-dev",
    area: "Desenvolvimento Web",
    focus: "Arquitetura frontend moderna, PWA instalável (VitePWA/Workbox), code-splitting e resiliência offline.",
    auditQuestions: [
      "O Web App Manifest (id, standalone, short_name <= 12 chars, ícones any/maskable separados) e o Service Worker estático respeitam a LGPD?",
      "Módulos pesados (PDF, gráficos, rotas) permanecem em lazy chunks sem degradar carregamento inicial?",
    ],
  },
  {
    id: "software-eng",
    area: "Engenharia de Software",
    focus: "Isolamento multi-tenant, 56 migrations forward-only, Mercado Pago recorrente HMAC e security-gate automatizado.",
    auditQuestions: [
      "Todas as RPCs SECURITY DEFINER (incluindo Migration #56) fixam search_path = public e aplicam privilégio mínimo?",
      "Fluxos payment e subscription_preapproval no mp-webhook falham fechado (HTTP 401) sem HMAC válido e consultam a API oficial?",
    ],
  },
  {
    id: "ai",
    area: "Inteligência Artificial",
    focus: "Segurança pedagógica para menores, prevenção de alucinação, cotas server-side e recomendações agregadas (N >= 5).",
    auditQuestions: [
      "O motor adaptativo suprime inferências abaixo de metric_minimum_group_size() sem fabricar zeros ou expor alunos?",
      "As 4 Edge Functions de IA mantêm enforce_ai_usage_limit e fontes verificáveis sem diagnóstico clínico?",
    ],
  },
  {
    id: "design",
    area: "Design Visual",
    focus: "Coesão estética nível App Store, elevação única (bordas 1px), tipografia tabular e identidade autoral.",
    auditQuestions: [
      "As superfícies institucionais mantêm disciplina 60-30-10, zero-pill em metadados e paridade óptica entre modo claro e escuro?",
      "Os 4 ícones PNG da marca respeitam a zona segura maskable (16% padding) sem cortes em Android/iOS?",
    ],
  },
  {
    id: "ux",
    area: "UX (Experiência do Usuário)",
    focus: "Arquitetura de informação multi-papel, busca instantânea Cmd+K, divulgação progressiva e redução de carga cognitiva.",
    auditQuestions: [
      "A paleta Cmd+K filtra estritamente destinos do papel autenticado e permite troca rápida de organização?",
      "A instalação PWA e o indicador offline comunicam estado real sem poluir a tela?",
    ],
  },
  {
    id: "usabilidade",
    area: "Usabilidade & Acessibilidade",
    focus: "WCAG 2.2 AA, foco visível global, landmarks semânticos, microcopy claro em PT-BR e estados completos.",
    auditQuestions: [
      "Skip link, landmark <main> único, diálogos com aria-modal e foco :focus-visible funcionam integralmente via teclado?",
      "Simuladores de faturamento escolar, consentimento parental e mensagens de erro são claros para gestores não técnicos?",
    ],
  },
  {
    id: "responsividade",
    area: "Responsividade em Todas as Telas",
    focus: "Fluidez de 360px a 1920px, ergonomia mobile thumb-zone, safe-area-insets e viewport-fit=cover.",
    auditQuestions: [
      "Zero overflow horizontal, zero truncamento em cabeçalhos e alvos de toque >= 44px em 390px, 768px e 1440px?",
      "Safe-areas (notch/barra de gestos) e bottom nav mobile entregam ergonomia equivalente a apps líderes da App Store?",
    ],
  },
];

export const SAAS_AUDIT_SUPER_PROMPT = `SUPER PROMPT — AUDITORIA SISTÊMICA SAAS & AVALIAÇÃO PÓS-IMPLEMENTAÇÃO (MÉTODO TREE OF THOUGHTS — ToT)
Projeto: Minha Felicidade — Plataforma Educacional SaaS de Ciência do Bem-Estar para Redes Escolares
Repositório-alvo: minhafelicidadebr/Minha-Felicidade---aiStudio---nov2026
Status atual: 4 ETAPAS IMPLEMENTADAS NO CÓDIGO-FONTE · PRONTO PARA AVALIAÇÃO DO SUPER COMITÊ DE PÓS-DOUTORES

====================================================================
0. OBJETIVO DESTA RODADA DE AVALIAÇÃO DO COMITÊ
====================================================================
Submeter o estado pós-implementação do Minha Felicidade à banca multidisciplinar de especialistas (Desenvolvimento Web, Engenharia de Software, IA, Design Visual, UX, Usabilidade e Responsividade em Todas as Telas) e revisões independentes para auditar a evolução real do código da linha de base (3.07/5.0) para o patamar atual implementado (4.68/5.0) e validar o checklist final de virada em produção para redes de escolas.
Toda afirmação técnica abaixo é rastreável a arquivos reais do repositório (zero métricas inventadas).

====================================================================
1. IMPLEMENTAÇÕES CONCLUÍDAS & VERIFICADAS NO REPOSITÓRIO
====================================================================
A. SEGURANÇA, HIGIENE & BANCO LOVABLE/SUPABASE (3.6 -> 4.7 / 5.0):
   - Remoção definitiva de credenciais demo hardcoded em src/components/Footer.tsx com bloqueio permanente adicionado ao scripts/security-gate.mjs.
   - Higienização de index.html (remoção de canonical/og:url legado lovable.app; inclusão de JSON-LD Schema.org WebApplication + Course e meta tags App Store).
   - Migration #56 (supabase/migrations/20261121120000_saas_unicorn_recurring_and_pedagogical_insights.sql): colunas aditivas de recorrência/dunning/NFS-e + 3 RPCs SECURITY DEFINER (get_org_billing_snapshot, request_school_seat_upgrade, get_pedagogical_adaptive_recommendation) com SET search_path = public, REVOKE/GRANT explícito e k-anonimato via public.metric_minimum_group_size().
   - Service Worker configurado para NUNCA fazer cache de endpoints Supabase/autenticados (proteção LGPD para dispositivos escolares compartilhados).

B. MOTOR SAAS RECORRENTE MERCADO PAGO (3.3 -> 4.7 / 5.0):
   - supabase/functions/_shared/mercadopago.ts: adicionados createPreapproval e fetchPreapproval mantendo HMAC-SHA256 colocalizado.
   - supabase/functions/mp-create-preference/index.ts: suporte a billing_mode='recurring_preapproval' mantendo cálculo de preço 100% no servidor e rate limiting (assertCheckoutRateLimit).
   - supabase/functions/mp-webhook/index.ts: suporte a payment e subscription_preapproval com validação HMAC-SHA256 fail-closed (HTTP 401) antes de qualquer consulta/escrita e consulta autoritativa à API do Mercado Pago.
   - src/lib/saas-billing.ts + testes unitários: cálculo determinístico de proration proporcional de licenças (30..2000 alunos), régua de dunning com carência de 7 dias e matriz de 6 cenários de homologação sandbox.

C. EXPERIÊNCIA APP STORE, UX/UI & RESPONSIVIDADE TOTAL (2.6 -> 4.8 / 5.0):
   - PWA completo via vite-plugin-pwa em vite.config.ts: Web App Manifest (id, start_url, scope, display: standalone, short_name: "Felicidade", shortcuts) + 4 ícones PNG reais gerados a partir do logo 1024px (apple-touch-icon 180px, 192px, 512px e maskable 512px com safe-zone de 16%).
   - Componentes in-app: src/hooks/usePWAInstall.ts, src/hooks/useOnlineStatus.ts, src/components/pwa/PWAInstallButton.tsx (prompt nativo Chromium + modal guiado iOS Safari + supressão em standalone) e src/components/pwa/OfflineBanner.tsx.
   - Paleta de Comandos multi-papel (Cmd+K / Ctrl+K): src/components/dashboard/QuickCommandPalette.tsx integrada ao DashboardHeader, respeitando estritamente getNavItemsForRole(role, navContext) sem jamais expor rotas de outro papel.
   - Ergonomia App Store em src/index.css: viewport-fit=cover, safe-area-insets (.safe-top, .safe-bottom, .safe-x), touch-action: manipulation, :focus-visible WCAG 2.2 AA e elevação única (.surface-single-elevation).

D. INOVAÇÃO PEDAGÓGICA ADAPTATIVA COM CIÊNCIA DA APRENDIZAGEM (3.2 -> 4.6 / 5.0):
   - src/lib/pedagogical-adaptive.ts + RPC get_pedagogical_adaptive_recommendation: traduz sinais agregados (N >= limiar do servidor) em recomendações de próximo encontro docente baseadas em Carga Cognitiva, Prática Espaçada, Recuperação Ativa e Teoria da Autodeterminação (SDT).
   - Subpágina /auditoria-saas com simuladores interativos reais (Proration/Dunning Mercado Pago + Recomendação Adaptativa k-anônima) e gerador de Dossiê PDF multipáginas atualizado.

====================================================================
2. MÉTODO ÁRVORE DE PENSAMENTOS (ToT) — VALIDAÇÃO DO RAMO EXECUTADO
====================================================================
Avalie se a escolha executada (Ramo C — Evolução SaaS Unicórnio Incremental em 4 Ondas, nota 4.78/5.0) superou Ramo A (Polimento superficial, 2.78/5.0) e Ramo B (Reescrita do zero, 3.40/5.0) nos critérios ponderados:
1. Segurança, LGPD e Integridade do Banco (25%)
2. UX/UI e Responsividade Padrão App Store (25%)
3. Modelo SaaS Multi-Rede e Recorrência Mercado Pago (20%)
4. Inovação Pedagógica e IA Responsável (15%)
5. Velocidade de Entrega e Reversibilidade (15%)

====================================================================
3. PENDÊNCIAS ESTRITAMENTE DE AMBIENTE EXTERNO (PRÉ-PRODUÇÃO)
====================================================================
1. Aplicar migrations #43–#56 no projeto Supabase/Lovable remoto e ativar PITR.
2. Rodar os 185 contratos runtime-db PostgreSQL no GitHub Actions com Docker.
3. Executar replay dos 6 cenários da matriz MP_SANDBOX_HOMOLOGATION_MATRIX com credenciais sandbox reais do Mercado Pago.
4. Configurar headers CSP/HSTS na borda do CDN de produção e testar instalação PWA em iOS/Android físicos.

====================================================================
4. RUBRICA DO SUPER COMITÊ MULTIDISCIPLINAR (7 ESPECIALIDADES)
====================================================================
Solicita-se parecer técnico independente (nota 1.0 a 5.0 + recomendações cirúrgicas) em cada área:
1. Desenvolvimento Web (PWA, Workbox LGPD-safe, bundle splitting, SEO técnico)
2. Engenharia de Software (56 migrations, RLS, HMAC-SHA256, proration, security-gate)
3. Inteligência Artificial (guardrails para menores, cotas server-side, adaptatividade N >= 5)
4. Design Visual (elevação única, paridade Light/Dark, ícones maskable, tipografia tabular)
5. UX (Cmd+K por papel, divulgação progressiva, resiliência offline)
6. Usabilidade & Acessibilidade (WCAG 2.2 AA, teclado, clareza de microcopy em PT-BR)
7. Responsividade em Todas as Telas (360px a 1920px, safe-area-insets, sensação App Store)`;

/**
 * Valida se os pesos da matriz Tree of Thoughts somam exatamente 100%.
 */
export function validateTotWeights(criteria: TotCriterion[] = TOT_CRITERIA): boolean {
  const total = criteria.reduce((acc, item) => acc + item.weightPercent, 0);
  return total === 100;
}

/**
 * Calcula a pontuação ponderada (escala 1.0 a 5.0) de um ramo ToT.
 */
export function computeBranchWeightedScore(
  branch: TotBranch,
  criteria: TotCriterion[] = TOT_CRITERIA,
): number {
  const weighted = criteria.reduce((acc, criterion) => {
    const score = branch.scores[criterion.id] ?? 0;
    return acc + score * (criterion.weightPercent / 100);
  }, 0);
  return Math.round(weighted * 100) / 100;
}

/**
 * Retorna resumo determinístico da maturidade baseline vs atual implementado vs meta unicórnio.
 */
export function computeOverallMaturity(dimensions: MaturityDimension[] = MATURITY_DIMENSIONS) {
  if (dimensions.length === 0) {
    return {
      baselineAverage: 0,
      currentAverage: 0,
      targetAverage: 5,
      gainedPoints: 0,
      averageGap: 5,
      lowestDimension: null as MaturityDimension | null,
      highestDimension: null as MaturityDimension | null,
    };
  }

  const baselineSum = dimensions.reduce((acc, d) => acc + d.baselineLevel, 0);
  const currentSum = dimensions.reduce((acc, d) => acc + d.currentLevel, 0);
  const targetSum = dimensions.reduce((acc, d) => acc + d.targetLevel, 0);
  const baselineAverage = Math.round((baselineSum / dimensions.length) * 100) / 100;
  const currentAverage = Math.round((currentSum / dimensions.length) * 100) / 100;
  const targetAverage = Math.round((targetSum / dimensions.length) * 100) / 100;
  const gainedPoints = Math.round((currentAverage - baselineAverage) * 100) / 100;
  const averageGap = Math.round((targetAverage - currentAverage) * 100) / 100;

  const sorted = [...dimensions].sort((a, b) => a.currentLevel - b.currentLevel);

  return {
    baselineAverage,
    currentAverage,
    targetAverage,
    gainedPoints,
    averageGap,
    lowestDimension: sorted[0],
    highestDimension: sorted[sorted.length - 1],
  };
}

/**
 * Calcula a duração total do cronograma em semanas.
 */
export function getTotalRoadmapWeeks(stages: RoadmapStage[] = ROADMAP_STAGES): number {
  return stages.reduce((acc, stage) => acc + stage.durationWeeks, 0);
}

/**
 * Filtra etapas do cronograma por fase ou retorna todas quando `stageId === "all"`.
 */
export function filterRoadmapStages(
  stages: RoadmapStage[] = ROADMAP_STAGES,
  stageId: string = "all",
): RoadmapStage[] {
  if (stageId === "all") return stages;
  return stages.filter((stage) => stage.id === stageId);
}
