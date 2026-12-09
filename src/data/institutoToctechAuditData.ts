export interface AuditMetric {
  value: string;
  label: string;
  source: string;
}

export interface SiteAreaAudit {
  id: string;
  code: string;
  area: string;
  category: "arquitetura" | "portfolio" | "segmentos" | "comercial" | "plataforma" | "governanca";
  routesAndWindows: string[];
  summary: string;
  verifiedStrengths: string[];
  auditFindings: string[];
  maturityLabel: "Sólido" | "Em Consolidação" | "Oportunidade Crítica";
}

export interface PillarSolutionItem {
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
}

export interface InstitutionalPillar {
  id: "mensurar" | "educar" | "transformar" | "evoluir";
  number: string;
  title: string;
  subtitle: string;
  description: string;
  solutions: PillarSolutionItem[];
}

export interface ScientificLens {
  quarter: string;
  code: string;
  title: string;
  role: string;
  regulatoryLink: string;
}

export interface DriverDimension {
  letter: string;
  english: string;
  portuguese: string;
  summary: string;
}

export interface RegulatoryPillar {
  code: string;
  title: string;
  subtitle: string;
  odsEsg: string;
  mechanism: string;
}

export interface ToctechNode {
  id: string;
  level: 0 | 1 | 2 | 3;
  layerCode: string;
  layerName: "Raiz Institucional" | "Tronco TOGAF (4 Domínios)" | "Galhos TOC (Teoria das Restrições)" | "Frutos TECH (Plataforma Unificada)";
  title: string;
  subtitle: string;
  evidenceFromSite: string;
  strategicInsight: string;
  keyElements: string[];
  nextAction: string;
}

export interface TocFocusingStep {
  step: string;
  principle: string;
  applicationToFpt: string;
}

export interface ConvergenceRow {
  area: string;
  currentOfficialSite: string;
  existingAppAsset: string;
  unifiedOfficialLine: string;
}

export const INSTITUTO_AUDIT_META = {
  documentTitle: "Estudo Sistêmico & Auditoria Institucional — Instituto Felicidade para Todos",
  documentSubtitle: "Mapeamento integral de felicidadeparatodos.com.br pelo Modelo de Árvore de Conhecimento TOCTECH (TOGAF · TOC · Tech)",
  auditedUrl: "https://felicidadeparatodos.com.br/",
  companionDomain: "https://www.vitalos.com.br",
  instituteName: "Instituto Felicidade para Todos (FPT)",
  mission:
    "Organização de impacto social com a missão de ativar e animar ecossistemas sustentáveis de felicidade humana, socioambiental e organizacional.",
  headquarters:
    "Impact HUB Brasília — SGAN 601, Lote H, Edifício Íon, Ala Amarela, Asa Norte, Brasília/DF · CEP 70830-010",
  phone: "+55 (61) 3550-8779",
  instagram: "@felicidadeparatodosbr",
  auditScopeSummary:
    "Análise forense da aplicação publicada em produção (SPA React de 1,70 MB), cobrindo 12 rotas públicas e autenticadas, 11 seções da página inicial, 12 soluções distribuídas em 4 pilares, 8 segmentos de mercado, 3 planos comerciais, 7 abas do painel interno, 4 endpoints documentados de API e 7 janelas/overlays globais.",
  methodologyNote:
    "O modelo TOCTECH adotado neste estudo integra três lentes complementares: (1) TOGAF ADM nos 4 domínios de Arquitetura Corporativa (Negócio, Dados, Aplicação e Tecnologia); (2) TOC — Teoria das Restrições (Goldratt) para identificar o gargalo-mãe, mapear a Árvore da Realidade Atual (ARA), executar os 5 Passos de Focalização e projetar a Árvore da Realidade Futura (ARF); e (3) TECH Knowledge Tree para estruturar a convergência tecnológica entre a vitrine institucional e os produtos vivos já construídos neste aplicativo.",
} as const;

export const VERIFIED_SCALE_METRICS: AuditMetric[] = [
  {
    value: "+110.000",
    label: "Pessoas impactadas (Recorde Mundial FIB)",
    source: "felicidadeparatodos.com.br · Home & /parceiros",
  },
  {
    value: "+700",
    label: "Organizações atendidas nos setores público e privado",
    source: "felicidadeparatodos.com.br · Seção Impacto",
  },
  {
    value: "+219",
    label: "Municípios brasileiros mapeados territorialmente",
    source: "felicidadeparatodos.com.br · Índice FIB Brasil",
  },
  {
    value: "+1.300",
    label: "Projetos classificados pelos 17 ODS da ONU",
    source: "felicidadeparatodos.com.br · Sistema ESG 9.17",
  },
];

