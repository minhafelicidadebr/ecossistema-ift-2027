import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import {
    createServiceClient,
    fetchPayment,
    fetchPreapproval,
    mpCorsHeaders,
    verifyWebhookSignature,
} from "../_shared/mercadopago.ts";

// mp-webhook (Onda 1 + SaaS Recorrente)
// 1. Verifica a assinatura HMAC ANTES de qualquer acesso ao banco (Req 3.1/3.2).
// 2. Busca o pagamento (/v1/payments/:id) ou preapproval (/preapproval/:id) na
//    API do MP pelo id recebido (nunca confia no corpo da notificação).
// 3. Chama activate_subscription_from_intent (RPC idempotente, service role).
// Notificações fora de payment / subscription_preapproval são ignoradas com 200.

function jsonResponse(payload: unknown, status: number): Response {
    return new Response(JSON.stringify(payload), {
        status,
        headers: { ...mpCorsHeaders, "Content-Type": "application/json" },
    });
}

function mapPreapprovalStatus(status: string): string {
    switch (status.toLowerCase()) {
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

interface WebhookBody {
    type?: string;
    topic?: string;
    action?: string;
    data?: { id?: string | number };
}

serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response(null, { headers: mpCorsHeaders });
    }

    try {
        const url = new URL(req.url);
        const secret = Deno.env.get("MERCADO_PAGO_WEBHOOK_SECRET");
        const accessToken = Deno.env.get("MERCADO_PAGO_ACCESS_TOKEN");

        // O id do recurso e o tipo chegam por query string na notificação do MP.
        const dataId =
            url.searchParams.get("data.id") ?? url.searchParams.get("id");
        const type = url.searchParams.get("type") ?? url.searchParams.get("topic");

        // --- Verificação HMAC ANTES de tocar em qualquer coisa (fail closed) ---
        const valid = await verifyWebhookSignature({
            signatureHeader: req.headers.get("x-signature"),
            requestId: req.headers.get("x-request-id"),
            dataId,
            secret,
        });
        if (!valid) {
            // 401 e nenhuma escrita no banco (Requirement 3.2).
            return jsonResponse({ error: "invalid signature" }, 401);
        }

        // Corpo pode complementar o tipo/id (mas o id do query já foi assinado).
        let body: WebhookBody = {};
        try {
            body = (await req.json()) as WebhookBody;
        } catch {
            body = {};
        }

        const effectiveType = type ?? body.type ?? body.topic ?? "";
        const isPayment = effectiveType === "payment";
        const isPreapproval = effectiveType === "subscription_preapproval";

        if (!isPayment && !isPreapproval) {
            // Merchant_order e outros tipos não ativam assinatura.
            return jsonResponse({ ignored: true, type: effectiveType }, 200);
        }

        if (!accessToken) {
            // Sem token não dá para consultar o pagamento; não ativa nada.
            console.error("mp-webhook: MERCADO_PAGO_ACCESS_TOKEN ausente");
            return jsonResponse({ error: "payment lookup unavailable" }, 500);
        }

        const resourceId = String(dataId ?? body.data?.id ?? "");
        if (!resourceId) {
            return jsonResponse({ ignored: true, reason: "no resource id" }, 200);
        }

        let externalReference: string | null = null;
        let resolvedStatus: string;
        let resolvedRefId: string;

        // Fonte de verdade do status é sempre a API do MP, nunca o corpo da notificação.
        if (isPreapproval) {
            const preapproval = await fetchPreapproval(accessToken, resourceId);
            externalReference = preapproval.external_reference;
            resolvedStatus = mapPreapprovalStatus(preapproval.status);
            resolvedRefId = `preapproval:${String(preapproval.id)}`;
        } else {
            const payment = await fetchPayment(accessToken, resourceId);
            externalReference = payment.external_reference;
            resolvedStatus = payment.status;
            resolvedRefId = String(payment.id);
        }

        if (!externalReference) {
            return jsonResponse({ ignored: true, reason: "no external_reference" }, 200);
        }

        const service = createServiceClient();
        const { data, error } = await service.rpc("activate_subscription_from_intent", {
            p_external_reference: externalReference,
            p_mp_payment_id: resolvedRefId,
            p_mp_status: resolvedStatus,
        });

        if (error) throw error;

        // Escolar pré-cadastro (sem conta ainda): enfileira o e-mail com o CÓDIGO
        // de associação (abordagem B) para o gestor reivindicar depois do cadastro.
        // Enqueue é best-effort e idempotente (dedupe); nunca reverte a ativação.
        const result = (data ?? {}) as { reason?: string };
        if (result.reason === "approved_pending_association") {
            try {
                const { data: intent } = await service
                    .from("purchase_intents")
                    .select("contact_email, claim_token")
                    .eq("external_reference", externalReference)
                    .maybeSingle();
                const contactEmail = (intent as { contact_email?: string } | null)?.contact_email;
                const claimToken = (intent as { claim_token?: string } | null)?.claim_token;
                if (contactEmail && claimToken) {
                    await service.from("notification_outbox").insert({
                        kind: "escolar_claim",
                        recipient_email: contactEmail,
                        user_id: null,
                        payload: { claim_token: claimToken },
                        dedupe_key: "escolar_claim:" + resolvedRefId,
                    });
                }
            } catch (enqueueErr) {
                console.error("mp-webhook escolar_claim enqueue failed (non-fatal):", enqueueErr);
            }
        }

        return jsonResponse({ ok: true, result: data }, 200);
    } catch (e) {
        console.error("mp-webhook error:", e);
        // 500 faz o MP reentregar a notificação; a RPC é idempotente (Req 3.3).
        return jsonResponse({ error: "webhook processing failed" }, 500);
    }
});
