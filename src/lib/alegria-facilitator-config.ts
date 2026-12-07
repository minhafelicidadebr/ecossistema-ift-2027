export interface PedagogicalFacilitatorConfig {
  id: string;
  name: string;
  role: string;
  institution: string;
  availability: string;
  whatsappDigits: string;
  whatsappDisplay: string;
  email: string;
  bio: string;
  isPlaceholderForManager: boolean;
}

const STORAGE_KEY = "mf_pedagogical_facilitator_v1";

/**
 * Configuração padrão do Facilitador Pedagógico Humano.
 * Projetada para receber posteriormente os dados nominais definidos pelo gestor
 * da turma/escola/organização sem exigir alteração no código do chatbot.
 */
export const DEFAULT_FACILITATOR_CONFIG: PedagogicalFacilitatorConfig = {
  id: "facilitador-padrao-ift",
  name: "Facilitador(a) Pedagógico(a) · Formação IFT",
  role: "Mentoria Humana & Acompanhamento Pedagógico",
  institution: "Instituto Felicidade para Todos",
  availability: "Seg a Sex · 09h às 18h (Horário de Brasília)",
  whatsappDigits: "5561995648158",
  whatsappDisplay: "+55 61 9 9564-8158",
  email: "contato@felicidadeparatodos.org",
  bio: "Atendimento humano para dúvidas pedagógicas sobre os 7 Eixos, aplicação em sala/empresas, trilhas do Laboratório Científico e encaminhamento institucional. Os dados nominais do facilitador da turma podem ser definidos diretamente pelo gestor.",
  isPlaceholderForManager: true,
};

export function getActiveFacilitatorConfig(): PedagogicalFacilitatorConfig {
  if (typeof window === "undefined") return DEFAULT_FACILITATOR_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_FACILITATOR_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PedagogicalFacilitatorConfig>;
    return {
      ...DEFAULT_FACILITATOR_CONFIG,
      ...parsed,
      whatsappDigits:
        typeof parsed.whatsappDigits === "string" && parsed.whatsappDigits.replace(/\D/g, "").length >= 10
          ? parsed.whatsappDigits.replace(/\D/g, "")
          : DEFAULT_FACILITATOR_CONFIG.whatsappDigits,
    };
  } catch {
    return DEFAULT_FACILITATOR_CONFIG;
  }
}

export function buildFacilitatorWhatsAppHref(
  cfg: PedagogicalFacilitatorConfig,
  context: { pageLabel: string; topic?: string; lastQuestion?: string },
): string {
  const parts = [
    `Olá! Estou na página "${context.pageLabel}" da plataforma Minha Felicidade / Formação em Ciência da Felicidade e gostaria de falar com o(a) Facilitador(a) Pedagógico(a).`,
  ];
  if (context.topic) {
    parts.push(`Tema: ${context.topic}.`);
  }
  if (context.lastQuestion) {
    parts.push(`Minha dúvida atual: "${context.lastQuestion.slice(0, 180)}".`);
  }
  return `https://wa.me/${cfg.whatsappDigits}?text=${encodeURIComponent(parts.join("\n"))}`;
}

export function buildFacilitatorMailtoHref(
  cfg: PedagogicalFacilitatorConfig,
  context: { pageLabel: string; topic?: string; lastQuestion?: string },
): string {
  const subject = `Facilitador Pedagógico · ${context.pageLabel}${context.topic ? ` — ${context.topic}` : ""}`;
  const bodyLines = [
    `Olá ${cfg.name},`,
    "",
    `Estou acompanhando a página "${context.pageLabel}" na Formação em Ciência da Felicidade.`,
    context.topic ? `Tema selecionado: ${context.topic}` : "",
    context.lastQuestion ? `Dúvida / contexto da conversa com a AlegrIA: "${context.lastQuestion.slice(0, 260)}"` : "",
    "",
    "Gostaria de receber orientação pedagógica sobre:",
    "",
  ].filter((line, idx, arr) => line !== "" || arr[idx - 1] !== "");

  return `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}