export const FOUR_PILLARS_CATALOG: InstitutionalPillar[] = [
  {
    id: "mensurar",
    number: "01",
    title: "Mensurar",
    subtitle: "Diagnósticos Científicos & Monitoramento Contínuo",
    description:
      "Transforma percepções subjetivas de clima e saúde emocional em linhas de base científicas auditáveis por área, liderança e território.",
    solutions: [
      {
        slug: "/solucoes/raio-x-bem-estar",
        title: "Raio-X do Bem-Estar",
        subtitle: "Diagnóstico completo com 4 lentes científicas (COPSOQ, FIB, PERMA+V, VIA) e benchmarking de +110 mil respondentes.",
        tags: ["COPSOQ III", "FIB", "PERMA+V", "VIA", "NR-1"],
      },
      {
        slug: "/solucoes/pulso-bem-estar",
        title: "Pulso do Bem-Estar",
        subtitle: "Check-ins contínuos (semanais, quinzenais ou mensais) para antecipar sinais de risco antes que virem crise.",
        tags: ["Check-ins", "Clima", "Alertas"],
      },
      {
        slug: "/solucoes/mapa-felicidade",
        title: "Mapa da Felicidade",
        subtitle: "Diagnóstico territorial baseado em FIB com georreferenciamento para cidades, bairros, comunidades e políticas públicas.",
        tags: ["FIB Territorial", "ODS", "GovTech"],
      },
    ],
  },
  {
    id: "educar",
    number: "02",
    title: "Educar",
    subtitle: "Academy & Formações de Impacto",
    description:
      "Capacita líderes, docentes, servidores e cidadãos com ciência da felicidade aplicada, educação positiva e gestão humanizada.",
    solutions: [
      {
        slug: "/solucoes/academia-fpt",
        title: "Academia Felicidade para Todos",
        subtitle: "Pós-graduações, MBAs, certificações e trilhas em Ciência da Felicidade, Educação Positiva e gestão de bem-estar.",
        tags: ["Pós & MBA", "Certificações", "EdTech"],
      },
      {
        slug: "/solucoes/escola-lideranca",
        title: "Escola de Liderança que Faz Bem",
        subtitle: "Desenvolvimento de lideranças positivas, segurança psicológica e prevenção de riscos psicossociais no dia a dia.",
        tags: ["Liderança", "Segurança Psicológica"],
      },
      {
        slug: "/solucoes/trilhas-sentido",
        title: "Trilhas para uma Vida com Mais Sentido",
        subtitle: "Jornadas gamificadas de autodesenvolvimento, forças de caráter e florescimento pessoal.",
        tags: ["Autodesenvolvimento", "PERMA+V"],
      },
    ],
  },
  {
    id: "transformar",
    number: "03",
    title: "Transformar",
    subtitle: "Programas Baseados em Evidências",
    description:
      "Converte dados diagnósticos em planos de ação, rituais culturais, missões gamificadas e intervenções mensuráveis.",
    solutions: [
      {
        slug: "/solucoes/virada-90-dias",
        title: "Virada de Bem-Estar em 90 Dias",
        subtitle: "Programa intensivo trimestral com intervenções focalizadas, trilhas, missões e monitoramento rápido de evolução.",
        tags: ["Sprint 90 Dias", "ROI Rápido"],
      },
      {
        slug: "/solucoes/cultura-faz-bem",
        title: "Cultura que Faz Bem",
        subtitle: "Redesenho estruturado de cultura organizacional (6 a 12 meses) ancorado em FIB-T, liderança positiva e rituais.",
        tags: ["Cultura 6-12m", "ESG-S"],
      },
      {
        slug: "/solucoes/comunidade-viva",
        title: "Comunidade Viva",
        subtitle: "Ativação comunitária e redes de pertencimento para territórios, municípios e organizações sociais.",
        tags: ["Territórios", "Impacto Social"],
      },
    ],
  },
  {
    id: "evoluir",
    number: "04",
    title: "Evoluir",
    subtitle: "Relatórios, Governança & Selo FPT",
    description:
      "Consolida governança contínua, rastreabilidade jurídica para fiscalização e reconhecimento institucional board-ready.",
    solutions: [
      {
        slug: "/solucoes/painel-evolucao",
        title: "Painel de Evolução do Bem-Estar",
        subtitle: "Dashboard executivo de governança contínua com séries longitudinais, cortes demográficos e alertas de risco.",
        tags: ["BI Executivo", "Longitudinal"],
      },
      {
        slug: "/solucoes/relatorio-impacto",
        title: "Relatório de Impacto e Bem-Estar",
        subtitle: "Narrativa board-ready de valor ESG/ODS para conselhos, investidores, auditores e prestação de contas pública.",
        tags: ["ESG 9.17", "ODS", "Board-Ready"],
      },
      {
        slug: "/solucoes/selo-fpt",
        title: "Selo Felicidade para Todos",
        subtitle: "Certificação institucional que valida maturidade em bem-estar, saúde mental e alinhamento à Lei 14.831/2024.",
        tags: ["Certificação", "Lei 14.831/2024"],
      },
    ],
  },
];

export const SEGMENTS_CATALOG = [
  { slug: "/segmentos/empresas", title: "Empresas", focus: "NR-1, redução de burnout/absenteísmo, Lei 14.831/2024, governança ESG-S e ROI de bem-estar." },
  { slug: "/segmentos/governos", title: "Governos", focus: "Decreto 47.412/2025 (DF), saúde mental de servidores, GovTech e indicadores alinhados à Agenda 2030." },
  { slug: "/segmentos/escolas", title: "Escolas", focus: "Educação Positiva, bem-estar docente (PERMA+V), clima escolar, COPSOQ adaptado e ODS 3, 4 e 16." },
  { slug: "/segmentos/universidades", title: "Universidades", focus: "Pesquisa aplicada (RPCF), validação psicométrica, extensão universitária e saúde mental acadêmica." },
  { slug: "/segmentos/cidades", title: "Cidades & Territórios", focus: "FIB Cidades, mapeamento georreferenciado de felicidade e políticas públicas baseadas em evidências." },
  { slug: "/segmentos/comunidades", title: "Comunidades", focus: "Comunidade Viva, pertencimento, liderança comunitária e projetos classificados por ODS." },
  { slug: "/segmentos/profissionais", title: "Profissionais & Lideranças", focus: "Trilhas de sentido, forças de caráter (VIA), pós-graduações e certificação na metodologia FPT." },
  { slug: "/segmentos/parceiros", title: "Parceiros & Implementadores", focus: "Consultores/coaches certificados, HRTechs/EdTechs via API/white-label, academia e organismos ONU." },
] as const;

