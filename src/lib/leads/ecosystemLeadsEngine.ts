/**
 * Unified Ecosystem Leads Engine (Parceiros da Educação, Escolas Piloto 2027, PERMA+V, Institucional).
 * Pure types, validation, stage labels, and CSV formula-injection sanitizer.
 */

export type EcosystemLeadCategory =
  | "parceiro_educacao"
  | "escola_piloto"
  | "perma_v"
  | "institucional";

export type EcosystemLeadStage =
  | "novo"
  | "em_contato"
  | "proposta"
  | "parceiro_ativo";

export type PartnerSupportType =
  | "beneficios_roleta"
  | "oferecimento_diplominha"
  | "patrocinio_escolas"
  | "apoio_cultural_teds"
  | "escola_piloto_2027"
  | "outro";

export interface EcosystemLeadRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  category: EcosystemLeadCategory;
  stage: EcosystemLeadStage;
  name: string;
  organization: string;
  role: string;
  email: string;
  whatsapp: string;
  cityState: string;
  supportType: PartnerSupportType;
  message: string;
  sourcePage: string;
  internalNotes: string;
}

export interface EcosystemLeadInput {
  category: EcosystemLeadCategory;
  name: string;
  organization: string;
  role?: string;
  email: string;
  whatsapp?: string;
  cityState?: string;
  supportType?: PartnerSupportType;
  message?: string;
  sourcePage?: string;
}

export const ECOSYSTEM_LEAD_CATEGORY_LABELS: Record<
  EcosystemLeadCategory,
  { label: string; accentHex: string }
> = {
  parceiro_educacao: {
    label: "Parceiro da Educação",
    accentHex: "#E83E8C",
  },
  escola_piloto: {
    label: "Escola Piloto 2027",
    accentHex: "#00B4D8",
  },
  perma_v: {
    label: "Diagnóstico PERMA+V",
    accentHex: "#48BB78",
  },
  institucional: {
    label: "Contato Institucional",
    accentHex: "#F59E0B",
  },
};

export const ECOSYSTEM_LEAD_STAGE_LABELS: Record<
  EcosystemLeadStage,
  { label: string; badgeClass: string }
> = {
  novo: {
    label: "Novo",
    badgeClass: "bg-[#00B4D8]/15 text-[#0369A1] border-[#00B4D8]/30",
  },
  em_contato: {
    label: "Em Contato",
    badgeClass: "bg-[#F59E0B]/15 text-[#B45309] border-[#F59E0B]/30",
  },
  proposta: {
    label: "Em Proposta",
    badgeClass: "bg-[#E83E8C]/15 text-[#BE185D] border-[#E83E8C]/30",
  },
  parceiro_ativo: {
    label: "Parceiro Ativo",
    badgeClass: "bg-[#48BB78]/15 text-[#15803D] border-[#48BB78]/30",
  },
};

export const PARTNER_SUPPORT_TYPE_LABELS: Record<PartnerSupportType, string> = {
  beneficios_roleta: "Benefícios & Vouchers na Roleta do Bem-Estar",
  oferecimento_diplominha: "Oferecimento no Diplominha & Poemas em PDF",
  patrocinio_escolas: "Patrocínio de Bolsas / Escolas Gratuitas",
  apoio_cultural_teds: "Apoio Cultural (Livros, Teatros, Cinema & TEDs)",
  escola_piloto_2027: "Candidatura Escola Piloto 2027",
  outro: "Outro Formato de Parceria",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanBoundedText(value: unknown, maxLen: number): string {
  const str = String(value ?? "");
  let stripped = "";
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    stripped += code < 32 || code === 127 ? " " : str[i];
  }
  return stripped.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

export function validateEcosystemLeadInput(raw: unknown): {
  ok: boolean;
  data?: EcosystemLeadInput;
  error?: string;
} {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Dados inválidos." };
  }
  const obj = raw as Record<string, unknown>;
  const name = cleanBoundedText(obj.name, 120);
  const organization = cleanBoundedText(obj.organization, 140);
  const email = cleanBoundedText(obj.email, 140).toLowerCase();
  const whatsapp = cleanBoundedText(obj.whatsapp, 40);
  const role = cleanBoundedText(obj.role, 80);
  const cityState = cleanBoundedText(obj.cityState, 80);
  const message = cleanBoundedText(obj.message, 800);
  const sourcePage = cleanBoundedText(obj.sourcePage || "/", 120);

  const rawCategory = String(obj.category || "parceiro_educacao");
  const validCategories: EcosystemLeadCategory[] = [
    "parceiro_educacao",
    "escola_piloto",
    "perma_v",
    "institucional",
  ];
  const category: EcosystemLeadCategory = validCategories.includes(
    rawCategory as EcosystemLeadCategory,
  )
    ? (rawCategory as EcosystemLeadCategory)
    : "parceiro_educacao";

  const rawSupport = String(obj.supportType || "beneficios_roleta");
  const validSupports: PartnerSupportType[] = [
    "beneficios_roleta",
    "oferecimento_diplominha",
    "patrocinio_escolas",
    "apoio_cultural_teds",
    "escola_piloto_2027",
    "outro",
  ];
  const supportType: PartnerSupportType = validSupports.includes(
    rawSupport as PartnerSupportType,
  )
    ? (rawSupport as PartnerSupportType)
    : "outro";

  if (name.length < 2) {
    return { ok: false, error: "Informe seu nome completo." };
  }
  if (organization.length < 2) {
    return {
      ok: false,
      error: "Informe o nome da escola, empresa ou instituição.",
    };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: "Informe um e-mail válido." };
  }

  return {
    ok: true,
    data: {
      category,
      name,
      organization,
      role,
      email,
      whatsapp,
      cityState,
      supportType,
      message,
      sourcePage,
    },
  };
}

export function sanitizeCsvCell(val: unknown): string {
  const s = String(val ?? "").replace(/\r?\n/g, " ");
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function formatEcosystemLeadsCsv(leads: EcosystemLeadRecord[]): string {
  const headers = [
    "ID",
    "Data",
    "Categoria",
    "Estagio",
    "Nome",
    "Organizacao",
    "Cargo",
    "Email",
    "WhatsApp",
    "Cidade/UF",
    "Tipo de Apoio",
    "Origem",
    "Mensagem",
    "Notas Internas",
  ];

  const rows = leads.map((l) =>
    [
      l.id,
      l.createdAt,
      ECOSYSTEM_LEAD_CATEGORY_LABELS[l.category]?.label ?? l.category,
      ECOSYSTEM_LEAD_STAGE_LABELS[l.stage]?.label ?? l.stage,
      l.name,
      l.organization,
      l.role,
      l.email,
      l.whatsapp,
      l.cityState,
      PARTNER_SUPPORT_TYPE_LABELS[l.supportType] ?? l.supportType,
      l.sourcePage,
      l.message,
      l.internalNotes,
    ]
      .map(sanitizeCsvCell)
      .join(","),
  );

  return `\uFEFF${headers.map(sanitizeCsvCell).join(",")}\n${rows.join("\n")}\n`;
}
