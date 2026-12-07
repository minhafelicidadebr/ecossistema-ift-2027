import { supabase } from "@/integrations/supabase/client";
import { notifySubscriptionChanged } from "@/hooks/useSubscription";

export type ClaimEscolarReason =
    | "associated"
    | "association_pending"
    | "already_associated"
    | "no_claimable_intent"
    | "email_unconfirmed"
    | "invalid_token"
    | "unauthenticated"
    | "error";

export interface ClaimEscolarResult {
    ok: boolean;
    reason: ClaimEscolarReason;
    org_name?: string;
    organization_id?: string | null;
}

const KNOWN_CLAIM_REASONS: ReadonlySet<ClaimEscolarReason> = new Set<ClaimEscolarReason>([
    "associated",
    "association_pending",
    "already_associated",
    "no_claimable_intent",
    "email_unconfirmed",
    "invalid_token",
    "unauthenticated",
]);

export function normalizeClaimReason(raw: unknown): ClaimEscolarReason {
    if (typeof raw === "string" && KNOWN_CLAIM_REASONS.has(raw as ClaimEscolarReason)) {
        return raw as ClaimEscolarReason;
    }
    return "error";
}

function normalizeClaimPayload(data: unknown): ClaimEscolarResult {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return { ok: false, reason: "error" };
    }
    const raw = data as Record<string, unknown>;
    const ok = Boolean(raw.ok);
    const normalized: ClaimEscolarResult = {
        ok,
        reason: normalizeClaimReason(raw.reason),
        org_name: typeof raw.org_name === "string" ? raw.org_name : undefined,
    };
    if ("organization_id" in raw) {
        normalized.organization_id =
            typeof raw.organization_id === "string" ? raw.organization_id : null;
    }
    return normalized;
}

/**
 * Tenta associar à conta atual uma compra escolar aprovada antes do cadastro
 * (Req 2.3 da Onda 1). Segura para chamar múltiplas vezes (idempotente).
 * A RPC resolve o e-mail do próprio JWT em auth.users e exige e-mail confirmado.
 */
export async function claimEscolarSubscription(): Promise<ClaimEscolarResult> {
    try {
        const { data, error } = await supabase.rpc("claim_escolar_subscription");
        if (error) {
            return { ok: false, reason: "error" };
        }
        const result = normalizeClaimPayload(data);
        if (result.ok) {
            notifySubscriptionChanged();
        }
        return result;
    } catch {
        return { ok: false, reason: "error" };
    }
}

/**
 * Abordagem B: associa pelo código recebido por e-mail (claim_token), permitindo
 * que o gestor reivindique mesmo que tenha criado a conta com outro e-mail.
 */
export async function claimEscolarWithToken(rawToken: string): Promise<ClaimEscolarResult> {
    const token = rawToken.trim();
    if (!token) {
        return { ok: false, reason: "invalid_token", org_name: undefined };
    }

    try {
        const { data, error } = await supabase.rpc("claim_escolar_with_token", { _token: token });
        if (error) {
            return { ok: false, reason: "error" };
        }
        const result = normalizeClaimPayload(data);
        if (result.ok) {
            notifySubscriptionChanged();
        }
        return result;
    } catch {
        return { ok: false, reason: "error" };
    }
}