export const SITE_AREAS_AUDIT: SiteAreaAudit[] = [
  {
    id: "area-home-vitrine",
    code: "A01",
    area: "Vitrine Institucional, Navegação & Experimentos de Home",
    category: "arquitetura",
    routesAndWindows: [
      "/ (Home oficial com 11 seções + 4 faixas-manifesto)",
      "/home-v2 (Experimento paralelo com vídeo hero-v2.mp4 em tela cheia)",
      "Navbar fixa (7 links: Início, Serviços, Sistema VitalOS, Segmentos, Diagnóstico, Planos, Parceiros)",
      "Rodapé institucional 3 colunas (Soluções, Segmentos, Institucional) + contato Impact HUB Brasília",
    ],
    summary:
      "A Home estrutura uma narrativa de alto impacto institucional: Hero ('Ciência · Dados · Tecnologia · Impacto') → Parceiros → Custo de não cuidar → Sistema ESG/Compliance → Ecossistema de Serviços (4 Pilares) → Segmentos → Frameworks Globais → Recorde Mundial FIB → Prova Social → Sobre Nós → Arquitetura de Bem-Estar.",
    verifiedStrengths: [
      "Posicionamento maduro e diferenciado: trata felicidade como infraestrutura estratégica e governança, não como evento motivacional.",
      "Provas de escala concretas (+110.000 respondentes FIB, +219 municípios, +700 organizações, +1.300 projetos ODS).",
      "Hierarquia editorial coerente reforçada por 4 aforismos institucionais entre seções ('Onde há dados, há direção...', 'Bem-estar não é discurso...').",
    ],
    auditFindings: [
      "Coexistência não documentada de duas Homes (/ e /home-v2), sinalizando transição de identidade visual ainda não consolidada.",
      "Navbar mistura âncoras da página (#servicos, #sistema-esg, #segmentos) com rotas reais (/diagnostico, /planos, /parceiros), omitindo /recursos do menu superior principal.",
      "A vitrine explica o que o Instituto faz, mas não permite testar no navegador nenhum laboratório real (NR-1, curso 7 eixos, painel municipal ou jovem) sem sair para formulário comercial.",
    ],
    maturityLabel: "Em Consolidação",
  },
  {
    id: "area-portfolio-solucoes",
    code: "A02",
    area: "Portfólio de 12 Soluções & Arquitetura VitalOS / FT Wellbeing",
    category: "portfolio",
    routesAndWindows: [
      "/solucoes/:slug (12 páginas dinâmicas estruturadas nos 4 pilares)",
      "/solucoes/ft-wellbeing-institute (Página dedicada ao Sistema Operacional VitalOS™ 4×4×4 + Q5)",
      "Blocos de benefícios, features, proof points, FAQ sanfona e CTAs de proposta/demo",
    ],
    summary:
      "O portfólio está claramente organizado na escada Mensurar → Educar → Transformar → Evoluir (3 soluções por pilar), complementado pela oferta corporativa de governança anual 'FT Wellbeing Institute / VitalOS™' com ciclos Q1–Q4 + Q5.",
    verifiedStrengths: [
      "Taxonomia de 4 pilares é extremamente intuitiva para decisores de RH, SST, ESG e Gestão Pública.",
      "Arquitetura VitalOS™ 4×4×4+Q5 articula rigorosamente 4 dimensões IVO (EU, NÓS, LIDERANÇA, ORGANIZAÇÃO) com 4 lentes trimestrais (COPSOQ III, FIB-T, PERMA+V, VIA-T) e relatório ESG anual.",
      "Modelo Sprint Trimestral (piloto de 1 lente) vs. Programa Anual (4 ciclos + evolução longitudinal) facilita a entrada comercial.",
    ],
    auditFindings: [
      "Sobreposição nominal de marcas: o visitante encontra 'Instituto Felicidade para Todos (FPT)', 'Instituto FT', 'FT Wellbeing Institute' e 'Sistema Operacional VitalOS™ (vitalos.com.br)' sem uma arquitetura explícita de marca-mãe e subprodutos.",
      "As 12 páginas de /solucoes/:slug são ricas em texto, mas não exibem prévia interativa das ferramentas reais que já existem neste aplicativo.",
    ],
    maturityLabel: "Sólido",
  },
  {
    id: "area-segmentos",
    code: "A03",
    area: "Segmentos & Verticais de Mercado (8 Públicos)",
    category: "segmentos",
    routesAndWindows: [
      "/segmentos/empresas · /segmentos/governos · /segmentos/escolas · /segmentos/universidades",
      "/segmentos/cidades · /segmentos/comunidades · /segmentos/profissionais · /segmentos/parceiros",
      "Matriz diagnóstica interativa por contexto (Empresa, Escola, Governo) × dor (Compliance, Burnout, Cultura, ESG, Engajamento)",
    ],
    summary:
      "Cobertura multissetorial abrangente que traduz o mesmo núcleo científico para empresas privadas, setor público, redes de ensino, universidades, municípios, comunidades, profissionais e parceiros.",
    verifiedStrengths: [
      "Excelente tradução regulatória por segmento: NR-1 e Lei 14.831 para Empresas; Decreto 47.412/2025 e FIB Cidades para Governos; ODS 3, 4 e 16 + bem-estar docente para Escolas.",
      "Encadeamento contextual para o diagnóstico PERMA+V ('Continuidade recomendada') ao navegar por /segmentos/*.",
    ],
    auditFindings: [
      "Desconexão entre /segmentos/escolas, /segmentos/cidades e /segmentos/empresas do site atual e as experiências reais já construídas neste repositório (/escolas, /ciencia-do-bem-estar, /ciencia-da-felicidade, /playbook-nr1, /brasilia, /cidade-feliz-studio).",
      "As rotas /segmentos/universidades e /segmentos/parceiros existem nos dados, mas não aparecem listadas no rodapé principal nem no Command Palette Cmd+K.",
    ],
    maturityLabel: "Sólido",
  },
  {
    id: "area-funil-comercial",
    code: "A04",
    area: "Funil Científico, Planos Comerciais, Parceiros & Recursos",
    category: "comercial",
    routesAndWindows: [
      "/diagnostico (Quiz express PERMA+V · 6 perguntas em ~90s com persistência em quiz_responses e recomendações por faixa)",
      "/planos (3 níveis: Essencial até 500, Profissional até 2.000, Enterprise ilimitado — todos 'Sob consulta' / 'Personalizado')",
      "/parceiros (4 perfis: Consultores & Coaches, Empresas de Tecnologia/API, Instituições Acadêmicas, Organismos Internacionais)",
      "/recursos (Biblioteca filtrável por 7 tipos + bloco da Taxonomia DRIVER da University of Oxford)",
    ],
    summary:
      "Combina geração de demanda consultiva (Diagnóstico PERMA+V gratuito + Biblioteca Oxford/UN SDSN/FIB Brasil) com ofertas comerciais B2B/B2G e modelo de ecossistema parceiro.",
    verifiedStrengths: [
      "O diagnóstico express (/diagnostico) converte interesse em leitura imediata de pontuação PERMA+V (Crítico, Regular, Bom, Excelente) com recomendações acionáveis.",
      "Curadoria científica de alto calibre em /recursos: Work Wellbeing Playbook 2.0 (University of Oxford · 3.000+ artigos), Martin Seligman (UPenn), World Happiness Report (UN SDSN) e Índice FIB Brasil 2025 (219 municípios).",
      "Modelo claro de canais em /parceiros (certificação de consultores, white-label/API para HRTechs e EdTechs, P&D acadêmico e projetos ONU).",
    ],
    auditFindings: [
      "Duas grades comerciais paralelas coexistem sem ponte clara: /planos (Essencial / Profissional / Enterprise) versus /solucoes/ft-wellbeing-institute (Sprint Trimestral / Programa Anual).",
      "Falta transparência de faixa de entrada ou simulação interativa de investimento/ROI (especialmente para escolas e PMEs), gerando atrito no topo do funil.",
    ],
    maturityLabel: "Em Consolidação",
  },
  {
    id: "area-plataforma-dashboard",
    code: "A05",
    area: "Área Autenticada, Painel Operacional & Superfície de API",
    category: "plataforma",
    routesAndWindows: [
      "/auth e /reset-password (Autenticação Supabase)",
      "/dashboard (7 módulos laterais: Visão Geral/CRM Leads, Painel Executivo, Missões, Competências, Compliance, Marketplace, Crescimento)",
      "Onboarding modal (Fxe) e fluxo de status de leads capturados nos formulários",
      "Documentação de API REST v1 (/api/v1/wellbeing/scores, /assessments/submit, /analytics/dashboard, /webhooks/register)",
    ],
    summary:
      "O painel interno em /dashboard mistura gestão de CRM de leads do site institucional com visões demonstrativas de produto (Executivo, Missões, Competências, Compliance, Marketplace e Crescimento).",
    verifiedStrengths: [
      "Arquitetura modular já vislumbra o ecossistema completo do cliente (do diagnóstico ao marketplace e governança).",
      "Contratos de API REST v1 e segurança RLS/LGPD explicitam a vocação SaaS e de integração com HRTechs/BI corporativo.",
    ],
    auditFindings: [
      "Mistura de papéis dentro do mesmo /dashboard: CRM interno de leads comerciais convive lado a lado com telas de produto final (Missões, Competências, Compliance).",
      "Acesso totalmente fechado atrás de login sem modo sandbox demonstrativo aberto — diferente deste aplicativo, que já possui Modo Demonstração (/demonstracao), Console Piloto NR-1 (/playbook-nr1/demo) e Estúdio White-Label (/cidade-feliz-studio).",
    ],
    maturityLabel: "Oportunidade Crítica",
  },
  {
    id: "area-janelas-ia-compliance",
    code: "A06",
    area: "Janelas Globais, Copilota IA, Acessibilidade & Compliance",
    category: "governanca",
    routesAndWindows: [
      "Sra.EstrategIA (Assistente IA flutuante via Supabase Edge Function /functions/v1/chat com prompts contextuais por rota e handoff para /diagnostico)",
      "Command Palette Cmd+K (Busca rápida global em soluções, segmentos e ações)",
      "Painel de Acessibilidade WCAG 2.2 AA (tamanho de fonte, alto contraste, movimento reduzido, cursor ampliado, fonte dislexia)",
      "Banner LGPD (Lei 13.709/2018) + Exit-Intent Modal (Raio-X gratuito) + CTA Flutuante por scroll",
      "Modais de Aderência Regulatória (NR-1, Lei 14.831/2024, NR-28, Decreto 47.412/2025 DF)",
    ],
    summary:
      "Camada transversal sofisticada de UX, acessibilidade inclusiva e assistência conversacional orientada à conversão diagnóstica e defesa regulatória.",
    verifiedStrengths: [
      "Painel WCAG 2.2 AA completo com suporte a dislexia, alto contraste e redução de movimento — padrão ouro para setor público e educação.",
      "Sra.EstrategIA adapta automaticamente suas perguntas sugeridas à rota atual (/segmentos/empresas, /escolas, /governos, /planos) e transfere resumo da conversa para /diagnostico.",
      "Modais regulatórios detalham passo a passo de evidências para NR-1, NR-28, Lei 14.831/2024 e Decreto 47.412/2025.",
    ],
    auditFindings: [
      "Sobrecarga de elementos flutuantes simultâneos na viewport (Banner LGPD + botão WCAG + botão Cmd+K inferior central + widget Sra.EstrategIA + CTA flutuante + modal de Exit-Intent), podendo competir por atenção no mobile.",
      "Duplicidade de identidade de IA no ecossistema geral: 'Sra.EstrategIA' no site institucional vs. 'AlegrIA' neste aplicativo — exige definição clara de papéis (ex.: AlegrIA para aprendizagem/cidadãos e Sra.EstrategIA para consultoria B2B/ESG, ou unificação sob uma única voz com personas contextuais).",
    ],
    maturityLabel: "Sólido",
  },
];

