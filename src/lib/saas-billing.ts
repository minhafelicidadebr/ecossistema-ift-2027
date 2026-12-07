/**
 * Motor determinístico de Faturamento SaaS Escolar (Mercado Pago).
 *
 * Responsabilidades:
 * - Cálculo de upgrade proporcional de assentos escolares (proration) dentro do ciclo ativo;
 * - Máquina de estados de dunning e período de carência (7 dias) para evitar bloqueio abrupto de turmas;
 * - Matriz de homologação sandbox de eventos do Mercado Pago (Checkout Pro + Preapproval Recorrente).
 *
 * INVARIANTE: o preço autoritativo de cobrança SEMPRE é recalculado no servidor
 * (Edge Function / RPC). Este módulo oferece previsibilidade transparente na UI
 * e contratos determinísticos testáveis.
 */

export type BillingMode = "one_time" | "recurring_preapproval";

export type DunningStage = "none" | "reminder_sent" | "grace_period" | "suspended";

export interface SeatProrationInput {
  currentSeats: number;
  newSeats: number;
  unitPricePerSeatCents: number;
  remainingCycleDays: number;
  totalCycleDays: number;
}

export interface SeatProrationResult {
  valid: boolean;
  reason?: string;
  deltaSeats: number;
  prorationRatio: number;
  proratedChargeCents: number;
  nextCycleTotalCents: number;
}

export interface DunningEvaluationInput {
  daysPastDue: number;
  gracePeriodDays?: number;
  hasActivePreapproval: boolean;
}

export interface DunningEvaluationResult {
  stage: DunningStage;
  accessPreserved: boolean;
  daysUntilSuspension: number;
  recommendedAction: string;
}

export interface MpSandboxScenario {
  id: string;
  topic: "payment" | "subscription_preapproval";
  mpStatus: string;
  expectedAction: "activate" | "keep_pending" | "enter_dunning" | "revoke_or_cancel";
  expectedHttpStatus: 200 | 401;
  requiresValidHmac: boolean;
  description: string;
}

export const DEFAULT_GRACE_PERIOD_DAYS = 7;
export const MIN_SCHOOL_SEATS = 30;
export const MAX_SELF_SERVICE_SCHOOL_SEATS = 2000;

/**
 * Calcula o valor proporcional (proration) para expansão de licenças escolares
 * no meio do ciclo faturado.
 */
export function calculateSeatUpgradeProration(
  input: SeatProrationInput,
): SeatProrationResult {
  const {
    currentSeats,
    newSeats,
    unitPricePerSeatCents,
    remainingCycleDays,
    totalCycleDays,
  } = input;

  if (
    !Number.isFinite(currentSeats) ||
    !Number.isFinite(newSeats) ||
    !Number.isFinite(unitPricePerSeatCents) ||
    unitPricePerSeatCents <= 0
  ) {
    return {
      valid: false,
      reason: "Parâmetros financeiros inválidos.",
      deltaSeats: 0,
      prorationRatio: 0,
      proratedChargeCents: 0,
      nextCycleTotalCents: 0,
    };
  }

  const normalizedCurrent = Math.floor(currentSeats);
  const normalizedNew = Math.floor(newSeats);

  if (normalizedNew < MIN_SCHOOL_SEATS) {
    return {
      valid: false,
      reason: `O plano escolar exige no mínimo ${MIN_SCHOOL_SEATS} licenças de estudantes.`,
      deltaSeats: 0,
      prorationRatio: 0,
      proratedChargeCents: 0,
      nextCycleTotalCents: 0,
    };
  }

  if (normalizedNew > MAX_SELF_SERVICE_SCHOOL_SEATS) {
    return {
      valid: false,
      reason: `Volumes acima de ${MAX_SELF_SERVICE_SCHOOL_SEATS} estudantes exigem proposta enterprise dedicada.`,
      deltaSeats: 0,
      prorationRatio: 0,
      proratedChargeCents: 0,
      nextCycleTotalCents: 0,
    };
  }

  if (normalizedNew <= normalizedCurrent) {
    return {
      valid: false,
      reason: "Para redução de licenças, o ajuste entra em vigor na próxima renovação do ciclo.",
      deltaSeats: normalizedNew - normalizedCurrent,
      prorationRatio: 0,
      proratedChargeCents: 0,
      nextCycleTotalCents: normalizedNew * Math.round(unitPricePerSeatCents),
    };
  }

  const safeTotalDays = Math.max(1, Math.floor(totalCycleDays));
  const safeRemainingDays = Math.max(0, Math.min(safeTotalDays, Math.floor(remainingCycleDays)));
  const prorationRatio = Math.round((safeRemainingDays / safeTotalDays) * 10000) / 10000;
  const deltaSeats = normalizedNew - normalizedCurrent;
  const proratedChargeCents = Math.round(
    deltaSeats * unitPricePerSeatCents * prorationRatio,
  );
  const nextCycleTotalCents = Math.round(normalizedNew * unitPricePerSeatCents);

  return {
    valid: true,
    deltaSeats,
    prorationRatio,
    proratedChargeCents,
    nextCycleTotalCents,
  };
}

