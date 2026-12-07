export type SaasAppId = "app_bem_estar" | "app_curso_7_eixos" | "app_nr1_corporativo";
export type SaasSegment = "individual" | "escola" | "empresa" | "consultoria";
export type BillingCycle = "mensal" | "anual";

export interface SaasAppSku {
  id: SaasAppId;
  code: string;
  shortName: string;
  name: string;
  category: "Educacional" | "Formação" | "Corporativo B2B";
  domainBoundary: string;
  routeLanding: string;
  routeDemo: string;
  routePlans: string;
  tagline: string;
  accentHex: string;
  monthlyPricesBySegment: Record<SaasSegment, number>;
  limitsBySegment: Record<SaasSegment, string>;
  deliverables: string[];
  autonomyNote: string;
}

export const SAAS_APP_CATALOG: readonly SaasAppSku[] = [
  {
    id: "app_bem_estar",
    code: "APP-01",
    shortName: "Bem-Estar Educacional",
    name: "Ciência do Bem-Estar Educacional",
    category: "Educacional",
    domainBoundary: "/ciencia-do-bem-estar · Conta Educacional · LGPD Art. 14",
    routeLanding: "/ciencia-do-bem-estar",
    routeDemo: "/module/mentiras",
    routePlans: "/ciencia-do-bem-estar#planos",
    tagline: "5 módulos, 8 dinâmicas ativas, micro-práticas de 60s e tutora AlegrIA.",
    accentHex: "#0F766E",
    monthlyPricesBySegment: {
      individual: 29,
      escola: 490,
      empresa: 590,
      consultoria: 890,
    },
    limitsBySegment: {
      individual: "1 conta estudante/família · 5 módulos + AlegrIA LIVE",
      escola: "Até 300 estudantes · LGPD Art. 14 + painel agregado",
      empresa: "Até 200 colaboradores/dependentes · trilha bem-estar",
      consultoria: "Até 5 escolas/clientes licenciados · relatórios agregados",
    },
    deliverables: [
      "5 módulos completos + 8 dinâmicas de aprendizagem ativa",
      "Tutora AlegrIA LIVE com base científica verificada",
      "Governança escolar LGPD Art. 14 com supressão de privacidade",
    ],
    autonomyNote: "Pode ser contratado isoladamente sem os demais aplicativos.",
  },
  {
    id: "app_curso_7_eixos",
    code: "APP-02",
    shortName: "Formação Felicidade",
    name: "Formação Ciência da Felicidade · 7 Pilares",
    category: "Formação",
    domainBoundary: "/ciencia-da-felicidade · Área .curso-area · Lab & Docente",
    routeLanding: "/ciencia-da-felicidade",
    routeDemo: "/ciencia-da-felicidade/eixo-1",
    routePlans: "/ciencia-da-felicidade/curso",
    tagline: "Formação estruturada em 7 pilares científicos, laboratório prático e painel docente.",
    accentHex: "#0891B2",
    monthlyPricesBySegment: {
      individual: 49,
      escola: 690,
      empresa: 890,
      consultoria: 1190,
    },
    limitsBySegment: {
      individual: "Acesso integral aos 7 Eixos + 9 ferramentas do Laboratório",
      escola: "Até 40 docentes/gestores · painel de formação continuada",
      empresa: "Até 150 líderes/equipes · trilhas de cultura & saúde mental",
      consultoria: "Licenciamento de turmas multi-clientes + kits didáticos",
    },
    deliverables: [
      "7 Eixos completos com trilha teórica e aplicação prática",
      "Laboratório com 9 ferramentas (Roda da Vida, Desafio 21, Hipóteses)",
      "Apoio a evidências culturais da Lei nº 14.831/2024",
    ],
    autonomyNote: "Contratação independente para formação pessoal, docente ou corporativa.",
  },
  {
    id: "app_nr1_corporativo",
    code: "APP-03",
    shortName: "NR-1 da Felicidade",
    name: "NR-1 da Felicidade · Playbook GRO/PGR",
    category: "Corporativo B2B",
    domainBoundary: "/playbook-nr1/* · Backend /api/nr1/* · Console & Privacy Vault",
    routeLanding: "/playbook-nr1",
    routeDemo: "/playbook-nr1/demo",
    routePlans: "/playbook-nr1/planos",
    tagline: "Console executivo completo: GRO/PGR, COPSOQ, AEP/AET, 12 Drivers e Plano de Ação.",
    accentHex: "#D97706",
    monthlyPricesBySegment: {
      individual: 197,
      escola: 790,
      empresa: 990,
      consultoria: 1890,
    },
    limitsBySegment: {
      individual: "Profissional autônomo SST/RH · 1 organização + gerador PDF",
      escola: "Rede/Mantenedora (corpo docente & CLT) · até 3 unidades",
      empresa: "1 CNPJ · até 250 colaboradores · AEP/AET + NEXO + PDFs PGR",
      consultoria: "Multi-CNPJ (até 15 clientes) · Privacy Vault + TOGAF + White-Label",
    },
    deliverables: [
      "17 módulos operacionais: Matriz de Riscos, AEP, AET, Controles e PGR",
      "Escuta anônima por token + Privacy Vault + 12 Drivers do Playbook",
      "Consultora Sra. EstratégIA, trilha auditável e adequação NR-1 (Port. 1.419/2024)",
    ],
    autonomyNote: "Unidade corporativa 100% independente com gestão, dados e checkout próprios.",
  },
] as const;