export const VITALOS_FOUR_LENSES: ScientificLens[] = [
  {
    quarter: "Q1 · Trimestre 1",
    code: "COPSOQ III",
    title: "Riscos Psicossociais & Proteção do Trabalho",
    role: "Mapeamento de demandas, ritmo, liderança, saúde mental e fatores psicossociais com matriz de risco e plano de mitigação.",
    regulatoryLink: "Atende diretamente NR-1 (GRO/PGR), NR-28 e ISO 45003.",
  },
  {
    quarter: "Q2 · Trimestre 2",
    code: "FIB-T",
    title: "Felicidade Interna Bruta no Trabalho & Territórios",
    role: "Leitura multidimensional dos 9 domínios da FIB integrados aos 17 ODS (Sistema ESG 9.17) e ao equilíbrio sistêmico.",
    regulatoryLink: "Alinha governança ESG-S, ODS 3, 8, 16 e Decreto 47.412/2025.",
  },
  {
    quarter: "Q3 · Trimestre 3",
    code: "PERMA+V",
    title: "Florescimento Humano (Martin Seligman + Vitalidade)",
    role: "Avalia Emoções Positivas, Engajamento, Relacionamentos, Sentido, Realização e Vitalidade física/emocional.",
    regulatoryLink: "Sustenta trilhas educativas, saúde mental positiva e Lei 14.831/2024.",
  },
  {
    quarter: "Q4 · Trimestre 4",
    code: "VIA-T",
    title: "Forças de Caráter & Cultura Aplicada",
    role: "Ativa as 24 forças de caráter em equipes, lideranças e escolas para engajamento autêntico e cultura sustentável.",
    regulatoryLink: "Alimenta o Q5 · Relatório Global ESG anual board-ready e Selo FPT.",
  },
];

export const IVO_DIMENSIONS = [
  { code: "EU", label: "Dimensão Individual", desc: "Vitalidade, regulação emocional, sentido, autonomia e forças de caráter." },
  { code: "NÓS", label: "Dimensão Relacional", desc: "Confiança, suporte social, colaboração, pertencimento e segurança psicológica." },
  { code: "LIDERANÇA", label: "Dimensão de Gestão", desc: "Clareza de papéis, justiça, feedback construtivo e prevenção ativa de burnout." },
  { code: "ORGANIZAÇÃO", label: "Dimensão Sistêmica", desc: "Cultura, governança ESG 9.17, políticas, compliance e impacto territorial/ODS." },
] as const;

export const DRIVER_FRAMEWORK: DriverDimension[] = [
  { letter: "D", english: "Development & Security", portuguese: "Desenvolvimento e Segurança", summary: "Crescimento profissional, aprendizagem contínua e estabilidade." },
  { letter: "R", english: "Relationships", portuguese: "Relacionamentos", summary: "Qualidade das relações interpessoais, confiança e suporte social." },
  { letter: "I", english: "Independence & Flexibility", portuguese: "Independência e Flexibilidade", summary: "Autonomia operacional, flexibilidade e controle sobre decisões." },
  { letter: "V", english: "Variety & Fulfilment", portuguese: "Variedade e Realização", summary: "Diversidade de desafios, sentido no trabalho e propósito." },
  { letter: "E", english: "Earnings & Benefits", portuguese: "Remuneração e Benefícios", summary: "Justiça salarial, benefícios e percepção de equidade." },
  { letter: "R", english: "Risk, Health & Safety", portuguese: "Risco, Saúde e Segurança", summary: "Condições físicas e psicológicas seguras e proteção ativa da saúde." },
];