/**
 * Avalia o estágio de dunning / carência de uma assinatura escolar sem interromper
 * abruptamente aulas em andamento durante o período de tolerância (7 dias padrão).
 */
export function evaluateDunningStage(
  input: DunningEvaluationInput,
): DunningEvaluationResult {
  const graceDays = Math.max(1, Math.floor(input.gracePeriodDays ?? DEFAULT_GRACE_PERIOD_DAYS));
  const pastDue = Math.floor(input.daysPastDue);

  if (pastDue <= 0) {
    return {
      stage: "none",
      accessPreserved: true,
      daysUntilSuspension: graceDays,
      recommendedAction: input.hasActivePreapproval
        ? "Cobrança recorrente ativa no Mercado Pago. Nenhuma ação necessária."
        : "Ciclo em dia. Ative a renovação recorrente para evitar interrupções.",
    };
  }

  if (pastDue <= 2) {
    return {
      stage: "reminder_sent",
      accessPreserved: true,
      daysUntilSuspension: Math.max(0, graceDays - pastDue),
      recommendedAction:
        "Lembrete preventivo enviado ao gestor financeiro. Acesso das turmas integralmente preservado.",
    };
  }

  if (pastDue <= graceDays) {
    return {
      stage: "grace_period",
      accessPreserved: true,
      daysUntilSuspension: Math.max(0, graceDays - pastDue),
      recommendedAction:
        "Período de carência ativo: regularize o pagamento no Mercado Pago para manter as turmas sem interrupção.",
    };
  }

  return {
    stage: "suspended",
    accessPreserved: false,
    daysUntilSuspension: 0,
    recommendedAction:
      "Carência encerrada. O histórico pedagógico permanece preservado e é reativado automaticamente após confirmação do pagamento.",
  };
}

/**
 * Normaliza status de assinatura recorrente (`subscription_preapproval`) do Mercado Pago
 * para o domínio de ativação da plataforma.
 */
export function mapPreapprovalStatusToPlatformStatus(mpStatus: string): string {
  switch (mpStatus.toLowerCase()) {
    case "authorized":
      return "approved";
    case "pending":
      return "pending";
    case "paused":
      return "rejected";
    case "cancelled":
      return "cancelled";
    default:
      return "pending";
  }
}

export const MP_SANDBOX_HOMOLOGATION_MATRIX: readonly MpSandboxScenario[] = [
  {
    id: "mp-hmac-invalid",
    topic: "payment",
    mpStatus: "approved",
    expectedAction: "revoke_or_cancel",
    expectedHttpStatus: 401,
    requiresValidHmac: false,
    description: "Assinatura HMAC ausente ou inválida deve retornar HTTP 401 sem qualquer escrita no banco.",
  },
  {
    id: "mp-payment-approved",
    topic: "payment",
    mpStatus: "approved",
    expectedAction: "activate",
    expectedHttpStatus: 200,
    requiresValidHmac: true,
    description: "Pagamento aprovado verificado em /v1/payments/:id ativa a assinatura de forma idempotente.",
  },
  {
    id: "mp-payment-pending",
    topic: "payment",
    mpStatus: "pending",
    expectedAction: "keep_pending",
    expectedHttpStatus: 200,
    requiresValidHmac: true,
    description: "Boleto ou Pix pendente mantém intent aguardando liquidação sem liberar licenças prematuramente.",
  },
  {
    id: "mp-payment-rejected",
    topic: "payment",
    mpStatus: "rejected",
    expectedAction: "enter_dunning",
    expectedHttpStatus: 200,
    requiresValidHmac: true,
    description: "Pagamento recusado aciona régua preventiva sem revogar histórico da rede escolar.",
  },
  {
    id: "mp-preapproval-authorized",
    topic: "subscription_preapproval",
    mpStatus: "authorized",
    expectedAction: "activate",
    expectedHttpStatus: 200,
    requiresValidHmac: true,
    description: "Assinatura recorrente autorizada em /preapproval/:id ativa o ciclo recorrente da rede.",
  },
  {
    id: "mp-preapproval-cancelled",
    topic: "subscription_preapproval",
    mpStatus: "cancelled",
    expectedAction: "revoke_or_cancel",
    expectedHttpStatus: 200,
    requiresValidHmac: true,
    description: "Cancelamento de recorrência preserva acesso até o fim do ciclo pago e bloqueia nova cobrança.",
  },
] as const;

export function formatBrlFromCents(cents: number): string {
  const safe = Number.isFinite(cents) ? cents : 0;
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(safe / 100);
}