export const ANNUAL_DISCOUNT_RATE = 0.18;

export function getBundleDiscountRate(appCount: number): number {
  if (appCount >= 3) return 0.25;
  if (appCount === 2) return 0.15;
  return 0;
}

export function resolveBundleName(selectedIds: SaasAppId[]): string {
  const set = new Set(selectedIds);
  if (set.size === 0) return "Selecione ao menos 1 aplicativo";
  if (set.size === 3) return "Suíte Completa 360º (3 Apps Isolados)";
  if (set.size === 1) {
    const only = SAAS_APP_CATALOG.find((a) => set.has(a.id));
    return `Plano Autônomo · ${only?.shortName ?? "1 App"}`;
  }
  if (set.has("app_bem_estar") && set.has("app_curso_7_eixos")) {
    return "Combo Duplo Educacional (Bem-Estar + 7 Eixos)";
  }
  if (set.has("app_curso_7_eixos") && set.has("app_nr1_corporativo")) {
    return "Combo Corporativo Cultura + Conformidade (7 Eixos + NR-1)";
  }
  return "Combo Personalizado (2 Apps)";
}

export interface SaasPricingSummary {
  selectedApps: SaasAppSku[];
  appCount: number;
  segment: SaasSegment;
  billingCycle: BillingCycle;
  bundleName: string;
  isAutonomousSingle: boolean;
  baseMonthlyTotal: number;
  bundleDiscountRate: number;
  bundleDiscountAmount: number;
  annualDiscountRate: number;
  monthlyAfterDiscounts: number;
  annualTotal: number;
  monthlySavingsTotal: number;
  entitlements: Record<SaasAppId, { active: boolean; domainBoundary: string; limit: string }>;
}

export function calculateModularSaasPricing(params: {
  selectedIds: SaasAppId[];
  segment: SaasSegment;
  billingCycle: BillingCycle;
}): SaasPricingSummary {
  const uniqueIds = Array.from(new Set(params.selectedIds));
  const selectedApps = SAAS_APP_CATALOG.filter((app) => uniqueIds.includes(app.id));
  const appCount = selectedApps.length;

  const baseMonthlyTotal = selectedApps.reduce(
    (sum, app) => sum + app.monthlyPricesBySegment[params.segment],
    0,
  );

  const bundleDiscountRate = getBundleDiscountRate(appCount);
  const afterBundle = baseMonthlyTotal * (1 - bundleDiscountRate);
  const bundleDiscountAmount = Math.round(baseMonthlyTotal - afterBundle);

  const annualDiscountRate = params.billingCycle === "anual" ? ANNUAL_DISCOUNT_RATE : 0;
  const monthlyAfterDiscounts = Math.round(afterBundle * (1 - annualDiscountRate));
  const annualTotal = monthlyAfterDiscounts * 12;
  const monthlySavingsTotal = Math.max(0, baseMonthlyTotal - monthlyAfterDiscounts);

  const entitlements = {
    app_bem_estar: {
      active: uniqueIds.includes("app_bem_estar"),
      domainBoundary: SAAS_APP_CATALOG[0].domainBoundary,
      limit: SAAS_APP_CATALOG[0].limitsBySegment[params.segment],
    },
    app_curso_7_eixos: {
      active: uniqueIds.includes("app_curso_7_eixos"),
      domainBoundary: SAAS_APP_CATALOG[1].domainBoundary,
      limit: SAAS_APP_CATALOG[1].limitsBySegment[params.segment],
    },
    app_nr1_corporativo: {
      active: uniqueIds.includes("app_nr1_corporativo"),
      domainBoundary: SAAS_APP_CATALOG[2].domainBoundary,
      limit: SAAS_APP_CATALOG[2].limitsBySegment[params.segment],
    },
  };

  return {
    selectedApps,
    appCount,
    segment: params.segment,
    billingCycle: params.billingCycle,
    bundleName: resolveBundleName(uniqueIds),
    isAutonomousSingle: appCount === 1,
    baseMonthlyTotal,
    bundleDiscountRate,
    bundleDiscountAmount,
    annualDiscountRate,
    monthlyAfterDiscounts,
    annualTotal,
    monthlySavingsTotal,
    entitlements,
  };
}

export function formatBrl(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}