export const REGULATORY_PILLARS: RegulatoryPillar[] = [
  {
    code: "NR-1",
    title: "Norma Regulamentadora nº 1 (GRO / PGR)",
    subtitle: "Gestão obrigatória de riscos psicossociais no trabalho",
    odsEsg: "ODS 3 e 8 · ESG-S / ESG-G",
    mechanism: "COPSOQ III (Q1) + Matriz de Risco + Plano de Ação + Dossiê auditável de evidências contínuas.",
  },
  {
    code: "Lei 14.831/2024",
    title: "Certificado Empresa Promotora da Saúde Mental",
    subtitle: "Reconhecimento federal de práticas estruturadas de cuidado",
    odsEsg: "ODS 3 e 8 · ESG-S",
    mechanism: "Programas de prevenção, formação de lideranças, canais de apoio e monitoramento longitudinal com Selo FPT.",
  },
  {
    code: "NR-28",
    title: "Fiscalização, Penalidades, Embargo e Interdição",
    subtitle: "Da exposição regulatória ao controle documentado de passivos",
    odsEsg: "ODS 8 e 16 · ESG-G",
    mechanism: "Timeline de diagnóstico, intervenções, responsáveis e relatórios auditáveis que comprovam melhoria contínua.",
  },
  {
    code: "Decreto 47.412/2025",
    title: "Política de Bem-Estar e Saúde Mental no Setor Público (DF)",
    subtitle: "Da política pública à governança viva para servidores",
    odsEsg: "ODS 3, 8 e 16 · GovTech / ESG-G",
    mechanism: "Sistema ESG 9.17 + FIB-T + formação e dashboards públicos adaptados para secretarias, órgãos e prefeituras.",
  },
];

export const TOCTECH_KNOWLEDGE_TREE: ToctechNode[] = [
  {
    id: "raiz-identidade",
    level: 0,
    layerCode: "N0 · RAIZ",
    layerName: "Raiz Institucional",
    title: "Identidade, Missão & Lastro Científico-Regulatório",
    subtitle: "Por que o Instituto Felicidade para Todos existe e o que sustenta sua autoridade única no Brasil",
    evidenceFromSite:
      "Sede no Impact HUB Brasília, Rede de Pesquisa Científica da Felicidade (RPCF), recorde mundial de aplicação FIB (+110.000 respondentes em 219 municípios), +700 organizações atendidas e +1.300 projetos classificados pelos 17 ODS.",
    strategicInsight:
      "O grande diferencial do Instituto não é 'falar de felicidade', mas operar a tríade Ciência Validada + Tecnologia de Governança + Conformidade Regulatória Brasileira (NR-1, Lei 14.831, NR-28, Decreto 47.412/2025).",
    keyElements: [
      "Missão: ativar e animar ecossistemas sustentáveis de felicidade humana, socioambiental e organizacional",
      "Lastro científico global: COPSOQ III, FIB-T, PERMA+V (Seligman), VIA-T e taxonomia DRIVER (Oxford)",
      "Lastro territorial e social: 9 Domínios FIB × 17 ODS da ONU (Sistema ESG 9.17)",
      "Dupla legitimidade: impacto social sem fins predatórios + entrega enterprise/GovTech auditável",
    ],
    nextAction:
      "Tornar esta raiz o eixo narrativo único da nova página oficial, eliminando ambiguidades entre marca institucional e nomes de subprojetos.",
  },
  {
    id: "togaf-negocio",
    level: 1,
    layerCode: "N1 · TOGAF-B",
    layerName: "Tronco TOGAF (4 Domínios)",
    title: "Arquitetura de Negócio & Proposta de Valor",
    subtitle: "Escada de 4 Pilares × 8 Segmentos × 2 Modelos Comerciais",
    evidenceFromSite:
      "12 soluções distribuídas em Mensurar, Educar, Transformar e Evoluir; 8 verticais (/segmentos/*); planos Essencial/Profissional/Enterprise em /planos e Sprint Trimestral/Programa Anual em /solucoes/ft-wellbeing-institute; ecossistema de 4 tipos de parceiros.",
    strategicInsight:
      "A proposta de valor já possui excelente encadeamento lógico ('mapa → GPS → motorista → certificação'), mas sofre fricção comercial por separar a grade de /planos da grade VitalOS (Sprint/Anual) e manter 100% dos preços opacos.",
    keyElements: [
      "Jornada canônica em 4 tempos: Mensurar → Educar → Transformar → Evoluir",
      "Multi-verticais: Empresas (B2B), Governos/Cidades (B2G), Escolas/Universidades (EdTech), Profissionais/Comunidades (B2C/Social)",
      "Canal escalável via Parceiros: consultores certificados, HRTechs/EdTechs white-label, universidades e organismos internacionais",
      "Certificação institucional (Selo FPT) como ativo de retenção e renovação anual",
    ],
    nextAction:
      "Unificar a escada comercial em uma matriz única por perfil (Individual/Educação, Empresas NR-1/VitalOS, Governos/Cidades e Parceiros) com demonstração viva antes da proposta.",
  },
  {
    id: "togaf-dados",
    level: 1,
    layerCode: "N1 · TOGAF-D",
    layerName: "Tronco TOGAF (4 Domínios)",
    title: "Arquitetura de Dados, Ciência & Governança ESG",
    subtitle: "Motor 4×4×4+Q5, Índice IVO, Banco Histórico FIB e Proteção LGPD",
    evidenceFromSite:
      "Ciclo anual VitalOS (Q1 COPSOQ III, Q2 FIB-T, Q3 PERMA+V, Q4 VIA-T + Q5 Relatório Global ESG), 4 dimensões IVO (EU, NÓS, LIDERANÇA, ORGANIZAÇÃO), persistência de diagnóstico (quiz_responses), segregação RLS e privacidade LGPD/ISO 27001.",
    strategicInsight:
      "O ativo mais valioso do Instituto é o seu lago de dados psicométricos longitudinais (+110k respondentes). Quando conectado aos diagnósticos vivos deste app (PERMA+V, COPSOQ NR-1, Provinha da Alegria, Cidade Feliz), gera inteligência preditiva inigualável.",
    keyElements: [
      "Modelo canônico IVO (EU · NÓS · LIDERANÇA · ORGANIZAÇÃO) para qualquer vertical",
      "Cruzamento 9 Domínios FIB × 17 ODS (Sistema ESG 9.17) com relatórios board-ready",
      "Trilha de auditoria jurídica (evidências temporais para NR-1 e NR-28)",
      "Governança LGPD: anonimização agregada, consentimento parental (Art. 14 para escolas/jovens) e segregação multi-tenant (RLS)",
    ],
    nextAction:
      "Padronizar o contrato de dados entre diagnóstico express, dashboards educacionais, GRO/PGR NR-1 e painéis municipais sob o guarda-chuva VitalOS / ESG 9.17.",
  },
  {
    id: "togaf-aplicacao",
    level: 1,
    layerCode: "N1 · TOGAF-A",
    layerName: "Tronco TOGAF (4 Domínios)",
    title: "Arquitetura de Aplicação, UX & Experiência Conversacional",
    subtitle: "Vitrine SPA, Diagnóstico Express, Dashboard 7 Módulos, Sra.EstrategIA e WCAG 2.2 AA",
    evidenceFromSite:
      "SPA única de 1,70 MB sem code-splitting (0 lazy chunks), 12 rotas, /dashboard com 7 abas (misturando CRM interno e módulos de cliente), Sra.EstrategIA com sugestões por rota, Command Palette Cmd+K e painel WCAG 2.2 AA.",
    strategicInsight:
      "O site atual acerta na acessibilidade (WCAG 2.2 AA) e na intenção conversacional, mas falha em performance inicial (bundle monolítico) e em permitir que o visitante experimente o produto real — exatamente onde este aplicativo brilha.",
    keyElements: [
      "Acessibilidade inclusiva nativa (WCAG 2.2 AA: contraste, dislexia, movimento reduzido)",
      "Busca global (Cmd+K) e assistência contextual por rota",
      "Separação necessária entre Portal Público, Sandbox Interativo Aberto, Painel do Cliente e CRM Interno",
      "Racionalização de widgets flutuantes para evitar poluição visual em telas móveis",
    ],
    nextAction:
      "Adotar a arquitetura modular com code-splitting deste aplicativo, incorporando o painel WCAG 2.2 AA e unificando a experiência conversacional.",
  },
  {
    id: "togaf-tecnologia",
    level: 1,
    layerCode: "N1 · TOGAF-T",
    layerName: "Tronco TOGAF (4 Domínios)",
    title: "Arquitetura de Tecnologia, APIs & Escalabilidade White-Label",
    subtitle: "React/Vite + Supabase/Firebase + Edge Functions IA + API REST v1",
    evidenceFromSite:
      "Front-end React + Tailwind + Framer Motion; backend Supabase com Edge Function /functions/v1/chat; especificação de 4 endpoints API v1 (/wellbeing/scores, /assessments/submit, /analytics/dashboard, /webhooks/register) e oferta white-label para parceiros.",
    strategicInsight:
      "A stack tecnológica do site atual e a deste aplicativo são irmãs (React + TypeScript + Vite + Tailwind + Framer Motion + jsPDF). A unificação exige zero reescrita destrutiva — é uma consolidação arquitetural natural.",
    keyElements: [
      "Stack convergente: React + TypeScript + Vite + Tailwind + bibliotecas de relatório PDF",
      "Camada de IA contextual desacoplada por perfil (Educação/Jovens vs. Corporativo/ESG vs. Gestores Públicos)",
      "API REST v1 e Webhooks prontos para HRTechs, ERPs, EdTechs e BI de risco",
      "Motor white-label já demonstrado neste app (/cidade-feliz-studio e /brasilia) pronto para ser vitrine oficial do Instituto",
    ],
    nextAction:
      "Estabelecer este repositório como a linha oficial unificada: Portal Institucional + Ecossistema de Aplicativos Vivos em rotas limpas e lazy-loaded.",
  },
  {
    id: "toc-gargalos-ara",
    level: 2,
    layerCode: "N2 · TOC-ARA",
    layerName: "Galhos TOC (Teoria das Restrições)",
    title: "Árvore da Realidade Atual (ARA) & Gargalo-Mãe",
    subtitle: "Onde o sistema atual perde tração, clareza e conversão",
    evidenceFromSite:
      "Presença de / e /home-v2; marcas paralelas (FPT, Instituto FT, FT Wellbeing Institute, VitalOS); CRM interno misturado com dashboard de produto; /planos desalinhado de Sprint/Anual; 0 demonstrações interativas abertas dos produtos reais.",
    strategicInsight:
      "Pela Teoria das Restrições (Goldratt), otimizar seções isoladas não eleva o rendimento global enquanto o gargalo-mãe persistir: hoje existe um fosso entre a narrativa institucional (felicidadeparatodos.com.br) e os produtos funcionais de altíssima qualidade já construídos aqui.",
    keyElements: [
      "Gargalo-Mãe (Restrição #1): Desconexão entre site institucional (brochureware) e ecossistema de apps vivos",
      "Efeito Indesejado #2: Fragmentação de nomenclatura (FPT × VitalOS × FT Wellbeing × Minha Felicidade × AlegrIA × Sra.EstrategIA)",
      "Efeito Indesejado #3: Duas estruturas comerciais concorrentes (/planos vs. Sprint/Anual) sem jornada unificada",
      "Efeito Indesejado #4: Bundle único de 1,70 MB e excesso de overlays flutuantes disputando atenção no mobile",
    ],
    nextAction:
      "Atacar diretamente o Gargalo-Mãe usando os 5 Passos de Focalização da TOC antes de redesenhar a Home oficial.",
  },
  {
    id: "toc-arf-futuro",
    level: 2,
    layerCode: "N2 · TOC-ARF",
    layerName: "Galhos TOC (Teoria das Restrições)",
    title: "Árvore da Realidade Futura (ARF) & Injeções Estratégicas",
    subtitle: "Como a nova linha oficial do app dissolve todas as restrições de uma só vez",
    evidenceFromSite:
      "Este aplicativo já possui em funcionamento real: Minha Felicidade (Educação/Jovens), Curso Ciência da Felicidade (7 Eixos + Lab + Artigos + TED), Playbook NR-1 GRO/PGR (32 páginas/15 módulos), Brasília Cidade Feliz, Estúdio White-Label Cidades & NR-1, Estúdio Educador IA e Provinha da Alegria.",
    strategicInsight:
      "Ao evoluir este app para ser o Portal Oficial do Instituto Felicidade para Todos, cada pilar do site (Mensurar, Educar, Transformar, Evoluir) deixa de ser 'texto prometido' e passa a abrir ferramentas científicas reais com 1 clique.",
    keyElements: [
      "Injeção 1 (Marca-Mãe Clara): Instituto Felicidade para Todos como casa oficial; VitalOS/ESG 9.17 como metodologia; aplicativos como suíte integrada",
      "Injeção 2 (Prova Viva Imediata): Cada segmento (Empresas, Escolas, Governos, Cidades, Indivíduos) tem botão 'Experimentar ao Vivo' conectado às rotas reais",
      "Injeção 3 (Governança Única): Separação limpa entre Vitrine Oficial, Diagnóstico Aberto, Aplicativos Interativos e Painéis Autenticados",
      "Injeção 4 (IA Unificada): Um único copiloto institucional com modos contextuais (Cidadão/Educação · Gestor NR-1/ESG · Gestor Público)",
    ],
    nextAction:
      "Aprovar o Blueprint de Convergência deste estudo e iniciar a construção da nova Home Oficial do Instituto + hub de soluções e segmentos.",
  },
  {
    id: "tech-frutos-plataforma",
    level: 3,
    layerCode: "N3 · FRUTOS",
    layerName: "Frutos TECH (Plataforma Unificada)",
    title: "Arquitetura-Alvo da Nova Linha Oficial do Instituto",
    subtitle: "O portal definitivo: Instituição + Ciência + Apps Vivos + Governança",
    evidenceFromSite:
      "Convergência total das 12 soluções, 8 segmentos, VitalOS 4×4×4+Q5 e Sistema ESG 9.17 com o arsenal interativo já validado neste repositório.",
    strategicInsight:
      "O resultado é uma plataforma-categoria única no Brasil: o primeiro site institucional de impacto social onde o visitante lê a tese científica, faz o diagnóstico PERMA+V/NR-1, navega pelo curso de 7 eixos, simula uma cidade feliz e baixa relatórios executivos no mesmo ecossistema.",
    keyElements: [
      "Home Oficial Institucional Editorial: Missão, Provas de Escala (+110k FIB), 4 Pilares, VitalOS/ESG 9.17 e Acesso Direto aos Apps",
      "Hub de Segmentos Vivo: Empresas → Playbook NR-1; Escolas → Minha Felicidade & Educador IA; Cidades/Governos → Brasília & Cidade Feliz Studio; Pessoas/Líderes → Curso 7 Eixos & PERMA Studio",
      "Central Científica & Regulatória: Oxford DRIVER, COPSOQ III, FIB-T, PERMA+V, VIA-T, NR-1, Lei 14.831, NR-28 e Decreto 47.412/2025",
      "Governança & Escalabilidade: WCAG 2.2 AA, LGPD/Art. 14, PWA instalável, relatórios PDF executivos e API/White-Label para parceiros",
    ],
    nextAction:
      "Usar o Super Prompt TOCTECH (Anexo deste estudo) como contrato arquitetural para construir a nova linha oficial por ondas controladas.",
  },
];

export const TOC_FOCUSING_STEPS: TocFocusingStep[] = [
  {
    step: "01 · Identificar",
    principle: "Encontrar a restrição central que limita o sistema inteiro",
    applicationToFpt:
      "O gargalo-mãe é a separação entre a narrativa institucional (felicidadeparatodos.com.br, estática/formulário) e a potência interativa real já construída neste app.",
  },
  {
    step: "02 · Explorar",
    principle: "Extrair o máximo valor da restrição sem desperdício",
    applicationToFpt:
      "Conectar cada pilar (Mensurar, Educar, Transformar, Evoluir) e cada segmento diretamente às experiências vivas existentes (NR-1, Curso 7 Eixos, Escolas, Brasília/Cidades, PERMA+V).",
  },
  {
    step: "03 · Subordinar",
    principle: "Alinhar todas as áreas, marcas e fluxos à restrição explorada",
    applicationToFpt:
      "Unificar nomenclatura (Instituto FPT como marca-mãe; VitalOS/ESG 9.17 como sistema operacional), consolidar /planos + Sprint/Anual e organizar uma única voz de IA contextual.",
  },
  {
    step: "04 · Elevar",
    principle: "Ampliar a capacidade do sistema além do teto atual",
    applicationToFpt:
      "Publicar a nova Home Oficial do Instituto sobre esta arquitetura modular (code-splitting, PWA, WCAG 2.2 AA, PDFs executivos, sandbox demonstrativo aberto e white-label).",
  },
  {
    step: "05 · Evitar Inércia",
    principle: "Voltar ao passo 1 continuamente com governança baseada em dados",
    applicationToFpt:
      "Instituir ciclos trimestrais Q1–Q4 + Q5 de telemetria de conversão, engajamento nos apps e atualização regulatória contínua.",
  },
];

export const CONVERGENCE_MATRIX: ConvergenceRow[] = [
  {
    area: "Identidade & Home Institucional",
    currentOfficialSite: "Home / (11 seções) + /home-v2 experimental em bundle único de 1,70 MB",
    existingAppAsset: "Portal Minha Felicidade (/) com design editorial, dark/light e rotas lazy-loaded",
    unifiedOfficialLine: "Nova Home Oficial do Instituto Felicidade para Todos unindo narrativa institucional, provas de escala (+110k) e acesso imediato a toda a suíte.",
  },
  {
    area: "Empresas · NR-1 · VitalOS™",
    currentOfficialSite: "/segmentos/empresas, /solucoes/raio-x-bem-estar, /solucoes/virada-90-dias e /solucoes/ft-wellbeing-institute",
    existingAppAsset: "Playbook NR-1 da Felicidade (/playbook-nr1 · 32 páginas, 15 módulos, GRO/PGR, console piloto /demo e TOGAF)",
    unifiedOfficialLine: "Vertical Corporativa & VitalOS™ com demonstração real do console NR-1, ciclo Q1–Q4 (COPSOQ III, FIB-T, PERMA+V, VIA-T) e dossiê auditável.",
  },
  {
    area: "Educação · Escolas & Jovens",
    currentOfficialSite: "/segmentos/escolas e /solucoes/trilhas-sentido (apenas descritivos)",
    existingAppAsset: "Minha Felicidade (/ciencia-do-bem-estar, /escolas, /provinha-da-alegria, /estudio-educador-ia, LGPD Art. 14)",
    unifiedOfficialLine: "Vertical Educação Positiva com vitrine escolar, consentimento parental LGPD, trilhas juvenis gamificadas e Estúdio do Educador IA.",
  },
  {
    area: "Academy · Formações & Liderança",
    currentOfficialSite: "/solucoes/academia-fpt, /solucoes/escola-lideranca e /recursos (Oxford DRIVER)",
    existingAppAsset: "Curso Ciência da Felicidade (/ciencia-da-felicidade · 7 Eixos, Lab interativo, Artigos Interativos, Estúdio TED)",
    unifiedOfficialLine: "Academia FPT viva: catálogo de formações com aulas abertas dos 7 Eixos, laboratório prático, biblioteca científica DRIVER e certificação.",
  },
  {
    area: "Governos · Cidades & Territórios",
    currentOfficialSite: "/segmentos/governos, /segmentos/cidades, /solucoes/mapa-felicidade e Decreto 47.412/2025",
    existingAppAsset: "Brasília Cidade Feliz (/brasilia), Sociedade Feliz (/sociedade-feliz) e Estúdio White-Label (/cidade-feliz-studio)",
    unifiedOfficialLine: "Vertical GovTech & FIB Cidades demonstrando ao vivo o caso Brasília/DF e o configurador white-label para prefeituras e secretarias.",
  },
  {
    area: "Diagnóstico Científico Express",
    currentOfficialSite: "/diagnostico (Quiz PERMA+V de 6 perguntas em 90s com recomendações)",
    existingAppAsset: "Estúdio PERMA+V (/perma), Roda da Vida (/lifewheel), Forças de Caráter (/strengths) e PDFs executivos",
    unifiedOfficialLine: "Funil Diagnóstico Unificado: entrada express em 90s + aprofundamento interativo em PERMA+V, VIA e NR-1 com emissão imediata de relatório PDF.",
  },
  {
    area: "Copilota IA, Acessibilidade & Parceiros",
    currentOfficialSite: "Sra.EstrategIA + Painel WCAG 2.2 AA + Cmd+K + /parceiros + API v1",
    existingAppAsset: "AlegrIA Dock Global (/alegria) + Modo Demonstração (/demonstracao) + Admin Leads (/admin/leads)",
    unifiedOfficialLine: "Assistência IA unificada por perfil, barra WCAG 2.2 AA integrada, portal de Parceiros/API e separação limpa entre vitrine, sandbox e CRM.",
  },
];

export const TOCTECH_SUPER_PROMPT = `===============================================================================
SUPER PROMPT TOCTECH — AUDITORIA SISTÊMICA & ARQUITETURA INSTITUCIONAL OFICIAL
Alvo: Instituto Felicidade para Todos (https://felicidadeparatodos.com.br/)
Método: Árvore de Conhecimento TOCTECH (TOGAF 4D + TOC Goldratt + Engenharia Tech)
===============================================================================

1. PAPEL E POSTURA ANALÍTICA
Atue como um Comitê Executivo Multidisciplinar composto por:
- Arquiteto Corporativo Sênior (TOGAF ADM — Negócio, Dados, Aplicação e Tecnologia);
- Especialista em Teoria das Restrições (TOC — Eliyahu Goldratt: ARA, 5 Passos de Focalização, ARF);
- Pesquisador em Ciência do Bem-Estar & Psicometria (COPSOQ III, FIB-T, PERMA+V, VIA-T, Oxford DRIVER);
- Especialista em Compliance & ESG Brasileiro (NR-1, Lei 14.831/2024, NR-28, Decreto 47.412/2025 DF, ODS/ESG 9.17);
- Principal Product Designer & Engenheiro Front-End Institucional (WCAG 2.2 AA, LGPD, UX Editorial).

2. PROTOCOLO DE VARREDURA FORENSE (ZERO ALUCINAÇÃO)
Antes de emitir qualquer conclusão, inspecione integralmente a superfície real do ecossistema:
[a] Mapeie 100% das rotas públicas e autenticadas (/, /home-v2, /solucoes/:slug, /segmentos/:slug, /planos, /parceiros, /recursos, /diagnostico, /solucoes/ft-wellbeing-institute, /auth, /dashboard).
[b] Abra e audite todas as abas, subpáginas, dropdowns, sanfonas (FAQ), modais regulatórios, janelas flutuantes (Copilota IA, Cmd+K, Painel WCAG, Banner LGPD, Exit-Intent) e contratos de API documentados.
[c] Extraia apenas métricas, frameworks, marcos legais, ofertas e endereços efetivamente comprovados no código/conteúdo oficial. Se algo não constar, declare explicitamente como "ausente/não evidenciado".

3. MOTOR DE ANÁLISE — ÁRVORE DE CONHECIMENTO TOCTECH (4 NÍVEIS)
Organize todo o entendimento em uma Árvore de Conhecimento hierárquica:

- NÍVEL 0 · RAIZ INSTITUCIONAL (Identidade, Missão & Lastro):
  Sintetize a missão, a tese central ("felicidade como infraestrutura de governança"), as provas de escala (+110k FIB, +219 municípios, +700 organizações, +1.300 projetos ODS) e a base científica/regulatória.

- NÍVEL 1 · TRONCO TOGAF (4 Domínios de Arquitetura Corporativa):
  1.1 Negócio: Escada de valor em 4 pilares (Mensurar, Educar, Transformar, Evoluir), 12 soluções, 8 segmentos, grades comerciais (/planos vs. Sprint/Anual) e modelo de parceiros.
  1.2 Dados & Ciência: Motor VitalOS™ 4×4×4+Q5 (4 dimensões IVO × 4 lentes trimestrais COPSOQ III, FIB-T, PERMA+V, VIA-T + Q5 ESG), Sistema ESG 9.17 (9 Domínios FIB × 17 ODS), Taxonomia DRIVER (Oxford) e governança LGPD/RLS.
  1.3 Aplicação & UX: Estrutura de informação, jornada de descoberta, diagnóstico express PERMA+V, separação entre vitrine/sandbox/dashboard/CRM, acessibilidade WCAG 2.2 AA e ergonomia de overlays.
  1.4 Tecnologia & Integração: Stack SPA, performance de carregamento (code-splitting), Edge Functions de IA, API REST v1/Webhooks e capacidade white-label.

- NÍVEL 2 · GALHOS TOC (Teoria das Restrições — Goldratt):
  2.1 Árvore da Realidade Atual (ARA): Liste os efeitos indesejados observados na auditoria e trace a relação de causa-raiz até identificar o Gargalo-Mãe (a restrição principal do ecossistema).
  2.2 Os 5 Passos de Focalização: (1) Identificar a restrição; (2) Explorar ao máximo; (3) Subordinar arquitetura, marca e funil; (4) Elevar a capacidade com plataforma unificada; (5) Evitar inércia com governança Q1–Q4+Q5.
  2.3 Árvore da Realidade Futura (ARF): Defina as injeções estratégicas que eliminam a fragmentação de marca, unificam a grade comercial e transformam a vitrine estática em plataforma interativa viva.

- NÍVEL 3 · FRUTOS TECH (Blueprint da Nova Linha Oficial do App):
  Construa a Matriz de Convergência entre cada área do site oficial (felicidadeparatodos.com.br) e os ativos vivos já existentes no aplicativo (Educação/Escolas, Curso 7 Eixos, Playbook NR-1 GRO/PGR, Brasília/Cidades White-Label, PERMA Studio, Estúdio Educador IA, Copilota IA), definindo o mapa de rotas e a ordem de entrega da nova página oficial.

4. CRITÉRIOS DE AUDITORIA POR ÁREA
Para cada uma das 6 macroáreas auditadas, entregue obrigatoriamente:
- Rotas, abas e janelas inspecionadas;
- Síntese da proposta de valor;
- Forças verificadas (com evidência concreta);
- Achados críticos, gargalos e incoerências;
- Classificação de maturidade (Sólido | Em Consolidação | Oportunidade Crítica).

5. FORMATO DE SAÍDA (DOSSIÊ EXECUTIVO + PDF EDITORIAL)
Estruture o relatório final para leitura de diretoria e conselho:
1. Capa Institucional & Ficha Técnica da Auditoria;
2. Resumo Executivo & Provas de Escala Verificadas;
3. Auditoria Sistêmica das 6 Macroáreas, 12 Soluções e 8 Segmentos;
4. Núcleo Científico (VitalOS 4×4×4+Q5 · ESG 9.17 · Oxford DRIVER) & Matriz Regulatória;
5. Árvore de Conhecimento TOCTECH Completa (Raiz → TOGAF 4D → TOC ARA/5 Passos/ARF → Frutos Tech);
6. Matriz de Convergência & Roadmap para a Nova Linha Oficial do Aplicativo;
7. Anexo Integral: Este Super Prompt TOCTECH pronto para auditorias recorrentes.

6. RESTRIÇÕES DE QUALIDADE
- Idioma: Português do Brasil (PT-BR), tom executivo, claro, técnico e sem jargão vazio.
- Fidelidade factual: 100% aderente ao ecossistema real auditado; zero dados inventados.
- Acionabilidade: Cada achado deve apontar diretamente para uma decisão concreta da próxima fase de construção da página oficial do Instituto Felicidade para Todos.`;
